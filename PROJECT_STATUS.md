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
  - Verified **Blender 4.0.2 Python (`bpy`) Headless** (`scripts/blender_render_plant.py`): confirmed procedural 3D Cycles rendering works end-to-end; CPU benchmark = 5m 26s for 1× 1600×900 frame → **decision:** move photorealistic Blender rendering (HDRI sky, PBR grass/resort surroundings → X-ray fade underground highlight) to the user's **Laptop GPU via Antigravity Desktop**.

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
2. **If resuming on Antigravity Desktop (Laptop GPU Local Workspace):**
   - `scripts/blender_render_plant.py` is already upgraded to **v2** (auto-detects `OPTIX`/`CUDA`/`HIP`/`METAL` GPU + Nishita coastal sunlight sky + resort lawn/walkway/palm trees/terracotta pavilion + translucent X-ray cutaway + 120-frame `anim_reveal` mode).
   - Test immediately on Laptop GPU:
     `blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 128 --res 1920x1080 --out output/resort_xray_gpu.png`
   - Next polish on Laptop GPU: load free CC0 Poly Haven HDRI + PBR grass/concrete textures & high-poly palms/pumps for full *Jared Owen / Animagraffs* photorealism.
3. **Optional Telegram 1-Tap Trigger (`edge-ai-cluster` `node5`):**
   - Add Fine-Grained GitHub PAT (`Actions: Read & Write` on `watertech-explained`) to `GH_ACTIONS_TOKEN` in `node5:~/.market_radar.env` to enable 1-tap `/render` directly inside Telegram.

---

## 5. Session Log

- **2026-11-28 (`ee559fc` → `83affc9`):** Created public repo `watertech-explained`, enabled GitHub Pages, synced Telegram secrets to Actions, built & tested Engine v2 (`52.6s` 1080p 60fps delivered to Telegram), built Engine v3 Modular Living CAD (`Plan` + `Section A-A` + `Split`), built Three.js 3D interactive cutaway, benchmarked headless Blender 4.0.2 Cycles (`5m 26s/frame` CPU), and established multi-account handoff docs (`AGENTS.md` + `PROJECT_STATUS.md`).
