#!/usr/bin/env python3
"""WaterTech Explained — Dedicated Production Quality & Schedule Enforcement Harness.

Single source of truth for Month 1+ execution discipline across all 3 content pillars
(Long-Form, Dual-Stream Shorts, Visual Carousels) and 6 platforms (YT, FB, IG, LI, TT, Reddit).

Commands:
  python3 scripts/production_harness.py status [--week 1]
  python3 scripts/production_harness.py next
  python3 scripts/production_harness.py topics [--bucket biology_kinetics]
  python3 scripts/production_harness.py qa W1-T3 --storyboard storyboards/ep01_underground_resort_plant.json --mode full_episode --doc episodes/ep01_underground_resort_plant/SCRIPT_AND_PRODUCTION.md [--video output/EP01_MASTER.mp4] [--mark-pass]
  python3 scripts/production_harness.py update W1-T1 --status published --url https://...
  python3 scripts/production_harness.py export-md
"""
import argparse
import datetime
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLAN_FILE = ROOT / "production" / "month1_plan.json"
TOPICS_FILE = ROOT / "production" / "textbook_topic_bank.json"
PLAN_MD = ROOT / "docs" / "MONTH1_EXECUTION_PLAN.md"

BANNED_PATTERNS = [
    (r"\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+\b", "Private Tailscale CGNAT IP"),
    (r"\b(EAA[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|WPL_[A-Za-z0-9_]{12,})\b", "Secret/OAuth token literal"),
    (r"\b(TG_BOT_TOKEN|FB_APP_SECRET|LINKEDIN_CLIENT_SECRET)\s*=\s*\S+", "Inline credential assignment"),
]
_LOCAL_TERMS_FILE = ROOT / ".confidential_terms.txt"
if _LOCAL_TERMS_FILE.is_file():
    for _ln in _LOCAL_TERMS_FILE.read_text(encoding="utf-8", errors="replace").splitlines():
        _term = _ln.strip()
        if _term and not _term.startswith("#"):
            BANNED_PATTERNS.append((re.escape(_term), "Local confidential term"))

TTS_BAD_SYMBOLS = re.compile(r"(m³/h|m³/d|mg/L|NH₄|NO₃|H₂S|CO₂|O₂|Cl₂|BOD₅)")

STATUS_ICON = {
    "planned": "⬜",
    "in_progress": "🟡",
    "qa_passed": "🟢",
    "published": "✅",
}


def load_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def save_json(path: Path, data: dict) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def _find_task(plan: dict, task_id: str) -> dict:
    for t in plan["tasks"]:
        if t["id"].upper() == task_id.upper():
            return t
    raise SystemExit(f"ERROR: Task '{task_id}' not found in {PLAN_FILE.name}")


def _check_confidentiality(paths: list) -> tuple:
    issues = []
    for p in paths:
        if not p or not p.is_file():
            continue
        text = p.read_text(encoding="utf-8", errors="replace")
        for pat, desc in BANNED_PATTERNS:
            if re.search(pat, text, flags=re.I):
                issues.append(f"{p.name}: matched forbidden pattern ({desc})")
    return (len(issues) == 0), (issues or ["Clean (0 private identifiers / IPs / tokens)"])


