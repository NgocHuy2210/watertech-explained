#!/usr/bin/env python3
"""Deterministic 60fps HTML5 Simulation -> MP4 Video Renderer (Engine v2: Camera Zoom + Cues + Field Cost Scene).

Runs headlessly on GitHub Actions (free Ubuntu runner) or any Linux machine:
- Steps simulation physics deterministically via `window.__SIM__.step(1/fps)` (zero dropped frames!).
- Executes timed intra-chapter camera zoom, spotlight callout, scene transition, and caption cues.
- Synthesizes broadcast English narration per chapter via `edge-tts`.
- Pipes captured frames directly into `ffmpeg` to produce crisp 1080p/720p 60fps H.264 MP4.
- Optionally delivers the finished MP4 straight to Telegram (`TG_BOT_TOKEN`, `TG_CONTENT_CHAT_ID`).
"""
import argparse
import asyncio
import json
import math
import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path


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


async def synth_chapter_tts(text: str, out_mp3: str, voice: str, rate: str) -> None:
    import edge_tts

    last_err = None
    for attempt in range(1, 7):
        try:
            kwargs = {"text": text, "voice": voice}
            if rate and rate != "+0%":
                kwargs["rate"] = rate
            comm = edge_tts.Communicate(**kwargs)
            await comm.save(out_mp3)
            if os.path.isfile(out_mp3) and os.path.getsize(out_mp3) > 1000:
                return
        except Exception as exc:
            last_err = exc
            print(f"[TTS] Attempt {attempt}/6 failed: {exc}", file=sys.stderr, flush=True)
            await asyncio.sleep(1.5 * attempt)
    raise RuntimeError(f"edge-tts failed after 6 attempts: {last_err}")


