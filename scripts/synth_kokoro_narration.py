#!/usr/bin/env python3
"""Kokoro-82M Broadcast Narration Synthesizer for WaterTech Explained (Apache 2.0, Commercial OK).

Synthesizes chapter-by-chapter Long-Form English narration from any storyboard JSON
using local Kokoro-82M (supports GPU/CPU PyTorch `kokoro` OR lightweight `kokoro-onnx`),
applies broadcast audio mastering (-16 LUFS), and exports:
  - ch_00_raw.wav ... ch_NN_raw.wav  (for render_sim_video.py --audio-dir)
  - narration_master.m4a             (broadcast-normalized AAC 192k 48kHz)
  - captions.srt                     (YouTube-ready English subtitles)
  - timing.json                      (exact chapter timestamps for Blender/CAD assembly)

Recommended Documentary Voices (Kokoro v1.0):
  - am_michael  (Default: calm, authoritative American engineering narrator)
  - am_adam     (Deeper American voice)
  - bm_george   (Warm British BBC-style documentary narrator)
  - af_heart    (Clear, warm American female narrator)

Quick setup on Laptop (Windows/Linux):
  Option A (PyTorch + CUDA GTX 1650):  pip install kokoro soundfile torch
  Option B (Zero-PyTorch ONNX):        pip install kokoro-onnx soundfile
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ONNX_MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx"
ONNX_VOICES_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"


def run_cmd(cmd, check=True, capture=False):
    return subprocess.run(
        cmd,
        check=check,
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.PIPE if capture else None,
        text=capture,
    )


def ffprobe_duration(path: str) -> float:
    res = run_cmd(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        capture=True,
    )
    return float(res.stdout.strip())


def _download_if_missing(url: str, dst: Path):
    if dst.is_file() and dst.stat().st_size > 1_000_000:
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    print(f"[KOKORO-ONNX] Downloading {dst.name} ...", flush=True)
    urllib.request.urlretrieve(url, str(dst))


DEFAULT_WATERTECH_VOICE = "am_michael:0.6+bm_george:0.4"


def _parse_voice_blend(voice_spec: str) -> list:
    """Parse single voice ('am_michael') or weighted blend ('am_michael:0.6+bm_george:0.4')."""
    raw = (voice_spec or DEFAULT_WATERTECH_VOICE).strip()
    parts = [p.strip() for p in raw.split("+") if p.strip()]
    parsed = []
    for p in parts:
        if ":" in p:
            name, w_str = p.split(":", 1)
            parsed.append((name.strip(), float(w_str.strip())))
        else:
            parsed.append((p, 1.0))
    if not parsed:
        return [("am_michael", 0.6), ("bm_george", 0.4)]
    total = sum(w for _, w in parsed) or 1.0
    return [(n, w / total) for n, w in parsed]


class KokoroEngine:
    """Unified wrapper supporting PyTorch `kokoro` (GPU/CPU) and `kokoro-onnx`, including custom blended voices."""

    def __init__(self, voice: str = DEFAULT_WATERTECH_VOICE, speed: float = 1.02, backend: str = "auto", cache_dir: Path = None):
        self.voice = voice or DEFAULT_WATERTECH_VOICE
        self.voice_parts = _parse_voice_blend(self.voice)
        self.speed = float(speed)
        # Use primary (heaviest) voice prefix for phonemizer language
        primary_voice = max(self.voice_parts, key=lambda x: x[1])[0]
        self.lang_code = "b" if primary_voice.startswith(("bf_", "bm_")) else "a"
        self.onnx_lang = "en-gb" if self.lang_code == "b" else "en-us"
        self.backend = None
        self._pipe = None
        self._onnx = None
        self._resolved_voice = None
        self.cache_dir = cache_dir or (Path(__file__).resolve().parent.parent / "assets" / "kokoro")

        order = ["torch", "onnx"] if backend == "auto" else [backend]
        errors = []
        for choice in order:
            if choice == "torch":
                try:
                    from kokoro import KPipeline  # type: ignore

                    self._pipe = KPipeline(lang_code=self.lang_code)
                    self.backend = "torch"
                    if len(self.voice_parts) == 1:
                        self._resolved_voice = self.voice_parts[0][0]
                    else:
                        blended = None
                        for vname, w in self.voice_parts:
                            vt = self._pipe.load_voice(vname)
                            blended = (vt * w) if blended is None else (blended + vt * w)
                        self._resolved_voice = blended
                    print(f"[KOKORO] Loaded PyTorch KPipeline (lang={self.lang_code}, voice={self.voice})", flush=True)
                    return
                except Exception as exc:
                    errors.append(f"torch: {exc}")
            elif choice == "onnx":
                try:
                    from kokoro_onnx import Kokoro  # type: ignore

                    model_p = self.cache_dir / "kokoro-v1.0.onnx"
                    voices_p = self.cache_dir / "voices-v1.0.bin"
                    _download_if_missing(ONNX_MODEL_URL, model_p)
                    _download_if_missing(ONNX_VOICES_URL, voices_p)
                    self._onnx = Kokoro(str(model_p), str(voices_p))
                    self.backend = "onnx"
                    if len(self.voice_parts) == 1:
                        self._resolved_voice = self.voice_parts[0][0]
                    else:
                        blended = None
                        for vname, w in self.voice_parts:
                            vs = self._onnx.get_voice_style(vname)
                            blended = (vs * w) if blended is None else (blended + vs * w)
                        self._resolved_voice = blended
                    print(f"[KOKORO] Loaded kokoro-onnx (lang={self.onnx_lang}, voice={self.voice})", flush=True)
                    return
                except Exception as exc:
                    errors.append(f"onnx: {exc}")

        raise RuntimeError(
            "Kokoro-82M backend not installed.\n"
            "Install either:\n"
            "  pip install kokoro soundfile        (PyTorch GPU/CPU)\n"
            "  pip install kokoro-onnx soundfile   (Lightweight ONNX)\n"
            f"Details: {' | '.join(errors)}"
        )

    def synthesize(self, text: str, out_wav: Path) -> None:
        import numpy as np
        import soundfile as sf

        clean_text = re.sub(r"\s+", " ", (text or "").strip())
        if not clean_text:
            raise ValueError("Empty narration text.")

        if self.backend == "torch":
            chunks = []
            for _, _, audio in self._pipe(clean_text, voice=self._resolved_voice, speed=self.speed, split_pattern=r"\n+"):
                if audio is not None and len(audio) > 0:
                    chunks.append(np.asarray(audio, dtype=np.float32))
            if not chunks:
                raise RuntimeError("Kokoro PyTorch produced empty audio.")
            full_audio = np.concatenate(chunks)
            sr = 24000
        else:
            full_audio, sr = self._onnx.create(
                clean_text, voice=self._resolved_voice, speed=self.speed, lang=self.onnx_lang
            )
            full_audio = np.asarray(full_audio, dtype=np.float32)

        out_wav.parent.mkdir(parents=True, exist_ok=True)
        sf.write(str(out_wav), full_audio, sr, subtype="PCM_16")


def _fmt_srt_time(sec: float) -> str:
    ms = max(0, int(round(sec * 1000)))
    h = ms // 3_600_000
    ms %= 3_600_000
    m = ms // 60_000
    ms %= 60_000
    s = ms // 1000
    ms %= 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_srt(chapters_timing: list, out_srt: Path) -> None:
    """Split each chapter narration into natural sentence-timed SRT captions."""
    idx = 1
    lines = []
    for item in chapters_timing:
        text = re.sub(r"\s+", " ", (item.get("narration") or "").strip())
        if not text:
            continue
        sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]
        if not sentences:
            sentences = [text]
        total_chars = max(1, sum(len(s) for s in sentences))
        cur = float(item["speech_start"])
        speech_span = max(0.5, float(item["speech_end"]) - cur)
        for sent in sentences:
            dur = speech_span * (len(sent) / total_chars)
            end = min(float(item["end"]), cur + dur)
            lines.append(f"{idx}\n{_fmt_srt_time(cur)} --> {_fmt_srt_time(end)}\n{sent}\n")
            idx += 1
            cur = end
    out_srt.write_text("\n".join(lines), encoding="utf-8")


def synthesize_storyboard(
    storyboard_path: Path,
    mode: str,
    out_dir: Path,
    voice: str = "am_michael",
    speed: float = 1.02,
    backend: str = "auto",
    pad_sec: float = 0.65,
) -> dict:
    sb = json.loads(storyboard_path.read_text(encoding="utf-8"))
    if mode not in sb["modes"]:
        raise ValueError(f"Unknown mode '{mode}'. Available: {list(sb['modes'].keys())}")
    chapters = sb["modes"][mode]["chapters"]

    out_dir.mkdir(parents=True, exist_ok=True)
    engine = KokoroEngine(voice=voice, speed=speed, backend=backend)

    padded_files = []
    timing = []
    cursor = 0.0

    for idx, ch in enumerate(chapters):
        raw_wav = out_dir / f"ch_{idx:02d}_raw.wav"
        seg_wav = out_dir / f"ch_{idx:02d}_seg.wav"
        print(f"[KOKORO {idx + 1}/{len(chapters)}] {ch['pill']} ...", flush=True)
        engine.synthesize(ch["narration"], raw_wav)
        raw_dur = ffprobe_duration(str(raw_wav))
        lead = 0.40 if idx == 0 else 0.25
        tail = 1.25 if idx == len(chapters) - 1 else pad_sec
        delay_ms = int(lead * 1000)

        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(raw_wav),
                "-af",
                f"adelay={delay_ms}|{delay_ms},apad=pad_dur={tail:.2f}",
                "-ar",
                "48000",
                "-ac",
                "2",
                str(seg_wav),
            ]
        )
        seg_dur = ffprobe_duration(str(seg_wav))
        padded_files.append(seg_wav)
        timing.append(
            {
                "index": idx,
                "pill": ch.get("pill", f"CH {idx + 1}"),
                "sub": ch.get("sub", ""),
                "visual_layer": ch.get("visual_layer", "cad_v3"),
                "start": round(cursor, 3),
                "speech_start": round(cursor + lead, 3),
                "speech_end": round(cursor + lead + raw_dur, 3),
                "end": round(cursor + seg_dur, 3),
                "duration": round(seg_dur, 3),
                "raw_wav": raw_wav.name,
                "narration": ch["narration"],
            }
        )
        cursor += seg_dur
        print(f"    -> raw={raw_dur:.2f}s | padded={seg_dur:.2f}s | cum={cursor:.2f}s", flush=True)

    concat_txt = out_dir / "audio_concat.txt"
    with open(concat_txt, "w", encoding="utf-8") as f:
        for p in padded_files:
            f.write(f"file '{p.resolve().as_posix()}'\n")

    master_m4a = out_dir / "narration_master.m4a"
    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_txt),
            "-af",
            "highpass=f=75,acompressor=threshold=-18dB:ratio=2.4:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=11",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(master_m4a),
        ]
    )
    total_dur = ffprobe_duration(str(master_m4a))

    srt_path = out_dir / "captions.srt"
    build_srt(timing, srt_path)

    meta = {
        "storyboard": storyboard_path.name,
        "mode": mode,
        "tts": "kokoro-82m",
        "voice": voice,
        "speed": speed,
        "total_duration": round(total_dur, 3),
        "master_audio": master_m4a.name,
        "captions_srt": srt_path.name,
        "chapters": timing,
    }
    timing_path = out_dir / "timing.json"
    timing_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"[DONE] Master audio: {master_m4a} ({total_dur:.1f}s / {total_dur/60:.2f} min) | "
        f"Subtitles: {srt_path} | Timing: {timing_path}",
        flush=True,
    )
    return meta


def main():
    parser = argparse.ArgumentParser(description="Kokoro-82M Broadcast Narration Synthesizer")
    parser.add_argument("--storyboard", required=True, help="Path to storyboard JSON")
    parser.add_argument("--mode", default="full_episode", help="Storyboard mode key")
    parser.add_argument("--out-dir", default="output/ep01_audio", help="Output folder for WAVs, M4A, SRT, timing.json")
    parser.add_argument("--voice", default=DEFAULT_WATERTECH_VOICE, help="Kokoro voice or weighted blend (e.g. am_michael:0.6+bm_george:0.4)")
    parser.add_argument("--speed", type=float, default=1.02, help="Speaking speed (default 1.02)")
    parser.add_argument("--backend", choices=["auto", "torch", "onnx"], default="auto", help="Kokoro backend")
    parser.add_argument("--pad", type=float, default=0.65, help="Pause seconds between chapters")
    args = parser.parse_args()

    synthesize_storyboard(
        storyboard_path=Path(args.storyboard).resolve(),
        mode=args.mode,
        out_dir=Path(args.out_dir).resolve(),
        voice=args.voice,
        speed=args.speed,
        backend=args.backend,
        pad_sec=args.pad,
    )


if __name__ == "__main__":
    main()