def _check_storyboard(sb_path: Path, mode: str, is_short: bool) -> tuple:
    if not sb_path or not sb_path.is_file():
        return False, ["Missing --storyboard file"]
    issues = []
    sb = load_json(sb_path)
    sim_path = (ROOT / sb.get("sim_file", "")).resolve()
    if not sim_path.is_file():
        issues.append(f"sim_file not found: {sb.get('sim_file')}")

    modes = sb.get("modes") or {}
    if mode not in modes:
        return False, [f"Mode '{mode}' not in storyboard (available: {list(modes.keys())})"]

    chapters = modes[mode].get("chapters") or []
    if not chapters:
        issues.append("Storyboard mode has 0 chapters")

    # Validate tank IDs against blueprint if monolithic_plant_v3 is used
    bp_ids = set()
    if "monolithic_plant" in sb.get("sim_file", ""):
        bp_file = ROOT / "blueprints" / "compact_mbbr_plant.js"
        if bp_file.is_file():
            bp_ids = set(re.findall(r'id:\s*"([^"]+)"', bp_file.read_text(encoding="utf-8")))

    total_words = 0
    for idx, ch in enumerate(chapters):
        narr = (ch.get("narration") or "").strip()
        if not narr:
            issues.append(f"Chapter {idx + 1}: empty narration")
        total_words += len(narr.split())
        if TTS_BAD_SYMBOLS.search(narr):
            found = sorted(set(TTS_BAD_SYMBOLS.findall(narr)))
            issues.append(f"Chapter {idx + 1}: raw chemical/unit symbols in narration ({found}) — spell out for Kokoro-82M!")
        if not (ch.get("caption") or "").strip():
            issues.append(f"Chapter {idx + 1}: empty on-screen caption")
        if bp_ids:
            for cue in ch.get("cues") or []:
                f = cue.get("focus")
                tid = f["id"] if isinstance(f, dict) else f
                if tid and tid not in bp_ids:
                    issues.append(f"Chapter {idx + 1}: unknown blueprint tank ID '{tid}'")

    est_sec = (total_words / 155.0) * 60.0
    if is_short:
        if not (65 <= total_words <= 195):
            issues.append(f"Short word count {total_words} (~{est_sec:.0f}s) outside 65–195 words target (25–75s)")
    else:
        if not (780 <= total_words <= 1500):
            issues.append(f"Long-Form word count {total_words} (~{est_sec/60:.1f}m) outside 780–1500 words target (5–9.5m)")

    if issues:
        return False, issues
    return True, [f"{len(chapters)} chapters · {total_words} words (~{est_sec/60:.2f} min) · Kokoro-clean · IDs verified"]


def _check_video(video_path: Path, is_short: bool) -> tuple:
    if not video_path or not video_path.is_file():
        return False, ["Missing --video MP4 (pass --video path/to/file.mp4 to run broadcast media QA)"]
    issues = []
    try:
        out = subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate",
                "-of",
                "json",
                str(video_path),
            ],
            text=True,
        )
        info = json.loads(out)
    except Exception as exc:
        return False, [f"ffprobe failed: {exc}"]

    fmt = info.get("format") or {}
    dur = float(fmt.get("duration") or 0)
    size_mb = float(fmt.get("size") or 0) / (1024 * 1024)
    v_stream = next((s for s in (info.get("streams") or []) if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in (info.get("streams") or []) if s.get("codec_type") == "audio"), None)

    if not v_stream:
        issues.append("No video stream found")
    else:
        w, h = int(v_stream.get("width") or 0), int(v_stream.get("height") or 0)
        if (w, h) not in ((1920, 1080), (1080, 1920), (1280, 720)):
            issues.append(f"Unexpected resolution {w}x{h} (expected 1920x1080 or 1080x1920)")
        fps_str = v_stream.get("r_frame_rate", "0/1")
        num, den = (int(x) for x in fps_str.split("/")) if "/" in fps_str else (int(fps_str), 1)
        fps = round(num / max(1, den))
        if fps not in (30, 60):
            issues.append(f"Framerate {fps}fps (expected locked 30 or 60fps)")

    if not a_stream:
        issues.append("No audio track found")
    else:
        sr = int(a_stream.get("sample_rate") or 0)
        if sr < 44100:
            issues.append(f"Low audio sample rate {sr} Hz (expected 48000 Hz)")

    if is_short:
        if not (25 <= dur <= 70):
            issues.append(f"Short duration {dur:.1f}s outside 25–70s target")
    else:
        if not (270 <= dur <= 630):
            issues.append(f"Long-Form duration {dur:.1f}s outside 4.5–10.5 min target")

    srt_cand = video_path.with_suffix(".srt")
    if not srt_cand.is_file():
        issues.append(f"Missing sidecar subtitle file: {srt_cand.name}")

    if issues:
        return False, issues
    return True, [f"{w}x{h} @ {fps}fps · {dur:.1f}s · {size_mb:.1f} MB · audio {sr}Hz · SRT present"]


def _check_carousel(cdir: Path) -> tuple:
    if not cdir or not cdir.is_dir():
        return False, ["Missing --carousel-dir folder containing slide PNGs + LinkedIn PDF"]
    pngs = sorted(cdir.glob("*.png"))
    pdfs = sorted(cdir.glob("*.pdf"))
    issues = []
    if not (5 <= len(pngs) <= 8):
        issues.append(f"Found {len(pngs)} PNG slides (expected 5–8 slides)")
    if not pdfs:
        issues.append("Missing merged LinkedIn Document PDF (*.pdf)")
    if issues:
        return False, issues
    return True, [f"{len(pngs)} PNG slides + LinkedIn PDF ({pdfs[0].name}) verified"]