def build_audio_track(
    chapters: list,
    work_dir: Path,
    voice: str,
    rate: str,
    tts_engine: str = "edge",
    kokoro_speed: float = 1.02,
    audio_dir: Path = None,
    pad_sec: float = 0.55,
):
    """Generate (or load pre-rendered) per-chapter TTS and concatenate into one broadcast-normalized M4A track."""
    chapter_durs = []
    padded_files = []
    timing = []

    raw_paths = []
    if audio_dir and audio_dir.is_dir():
        print(f"[TTS] Loading pre-rendered chapter audio from {audio_dir}", flush=True)
        for idx in range(len(chapters)):
            cand_wav = audio_dir / f"ch_{idx:02d}_raw.wav"
            cand_mp3 = audio_dir / f"ch_{idx:02d}_raw.mp3"
            if cand_wav.is_file():
                raw_paths.append(str(cand_wav))
            elif cand_mp3.is_file():
                raw_paths.append(str(cand_mp3))
            else:
                raise FileNotFoundError(f"Missing chapter audio ch_{idx:02d}_raw.(wav|mp3) in {audio_dir}")
    elif tts_engine == "kokoro":
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from synth_kokoro_narration import DEFAULT_WATERTECH_VOICE, KokoroEngine

        k_voice = voice if ("_" in voice or "+" in voice) else DEFAULT_WATERTECH_VOICE
        engine = KokoroEngine(voice=k_voice, speed=kokoro_speed)
        for idx, ch in enumerate(chapters):
            raw_wav = work_dir / f"ch_{idx:02d}_raw.wav"
            print(f"[KOKORO] Synthesizing chapter {idx + 1}/{len(chapters)}: {ch['pill']}", flush=True)
            engine.synthesize(ch["narration"], raw_wav)
            raw_paths.append(str(raw_wav))
    elif tts_engine == "vieneu":
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from synth_vieneu_narration import VieNeuEngine

        engine = VieNeuEngine(voice=voice)
        try:
            for idx, ch in enumerate(chapters):
                raw_wav = work_dir / f"ch_{idx:02d}_raw.wav"
                print(f"[VIENEU] Synthesizing chapter {idx + 1}/{len(chapters)}: {ch['pill']}", flush=True)
                engine.synthesize(ch["narration"], raw_wav)
                raw_paths.append(str(raw_wav))
        finally:
            engine.close()
    else:
        async def _gen_all():
            for idx, ch in enumerate(chapters):
                raw_mp3 = str(work_dir / f"ch_{idx:02d}_raw.mp3")
                print(f"[TTS] Synthesizing chapter {idx + 1}/{len(chapters)}: {ch['pill']}", flush=True)
                await synth_chapter_tts(ch["narration"], raw_mp3, voice, rate)

        asyncio.run(_gen_all())
        raw_paths = [str(work_dir / f"ch_{idx:02d}_raw.mp3") for idx in range(len(chapters))]

    cursor = 0.0
    for idx, ch in enumerate(chapters):
        raw_src = raw_paths[idx]
        raw_dur = ffprobe_duration(raw_src)
        default_lead = 0.40 if idx == 0 else 0.25
        default_tail = 1.25 if idx == len(chapters) - 1 else pad_sec
        lead = float(ch.get("lead_sec", default_lead))
        tail = float(ch.get("pause_after", default_tail))
        seg_wav = str(work_dir / f"ch_{idx:02d}_seg.wav")
        delay_ms = max(0, int(round(lead * 1000)))
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                raw_src,
                "-af",
                f"adelay={delay_ms}|{delay_ms},apad=pad_dur={max(0.05, tail):.2f}",
                "-ar",
                "48000",
                "-ac",
                "2",
                seg_wav,
            ]
        )
        seg_dur = ffprobe_duration(seg_wav)
        chapter_durs.append(seg_dur)
        padded_files.append(seg_wav)
        timing.append(
            {
                "index": idx,
                "pill": ch.get("pill", f"CH {idx + 1}"),
                "sub": ch.get("sub", ""),
                "visual_layer": ch.get("visual_layer", ch.get("scene_html") or "cad_v3"),
                "start": round(cursor, 3),
                "speech_start": round(cursor + lead, 3),
                "speech_end": round(cursor + lead + raw_dur, 3),
                "end": round(cursor + seg_dur, 3),
                "duration": round(seg_dur, 3),
                "narration": ch["narration"],
            }
        )
        cursor += seg_dur
        print(f"      -> raw={raw_dur:.2f}s, padded={seg_dur:.2f}s (lead={lead:.2f}s, tail={tail:.2f}s)", flush=True)

    concat_txt = work_dir / "audio_concat.txt"
    with open(concat_txt, "w", encoding="utf-8") as f:
        for p in padded_files:
            f.write(f"file '{Path(p).resolve().as_posix()}'\n")

    final_audio = str(work_dir / "narration_master.m4a")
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
            "highpass=f=70,acompressor=threshold=-18dB:ratio=2.5:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=11",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            "-ac",
            "2",
            final_audio,
        ]
    )
    total_dur = ffprobe_duration(final_audio)
    return final_audio, chapter_durs, total_dur, timing


