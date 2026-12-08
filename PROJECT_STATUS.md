# PROJECT_STATUS.md — Live Session Handoff Ledger (`watertech-explained`)

> **Last Updated:** 2026-12-08 (UTC)
> **Active Branch:** `main`
> **Live Site (GitHub Pages):** https://ngochuy2210.github.io/watertech-explained/
> **YouTube Channel:** [@WaterTechExplained](https://www.youtube.com/@WaterTechExplained)

---

## 1. Current Phase & Status

- **Phase 1 — Technical Capability Validation:** **COMPLETED ✅**
  - Verified **Deterministic 1080p 60fps Video Rendering** on free unlimited Public GitHub Actions (`render_sim.yml`, 52.6s 60fps MP4 delivered directly to Telegram in ~3 min, 0 dropped frames).
  - Verified **Engine v2** (`simulations/aerotank_ecosystem.html`): smooth 60fps 2D Camera Pan/Zoom + Spotlight Callouts + real-world **Blower Power Cost vs. DO** scene.
  - Verified **Engine v3 Modular Living CAD** (`engine/camera.js`, `engine/blueprint_renderer.js`, `blueprints/compact_mbbr_plant.js`, `simulations/monolithic_plant_v3.html`): synchronized Plan View + Cross-Section A–A (30° concrete hoppers, submerged `-3.00m` wall openings, serpentine baffles, above-deck control room, clickable tank inspector).
  - Verified **Three.js Interactive 3D Cutaway** (`simulations/monolithic_plant_3d.html`): 360° orbit, roof lift, concrete X-ray toggle, 3D pipes & animated flow particles built from the exact same `compact_mbbr_plant.js` blueprint.
  - Verified **Blender 5.3.0 Python (`bpy`) v4 Studio Ceiling GPU Pipeline** (`scripts/blender_render_plant.py` + `scripts/fetch_cc0_assets.py` + `scripts/make_xray_reveal_video.py`): auto-detects `OPTIX` on laptop **NVIDIA GeForce GTX 1650 with Max-Q Design (4 GB)**, compatible with both Blender 4.x & 5.x (6 CC0 Poly Haven PBR sets + 2K coastal HDRI, ~3,100–4,500 merged-`bmesh` 3D grass tufts, tropical rosette plants, warm 2900K walkway bollard lights, PBR bark curved palms, solid-to-X-ray architectural pavilion with real clay terracotta roof tiles, 3× 10HP Roots blowers + red gate valve handwheels + pressure gauges + glowing SCADA HMI, wet-line concrete, ladders/handrails/weirs/diffusers/foam/K1 MBBR media, Depth of Field + Blender Compositor Bloom, matched identical camera for seamless `surface` → `resort_xray` reveal!). **GPU Benchmarks:** Stills = `1m 56.7s` (`resort_xray` 1080p @ 160 samples), `1m 28.5s` (`surface` 1080p @ 128 samples); Videos (built-in H.264 MP4) = `~55s` for 6s 1080p 60fps Cycles X-Ray Scanner Wipe (`8.42 MB`), `4m 07s` (`~2.2s/frame`) for 96-frame 1080p 30fps real 3D EEVEE camera orbit (`7.25 MB`).

- **Phase 2 — Master Plan v2.0, Month 1 Ledger & Quality Harness:** **ACTIVE & ENFORCED ✅** ([`docs/MASTER_PLAN.md`](docs/MASTER_PLAN.md) · [`docs/MONTH1_EXECUTION_PLAN.md`](docs/MONTH1_EXECUTION_PLAN.md))
  - Cadence locked: **3-Pillar System** — 1 Long-Form (6–8 min) / 2 weeks + 2–3 Shorts/week (50% derived + 50% digitized textbook insights) + 2 Visual Carousels/week + 2 Organic Reddit Labs/month.
  - Audience locked: **University students & junior engineers (0–3 yrs)** in Water & Wastewater Engineering.
  - Distribution locked: **5 automated channels live on `node5`** (YouTube `@WaterTechExplained`, Facebook Page VN, Instagram `@huycan2210`, LinkedIn `Nguyen Huy` + Company Page `WaterTech Explained`, TikTok) + **Reddit Organic Playbook**.
  - Long-Form & Shorts Voice locked: **`Kokoro-82M`** (`am_michael`, Apache 2.0, \$0/mo) — **verified live on GitHub Actions Run `#46200147287` (`ep01_underground_resort_plant` `short_60s`, 1080p 60fps delivered to Telegram in `4m 41s`)**.
  - **Digitized Textbook Knowledge Bank (20 Verified Cards):** [`production/textbook_topic_bank.json`](production/textbook_topic_bank.json) synthesized from 6 core OCR `.zip` books (*Trịnh Xuân Lai*, *Nguyễn Văn Phước*, *Lê Văn Cát*, *Nguyễn Việt Anh*, *Trần Hiếu Nhuệ*, *Bảng Tính Thủy Lực*) — 100% original synthesis, zero copyrighted figures/verbatim copies.
  - **Dedicated Quality & Schedule Harness:** [`scripts/production_harness.py`](scripts/production_harness.py) + [`production/month1_plan.json`](production/month1_plan.json) (20 scheduled tasks across Weeks 1–4; **`W1-T1`, `W1-T2`, `W1-T3` PUBLISHED ✅**; `W1-T4` already `qa_passed` and ready for Telegram `/auto run W1-T4`).
  - **EP #01 Flagship Published Live (`W1-T3` ✅):** https://www.youtube.com/watch?v=yQblz-zcCks (`1920×1080 @ 60fps`, `8m 47.5s`, `230.3 MB`, Kokoro-82M `am_michael` `-16.1 LUFS`, Blender v4 GPU Hook + Engine v3 Living CAD + Blender v4 Outro, `4/4 QA PASS`). Source bible: [`episodes/ep01_underground_resort_plant/SCRIPT_AND_PRODUCTION.md`](episodes/ep01_underground_resort_plant/SCRIPT_AND_PRODUCTION.md).

---

## 2. Live Deployed Assets (Verified HTTP 200)

| Asset | Live URL | Source File |
| :--- | :--- | :--- |
| Interactive Lab Home | https://ngochuy2210.github.io/watertech-explained/ | `index.html` |
| Activated Sludge Sim v2 (Zoom + Cost Curve) | https://ngochuy2210.github.io/watertech-explained/simulations/aerotank_ecosystem.html | `simulations/aerotank_ecosystem.html` |
| Monolithic MBBR Plant 2D Living CAD v3 | https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_v3.html | `simulations/monolithic_plant_v3.html` |
| Monolithic MBBR Plant 3D Interactive Cutaway | https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_3d.html | `simulations/monolithic_plant_3d.html` |
| EP #08 Data Center Cooling Reuse Lab | https://ngochuy2210.github.io/watertech-explained/simulations/cooling_tower_reuse_lab.html | `simulations/cooling_tower_reuse_lab.html` |
| EP #08 US CAD PFD (`WTE-DC-PFD-01-US` REV C) | https://ngochuy2210.github.io/watertech-explained/episodes/ep08_cooling_tower_reuse/WTE-DC-PFD-01-US.png | `episodes/ep08_cooling_tower_reuse/WTE-DC-PFD-01-US.png` |
| EP #08 US CAD Hydraulics & 4-Ceiling CTI (`WTE-DC-HYD-02-US` REV C) | https://ngochuy2210.github.io/watertech-explained/episodes/ep08_cooling_tower_reuse/WTE-DC-HYD-02-US.png | `episodes/ep08_cooling_tower_reuse/WTE-DC-HYD-02-US.png` |
| EP #01 Flagship Long-Form (1080p 60fps) | https://www.youtube.com/watch?v=yQblz-zcCks | `episodes/ep01_underground_resort_plant/SCRIPT_AND_PRODUCTION.md` |
| GitHub Actions 60fps Render Workflow | https://github.com/NgocHuy2210/watertech-explained/actions/workflows/render_sim.yml | `.github/workflows/render_sim.yml` |
| GitHub Actions Reddit Tracker & Radar Cron | https://github.com/NgocHuy2210/watertech-explained/actions/workflows/reddit_radar.yml | `.github/workflows/reddit_radar.yml` |

---

## 3. Key Locked Decisions (Do Not Re-Debate Without Asking User)

1. **Repo Separation:** `watertech-explained` (Public) = simulations, blueprints, storyboards, GitHub Pages, video renderer. `edge-ai-cluster` (Private) = 6-node ARM cluster infra, Telegram bot, analytics.
2. **Niche Focus:** Go deep on **Water & Wastewater** first on `@WaterTechExplained` before ever expanding to Air / Solid Waste channels.
3. **Visual Direction for Hero 3D:** User rejected blocky/plastic greybox Blender output for final heroes. Final 3D hero shots must look realistic (real grass/landscape surroundings → fade/ghost ground → highlight hidden underground tanks) rendered on **Laptop GPU (Antigravity Desktop + Blender GPU + free PBR/HDRI assets)**.
4. **Confidentiality:** Real field insights (e.g., 10% fine-bubble O₂ transfer, >60% O₂ demand for nitrification, 2+1×10 HP blowers, 2-stage odor scrubber, 13.9h EQ tank, 30° concrete hoppers, `-3.0m` submerged wall slots) MUST stay 100% anonymized.

---

## 4. Exact Next Steps (For Next Session / Account)

1. **Run Master Planning (`/plan`)** with the user to lock down:
   - Season 1 Episode Curriculum (8–10 Long-Form episodes ordered from beginner fundamentals → full plant design reading for students & junior engineers).
   - Standardized Episode Production Pipeline (which parts use **Blender GPU Laptop** vs. **Engine v3 Living CAD 2D/3D** on GitHub Actions).
   - KPIs / validation gates before scaling to multi-language or additional channels.
2. **Laptop GPU Photorealistic Blender v4 Pipeline (Ready ✅):**
   - Run once per machine to fetch free CC0 Poly Haven HDRI + 6 PBR sets into gitignored `assets/cc0/`:
     `python scripts/fetch_cc0_assets.py`
   - Render matched-camera before/after reveal pair (~90–115s each on GTX 1650 Max-Q OPTIX) + 1080p MP4 videos (built-in Blender H.264 encoder):
     - Surface: `blender --background --python scripts/blender_render_plant.py -- --gpu --mode surface --samples 128 --res 1920x1080 --out output/surface_gpu_v4.png`
     - X-Ray Cutaway: `blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 160 --res 1920x1080 --out output/resort_xray_gpu_v4.png`
     - 60fps X-Ray Scanner Wipe MP4 (~55s): `blender --background --python scripts/make_xray_reveal_video.py -- --surface output/surface_gpu_v4.png --xray output/resort_xray_gpu_v4.png --out output/resort_xray_reveal_60fps.mp4 --fps 60 --seconds 6`
     - 30fps Real 3D EEVEE Orbit MP4 (~2.2s/frame): `blender --background --python scripts/blender_render_plant.py -- --gpu --engine EEVEE --mode anim_reveal --samples 24 --frames 96 --res 1920x1080 --out output/eevee_3d_orbit_v4.mp4`
3. **Optional Telegram 1-Tap Trigger (`edge-ai-cluster` `node5`):**
   - Add Fine-Grained GitHub PAT (`Actions: Read & Write` on `watertech-explained`) to `GH_ACTIONS_TOKEN` in `node5:~/.market_radar.env` to enable 1-tap `/render` directly inside Telegram.

---

## 5. Session Log

- **2026-11-28 (`ee559fc` → `83affc9`):** Created public repo `watertech-explained`, enabled GitHub Pages, synced Telegram secrets to Actions, built & tested Engine v2 (`52.6s` 1080p 60fps delivered to Telegram), built Engine v3 Modular Living CAD (`Plan` + `Section A-A` + `Split`), built Three.js 3D interactive cutaway, benchmarked headless Blender 4.0.2 Cycles (`5m 26s/frame` CPU), and established multi-account handoff docs (`AGENTS.md` + `PROJECT_STATUS.md`).
- **2026-11-28 (Laptop GPU — Blender 5.3 OPTIX v3 → v4 Studio Ceiling + 1080p MP4 Videos):** Cloned repo on Antigravity Desktop laptop (`NVIDIA GeForce GTX 1650 Max-Q`, `Blender 5.3.0`), fixed Blender 5.x Sky & Compositor compatibility, added `scripts/fetch_cc0_assets.py` (2K HDRI + 6 CC0 Poly Haven PBR sets), upgraded `scripts/blender_render_plant.py` to v4 Studio Ceiling with built-in H.264 MP4 export (`--out *.mp4`) & crystal-clear water lighting, added `scripts/make_xray_reveal_video.py`, and verified BOTH `output/resort_xray_reveal_60fps.mp4` (6s @ 1080p 60fps in `~55s`) and `output/eevee_3d_orbit_v4.mp4` (96f 3D camera orbit @ 1080p 30fps in `4m 07s`, `~2.2s/frame`).
- **2026-11-29 (Laptop GPU — EP #01 `W1-T3` Master Assembly, QA & Live YouTube Publish ✅):** Pulled Cloud handoff (`749c8ce`), downloaded Engine v3 CAD + Kokoro-82M artifact from GitHub Actions Run `#46240584351` (`142.4 MB`), installed `FFmpeg 9.1`, assembled `output/EP01_Underground_Resort_Plant_MASTER_1080p60.mp4` (`527.5s` / `8m 47.5s`, `230.3 MB`, locked `60fps`, `-16.1 LUFS`, 0 black frames), generated `output/EP01_Thumbnail_1280x720.png`, passed `4/4` QA gates (`production_harness.py qa W1-T3 --mark-pass`), published live to `@WaterTechExplained` via `node5` YouTube Data API v3 (`https://www.youtube.com/watch?v=yQblz-zcCks`), updated `W1-T3 -> published`, and synced `docs/MONTH1_EXECUTION_PLAN.md`. Next mandatory action: `/auto run W1-T4` on Telegram to fire the 60s derived Short!
- **2026-12-08 (EP #08 REV C US-Market CAD Blueprints Verified Live ✅):** Verified bit-for-bit parity (`SHA-256`) and `HTTP 200` on GitHub Pages for `WTE-DC-PFD-01-US.png` and `WTE-DC-HYD-02-US.png` (plus metric `dc_blueprint_01_pid_split_ro.png` & `dc_blueprint_02_staged_campus_balance.png` from `e382d76`); updated `episodes/ep08_cooling_tower_reuse/SCRIPT_AND_PRODUCTION.md` and `PROJECT_STATUS.md` to match the verified Dec 2026 US standards (`CA Title 22 §60306/§60316`, `ASHRAE 188/G12-2023`, `CTI 159`, `DOE FEMP BMP #10`, `40 CFR 403/NPDES`) and `REV C` mass balance (`66 kGD` make-up, `323.5 kgal` Phase 0 slug, UF BW floc settling).
