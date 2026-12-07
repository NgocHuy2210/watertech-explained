#!/usr/bin/env python3
"""VieNeu-TTS v3 Broadcast Vietnamese Narration Synthesizer (Apache 2.0, 48 kHz, CPU-friendly).

Provides a drop-in engine for `render_sim_video.py --tts vieneu` with:
  - 48 kHz natural Vietnamese speech (default preset: `Hải Đăng`, Northern Male natural)
  - Optional zero-shot instant voice cloning via `ref_audio` (3-8s clean voice clip)
  - Single-load lifecycle across all storyboard chapters + clean `.close()`
"""
import re
from pathlib import Path

DEFAULT_VN_VOICE = "Hải Đăng"


class VieNeuEngine:
    """Wrapper around `vieneu.Vieneu` v3 Turbo (Apache 2.0) for chapter-by-chapter synthesis."""

    def __init__(self, voice: str = DEFAULT_VN_VOICE, ref_audio: str = "", ref_text: str = ""):
        from vieneu import Vieneu  # type: ignore

        self.voice_name = (voice or "").strip() or DEFAULT_VN_VOICE
        # Guard against accidentally passing an English Kokoro/Edge voice string into VieNeu
        if any(self.voice_name.startswith(p) for p in ("am_", "af_", "bm_", "bf_", "en-US-", "en-GB-")):
            self.voice_name = DEFAULT_VN_VOICE

        self._tts = Vieneu()
        self._voice_obj = None
        if ref_audio and Path(ref_audio).is_file():
            self._voice_obj = self._tts.encode_reference(str(ref_audio), ref_text=ref_text or None)
            print(f"[VIENEU] Loaded custom cloned voice from {ref_audio}", flush=True)
        else:
            try:
                self._voice_obj = self._tts.get_preset_voice(self.voice_name)
                print(f"[VIENEU] Loaded preset voice: {self.voice_name} (48kHz CPU)", flush=True)
            except Exception as exc:
                print(f"[VIENEU] Preset '{self.voice_name}' not found ({exc}); falling back to '{DEFAULT_VN_VOICE}'", flush=True)
                self._voice_obj = self._tts.get_preset_voice(DEFAULT_VN_VOICE)

    def synthesize(self, text: str, out_wav: Path) -> None:
        clean_text = re.sub(r"\s+", " ", (text or "").strip())
        if not clean_text:
            raise ValueError("Empty Vietnamese narration text.")
        audio = self._tts.infer(text=clean_text, voice=self._voice_obj)
        out_wav.parent.mkdir(parents=True, exist_ok=True)
        self._tts.save(audio, str(out_wav))

    def close(self) -> None:
        if hasattr(self._tts, "close"):
            try:
                self._tts.close()
            except Exception:
                pass