def render_video(
    storyboard_path: Path,
    mode: str,
    out_mp4: Path,
    width: int,
    height: int,
    fps: int,
    voice: str,
    rate: str,
    tts_engine: str = "edge",
    kokoro_speed: float = 1.02,
    audio_dir: Path = None,
):
    t0 = time.time()
    sb = json.loads(storyboard_path.read_text(encoding="utf-8"))
    if mode not in sb["modes"]:
        raise ValueError(f"Unknown mode '{mode}'. Available: {list(sb['modes'].keys())}")

    mode_cfg = sb["modes"][mode]
    chapters = mode_cfg["chapters"]
    warmup_frames = int(mode_cfg.get("warmup_frames", 90))
    sim_html = (storyboard_path.parent.parent / sb["sim_file"]).resolve()
    if not sim_html.is_file():
        raise FileNotFoundError(f"Simulation HTML not found: {sim_html}")

    with tempfile.TemporaryDirectory(prefix="sim_render_") as tmp:
        work_dir = Path(tmp)
        audio_path, chapter_durs, total_audio_dur, timing = build_audio_track(
            chapters,
            work_dir,
            voice,
            rate,
            tts_engine=tts_engine,
            kokoro_speed=kokoro_speed,
            audio_dir=audio_dir,
        )
        chapter_frames = [max(1, int(round(d * fps))) for d in chapter_durs]
        total_frames = sum(chapter_frames)
        print(
            f"[RENDER] {sim_html.name} | mode={mode} | tts={tts_engine} | {width}x{height} @ {fps}fps | "
            f"total={total_audio_dur:.2f}s ({total_frames} frames)",
            flush=True,
        )
        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        # Export sidecar timing.json + captions.srt next to MP4
        try:
            sys.path.insert(0, str(Path(__file__).resolve().parent))
            from synth_kokoro_narration import build_srt

            srt_path = out_mp4.with_suffix(".srt")
            build_srt(timing, srt_path)
            timing_path = out_mp4.with_name(out_mp4.stem + "_timing.json")
            timing_path.write_text(
                json.dumps(
                    {
                        "storyboard": storyboard_path.name,
                        "mode": mode,
                        "fps": fps,
                        "total_duration": round(total_audio_dur, 3),
                        "chapters": timing,
                    },
                    ensure_ascii=False,
                    indent=2,
                ),
                encoding="utf-8",
            )
        except Exception as exc:
            print(f"[WARN] Could not export SRT/timing sidecar: {exc}", flush=True)

        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        ffmpeg_cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "image2pipe",
            "-vcodec",
            "mjpeg",
            "-framerate",
            str(fps),
            "-i",
            "-",
            "-i",
            audio_path,
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "18",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "copy",
            "-shortest",
            "-movflags",
            "+faststart",
            str(out_mp4),
        ]
        ff_proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)

        from playwright.sync_api import sync_playwright

        dt = 1.0 / fps
        rendered = 0
        t_cap_start = time.time()

        try:
            with sync_playwright() as p:
                browser = p.chromium.launch(
                    headless=True,
                    args=[
                        "--no-sandbox",
                        "--disable-dev-shm-usage",
                        "--disable-gpu-sandbox",
                        "--hide-scrollbars",
                    ],
                )
                repo_root = storyboard_path.parent.parent
                page_cache = {}

                def get_scene_page(rel_html: str, ch_obj: dict):
                    target = (repo_root / (rel_html or sb["sim_file"])).resolve()
                    if not target.is_file():
                        raise FileNotFoundError(f"Scene HTML not found: {target}")
                    key = str(target)
                    if key not in page_cache:
                        pg = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
                        pg.goto(f"file://{target}?capture=1", wait_until="load")
                        pg.evaluate("() => window.__SIM__.resize()")
                        pg.evaluate(
                            "([pill, sub, cap, params, warm, dt]) => {"
                            "  window.__SIM__.setChapter(pill, sub, cap);"
                            "  window.__SIM__.setTargetParams(params);"
                            "  window.__SIM__.warmup(warm, dt);"
                            "}",
                            [ch_obj["pill"], ch_obj["sub"], ch_obj["caption"], ch_obj.get("params"), warmup_frames, dt],
                        )
                        page_cache[key] = pg
                    return page_cache[key], target.name

                for ch_idx, (ch, n_frames) in enumerate(zip(chapters, chapter_frames)):
                    page, scene_name = get_scene_page(ch.get("scene_html") or sb["sim_file"], ch)
                    page.evaluate(
                        "([pill, sub, cap, params]) => {"
                        "  window.__SIM__.setChapter(pill, sub, cap);"
                        "  window.__SIM__.setTargetParams(params);"
                        "}",
                        [ch["pill"], ch["sub"], ch["caption"], ch.get("params")],
                    )
                    # Build frame-indexed cue schedule for this chapter
                    cues = sorted(ch.get("cues") or [], key=lambda c: float(c.get("at", 0.0)))
                    cue_schedule = []
                    for c in cues:
                        trigger_frame = min(n_frames - 1, max(0, int(round(float(c.get("at", 0.0)) * n_frames))))
                        cue_schedule.append((trigger_frame, c))
                    cue_ptr = 0

                    print(
                        f"[CHAPTER {ch_idx + 1}/{len(chapters)}] {ch['pill']} [{scene_name}] "
                        f"({n_frames} frames / {n_frames / fps:.2f}s, {len(cue_schedule)} cues)",
                        flush=True,
                    )

                    for f_idx in range(n_frames):
                        while cue_ptr < len(cue_schedule) and cue_schedule[cue_ptr][0] <= f_idx:
                            cue_obj = cue_schedule[cue_ptr][1]
                            page.evaluate("(cue) => window.__SIM__.applyCue(cue)", cue_obj)
                            cue_ptr += 1

                        prog_pct = ((rendered + 1) / total_frames) * 100.0
                        page.evaluate(
                            "([dt, pct]) => { window.__SIM__.setProgress(pct); return window.__SIM__.step(dt); }",
                            [dt, prog_pct],
                        )
                        jpg_bytes = page.screenshot(type="jpeg", quality=94)
                        ff_proc.stdin.write(jpg_bytes)
                        rendered += 1
                        if rendered % (fps * 5) == 0 or rendered == total_frames:
                            elapsed = time.time() - t_cap_start
                            speed = rendered / max(0.01, elapsed)
                            pct = rendered / total_frames * 100.0
                            print(
                                f"  progress: {rendered}/{total_frames} ({pct:.1f}%) | "
                                f"capture={speed:.1f} frames/s | elapsed={elapsed:.1f}s",
                                flush=True,
                            )

                browser.close()
        finally:
            if ff_proc.stdin:
                ff_proc.stdin.close()
            rc = ff_proc.wait()
            if rc != 0:
                raise RuntimeError(f"ffmpeg exited with status {rc}")

    total_wall = time.time() - t0
    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    final_dur = ffprobe_duration(str(out_mp4))
    print(
        f"[DONE] {out_mp4} | {final_dur:.2f}s | {size_mb:.2f} MB | wall={total_wall:.1f}s",
        flush=True,
    )
    return {
        "title": sb.get("title", mode),
        "mode_label": mode_cfg.get("label", mode),
        "duration": final_dur,
        "size_mb": size_mb,
        "wall_sec": total_wall,
    }