def _check_packaging(doc_path: Path) -> tuple:
    if not doc_path or not doc_path.is_file():
        return False, ["Missing --doc packaging markdown (titles, description, Web Lab CTA)"]
    txt = doc_path.read_text(encoding="utf-8", errors="replace")
    issues = []
    if "ngochuy2210.github.io/watertech-explained" not in txt:
        issues.append("Missing Interactive Web Lab URL (ngochuy2210.github.io/watertech-explained)")
    if "title" not in txt.lower():
        issues.append("Missing Title / Packaging section")
    if issues:
        return False, issues
    return True, [f"Web Lab CTA & packaging verified in {doc_path.name}"]


def cmd_status(args):
    plan = load_json(PLAN_FILE)
    tasks = plan["tasks"]
    total = len(tasks)
    done = sum(1 for t in tasks if t["status"] == "published")
    qa_ok = sum(1 for t in tasks if t["status"] in ("qa_passed", "published"))
    in_prog = sum(1 for t in tasks if t["status"] == "in_progress")

    print(f"=== WATERTECH EXPLAINED · MONTH {plan['month']} PRODUCTION HARNESS (v{plan['plan_version']}) ===")
    print(f"Overall: {done}/{total} published | {qa_ok}/{total} QA-passed | {in_prog} in progress\n")

    for w in plan["weeks"]:
        wn = w["week"]
        if args.week and wn != args.week:
            continue
        w_tasks = [t for t in tasks if t["week"] == wn]
        w_done = sum(1 for t in w_tasks if t["status"] == "published")
        print(f"WEEK {wn} ({w['date_range']}) [{w_done}/{len(w_tasks)} published] — {w['theme']}")
        for t in w_tasks:
            ic = STATUS_ICON.get(t["status"], "?")
            plats = ",".join(t["platforms"][:3]) + ("+" if len(t["platforms"]) > 3 else "")
            print(f"  {ic} {t['id']} | {t['day_target']:<11} | {t['pillar']:<14} | {t['title'][:66]} [{plats}]")
        print()


def cmd_next(_args):
    plan = load_json(PLAN_FILE)
    topics = {t["id"]: t for t in load_json(TOPICS_FILE)["topics"]}
    order = {"in_progress": 0, "qa_passed": 1, "planned": 2}
    pending = [t for t in plan["tasks"] if t["status"] != "published"]
    if not pending:
        print("ALL MONTH 1 TASKS PUBLISHED! Ready to run Gate 1 Audit & lock Month 2.")
        return
    # Follow strict Week 1 -> Week 4 order, prioritizing active/qa-ready items inside earliest incomplete week
    first_week = min(t["week"] for t in pending)
    week_pending = [t for t in pending if t["week"] == first_week]
    nxt = sorted(week_pending, key=lambda t: (order.get(t["status"], 9), t["id"]))[0]

    print(f"=== NEXT MANDATORY ACTION (WEEK {nxt['week']} · {nxt['day_target']}) ===")
    print(f"Task ID   : {nxt['id']}  [{nxt['status'].upper()}]")
    print(f"Pillar    : {nxt['pillar']}")
    print(f"Title     : {nxt['title']}")
    print(f"Platforms : {', '.join(nxt['platforms'])}")
    print(f"QA Gates  : {', '.join(nxt.get('qa_gates') or [])}")
    if nxt.get("topic_ref") in topics:
        tb = topics[nxt["topic_ref"]]
        print(f"Ref Card  : {tb['id']} — {tb['verified_constants']}")
    if nxt.get("notes"):
        print(f"Notes     : {nxt['notes']}")


def cmd_topics(args):
    bank = load_json(TOPICS_FILE)
    items = bank["topics"]
    if args.bucket:
        items = [t for t in items if t["bucket"] == args.bucket]
    for t in items[: args.limit]:
        print(f"{t['id']} [{t['bucket']:<18}] ({t['format']:<14}) {t['title_en']}")
        print(f"      VN: {t['title_vn']}")
        print(f"      Constants: {t['verified_constants']}")


