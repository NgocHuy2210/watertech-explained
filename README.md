# WaterTech Explained — Interactive Engineering Web Labs

Live interactive wastewater treatment, water reuse, and process hydraulic simulations at **[https://watertechexplained.tech/](https://watertechexplained.tech/)** for **[@WaterTechExplained](https://www.youtube.com/@WaterTechExplained)**.

> **Current live state (2026-12-25):** APK **v2.3.13** (release link on site, 70,388,922 B); Hybrid OTA manifest **`20261225-fdc6c7fc`** (`watertech_chat.js?v=44`, PWA SW `watertech-pwa-v19`); offline Vietnamese STT opt-in pack (`voice_stt_vi`, sherpa-onnx Zipformer 30M INT8, ~34 MB) verified on Lenovo TB336FU; Android TTS bridge present but not yet device-verified. Full app handoff/evidence/open items: `watertech-mobile/PROJECT_STATUS.md`; model registry: `watertech-studio/docs/MODEL_REGISTRY.md`; lessons: `edge-ai-cluster/docs/EXPERIENCE_LEDGER.md`.

## New Lab Frontend Standards (`simulations/*.html`)

All interactive labs (`EP #14+` onward) MUST follow these frontend standards so theme, typography, translation, layout, audio, and AI Tutor stay uniform:

1. **Pure English Source + 5-Language Packs (`assets/i18n.js?v=8`):**
   - Author all HTML labels, buttons, captions, and `ctx.fillText(...)` strings in clean English only; add complete-phrase translations into `assets/i18n/{vi,es,ja,zh}.json` + `LAB_CARDS` in `assets/i18n.js`.
   - Webfonts (`Be Vietnam Pro` for VI/ES, `Noto Sans JP` for JA, `Noto Sans SC` for ZH) are loaded and normalized across DOM & Canvas 2D automatically.
2. **Multi-Theme & Full-Canvas Support (`assets/theme.js?v=5`):**
   - `assets/i18n.js?v=8` auto-loads `assets/theme.js?v=5` (both standalone and `?embed=1` iframe mode) and `assets/focus_audio.js?v=2`.
   - Use standard CSS variables (`--bg`, `--card`, `--card2`, `--fg`, `--muted`, `--border`, `--primary`, `--input-bg`) and standard lab selectors (`.hud-top`, `.bottom-dock`, `.controls`, `.caption-card`, `.panel`, `.kpi`, `.btn`, `.tab-btn`, `.preset-btn`, `.stage-chip`, `.act-btn`, `.ai-box`, `.json-drawer`); avoid inline light-only hex colors.
   - Keep 2D `<canvas>` labs redrawing via `requestAnimationFrame` with dark-authored `#050d17` base colors so the Canvas 2D color remapper adapts across all 6 Dark & Light presets (*Ocean Tech, Carbon Steel, Midnight Rose, Daylight Lab, Blossom Soft, Nordic Sage*). Light-authored 2D labs register in `isLightAuthored`; Three.js labs listen to `watertech:themechange` to update `scene.background` & `scene.fog`.
3. **Standard Script & Stylesheet Footer (`before </body>`):**
   - Include `<link rel="stylesheet" href="sim_responsive.css?v=2" />` (or `> .hud-top` for full-screen WebGL overlays) and:
     ```html
     <script defer src="../assets/i18n.js?v=8"></script>
     <script defer src="../assets/watertech_chat.js"></script>
     ```
   - All platform overlays (`theme.js`, `i18n.js`, `focus_audio.js`, `watertech_chat.js`) auto-disable when `?capture=1` or `file://` is active.
4. **Copyright-Safe Citations (`assets/public_kb.json` & `assets/pro_kb.json`):**
   - Cite only public standards/agencies (`TCVN`, `QCVN`, `US EPA`, `WEF`, `Ten States Standards`, `ASHRAE/CTI`, `ACI`, `ISO`) and generic academic references — **never** name specific textbook titles or authors.
