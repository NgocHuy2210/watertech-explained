#!/usr/bin/env python3
"""FFmpeg Master Episode Assembler for EP #01 (Blender v4 GPU + Engine v3 Living CAD + Kokoro-82M).

Combines:
  1. Engine v3 1080p 60fps Living CAD video rendered from `storyboards/ep01_underground_resort_plant.json`
     (along with its continuous Kokoro-82M broadcast audio track & `_timing.json`).
  2. Photorealistic Blender v4 GPU Hero Renders (`surface_gpu_v4.png`, `resort_xray_reveal_60fps.mp4`,
     `eevee_3d_orbit_v4.mp4`) overlaid seamlessly onto Chapter 1 (`blender_hook`) and Chapter 9 (`blender_outro`).

Usage (Laptop GPU after Blender + Kokoro + CAD render):
  python scripts/assemble_ep01_master.py \
      --cad-video output/ep01_cad_60fps.mp4 \
      --timing output/ep01_cad_60fps_timing.json \
      --surface output/surface_gpu_v4.png \
      --xray-wipe output/resort_xray_reveal_60fps.mp4 \
      --orbit-3d output/eevee_3d_orbit_v4.mp4 \
      --out output/EP01_Underground_Resort_Plant_MASTER_1080p60.mp4
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path


def run_cmd(cmd, capture=False):
    return subprocess.run(
        cmd,
        check=True,
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.PIPE if capture else None,
        text=capture,
    )


def ffprobe_duration(path: Path) -> float:
    res = run_cmd(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture=True,
    )
    return float(res.stdout.strip())


def build_hook_segment(
    duration: float,
    fps: int,
    surface_png: Path,
    xray_wipe_mp4: Path,
    orbit_mp4: Path,
    out_mp4: Path,
):
    """Build Chapter 1 photorealistic hook: Surface push-in -> X-Ray Scanner Wipe -> 3D Cutaway Orbit."""
    wipe_dur = ffprobe_duration(xray_wipe_mp4)
    orbit_dur = ffprobe_duration(orbit_mp4)

    surf_dur = min(6.5, max(3.0, duration * 0.18))
    rem_after_wipe = max(2.0, duration - surf_dur - wipe_dur)

    with tempfile.TemporaryDirectory(prefix="ep01_hook_") as tmp:
        td = Path(tmp)
        part1 = td / "p1_surface.mp4"
        part2 = td / "p2_wipe.mp4"
        part3 = td / "p3_orbit.mp4"

        # Part 1: Gentle Ken Burns push-in on photorealistic surface still
        frames_p1 = max(1, int(round(surf_dur * fps)))
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-loop",
                "1",
                "-i",
                str(surface_png),
                "-vf",
                f"scale=2112:1188,zoompan=z='min(zoom+0.00022,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames_p1}:s=1920x1080:fps={fps},format=yuv420p",
                "-t",
                f"{surf_dur:.3f}",
                "-c:v",
                "libx264",
                "-preset",
                "fast",
                "-crf",
                "17",
                "-an",
                str(part1),
            ]
        )

        # Part 2: 60fps Cycles X-Ray Scanner Wipe
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(xray_wipe_mp4),
                "-vf",
                f"scale=1920:1080,fps={fps},format=yuv420p",
                "-c:v",
                "libx264",
                "-preset",
                "fast",
                "-crf",
                "17",
                "-an",
                str(part2),
            ]
        )

        # Part 3: Smooth slowed/looped 3D EEVEE Cutaway Orbit filling remainder of Chapter 1
        slow_factor = min(2.4, max(1.0, rem_after_wipe / max(0.5, orbit_dur)))
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-stream_loop",
                "-1",
                "-i",
                str(orbit_mp4),
                "-vf",
                f"setpts={slow_factor:.3f}*PTS,scale=1920:1080,fps={fps},format=yuv420p",
                "-t",
                f"{rem_after_wipe:.3f}",
                "-c:v",
                "libx264",
                "-preset",
                "fast",
                "-crf",
                "17",
                "-an",
                str(part3),
            ]
        )

        concat_txt = td / "hook_concat.txt"
        concat_txt.write_text(
            f"file '{part1.resolve().as_posix()}'\n"
            f"file '{part2.resolve().as_posix()}'\n"
            f"file '{part3.resolve().as_posix()}'\n",
            encoding="utf-8",
        )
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
                "-t",
                f"{duration:.3f}",
                "-c:v",
                "libx264",
                "-preset",
                "medium",
                "-crf",
                "17",
                "-pix_fmt",
                "yuv420p",
                "-an",
                str(out_mp4),
            ]
        )


def build_outro_segment(duration: float, fps: int, orbit_mp4: Path, xray_png: Path, out_mp4: Path):
    """Build Chapter 9 closing visual: slow 3D EEVEE Cutaway Orbit -> X-Ray Hero Still hold."""
    orbit_dur = ffprobe_duration(orbit_mp4)
    orbit_span = duration * 0.65 if (xray_png and xray_png.is_file()) else duration
    slow_factor = min(2.2, max(1.0, orbit_span / max(0.5, orbit_dur)))

    with tempfile.TemporaryDirectory(prefix="ep01_outro_") as tmp:
        td = Path(tmp)
        p1 = td / "outro_orbit.mp4"
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-stream_loop",
                "-1",
                "-i",
                str(orbit_mp4),
                "-vf",
                f"setpts={slow_factor:.3f}*PTS,scale=1920:1080,fps={fps},format=yuv420p",
                "-t",
                f"{orbit_span:.3f}",
                "-c:v",
                "libx264",
                "-preset",
                "fast",
                "-crf",
                "17",
                "-an",
                str(p1),
            ]
        )

        if xray_png and xray_png.is_file() and (duration - orbit_span) > 1.5:
            p2 = td / "outro_still.mp4"
            still_dur = duration - orbit_span
            frames_p2 = max(1, int(round(still_dur * fps)))
            run_cmd(
                [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-loop",
                    "1",
                    "-i",
                    str(xray_png),
                    "-vf",
                    f"scale=2112:1188,zoompan=z='max(1.06-on*0.00012,1.0)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames_p2}:s=1920x1080:fps={fps},fade=t=out:st={max(0.0, still_dur - 1.2):.2f}:d=1.2,format=yuv420p",
                    "-t",
                    f"{still_dur:.3f}",
                    "-c:v",
                    "libx264",
                    "-preset",
                    "fast",
                    "-crf",
                    "17",
                    "-an",
                    str(p2),
                ]
            )
            concat_txt = td / "outro_concat.txt"
            concat_txt.write_text(
                f"file '{p1.resolve().as_posix()}'\nfile '{p2.resolve().as_posix()}'\n",
                encoding="utf-8",
            )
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
                    "-t",
                    f"{duration:.3f}",
                    "-c:v",
                    "libx264",
                    "-preset",
                    "medium",
                    "-crf",
                    "17",
                    "-pix_fmt",
                    "yuv420p",
                    "-an",
                    str(out_mp4),
                ]
            )
        else:
            run_cmd(["ffmpeg", "-y", "-v", "error", "-i", str(p1), "-c", "copy", str(out_mp4)])


def assemble_master(
    cad_video: Path,
    timing_json: Path,
    surface_png: Path,
    xray_wipe_mp4: Path,
    orbit_mp4: Path,
    xray_still_png: Path,
    out_mp4: Path,
):
    meta = json.loads(timing_json.read_text(encoding="utf-8"))
    fps = int(meta.get("fps") or 60)
    chapters = meta["chapters"]
    ch_first = chapters[0]
    ch_last = chapters[-1]

    hook_end = float(ch_first["end"])
    outro_start = float(ch_last["start"])
    outro_dur = float(ch_last["duration"])
    cad_mid_dur = max(1.0, outro_start - hook_end)

    print(
        f"[ASSEMBLE] Hook=0..{hook_end:.2f}s (Blender v4) | "
        f"CAD={hook_end:.2f}..{outro_start:.2f}s ({cad_mid_dur:.1f}s) | "
        f"Outro={outro_start:.2f}..{ch_last['end']:.2f}s (Blender v4)",
        flush=True,
    )

    with tempfile.TemporaryDirectory(prefix="ep01_master_") as tmp:
        td = Path(tmp)
        seg_hook = td / "01_hook.mp4"
        seg_cad = td / "02_cad_core.mp4"
        seg_outro = td / "03_outro.mp4"
        video_only = td / "master_video_only.mp4"

        build_hook_segment(hook_end, fps, surface_png, xray_wipe_mp4, orbit_mp4, seg_hook)

        # Slice Living CAD core section cleanly
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-ss",
                f"{hook_end:.3f}",
                "-i",
                str(cad_video),
                "-t",
                f"{cad_mid_dur:.3f}",
                "-vf",
                f"scale=1920:1080,fps={fps},format=yuv420p",
                "-c:v",
                "libx264",
                "-preset",
                "medium",
                "-crf",
                "17",
                "-an",
                str(seg_cad),
            ]
        )

        build_outro_segment(outro_dur, fps, orbit_mp4, xray_still_png, seg_outro)

        # Concatenate video segments cleanly
        concat_txt = td / "master_concat.txt"
        concat_txt.write_text(
            f"file '{seg_hook.resolve().as_posix()}'\n"
            f"file '{seg_cad.resolve().as_posix()}'\n"
            f"file '{seg_outro.resolve().as_posix()}'\n",
            encoding="utf-8",
        )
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
                "-c",
                "copy",
                str(video_only),
            ]
        )

        # Mux continuous Kokoro-82M broadcast narration audio from cad_video
        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        run_cmd(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(video_only),
                "-i",
                str(cad_video),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0",
                "-c:v",
                "copy",
                "-c:a",
                "copy",
                "-shortest",
                "-movflags",
                "+faststart",
                str(out_mp4),
            ]
        )

    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    final_dur = ffprobe_duration(out_mp4)
    print(f"[DONE] EP #01 YouTube Master ready: {out_mp4} ({final_dur:.1f}s / {final_dur/60:.2f} min · {size_mb:.1f} MB)", flush=True)


def main():
    parser = argparse.ArgumentParser(description="Assemble EP #01 YouTube Master (Blender v4 + Living CAD v3 + Kokoro-82M)")
    parser.add_argument("--cad-video", required=True, help="Full-episode Living CAD video with Kokoro-82M audio")
    parser.add_argument("--timing", required=True, help="Sidecar _timing.json generated by render_sim_video.py")
    parser.add_argument("--surface", default="output/surface_gpu_v4.png", help="Blender v4 surface still PNG")
    parser.add_argument("--xray-wipe", default="output/resort_xray_reveal_60fps.mp4", help="Blender v4 60fps X-ray wipe MP4")
    parser.add_argument("--orbit-3d", default="output/eevee_3d_orbit_v4.mp4", help="Blender v4 3D EEVEE orbit MP4")
    parser.add_argument("--xray-still", default="output/resort_xray_gpu_v4.png", help="Optional Blender v4 X-ray hero still PNG")
    parser.add_argument("--out", default="output/EP01_Underground_Resort_Plant_MASTER_1080p60.mp4")
    args = parser.parse_args()

    xray_still = Path(args.xray_still).resolve() if args.xray_still else None
    assemble_master(
        cad_video=Path(args.cad_video).resolve(),
        timing_json=Path(args.timing).resolve(),
        surface_png=Path(args.surface).resolve(),
        xray_wipe_mp4=Path(args.xray_wipe).resolve(),
        orbit_mp4=Path(args.orbit_3d).resolve(),
        xray_still_png=xray_still,
        out_mp4=Path(args.out).resolve(),
    )


if __name__ == "__main__":
    main()