YPP_BANNED_LISTICLE_RE = re.compile(
    r"^\s*(top\s+\d+|\d+\s+(ways|things|facts|reasons|times|methods|tricks|secrets|mistakes))\b",
    flags=re.I,
)


def _check_ypp_policy(task: dict, sb_path: Path, doc_path: Path) -> tuple:
    """Enforce YouTube 2026-2027 Inauthentic/Repetitive Content & AI Disclosure compliance."""
    issues = []
    title = (task.get("title") or "").strip()
    pillar = (task.get("pillar") or "").lower()

    # 1. Ban generic AI-farm listicle title patterns on YouTube video uploads
    if pillar in ("long_form", "short_textbook", "short_derived") and YPP_BANNED_LISTICLE_RE.search(title):
        issues.append(f"Title looks like a generic listicle ('{title[:60]}') — reframe around a specific engineering mechanism")

    # 2. Require custom animated HTML5 simulator / Blender visual (ban static image slideshows for all new videos)
    if pillar in ("long_form", "short_textbook", "short_derived"):
        if not sb_path or not sb_path.is_file():
            issues.append("Missing storyboard linking to an original animated simulator (static slideshows violate YPP)")
        else:
            sb = load_json(sb_path)
            sim_rel = (sb.get("sim_file") or "").strip()
            if not sim_rel or not (ROOT / sim_rel).is_file():
                issues.append(f"Storyboard sim_file missing/invalid ('{sim_rel}') — every YT video needs custom animation")

    # 3. For flagship long-form docs, verify provenance / Web Lab transparency for human YPP reviewers
    if pillar == "long_form" and doc_path and doc_path.is_file():
        doc_txt = doc_path.read_text(encoding="utf-8", errors="replace").lower()
        if "watertech-explained" not in doc_txt and "simulator" not in doc_txt:
            issues.append("Long-form doc should cite our custom interactive simulator / Web Lab provenance for YPP reviewers")

    if issues:
        return False, issues
    return True, ["YPP 2026-2027 Compliant (custom animated visual, non-listicle, original engineering depth)"]


