# PROJECT_STATUS.md — Live Session Handoff Ledger (`watertech-explained`)

> **Last Updated:** 2026-11-28 (UTC)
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
  - Verified **Blender 5.3.0 Python (`bpy`) v3 Photorealistic GPU Pipeline** (`scripts/blender_render_plant.py` + `scripts/fetch_cc0_assets.py`): auto-detects `OPTIX` on laptop **NVIDIA GeForce GTX 1650 with Max-Q Design (4 GB)**, compatible with both Blender 4.x & 5.x (`MULTIPLE_SCATTERING`/`NISHITA` sky, AgX Medium High Contrast, CC0 Poly Haven HDRI + world-space box-projected PBR textures, wet-line concrete, stratified soil cutaway, `bmesh` arched coastal palms, Fresnel-ghost control pavilion revealing 3× 10HP Roots blowers & SCADA HMI, detailed 2-stage FRP odor scrubber, clarifier bridge/handrails/weirs, diffusers/bubbles/K1 MBBR media). **GPU Benchmark:** `1m 15.4s` for 1× `1920×1080` @ `128 samples` (vs. `5m 26s` for `1600×900` on CPU).

- **Phase 2 — Master Plan & Curriculum Design:** **NEXT UP ⏭️**
  - User explicitly requested a **disciplined, step-by-step Master Plan** before mass-producing episodes.
  - Audience focus locked: **University students & junior engineers (0–3 yrs)** in Water & Wastewater Engineering (step-by-step from foundational unit processes → full plant blueprint mastery).

---

## 2. Live Deployed Assets (Verified HTTP 200)

| Asset | Live URL | Source File |
| :--- | :--- | :--- |
| Interactive Lab Home | https://ngochuy2210.github.io/watertech-explained/ | `index.html` |
| Activated Sludge Sim v2 (Zoom + Cost Curve) | https://ngochuy2210.github.io/watertech-explained/simulations/aerotank_ecosystem.html | `simulations/aerotank_ecosystem.html` |
| Monolithic MBBR Plant 2D Living CAD v3 | https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_v3.html | `simulations/monolithic_plant_v3.html` |
| Monolithic MBBR Plant 3D Interactive Cutaway | https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_3d.html | `simulations/monolithic_plant_3d.html` |
| GitHub Actions 60fps Render Workflow | https://github.com/NgocHuy2210/watertech-explained/actions/workflows/render_sim.yml | `.github/workflows/render_sim.yml` |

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
2. **Laptop GPU Photorealistic Blender Pipeline (Ready ✅):**
   - Run once per machine to fetch free CC0 Poly Haven HDRI + PBR maps into gitignored `assets/cc0/`:
     `python scripts/fetch_cc0_assets.py`
   - Render 1080p hero still (~75s on GTX 1650 Max-Q OPTIX):
     `blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 128 --res 1920x1080 --out output/resort_xray_gpu_v3.png`
   - Next GPU experiments when needed: test `--mode surface` (before/after reveal pair) and `--mode anim_reveal --samples 48` (120-frame camera sweep).
3. **Optional Telegram 1-Tap Trigger (`edge-ai-cluster` `node5`):**
   - Add Fine-Grained GitHub PAT (`Actions: Read & Write` on `watertech-explained`) to `GH_ACTIONS_TOKEN` in `node5:~/.market_radar.env` to enable 1-tap `/render` directly inside Telegram.

---

## 5. Session Log

- **2026-11-28 (`ee559fc` → `83affc9`):** Created public repo `watertech-explained`, enabled GitHub Pages, synced Telegram secrets to Actions, built & tested Engine v2 (`52.6s` 1080p 60fps delivered to Telegram), built Engine v3 Modular Living CAD (`Plan` + `Section A-A` + `Split`), built Three.js 3D interactive cutaway, benchmarked headless Blender 4.0.2 Cycles (`5m 26s/frame` CPU), and established multi-account handoff docs (`AGENTS.md` + `PROJECT_STATUS.md`).
- **2026-11-28 (Laptop GPU — Blender 5.3 OPTIX v3):** Cloned repo on Antigravity Desktop laptop (`NVIDIA GeForce GTX 1650 Max-Q`, `Blender 5.3.0`), fixed Blender 5.x `ShaderNodeTexSky` compatibility (`MULTIPLE_SCATTERING` + `aerosol_density`), added `scripts/fetch_cc0_assets.py` for CC0 Poly Haven HDRI/PBR assets (`assets/cc0/` gitignored), upgraded `scripts/blender_render_plant.py` to v3 photorealistic cutaway, and verified `1920×1080` @ `128 samples` OPTIX render in `1m 15.4s`.
