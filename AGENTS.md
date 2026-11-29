# AGENTS.md — AI Agent Operating Manual for WaterTech Explained

> **MANDATORY FIRST STEP FOR EVERY NEW SESSION / ACCOUNT / MACHINE:**
> 1. Run `git pull origin main` immediately.
> 2. Read this file (`AGENTS.md`) and [`PROJECT_STATUS.md`](PROJECT_STATUS.md) before touching any code or planning.
> 3. Before ending ANY work session (or after any major milestone), update [`PROJECT_STATUS.md`](PROJECT_STATUS.md), commit, and `git push origin main` so another AI account or Antigravity Desktop (Laptop GPU) can resume seamlessly!

---

## 1. Mission & Target Audience

This **PUBLIC** repository powers **[@WaterTechExplained](https://www.youtube.com/@WaterTechExplained)** — a global English water & environmental engineering education brand combining:
- **Interactive 60fps Web Simulations** hosted live on GitHub Pages (`https://ngochuy2210.github.io/watertech-explained/`).
- **Procedural 1080p 60fps Explainer Videos** rendered deterministically via GitHub Actions (`.github/workflows/render_sim.yml`) or local GPU Blender (`scripts/blender_render_plant.py`).

**Primary Audience:** University students (environmental, civil, chemical engineering) and junior engineers (0–3 years experience) who understand textbook formulas but struggle to visualize how real treatment plants, CAD drawings, hydraulics, and operating trade-offs actually work.

**Current Strategic Scope (Locked):**
- **Focus strictly on Water & Wastewater Engineering first** (`@WaterTechExplained`) until a repeatable Long-Form format (5–8 min) is proven and monetized. Do NOT split into separate Air / Solid Waste channels prematurely.

---

## 2. Repository Architecture

```text
index.html                              # Live GitHub Pages Interactive Lab homepage
engine/
  camera.js                             # Reusable 60fps damped 2D pan/zoom camera + spotlight callouts
  blueprint_renderer.js                 # Modular CAD Plan + Cross-Section A-A + Split View renderer
blueprints/
  compact_mbbr_plant.js                 # Declarative anonymized plant geometry & engineering notes
simulations/
  aerotank_ecosystem.html               # v2: 60fps Activated Sludge + Camera Zoom + Energy Cost Curve
  monolithic_plant_v3.html              # v3: 60fps Living CAD Blueprint (Plan + Section + Split)
  monolithic_plant_3d.html              # v3: Three.js WebGL 3D Interactive Cutaway (360° orbit + X-ray)
storyboards/
  aerotank_ecosystem.json               # Timed chapters, narrations, camera zoom cues & scene switches
scripts/
  render_sim_video.py                   # Deterministic Playwright + edge-tts + FFmpeg video renderer
  blender_render_plant.py               # Procedural Blender Python (bpy) 3D studio cutaway generator
.github/workflows/render_sim.yml        # Free unlimited Public GitHub Actions 60fps video render pipeline
PROJECT_STATUS.md                       # Live session handoff ledger (MUST update before ending session!)
```

**Hardware / Tooling Division of Labor:**
- **GitHub Actions (Public, Unlimited Ubuntu CPU):** Automated 1080p 60fps 2D / Living CAD video rendering (`render_sim.yml`) → sends finished MP4 directly to Telegram via encrypted GitHub Secrets (`TG_BOT_TOKEN`, `TG_CONTENT_CHAT_ID`).
- **Laptop GPU (Antigravity Desktop + Blender GPU):** Photorealistic 3D hero shots & animations (resort/real-world surroundings → X-ray fade ground → highlight hidden underground structures using free CC0 HDRI + PBR textures).
- **Separate Infrastructure Repo (`NgocHuy2210/edge-ai-cluster`, PRIVATE):** 6-node ARM cluster for 24/7 Telegram bot (`/render`), Topic Radar, Growth Analytics, and YouTube/TikTok/FB publishing. Keep cluster infra OUT of this repo.

---

## 3. Strict Public-Repo Security & Confidentiality Rules (CRITICAL!)

This repository is **PUBLIC**. Every AI agent MUST obey without exception:
1. **ZERO real client/company/project names, addresses, or proprietary drawings:** Any insights drawn from the user's real-world consulting experience or private PDFs MUST be **100% anonymized and generalized** (e.g., *"a typical 500 m³/day coastal resort plant"*).
2. **NEVER commit** `.pdf`, `.dwg`, `.dxf`, `.xlsx`, `.env`, tokens, Tailscale `100.x.x.x` IPs, or Telegram chat IDs. (`.gitignore` already blocks these extensions.)
3. **Browser + `file://` Compatibility:** Keep simulations runnable both on GitHub Pages (`https://`) AND Playwright local `file://` capture (avoid `fetch()` of local JSON in `simulations/*.html`; load blueprints via `<script src="../blueprints/...">`).

---

## 4. Visual Quality Standards

- **2D Physics & Living CAD (`engine/`):** Clean dark-mode studio aesthetic (`#050d17`), crisp typography readable on mobile, smooth damped camera pan/zoom (`1.0× → 2.25×`), spotlight vignette + pulsing technical callouts, locked deterministic stepping (`window.__SIM__.step(1/fps)`).
- **Photorealistic 3D (Blender GPU on Laptop):** Do NOT settle for flat untextured greybox blocks for final hero visuals. Target *Jared Owen / Animagraffs* quality: real surroundings (grass/landscape/sky HDRI) that smoothly fade/ghost into translucent X-ray to highlight hidden underground engineering structures.

---

## 5. Mandatory Production Harness & Session Handoff Protocol

Because work spans 4 weeks, 6 platforms, and may switch between Cloud VM and Antigravity Desktop (Laptop GPU):
1. **Start of Session (REQUIRED):**
   - `git pull origin main`
   - Read `AGENTS.md` + `PROJECT_STATUS.md`
   - Run `python3 scripts/production_harness.py status && python3 scripts/production_harness.py next` to stay 100% locked onto the active week's deliverable!
2. **Quality Gate Enforcement (NEVER SKIP):**
   - Before marking ANY video, carousel, or post ready to publish, run `python3 scripts/production_harness.py qa <TASK_ID> ... --mark-pass` (verifies confidentiality firewall, Kokoro-clean storyboard pacing, `ffprobe` broadcast specs + `.srt`, Carousel PNG+PDF, and Web Lab packaging).
   - After publishing, record URL & sync Markdown: `python3 scripts/production_harness.py update <TASK_ID> --status published --url <URL> && python3 scripts/production_harness.py export-md`.
3. **End of Session (REQUIRED):** Update [`PROJECT_STATUS.md`](PROJECT_STATUS.md), commit cleanly, and `git push origin main`.