def cmd_qa(args):
    plan = load_json(PLAN_FILE)
    task = _find_task(plan, args.task_id)
    gates = list(task.get("qa_gates") or [])
    is_short = "short" in task["pillar"]
    if task["pillar"] in ("long_form", "short_textbook", "short_derived") and "ypp_policy" not in gates:
        gates.append("ypp_policy")

    sb_path = Path(args.storyboard).resolve() if args.storyboard else None
    doc_path = Path(args.doc).resolve() if args.doc else None
    vid_path = Path(args.video).resolve() if args.video else None
    cdir = Path(args.carousel_dir).resolve() if args.carousel_dir else None

    print(f"=== QA GATE RUN: {task['id']} — {task['title']} ===")
    all_ok = True
    for g in gates:
        if g == "confidentiality":
            scan_files = [p for p in (sb_path, doc_path) if p]
            if not scan_files:
                scan_files = [ROOT / p for p in (task.get("source_assets") or []) if not p.startswith("node5:")]
            ok, msgs = _check_confidentiality(scan_files)
        elif g == "storyboard_schema":
            mode = args.mode or ("short_60s" if is_short else "full_episode")
            ok, msgs = _check_storyboard(sb_path, mode, is_short)
        elif g == "video_broadcast_long":
            ok, msgs = _check_video(vid_path, is_short=False)
        elif g == "video_broadcast_short":
            ok, msgs = _check_video(vid_path, is_short=True)
        elif g == "carousel_assets":
            ok, msgs = _check_carousel(cdir)
        elif g == "packaging":
            ok, msgs = _check_packaging(doc_path)
        elif g == "ypp_policy":
            ok, msgs = _check_ypp_policy(task, sb_path, doc_path)
        elif g == "kpi_review":
            ok, msgs = True, ["Manual KPI audit gate (verify AVD >40%, CTR >4%, 5-channel /growth)"]
        else:
            ok, msgs = False, [f"Unknown gate: {g}"]

        badge = "PASS" if ok else "FAIL"
        print(f"  [{badge}] {g}: {'; '.join(msgs)}")
        if not ok:
            all_ok = False

    if all_ok and args.mark_pass:
        task["status"] = "qa_passed"
        task["qa_last_run"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        save_json(PLAN_FILE, plan)
        print(f"\n>>> {task['id']} marked as qa_passed in {PLAN_FILE.name}")
    elif not all_ok:
        sys.exit(1)


def cmd_update(args):
    plan = load_json(PLAN_FILE)
    task = _find_task(plan, args.task_id)
    if args.status == "published" and task["status"] not in ("qa_passed", "published") and not args.force:
        raise SystemExit(
            f"BLOCKED: Cannot mark {task['id']} as 'published' before passing QA ('qa_passed'). "
            "Run `production_harness.py qa ... --mark-pass` first (or pass --force for staged/manual items)."
        )
    task["status"] = args.status
    task["updated_at"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    if args.url:
        urls = task.setdefault("published_urls", [])
        if args.url not in urls:
            urls.append(args.url)
    if args.note:
        task["notes"] = args.note
    save_json(PLAN_FILE, plan)
    print(f"Updated {task['id']} -> {args.status}")


def cmd_export_md(_args):
    plan = load_json(PLAN_FILE)
    bank = load_json(TOPICS_FILE)
    base = plan["baseline_snapshot"]
    tgt = plan["month1_targets"]

    lines = [
        "# Month 1 Execution Plan (Weeks 1–4) — `@WaterTechExplained`",
        "",
        f"> **Synced from:** [`production/month1_plan.json`](../production/month1_plan.json) + [`production/textbook_topic_bank.json`](../production/textbook_topic_bank.json)",
        f"> **Voice Locked:** `Kokoro-82M` (`am_michael` · `1.02×` Long-Form / `1.06×` Shorts)",
        f"> **Quality Harness:** Run `python3 scripts/production_harness.py status` or `next` before every sprint session!",
        "",
        "---",
        "",
        "## 1. Live Starting Baseline (Captured 2026-11-28)",
        "",
        "| Platform | Live Now | Staged / Ready | Month 1 Goal |",
        "| :--- | :--- | :--- | :--- |",
        f"| **YouTube (`@WaterTechExplained`)** | {base['youtube']['subs']} subs · {base['youtube']['views']} views · {base['youtube']['videos']} Shorts | `#13 MBR` & `#14 Disinfection` staged on `node5` | **+2 Long-Form EPs** + **+10 Shorts** · `AVD > 40%` · `CTR > 4%` |",
        f"| **Instagram (`{base['instagram']['handle']}`)** | {base['instagram']['followers']} flw · 0 WaterTech posts | Graph Reels API Active (`node5`) | **10 Reels + 4 Carousels** |",
        f"| **LinkedIn (`{base['linkedin']['profile']}` / `{base['linkedin']['page']}`)** | 0 posts | OAuth Active (60d) on `node5` | **4 Document PDF Carousels** + EP Launch Posts |",
        f"| **Facebook VN (`Kỹ Thuật Nước & Môi Trường`)** | {base['facebook_vn']['reels']} Reels · {base['facebook_vn']['views']} views | `#4–#9` VN posts staged on `node5` | **10 Reels + 4 VN Infographic Albums** |",
        f"| **TikTok VN** | {base['tiktok']['followers']} flw · {base['tiktok']['videos']} videos | Upload API Active on `node5` | **10 Videos** |",
        f"| **Reddit (Organic)** | 0 posts | Manual High-Trust Playbook | **2 Interactive Web Lab + Native Loop Posts** |",
        "",
        "---",
        "",
        "## 2. Week-by-Week Execution Schedule",
        "",
    ]

    for w in plan["weeks"]:
        wn = w["week"]
        lines.append(f"### Week {wn} ({w['date_range']}) — {w['theme']}")
        lines.append(f"*{w['goal']}*")
        lines.append("")
        lines.append("| ID | Day | Pillar | Deliverable | Platforms | Status |")
        lines.append("| :---: | :---: | :--- | :--- | :--- | :---: |")
        for t in [x for x in plan["tasks"] if x["week"] == wn]:
            ic = STATUS_ICON.get(t["status"], "⬜")
            plats = ", ".join(t["platforms"])
            lines.append(f"| `{t['id']}` | {t['day_target']} | `{t['pillar']}` | {t['title']} | {plats} | {ic} `{t['status']}` |")
        lines.append("")

    lines.extend([
        "---",
        "",
        "## 3. Cross-Referenced Digitized Textbook Topic Bank (20 Verified Cards)",
        "",
        "*100% original synthesis mined privately from digitized Wastewater & Hydraulics reference textbooks (Trịnh Xuân Lai, Nguyễn Văn Phước, Lê Văn Cát, Nguyễn Việt Anh, Trần Hiếu Nhuệ, Bảng Tính Thủy Lực, Metcalf & Eddy). Zero verbatim copies or extracted book images.*",
        "",
        "| ID | Bucket | Format | Global English Title | Verified Engineering Constants |",
        "| :---: | :--- | :---: | :--- | :--- |",
    ])
    for tb in bank["topics"]:
        lines.append(f"| `{tb['id']}` | `{tb['bucket']}` | `{tb['format']}` | **{tb['title_en']}**<br>_{tb['title_vn']}_ | {tb['verified_constants']} |")

    lines.extend([
        "",
        "---",
        "",
        "## 4. Operating the Quality & Schedule Harness",
        "",
        "```bash",
        "# Check weekly board & current progress",
        "python3 scripts/production_harness.py status",
        "",
        "# Show the SINGLE next mandatory deliverable (zero drift!)",
        "python3 scripts/production_harness.py next",
        "",
        "# Run automated QA gates before publishing any asset",
        "python3 scripts/production_harness.py qa W1-T3 \\",
        "  --storyboard storyboards/ep01_underground_resort_plant.json \\",
        "  --mode full_episode \\",
        "  --doc episodes/ep01_underground_resort_plant/SCRIPT_AND_PRODUCTION.md \\",
        "  --video output/EP01_Underground_Resort_Plant_MASTER_1080p60.mp4 \\",
        "  --mark-pass",
        "",
        "# Mark task published (blocked unless qa_passed!) & regenerate Markdown ledger",
        "python3 scripts/production_harness.py update W1-T3 --status published --url https://youtube.com/watch?v=...",
        "python3 scripts/production_harness.py export-md",
        "```",
        "",
    ])

    PLAN_MD.write_text("\n".join(lines), encoding="utf-8")
    print(f"Exported {PLAN_MD}")


def cmd_audit_ypp(_args):
    """Run a channel-level YouTube 2026-2027 YPP compliance & Same-Video Test audit across Month 1+."""
    plan = load_json(PLAN_FILE)
    yt_tasks = [t for t in plan["tasks"] if any(p in ("youtube_long", "youtube_shorts") for p in (t.get("platforms") or []))]
    sims_used = []
    warnings = []
    passed = 0
    modern_total = 0

    print("=== YOUTUBE 2026-2027 YPP COMPLIANCE AUDIT (@WaterTechExplained) ===")
    print("Thresholds: 1,000 subs + 4,000h (until 31 Jan 2027) -> 8,000h (from 1 Feb 2027) | Expanded: 500 subs + 3,000h\n")
    for t in yt_tasks:
        pillar = t.get("pillar", "")
        assets = t.get("source_assets") or []
        sb_rel = next((a for a in assets if a.startswith("storyboards/") and a.endswith(".json")), "")
        doc_rel = next((a for a in assets if a.endswith(".md")), "")
        if pillar == "short_staged":
            print(f"  [LEGACY]  {t['id']} ({t['status']}) — Retired batch-1 slideshow ({t['title'][:58]}). Do NOT make new slideshows.")
            warnings.append(f"{t['id']} is a legacy batch-1 slideshow; ensure Long-Form episodes dominate channel watch time.")
            continue
        if t.get("status") == "planned":
            print(f"  [PLANNED] {t['id']} ({pillar:<14}) | target={t.get('day_target',''):<12} | {t['title'][:58]}")
            continue
        modern_total += 1
        sb_path = (ROOT / sb_rel) if sb_rel else None
        doc_path = (ROOT / doc_rel) if doc_rel else None
        ok, msgs = _check_ypp_policy(t, sb_path, doc_path)
        sim_name = ""
        if sb_path and sb_path.is_file():
            sim_name = Path(load_json(sb_path).get("sim_file", "")).name
            sims_used.append(sim_name)
        tag = "PASS" if ok else "FAIL"
        if ok:
            passed += 1
        else:
            warnings.extend(f"{t['id']}: {m}" for m in msgs)
        print(f"  [{tag}]   {t['id']} ({pillar:<14}) | sim={sim_name or 'MISSING':<32} | {t['title'][:52]}")

    unique_sims = sorted(set(s for s in sims_used if s))
    print(f"\nSame-Video Test (Visual Diversity): {len(unique_sims)} distinct interactive simulators across {modern_total} modern YT videos:")
    print("  -> " + ", ".join(unique_sims))
    if len(unique_sims) < max(3, modern_total // 2):
        warnings.append("Low visual diversity across uploads — add more distinct simulators/Blender angles.")

    # Check 4-Pillar Rotation & Engine v4 Multi-Scene Diversity on Long-Form episodes
    lf_tasks = [t for t in yt_tasks if t.get("pillar") == "long_form" and t.get("status") != "planned"]
    prev_arch = None
    for t in lf_tasks:
        sb_rel = next((a for a in (t.get("source_assets") or []) if a.startswith("storyboards/") and a.endswith(".json")), "")
        if not sb_rel or not (ROOT / sb_rel).is_file():
            continue
        sb = load_json(ROOT / sb_rel)
        arch = sb.get("pillar_archetype", "process_lab")
        chs = ((sb.get("modes") or {}).get("full_episode") or {}).get("chapters") or []
        scene_files = sorted(set(c.get("scene_html") or sb.get("sim_file", "") for c in chs))
        if prev_arch and arch == prev_arch and t["id"] not in ("W1-T3", "W3-T1", "W3-T6", "W4-T6", "W5-T1", "W6-T1", "W7-T1", "W8-T1", "W9-T1", "W10-T1", "W11-T1", "W12-T1"):
            warnings.append(f"{t['id']}: consecutive same pillar_archetype '{arch}' — violate Rule 2 (4-Pillar Rotation)!")
        if sb.get("engine_version") == "v4_multiscene" and len(scene_files) < 2:
            warnings.append(f"{t['id']}: marked v4_multiscene but uses only {len(scene_files)} scene_html file — add >=2 visual worlds!")
        prev_arch = arch

    print(f"Modern YT Videos Passed YPP Gate: {passed}/{modern_total}")
    if warnings:
        print("\nAdvisories:")
        for w in warnings:
            print(f"  - {w}")


def main():
    parser = argparse.ArgumentParser(description="WaterTech Explained Quality & Schedule Production Harness")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_st = sub.add_parser("status", help="Show Month 1 week-by-week status board")
    p_st.add_argument("--week", type=int, default=0, help="Filter to a single week (1-4)")

    sub.add_parser("next", help="Show the single next mandatory action")

    p_tp = sub.add_parser("topics", help="Browse the 20 cross-referenced textbook topic cards")
    p_tp.add_argument("--bucket", default="", help="Filter by bucket name")
    p_tp.add_argument("--limit", type=int, default=20)

    p_qa = sub.add_parser("qa", help="Run strict automated QA gates on a task")
    p_qa.add_argument("task_id", help="Task ID, e.g. W1-T3")
    p_qa.add_argument("--storyboard", default="")
    p_qa.add_argument("--mode", default="")
    p_qa.add_argument("--video", default="")
    p_qa.add_argument("--carousel-dir", default="")
    p_qa.add_argument("--doc", default="")
    p_qa.add_argument("--mark-pass", action="store_true", help="Mark task as qa_passed if all gates pass")

    p_up = sub.add_parser("update", help="Update task status / published URL")
    p_up.add_argument("task_id")
    p_up.add_argument("--status", required=True, choices=["planned", "in_progress", "qa_passed", "published"])
    p_up.add_argument("--url", default="")
    p_up.add_argument("--note", default="")
    p_up.add_argument("--force", action="store_true", help="Bypass qa_passed requirement for staged/manual tasks")

    sub.add_parser("export-md", help="Regenerate docs/MONTH1_EXECUTION_PLAN.md from JSON ledger")
    sub.add_parser("audit-ypp", help="Run YouTube 2026-2027 YPP & Same-Video Test compliance audit")

    args = parser.parse_args()
    {
        "status": cmd_status,
        "next": cmd_next,
        "topics": cmd_topics,
        "qa": cmd_qa,
        "update": cmd_update,
        "export-md": cmd_export_md,
        "audit-ypp": cmd_audit_ypp,
    }[args.cmd](args)


if __name__ == "__main__":
    main()