def send_telegram_video(mp4_path: Path, width: int, height: int, fps: int, meta: dict):
    bot_token = os.environ.get("TG_BOT_TOKEN", "").strip()
    chat_id = (os.environ.get("TG_CONTENT_CHAT_ID") or os.environ.get("TG_CHAT_ID") or "").strip()
    if not bot_token or not chat_id:
        print("[TELEGRAM] Skipped: TG_BOT_TOKEN or TG_CONTENT_CHAT_ID not configured.", flush=True)
        return

    run_url = ""
    if os.environ.get("GITHUB_SERVER_URL") and os.environ.get("GITHUB_REPOSITORY") and os.environ.get("GITHUB_RUN_ID"):
        run_url = (
            f"\n🔗 <a href=\"{os.environ['GITHUB_SERVER_URL']}/"
            f"{os.environ['GITHUB_REPOSITORY']}/actions/runs/{os.environ['GITHUB_RUN_ID']}\">"
            f"GitHub Actions Run #{os.environ.get('GITHUB_RUN_NUMBER', '')}</a>"
        )

    caption = (
        f"🎬 <b>VIDEO MÔ PHỎNG WATERTECH RENDER XONG!</b>\n\n"
        f"📌 <b>{meta['title']}</b>\n"
        f"🎞 Chế độ: <code>{meta['mode_label']}</code>\n"
        f"🖥 Chất lượng: <b>{width}×{height} · {fps}fps</b>\n"
        f"⏱ Thời lượng: <b>{meta['duration']:.1f}s</b> · Dung lượng: <b>{meta['size_mb']:.1f} MB</b>\n"
        f"⚡ Thời gian render: <b>{meta['wall_sec']:.0f}s</b> (GitHub Actions Public · 0đ)"
        f"{run_url}\n\n"
        f"🌐 Web tương tác: https://ngochuy2210.github.io/watertech-explained/\n"
        f"<i>💡 Video >48MB tự lưu trong GitHub Actions Artifacts (kèm .srt + _timing.json để ghép Blender v4)!</i>"
    )

    if meta["size_mb"] > 48.0:
        msg_url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
        res = subprocess.run(
            [
                "curl",
                "-sS",
                "--max-time",
                "30",
                "-d",
                f"chat_id={chat_id}",
                "-d",
                "parse_mode=HTML",
                "--data-urlencode",
                f"text={caption}",
                msg_url,
            ],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        print(f"[TELEGRAM] MP4 >48MB ({meta['size_mb']:.1f} MB): sent notification link instead ({res.returncode}).", flush=True)
        return

    url = f"https://api.telegram.org/bot{bot_token}/sendVideo"
    cmd = [
        "curl",
        "-sS",
        "--max-time",
        "180",
        "-F",
        f"chat_id={chat_id}",
        "-F",
        f"video=@{mp4_path}",
        "-F",
        "supports_streaming=true",
        "-F",
        f"width={width}",
        "-F",
        f"height={height}",
        "-F",
        f"duration={int(math.ceil(meta['duration']))}",
        "-F",
        "parse_mode=HTML",
        "-F",
        f"caption={caption}",
        url,
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Telegram sendVideo curl failed: {res.stderr}")
    data = json.loads(res.stdout)
    if not data.get("ok"):
        raise RuntimeError(f"Telegram sendVideo API error: {data}")
    print(f"[TELEGRAM] Delivered successfully! message_id={data['result']['message_id']}", flush=True)


def main():
    parser = argparse.ArgumentParser(description="Deterministic HTML5 Simulation Video Renderer (Engine v2/v3)")
    parser.add_argument("--storyboard", required=True, help="Path to storyboard JSON")
    parser.add_argument("--mode", default="demo_20s", help="Storyboard mode key")
    parser.add_argument("--out", default="output/sim_video.mp4", help="Output MP4 path")
    parser.add_argument("--resolution", default="1920x1080", help="WxH resolution, e.g. 1920x1080 or 1280x720")
    parser.add_argument("--fps", type=int, default=60, help="Target locked framerate (30 or 60)")
    parser.add_argument("--tts", choices=["edge", "kokoro", "vieneu"], default="kokoro", help="TTS provider (kokoro EN, vieneu VN 48kHz, or edge)")
    parser.add_argument("--voice", default="am_michael:0.6+bm_george:0.4", help="Voice (Kokoro EN blend, VieNeu VN e.g. Hải Đăng, or edge-tts)")
    parser.add_argument("--rate", default="+4%", help="edge-tts speaking rate")
    parser.add_argument("--kokoro-speed", type=float, default=1.02, help="Kokoro-82M speaking speed")
    parser.add_argument("--audio-dir", default="", help="Optional folder with pre-rendered ch_00_raw.wav files")
    parser.add_argument("--send-telegram", action="store_true", help="Send final MP4 directly to Telegram")
    args = parser.parse_args()

    w_str, h_str = args.resolution.lower().split("x", 1)
    width, height = int(w_str), int(h_str)
    out_path = Path(args.out).resolve()
    audio_dir = Path(args.audio_dir).resolve() if args.audio_dir else None

    meta = render_video(
        storyboard_path=Path(args.storyboard).resolve(),
        mode=args.mode,
        out_mp4=out_path,
        width=width,
        height=height,
        fps=args.fps,
        voice=args.voice,
        rate=args.rate,
        tts_engine=args.tts,
        kokoro_speed=args.kokoro_speed,
        audio_dir=audio_dir,
    )

    if args.send_telegram:
        send_telegram_video(out_path, width, height, args.fps, meta)


if __name__ == "__main__":
    main()
