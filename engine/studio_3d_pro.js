/**
 * WaterTech Explained — Native Offline 3D Studio (Android & iOS Tauri v2)
 * Upgrades `custom_process_builder.html`'s 3D Cutaway with native-first GPU superpowers:
 *   1. 100% Offline Three.js WebGL (served directly from Rust binary — 0ms latency, works offline)
 *   2. Live 3D Section Clipping Slider (X-axis length / Y-axis depth real-time concrete slicer)
 *   3. Custom Land Footprint 3D Boundary Box (Length x Width m) with live Green/Red fit alert
 *   4. Quick Architectural Camera Views (3D Iso, Top Plan, Side Section, Walk-through, Auto-Spin 360°)
 *   5. 3D Raycaster Tap-to-Inspect any tank (highlights tank + floating HUD with LxBxH, m³, HRT)
 *   6. Native Rust HD PNG Export (Download/WaterTech/) & persistent Rust ProjectVault mirror
 */
(function () {
  if (location.search.indexOf('capture=1') !== -1 || window.__WT_NATIVE_3D_STUDIO__) return;
  window.__WT_NATIVE_3D_STUDIO__ = true;

  var STUDIO_CSS = `
    #wt-3d-studio-bar {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 7px 10px;
      background: var(--card, #0a1829);
      border-top: 1px solid var(--border, #1a3550);
      border-bottom: 1px solid var(--border, #1a3550);
      font-family: system-ui, -apple-system, sans-serif;
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
    }
    #wt-3d-studio-bar.active { display: flex; }
    .wt-3ds-primary {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      width: 100%;
      min-width: 0;
    }
    .wt-3ds-sep {
      width: 1px;
      height: 18px;
      background: var(--border-hi, rgba(148, 163, 184, 0.3));
      flex: 0 0 auto;
      margin: 0 2px;
    }
    .wt-3ds-drawer {
      display: none;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--card2, #081322);
      border: 1px solid var(--border, #1a3550);
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
    }
    .wt-3ds-drawer.open { display: flex; }
    .wt-3ds-drawer-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      width: 100%;
      min-width: 0;
    }
    .wt-3ds-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .wt-3ds-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 5px 9px;
      border-radius: 999px;
      border: 1px solid var(--border-hi, #2b547c);
      background: var(--card2, #0d2036);
      color: var(--fg, #eaf4fc);
      font: 700 11px/1.2 system-ui, -apple-system, sans-serif;
      cursor: pointer;
      white-space: nowrap;
      box-sizing: border-box;
      touch-action: manipulation;
    }
    .wt-3ds-btn.active {
      background: var(--primary, #0284c7);
      border-color: var(--primary, #38bdf8);
      color: var(--on-primary, #ffffff);
    }
    .wt-3ds-btn.drawer-tog {
      border-style: solid;
      background: var(--card, #0a1829);
    }
    .wt-3ds-btn.drawer-tog.open {
      background: var(--primary, #0284c7);
      border-color: var(--primary, #38bdf8);
      color: var(--on-primary, #ffffff);
    }
    .wt-3ds-btn.drawer-tog.has-warn {
      border-color: #ef4444;
      color: #f87171;
    }
    html[data-wt-mode="light"] .wt-3ds-btn.drawer-tog.has-warn { color: #dc2626; }
    .wt-3ds-btn.drawer-tog.open.has-warn {
      background: #dc2626;
      border-color: #ef4444;
      color: #ffffff;
    }
    .wt-3ds-mini-status {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 999px;
      font: 800 10.5px/1.2 "JetBrains Mono", monospace;
      cursor: pointer;
      border: 1px solid var(--border, #1f4062);
      background: var(--card2, #081322);
      color: var(--muted, #93c5fd);
      white-space: nowrap;
    }
    @media (max-width: 1159px) {
      .wt-3ds-mini-status { margin-left: 0; }
    }
    .wt-3ds-mini-status.ok {
      border-color: rgba(16, 185, 129, 0.45);
      background: rgba(16, 185, 129, 0.12);
      color: #059669;
    }
    html[data-wt-mode="dark"] .wt-3ds-mini-status.ok { color: #34d399; }
    .wt-3ds-mini-status.warn {
      border-color: rgba(239, 68, 68, 0.55);
      background: rgba(239, 68, 68, 0.14);
      color: #dc2626;
    }
    html[data-wt-mode="dark"] .wt-3ds-mini-status.warn { color: #f87171; }
    .wt-3ds-slider-wrap {
      flex: 1 1 220px;
      min-width: 0;
      max-width: 100%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 10px;
      background: var(--card, #0a1829);
      border: 1px solid var(--border, #1a3550);
      font-size: 11px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
      box-sizing: border-box;
    }
    .wt-3ds-slider-wrap input[type="range"] {
      flex: 1 1 84px;
      min-width: 72px;
      max-width: 100%;
      accent-color: var(--primary, #38bdf8);
    }
    .wt-3ds-land-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 10px;
      background: var(--card, #0a1829);
      border: 1px solid var(--border, #1a3550);
      font-size: 11px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
      flex-wrap: wrap;
      width: 100%;
      box-sizing: border-box;
    }
    .wt-3ds-land-wrap input[type="number"],
    .wt-3ds-site-inp {
      width: 54px;
      padding: 4px 5px;
      border-radius: 7px;
      border: 1px solid var(--border-hi, #2b547c);
      background: var(--input-bg, #071322);
      color: var(--fg, #eaf4fc);
      font: 700 12px/1.1 "JetBrains Mono", monospace;
      text-align: center;
      box-sizing: border-box;
    }
    .wt-3ds-depth-wrap {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 9px;
      border-radius: 10px;
      background: var(--card, #0a1829);
      border: 1px solid var(--border, #1a3550);
      font-size: 11px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
      white-space: nowrap;
      flex: 0 0 auto;
    }
    .wt-3ds-step {
      width: 28px;
      height: 28px;
      min-width: 28px;
      min-height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 7px;
      border: 1px solid var(--border-hi, #2b547c);
      background: var(--card2, #0d2036);
      color: var(--fg, #eaf4fc);
      font: 800 15px/1 system-ui, sans-serif;
      cursor: pointer;
      padding: 0;
      box-sizing: border-box;
      touch-action: manipulation;
    }
    .wt-3ds-step:active {
      background: var(--primary, #0284c7);
      color: #ffffff;
    }
    .wt-3ds-depth-val {
      min-width: 38px;
      text-align: center;
      font: 800 11.5px/1.1 "JetBrains Mono", monospace;
      color: var(--primary, #38bdf8);
      cursor: pointer;
    }
    .wt-3ds-fit-badge {
      padding: 3px 8px;
      border-radius: 999px;
      font: 800 11px/1.2 system-ui, -apple-system, sans-serif;
      white-space: nowrap;
    }
    .wt-3ds-fit-badge.ok {
      background: rgba(16, 185, 129, 0.16);
      color: #059669;
      border: 1px solid rgba(16, 185, 129, 0.45);
    }
    html[data-wt-mode="dark"] .wt-3ds-fit-badge.ok { color: #34d399; }
    .wt-3ds-fit-badge.warn {
      background: rgba(239, 68, 68, 0.16);
      color: #dc2626;
      border: 1px solid rgba(239, 68, 68, 0.45);
    }
    html[data-wt-mode="dark"] .wt-3ds-fit-badge.warn { color: #f87171; }
    .wt-3ds-autofit-btn {
      display: none;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid #f59e0b;
      background: linear-gradient(135deg, #f59e0b, #ea580c);
      color: #ffffff;
      font: 800 11px/1.2 system-ui, -apple-system, sans-serif;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(234, 88, 12, 0.35);
    }
    .wt-3ds-autofit-btn.show { display: inline-flex; }
    #wt-3d-tap-hud {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      max-width: 460px;
      z-index: 30;
      display: none;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 11px;
      border-radius: 12px;
      background: var(--panel, rgba(6, 16, 29, 0.94));
      border: 1px solid var(--primary, #38bdf8);
      color: var(--fg, #eaf4fc);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
      font: 600 11.5px/1.38 system-ui, -apple-system, sans-serif;
      pointer-events: auto;
    }
    #wt-3d-tap-hud.show { display: flex; }
    @media (max-width: 760px) {
      #wt-3d-tap-hud {
        top: 6px;
        left: 6px;
        right: 6px;
        padding: 6px 8px;
        border-radius: 10px;
        font-size: 10.5px;
        line-height: 1.3;
        gap: 6px;
      }
      #wt-3d-tap-hud .wt-3d-hud-row { gap: 3px; margin-top: 2px; }
    }
    #wt-3d-tap-hud strong {
      font-family: "JetBrains Mono", monospace;
      color: var(--primary, #38bdf8);
    }
    .wt-3d-hud-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 3px;
      font-size: 11px;
    }
    .wt-3d-hud-tag {
      display: inline-block;
      padding: 1px 6px;
      border-radius: 999px;
      font: 800 10px/1.3 system-ui, sans-serif;
      white-space: nowrap;
    }
    .wt-3d-hud-tag.civil {
      background: rgba(245, 158, 11, 0.18);
      color: #b45309;
      border: 1px solid rgba(245, 158, 11, 0.45);
    }
    html[data-wt-mode="dark"] .wt-3d-hud-tag.civil { color: #fbbf24; }
    .wt-3d-hud-tag.proc {
      background: rgba(6, 182, 212, 0.18);
      color: #0e7490;
      border: 1px solid rgba(34, 211, 238, 0.45);
    }
    html[data-wt-mode="dark"] .wt-3d-hud-tag.proc { color: #22d3ee; }
    #wt-3d-tap-close {
      border: none;
      background: transparent;
      color: var(--muted, #94a3b8);
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      padding: 2px 4px;
    }
    #wt-3d-legend {
      display: none;
      flex-direction: column;
      background: var(--card2, #081322);
      border-top: 1px solid var(--border, #1a3550);
      color: var(--fg, #eaf4fc);
      font: 600 10.5px/1.35 system-ui, -apple-system, sans-serif;
    }
    body.wt-3d-active #wt-3d-legend.open { display: flex; }
    .wt-3d-leg-strip {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 5px 10px;
      overflow-x: auto;
      scrollbar-width: none;
      cursor: pointer;
      user-select: none;
    }
    .wt-3d-leg-strip::-webkit-scrollbar { display: none; }
    .wt-3d-leg-chip {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
      font-size: 10.5px;
    }
    .wt-3d-leg-more {
      margin-left: auto;
      flex: 0 0 auto;
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid var(--border-hi, #2b547c);
      background: var(--card, #0a1829);
      color: var(--primary, #38bdf8);
      font: 800 10px/1.2 system-ui, sans-serif;
      white-space: nowrap;
    }
    .wt-3d-leg-body {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 4px 12px;
      padding: 6px 10px 8px;
      border-top: 1px dashed var(--border, rgba(148, 163, 184, 0.25));
    }
    #wt-3d-legend.collapsed .wt-3d-leg-body { display: none; }
    .wt-3d-leg-item {
      display: flex;
      align-items: flex-start;
      gap: 6px;
    }
    .wt-3d-leg-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      flex: 0 0 8px;
      margin-top: 3px;
    }
    .wt-3d-leg-k {
      font-family: "JetBrains Mono", monospace;
      font-weight: 800;
      white-space: nowrap;
    }
    .wt-3d-leg-v {
      opacity: 0.88;
    }
    body.wt-3d-active #stage3d.active {
      position: absolute !important;
      inset: 0 !important;
      z-index: 12 !important;
      display: block !important;
      width: 100% !important;
      height: 100% !important;
    }
    body.wt-3d-active #sim {
      visibility: hidden !important;
    }
    body.wt-3d-active .wt-ci-bar,
    body.wt-3d-active .wt-ci-rot-tip,
    body.wt-3d-active .wt-ci-rotate-tip,
    body.wt-3d-active #btn3dSnap,
    body.wt-3d-active #btn3dReset {
      display: none !important;
    }
    #wt-3d-export-toast {
      position: fixed;
      left: 50%;
      bottom: 84px;
      transform: translateX(-50%);
      z-index: 2147483001;
      padding: 9px 14px;
      border-radius: 999px;
      background: rgba(6, 20, 36, 0.95);
      border: 1px solid rgba(56, 189, 248, 0.55);
      color: #e2e8f0;
      font: 700 12px/1.3 system-ui, -apple-system, sans-serif;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
      max-width: calc(100vw - 24px);
      text-align: center;
    }
    /* Fix right-edge clipping of #vipModeBadge ("Dùng thử miễn phí") & tidy #controls brief layout */
    #controls {
      box-sizing: border-box !important;
      overflow-x: clip !important;
    }
    #controls .panel-head {
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      width: 100% !important;
      padding-right: 4px !important;
      box-sizing: border-box !important;
    }
    #controls .vip-badge {
      flex: 0 0 auto !important;
      white-space: nowrap !important;
      max-width: 100% !important;
      padding: 3px 10px !important;
      box-sizing: border-box !important;
    }
    .wt-brief-card {
      background: var(--card2, #0d2036);
      border: 1px solid var(--border-hi, #24486b);
      border-radius: 11px;
      padding: 9px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .wt-3ds-layer-lbl {
      flex: 0 0 auto;
      font: 800 10.5px/1.2 system-ui, sans-serif;
      color: var(--muted, #94a3b8);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      white-space: nowrap;
    }
    .wt-3ds-layer-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 999px;
      border: 1px solid var(--border, #1f4062);
      background: var(--input-bg, #071322);
      color: var(--muted, #94a3b8);
      font: 700 10.5px/1.2 system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
      opacity: 0.62;
    }
    .wt-3ds-layer-btn.on {
      opacity: 1;
      color: var(--fg, #f8fafc);
      border-color: var(--layer-col, #38bdf8);
      background: color-mix(in srgb, var(--layer-col, #38bdf8) 18%, var(--card2, #0d2036));
    }
    .wt-3ds-export-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid #10b981;
      background: linear-gradient(135deg, #059669, #0284c7);
      color: #ffffff;
      font: 800 11px/1.2 system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(2, 132, 199, 0.28);
    }
    .wt-3ds-export-btn.dxf {
      border-color: #8b5cf6;
      background: linear-gradient(135deg, #6d28d9, #2563eb);
      box-shadow: 0 2px 8px rgba(109, 40, 217, 0.28);
    }
    .wt-3ds-export-btn.est {
      border-color: #f59e0b;
      background: linear-gradient(135deg, #d97706, #ea580c);
      box-shadow: 0 2px 8px rgba(234, 88, 12, 0.28);
    }
    .wt-dossier-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin-top: 2px;
    }
    .wt-dossier-act {
      border-radius: 8px;
      padding: 9px 9px;
      font: 800 11.5px/1.25 system-ui, sans-serif;
      cursor: pointer;
      border: 1px solid #10b981;
      background: linear-gradient(135deg, #059669, #0284c7);
      color: #ffffff;
      text-align: center;
    }
    .wt-dossier-act.est {
      border-color: #f59e0b;
      background: linear-gradient(135deg, #d97706, #ea580c);
    }
    /* ── JARVIS Hologram Mode, Voice Co-Design & Air-Gesture HUD ── */
    .wt-3ds-btn.holo-btn {
      border-color: rgba(34, 211, 238, 0.55);
      color: #0891b2;
    }
    html[data-wt-mode="dark"] .wt-3ds-btn.holo-btn { color: #67e8f9; }
    .wt-3ds-btn.holo-btn.active {
      background: linear-gradient(135deg, #06b6d4, #0284c7);
      border-color: #67e8f9;
      color: #ffffff;
      box-shadow: 0 0 14px rgba(34, 211, 238, 0.55);
    }
    .wt-3ds-btn.tod-btn {
      border-color: rgba(245, 158, 11, 0.55);
      color: #b45309;
    }
    html[data-wt-mode="dark"] .wt-3ds-btn.tod-btn { color: #fcd34d; }
    .wt-3ds-btn.tod-btn.sunset-on {
      background: linear-gradient(135deg, #ea580c, #be185d);
      border-color: #fdba74;
      color: #fff7ed;
      box-shadow: 0 0 12px rgba(234, 88, 12, 0.45);
    }
    .wt-3ds-btn.tod-btn.night-on {
      background: linear-gradient(135deg, #1e1b4b, #312e81);
      border-color: #fbbf24;
      color: #fef3c7;
      box-shadow: 0 0 12px rgba(99, 102, 241, 0.50);
    }
    .wt-3ds-btn.rain-btn {
      border-color: rgba(14, 165, 233, 0.45);
      color: #0369a1;
    }
    html[data-wt-mode="dark"] .wt-3ds-btn.rain-btn { color: #7dd3fc; }
    .wt-3ds-btn.rain-btn.rain-on {
      background: linear-gradient(135deg, #0369a1, #334155);
      border-color: #7dd3fc;
      color: #f0f9ff;
      box-shadow: 0 0 11px rgba(56, 189, 248, 0.45);
    }
    .wt-3ds-btn.mic-live {
      background: linear-gradient(135deg, #ef4444, #f97316);
      border-color: #fca5a5;
      color: #ffffff;
      animation: wtHoloPulse 1.15s infinite ease-in-out;
    }
    @keyframes wtHoloPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.55); }
      50% { box-shadow: 0 0 0 7px rgba(34, 211, 238, 0); }
    }
    #wt-holo-hud {
      display: none;
      position: absolute;
      inset: 0;
      z-index: 22;
      pointer-events: none;
      font-family: "JetBrains Mono", Consolas, monospace;
      overflow: hidden;
    }
    #wt-holo-hud.active { display: block; }
    .wt-holo-corner {
      position: absolute;
      width: 22px;
      height: 22px;
      border-color: rgba(34, 211, 238, 0.78);
      border-style: solid;
      border-width: 0;
      box-shadow: 0 0 10px rgba(34, 211, 238, 0.35);
    }
    .wt-holo-corner.tl { top: 8px; left: 8px; border-top-width: 2px; border-left-width: 2px; }
    .wt-holo-corner.tr { top: 8px; right: 8px; border-top-width: 2px; border-right-width: 2px; }
    .wt-holo-corner.bl { bottom: 8px; left: 8px; border-bottom-width: 2px; border-left-width: 2px; }
    .wt-holo-corner.br { bottom: 8px; right: 8px; border-bottom-width: 2px; border-right-width: 2px; }
    .wt-holo-badge {
      position: absolute;
      top: 10px;
      right: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 9px;
      border-radius: 6px;
      background: rgba(2, 12, 28, 0.90);
      border: 1px solid rgba(34, 211, 238, 0.52);
      color: #67e8f9;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-shadow: 0 0 8px rgba(34, 211, 238, 0.45);
    }
    .wt-holo-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #22d3ee;
      box-shadow: 0 0 8px #22d3ee;
      animation: wtHoloPulse 1.4s infinite;
    }
    .wt-holo-reply {
      display: none;
      position: absolute;
      left: 50%;
      bottom: 12px;
      transform: translateX(-50%);
      width: min(560px, calc(100% - 24px));
      padding: 8px 11px;
      border-radius: 10px;
      background: rgba(2, 14, 30, 0.93);
      border: 1px solid rgba(34, 211, 238, 0.62);
      color: #e0f2fe;
      font: 600 11.5px/1.42 system-ui, -apple-system, sans-serif;
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.55), 0 0 18px rgba(34, 211, 238, 0.22);
      pointer-events: auto;
      gap: 8px;
      align-items: flex-start;
    }
    .wt-holo-reply.show { display: flex; }
    #wt-holo-hud.cam-on .wt-holo-reply {
      left: 154px;
      right: 12px;
      width: auto;
      max-width: 560px;
      transform: none;
    }
    .wt-holo-eq {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 16px;
      flex: 0 0 auto;
      margin-top: 2px;
    }
    .wt-holo-eq i {
      display: block;
      width: 3px;
      height: 5px;
      border-radius: 2px;
      background: #22d3ee;
    }
    .wt-holo-eq.live i:nth-child(1) { animation: wtEqBar 0.55s infinite alternate; }
    .wt-holo-eq.live i:nth-child(2) { animation: wtEqBar 0.42s 0.1s infinite alternate; }
    .wt-holo-eq.live i:nth-child(3) { animation: wtEqBar 0.62s 0.2s infinite alternate; }
    .wt-holo-eq.live i:nth-child(4) { animation: wtEqBar 0.48s 0.05s infinite alternate; }
    @keyframes wtEqBar {
      from { height: 4px; opacity: 0.55; }
      to { height: 16px; opacity: 1; }
    }
    #wt-holo-cam-wrap {
      display: none;
      position: absolute;
      left: 12px;
      bottom: 12px;
      width: 132px;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid rgba(34, 211, 238, 0.72);
      background: rgba(2, 12, 26, 0.92);
      box-shadow: 0 0 16px rgba(34, 211, 238, 0.35);
      pointer-events: auto;
    }
    #wt-holo-cam-wrap.show { display: block; }
    #wt-holo-cam-canvas { display: block; width: 132px; height: 92px; }
    .wt-holo-cam-lbl {
      font: 700 8.5px/1.25 "JetBrains Mono", monospace;
      color: #67e8f9;
      text-align: center;
      padding: 2px 3px;
      background: rgba(2, 12, 26, 0.94);
    }
    .wt-holo-cam-modes {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2px;
      padding: 2px;
      background: rgba(2, 10, 22, 0.96);
      border-top: 1px solid rgba(34, 211, 238, 0.28);
    }
    .wt-holo-cam-mode {
      border: 1px solid rgba(34, 211, 238, 0.32);
      background: rgba(6, 40, 68, 0.45);
      color: #94a3b8;
      border-radius: 4px;
      padding: 3px 2px;
      font: 800 8.5px/1.1 system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
    }
    .wt-holo-cam-mode.active {
      background: linear-gradient(135deg, #06b6d4, #0284c7);
      border-color: #67e8f9;
      color: #ffffff;
    }
    .wt-jarvis-inp {
      flex: 1 1 170px;
      min-width: 130px;
      padding: 5px 9px;
      border-radius: 8px;
      border: 1px solid rgba(34, 211, 238, 0.45);
      background: var(--card, #061322);
      color: var(--fg, #e2e8f0);
      font: 600 11.5px/1.3 system-ui, sans-serif;
    }
    .wt-jarvis-chip {
      border: 1px solid rgba(34, 211, 238, 0.35);
      background: rgba(6, 182, 212, 0.12);
      color: var(--primary, #0284c7);
      border-radius: 999px;
      padding: 3px 8px;
      font: 700 10.5px/1.25 system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
    }
    html[data-wt-mode="dark"] .wt-jarvis-chip { color: #67e8f9; }
    .wt-3d-holo-active #wt-3d-tap-hud {
      background: rgba(2, 14, 30, 0.88);
      border-color: rgba(34, 211, 238, 0.65);
      color: #e0f2fe;
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.55), 0 0 18px rgba(34, 211, 238, 0.22);
    }
    .wt-3d-holo-active #wt-3d-tap-hud strong { color: #67e8f9; }
    .wt-3d-holo-active #wt-3d-tap-hud .wt-3ds-btn {
      background: rgba(6, 182, 212, 0.18);
      border-color: rgba(34, 211, 238, 0.55);
      color: #e0f2fe;
    }
    .wt-3d-holo-active #wt-3d-tap-hud .wt-3d-hud-tag.civil { color: #fbbf24; }
    .wt-3d-holo-active #wt-3d-tap-hud .wt-3d-hud-tag.proc { color: #22d3ee; }
    .wt-3d-night-active #wt-3d-tap-hud {
      background: rgba(7, 14, 30, 0.90);
      border-color: rgba(251, 191, 36, 0.45);
      color: #f1f5f9;
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.58);
    }
    .wt-3d-night-active #wt-3d-tap-hud strong { color: #fde68a; }
    .wt-3d-night-active #wt-3d-tap-hud .wt-3ds-btn {
      background: rgba(30, 41, 59, 0.78);
      border-color: rgba(148, 163, 184, 0.45);
      color: #f8fafc;
    }
    .wt-3d-night-active #wt-3d-tap-hud .wt-3d-hud-tag.civil { color: #fbbf24; }
    .wt-3d-night-active #wt-3d-tap-hud .wt-3d-hud-tag.proc { color: #38bdf8; }
    @media (max-width: 1080px) {
      .wt-3ds-drawer { padding-right: 44px; }
    }
  `;

  function injectStudioCss() {
    if (document.getElementById("wt-3d-studio-css")) return;
    var st = document.createElement("style");
    st.id = "wt-3d-studio-css";
    st.textContent = STUDIO_CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function getLang() {
    try {
      var raw = "";
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        raw = window.WaterTechI18n.getLang();
      } else {
        try {
          if (window.parent && window.parent !== window && window.parent.WaterTechI18n && typeof window.parent.WaterTechI18n.getLang === "function") {
            raw = window.parent.WaterTechI18n.getLang();
          }
        } catch (_) {}
      }
      if (!raw) {
        raw = new URLSearchParams(location.search).get("lang") || localStorage.getItem("wt_lang") || "en";
      }
      var base = String(raw || "en").toLowerCase().slice(0, 2);
      return ["vi", "en", "es", "ja", "zh", "ar"].indexOf(base) !== -1 ? base : "en";
    } catch (_) {
      return "en";
    }
  }

  function isVi() { return getLang() === "vi"; }

  var STUDIO_I18N = {
    vi: {
      building: "Đang dựng mô hình 3D Offline…",
      camIso: "🧊 Góc 3D", camTop: "🗺️ Mặt bằng", camSide: "✂️ Mặt cắt", camWalk: "🚶 Đi dạo",
      dimSmart: "📏 KT: Thông minh", dimOverall: "📏 KT: Tổng", dimOff: "📏 KT: Tắt",
      spin: "🔄 Tự xoay", savePng: "📷 Lưu ảnh 3D",
      slice: "✂️ Cắt lớp", axisX: "Dọc", axisY: "Sâu",
      depthLbl: "↕ Sâu H", depthTip: "Chiều sâu phủ bì H (tăng H tự thu gọn mặt bằng giữ nguyên thể tích hữu ích)",
      depthReset: "Chạm để về mặc định",
      landBtn: "📐 Khu đất (m)", autoFit: "⚡ Tự khớp đất",
      plantL: "Trạm L", plantB: "Trạm B", plantH: "H phủ bì",
      siteLbl: "Đất", outerShort: "pb",
      fits: "✓ Vừa đất", spare: "dư", over: "⚠️ Vượt",
      pinnedTag: "📌 Đang chọn", autoTag: "🎯 Tự nhận diện", zoomBtn: "🔍 Soi gần",
      civilRow: "🏗️ Xây dựng (Phủ bì)", procRow: "⚗️ Công nghệ (Hữu ích)", wallLbl: "thành",
      legTitle: "📖 Chú thích ký hiệu",
      legOverallK: "Trạm L, B, H", legOverallV: "Kích thước phủ bì toàn khối bể (Xây dựng)",
      legSiteK: "Đất (m)", legSiteV: "Ranh giới dài × rộng khu đất",
      legCivilK: "l, b (pb)", legCivilV: "Dài × rộng phủ bì bể đang xem (gồm thành t)",
      legProcK: "Hw / FB", legProcV: "Chiều sâu nước hữu ích / Cao độ bảo vệ",
      legHrtK: "HRT (h)", legHrtV: "Thời gian lưu thủy lực = V hữu ích / Q",
      legWallK: "t (m)", legWallV: "Chiều dày thành BTCT (lọt lòng = phủ bì − 2t)",
      kpiFlow: "Q / CÔNG NGHỆ", kpiVol: "THỂ TÍCH / DIỆN TÍCH",
      roofHouseLbl: "Nhà điều hành / Thổi khí",
      pdfSaved: "✅ Đã xuất PDF: ", pdfErr: "⚠️ Lỗi xuất PDF: ", csvSaved: "✅ Đã lưu file: ",
      layerLbl: "Layer:", laySite: "🗺️ Đất", layCivil: "🧱 Xây dựng", layProc: "💧 Công nghệ", layMe: "⚙️ Cơ điện", layElec: "⚡ Điện/ICA", layLive: "🚛 Xe & Người",
      btnDossier: "📑 Lô bản vẽ PDF", btnDxf: "📐 Xuất .DXF", btnMasterEst: "💰 Dự toán (PDF/CSV)",
      drCut: "🎛️ Cắt & Sâu H", drSite: "📐 Đất & Layer", drExport: "📦 Xuất CAD/BOQ", drLeg: "📖",
      holoBtn: "⚡ Hologram", voiceBtn: "🎙️ Nói AI", handBtn: "🖐️ Cử chỉ tay", ttsOn: "🔊 Đọc", ttsOff: "🔇 Tắt tiếng",
      dayBtn: "☀️ Ngày", sunsetBtn: "🌅 Chiều", nightBtn: "🌙 Đêm", rainBtn: "🌧️ Mưa",
      todTip: "Đổi ánh sáng 3D: Ban ngày → Hoàng hôn → Ban đêm",
      todDayToast: "☀️ Chế độ Ban ngày — Ánh sáng mặt trời thực tế",
      todSunsetToast: "🌅 Chế độ Hoàng hôn — Nắng chiều xiên, bầu trời chiều & đèn sân bắt đầu bật",
      todNightToast: "🌙 Chế độ Ban đêm — Bật đèn sân trạm, nhà điều hành & bầu trời sao",
      rainTip: "Bật / tắt mưa rào 3D & mặt đường bê tông ướt phản chiếu đèn",
      rainOnToast: "🌧️ Đã bật Mưa rào — Mặt đường ướt phản chiếu ánh đèn sân trạm",
      rainOffToast: "🌤️ Đã tạnh mưa — Trời quang trở lại",
      panBtn: "✋ Pan", panHelp: "Bàn tay di chuyển (AutoCAD PAN) — Kéo chuột trái/1 ngón, hoặc giữ con lăn chuột giữa / Space / chuột phải; nháy đúp con lăn để về toàn cảnh",
      panToastOn: "✋ Đã bật Bàn tay (PAN) — Kéo để di chuyển mặt bằng (nhấn Esc hoặc bấm lại để xoay 3D)",
      panToastOff: "🔄 Đã về chế độ xoay 3D (vẫn giữ con lăn chuột giữa / Space / chuột phải để Pan nhanh)",
      zoomExtToast: "📐 Zoom Extents — Đưa toàn cảnh trạm về giữa khung nhìn",
      jarvisPh: "Nói hoặc gõ lệnh 3D (vd: 3000 m³/d đất vuông, soi bể lắng)...", jarvisRun: "⚡ Thực thi",
      ocLbl: "OC-101 · Khử mùi", chLbl: "CH-201 · Châm Clorin", sdLbl: "SD-301 · Ép bùn", mccLbl: "MCC-401 · Tủ điện PLC",
      tanks: {
        screen: "Song chắn rác & tách cát", neut: "Trung hòa pH", eq: "Bể điều hòa",
        coag: "Keo tụ tạo bông", daf: "Tuyển nổi DAF", uasb: "Kỵ khí UASB",
        anoxic: "Bể thiếu khí Anoxic", clar: "Bể lắng thứ cấp", aop: "Oxy hóa bậc cao AOP",
        reuse: "Màng lọc UF + RO", disinf: "Khử trùng (Cl₂/UV)", sludge: "Bể nén bùn", sludge_hold: "Bể nén bùn",
        bio_MBBR: "Sinh học MBBR", bio_MBR: "Màng sinh học MBR", bio_SBR: "Bể phản ứng SBR", bio_CAS: "Aerotank (CAS)"
      }
    },
    en: {
      building: "Building Offline 3D Studio…",
      camIso: "🧊 3D Iso", camTop: "🗺️ Top Plan", camSide: "✂️ Section", camWalk: "🚶 Walk",
      dimSmart: "📏 Dims: Smart", dimOverall: "📏 Dims: Overall", dimOff: "📏 Dims: Off",
      spin: "🔄 Auto-Spin", savePng: "📷 Save 3D PNG",
      slice: "✂️ Slice", axisX: "X", axisY: "Y",
      depthLbl: "↕ Depth H", depthTip: "Outer tank depth H (deeper tanks shrink footprint at constant working volume)",
      depthReset: "Tap to reset default",
      landBtn: "📐 My Site (m)", autoFit: "⚡ Auto-Fit",
      plantL: "Plant L", plantB: "Plant B", plantH: "Outer H",
      siteLbl: "Site", outerShort: "out",
      fits: "✓ Fits", spare: "free", over: "⚠️ Over",
      pinnedTag: "📌 Focused", autoTag: "🎯 Auto-Focus", zoomBtn: "🔍 Zoom",
      civilRow: "🏗️ Civil (Outer)", procRow: "⚗️ Process (Effective)", wallLbl: "wall",
      legTitle: "📖 Symbol Legend",
      legOverallK: "Plant L, B, H", legOverallV: "Overall concrete monolith outer dims (Civil)",
      legSiteK: "Site (m)", legSiteV: "Available land boundary length × width",
      legCivilK: "l, b (out)", legCivilV: "Focused tank outer dims incl. wall thickness t",
      legProcK: "Hw / FB", legProcV: "Effective water depth / Freeboard (Process)",
      legHrtK: "HRT (h)", legHrtV: "Hydraulic Retention Time = V effective / Q",
      legWallK: "t (m)", legWallV: "RC wall thickness (inner clear = outer − 2t)",
      kpiFlow: "Q / CORE", kpiVol: "VOL / AREA",
      roofHouseLbl: "Blower / Control House",
      pdfSaved: "✅ Saved PDF: ", pdfErr: "⚠️ PDF export error: ", csvSaved: "✅ Saved file: ",
      layerLbl: "Layers:", laySite: "🗺️ Site", layCivil: "🧱 Civil", layProc: "💧 Process", layMe: "⚙️ M&E", layElec: "⚡ Elec/ICA", layLive: "🚛 Activity",
      btnDossier: "📑 Drawing Set PDF", btnDxf: "📐 AutoCAD .DXF", btnMasterEst: "💰 Master Estimate",
      drCut: "🎛️ Slice & H", drSite: "📐 Site & Layers", drExport: "📦 CAD / BOQ", drLeg: "📖",
      holoBtn: "⚡ Hologram", voiceBtn: "🎙️ Voice AI", handBtn: "🖐️ Air Gesture", ttsOn: "🔊 Voice", ttsOff: "🔇 Muted",
      dayBtn: "☀️ Day", sunsetBtn: "🌅 Sunset", nightBtn: "🌙 Night", rainBtn: "🌧️ Rain",
      todTip: "Cycle 3D lighting: Day → Sunset → Night",
      todDayToast: "☀️ Day Mode — Natural outdoor sunlight",
      todSunsetToast: "🌅 Golden Hour Sunset — Warm grazing sun, dusk sky & yard lamps warming up",
      todNightToast: "🌙 Night Mode — Yard LED floodlights, lit control room & starry sky",
      rainTip: "Toggle 3D rainstorm & wet reflective concrete roads",
      rainOnToast: "🌧️ Rain Mode ON — Falling rain streaks & wet reflective pavement",
      rainOffToast: "🌤️ Rain cleared — Dry weather restored",
      panBtn: "✋ Pan", panHelp: "AutoCAD Hand PAN — Left-drag / 1-finger drag, or hold Middle Mouse / Space / Right-drag anytime; double-click wheel for Zoom Extents",
      panToastOn: "✋ Hand PAN active — Drag to pan view (press Esc or click again to orbit)",
      panToastOff: "🔄 Back to 3D Orbit (Middle-click, Space+drag, or Right-drag still pans anytime)",
      zoomExtToast: "📐 Zoom Extents — Full plant view restored",
      jarvisPh: "Speak or type 3D command (e.g. 3000 m³/d square lot, zoom clarifier)...", jarvisRun: "⚡ Run",
      ocLbl: "OC-101 · Odor Control", chLbl: "CH-201 · Cl₂ Dosing", sdLbl: "SD-301 · Dewatering", mccLbl: "MCC-401 · PLC Panel",
      tanks: {
        screen: "Fine Screen & Grit", neut: "pH Neutralization", eq: "Equalization Tank",
        coag: "Coag / Floc Settler", daf: "5-Bar DAF Unit", uasb: "UASB Biogas",
        anoxic: "Anoxic Selector", clar: "Secondary Clarifier", aop: "Fenton / Ozone AOP",
        reuse: "UF + Split RO", disinf: "Disinfection (Cl₂/UV)", sludge: "Sludge Holding", sludge_hold: "Sludge Holding",
        bio_MBBR: "MBBR Bioreactor", bio_MBR: "MBR Membrane Tank", bio_SBR: "SBR Reactor", bio_CAS: "Aerobic CAS"
      }
    },
    es: {
      building: "Construyendo Estudio 3D Offline…",
      camIso: "🧊 3D Iso", camTop: "🗺️ Planta", camSide: "✂️ Corte", camWalk: "🚶 Recorrer",
      dimSmart: "📏 Cotas: Smart", dimOverall: "📏 Cotas: Total", dimOff: "📏 Cotas: Off",
      spin: "🔄 Rotar", savePng: "📷 Guardar PNG",
      slice: "✂️ Corte", axisX: "X", axisY: "Y",
      depthLbl: "↕ Prof. H", depthTip: "Profundidad exterior H (mayor H reduce área a volumen útil constante)",
      depthReset: "Tocar para restablecer",
      landBtn: "📐 Terreno (m)", autoFit: "⚡ Auto-Ajuste",
      plantL: "Planta L", plantB: "Planta B", plantH: "H ext.",
      siteLbl: "Terreno", outerShort: "ext",
      fits: "✓ Cabe", spare: "libre", over: "⚠️ Excede",
      pinnedTag: "📌 Seleccionado", autoTag: "🎯 Auto-Enfoque", zoomBtn: "🔍 Acercar",
      civilRow: "🏗️ Civil (Exterior)", procRow: "⚗️ Proceso (Útil)", wallLbl: "muro",
      legTitle: "📖 Leyenda técnica",
      legOverallK: "Planta L, B, H", legOverallV: "Dimensiones exteriores totales (Obra civil)",
      legSiteK: "Terreno (m)", legSiteV: "Límite del lote disponible",
      legCivilK: "l, b (ext)", legCivilV: "Dimensiones exteriores del tanque (incl. muro t)",
      legProcK: "Hw / FB", legProcV: "Tirante útil de agua / Borde libre (Proceso)",
      legHrtK: "HRT (h)", legHrtV: "Tiempo de retención hidráulica = V útil / Q",
      legWallK: "t (m)", legWallV: "Espesor muro hormigón (interno = ext − 2t)",
      kpiFlow: "Q / PROCESO", kpiVol: "VOL / ÁREA",
      roofHouseLbl: "Sala Sopladores / Control",
      pdfSaved: "✅ PDF guardado: ", pdfErr: "⚠️ Error PDF: ", csvSaved: "✅ Archivo guardado: ",
      layerLbl: "Capas:", laySite: "🗺️ Lote", layCivil: "🧱 Civil", layProc: "💧 Proceso", layMe: "⚙️ M&E", layElec: "⚡ Eléc/ICA", layLive: "🚛 Actividad",
      btnDossier: "📑 Planos PDF", btnDxf: "📐 AutoCAD .DXF", btnMasterEst: "💰 Presupuesto",
      drCut: "🎛️ Corte y H", drSite: "📐 Lote y Capas", drExport: "📦 CAD / BOQ", drLeg: "📖",
      holoBtn: "⚡ Holograma", voiceBtn: "🎙️ Voz IA", handBtn: "🖐️ Gestos", ttsOn: "🔊 Voz", ttsOff: "🔇 Silencio",
      dayBtn: "☀️ Día", sunsetBtn: "🌅 Atardecer", nightBtn: "🌙 Noche", rainBtn: "🌧️ Lluvia",
      todTip: "Cambiar luz 3D: Día → Atardecer → Noche",
      todDayToast: "☀️ Modo Día — Luz solar natural",
      todSunsetToast: "🌅 Modo Atardecer — Sol dorado rasante y farolas encendiéndose",
      todNightToast: "🌙 Modo Noche — Alumbrado LED, salas iluminadas y cielo estrellado",
      rainTip: "Activar / desactivar lluvia 3D y pavimento húmedo",
      rainOnToast: "🌧️ Lluvia activada — Gotas 3D y pavimento mojado reflectante",
      rainOffToast: "🌤️ Lluvia desactivada — Clima despejado",
      panBtn: "✋ Pan", panHelp: "Mano PAN estilo AutoCAD — Arrastra con clic izq., rueda central, Espacio o clic derecho",
      panToastOn: "✋ Modo Mano (PAN) activo — Arrastra para mover la vista",
      panToastOff: "🔄 Modo Órbita 3D (rueda central / Espacio sigue moviendo)",
      zoomExtToast: "📐 Zoom Extents — Vista completa restaurada",
      jarvisPh: "Di o escribe orden 3D (ej: 3000 m³/d lote cuadrado, zoom decantador)...", jarvisRun: "⚡ Aplicar",
      ocLbl: "OC-101 · Desodoriz.", chLbl: "CH-201 · Cloro", sdLbl: "SD-301 · Deshidr.", mccLbl: "MCC-401 · Tablero PLC",
      tanks: {
        screen: "Tamiz y desarenador", neut: "Neutralización pH", eq: "Ecualización",
        coag: "Coagulación / Floc.", daf: "Flotación DAF", uasb: "Reactor UASB",
        anoxic: "Tanque Anóxico", clar: "Clarificador Sec.", aop: "Oxidación AOP",
        reuse: "UF + Ósmosis RO", disinf: "Desinfección Cl₂/UV", sludge: "Espesador lodos", sludge_hold: "Espesador lodos",
        bio_MBBR: "Bioreactor MBBR", bio_MBR: "Membranas MBR", bio_SBR: "Reactor SBR", bio_CAS: "Lodos Act. CAS"
      }
    },
    ja: {
      building: "オフライン3Dスタジオを構築中…",
      camIso: "🧊 3D視点", camTop: "🗺️ 平面図", camSide: "✂️ 断面図", camWalk: "🚶 ウォーク",
      dimSmart: "📏 寸法: スマート", dimOverall: "📏 寸法: 全体", dimOff: "📏 寸法: オフ",
      spin: "🔄 自動回転", savePng: "📷 3D保存",
      slice: "✂️ 断面スライス", axisX: "縦", axisY: "深",
      depthLbl: "↕ 水槽深 H", depthTip: "躯体深さH（深くすると有効容積を維持しつつ敷地面積を縮小）",
      depthReset: "タップで初期化",
      landBtn: "📐 敷地 (m)", autoFit: "⚡ 自動適合",
      plantL: "躯体 L", plantB: "躯体 B", plantH: "躯体 H",
      siteLbl: "敷地", outerShort: "外寸",
      fits: "✓ 敷地適合", spare: "余剰", over: "⚠️ 超過",
      pinnedTag: "📌 選択中", autoTag: "🎯 自動フォーカス", zoomBtn: "🔍 拡大",
      civilRow: "🏗️ 土木（外寸）", procRow: "⚗️ 処理（有効内寸）", wallLbl: "壁厚",
      legTitle: "📖 記号凡例",
      legOverallK: "躯体 L, B, H", legOverallV: "コンクリート躯体全体外寸（土木）",
      legSiteK: "敷地 (m)", legSiteV: "設定敷地の境界寸法",
      legCivilK: "l, b (外寸)", legCivilV: "注目槽の躯体外寸（壁厚t含む）",
      legProcK: "Hw / FB", legProcV: "有効水深 / 余裕高（処理設計）",
      legHrtK: "HRT (h)", legHrtV: "水理学的滞留時間 = 有効容積 / Q",
      legWallK: "t (m)", legWallV: "RC壁厚（有効内寸 = 外寸 − 2t）",
      kpiFlow: "Q / 処理方式", kpiVol: "容積 / 面積",
      roofHouseLbl: "管理棟 / ブロワー室",
      pdfSaved: "✅ PDF保存完了: ", pdfErr: "⚠️ PDF出力エラー: ", csvSaved: "✅ 保存完了: ",
      layerLbl: "レイヤー:", laySite: "🗺️ 敷地", layCivil: "🧱 土木", layProc: "💧 処理", layMe: "⚙️ 機械", layElec: "⚡ 電気", layLive: "🚛 車両・作業員",
      btnDossier: "📑 図面一式PDF", btnDxf: "📐 AutoCAD .DXF", btnMasterEst: "💰 総括見積",
      drCut: "🎛️ 断面・深H", drSite: "📐 敷地・層", drExport: "📦 CAD/見積", drLeg: "📖",
      holoBtn: "⚡ ホログラム", voiceBtn: "🎙️ 音声AI", handBtn: "🖐️ 手操作", ttsOn: "🔊 音声", ttsOff: "🔇 消音",
      dayBtn: "☀️ 昼景", sunsetBtn: "🌅 夕景", nightBtn: "🌙 夜景", rainBtn: "🌧️ 雨",
      todTip: "3D時間帯切替：昼景 → 夕景 → 夜景",
      todDayToast: "☀️ 昼間モード — 自然太陽光",
      todSunsetToast: "🌅 夕景モード — 夕日の長い影と点灯し始める場内照明",
      todNightToast: "🌙 夜間モード — 場内LED照明・管理棟点灯・星空",
      rainTip: "3D降雨エフェクト・濡れた路面の切替",
      rainOnToast: "🌧️ 雨モードON — 降雨と濡れた路面の反射",
      rainOffToast: "🌤️ 雨モードOFF — 晴れに戻りました",
      panBtn: "✋ パン", panHelp: "AutoCAD式ハンドパン — 左ドラッグ・中ボタン・Spaceキー・右ドラッグで移動",
      panToastOn: "✋ パン移動モード有効（ドラッグで視点移動・Escで解除）",
      panToastOff: "🔄 3D回転モードに復帰（中ボタン・Spaceでいつでもパン可能）",
      zoomExtToast: "📐 全体表示（Zoom Extents）",
      jarvisPh: "3D指示を音声または入力（例: 3000m³/日 正方形、沈殿池を拡大）...", jarvisRun: "⚡ 実行",
      ocLbl: "OC-101 · 脱臭装置", chLbl: "CH-201 · 塩素注入", sdLbl: "SD-301 · 脱水機", mccLbl: "MCC-401 · 制御盤",
      tanks: {
        screen: "細目スクリーン・沈砂", neut: "pH中和槽", eq: "流量調整槽",
        coag: "凝集沈殿槽", daf: "加圧浮上DAF", uasb: "嫌気性UASB",
        anoxic: "無酸素槽", clar: "最終沈殿池", aop: "促進酸化AOP",
        reuse: "UF + RO膜処理", disinf: "消毒槽 (Cl₂/UV)", sludge: "汚泥貯留槽", sludge_hold: "汚泥貯留槽",
        bio_MBBR: "MBBR生物反応槽", bio_MBR: "MBR膜分離槽", bio_SBR: "SBR反応槽", bio_CAS: "標準活性汚泥CAS"
      }
    },
    zh: {
      building: "正在构建离线 3D 工作室…",
      camIso: "🧊 3D视角", camTop: "🗺️ 平面图", camSide: "✂️ 剖面图", camWalk: "🚶 漫游",
      dimSmart: "📏 标注: 智能", dimOverall: "📏 标注: 总尺寸", dimOff: "📏 标注: 关闭",
      spin: "🔄 自动旋转", savePng: "📷 保存3D图",
      slice: "✂️ 剖切", axisX: "纵向", axisY: "深度",
      depthLbl: "↕ 池深 H", depthTip: "池体外高 H（加深池体可在保持有效容积不变下缩小占地）",
      depthReset: "点击恢复默认",
      landBtn: "📐 用地 (m)", autoFit: "⚡ 一键适配",
      plantL: "池体 L", plantB: "池体 B", plantH: "外高 H",
      siteLbl: "用地", outerShort: "外包",
      fits: "✓ 符合用地", spare: "余量", over: "⚠️ 超界",
      pinnedTag: "📌 已选中", autoTag: "🎯 智能聚焦", zoomBtn: "🔍 放大",
      civilRow: "🏗️ 土建 (外包尺寸)", procRow: "⚗️ 工艺 (有效净尺寸)", wallLbl: "池壁",
      legTitle: "📖 工程图例",
      legOverallK: "池体 L, B, H", legOverallV: "水池土建总外包尺寸（施工用）",
      legSiteK: "用地 (m)", legSiteV: "规划红线长 × 宽边界",
      legCivilK: "l, b (外包)", legCivilV: "当前聚焦池外包尺寸（含壁厚 t）",
      legProcK: "Hw / FB", legProcV: "有效水深 / 超高保护高度（工艺用）",
      legHrtK: "HRT (h)", legHrtV: "水力停留时间 = 有效容积 / Q",
      legWallK: "t (m)", legWallV: "混凝土池壁厚（净尺寸 = 外包 − 2t）",
      kpiFlow: "Q / 工艺", kpiVol: "容积 / 占地",
      roofHouseLbl: "风机房 / 控制室",
      pdfSaved: "✅ PDF 已保存: ", pdfErr: "⚠️ PDF 导出失败: ", csvSaved: "✅ 文件已保存: ",
      layerLbl: "图层:", laySite: "🗺️ 红线", layCivil: "🧱 土建", layProc: "💧 工艺", layMe: "⚙️ 机电", layElec: "⚡ 电气", layLive: "🚛 车辆人员",
      btnDossier: "📑 成套图纸PDF", btnDxf: "📐 导出 .DXF", btnMasterEst: "💰 总概算(PDF/CSV)",
      drCut: "🎛️ 剖切与H", drSite: "📐 用地与图层", drExport: "📦 图纸/概算", drLeg: "📖",
      holoBtn: "⚡ 全息模式", voiceBtn: "🎙️ 语音AI", handBtn: "🖐️ 手势控制", ttsOn: "🔊 播报", ttsOff: "🔇 静音",
      dayBtn: "☀️ 日景", sunsetBtn: "🌅 黄昏", nightBtn: "🌙 夜景", rainBtn: "🌧️ 雨天",
      todTip: "切换 3D 时段：日景 → 黄昏 → 夜景",
      todDayToast: "☀️ 日间模式 — 自然室外阳光",
      todSunsetToast: "🌅 黄昏模式 — 暖金色夕阳与渐亮厂区路灯",
      todNightToast: "🌙 夜间模式 — 厂区LED照明、值班室灯光与星空",
      rainTip: "切换 3D 降雨效果与湿润反光路面",
      rainOnToast: "🌧️ 已开启降雨 — 动态雨丝与湿润反光混凝土路面",
      rainOffToast: "🌤️ 雨停放晴 — 恢复晴朗天气",
      panBtn: "✋ 平移", panHelp: "AutoCAD 手掌平移 (PAN) — 左键/单指拖动，或随时按住鼠标中键 / 空格键 / 右键平移；双击中键全图缩放",
      panToastOn: "✋ 手掌平移 (PAN) 已开启 — 拖动移动视图（按 Esc 退出）",
      panToastOff: "🔄 已切回 3D 旋转（中键 / 空格 / 右键仍可随时平移）",
      zoomExtToast: "📐 全图缩放 (Zoom Extents)",
      jarvisPh: "语音或输入3D指令（如：3000m³/d 方形地块，放大二沉池）...", jarvisRun: "⚡ 执行",
      ocLbl: "OC-101 · 除臭系统", chLbl: "CH-201 · 加氯间", sdLbl: "SD-301 · 脱水机", mccLbl: "MCC-401 · 自控柜",
      tanks: {
        screen: "细格栅与沉砂池", neut: "pH 中和池", eq: "调节池",
        coag: "混凝沉淀池", daf: "气浮池 DAF", uasb: "厌氧 UASB",
        anoxic: "缺氧池 Anoxic", clar: "二沉池", aop: "高级氧化 AOP",
        reuse: "UF + RO 回用", disinf: "消毒池 (Cl₂/UV)", sludge: "污泥浓缩池", sludge_hold: "污泥浓缩池",
        bio_MBBR: "MBBR 生化池", bio_MBR: "MBR 膜池", bio_SBR: "SBR 反应池", bio_CAS: "好氧池 CAS"
      }
    },
    ar: {
      building: "جارٍ بناء الاستوديو ثلاثي الأبعاد دون اتصال…",
      camIso: "🧊 منظور 3D", camTop: "🗺️ مسقط أفقي", camSide: "✂️ مقطع", camWalk: "🚶 تجوّل",
      dimSmart: "📏 أبعاد: ذكية", dimOverall: "📏 أبعاد: كلية", dimOff: "📏 أبعاد: إخفاء",
      spin: "🔄 دوران تلقائي", savePng: "📷 حفظ صورة 3D",
      slice: "✂️ شريحة قطع", axisX: "طولي", axisY: "عمقي",
      depthLbl: "↕ العمق H", depthTip: "العمق الخارجي H (زيادة العمق تقلل المساحة مع ثبات الحجم الفعال)",
      depthReset: "اضغط للاستعادة الافتراضية",
      landBtn: "📐 الأرض (م)", autoFit: "⚡ ملاءمة تلقائية",
      plantL: "طول L", plantB: "عرض B", plantH: "ارتفاع H",
      siteLbl: "الموقع", outerShort: "خارجي",
      fits: "✓ ملائم للأرض", spare: "فائض", over: "⚠️ يتجاوز",
      pinnedTag: "📌 محدد", autoTag: "🎯 تركيز تلقائي", zoomBtn: "🔍 تقريب",
      civilRow: "🏗️ مدني (أبعاد خارجية)", procRow: "⚗️ عمليات (أبعاد صافية)", wallLbl: "جدار",
      legTitle: "📖 دليل الرموز",
      legOverallK: "L, B, H", legOverallV: "الأبعاد الخرسانية الخارجية الكلية للمحطة (مدني)",
      legSiteK: "الموقع (م)", legSiteV: "حدود الأرض المتاحة (الطول × العرض)",
      legCivilK: "l, b (خارجي)", legCivilV: "الأبعاد الخارجية للحوض شاملة سُمك الجدار t",
      legProcK: "Hw / FB", legProcV: "عمق المياه الفعال / الخلوص العلوي (عمليات)",
      legHrtK: "HRT (h)", legHrtV: "زمن المكوث الهيدروليكي = الحجم الفعال / Q",
      legWallK: "t (m)", legWallV: "سُمك الجدار الخرساني (الصافي = الخارجي − 2t)",
      kpiFlow: "التدفق / التقنية", kpiVol: "الحجم / المساحة",
      roofHouseLbl: "غرفة النوافخ والتحكم",
      pdfSaved: "✅ تم حفظ PDF: ", pdfErr: "⚠️ خطأ في تصدير PDF: ", csvSaved: "✅ تم حفظ الملف: ",
      layerLbl: "الطبقات:", laySite: "🗺️ الموقع", layCivil: "🧱 مدني", layProc: "💧 عمليات", layMe: "⚙️ ميكانيك", layElec: "⚡ كهرباء/PLC", layLive: "🚛 نشاط حي",
      btnDossier: "📑 حزمة رسومات PDF", btnDxf: "📐 AutoCAD .DXF", btnMasterEst: "💰 جدول الكميات",
      drCut: "🎛️ قطع و H", drSite: "📐 أرض وطبقات", drExport: "📦 CAD/كميات", drLeg: "📖",
      holoBtn: "⚡ هولوغرام", voiceBtn: "🎙️ صوت AI", handBtn: "🖐️ إيماءات", ttsOn: "🔊 صوت", ttsOff: "🔇 صامت",
      dayBtn: "☀️ نهاري", sunsetBtn: "🌅 غروب", nightBtn: "🌙 ليلي", rainBtn: "🌧️ مطر",
      todTip: "تبديل إضاءة 3D: نهاري → غروب → ليلي",
      todDayToast: "☀️ الوضع النهاري — ضوء شمس طبيعي",
      todSunsetToast: "🌅 وضع الغروب — شمس دافئة وإنارة الساحة عند الشفق",
      todNightToast: "🌙 الوضع الليلي — إنارة الساحة، غرف التحكم وسماء مرصعة بالنجوم",
      rainTip: "تبديل تأثير المطر والأسطح المبتلة",
      rainOnToast: "🌧️ تم تفعيل المطر — قطرات ثلاثية الأبعاد وطرق مبتلة عاكسة",
      rainOffToast: "🌤️ توقف المطر — طقس صافٍ",
      panBtn: "✋ تحريك", panHelp: "أداة اليد PAN مثل AutoCAD — اسحب بالزر الأيسر أو عجلة الفأرة أو مفتاح المسافة",
      panToastOn: "✋ تم تفعيل وضع التحريك اليدوي (PAN)",
      panToastOff: "🔄 العودة لوضع التدوير ثلاثي الأبعاد",
      zoomExtToast: "📐 استعادة المنظور الكامل للمحطة",
      jarvisPh: "تحدث أو اكتب أمرًا ثلاثي الأبعاد (مثل: 3000 م³/يوم أرض مربعة)...", jarvisRun: "⚡ تنفيذ",
      ocLbl: "OC-101 · إزالة الروائح", chLbl: "CH-201 · حقن الكلور", sdLbl: "SD-301 · نزع ماء الحمأة", mccLbl: "MCC-401 · لوحة PLC",
      tanks: {
        screen: "مصافي دقيقة وحوض رمال", neut: "معادلة pH", eq: "حوض الموازنة (EQ)",
        coag: "تخثير وترسيب كيميائي", daf: "وحدة تعويم DAF", uasb: "مفاعل لاهوائي UASB",
        anoxic: "حوض نقص الأكسجين", clar: "حوض الترسيب الثانوي", aop: "أكسدة متقدمة AOP",
        reuse: "ترشيح فائق UF + RO", disinf: "تطهير (Cl₂/UV)", sludge: "خزان تكثيف الحمأة", sludge_hold: "خزان تكثيف الحمأة",
        bio_MBBR: "مفاعل حيوي MBBR", bio_MBR: "مفاعل غشائي MBR", bio_SBR: "مفاعل دفعات SBR", bio_CAS: "حمأة منشطة CAS"
      }
    }
  };

  function T() { return STUDIO_I18N[getLang()] || STUDIO_I18N.en; }

  function localizeTankName(tk) {
    var dict = T().tanks || {};
    var pid = String((tk && (tk.parentId || tk.zone)) || "").toLowerCase();
    var rawName = String((tk && tk.name) || "").replace(/\s*\([^)]*m[³3][^)]*\)\s*/gi, "").trim();
    if (pid === "bio" || pid === "mbbr") {
      var up = rawName.toUpperCase();
      var activeBio = document.querySelector("#bioRow .bio-btn.active");
      var mode = activeBio ? String(activeBio.getAttribute("data-bio") || "").toUpperCase() : "";
      if (up.indexOf("MBR") !== -1 || mode === "MBR") return dict.bio_MBR || rawName;
      if (up.indexOf("SBR") !== -1 || mode === "SBR") return dict.bio_SBR || rawName;
      if (up.indexOf("CAS") !== -1 || mode === "CAS") return dict.bio_CAS || rawName;
      return dict.bio_MBBR || rawName;
    }
    if (dict[pid]) return dict[pid];
    var low = rawName.toLowerCase();
    if (low.indexOf("clarif") !== -1) return dict.clar || rawName;
    if (low.indexOf("screen") !== -1) return dict.screen || rawName;
    if (low.indexOf("equal") !== -1) return dict.eq || rawName;
    if (low.indexOf("anox") !== -1) return dict.anoxic || rawName;
    if (low.indexOf("disinf") !== -1) return dict.disinf || rawName;
    if (low.indexOf("sludge") !== -1) return dict.sludge || rawName;
    return rawName || (tk && tk.code) || "Tank";
  }

  function showToast(msg) {
    var old = document.getElementById("wt-3d-export-toast");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var el = document.createElement("div");
    el.id = "wt-3d-export-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3600);
  }

  function hexToInt(hex, fallback) {
    if (typeof hex === "number") return hex;
    var clean = String(hex || "").replace("#", "").trim();
    if (/^[0-9a-f]{6}$/i.test(clean)) return parseInt(clean, 16);
    return fallback !== undefined ? fallback : 0x0ea5e9;
  }

  function tankTintHex(tk) {
    if (tk.stroke && /^#/.test(tk.stroke)) return tk.stroke;
    var map = {
      screen: "#64748b", neut: "#f43f5e", eq: "#f59e0b", coag: "#eab308",
      daf: "#f97316", uasb: "#8b5cf6", anoxic: "#a855f7", bio: "#10b981",
      mbbr: "#10b981", clar: "#38bdf8", aop: "#ec4899", reuse: "#06b6d4",
      disinf: "#22d3ee", sludge: "#92400e", sludge_hold: "#92400e"
    };
    return map[tk.parentId] || map[tk.zone] || "#0ea5e9";
  }

  var _threeModPromise = null;
  function loadOfflineThree() {
    if (_threeModPromise) return _threeModPromise;
    _threeModPromise = Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js")
    ]).then(function (mods) {
      return { THREE: mods[0], OrbitControls: mods[1].OrbitControls };
    }).catch(function (err) {
      _threeModPromise = null;
      throw err;
    });
    return _threeModPromise;
  }

  function makeTankSprite(THREE, code, sub, isLight) {
    var c = document.createElement("canvas");
    c.dataset.wtThemeNative = "1";
    c.width = 304;
    c.height = 98;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.beginPath();
    ctx.roundRect(10, 10, c.width - 20, c.height - 20, 14);
    ctx.fillStyle = isLight ? "rgba(15, 39, 68, 0.92)" : "rgba(6, 17, 31, 0.90)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isLight ? "#0284c7" : "#38bdf8";
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.font = '800 30px "JetBrains Mono", Consolas, monospace';
    ctx.fillText(code || "TK", c.width / 2, 37);
    ctx.fillStyle = isLight ? "#bae6fd" : "#93c5fd";
    var cleanSub = String(sub || "").trim();
    var fs = 19;
    ctx.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
    while (fs > 13 && ctx.measureText(cleanSub).width > c.width - 40) {
      fs -= 1;
      ctx.font = '700 ' + fs + 'px Inter, system-ui, sans-serif';
    }
    ctx.fillText(cleanSub, c.width / 2, 67);
    var tex = new THREE.CanvasTexture(c);
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(3.45, 1.12, 1);
    sp.renderOrder = 99;
    return sp;
  }

  function disposeGroup(grp) {
    if (!grp) return;
    while (grp.children.length) {
      var ch = grp.children[0];
      grp.remove(ch);
      if (ch.children && ch.children.length) disposeGroup(ch);
      if (ch.geometry && typeof ch.geometry.dispose === "function") ch.geometry.dispose();
      if (ch.material) {
        if (ch.material.map && !(ch.material.map.userData && ch.material.map.userData.shared) && typeof ch.material.map.dispose === "function") ch.material.map.dispose();
        if (typeof ch.material.dispose === "function") ch.material.dispose();
      }
    }
  }

  function makeDimSprite(THREE, text, style, isLight) {
    var c = document.createElement("canvas");
    c.dataset.wtThemeNative = "1";
    c.width = 344;
    c.height = 76;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);

    var bg = isLight ? "rgba(15, 23, 42, 0.90)" : "rgba(6, 17, 31, 0.92)";
    var stroke = "#38bdf8";
    var fg = "#ffffff";
    var sx = 3.35;
    var sy = 0.78;

    if (style === "overall") {
      bg = isLight ? "rgba(15, 39, 68, 0.94)" : "rgba(7, 25, 48, 0.94)";
      stroke = isLight ? "#0284c7" : "#38bdf8";
      sx = 3.55;
      sy = 0.78;
    } else if (style === "detail") {
      bg = isLight ? "rgba(146, 64, 14, 0.94)" : "rgba(120, 53, 15, 0.94)";
      stroke = "#fbbf24";
      sx = 2.05;
      sy = 0.46;
    } else if (style === "water") {
      bg = isLight ? "rgba(14, 116, 144, 0.94)" : "rgba(8, 86, 112, 0.94)";
      stroke = "#22d3ee";
      sx = 1.95;
      sy = 0.44;
    } else if (style === "site_ok") {
      bg = "rgba(6, 95, 70, 0.92)";
      stroke = "#34d399";
      sx = 3.05;
      sy = 0.68;
    } else if (style === "site_warn") {
      bg = "rgba(153, 27, 27, 0.92)";
      stroke = "#f87171";
      sx = 3.05;
      sy = 0.68;
    }

    ctx.beginPath();
    ctx.roundRect(10, 10, c.width - 20, c.height - 20, 14);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fg;
    var lbl = String(text || "");
    var fs = 28;
    ctx.font = '800 ' + fs + 'px "JetBrains Mono", Consolas, monospace';
    while (fs > 17 && ctx.measureText(lbl).width > c.width - 36) {
      fs -= 1;
      ctx.font = '800 ' + fs + 'px "JetBrains Mono", Consolas, monospace';
    }
    ctx.fillText(lbl, c.width / 2, c.height / 2 + 1);

    var tex = new THREE.CanvasTexture(c);
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(sx, sy, 1);
    sp.renderOrder = (style === "detail" || style === "water") ? 108 : 103;
    return sp;
  }

  function addCadDimLine(THREE, group, pA, pB, extDir, extLen, labelText, style, colorHex, isLight) {
    var dir = new THREE.Vector3().subVectors(pB, pA);
    var len = dir.length();
    if (len < 0.05) return;
    dir.normalize();
    var ext = extDir.clone().normalize();

    var wA0 = pA.clone().addScaledVector(ext, 0.14);
    var wA1 = pA.clone().addScaledVector(ext, extLen + 0.34);
    var wB0 = pB.clone().addScaledVector(ext, 0.14);
    var wB1 = pB.clone().addScaledVector(ext, extLen + 0.34);
    var dA = pA.clone().addScaledVector(ext, extLen);
    var dB = pB.clone().addScaledVector(ext, extLen);

    // Classic 45° architectural CAD tick slashes at both endpoints
    var tick = dir.clone().add(ext).normalize().multiplyScalar(0.24);
    var tA0 = dA.clone().sub(tick);
    var tA1 = dA.clone().add(tick);
    var tB0 = dB.clone().sub(tick);
    var tB1 = dB.clone().add(tick);

    var pts = [
      wA0.x, wA0.y, wA0.z, wA1.x, wA1.y, wA1.z,
      wB0.x, wB0.y, wB0.z, wB1.x, wB1.y, wB1.z,
      dA.x, dA.y, dA.z, dB.x, dB.y, dB.z,
      tA0.x, tA0.y, tA0.z, tA1.x, tA1.y, tA1.z,
      tB0.x, tB0.y, tB0.z, tB1.x, tB1.y, tB1.z
    ];
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    var mat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: (style === "detail" || style === "water") ? 0.96 : 0.88,
      depthTest: false
    });
    var lines = new THREE.LineSegments(geo, mat);
    lines.renderOrder = (style === "detail" || style === "water") ? 106 : 101;
    group.add(lines);

    var mid = dA.clone().add(dB).multiplyScalar(0.5).addScaledVector(ext, 0.22);
    var sp = makeDimSprite(THREE, labelText, style, isLight);
    sp.position.copy(mid);
    group.add(sp);
  }

  /* ── Offline Procedural PBR Texture Factory (100% client-side, zero network fetches, cached per theme) ── */
  var _outdoorTexCache = {};
  function getOutdoorTextures(THREE, isLight) {
    var key = isLight ? "L" : "D";
    if (_outdoorTexCache[key]) return _outdoorTexCache[key];

    function makeSeedRand(seed) {
      var s = seed >>> 0;
      return function () {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    }

    // 1. Poured-in-Place Architectural Concrete Texture + Formwork Seams & Tie-Rod Holes
    var cw = document.createElement("canvas");
    cw.width = 256; cw.height = 256;
    var g = cw.getContext("2d");
    var baseRgb = isLight ? [196, 200, 204] : [132, 140, 148];
    g.fillStyle = "rgb(" + baseRgb.join(",") + ")";
    g.fillRect(0, 0, 256, 256);
    var rnd = makeSeedRand(4211);
    // Fine cement aggregate speckle
    for (var i = 0; i < 4200; i++) {
      var x = (rnd() * 256) | 0;
      var y = (rnd() * 256) | 0;
      var d = ((rnd() - 0.5) * 28) | 0;
      var sz = rnd() > 0.85 ? 2 : 1;
      g.fillStyle = "rgb(" + Math.max(40, Math.min(240, baseRgb[0] + d)) + "," +
        Math.max(40, Math.min(240, baseRgb[1] + d)) + "," +
        Math.max(40, Math.min(240, baseRgb[2] + d - 1)) + ")";
      g.fillRect(x, y, sz, sz);
    }
    // Subtle vertical weathering streaks + slightly darker moist lower band
    var gradW = g.createLinearGradient(0, 0, 0, 256);
    gradW.addColorStop(0, "rgba(255,255,255,0.06)");
    gradW.addColorStop(0.72, "rgba(0,0,0,0)");
    gradW.addColorStop(1, "rgba(20,30,38,0.18)");
    g.fillStyle = gradW;
    g.fillRect(0, 0, 256, 256);
    // Horizontal formwork panel seams (every 64px) + vertical panel joints + tie-rod cone dimples
    g.strokeStyle = isLight ? "rgba(70,78,86,0.28)" : "rgba(25,32,40,0.42)";
    g.lineWidth = 1.5;
    for (var py = 64; py < 256; py += 64) {
      g.beginPath(); g.moveTo(0, py); g.lineTo(256, py); g.stroke();
    }
    for (var px = 128; px < 256; px += 128) {
      g.beginPath(); g.moveTo(px, 0); g.lineTo(px, 256); g.stroke();
    }
    g.fillStyle = isLight ? "rgba(60,68,76,0.34)" : "rgba(18,24,32,0.50)";
    for (var ty = 32; ty < 256; ty += 64) {
      for (var tx = 32; tx < 256; tx += 64) {
        g.beginPath(); g.arc(tx, ty, 2.2, 0, Math.PI * 2); g.fill();
      }
    }
    var concreteTex = new THREE.CanvasTexture(cw);
    concreteTex.wrapS = concreteTex.wrapT = THREE.RepeatWrapping;
    concreteTex.repeat.set(2, 1);

    // 2. Concrete Bump Map matching formwork seams & sand roughness
    var cb = document.createElement("canvas");
    cb.width = 256; cb.height = 256;
    var gb = cb.getContext("2d");
    gb.fillStyle = "#888888";
    gb.fillRect(0, 0, 256, 256);
    for (var bi = 0; bi < 3200; bi++) {
      var bv = 112 + ((rnd() * 44) | 0);
      gb.fillStyle = "rgb(" + bv + "," + bv + "," + bv + ")";
      gb.fillRect((rnd() * 256) | 0, (rnd() * 256) | 0, 2, 2);
    }
    gb.strokeStyle = "#484848";
    gb.lineWidth = 2;
    for (var bpy = 64; bpy < 256; bpy += 64) {
      gb.beginPath(); gb.moveTo(0, bpy); gb.lineTo(256, bpy); gb.stroke();
    }
    var concreteBump = new THREE.CanvasTexture(cb);
    concreteBump.wrapS = concreteBump.wrapT = THREE.RepeatWrapping;
    concreteBump.repeat.set(2, 1);

    // 3. Brushed Concrete Yard Road Texture (aggregate + expansion joints)
    var cr = document.createElement("canvas");
    cr.width = 256; cr.height = 256;
    var gr = cr.getContext("2d");
    var rRgb = isLight ? [184, 190, 196] : [96, 106, 118];
    gr.fillStyle = "rgb(" + rRgb.join(",") + ")";
    gr.fillRect(0, 0, 256, 256);
    for (var ri = 0; ri < 3600; ri++) {
      var rd = ((rnd() - 0.5) * 24) | 0;
      gr.fillStyle = "rgb(" + Math.max(30, Math.min(235, rRgb[0] + rd)) + "," +
        Math.max(30, Math.min(235, rRgb[1] + rd)) + "," +
        Math.max(30, Math.min(235, rRgb[2] + rd)) + ")";
      gr.fillRect((rnd() * 256) | 0, (rnd() * 256) | 0, 2, 1);
    }
    gr.strokeStyle = isLight ? "rgba(75,85,99,0.30)" : "rgba(15,23,42,0.45)";
    gr.lineWidth = 2;
    gr.beginPath(); gr.moveTo(0, 128); gr.lineTo(256, 128); gr.stroke();
    gr.beginPath(); gr.moveTo(128, 0); gr.lineTo(128, 256); gr.stroke();
    var roadTex = new THREE.CanvasTexture(cr);
    roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping;
    roadTex.repeat.set(6, 2);

    // 4. Natural Outdoor Lawn Turf Texture (mottled organic greens, zero plastic look)
    var cg = document.createElement("canvas");
    cg.width = 256; cg.height = 256;
    var gg = cg.getContext("2d");
    var gRgb = isLight ? [82, 134, 78] : [36, 78, 48];
    gg.fillStyle = "rgb(" + gRgb.join(",") + ")";
    gg.fillRect(0, 0, 256, 256);
    for (var gi = 0; gi < 260; gi++) {
      var gx = rnd() * 256, gy = rnd() * 256, rad = 8 + rnd() * 20;
      var gd = ((rnd() - 0.5) * 24) | 0;
      gg.fillStyle = "rgba(" + Math.max(15, gRgb[0] + gd) + "," + Math.max(30, gRgb[1] + gd) + "," + Math.max(15, gRgb[2] + gd) + ",0.22)";
      gg.beginPath(); gg.arc(gx, gy, rad, 0, Math.PI * 2); gg.fill();
    }
    for (var gj = 0; gj < 3200; gj++) {
      var gv = ((rnd() - 0.5) * 26) | 0;
      gg.fillStyle = "rgb(" + Math.max(12, gRgb[0] + gv) + "," + Math.max(24, gRgb[1] + gv) + "," + Math.max(12, gRgb[2] + gv) + ")";
      gg.fillRect((rnd() * 256) | 0, (rnd() * 256) | 0, 2, 2);
    }
    var grassTex = new THREE.CanvasTexture(cg);
    grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping;
    grassTex.repeat.set(10, 6);

    // 5. Animated Outdoor Water Caustic Ripple Texture
    var cwa = document.createElement("canvas");
    cwa.width = 256; cwa.height = 256;
    var gwa = cwa.getContext("2d");
    gwa.fillStyle = "#c8e6f5";
    gwa.fillRect(0, 0, 256, 256);
    for (var wi = 0; wi < 120; wi++) {
      var wx0 = rnd() * 256, wy0 = rnd() * 256;
      var ww = 16 + rnd() * 34, wh = 4 + rnd() * 9;
      gwa.fillStyle = rnd() > 0.45 ? "rgba(255,255,255,0.28)" : "rgba(15,60,90,0.14)";
      gwa.beginPath();
      gwa.ellipse(wx0, wy0, ww, wh, (rnd() - 0.5) * 0.4, 0, Math.PI * 2);
      gwa.fill();
    }
    var waterTex = new THREE.CanvasTexture(cwa);
    waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;
    waterTex.repeat.set(2, 2);

    // 6. Corrugated Industrial Standing-Seam Metal Roof Texture
    var crf = document.createElement("canvas");
    crf.width = 128; crf.height = 128;
    var grf = crf.getContext("2d");
    grf.fillStyle = isLight ? "#cbd5e1" : "#64748b";
    grf.fillRect(0, 0, 128, 128);
    for (var rx = 0; rx < 128; rx += 8) {
      grf.fillStyle = "rgba(255,255,255,0.26)";
      grf.fillRect(rx, 0, 3, 128);
      grf.fillStyle = "rgba(15,23,42,0.28)";
      grf.fillRect(rx + 4, 0, 2, 128);
    }
    var roofTex = new THREE.CanvasTexture(crf);
    roofTex.wrapS = roofTex.wrapT = THREE.RepeatWrapping;
    roofTex.repeat.set(3, 2);

    [concreteTex, concreteBump, roadTex, grassTex, waterTex, roofTex].forEach(function (t) {
      t.userData = { shared: true };
    });
    _outdoorTexCache[key] = {
      concrete: concreteTex,
      concreteBump: concreteBump,
      road: roadTex,
      grass: grassTex,
      water: waterTex,
      roof: roofTex
    };
    return _outdoorTexCache[key];
  }

  var _radialGlowTex = null;
  function getRadialGlowTexture(THREE) {
    if (_radialGlowTex) return _radialGlowTex;
    var c = document.createElement("canvas");
    c.width = 64; c.height = 64;
    var g = c.getContext("2d");
    var grd = g.createRadialGradient(32, 32, 1, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.28, "rgba(255,244,214,0.72)");
    grd.addColorStop(0.62, "rgba(255,215,130,0.22)");
    grd.addColorStop(1, "rgba(255,200,100,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    _radialGlowTex = new THREE.CanvasTexture(c);
    _radialGlowTex.userData = { shared: true };
    return _radialGlowTex;
  }

  var _sunsetSkyTex = null;
  function getSunsetSkyTexture(THREE, stormy) {
    var key = stormy ? "S" : "C";
    if (_sunsetSkyTex && _sunsetSkyTex[key]) return _sunsetSkyTex[key];
    if (!_sunsetSkyTex) _sunsetSkyTex = {};
    var c = document.createElement("canvas");
    c.width = 64; c.height = 256;
    var g = c.getContext("2d");
    var grd = g.createLinearGradient(0, 0, 0, 256);
    if (stormy) {
      grd.addColorStop(0.00, "#111827");
      grd.addColorStop(0.32, "#241e3b");
      grd.addColorStop(0.47, "#58334e");
      grd.addColorStop(0.54, "#9a5244");
      grd.addColorStop(0.62, "#262535");
      grd.addColorStop(1.00, "#10141f");
    } else {
      grd.addColorStop(0.00, "#172554");
      grd.addColorStop(0.26, "#3b2c68");
      grd.addColorStop(0.41, "#9d4467");
      grd.addColorStop(0.49, "#ea7a3d");
      grd.addColorStop(0.53, "#fcd34d");
      grd.addColorStop(0.60, "#43344e");
      grd.addColorStop(1.00, "#151a28");
    }
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 256);
    var tex = new THREE.CanvasTexture(c);
    tex.userData = { shared: true };
    _sunsetSkyTex[key] = tex;
    return tex;
  }

  function mountNativeStudio3D(container, initialBp, opts, origMount) {
    injectStudioCss();

    var disposed = false;
    var currentBp = initialBp;
    var xray = true;
    var roofLifted = false;
    var isLight = Boolean(opts && opts.isLight);
    var bgHex = (opts && opts.bgHex) || (isLight ? "#f4f7fb" : "#060e1a");

    // Native 3D Studio interactive state
    var sliceAxis = "x"; // "x" (length) or "y" (depth)
    var slicePct = 100;  // 100 = full, <100 = live section cut!
    var autoSpin = false;
    var landEnabled = false;
    var landL = 28;
    var landB = 16;
    var customDepthH = null; // null = blueprint default (4.2m above / 4.5m underground), else 3.0..7.0m
    var depthWarnShown = false;
    var dimMode = "smart"; // "smart" (Tier 1 Overall + lazy Tier 2 Focused Tank), "overall" (Tier 1 only), "off"
    // Multi-Discipline CAD/BIM Layer Stacking (locked monolith base + toggleable discipline overlays)
    var layerVis = { site: true, civil: true, process: true, me: true, elec: true, live: true };

    // JARVIS / Stark Hologram Mode, 2-Way Voice Co-Design & Offline Air-Gesture Control
    var holoMode = false;
    var timeOfDay = "day"; // "day" | "sunset" | "night"
    var rainMode = false;
    try {
      var savedTod = localStorage.getItem("wt_3d_tod");
      if (savedTod === "night" || savedTod === "sunset" || savedTod === "day") timeOfDay = savedTod;
      if (localStorage.getItem("wt_3d_rain") === "1") rainMode = true;
      var qTod = new URLSearchParams(location.search).get("tod");
      if (qTod === "day" || qTod === "sunset" || qTod === "night") timeOfDay = qTod;
      var qRain = new URLSearchParams(location.search).get("rain");
      if (qRain === "1") rainMode = true;
      else if (qRain === "0") rainMode = false;
    } catch (_) {}
    var ttsEnabled = true;
    var voiceActive = false;
    var speechRec = null;
    var handActive = false;
    var handStream = null;
    var handVideo = null;
    var handTimer = 0;
    var handPrevFrame = null;
    var handLastPt = null;
    var handLastSpan = null;
    var handSmoothSpan = null;
    var handConsec = 0;
    var handVelTheta = 0;
    var handVelPhi = 0;
    var handVelZoom = 0;
    var handMode = "auto"; // "auto" (1-hand orbit/tilt + 2-hand spread zoom) | "zoom" (1-hand up/down zoom)
    var holoReplyVisible = false;
    var panMode = false;
    var spacePanHeld = false;
    var isPanDragging = false;
    var lastMidClickMs = 0;
    var applyPanControls = function () {};
    var setPanMode = function (on) { panMode = Boolean(on); };
    var holoFxGroup = null;
    var holoScanPlane = null;
    var holoMotes = null;
    var holoRingOuter = null;
    var holoRingInner = null;
    var nightFxGroup = null;
    var nightGlowSprites = [];
    var rainFxGroup = null;
    var rainLines = null;
    var rainDropMeta = null;
    var rainSplashPts = null;
    var liveActorsGroup = null;
    var liveVehicles = [];
    var liveOperators = [];

    var THREE = null;
    var renderer = null;
    var scene = null;
    var camera = null;
    var controls = null;
    var sunLight = null;
    var hemiLight = null;
    var rimLight = null;
    var rootGroup = null;
    var layerGroups = { civil: null, process: null, me: null, elec: null };
    var landGroup = null;
    var overallDimGroup = null;
    var focusDimGroup = null;
    var selectBox = null;
    var clipPlaneX = null;
    var clipPlaneY = null;
    var built = null;
    var pickables = [];
    var rafId = 0;
    var camGoal = null;
    var pinnedTankId = null;     // explicit tap-pinned tank id
    var autoFocusTankId = null;  // smart camera-zoom auto-focused tank id
    var activeFocusKey = "";     // cache key for lazy-loaded Tier 2 detail dims
    var lastSmartCheckMs = 0;

    function applyLayerVisibility() {
      if (layerGroups.civil) layerGroups.civil.visible = Boolean(layerVis.civil);
      if (layerGroups.process) layerGroups.process.visible = Boolean(layerVis.process);
      if (layerGroups.me) layerGroups.me.visible = Boolean(layerVis.me);
      if (layerGroups.elec) layerGroups.elec.visible = Boolean(layerVis.elec);
      if (liveActorsGroup) liveActorsGroup.visible = Boolean(layerVis.live && !holoMode);
      if (landGroup) landGroup.visible = Boolean(layerVis.site && landEnabled);
      if (overallDimGroup) overallDimGroup.visible = Boolean(dimMode !== "off" && (layerVis.civil || layerVis.site));
      if (focusDimGroup) focusDimGroup.visible = Boolean(dimMode === "smart" && (layerVis.process || layerVis.civil));
      if (studioBar) {
        studioBar.querySelectorAll("[data-layer]").forEach(function (b) {
          var k = b.getAttribute("data-layer");
          b.classList.toggle("on", Boolean(layerVis[k]));
        });
      }
    }

    function getEffectiveDims(bp) {
      var ref = bp || currentBp;
      var baseL = Number((ref && ref.dimensions && ref.dimensions.L) || 26);
      var baseB = Number((ref && ref.dimensions && ref.dimensions.B) || 14);
      var baseD = Number((ref && ref.dimensions && ref.dimensions.depth) || 4.5);
      var D = customDepthH != null ? customDepthH : baseD;
      var baseWater = Math.max(2.0, baseD - 0.45);
      var effWater = Math.max(2.0, D - 0.45);
      var rawLin = Math.max(0.72, Math.min(1.28, Math.sqrt(baseWater / effWater)));
      var isDet = Boolean(ref && ref.layoutMode === "detached");
      var linScale = isDet ? (0.55 + 0.45 * rawLin) : rawLin;
      return {
        baseL: baseL,
        baseB: baseB,
        baseD: baseD,
        L: baseL * linScale,
        B: baseB * linScale,
        D: D,
        linScale: linScale,
        isDetached: isDet
      };
    }

    function syncDepthLabel() {
      var el = document.getElementById("wt3dsHVal");
      if (!el) return;
      var dims = getEffectiveDims(currentBp);
      el.textContent = dims.D.toFixed(1) + "m";
    }

    function setDepthH(nextH, silent) {
      var clamped = Math.max(3.0, Math.min(7.0, Math.round(nextH * 2) / 2));
      customDepthH = clamped;
      syncDepthLabel();
      rebuildPlant(false);
      if (!silent && clamped >= 5.5 && !depthWarnShown) {
        depthWarnShown = true;
        showToast(
          isVi()
            ? ("📏 H = " + clamped.toFixed(1) + "m · Đã thu gọn mặt bằng giữ nguyên V bể (lưu ý kiểm tra chống đẩy nổi)")
            : ("📏 H = " + clamped.toFixed(1) + "m · Shrunk footprint at constant volume (verify uplift buoyancy)")
        );
      } else if (clamped < 5.5) {
        depthWarnShown = false;
      }
    }

    function minDepthToFit(bp) {
      var ref = bp || currentBp;
      if (!ref || !ref.dimensions) return null;
      var bL = Number(ref.dimensions.L || 24);
      var bB = Number(ref.dimensions.B || 13);
      var bD = Number(ref.dimensions.depth || 4.5);
      var bW = Math.max(2.0, bD - 0.45);
      var startH = Math.max(3.5, Math.round(bD * 2) / 2);
      for (var h = startH; h <= 6.51; h += 0.5) {
        var sc = Math.max(0.72, Math.min(1.28, Math.sqrt(bW / Math.max(2.0, h - 0.45))));
        var pL = bL * sc;
        var pB = bB * sc;
        if ((pL <= landL && pB <= landB) || (pL <= landB && pB <= landL)) {
          return Number(h.toFixed(1));
        }
      }
      return null;
    }

    var pendingAutoFitAfterBio = false;

    function completeAutoFitOnBlueprint(bp, switchedMbr) {
      var vi = isVi();
      var hFit = minDepthToFit(bp);
      if (hFit !== null) {
        customDepthH = hFit;
        syncDepthLabel();
        showToast(
          switchedMbr
            ? (vi ? ("✅ Đã chuyển MBR + H = " + hFit.toFixed(1) + "m → Khớp khu đất " + landL + "×" + landB + "m!")
                  : ("✅ Switched to MBR + H = " + hFit.toFixed(1) + "m → Fits " + landL + "×" + landB + "m site!"))
            : (vi ? ("✅ Đã tăng sâu bể H = " + hFit.toFixed(1) + "m → Khớp khu đất " + landL + "×" + landB + "m!")
                  : ("✅ Set tank depth H = " + hFit.toFixed(1) + "m → Fits " + landL + "×" + landB + "m site!"))
        );
      } else {
        customDepthH = 6.5;
        syncDepthLabel();
        showToast(
          vi
            ? "⚠️ Đã chuyển MBR + tăng sâu tối đa H = 6.5m — đất vẫn chật (cần xếp tầng hoặc giảm Q)"
            : "⚠️ Switched to MBR + max H = 6.5m — site still tight (consider stacked tanks)"
        );
      }
    }

    function autoFitToSite() {
      var curBioBtn = document.querySelector("#bioRow .bio-btn.active");
      var curBio = curBioBtn ? curBioBtn.getAttribute("data-bio") : "";
      var hSame = minDepthToFit(currentBp);

      if (hSame !== null && (curBio === "MBR" || hSame <= 5.5)) {
        completeAutoFitOnBlueprint(currentBp, false);
        rebuildPlant(false);
        return;
      }

      var mbrBtn = document.querySelector('#bioRow .bio-btn[data-bio="MBR"]');
      if (curBio !== "MBR" && mbrBtn) {
        pendingAutoFitAfterBio = true;
        mbrBtn.click();
        // Fallback if updateBlueprint ran async or didn't fire synchronously
        setTimeout(function () {
          if (pendingAutoFitAfterBio) {
            pendingAutoFitAfterBio = false;
            completeAutoFitOnBlueprint(currentBp, true);
            rebuildPlant(false);
          }
        }, 120);
        return;
      }

      completeAutoFitOnBlueprint(currentBp, false);
      rebuildPlant(false);
    }

    function dimModeLabel() {
      var s = T();
      if (dimMode === "smart") return s.dimSmart;
      if (dimMode === "overall") return s.dimOverall;
      return s.dimOff;
    }

    function syncBuilderKpiLabels() {
      var s = T();
      document.querySelectorAll(".mob-kpi-label, .kpi-label, .mini-kpi-lbl, .strip-lbl").forEach(function (el) {
        var txt = (el.textContent || "").trim().toUpperCase();
        if (txt === "Q / CORE" || txt === "Q / CÔNG NGHỆ" || txt === "Q / PROCESO") el.textContent = s.kpiFlow;
        else if (txt === "VOL / AREA" || txt === "THỂ TÍCH / DIỆN TÍCH" || txt === "VOL / ÁREA") el.textContent = s.kpiVol;
      });
      var strip = document.getElementById("mobKpiStrip") || document.querySelector(".mob-kpi-strip");
      if (strip) {
        strip.querySelectorAll("div, span").forEach(function (el) {
          if (el.children.length) return;
          var txt = (el.textContent || "").trim().toUpperCase();
          if (txt === "Q / CORE") el.textContent = s.kpiFlow;
          else if (txt === "VOL / AREA") el.textContent = s.kpiVol;
        });
      }
    }

    if (document.body) document.body.classList.add("wt-3d-active");
    container.innerHTML = "";

    var statusEl = document.createElement("div");
    statusEl.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 13px system-ui;color:#94a3b8;pointer-events:none;";
    statusEl.textContent = T().building;
    container.appendChild(statusEl);

    var tapHud = document.createElement("div");
    tapHud.id = "wt-3d-tap-hud";
    tapHud.innerHTML =
      '<div id="wt-3d-tap-body"></div>' +
      '<div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">' +
        '<button type="button" id="wt-3d-tap-zoom" class="wt-3ds-btn" style="padding:3px 7px;font-size:10.5px;">' + T().zoomBtn + '</button>' +
        '<button type="button" id="wt-3d-tap-close">✕</button>' +
      '</div>';
    container.appendChild(tapHud);
    tapHud.querySelector("#wt-3d-tap-close").addEventListener("click", function () {
      pinnedTankId = null;
      autoFocusTankId = null;
      applyFocusedTank(null, false);
    });
    tapHud.querySelector("#wt-3d-tap-zoom").addEventListener("click", function () {
      var meta = findTankMetaById(pinnedTankId || autoFocusTankId);
      if (meta) flyToTank(meta);
    });

    // Mount Tony Stark / J.A.R.V.I.S Hologram HUD & Offline Air-Gesture PIP (zero overlap with #wt-3d-tap-hud!)
    var holoHud = document.createElement("div");
    holoHud.id = "wt-holo-hud";
    holoHud.innerHTML =
      '<span class="wt-holo-corner tl"></span><span class="wt-holo-corner tr"></span>' +
      '<span class="wt-holo-corner bl"></span><span class="wt-holo-corner br"></span>' +
      '<div class="wt-holo-badge" id="wt-holo-badge"><span class="wt-holo-dot"></span><span id="wt-holo-telemetry">J.A.R.V.I.S · HOLO-PROJECTION</span></div>' +
      '<div id="wt-holo-cam-wrap">' +
        '<canvas id="wt-holo-cam-canvas" width="132" height="92"></canvas>' +
        '<div class="wt-holo-cam-lbl" id="wt-holo-cam-lbl">✋ 1T:XOAY · 2T:ZOOM</div>' +
        '<div class="wt-holo-cam-modes">' +
          '<button type="button" class="wt-holo-cam-mode active" data-hmode="auto">🔄 1T/2T</button>' +
          '<button type="button" class="wt-holo-cam-mode" data-hmode="zoom">🔍 Zoom 1T</button>' +
        '</div>' +
      '</div>' +
      '<div class="wt-holo-reply" id="wt-holo-reply">' +
        '<span class="wt-holo-eq" id="wt-holo-eq"><i></i><i></i><i></i><i></i></span>' +
        '<div id="wt-holo-reply-text" style="flex:1;min-width:0;"></div>' +
        '<span id="wt-holo-tour-ctrls" style="display:none;align-items:center;gap:4px;flex-shrink:0;">' +
          '<button type="button" id="wt-holo-tour-next" style="border:1px solid rgba(56,189,248,0.5);background:rgba(14,165,233,0.22);color:#e0f2fe;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;padding:2px 7px;white-space:nowrap;">⏭</button>' +
          '<button type="button" id="wt-holo-tour-stop" style="border:1px solid rgba(244,63,94,0.55);background:rgba(244,63,94,0.22);color:#fecdd3;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;padding:2px 7px;white-space:nowrap;">⏹</button>' +
        '</span>' +
        '<button type="button" id="wt-holo-reply-close" style="border:none;background:transparent;color:#67e8f9;font-size:13px;font-weight:800;cursor:pointer;padding:0 3px;" aria-label="Close">✕</button>' +
      '</div>';
    container.appendChild(holoHud);

    function syncHoloHudVisibility() {
      var corners = holoHud.querySelectorAll(".wt-holo-corner");
      corners.forEach(function (c) { c.style.display = holoMode ? "" : "none"; });
      var badge = holoHud.querySelector("#wt-holo-badge");
      if (badge) {
        var narrowClash = container.clientWidth < 680 && tapHud.classList.contains("show");
        badge.style.display = (holoMode && !narrowClash) ? "" : "none";
      }
      var rep = holoHud.querySelector("#wt-holo-reply");
      if (rep) rep.classList.toggle("show", Boolean(holoReplyVisible));
      var camWrap = holoHud.querySelector("#wt-holo-cam-wrap");
      if (camWrap) camWrap.classList.toggle("show", Boolean(handActive));
      holoHud.classList.toggle("cam-on", Boolean(handActive));
      holoHud.classList.toggle("active", Boolean(holoMode || holoReplyVisible || handActive));
    }

    function updateHoloTelemetry() {
      var tel = holoHud.querySelector("#wt-holo-telemetry");
      if (!tel) return;
      var api = window.__wtBuilderVoiceApi;
      var snap = api && typeof api.getSnapshot === "function" ? api.getSnapshot() : null;
      var qTxt = snap && snap.state ? (Number(snap.state.flow_m3d || 0).toLocaleString() + " m³/d") : "";
      var bioTxt = snap && snap.state ? snap.state.bio_mode : "";
      var layTxt = snap && snap.state
        ? (snap.state.layout_mode === "detached" ? String(snap.state.detached_pattern || "linear").toUpperCase() : (snap.state.underground ? "UG-MONO" : "MONO"))
        : "";
      var scoreTxt = snap && snap.aud ? (snap.aud.score + "/100") : "";
      var parts = ["J.A.R.V.I.S · HOLO"];
      if (qTxt) parts.push(qTxt);
      if (bioTxt) parts.push(bioTxt);
      if (layTxt) parts.push(layTxt);
      if (scoreTxt) parts.push("AUDIT " + scoreTxt);
      tel.textContent = parts.join(" · ");
    }

    var jarvisAudio = typeof Audio !== "undefined" ? new Audio() : null;
    if (jarvisAudio) {
      jarvisAudio.preload = "auto";
      try { jarvisAudio.playsInline = true; } catch (_) {}
    }
    var jarvisTtsAbort = null;
    var jarvisAudioUrl = null;
    var jarvisSpeechSeq = 0;
    var jarvisFallbackTimer = 0;
    var jarvisTourActive = false;
    var jarvisTourStops = [];
    var jarvisTourIdx = -1;
    var jarvisTourTimer = 0;
    var jarvisTourSeq = 0;

    function syncTourControlsUi() {
      var wrap = holoHud.querySelector("#wt-holo-tour-ctrls");
      var nxt = holoHud.querySelector("#wt-holo-tour-next");
      var stp = holoHud.querySelector("#wt-holo-tour-stop");
      if (!wrap) return;
      wrap.style.display = jarvisTourActive ? "inline-flex" : "none";
      if (nxt) nxt.textContent = isVi() ? "⏭ Tiếp" : "⏭ Next";
      if (stp) stp.textContent = isVi() ? "⏹ Dừng" : "⏹ Stop";
    }

    function stopJarvisSpeech() {
      jarvisSpeechSeq += 1;
      if (jarvisFallbackTimer) { clearTimeout(jarvisFallbackTimer); jarvisFallbackTimer = 0; }
      if (jarvisTtsAbort) {
        try { jarvisTtsAbort.abort(); } catch (_) {}
        jarvisTtsAbort = null;
      }
      if (jarvisAudio) {
        try {
          jarvisAudio.onended = null;
          jarvisAudio.onerror = null;
          jarvisAudio.pause();
          jarvisAudio.currentTime = 0;
        } catch (_) {}
      }
      if (jarvisAudioUrl) {
        try { URL.revokeObjectURL(jarvisAudioUrl); } catch (_) {}
        jarvisAudioUrl = null;
      }
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
      var eq = holoHud.querySelector("#wt-holo-eq");
      if (eq) eq.classList.remove("live");
    }

    function stopJarvisTour(showMsg) {
      var wasActive = jarvisTourActive;
      jarvisTourActive = false;
      jarvisTourSeq += 1;
      jarvisTourStops = [];
      jarvisTourIdx = -1;
      if (jarvisTourTimer) { clearTimeout(jarvisTourTimer); jarvisTourTimer = 0; }
      stopJarvisSpeech();
      syncTourControlsUi();
      if (wasActive && showMsg) {
        var vi = isVi();
        showJarvisReply(
          vi
            ? "<b>⚡ J.A.R.V.I.S:</b> Đã dừng tham quan 3D. Bạn có thể tự xoay mô hình hoặc nói lệnh bất kỳ!"
            : "<b>⚡ J.A.R.V.I.S:</b> 3D walkthrough paused. Orbit freely or give any voice command!",
          false
        );
      }
    }

    function showJarvisReply(msg, speaking) {
      var txt = holoHud.querySelector("#wt-holo-reply-text");
      var eq = holoHud.querySelector("#wt-holo-eq");
      if (txt) txt.innerHTML = msg;
      if (eq) eq.classList.toggle("live", Boolean(speaking));
      holoReplyVisible = true;
      syncTourControlsUi();
      syncHoloHudVisibility();
    }

    function speakJarvis(plainText, onDone) {
      stopJarvisSpeech();
      var seq = jarvisSpeechSeq;
      var eq = holoHud.querySelector("#wt-holo-eq");
      var clean = String(plainText || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 560);
      var doneFired = false;
      var finish = function () {
        if (doneFired || seq !== jarvisSpeechSeq) return;
        doneFired = true;
        if (jarvisFallbackTimer) { clearTimeout(jarvisFallbackTimer); jarvisFallbackTimer = 0; }
        if (eq) eq.classList.remove("live");
        if (typeof onDone === "function") onDone();
      };
      if (!clean) {
        finish();
        return;
      }
      if (!ttsEnabled) {
        if (typeof onDone === "function") {
          jarvisFallbackTimer = setTimeout(finish, Math.max(3600, Math.min(7200, clean.length * 42)));
        }
        return;
      }

      var speakBrowser = function () {
        if (seq !== jarvisSpeechSeq) return;
        if (typeof window.speechSynthesis === "undefined") {
          if (typeof onDone === "function") {
            jarvisFallbackTimer = setTimeout(finish, Math.max(3600, Math.min(7000, clean.length * 42)));
          } else {
            finish();
          }
          return;
        }
        try {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(clean.slice(0, 360));
          var lg = getLang();
          var langMap = { vi: "vi-VN", en: "en-US", es: "es-ES", ja: "ja-JP", zh: "zh-CN", ar: "ar-SA" };
          u.lang = langMap[lg] || "en-US";
          u.rate = lg === "vi" ? 1.05 : 1.02;
          var prefMale = localStorage.getItem("wt_tts_gender") === "male";
          var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          var lvs = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lg) === 0; });
          var rx = prefMale
            ? /\b(nam|minh|an|david|daniel|alex|aaron|ryan|george|jorge|diego|otoya|yunxi|majed|male)\b/i
            : /\b(nu|linh|hoai|my|samantha|ava|victoria|karen|monica|kyoko|ting|xiaoxiao|mariam|female)\b/i;
          var match = lvs.find(function (v) { return rx.test(v.name || ""); }) || lvs[0];
          if (match) u.voice = match;
          var startTs = Date.now();
          var onBrowserEnd = function () {
            if (seq !== jarvisSpeechSeq) return;
            var elapsed = Date.now() - startTs;
            // If speechSynthesis failed/ended instantly (< 900ms, e.g. autoplay block or missing voice),
            // hold a comfortable reading pause so the 3D camera glide & narration stay readable!
            if (typeof onDone === "function" && elapsed < 900) {
              var holdMs = Math.max(4200, Math.min(7500, clean.length * 42));
              if (jarvisFallbackTimer) clearTimeout(jarvisFallbackTimer);
              jarvisFallbackTimer = setTimeout(finish, holdMs);
              return;
            }
            finish();
          };
          u.onstart = function () { if (eq && seq === jarvisSpeechSeq) eq.classList.add("live"); };
          u.onend = onBrowserEnd;
          u.onerror = onBrowserEnd;
          // Safety timer in case mobile Safari drops speechSynthesis onend
          jarvisFallbackTimer = setTimeout(finish, Math.max(5500, Math.min(26000, clean.length * 85)));
          window.speechSynthesis.speak(u);
        } catch (_) {
          finish();
        }
      };

      var api = window.__wtBuilderVoiceApi;
      var onlineOk = typeof navigator === "undefined" || navigator.onLine !== false;
      if (api && api.endpoint && jarvisAudio && onlineOk) {
        var ac = typeof AbortController !== "undefined" ? new AbortController() : null;
        jarvisTtsAbort = ac;
        var abortT = ac ? setTimeout(function () { try { ac.abort(); } catch (_) {} }, 15000) : 0;
        var proKey = "";
        var devId = "";
        var gender = "female";
        try {
          proKey = (localStorage.getItem("wt_pro_key") || "").trim();
          devId = (localStorage.getItem("wt_device_id") || localStorage.getItem("wt_dev_id") || "web-3d").trim();
          if (localStorage.getItem("wt_tts_gender") === "male") gender = "male";
        } catch (_) {}
        if (eq) eq.classList.add("live");
        fetch(api.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: ac ? ac.signal : undefined,
          body: JSON.stringify({
            action: "voice_tts",
            text: clean,
            lang: getLang(),
            gender: gender,
            pro_key: proKey,
            device_id: devId
          })
        })
          .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
          .then(function (data) {
            if (abortT) clearTimeout(abortT);
            if (jarvisTtsAbort === ac) jarvisTtsAbort = null;
            if (seq !== jarvisSpeechSeq) return;
            if (!data || !data.ok || !data.audio_base64) {
              speakBrowser();
              return;
            }
            var bin = atob(data.audio_base64);
            var arr = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
            var blob = new Blob([arr], { type: data.mime_type || "audio/mpeg" });
            if (jarvisAudioUrl) { try { URL.revokeObjectURL(jarvisAudioUrl); } catch (_) {} }
            jarvisAudioUrl = URL.createObjectURL(blob);
            jarvisAudio.src = jarvisAudioUrl;
            jarvisAudio.onended = finish;
            jarvisAudio.onerror = function () { speakBrowser(); };
            var pp = jarvisAudio.play();
            if (pp && typeof pp.catch === "function") {
              pp.catch(function () { speakBrowser(); });
            }
          })
          .catch(function () {
            if (abortT) clearTimeout(abortT);
            if (jarvisTtsAbort === ac) jarvisTtsAbort = null;
            if (seq === jarvisSpeechSeq) speakBrowser();
          });
        return;
      }

      speakBrowser();
    }

    holoHud.querySelector("#wt-holo-tour-next").addEventListener("click", function () {
      if (!jarvisTourActive) return;
      if (jarvisTourTimer) { clearTimeout(jarvisTourTimer); jarvisTourTimer = 0; }
      stopJarvisSpeech();
      advanceJarvisTour(jarvisTourIdx + 1, jarvisTourSeq);
    });

    holoHud.querySelector("#wt-holo-tour-stop").addEventListener("click", function () {
      stopJarvisTour(true);
    });

    holoHud.querySelector("#wt-holo-reply-close").addEventListener("click", function () {
      if (jarvisTourActive) stopJarvisTour(false);
      else stopJarvisSpeech();
      holoReplyVisible = false;
      syncHoloHudVisibility();
    });

    holoHud.querySelectorAll("[data-hmode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handMode = btn.getAttribute("data-hmode") === "zoom" ? "zoom" : "auto";
        handLastPt = null;
        handLastSpan = null;
        handSmoothSpan = null;
        holoHud.querySelectorAll("[data-hmode]").forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-hmode") === handMode);
        });
        var lbl = holoHud.querySelector("#wt-holo-cam-lbl");
        if (lbl) lbl.textContent = handMode === "zoom" ? "🔍 1T ↑ZOOM+ ↓ZOOM−" : "✋ 1T:XOAY · 2T:ZOOM";
      });
    });

    // Mount Docked 5-language Engineering Symbol Legend right below .canvas-area (ZERO overlap with 3D model!)
    var canvasArea = container.closest(".canvas-area");
    var legendEl = document.getElementById("wt-3d-legend");
    if (!legendEl && canvasArea && canvasArea.parentNode) {
      legendEl = document.createElement("div");
      legendEl.id = "wt-3d-legend";
      legendEl.classList.add("collapsed");
      canvasArea.parentNode.insertBefore(legendEl, canvasArea.nextSibling);
    }

    function renderLegend() {
      if (!legendEl) return;
      var s = T();
      var collapsed = legendEl.classList.contains("collapsed");
      legendEl.innerHTML =
        '<div class="wt-3d-leg-strip" id="wt3dLegToggle">' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#38bdf8;margin-top:0;"></span><b>' + s.legOverallK + '</b></span>' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#10b981;margin-top:0;"></span><b>' + s.legSiteK + '</b></span>' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#f59e0b;margin-top:0;"></span><b>' + s.legCivilK + '</b></span>' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#22d3ee;margin-top:0;"></span><b>' + s.legProcK + '</b></span>' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#a855f7;margin-top:0;"></span><b>HRT</b></span>' +
          '<span class="wt-3d-leg-chip"><span class="wt-3d-leg-dot" style="background:#94a3b8;margin-top:0;"></span><b>t</b></span>' +
          '<span class="wt-3d-leg-more">' + s.legTitle + (collapsed ? " ▾" : " ▴") + '</span>' +
        '</div>' +
        '<div class="wt-3d-leg-body">' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#38bdf8;"></span><div><span class="wt-3d-leg-k">' + s.legOverallK + ':</span> <span class="wt-3d-leg-v">' + s.legOverallV + '</span></div></div>' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#10b981;"></span><div><span class="wt-3d-leg-k">' + s.legSiteK + ':</span> <span class="wt-3d-leg-v">' + s.legSiteV + '</span></div></div>' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#f59e0b;"></span><div><span class="wt-3d-leg-k">' + s.legCivilK + ':</span> <span class="wt-3d-leg-v">' + s.legCivilV + '</span></div></div>' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#22d3ee;"></span><div><span class="wt-3d-leg-k">' + s.legProcK + ':</span> <span class="wt-3d-leg-v">' + s.legProcV + '</span></div></div>' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#a855f7;"></span><div><span class="wt-3d-leg-k">' + s.legHrtK + ':</span> <span class="wt-3d-leg-v">' + s.legHrtV + '</span></div></div>' +
          '<div class="wt-3d-leg-item"><span class="wt-3d-leg-dot" style="background:#94a3b8;"></span><div><span class="wt-3d-leg-k">' + s.legWallK + ':</span> <span class="wt-3d-leg-v">' + s.legWallV + '</span></div></div>' +
        '</div>';
      var tog = legendEl.querySelector("#wt3dLegToggle");
      if (tog) {
        tog.addEventListener("click", function () {
          legendEl.classList.toggle("collapsed");
          renderLegend();
        });
      }
    }
    renderLegend();

    // Mount Native 3D Studio Controls Bar directly below #wt-3d-legend (or .canvas-area)
    var studioBar = document.getElementById("wt-3d-studio-bar");
    var anchorEl = legendEl || canvasArea;
    if (!studioBar && anchorEl && anchorEl.parentNode) {
      studioBar = document.createElement("div");
      studioBar.id = "wt-3d-studio-bar";
      anchorEl.parentNode.insertBefore(studioBar, anchorEl.nextSibling);
    }

    var activeDrawer = ""; // "" | "cut" | "site" | "export"
    var activeCamPreset = "iso";

    function getSiteState() {
      var dims = getEffectiveDims(currentBp);
      var pL = Number(dims.L.toFixed(1));
      var pB = Number(dims.B.toFixed(1));
      var pD = Number(dims.D.toFixed(1));
      var fitsNormal = pL <= landL && pB <= landB;
      var fitsRot = pL <= landB && pB <= landL;
      var fits = !landEnabled || fitsNormal || fitsRot;
      var plantArea = pL * pB;
      var siteArea = Math.max(1, landL * landB);
      var sparePct = Math.round(((siteArea - plantArea) / siteArea) * 100);
      var overL = Math.max(0, Number((pL - Math.max(landL, landB)).toFixed(1)));
      var overB = Math.max(0, Number((pB - Math.min(landL, landB)).toFixed(1)));
      var overMax = Number(Math.max(overL, overB).toFixed(1));
      return {
        landEnabled: Boolean(landEnabled),
        landL: landL,
        landB: landB,
        plantL: pL,
        plantB: pB,
        plantH: pD,
        baseH: Number(dims.baseD.toFixed(1)),
        customDepthH: customDepthH,
        fits: fits,
        overL: overL,
        overB: overB,
        overMax: overMax,
        sparePct: sparePct,
        layerVis: Object.assign({}, layerVis),
        activeCam: activeCamPreset
      };
    }

    function emitStudioChange() {
      try {
        window.dispatchEvent(new CustomEvent("watertech:3ds-change", { detail: getSiteState() }));
      } catch (_) {}
    }

    function syncDrawerVisibility() {
      if (!studioBar) return;
      studioBar.querySelectorAll("[data-drawer]").forEach(function (btn) {
        var nm = btn.getAttribute("data-drawer");
        var isOpen = activeDrawer === nm;
        btn.classList.toggle("open", isOpen);
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      studioBar.querySelectorAll("[data-drawer-panel]").forEach(function (pan) {
        var nm = pan.getAttribute("data-drawer-panel");
        pan.classList.toggle("open", activeDrawer === nm);
      });
      if (typeof syncSize === "function") requestAnimationFrame(syncSize);
    }

    function openDrawer(name) {
      activeDrawer = activeDrawer === name ? "" : (name || "");
      syncDrawerVisibility();
    }

    function renderStudioBar() {
      if (!studioBar) return;
      var s = T();
      var dims = getEffectiveDims(currentBp);
      var legOpen = Boolean(legendEl && legendEl.classList.contains("open"));
      studioBar.classList.add("active");
      studioBar.innerHTML =
        '<div class="wt-3ds-primary">' +
          '<button type="button" class="wt-3ds-btn ' + (activeCamPreset === "iso" ? "active" : "") + '" data-cam="iso">' + s.camIso + '</button>' +
          '<button type="button" class="wt-3ds-btn ' + (activeCamPreset === "top" ? "active" : "") + '" data-cam="top">' + s.camTop + '</button>' +
          '<button type="button" class="wt-3ds-btn ' + (activeCamPreset === "side" ? "active" : "") + '" data-cam="side">' + s.camSide + '</button>' +
          '<button type="button" class="wt-3ds-btn ' + (activeCamPreset === "walk" ? "active" : "") + '" data-cam="walk">' + s.camWalk + '</button>' +
          '<button type="button" class="wt-3ds-btn ' + (panMode ? "active" : "") + '" id="wt3dsPanBtn" title="' + (s.panHelp || "AutoCAD Hand PAN") + '">' + (s.panBtn || "✋ Pan") + '</button>' +
          '<button type="button" class="wt-3ds-btn tod-btn ' + (timeOfDay === "night" ? "night-on" : (timeOfDay === "sunset" ? "sunset-on" : "")) + '" id="wt3dsDayNightBtn" title="' + (s.todTip || "Day / Sunset / Night") + '">' + (timeOfDay === "night" ? (s.nightBtn || "🌙 Night") : (timeOfDay === "sunset" ? (s.sunsetBtn || "🌅 Sunset") : (s.dayBtn || "☀️ Day"))) + '</button>' +
          '<button type="button" class="wt-3ds-btn rain-btn ' + (rainMode ? "rain-on" : "") + '" id="wt3dsRainBtn" title="' + (s.rainTip || "Rain") + '">' + (s.rainBtn || "🌧️ Rain") + '</button>' +
          '<span class="wt-3ds-sep" aria-hidden="true"></span>' +
          '<button type="button" class="wt-3ds-btn holo-btn ' + (holoMode ? "active" : "") + '" id="wt3dsHoloBtn">' + (s.holoBtn || "⚡ Hologram") + '</button>' +
          '<button type="button" class="wt-3ds-btn drawer-tog ' + (activeDrawer === "holo" ? "open" : "") + '" data-drawer="holo" id="wt3dsVoiceDrBtn" aria-expanded="' + (activeDrawer === "holo" ? "true" : "false") + '">' + (s.voiceBtn || "🎙️ Nói AI") + '</button>' +
          '<button type="button" class="wt-3ds-btn drawer-tog ' + (activeDrawer === "cut" ? "open" : "") + '" data-drawer="cut" aria-expanded="' + (activeDrawer === "cut" ? "true" : "false") + '">' + (s.drCut || s.slice) + '</button>' +
          '<button type="button" class="wt-3ds-btn drawer-tog ' + (activeDrawer === "site" ? "open" : "") + '" data-drawer="site" id="wt3dsSiteDrBtn" aria-expanded="' + (activeDrawer === "site" ? "true" : "false") + '">' + (s.drSite || s.landBtn) + '</button>' +
          '<button type="button" class="wt-3ds-btn drawer-tog ' + (activeDrawer === "export" ? "open" : "") + '" data-drawer="export" aria-expanded="' + (activeDrawer === "export" ? "true" : "false") + '">' + (s.drExport || s.btnDossier) + '</button>' +
          '<button type="button" class="wt-3ds-btn ' + (legOpen ? "active" : "") + '" id="wt3dsLegBtn" title="' + s.legTitle + '">' + (s.drLeg || "📖") + '</button>' +
          '<button type="button" class="wt-3ds-mini-status ok" id="wt3dsMiniStatus" title="' + (s.drSite || s.landBtn) + '">' + dims.L.toFixed(1) + '×' + dims.B.toFixed(1) + 'm</button>' +
        '</div>' +
        '<div class="wt-3ds-drawer ' + (activeDrawer === "holo" ? "open" : "") + '" data-drawer-panel="holo">' +
          '<div class="wt-3ds-drawer-row">' +
            '<button type="button" class="wt-3ds-btn ' + (voiceActive ? "mic-live" : "holo-btn") + '" id="wt3dsMicBtn">' + (s.voiceBtn || "🎙️ Nói AI") + '</button>' +
            '<input type="text" class="wt-jarvis-inp" id="wt3dsJarvisInp" placeholder="' + (s.jarvisPh || "") + '" />' +
            '<button type="button" class="wt-3ds-btn holo-btn active" id="wt3dsJarvisSend">' + (s.jarvisRun || "⚡ Thực thi") + '</button>' +
            '<button type="button" class="wt-3ds-btn ' + (ttsEnabled ? "active" : "") + '" id="wt3dsTtsBtn">' + (ttsEnabled ? (s.ttsOn || "🔊 Đọc") : (s.ttsOff || "🔇 Tắt tiếng")) + '</button>' +
            '<button type="button" class="wt-3ds-btn ' + (handActive ? "active" : "") + '" id="wt3dsHandBtn">' + (s.handBtn || "🖐️ Cử chỉ tay") + '</button>' +
          '</div>' +
          '<div class="wt-3ds-drawer-row">' +
            (isVi()
              ? '<button type="button" class="wt-jarvis-chip" data-jcmd="Dắt tôi đi 1 vòng tham quan khu xử lý nước thải này">🚶 Tham quan 3D toàn trạm</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Nâng công suất lên 3000 m³/ngày, đổi sang khu đất vuông, soi bể lắng">⚡ 3000 m³/d · Đất vuông · Soi bể lắng</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Thêm bể UASB, cắt lớp 55%">✂️ Thêm UASB + Cắt lớp 55%</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Đổi công nghệ MBR, khu đất 60 x 50, tự chọn bố cục">📐 MBR + Đất 60×50m</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Thẩm tra lỗi và bẫy kỹ thuật của trạm này">🛡️ Thẩm tra lỗi trạm này</button>'
              : '<button type="button" class="wt-jarvis-chip" data-jcmd="Give me a guided 3D walkthrough tour of this wastewater plant">🚶 Guided 3D Plant Tour</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Set flow 3000 m3/d, switch square layout, focus clarifier">⚡ 3000 m³/d · Square · Focus Clarifier</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Add UASB, slice 55%">✂️ Add UASB + Slice 55%</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Switch MBR, site 60 x 50, auto match">📐 MBR + 60×50m Auto-Match</button>' +
                '<button type="button" class="wt-jarvis-chip" data-jcmd="Audit plant traps and score">🛡️ Audit Plant Traps</button>') +
          '</div>' +
        '</div>' +
        '<div class="wt-3ds-drawer ' + (activeDrawer === "cut" ? "open" : "") + '" data-drawer-panel="cut">' +
          '<div class="wt-3ds-drawer-row">' +
            '<div class="wt-3ds-slider-wrap" data-no-glove="1">' +
              '<span>' + s.slice + '</span>' +
              '<button type="button" class="wt-3ds-btn ' + (sliceAxis === "x" ? "active" : "") + '" data-axis="x" style="padding:3px 8px;">' + s.axisX + '</button>' +
              '<button type="button" class="wt-3ds-btn ' + (sliceAxis === "y" ? "active" : "") + '" data-axis="y" style="padding:3px 8px;">' + s.axisY + '</button>' +
              '<button type="button" class="wt-3ds-step" id="wt3dsSliceDec" aria-label="Decrease slice">−</button>' +
              '<input type="range" id="wt3dsSlice" data-no-glove="1" min="15" max="100" value="' + slicePct + '" />' +
              '<button type="button" class="wt-3ds-step" id="wt3dsSliceInc" aria-label="Increase slice">+</button>' +
              '<span id="wt3dsSliceVal" style="min-width:34px;text-align:right;font-family:monospace;">' + slicePct + '%</span>' +
            '</div>' +
            '<div class="wt-3ds-depth-wrap" title="' + s.depthTip + '">' +
              '<span>' + s.depthLbl + '</span>' +
              '<button type="button" class="wt-3ds-step" id="wt3dsHDec" aria-label="Decrease tank depth">−</button>' +
              '<span class="wt-3ds-depth-val" id="wt3dsHVal" title="' + s.depthReset + '">' + dims.D.toFixed(1) + 'm</span>' +
              '<button type="button" class="wt-3ds-step" id="wt3dsHInc" aria-label="Increase tank depth">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="wt-3ds-drawer-row">' +
            '<button type="button" class="wt-3ds-btn ' + (dimMode !== "off" ? "active" : "") + '" id="wt3dsDimMode">' + dimModeLabel() + '</button>' +
            '<button type="button" class="wt-3ds-btn ' + (autoSpin ? "active" : "") + '" id="wt3dsSpin">' + s.spin + '</button>' +
            '<button type="button" class="wt-3ds-btn" id="wt3dsSavePng">' + s.savePng + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="wt-3ds-drawer ' + (activeDrawer === "site" ? "open" : "") + '" data-drawer-panel="site">' +
          '<div class="wt-3ds-land-wrap">' +
            '<button type="button" class="wt-3ds-btn ' + (landEnabled ? "active" : "") + '" id="wt3dsLandTog">' + s.landBtn + '</button>' +
            '<input type="number" class="wt-3ds-site-inp" id="wt3dsLandL" min="5" max="300" step="1" value="' + landL + '" aria-label="Site Length m" />' +
            '<span>×</span>' +
            '<input type="number" class="wt-3ds-site-inp" id="wt3dsLandB" min="4" max="300" step="1" value="' + landB + '" aria-label="Site Width m" />' +
            '<span class="wt-3ds-fit-badge ok" id="wt3dsFitBadge"></span>' +
            '<button type="button" class="wt-3ds-autofit-btn" id="wt3dsAutoFit">' + s.autoFit + '</button>' +
          '</div>' +
          '<div class="wt-3ds-drawer-row">' +
            '<span class="wt-3ds-layer-lbl">' + s.layerLbl + '</span>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.site ? "on" : "") + '" data-layer="site" style="--layer-col:#10b981;">' + s.laySite + '</button>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.civil ? "on" : "") + '" data-layer="civil" style="--layer-col:#38bdf8;">' + s.layCivil + '</button>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.process ? "on" : "") + '" data-layer="process" style="--layer-col:#22d3ee;">' + s.layProc + '</button>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.me ? "on" : "") + '" data-layer="me" style="--layer-col:#f97316;">' + s.layMe + '</button>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.elec ? "on" : "") + '" data-layer="elec" style="--layer-col:#eab308;">' + s.layElec + '</button>' +
            '<button type="button" class="wt-3ds-layer-btn ' + (layerVis.live ? "on" : "") + '" data-layer="live" style="--layer-col:#a855f7;">' + (s.layLive || "🚛 Activity") + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="wt-3ds-drawer ' + (activeDrawer === "export" ? "open" : "") + '" data-drawer-panel="export">' +
          '<div class="wt-3ds-drawer-row">' +
            '<button type="button" class="wt-3ds-export-btn" id="wt3dsExportDossier">' + s.btnDossier + '</button>' +
            '<button type="button" class="wt-3ds-export-btn dxf" id="wt3dsExportDxf">' + s.btnDxf + '</button>' +
            '<button type="button" class="wt-3ds-export-btn est" id="wt3dsExportMasterEst">' + s.btnMasterEst + '</button>' +
          '</div>' +
        '</div>';

      studioBar.querySelectorAll("[data-cam]").forEach(function (b) {
        b.addEventListener("click", function () {
          var mode = b.getAttribute("data-cam");
          activeCamPreset = mode;
          studioBar.querySelectorAll("[data-cam]").forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-cam") === mode);
          });
          flyToView(mode);
        });
      });

      studioBar.querySelectorAll("[data-drawer]").forEach(function (b) {
        b.addEventListener("click", function () {
          openDrawer(b.getAttribute("data-drawer"));
        });
      });

      var panBtn = studioBar.querySelector("#wt3dsPanBtn");
      if (panBtn) {
        panBtn.addEventListener("click", function () {
          setPanMode(!panMode, true);
        });
      }

      var todBtn = studioBar.querySelector("#wt3dsDayNightBtn");
      if (todBtn) {
        todBtn.addEventListener("click", function () {
          var nextTod = timeOfDay === "day" ? "sunset" : (timeOfDay === "sunset" ? "night" : "day");
          setTimeOfDay(nextTod, true);
        });
      }

      var rainBtn = studioBar.querySelector("#wt3dsRainBtn");
      if (rainBtn) {
        rainBtn.addEventListener("click", function () {
          setRainMode(!rainMode, true);
        });
      }

      var holoBtn = studioBar.querySelector("#wt3dsHoloBtn");
      if (holoBtn) {
        holoBtn.addEventListener("click", function () {
          setHoloMode(!holoMode, true);
        });
      }

      var micBtn = studioBar.querySelector("#wt3dsMicBtn");
      if (micBtn) {
        micBtn.addEventListener("click", function () { toggleMic(); });
      }

      var jInp = studioBar.querySelector("#wt3dsJarvisInp");
      var jSend = studioBar.querySelector("#wt3dsJarvisSend");
      function submitJarvisInput() {
        if (!jInp) return;
        var val = (jInp.value || "").trim();
        if (!val) return;
        jInp.value = "";
        executeJarvisCommand(val);
      }
      if (jSend) jSend.addEventListener("click", submitJarvisInput);
      if (jInp) {
        jInp.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); submitJarvisInput(); }
        });
      }
      studioBar.querySelectorAll("[data-jcmd]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          var cmd = chip.getAttribute("data-jcmd");
          if (cmd) executeJarvisCommand(cmd);
        });
      });

      var ttsBtn = studioBar.querySelector("#wt3dsTtsBtn");
      if (ttsBtn) {
        ttsBtn.addEventListener("click", function () {
          ttsEnabled = !ttsEnabled;
          if (!ttsEnabled) {
            stopJarvisSpeech();
          }
          var ss = T();
          ttsBtn.classList.toggle("active", ttsEnabled);
          ttsBtn.textContent = ttsEnabled ? (ss.ttsOn || "🔊 Đọc") : (ss.ttsOff || "🔇 Tắt tiếng");
        });
      }

      var handBtn = studioBar.querySelector("#wt3dsHandBtn");
      if (handBtn) {
        handBtn.addEventListener("click", function () { toggleHandControl(); });
      }

      var miniStatus = studioBar.querySelector("#wt3dsMiniStatus");
      if (miniStatus) {
        miniStatus.addEventListener("click", function () {
          openDrawer("site");
        });
      }

      var legBtn = studioBar.querySelector("#wt3dsLegBtn");
      if (legBtn && legendEl) {
        legBtn.addEventListener("click", function () {
          var willOpen = !legendEl.classList.contains("open");
          legendEl.classList.toggle("open", willOpen);
          if (willOpen) legendEl.classList.remove("collapsed");
          legBtn.classList.toggle("active", willOpen);
          renderLegend();
        });
      }

      studioBar.querySelectorAll("[data-layer]").forEach(function (b) {
        b.addEventListener("click", function () {
          var key = b.getAttribute("data-layer");
          layerVis[key] = !layerVis[key];
          if (key === "site" && layerVis.site && !landEnabled) {
            landEnabled = true;
            var lt = document.getElementById("wt3dsLandTog");
            if (lt) lt.classList.add("active");
            rebuildLandBoundary();
          }
          applyLayerVisibility();
          emitStudioChange();
        });
      });

      var dBtn = studioBar.querySelector("#wt3dsExportDossier");
      if (dBtn) {
        dBtn.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportDrawingSetPdf === "function") {
            window.WaterTechDossier.exportDrawingSetPdf();
          } else {
            showToast(isVi() ? "⏳ Đang khởi tạo bộ xuất bản vẽ..." : "⏳ Initializing drawing exporter...");
          }
        });
      }

      var xBtn = studioBar.querySelector("#wt3dsExportDxf");
      if (xBtn) {
        xBtn.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportDxfCad === "function") {
            window.WaterTechDossier.exportDxfCad();
          } else {
            showToast(isVi() ? "⏳ Đang khởi tạo bộ xuất CAD .DXF..." : "⏳ Initializing AutoCAD .DXF exporter...");
          }
        });
      }

      var eBtn = studioBar.querySelector("#wt3dsExportMasterEst");
      if (eBtn) {
        eBtn.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportMasterEstimate === "function") {
            window.WaterTechDossier.exportMasterEstimate();
          } else {
            showToast(isVi() ? "⏳ Đang khởi tạo bộ xuất dự toán..." : "⏳ Initializing BOQ estimator...");
          }
        });
      }
      if (window.WaterTechDossier && typeof window.WaterTechDossier.syncVipExportBadges === "function") {
        window.WaterTechDossier.syncVipExportBadges();
      }

      var dimBtn = studioBar.querySelector("#wt3dsDimMode");
      if (dimBtn) {
        dimBtn.addEventListener("click", function () {
          dimMode = dimMode === "smart" ? "overall" : dimMode === "overall" ? "off" : "smart";
          dimBtn.textContent = dimModeLabel();
          dimBtn.classList.toggle("active", dimMode !== "off");
          rebuildOverallDims();
          if (dimMode !== "smart") {
            applyFocusedTank(null, false);
          } else {
            var meta = findTankMetaById(pinnedTankId || autoFocusTankId);
            if (meta) applyFocusedTank(meta, Boolean(pinnedTankId));
          }
        });
      }

      var spinBtn = studioBar.querySelector("#wt3dsSpin");
      if (spinBtn) {
        spinBtn.addEventListener("click", function () {
          autoSpin = !autoSpin;
          spinBtn.classList.toggle("active", autoSpin);
        });
      }

      var saveBtn = studioBar.querySelector("#wt3dsSavePng");
      if (saveBtn) {
        saveBtn.addEventListener("click", saveNativeSnapshot);
      }

      studioBar.querySelectorAll("[data-axis]").forEach(function (b) {
        b.addEventListener("click", function () {
          sliceAxis = b.getAttribute("data-axis");
          studioBar.querySelectorAll("[data-axis]").forEach(function (x) {
            x.classList.toggle("active", x === b);
          });
          updateClipping();
        });
      });

      var sl = studioBar.querySelector("#wt3dsSlice");
      var slVal = studioBar.querySelector("#wt3dsSliceVal");
      var slDec = studioBar.querySelector("#wt3dsSliceDec");
      var slInc = studioBar.querySelector("#wt3dsSliceInc");
      function setSlicePct(val) {
        slicePct = Math.max(15, Math.min(100, Math.round(val)));
        if (sl) sl.value = String(slicePct);
        if (slVal) slVal.textContent = slicePct + "%";
        updateClipping();
      }
      if (sl) {
        sl.addEventListener("input", function () { setSlicePct(Number(sl.value)); });
      }
      if (slDec) {
        slDec.addEventListener("click", function () { setSlicePct(slicePct - 10); });
      }
      if (slInc) {
        slInc.addEventListener("click", function () { setSlicePct(slicePct + 10); });
      }

      var hDec = studioBar.querySelector("#wt3dsHDec");
      var hInc = studioBar.querySelector("#wt3dsHInc");
      var hVal = studioBar.querySelector("#wt3dsHVal");
      if (hDec) {
        hDec.addEventListener("click", function () {
          setDepthH(getEffectiveDims(currentBp).D - 0.5, false);
        });
      }
      if (hInc) {
        hInc.addEventListener("click", function () {
          setDepthH(getEffectiveDims(currentBp).D + 0.5, false);
        });
      }
      if (hVal) {
        hVal.addEventListener("click", function () {
          customDepthH = null;
          depthWarnShown = false;
          syncDepthLabel();
          rebuildPlant(false);
        });
      }

      var landTog = studioBar.querySelector("#wt3dsLandTog");
      var inpL = studioBar.querySelector("#wt3dsLandL");
      var inpB = studioBar.querySelector("#wt3dsLandB");
      var autoFitBtn = studioBar.querySelector("#wt3dsAutoFit");
      if (landTog) {
        landTog.addEventListener("click", function () {
          landEnabled = !landEnabled;
          landTog.classList.toggle("active", landEnabled);
          rebuildLandBoundary();
        });
      }
      function onLandChange() {
        landL = Math.max(5, Number(inpL && inpL.value) || 28);
        landB = Math.max(4, Number(inpB && inpB.value) || 16);
        if (!landEnabled) {
          landEnabled = true;
          if (landTog) landTog.classList.add("active");
        }
        rebuildLandBoundary();
      }
      if (inpL) inpL.addEventListener("change", onLandChange);
      if (inpB) inpB.addEventListener("change", onLandChange);
      if (autoFitBtn) autoFitBtn.addEventListener("click", autoFitToSite);
      updateFitBadge();
      syncBuilderKpiLabels();
    }

    function updateClipping() {
      if (!clipPlaneX || !clipPlaneY || !built) return;
      var L = built.L;
      var D = built.D;
      if (slicePct >= 99) {
        clipPlaneX.constant = 999;
        clipPlaneY.constant = 999;
        if (renderer && !holoMode) renderer.shadowMap.needsUpdate = true;
        return;
      }
      if (sliceAxis === "x") {
        // Slice along X from +L/2 down to -L/2
        var cutX = -L * 0.52 + (slicePct / 100) * (L * 1.04);
        clipPlaneX.constant = cutX;
        clipPlaneY.constant = 999;
      } else {
        // Slice along Y from top (+3.5) down to bottom (-D)
        var cutY = -D - 0.1 + (slicePct / 100) * (D + 3.6);
        clipPlaneX.constant = 999;
        clipPlaneY.constant = cutY;
      }
      if (renderer && !holoMode) renderer.shadowMap.needsUpdate = true;
    }

    function updateFitBadge() {
      var badge = document.getElementById("wt3dsFitBadge");
      var autoBtn = document.getElementById("wt3dsAutoFit");
      var miniStatus = document.getElementById("wt3dsMiniStatus");
      var siteDrBtn = document.getElementById("wt3dsSiteDrBtn");
      var inpL = document.getElementById("wt3dsLandL");
      var inpB = document.getElementById("wt3dsLandB");
      var landTog = document.getElementById("wt3dsLandTog");
      if (inpL && document.activeElement !== inpL) inpL.value = String(landL);
      if (inpB && document.activeElement !== inpB) inpB.value = String(landB);
      if (landTog) landTog.classList.toggle("active", landEnabled);
      if (!currentBp || !currentBp.dimensions) return;
      var st = getSiteState();
      var s = T();
      if (!landEnabled) {
        if (badge) {
          badge.className = "wt-3ds-fit-badge ok";
          badge.textContent = s.plantL.split(" ")[0] + " " + st.plantL.toFixed(1) + "×" + st.plantB.toFixed(1) + "×" + st.plantH.toFixed(1) + "m";
        }
        if (autoBtn) autoBtn.classList.remove("show");
        if (miniStatus) {
          miniStatus.className = "wt-3ds-mini-status";
          miniStatus.textContent = st.plantL.toFixed(1) + "×" + st.plantB.toFixed(1) + "·H" + st.plantH.toFixed(1) + "m";
        }
        if (siteDrBtn) siteDrBtn.classList.remove("has-warn");
        emitStudioChange();
        return;
      }
      if (st.fits) {
        if (badge) {
          badge.className = "wt-3ds-fit-badge ok";
          badge.textContent = s.fits + " (" + st.plantL.toFixed(1) + "×" + st.plantB.toFixed(1) + "m · H " + st.plantH.toFixed(1) + "m · " + s.spare + " " + Math.max(0, st.sparePct) + "%)";
        }
        if (autoBtn) autoBtn.classList.remove("show");
        if (miniStatus) {
          miniStatus.className = "wt-3ds-mini-status ok";
          miniStatus.textContent = "✓ " + st.plantL.toFixed(1) + "×" + st.plantB.toFixed(1) + "m";
        }
        if (siteDrBtn) siteDrBtn.classList.remove("has-warn");
      } else {
        if (badge) {
          badge.className = "wt-3ds-fit-badge warn";
          badge.textContent = s.over + " +" + st.overMax.toFixed(1) + "m (" + st.plantL.toFixed(1) + "×" + st.plantB.toFixed(1) + "m)";
        }
        if (autoBtn) autoBtn.classList.add("show");
        if (miniStatus) {
          miniStatus.className = "wt-3ds-mini-status warn";
          miniStatus.textContent = "🔴 +" + st.overMax.toFixed(1) + "m";
        }
        if (siteDrBtn) siteDrBtn.classList.add("has-warn");
      }
      emitStudioChange();
    }

    function findTankMetaById(tid) {
      if (!tid || !built || !built.tankMetas) return null;
      for (var i = 0; i < built.tankMetas.length; i++) {
        if (built.tankMetas[i].id === tid) return built.tankMetas[i];
      }
      return null;
    }

    function flyToTank(meta) {
      if (!meta || !THREE || !camera || !controls) return;
      autoSpin = false;
      var spBtn = document.getElementById("wt3dsSpin");
      if (spBtn) spBtn.classList.remove("active");
      var tSpan = Math.max(4.5, Math.hypot(meta.tw, meta.th));
      camGoal = {
        pos: new THREE.Vector3(meta.cx + tSpan * 1.15, Math.max(3.4, tSpan * 0.85), meta.cz + tSpan * 1.25),
        tgt: new THREE.Vector3(meta.cx, -meta.D * 0.35, meta.cz)
      };
    }

    /* ── Tier 1: High-Level Overall Plant Dimensions (Civil Outer Monolith vs Site Boundary) ── */
    function rebuildOverallDims() {
      if (!THREE || !overallDimGroup) return;
      disposeGroup(overallDimGroup);
      if (dimMode === "off" || !built) return;

      var s = T();
      var L = built.L;
      var B = built.B;
      var D = built.D;
      var baseY = (typeof built.groundY === "number") ? (built.groundY + 0.04) : -D; // Anchored cleanly at finished grade (±0.00m GL)!
      var effLight = isLight && !holoMode && timeOfDay !== "night";
      var lineCol = effLight ? 0x0284c7 : 0x38bdf8;

      // 1. Overall Concrete Block Length L (front edge +Z)
      addCadDimLine(
        THREE, overallDimGroup,
        new THREE.Vector3(-L * 0.5, baseY, B * 0.5),
        new THREE.Vector3(L * 0.5, baseY, B * 0.5),
        new THREE.Vector3(0, 0, 1), 1.45,
        s.plantL + " = " + L.toFixed(1) + "m", "overall", lineCol, effLight
      );

      // 2. Overall Concrete Block Width B (right edge +X)
      addCadDimLine(
        THREE, overallDimGroup,
        new THREE.Vector3(L * 0.5, baseY, -B * 0.5),
        new THREE.Vector3(L * 0.5, baseY, B * 0.5),
        new THREE.Vector3(1, 0, 0), 1.45,
        s.plantB + " = " + B.toFixed(1) + "m", "overall", lineCol, effLight
      );

      // 3. Overall Outer Depth H vertically at front-left corner
      addCadDimLine(
        THREE, overallDimGroup,
        new THREE.Vector3(-L * 0.5, -D, B * 0.5),
        new THREE.Vector3(-L * 0.5, 0, B * 0.5),
        new THREE.Vector3(-1, 0, 0), 1.25,
        s.plantH + " = " + D.toFixed(1) + "m", "overall", lineCol, effLight
      );

      // 4. Optional Site Lot dims nested on outer 2nd CAD string (front +Z & right +X — ZERO overlap!)
      if (landEnabled) {
        var fits = (L <= landL && B <= landB) || (L <= landB && B <= landL);
        var sCol = fits ? 0x10b981 : 0xef4444;
        var sStyle = fits ? "site_ok" : "site_warn";
        var outerZ = Math.max(B, landB) * 0.5;
        var outerX = Math.max(L, landL) * 0.5;
        addCadDimLine(
          THREE, overallDimGroup,
          new THREE.Vector3(-landL * 0.5, baseY, outerZ),
          new THREE.Vector3(landL * 0.5, baseY, outerZ),
          new THREE.Vector3(0, 0, 1), 2.75,
          s.siteLbl + " " + landL.toFixed(0) + "m", sStyle, sCol, effLight
        );
        addCadDimLine(
          THREE, overallDimGroup,
          new THREE.Vector3(outerX, baseY, -landB * 0.5),
          new THREE.Vector3(outerX, baseY, landB * 0.5),
          new THREE.Vector3(1, 0, 0), 2.75,
          s.siteLbl + " " + landB.toFixed(0) + "m", sStyle, sCol, effLight
        );
      }
    }

    /* ── Tier 2: Lazy-Loaded Civil (Outer) + Process (Effective Inner & HRT) Dims for Focused Tank ── */
    function applyFocusedTank(meta, isPinned) {
      if (!THREE || !focusDimGroup) return;

      // Update tank label opacity de-clutter (dim non-focused tanks softly)
      if (built && built.tankSprites) {
        var focusId = meta ? meta.id : null;
        for (var i = 0; i < built.tankSprites.length; i++) {
          var item = built.tankSprites[i];
          if (item.sprite && item.sprite.material) {
            item.sprite.material.opacity = (!focusId || item.id === focusId) ? 1.0 : 0.42;
          }
        }
      }

      if (!meta || dimMode !== "smart") {
        if (activeFocusKey !== "") {
          disposeGroup(focusDimGroup);
          activeFocusKey = "";
        }
        if (selectBox) selectBox.visible = false;
        tapHud.classList.remove("show");
        syncHoloHudVisibility();
        return;
      }

      // Highlight focused tank's EXACT OUTER RC wall face (phủ bì) with golden wireframe
      if (selectBox) {
        selectBox.geometry.dispose();
        selectBox.geometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(meta.tw + 0.04, meta.D + 0.04, meta.th + 0.04));
        selectBox.position.set(meta.cx, -meta.D * 0.5, meta.cz);
        selectBox.visible = true;
      }

      // Compute explicit Civil (Outer) vs Process (Net Inner Effective) engineering dimensions!
      var s = T();
      var tk = meta.tk;
      var wallNum = meta.tWall || (meta.D >= 5.5 ? 0.30 : 0.25);
      var innerL = meta.innerW || Math.max(0.5, meta.tw - 2 * wallNum);
      var innerB = meta.innerH || Math.max(0.5, meta.th - 2 * wallNum);
      var effVol = Math.max(1, Math.round(innerL * innerB * meta.waterH));
      var tankTitle = localizeTankName(tk);
      var zoomBtn = tapHud.querySelector("#wt-3d-tap-zoom");
      if (zoomBtn) zoomBtn.textContent = s.zoomBtn;

      var body = tapHud.querySelector("#wt-3d-tap-body");
      if (body) {
        var badgeTag = isPinned ? s.pinnedTag : s.autoTag;
        body.innerHTML =
          "<div><span style='font-size:10px;opacity:0.78;'>" + badgeTag + "</span> · " +
          "<strong>" + (tk.code || "TK") + "</strong> · " + tankTitle + "</div>" +
          "<div class='wt-3d-hud-row'>" +
            "<span class='wt-3d-hud-tag civil'>" + s.civilRow + "</span>" +
            "<span><b>" + meta.tw.toFixed(1) + "×" + meta.th.toFixed(1) + "×" + meta.D.toFixed(1) + "m</b> (" + s.wallLbl + " t=" + wallNum.toFixed(2) + "m)</span>" +
          "</div>" +
          "<div class='wt-3d-hud-row'>" +
            "<span class='wt-3d-hud-tag proc'>" + s.procRow + "</span>" +
            "<span><b>" + innerL.toFixed(1) + "×" + innerB.toFixed(1) + "×" + meta.waterH.toFixed(1) + "m</b> · V≈" + effVol + " m³" +
            (tk.hrt ? (" · <b>HRT " + tk.hrt + "</b>") : "") +
            " · FB " + meta.freeboard.toFixed(2) + "m</span>" +
          "</div>";
      }
      tapHud.classList.add("show");
      syncHoloHudVisibility();

      // Lazy-build Tier 2 CAD dims ONLY when focus target, dims, theme, or language changed!
      var effLight = isLight && !holoMode && timeOfDay !== "night";
      var nextKey = meta.id + "|" + meta.tw.toFixed(2) + "|" + meta.th.toFixed(2) + "|" + meta.D.toFixed(2) + "|" + (effLight ? "L" : "D") + "|" + getLang();
      if (nextKey === activeFocusKey) return;
      activeFocusKey = nextKey;
      disposeGroup(focusDimGroup);

      var cx = meta.cx;
      var cz = meta.cz;
      var hw = meta.tw * 0.5;
      var hh = meta.th * 0.5;
      var topY = 0.04;
      var detailCol = effLight ? 0xd97706 : 0xfbbf24;
      var waterCol = effLight ? 0x0891b2 : 0x22d3ee;

      // 0. Cyan Inner-Clear Cavity Wireframe (lọt lòng hữu ích = tw - 2t, th - 2t, Hw) visibly nested inside golden outer walls!
      var innerWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(innerL, meta.waterH, innerB)),
        new THREE.LineBasicMaterial({ color: waterCol, transparent: true, opacity: 0.92 })
      );
      innerWire.position.set(cx, meta.waterBottomY + meta.waterH * 0.5, cz);
      innerWire.renderOrder = 104;
      focusDimGroup.add(innerWire);

      // Compact inner-clear label centered on the top water surface
      var innerTag = ({ vi: "lọt lòng", en: "clear", es: "útil", ja: "内寸", zh: "净" })[getLang()] || "clear";
      var innerSp = makeDimSprite(THREE, innerTag + " " + innerL.toFixed(1) + "×" + innerB.toFixed(1) + "m", "water", effLight);
      innerSp.position.set(cx, meta.waterBottomY + meta.waterH + 0.14, cz);
      focusDimGroup.add(innerSp);

      // 1. Civil Outer Length l (pb) anchored strictly to outer wall faces
      addCadDimLine(
        THREE, focusDimGroup,
        new THREE.Vector3(cx - hw, topY, cz + hh),
        new THREE.Vector3(cx + hw, topY, cz + hh),
        new THREE.Vector3(0, 0, 1), 0.52,
        "l " + s.outerShort + " " + meta.tw.toFixed(1) + "m", "detail", detailCol, effLight
      );

      // 2. Civil Outer Width b (pb) anchored strictly to outer wall faces
      addCadDimLine(
        THREE, focusDimGroup,
        new THREE.Vector3(cx + hw, topY, cz - hh),
        new THREE.Vector3(cx + hw, topY, cz + hh),
        new THREE.Vector3(1, 0, 0), 0.52,
        "b " + s.outerShort + " " + meta.th.toFixed(1) + "m", "detail", detailCol, effLight
      );

      // 3. Process Effective Water Depth Hw (vertical along front-left corner)
      var waterTopY = meta.waterBottomY + meta.waterH;
      addCadDimLine(
        THREE, focusDimGroup,
        new THREE.Vector3(cx - hw, meta.waterBottomY, cz + hh),
        new THREE.Vector3(cx - hw, waterTopY, cz + hh),
        new THREE.Vector3(-0.7, 0, 0.7), 0.62,
        "Hw " + meta.waterH.toFixed(1) + "m", "water", waterCol, effLight
      );

      // 4. Process Freeboard FB (vertical above water surface on front-right corner)
      addCadDimLine(
        THREE, focusDimGroup,
        new THREE.Vector3(cx + hw, waterTopY, cz + hh),
        new THREE.Vector3(cx + hw, 0, cz + hh),
        new THREE.Vector3(0.7, 0, 0.7), 0.48,
        "FB " + meta.freeboard.toFixed(2) + "m", "water", waterCol, effLight
      );
    }

    /* ── Smart Camera Gaze & Zoom Focus Detector (throttled ~160ms, zero flicker hysteresis) ── */
    function updateSmartFocus(now) {
      if (dimMode !== "smart" || !built || !camera || !controls || !built.tankMetas.length) return;
      if (now - lastSmartCheckMs < 160) return;
      lastSmartCheckMs = now;

      // Priority 1: Explicit user tap-pinned tank stays locked until dismissed
      if (pinnedTankId) {
        var pinned = findTankMetaById(pinnedTankId);
        if (pinned) applyFocusedTank(pinned, true);
        return;
      }

      if (autoSpin) return;

      // On small/mobile screens (phones & compact 3D viewports), disable zoom auto-focus popup
      // so pinching/zooming in never blocks the 3D canvas; user can still tap any tank explicitly.
      var isCompactScreen =
        window.innerWidth <= 760 ||
        (container && (container.clientWidth <= 560 || container.clientHeight <= 360));
      if (isCompactScreen) {
        if (autoFocusTankId) {
          autoFocusTankId = null;
          applyFocusedTank(null, false);
        }
        return;
      }

      var span = Math.max(8, Math.hypot(built.L, built.B));
      var camDist = camera.position.distanceTo(controls.target);

      // Hysteresis band: auto-focus triggers when zoomed in (< 0.96*span), clears when zoomed out (> 1.06*span)
      var enterDist = span * 0.96;
      var exitDist = span * 1.06;
      if (!autoFocusTankId && camDist > enterDist) return;
      if (autoFocusTankId && camDist > exitDist) {
        autoFocusTankId = null;
        applyFocusedTank(null, false);
        return;
      }

      // Score every tank by 2D screen-center proximity + 3D OrbitControls target proximity
      var best = null;
      var bestScore = Infinity;
      var tmpV = new THREE.Vector3();
      for (var i = 0; i < built.tankMetas.length; i++) {
        var m = built.tankMetas[i];
        tmpV.set(m.cx, -m.D * 0.35, m.cz);
        var tgtDist = tmpV.distanceTo(controls.target);
        tmpV.project(camera);
        if (tmpV.z > 1 || Math.abs(tmpV.x) > 0.78 || Math.abs(tmpV.y) > 0.78) continue;
        var screenDist = Math.hypot(tmpV.x, tmpV.y);
        var score = screenDist * 3.2 + tgtDist / Math.max(3, Math.hypot(m.tw, m.th));
        if (m.id === autoFocusTankId) score *= 0.78; // sticky hysteresis prevents jitter
        if (score < bestScore) {
          bestScore = score;
          best = m;
        }
      }

      if (best) {
        autoFocusTankId = best.id;
        applyFocusedTank(best, false);
      } else if (autoFocusTankId) {
        autoFocusTankId = null;
        applyFocusedTank(null, false);
      }
    }

    function rebuildLandBoundary() {
      updateFitBadge();
      if (!THREE || !landGroup || !built) return;
      disposeGroup(landGroup);
      if (!landEnabled) {
        rebuildOverallDims();
        return;
      }

      var pL = built.L;
      var pB = built.B;
      var D = built.D;
      var fits = (pL <= landL && pB <= landB) || (pL <= landB && pB <= landL);
      var col = fits ? 0x10b981 : 0xef4444;

      var gyLot = (built && typeof built.groundY === "number") ? built.groundY : -D;
      // Translucent site lot ground plane at finished grade level (±0.00m GL)
      var lotPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(landL, landB),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.09, side: THREE.DoubleSide })
      );
      lotPlane.rotation.x = -Math.PI * 0.5;
      lotPlane.position.y = gyLot + 0.02;
      landGroup.add(lotPlane);

      // Crisp 3D Site Boundary Wireframe Fence
      var fenceH = Math.max(2.6, (0 - gyLot) + 1.8);
      var fenceEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(landL, fenceH, landB)),
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.92 })
      );
      fenceEdges.position.y = gyLot + fenceH * 0.5;
      landGroup.add(fenceEdges);

      // 4 glowing corner boundary stakes
      var stakeGeo = new THREE.CylinderGeometry(0.14, 0.14, fenceH + 0.6, 8);
      var stakeMat = new THREE.MeshBasicMaterial({ color: col });
      [
        [-landL * 0.5, -landB * 0.5],
        [landL * 0.5, -landB * 0.5],
        [-landL * 0.5, landB * 0.5],
        [landL * 0.5, landB * 0.5]
      ].forEach(function (pt) {
        var st = new THREE.Mesh(stakeGeo, stakeMat);
        st.position.set(pt[0], gyLot + fenceH * 0.5 + 0.15, pt[1]);
        landGroup.add(st);
      });

      rebuildOverallDims();
    }

    function flyToView(preset) {
      if (!built || !camera || !controls) return;
      var span = Math.hypot(built.L, built.B);
      var D = built.D;
      autoSpin = false;
      var spBtn = document.getElementById("wt3dsSpin");
      if (spBtn) spBtn.classList.remove("active");
      if (preset === "iso" || preset === "top") {
        pinnedTankId = null;
        autoFocusTankId = null;
        applyFocusedTank(null, false);
      }

      if (preset === "top") {
        camGoal = { pos: new THREE.Vector3(0.01, span * 1.15, 0.01), tgt: new THREE.Vector3(0, -D * 0.3, 0) };
      } else if (preset === "side") {
        camGoal = { pos: new THREE.Vector3(0, -D * 0.1, span * 0.95), tgt: new THREE.Vector3(0, -D * 0.4, 0) };
      } else if (preset === "walk") {
        camGoal = { pos: new THREE.Vector3(-built.L * 0.58, 2.2, built.B * 0.48), tgt: new THREE.Vector3(built.L * 0.25, -D * 0.15, 0) };
      } else {
        camGoal = { pos: new THREE.Vector3(span * 0.66, span * 0.56, span * 0.76), tgt: new THREE.Vector3(0, -D * 0.25, 0) };
      }
    }

    function rebuildPlant(resetCam) {
      if (!THREE || !rootGroup || !currentBp) return;
      disposeGroup(rootGroup);
      pickables = [];
      if (selectBox) selectBox.visible = false;

      var civilGroup = new THREE.Group();
      var processGroup = new THREE.Group();
      var meGroup = new THREE.Group();
      var elecGroup = new THREE.Group();
      layerGroups = { civil: civilGroup, process: processGroup, me: meGroup, elec: elecGroup };
      rootGroup.add(civilGroup);
      rootGroup.add(processGroup);
      rootGroup.add(meGroup);
      rootGroup.add(elecGroup);

      var dims = getEffectiveDims(currentBp);
      var isDetached = Boolean(dims.isDetached);
      var L = dims.L;
      var B = dims.B;
      var D = dims.D;
      var tWall = D >= 5.5 ? 0.30 : 0.25;
      var cx0 = L * 0.5;
      var cz0 = B * 0.5;

      // Compute coordinate mapping:
      // - Detached Industrial Master Plan maps full campus [0..baseL] x [0..baseB] to [-L/2..+L/2, -B/2..+B/2]
      // - Monolith Block maps exact tank bounding span so outer RC walls sit 100% FLUSH at [-L/2..+L/2, -B/2..+B/2]
      var tanksArr = currentBp.tanks || [];
      var rawMinX = Infinity, rawMaxX = -Infinity, rawMinY = Infinity, rawMaxY = -Infinity;
      if (isDetached) {
        rawMinX = 0; rawMaxX = dims.baseL; rawMinY = 0; rawMaxY = dims.baseB;
      } else {
        for (var ti = 0; ti < tanksArr.length; ti++) {
          var rt = tanksArr[ti];
          if (rt.x < rawMinX) rawMinX = rt.x;
          if (rt.x + rt.w > rawMaxX) rawMaxX = rt.x + rt.w;
          if (rt.y < rawMinY) rawMinY = rt.y;
          if (rt.y + rt.h > rawMaxY) rawMaxY = rt.y + rt.h;
        }
        if (!isFinite(rawMinX) || rawMaxX <= rawMinX || rawMaxY <= rawMinY) {
          rawMinX = 0; rawMaxX = dims.baseL; rawMinY = 0; rawMaxY = dims.baseB;
        }
      }
      var sx = L / Math.max(1, rawMaxX - rawMinX);
      var sz = B / Math.max(1, rawMaxY - rawMinY);
      var wx = function (x) { return (x - rawMinX) * sx - cx0; };
      var wz = function (y) { return (y - rawMinY) * sz - cz0; };
      syncDepthLabel();

      var planes = [clipPlaneX, clipPlaneY];
      var elevMode = (currentBp && currentBp.elevationMode) ? currentBp.elevationMode : (currentBp && currentBp.controlHouse ? "underground" : "");
      if (!elevMode) elevMode = "above";
      var groundY = elevMode === "underground" ? -0.14 : (elevMode === "semi" ? (-D * 0.48) : -D);
      var isNight = (timeOfDay === "night" && !holoMode);
      var isSunset = (timeOfDay === "sunset" && !holoMode);
      var isLitShift = isNight || isSunset;
      var isWet = Boolean(rainMode && !holoMode);
      var sLight = !isNight && isLight;
      var nightLampList = [];
      var nightFlareList = [];

      // Ground architectural grid (always visible reference floor)
      var tex = getOutdoorTextures(THREE, sLight);
      var gridSpan = Math.ceil(Math.max(L, B, landL, landB) * 1.9);
      var grid = new THREE.GridHelper(
        gridSpan,
        Math.max(16, Math.round(gridSpan / 2)),
        sLight ? (isSunset ? 0x9a6b5c : 0x94a3b8) : (isNight ? 0x1e3a5f : 0x1e4060),
        sLight ? (isSunset ? 0x64546b : 0xe2e8f0) : (isNight ? 0x0b1729 : 0x0e2236)
      );
      grid.position.y = -D - 0.52;
      rootGroup.add(grid);

      // Fit directional sunlight/moonlight & soft shadow frustum tightly to active campus span!
      var shadowSpan = Math.max(16, Math.hypot(L, B));
      if (sunLight) {
        sunLight.intensity = isNight ? 0.86 : (isSunset ? 1.85 : (sLight ? 1.72 : 1.32));
        sunLight.color.setHex(isNight ? 0xa8ceff : (isSunset ? 0xff9f59 : 0xfff6e5));
        sunLight.position.set(
          isNight ? (-shadowSpan * 0.55) : (isSunset ? (shadowSpan * 0.96) : (shadowSpan * 0.62)),
          shadowSpan * (isNight ? 0.85 : (isSunset ? 0.34 : 0.92)),
          isNight ? (-shadowSpan * 0.48) : (isSunset ? (-shadowSpan * 0.56) : (shadowSpan * 0.52))
        );
        var scLim = shadowSpan * 0.72;
        sunLight.shadow.camera.left = -scLim;
        sunLight.shadow.camera.right = scLim;
        sunLight.shadow.camera.top = scLim;
        sunLight.shadow.camera.bottom = -scLim;
        sunLight.shadow.camera.near = 2;
        sunLight.shadow.camera.far = shadowSpan * 3.4;
        sunLight.shadow.camera.updateProjectionMatrix();
      }
      if (hemiLight) {
        hemiLight.color.setHex(isNight ? 0x2d4d8a : (isSunset ? 0xfdba74 : (sLight ? 0xeef6ff : 0xcbd5e1)));
        hemiLight.groundColor.setHex(isNight ? 0x0b1526 : (isSunset ? 0x312e59 : (sLight ? 0x64748b : 0x0f172a)));
        hemiLight.intensity = isNight ? 0.64 : (isSunset ? 0.84 : (sLight ? 1.05 : 0.78));
      }

      // ── LAYER 02: CIVIL / STRUCTURAL (Photorealistic Poured-Concrete Outdoor WWTP Campus & Tanks) ──
      var slabMat = new THREE.MeshStandardMaterial({
        color: isWet ? (sLight ? 0x8f9aa6 : 0x3b4450) : (sLight ? 0xb4bbc2 : (isNight ? 0x4b5563 : 0x64707d)),
        map: tex.concrete,
        roughness: isWet ? 0.34 : 0.90,
        metalness: isWet ? 0.14 : 0.04,
        clippingPlanes: planes
      });
      var galvRailMat = new THREE.MeshStandardMaterial({
        color: sLight ? 0xdbe2ea : 0xcbd5e1,
        roughness: isWet ? 0.22 : 0.34,
        metalness: 0.68,
        clippingPlanes: planes
      });
      var safetyYellowMat = new THREE.MeshStandardMaterial({
        color: 0xeab308,
        roughness: isWet ? 0.28 : 0.45,
        metalness: 0.25,
        clippingPlanes: planes
      });
      var curbMat = new THREE.MeshStandardMaterial({
        color: isWet ? (sLight ? 0xb6c0ca : 0x525c68) : (sLight ? 0xdbe0e5 : (isNight ? 0x6b7280 : 0x94a3b8)),
        roughness: isWet ? 0.36 : 0.88,
        metalness: isWet ? 0.12 : 0.03,
        clippingPlanes: planes
      });

      // InstancedMesh transform collectors — collapses ~600 repeated meshes into ~10 WebGL draw calls!
      var _dummy = new THREE.Object3D();
      var unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
      var instPosts = [];
      var instRails = [];
      var instYellow = [];
      var instRibs = [];
      var instTreads = [];
      var instFenceCols = [];
      var instStripes = [];
      var instTrunks = [];
      var instCanopies = [[], [], []];
      function flushInstanced(target, geo, mat, list, castSh, recvSh) {
        if (!list.length) return null;
        var im = new THREE.InstancedMesh(geo, mat, list.length);
        for (var ii = 0; ii < list.length; ii++) {
          var t = list[ii];
          _dummy.position.set(t[0], t[1], t[2]);
          _dummy.rotation.set(t[3] || 0, t[4] || 0, t[5] || 0);
          _dummy.scale.set(t[6] != null ? t[6] : 1, t[7] != null ? t[7] : 1, t[8] != null ? t[8] : 1);
          _dummy.updateMatrix();
          im.setMatrixAt(ii, _dummy.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        im.castShadow = Boolean(castSh);
        im.receiveShadow = Boolean(recvSh);
        target.add(im);
        return im;
      }

      // Shared lightweight handrail + staircase helpers for real outdoor industrial tank decks
      var postGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.06, 5);
      function addRectHandrail(target, rcx, rcz, rw, rh, yBase) {
        var hw = rw * 0.5 - 0.10;
        var hh = rh * 0.5 - 0.10;
        if (hw < 0.4 || hh < 0.4) return;
        [0.54, 1.04].forEach(function (ry) {
          instRails.push([rcx, yBase + ry, rcz - hh, 0, 0, 0, hw * 2, 0.045, 0.045]);
          instRails.push([rcx, yBase + ry, rcz + hh, 0, 0, 0, hw * 2, 0.045, 0.045]);
          instRails.push([rcx - hw, yBase + ry, rcz, 0, 0, 0, 0.045, 0.045, hh * 2]);
          instRails.push([rcx + hw, yBase + ry, rcz, 0, 0, 0, 0.045, 0.045, hh * 2]);
        });
        // Safety yellow toe-board around outer walkway rim
        instYellow.push([rcx, yBase + 0.06, rcz - hh, 0, 0, 0, hw * 2, 0.11, 0.03]);
        instYellow.push([rcx, yBase + 0.06, rcz + hh, 0, 0, 0, hw * 2, 0.11, 0.03]);
        var stepX = Math.max(2.4, hw * 2 / Math.max(2, Math.round(hw * 2 / 3.0)));
        for (var px = -hw; px <= hw + 0.05; px += stepX) {
          instPosts.push([rcx + Math.min(hw, px), yBase + 0.53, rcz - hh]);
          instPosts.push([rcx + Math.min(hw, px), yBase + 0.53, rcz + hh]);
        }
        var stepZ = Math.max(2.4, hh * 2 / Math.max(2, Math.round(hh * 2 / 3.0)));
        for (var pz = -hh + stepZ; pz < hh - 0.1; pz += stepZ) {
          instPosts.push([rcx - hw, yBase + 0.53, rcz + pz]);
          instPosts.push([rcx + hw, yBase + 0.53, rcz + pz]);
        }
      }
      function addCircleHandrail(target, rcx, rcz, rad, yBase) {
        if (rad < 1.0) return;
        var rH = rad - 0.10;
        [0.54, 1.04].forEach(function (ry) {
          var ring = new THREE.Mesh(new THREE.TorusGeometry(rH, 0.028, 5, 24), galvRailMat);
          ring.rotation.x = Math.PI * 0.5;
          ring.position.set(rcx, yBase + ry, rcz);
          target.add(ring);
        });
        var nPosts = Math.max(8, Math.min(16, Math.round((Math.PI * 2 * rH) / 2.8)));
        for (var pi = 0; pi < nPosts; pi++) {
          var a = (pi / nPosts) * Math.PI * 2;
          instPosts.push([rcx + Math.cos(a) * rH, yBase + 0.53, rcz + Math.sin(a) * rH]);
        }
      }
      function addTankStaircase(target, attachX, attachZ, tankD, facingSignZ) {
        // Steel industrial access stair running from finished ground level (groundY) up to tank coping (0)
        var riseH = Math.max(0, 0 - groundY);
        if (riseH < 0.72) return; // Underground tanks sit flush with grade — no tall exterior stairs!
        var runLen = Math.min(4.6, riseH * 1.08);
        var stairW = 0.85;
        var slopeLen = Math.hypot(runLen, riseH);
        var tilt = Math.atan2(riseH, runLen);
        var sx0 = attachX;
        var sz0 = attachZ + facingSignZ * (stairW * 0.5 + 0.08);
        var stGroup = new THREE.Group();
        // Twin steel stringers
        [-stairW * 0.46, stairW * 0.46].forEach(function (zOff) {
          var str = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.16, 0.06), galvRailMat);
          str.position.set(0, -riseH * 0.5, zOff);
          str.rotation.z = tilt;
          str.castShadow = true;
          stGroup.add(str);
          var rail = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.045, 0.045), safetyYellowMat);
          rail.position.set(0, -riseH * 0.5 + 0.96, zOff);
          rail.rotation.z = tilt;
          stGroup.add(rail);
        });
        // Stepped grating treads (instanced globally!)
        var nSteps = Math.max(5, Math.round(riseH * 2.6));
        for (var si = 1; si < nSteps; si++) {
          var tFrac = si / nSteps;
          instTreads.push([sx0 - runLen * 0.5 + tFrac * runLen, groundY + tFrac * riseH, sz0]);
        }
        // Top grating landing platform
        var land = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, stairW), galvRailMat);
        land.position.set(runLen * 0.5 + 0.45, -0.02, 0);
        stGroup.add(land);
        stGroup.position.set(sx0, 0, sz0);
        target.add(stGroup);
      }

      var placedAuxByKind = {};
      var builtRoads = [];
      var builtAuxBuildings = [];
      var builtTrees = [];
      var scrapers = [];
      var foamPatches = [];

      // Shared concrete road + lane stripe materials (used by both Detached campus and Monolith surface access lane!)
      var roadMat = new THREE.MeshStandardMaterial({
        color: isWet ? 0xb8c4d0 : 0xffffff,
        map: tex.road,
        roughness: isWet ? 0.20 : 0.90,
        metalness: isWet ? 0.22 : 0.02,
        clippingPlanes: planes
      });
      var stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.78, clippingPlanes: planes });

      if (isDetached) {
        // 1) Textured Organic Lawn Turf Pad — punched cleanly around every tank when Semi-Buried or Underground!
        if (elevMode === "above") {
          var grassMat = new THREE.MeshStandardMaterial({
            color: isWet ? 0xdbeee0 : 0xffffff,
            map: tex.grass,
            roughness: isWet ? 0.65 : 0.95,
            metalness: 0.0,
            clippingPlanes: planes
          });
          var grassPad = new THREE.Mesh(new THREE.BoxGeometry(L, 0.24, B), grassMat);
          grassPad.position.set(0, groundY - 0.14, 0);
          grassPad.receiveShadow = true;
          civilGroup.add(grassPad);
        } else {
          // Excavated surface turf plane at finished grade ±0.00m GL (groundY) with exact tank cutouts!
          var turfShape = new THREE.Shape();
          turfShape.moveTo(-L * 0.5, -B * 0.5);
          turfShape.lineTo(L * 0.5, -B * 0.5);
          turfShape.lineTo(L * 0.5, B * 0.5);
          turfShape.lineTo(-L * 0.5, B * 0.5);
          turfShape.closePath();
          tanksArr.forEach(function (htk) {
            var htw = Math.max(0.8, htk.w * sx);
            var hth = Math.max(0.8, htk.h * sz);
            var hcx = wx(htk.x + htk.w * 0.5);
            var hcz = wz(htk.y + htk.h * 0.5);
            var hPath = new THREE.Path();
            if (htk.shape === "circle") {
              var hr = Math.max(1.2, Math.min(htw, hth) * 0.5) + 0.05;
              hPath.absarc(hcx, -hcz, hr, 0, Math.PI * 2, true);
            } else {
              var x0 = Math.max(-L * 0.5 + 0.15, hcx - htw * 0.5 - 0.04);
              var x1 = Math.min(L * 0.5 - 0.15, hcx + htw * 0.5 + 0.04);
              var y0 = Math.max(-B * 0.5 + 0.15, -hcz - hth * 0.5 - 0.04);
              var y1 = Math.min(B * 0.5 - 0.15, -hcz + hth * 0.5 + 0.04);
              if (x1 > x0 + 0.2 && y1 > y0 + 0.2) {
                hPath.moveTo(x0, y0);
                hPath.lineTo(x0, y1);
                hPath.lineTo(x1, y1);
                hPath.lineTo(x1, y0);
                hPath.closePath();
              }
            }
            turfShape.holes.push(hPath);
          });
          var cutGrassMat = new THREE.MeshStandardMaterial({
            color: sLight ? (isWet ? 0x4c7c48 : 0x5d9458) : (isNight ? 0x1a3822 : 0x2c5a36),
            roughness: isWet ? 0.60 : 0.94,
            metalness: 0.0,
            side: THREE.DoubleSide,
            transparent: elevMode === "underground",
            opacity: elevMode === "underground" ? 0.86 : 0.98,
            clippingPlanes: planes
          });
          var cutTurf = new THREE.Mesh(new THREE.ShapeGeometry(turfShape), cutGrassMat);
          cutTurf.rotation.x = -Math.PI * 0.5;
          cutTurf.position.y = groundY;
          cutTurf.receiveShadow = true;
          civilGroup.add(cutTurf);
          // Subtle translucent soil cutaway frame below grade showing buried concrete embedment!
          var buryH = Math.max(0.4, groundY - (-D));
          var soilEdge = new THREE.LineSegments(
            new THREE.EdgesGeometry(new THREE.BoxGeometry(L, buryH, B)),
            new THREE.LineBasicMaterial({ color: 0xa16207, transparent: true, opacity: 0.34, clippingPlanes: planes })
          );
          soilEdge.position.set(0, -D + buryH * 0.5, 0);
          civilGroup.add(soilEdge);
        }

        var campusOutline = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(L, 0.22, B)),
          new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.54, clippingPlanes: planes })
        );
        campusOutline.position.set(0, groundY - 0.11, 0);
        civilGroup.add(campusOutline);

        // 2) Precast Concrete Panel Boundary Fence Wall + Pilaster Columns every 4.5m + Steel Sliding Gate + Guardhouse
        var fenceMat = new THREE.MeshStandardMaterial({
          color: sLight ? 0xe2e6ea : 0x7a8591,
          map: tex.concrete,
          roughness: 0.88,
          transparent: xray,
          opacity: xray ? 0.58 : 1.0,
          clippingPlanes: planes
        });
        var fenceH = 2.0;
        var fenceT = 0.20;
        var gateW = Math.min(7.0, L * 0.16);
        var gateCenterX = L * 0.5 - 3.0 - gateW * 0.5;
        var leftSouthLen = Math.max(1.5, (gateCenterX - gateW * 0.5) - (-L * 0.5));
        var rightSouthLen = Math.max(1.0, (L * 0.5) - (gateCenterX + gateW * 0.5));
        [
          [L, fenceH, fenceT, 0, groundY + fenceH * 0.5, -B * 0.5 + fenceT * 0.5],
          [fenceT, fenceH, B, -L * 0.5 + fenceT * 0.5, groundY + fenceH * 0.5, 0],
          [fenceT, fenceH, B, L * 0.5 - fenceT * 0.5, groundY + fenceH * 0.5, 0],
          [leftSouthLen, fenceH, fenceT, -L * 0.5 + leftSouthLen * 0.5, groundY + fenceH * 0.5, B * 0.5 - fenceT * 0.5],
          [rightSouthLen, fenceH, fenceT, L * 0.5 - rightSouthLen * 0.5, groundY + fenceH * 0.5, B * 0.5 - fenceT * 0.5]
        ].forEach(function (fd) {
          var fm = new THREE.Mesh(new THREE.BoxGeometry(fd[0], fd[1], fd[2]), fenceMat);
          fm.position.set(fd[3], fd[4], fd[5]);
          fm.castShadow = !xray; fm.receiveShadow = true;
          civilGroup.add(fm);
          // Concrete top coping cap along fence
          var fCap = new THREE.Mesh(new THREE.BoxGeometry(fd[0] + 0.04, 0.10, fd[2] + 0.08), curbMat);
          fCap.position.set(fd[3], groundY + fenceH + 0.05, fd[5]);
          civilGroup.add(fCap);
        });
        // Structural concrete fence pilasters every ~5.2m (InstancedMesh = 1 draw call!)
        var colGeo = new THREE.BoxGeometry(0.34, fenceH + 0.22, 0.34);
        for (var fx = -L * 0.5; fx <= L * 0.5 + 0.1; fx += 5.2) {
          instFenceCols.push([Math.min(L * 0.5, fx), groundY + (fenceH + 0.22) * 0.5, -B * 0.5 + 0.12]);
          if (fx < gateCenterX - gateW * 0.5 - 0.5 || fx > gateCenterX + gateW * 0.5 + 0.5) {
            instFenceCols.push([Math.min(L * 0.5, fx), groundY + (fenceH + 0.22) * 0.5, B * 0.5 - 0.12]);
          }
        }
        for (var fz = -B * 0.5 + 5.2; fz < B * 0.5 - 0.5; fz += 5.2) {
          instFenceCols.push([-L * 0.5 + 0.12, groundY + (fenceH + 0.22) * 0.5, fz]);
          instFenceCols.push([L * 0.5 - 0.12, groundY + (fenceH + 0.22) * 0.5, fz]);
        }
        flushInstanced(civilGroup, colGeo, curbMat, instFenceCols, !xray, false);
        // Heavy Concrete Gate Piers + Sliding Steel Industrial Gate + Compact Guardhouse (NH-BV)
        var gatePierMat = new THREE.MeshStandardMaterial({ color: sLight ? 0xe2e8f0 : 0x94a3b8, roughness: 0.72, clippingPlanes: planes });
        [gateCenterX - gateW * 0.5, gateCenterX + gateW * 0.5].forEach(function (pxGate) {
          var pil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.8, 0.55), gatePierMat);
          pil.position.set(pxGate, groundY + 1.4, B * 0.5 - 0.15);
          pil.castShadow = true; civilGroup.add(pil);
          var capLamp = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.22, 0.30), new THREE.MeshBasicMaterial({ color: isLitShift ? 0xfff3b0 : 0xfef08a, clippingPlanes: planes }));
          capLamp.position.set(pxGate, groundY + 2.92, B * 0.5 - 0.15);
          civilGroup.add(capLamp);
          nightLampList.push({ x: pxGate, y: groundY + 2.98, z: B * 0.5 - 0.15, groundY: groundY + 0.08, kind: "pier" });
        });
        // Partially open sliding steel industrial gate leaf
        var gateMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.45, metalness: 0.65, clippingPlanes: planes });
        var gateFrame = new THREE.Mesh(new THREE.BoxGeometry(gateW * 0.46, 1.85, 0.08), gateMat);
        gateFrame.position.set(gateCenterX - gateW * 0.27, groundY + 1.0, B * 0.5 - 0.15);
        gateFrame.castShadow = true; civilGroup.add(gateFrame);
        // Compact Guardhouse right inside left side of gate
        var ghX = gateCenterX - gateW * 0.5 - 1.5;
        var ghZ = B * 0.5 - 1.45;
        if (ghX > -L * 0.45) {
          var ghBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 2.0), new THREE.MeshStandardMaterial({ color: sLight ? 0xf8fafc : 0x94a3b8, roughness: 0.7, clippingPlanes: planes }));
          ghBody.position.set(ghX, groundY + 1.3, ghZ); ghBody.castShadow = true; ghBody.receiveShadow = true; civilGroup.add(ghBody);
          var ghRoof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 2.4), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5, clippingPlanes: planes }));
          ghRoof.position.set(ghX, groundY + 2.7, ghZ); ghRoof.castShadow = true; civilGroup.add(ghRoof);
          var ghWinMat = isLitShift
            ? new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb347, emissiveIntensity: isNight ? 1.35 : 0.92, roughness: 0.22, metalness: 0.12, clippingPlanes: planes })
            : new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.75, clippingPlanes: planes });
          var ghWin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.8, 2.04), ghWinMat);
          ghWin.position.set(ghX, groundY + 1.65, ghZ); civilGroup.add(ghWin);
        }

        // 3) Brushed Concrete Internal Roads + Raised Curbs + Dashed Lane Stripes + Gate Crosswalk + Yard Lamp Poles
        (currentBp.roads || []).forEach(function (rd, rIdx) {
          var rw = Math.max(1.2, rd.w * sx);
          var rh = Math.max(1.2, rd.h * sz);
          var rcx = wx(rd.x + rd.w * 0.5);
          var rcz = wz(rd.y + rd.h * 0.5);
          var rMesh = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.14, rh), roadMat);
          rMesh.position.set(rcx, groundY + 0.04, rcz);
          rMesh.receiveShadow = true;
          civilGroup.add(rMesh);
          builtRoads.push({ cx: Number(rcx.toFixed(2)), cz: Number(rcz.toFixed(2)), w: Number(rw.toFixed(2)), h: Number(rh.toFixed(2)), label: rd.label || "" });
          // Raised concrete curbs + dashed white lane markings
          if (rw >= rh) {
            [-rh * 0.5 - 0.08, rh * 0.5 + 0.08].forEach(function (cOff) {
              var curb = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.20, 0.16), curbMat);
              curb.position.set(rcx, groundY + 0.08, rcz + cOff); curb.receiveShadow = true; civilGroup.add(curb);
            });
            for (var dx = -rw * 0.44; dx < rw * 0.44; dx += 3.2) {
              instStripes.push([rcx + dx, groundY + 0.12, rcz, 0, 0, 0, 1.5, 0.02, 0.13]);
            }
            // Yard LED Streetlight Poles along main spine road
            if (rIdx === 1) {
              var nLamps = Math.max(2, Math.min(5, Math.floor(rw / 15)));
              for (var li = 0; li < nLamps; li++) {
                var lx = rcx - rw * 0.36 + (nLamps > 1 ? (li / (nLamps - 1)) * rw * 0.72 : 0);
                var lz = rcz - rh * 0.5 - 0.32;
                var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 5.4, 6), galvRailMat);
                pole.position.set(lx, groundY + 2.7, lz); pole.castShadow = true; elecGroup.add(pole);
                var arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.1), galvRailMat);
                arm.position.set(lx, groundY + 5.32, lz + 0.48); elecGroup.add(arm);
                var bulb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.22), new THREE.MeshBasicMaterial({ color: isLitShift ? 0xfff3b0 : (sLight ? 0xe2e8f0 : 0xfef08a), clippingPlanes: planes }));
                bulb.position.set(lx, groundY + 5.26, lz + 0.95); elecGroup.add(bulb);
                nightLampList.push({ x: lx, y: groundY + 5.20, z: lz + 0.95, groundY: groundY + 0.12, kind: "pole" });
              }
            }
          } else {
            [-rw * 0.5 - 0.08, rw * 0.5 + 0.08].forEach(function (cOffV) {
              var curbV = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, rh), curbMat);
              curbV.position.set(rcx + cOffV, groundY + 0.08, rcz); curbV.receiveShadow = true; civilGroup.add(curbV);
            });
            for (var dz = -rh * 0.44; dz < rh * 0.44; dz += 3.2) {
              instStripes.push([rcx, groundY + 0.12, rcz + dz, 0, 0, 0, 0.13, 0.02, 1.5]);
            }
          }
        });
        // Gate entrance concrete apron & zebra crosswalk
        var gateApron = new THREE.Mesh(new THREE.BoxGeometry(gateW, 0.14, Math.max(2.2, (currentBp.bufferWidth || 2.0) + 1.0)), roadMat);
        gateApron.position.set(gateCenterX, groundY + 0.04, B * 0.5 - 1.2);
        gateApron.receiveShadow = true; civilGroup.add(gateApron);
        for (var zi = -2; zi <= 2; zi++) {
          instStripes.push([gateCenterX + zi * 0.95, groundY + 0.12, B * 0.5 - 1.6, 0, 0, 0, 0.45, 0.02, 1.5]);
        }
        flushInstanced(civilGroup, new THREE.BoxGeometry(1, 1, 1), stripeMat, instStripes, false, false);

        // 4) Organic Multi-Cluster Tropical Trees (InstancedMesh: 4 draw calls total instead of 150+!)
        var trunkMat = new THREE.MeshStandardMaterial({ color: isNight ? 0x432a1a : 0x6b4226, roughness: 0.92, clippingPlanes: planes });
        var foliageMats = [
          new THREE.MeshStandardMaterial({ color: sLight ? 0x2d6a36 : 0x164422, roughness: 0.86, clippingPlanes: planes }),
          new THREE.MeshStandardMaterial({ color: sLight ? 0x3b8244 : 0x1f5a2e, roughness: 0.84, clippingPlanes: planes }),
          new THREE.MeshStandardMaterial({ color: sLight ? 0x4f9a52 : 0x29723b, roughness: 0.82, clippingPlanes: planes })
        ];
        var trunkGeo = new THREE.CylinderGeometry(0.12, 0.22, 1.85, 6);
        var puffGeo = new THREE.IcosahedronGeometry(1.0, 0);
        (currentBp.trees || []).forEach(function (tr, tIdx) {
          var tx = wx(tr.x);
          var tz = wz(tr.y);
          var hScale = 0.84 + ((tIdx * 37) % 10) * 0.042;
          instTrunks.push([tx, groundY + 0.92 * hScale, tz, 0, 0, 0, 1, hScale, 1]);
          [
            [0, 2.45 * hScale, 0, 1.18 * hScale, 0.95 * hScale, 1.15 * hScale, 0],
            [0.62 * hScale, 2.25 * hScale, 0.42 * hScale, 0.84 * hScale, 0.74 * hScale, 0.82 * hScale, 1],
            [-0.58 * hScale, 2.30 * hScale, -0.35 * hScale, 0.88 * hScale, 0.76 * hScale, 0.84 * hScale, 1],
            [0.12 * hScale, 3.15 * hScale, -0.15 * hScale, 0.82 * hScale, 0.70 * hScale, 0.80 * hScale, 2]
          ].forEach(function (cl) {
            instCanopies[cl[6]].push([tx + cl[0], groundY + cl[1], tz + cl[2], 0, (tIdx * 1.1) + cl[6], 0, cl[3], cl[4], cl[5]]);
          });
          builtTrees.push({ cx: Number(tx.toFixed(2)), cz: Number(tz.toFixed(2)) });
        });
        flushInstanced(civilGroup, trunkGeo, trunkMat, instTrunks, true, false);
        for (var cmi = 0; cmi < 3; cmi++) {
          var cm = flushInstanced(civilGroup, puffGeo, foliageMats[cmi], instCanopies[cmi], true, true);
          if (cm) cm.userData.isFoliage = true;
        }

        // 5) Realistic Industrial Auxiliary Buildings (Pitched Corrugated Roofs, Roller Shutter Doors, Louvers, Admin Canopy & Solar PV)
        var glassMat = isLitShift
          ? new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb347, emissiveIntensity: isNight ? 1.32 : 0.90, roughness: 0.22, metalness: 0.14, clippingPlanes: planes })
          : new THREE.MeshStandardMaterial({ color: sLight ? 0x1e3a5f : 0x0f2744, roughness: 0.14, metalness: 0.78, clippingPlanes: planes });
        var shutterMat = new THREE.MeshStandardMaterial({ color: sLight ? 0x94a3b8 : 0x64748b, map: tex.roof, roughness: 0.55, metalness: 0.45, clippingPlanes: planes });
        var solarMat = new THREE.MeshStandardMaterial({ color: 0x0f2b5c, roughness: 0.18, metalness: 0.72, clippingPlanes: planes });
        (currentBp.auxBuildings || []).forEach(function (bld) {
          var bw = Math.max(2.2, bld.w * sx);
          var bh = Math.max(2.0, bld.h * sz);
          var bcx = wx(bld.x + bld.w * 0.5);
          var bcz = wz(bld.y + bld.h * 0.5);
          var rec = { id: bld.id, code: bld.code, kind: bld.kind, label: bld.label, cx: Number(bcx.toFixed(2)), cz: Number(bcz.toFixed(2)), w: Number(bw.toFixed(2)), h: Number(bh.toFixed(2)) };
          placedAuxByKind[bld.kind] = rec;
          builtAuxBuildings.push(rec);

          if (bld.kind === "pond") {
            // Sloped trapezoidal concrete-lined emergency/polishing pond + perimeter safety rail + animated water
            var dike = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.95, bh), slabMat);
            dike.position.set(bcx, groundY + 0.46, bcz);
            dike.castShadow = true; dike.receiveShadow = true;
            civilGroup.add(dike);
            var innerRim = new THREE.Mesh(new THREE.BoxGeometry(Math.max(1.4, bw - 0.55), 0.14, Math.max(1.4, bh - 0.55)), curbMat);
            innerRim.position.set(bcx, groundY + 0.92, bcz);
            civilGroup.add(innerRim);
            var pondWater = new THREE.Mesh(
              new THREE.BoxGeometry(Math.max(1.2, bw - 0.85), 0.78, Math.max(1.2, bh - 0.85)),
              new THREE.MeshStandardMaterial({ color: 0x0d9488, map: tex.water, roughness: 0.18, metalness: 0.08, transparent: true, opacity: 0.88, clippingPlanes: planes })
            );
            pondWater.position.set(bcx, groundY + 0.62, bcz);
            pondWater.receiveShadow = true;
            processGroup.add(pondWater);
            addRectHandrail(civilGroup, bcx, bcz, bw - 0.1, bh - 0.1, groundY + 0.95);
            var pSp = makeTankSprite(THREE, bld.code, bld.label, sLight);
            pSp.position.set(bcx, groundY + 2.6, bcz);
            civilGroup.add(pSp);
          } else if (bld.kind === "admin") {
            // Modern Admin & Lab Building: concrete plinth, plaster facade, curtain glass, entrance canopy, rooftop HVAC + Solar PV!
            var aH = 4.6;
            var aPlinth = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.7, 0.28, bh + 0.7), slabMat);
            aPlinth.position.set(bcx, groundY + 0.14, bcz); aPlinth.receiveShadow = true; civilGroup.add(aPlinth);
            var aBody = new THREE.Mesh(
              new THREE.BoxGeometry(bw, aH, bh),
              new THREE.MeshStandardMaterial({ color: sLight ? 0xf4f6f8 : 0x94a3b8, map: tex.concrete, roughness: 0.74, metalness: 0.04, clippingPlanes: planes })
            );
            aBody.position.set(bcx, groundY + 0.28 + aH * 0.5, bcz); aBody.castShadow = true; aBody.receiveShadow = true; civilGroup.add(aBody);
            // Architectural blue parapet trim + recessed roof deck
            var aTrim = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.30, 0.44, bh + 0.30), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.45, clippingPlanes: planes }));
            aTrim.position.set(bcx, groundY + 0.28 + aH + 0.16, bcz); aTrim.castShadow = true; civilGroup.add(aTrim);
            // Two rows of office curtain glass windows
            [0.34, 0.72].forEach(function (wf) {
              var winF = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.80, 0.92, bh + 0.06), glassMat);
              winF.position.set(bcx, groundY + 0.28 + aH * wf, bcz); civilGroup.add(winF);
              var winS = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.06, 0.92, bh * 0.68), glassMat);
              winS.position.set(bcx, groundY + 0.28 + aH * wf, bcz); civilGroup.add(winS);
            });
            // Cantilevered front entrance canopy
            var canopy = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.44, 0.16, 1.05), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4, metalness: 0.3, clippingPlanes: planes }));
            canopy.position.set(bcx, groundY + 2.45, bcz + bh * 0.5 + 0.50); canopy.castShadow = true; civilGroup.add(canopy);
            nightLampList.push({ x: bcx, y: groundY + 2.34, z: bcz + bh * 0.5 + 0.65, groundY: groundY + 0.16, kind: "porch" });
            // Rooftop Solar PV Panel Array + HVAC Chiller Box
            for (var spIdx = -1; spIdx <= 1; spIdx += 2) {
              var pv = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.38, 0.08, bh * 0.54), solarMat);
              pv.position.set(bcx + spIdx * bw * 0.22, groundY + 0.28 + aH + 0.62, bcz - 0.2);
              pv.rotation.x = 0.22; pv.castShadow = true; civilGroup.add(pv);
            }
            var bSpA = makeTankSprite(THREE, bld.code, bld.label, sLight);
            bSpA.position.set(bcx, groundY + aH + 1.85, bcz); civilGroup.add(bSpA);
          } else {
            // Industrial Utility House (NH-02 Blower, NH-03 Chemical, NH-04 Dewatering):
            // Concrete dado wall + light cladding + Pitched Corrugated Gable Roof + Roller Shutter Door + Louvers!
            var uH = 3.8;
            var uPlinth = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.6, 0.26, bh + 0.6), slabMat);
            uPlinth.position.set(bcx, groundY + 0.13, bcz); uPlinth.receiveShadow = true; civilGroup.add(uPlinth);
            // Lower reinforced concrete dado wall (h = 1.4m)
            var dado = new THREE.Mesh(
              new THREE.BoxGeometry(bw, 1.45, bh),
              new THREE.MeshStandardMaterial({ color: sLight ? 0xcbd2d9 : 0x6b7280, map: tex.concrete, roughness: 0.88, clippingPlanes: planes })
            );
            dado.position.set(bcx, groundY + 0.26 + 0.725, bcz); dado.castShadow = true; dado.receiveShadow = true; civilGroup.add(dado);
            // Upper industrial insulated wall panel
            var upperWall = new THREE.Mesh(
              new THREE.BoxGeometry(bw - 0.04, uH - 1.45, bh - 0.04),
              new THREE.MeshStandardMaterial({ color: sLight ? 0xeef2f6 : 0x8492a6, roughness: 0.62, metalness: 0.12, clippingPlanes: planes })
            );
            upperWall.position.set(bcx, groundY + 0.26 + 1.45 + (uH - 1.45) * 0.5, bcz); upperWall.castShadow = true; upperWall.receiveShadow = true; civilGroup.add(upperWall);
            // Pitched 2-Slope Corrugated Metal Gable Roof
            var roofTint = bld.kind === "blower" ? 0x475569 : bld.kind === "chem" ? 0xb45309 : 0x7c2d12;
            var roofMat = new THREE.MeshStandardMaterial({ color: roofTint, map: tex.roof, roughness: 0.48, metalness: 0.38, clippingPlanes: planes });
            var slopeW = Math.hypot(bh * 0.54, 0.95);
            var roofAng = Math.atan2(0.95, bh * 0.54);
            [-1, 1].forEach(function (side) {
              var slp = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.55, 0.12, slopeW), roofMat);
              slp.position.set(bcx, groundY + 0.26 + uH + 0.44, bcz + side * bh * 0.26);
              slp.rotation.x = side * roofAng;
              slp.castShadow = true; slp.receiveShadow = true;
              civilGroup.add(slp);
            });
            // Roller shutter industrial door on front face (+Z)
            var doorW = Math.min(2.6, bw * 0.42);
            var door = new THREE.Mesh(new THREE.BoxGeometry(doorW, 2.45, 0.10), shutterMat);
            door.position.set(bcx - bw * 0.16, groundY + 0.26 + 1.225, bcz + bh * 0.5 + 0.02);
            civilGroup.add(door);
            // Doorway bulkhead sconce lamp above roller door
            var sconce = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: isLitShift ? 0xfff3b0 : 0xe2e8f0, clippingPlanes: planes }));
            sconce.position.set(bcx - bw * 0.16, groundY + 0.26 + 2.74, bcz + bh * 0.5 + 0.10);
            elecGroup.add(sconce);
            nightLampList.push({ x: bcx - bw * 0.16, y: groundY + 0.26 + 2.68, z: bcz + bh * 0.5 + 0.22, groundY: groundY + 0.14, kind: "porch" });
            // Industrial louver ventilation grille next to roller door
            var louver = new THREE.Mesh(new THREE.BoxGeometry(Math.min(1.6, bw * 0.26), 0.95, 0.10), glassMat);
            louver.position.set(bcx + bw * 0.24, groundY + 0.26 + 2.35, bcz + bh * 0.5 + 0.02);
            civilGroup.add(louver);
            var bSpU = makeTankSprite(THREE, bld.code, bld.label, sLight);
            bSpU.position.set(bcx, groundY + uH + 2.0, bcz); civilGroup.add(bSpU);
          }
        });
      } else {
        var slab = new THREE.Mesh(new THREE.BoxGeometry(L, 0.40, B), slabMat);
        slab.position.set(0, -D - 0.20, 0);
        slab.receiveShadow = true;
        civilGroup.add(slab);

        var monoOutline = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(L, D + 0.40, B)),
          new THREE.LineBasicMaterial({
            color: sLight ? 0x0284c7 : 0x38bdf8,
            transparent: true,
            opacity: sLight ? 0.65 : 0.55,
            clippingPlanes: planes
          })
        );
        monoOutline.position.set(0, -D * 0.5 - 0.20, 0);
        civilGroup.add(monoOutline);

        var blindMat = new THREE.MeshStandardMaterial({
          color: sLight ? 0xcbd5e1 : 0x132436,
          roughness: 0.95,
          metalness: 0.02,
          transparent: true,
          opacity: sLight ? 0.72 : 0.65,
          clippingPlanes: planes
        });
        var blindPad = new THREE.Mesh(new THREE.BoxGeometry(L + 0.36, 0.10, B + 0.36), blindMat);
        blindPad.position.set(0, -D - 0.45, 0);
        blindPad.receiveShadow = true;
        civilGroup.add(blindPad);

        // Finished Ground Grade Apron (±0.00m GL) & Concrete Service Road at realistic surface elevation (groundY)!
        // Fixes underground vehicle bug: in Underground/Semi-Buried, the road & service pickup stay at surface grade, NEVER 4.5m underground!
        var roadWMono = 3.2;
        var roadZMono = B * 0.5 + 4.3;
        var roadLenMono = L + 9.0;
        if (elevMode === "semi" || elevMode === "underground") {
          var apL = L + 11.0;
          var apNorth = B * 0.5 + 4.2; // World -Z extent (behind rear equipment yard)
          var apSouth = B * 0.5 + 7.2; // World +Z extent (past front service road)
          var apronShape = new THREE.Shape();
          // Shape y maps to world -z via rotation.x = -PI/2
          apronShape.moveTo(-apL * 0.5, -apSouth);
          apronShape.lineTo(apL * 0.5, -apSouth);
          apronShape.lineTo(apL * 0.5, apNorth);
          apronShape.lineTo(-apL * 0.5, apNorth);
          apronShape.closePath();
          var monoHole = new THREE.Path();
          monoHole.moveTo(-L * 0.5 - 0.06, -B * 0.5 - 0.06);
          monoHole.lineTo(-L * 0.5 - 0.06, B * 0.5 + 0.06);
          monoHole.lineTo(L * 0.5 + 0.06, B * 0.5 + 0.06);
          monoHole.lineTo(L * 0.5 + 0.06, -B * 0.5 - 0.06);
          monoHole.closePath();
          apronShape.holes.push(monoHole);
          var apronMat = new THREE.MeshStandardMaterial({
            color: sLight ? (isWet ? 0x6b8e63 : 0x7ca572) : (isNight ? 0x1a3622 : 0x2a5234),
            roughness: isWet ? 0.58 : 0.92,
            metalness: 0.0,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: elevMode === "underground" ? 0.78 : 0.90,
            clippingPlanes: planes
          });
          var apronMesh = new THREE.Mesh(new THREE.ShapeGeometry(apronShape), apronMat);
          apronMesh.rotation.x = -Math.PI * 0.5;
          apronMesh.position.y = groundY;
          apronMesh.receiveShadow = true;
          civilGroup.add(apronMesh);

          // Crisp ±0.00m GL ground grade outline + floating label
          var apCenterZ = (apSouth - apNorth) * 0.5;
          var glOutline = new THREE.LineSegments(
            new THREE.EdgesGeometry(new THREE.BoxGeometry(apL, 0.06, apNorth + apSouth)),
            new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.65, clippingPlanes: planes })
          );
          glOutline.position.set(0, groundY + 0.02, apCenterZ);
          civilGroup.add(glOutline);
          var glTag = makeDimSprite(THREE, isVi() ? "±0.00m Mặt đất (GL)" : "±0.00m Ground (GL)", "site_ok", sLight);
          glTag.scale.set(3.4, 0.62, 1);
          glTag.position.set(apL * 0.5 - 3.0, groundY + 0.68, apSouth - 1.0);
          civilGroup.add(glTag);
        }
        // Surface concrete service approach road in front of monolith at groundY
        var mRoad = new THREE.Mesh(new THREE.BoxGeometry(roadLenMono, 0.12, roadWMono), roadMat);
        mRoad.position.set(0, groundY + 0.03, roadZMono);
        mRoad.receiveShadow = true;
        civilGroup.add(mRoad);
        [-roadWMono * 0.5 - 0.08, roadWMono * 0.5 + 0.08].forEach(function (cOffM) {
          var mCurb = new THREE.Mesh(new THREE.BoxGeometry(roadLenMono, 0.16, 0.14), curbMat);
          mCurb.position.set(0, groundY + 0.06, roadZMono + cOffM);
          mCurb.receiveShadow = true;
          civilGroup.add(mCurb);
        });
        for (var mdx = -roadLenMono * 0.44; mdx < roadLenMono * 0.44; mdx += 3.2) {
          instStripes.push([mdx, groundY + 0.10, roadZMono, 0, 0, 0, 1.5, 0.02, 0.12]);
        }
        flushInstanced(civilGroup, new THREE.BoxGeometry(1, 1, 1), stripeMat, instStripes, false, false);

        // Above-ground / Semi-buried monolith perimeter safety handrail & access stair from groundY to top deck
        if (!currentBp.controlHouse) {
          addRectHandrail(civilGroup, 0, 0, L, B, 0.04);
        }
        if (0 - groundY >= 0.72) {
          addTankStaircase(civilGroup, -L * 0.25, B * 0.5, D, 1);
        }

        // 4 Industrial Perimeter Floodlight Masts standing cleanly on surface groundY!
        var mastTopY = Math.max(groundY + 5.2, 3.4);
        var mastH = Math.max(3.6, mastTopY - groundY);
        var mastCorners = [
          [-L * 0.5 - 0.55, -B * 0.5 - 0.55, 1, 1],
          [L * 0.5 + 0.55, -B * 0.5 - 0.55, -1, 1],
          [-L * 0.5 - 0.55, B * 0.5 + 0.55, 1, -1],
          [L * 0.5 + 0.55, B * 0.5 + 0.55, -1, -1]
        ];
        mastCorners.forEach(function (mc) {
          var mx = mc[0], mz = mc[1], inX = mc[2], inZ = mc[3];
          var mPole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, mastH, 6), galvRailMat);
          mPole.position.set(mx, groundY + mastH * 0.5, mz);
          mPole.castShadow = true;
          elecGroup.add(mPole);
          var mArm = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.07, 0.07), galvRailMat);
          mArm.position.set(mx + inX * 0.28, groundY + mastH - 0.06, mz + inZ * 0.28);
          mArm.rotation.y = Math.atan2(-inZ, inX);
          elecGroup.add(mArm);
          var hx = mx + inX * 0.52, hy = groundY + mastH - 0.14, hz = mz + inZ * 0.52;
          var mHead = new THREE.Mesh(
            new THREE.BoxGeometry(0.36, 0.12, 0.24),
            new THREE.MeshBasicMaterial({ color: isLitShift ? 0xfff3b0 : 0xe2e8f0, clippingPlanes: planes })
          );
          mHead.position.set(hx, hy, hz);
          elecGroup.add(mHead);
          nightLampList.push({ x: hx, y: hy - 0.06, z: hz, groundY: Math.max(groundY + 0.05, 0.05), kind: "mast" });
        });
      }

      // Authentic Poured-Concrete Wall & Walkway Coping Materials (Real texture + bump + soft shadow!)
      var wallMat = new THREE.MeshStandardMaterial({
        color: sLight ? 0xf2f4f6 : (isNight ? 0x8f9ba8 : 0xb4bec8),
        map: tex.concrete,
        bumpMap: tex.concreteBump,
        bumpScale: 0.045,
        roughness: 0.88,
        metalness: 0.04,
        transparent: xray,
        opacity: xray ? (sLight ? 0.34 : 0.38) : 1.0,
        depthWrite: !xray,
        clippingPlanes: planes,
        clipShadows: true
      });
      var copingMat = new THREE.MeshStandardMaterial({
        color: sLight ? 0xdbe0e6 : (isNight ? 0x7b8794 : 0x94a3b8),
        map: tex.concrete,
        roughness: 0.78,
        metalness: 0.05,
        transparent: xray,
        opacity: xray ? 0.84 : 1.0,
        clippingPlanes: planes
      });
      var edgeMat = new THREE.LineBasicMaterial({
        color: sLight ? 0x334155 : 0x64748b,
        transparent: true,
        opacity: xray ? 0.68 : 0.35,
        clippingPlanes: planes
      });

      var bubbles = [];
      var mediaGroups = [];
      var tankMetas = [];
      var tankSprites = [];

      tanksArr.forEach(function (tk, idx) {
        var tw = Math.max(0.8, tk.w * sx);
        var th = Math.max(0.8, tk.h * sz);
        var cx = wx(tk.x + tk.w * 0.5);
        var cz = wz(tk.y + tk.h * 0.5);
        var tid = tk.id || tk.code || ("tk_" + idx);
        var innerW = Math.max(0.35, tw - 2 * tWall);
        var innerH = Math.max(0.35, th - 2 * tWall);
        var isCirc = tk.shape === "circle";
        var freeboard = tk.parentId === "sludge_hold" ? 0.65 : tk.parentId === "clar" ? 0.42 : 0.35;
        var waterH = Math.max(0.9, D - freeboard - (tk.hopper && !isCirc ? 0.75 : 0.08));
        var waterBottomY = -D + (tk.hopper && !isCirc ? 0.75 : 0.06);
        var tint = hexToInt(tankTintHex(tk), 0x0ea5e9);
        var waterMat = new THREE.MeshStandardMaterial({
          color: tint,
          map: tex.water,
          emissive: isNight ? tint : 0x000000,
          emissiveIntensity: isNight ? 0.24 : 0.0,
          roughness: 0.16,
          metalness: 0.08,
          transparent: true,
          opacity: xray ? (sLight ? 0.56 : 0.52) : (sLight ? 0.84 : 0.82),
          depthWrite: !xray,
          clippingPlanes: planes
        });
        var wMesh;

        if (isCirc) {
          var rOut = Math.max(1.2, Math.min(tw, th) * 0.5);
          var rIn = Math.max(0.5, rOut - tWall);
          // Chamfered Circular Concrete Foundation Plinth
          var circPad = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 0.38, rOut + 0.52, 0.34, 36), slabMat);
          circPad.position.set(cx, -D - 0.04, cz);
          circPad.receiveShadow = true; civilGroup.add(circPad);
          // Cylindrical Poured-Concrete Tank Shell (textured + bump + casts shadow!)
          var circWallMat = wallMat.clone();
          circWallMat.side = THREE.DoubleSide;
          var cylOuter = new THREE.Mesh(new THREE.CylinderGeometry(rOut, rOut, D, 36, 1, true), circWallMat);
          cylOuter.position.set(cx, -D * 0.5, cz);
          cylOuter.castShadow = !xray; cylOuter.receiveShadow = true;
          civilGroup.add(cylOuter);
          // Exterior vertical concrete structural ribs around circular wall (every 45°)
          if (isDetached) {
            var cRibGeo = new THREE.BoxGeometry(0.24, D - 0.1, 0.24);
            for (var rbi = 0; rbi < 8; rbi++) {
              var ra = (rbi / 8) * Math.PI * 2;
              var rib = new THREE.Mesh(cRibGeo, copingMat);
              rib.position.set(cx + Math.cos(ra) * (rOut + 0.04), -D * 0.5, cz + Math.sin(ra) * (rOut + 0.04));
              rib.rotation.y = -ra;
              rib.castShadow = !xray; civilGroup.add(rib);
            }
          }
          // Thick overhanging concrete top coping walkway ring
          var copingRing = new THREE.Mesh(new THREE.RingGeometry(rIn - 0.06, rOut + 0.14, 36), copingMat);
          copingRing.rotation.x = -Math.PI * 0.5;
          copingRing.position.set(cx, 0.02, cz);
          copingRing.receiveShadow = true; civilGroup.add(copingRing);
          var copingLip = new THREE.Mesh(new THREE.CylinderGeometry(rOut + 0.14, rOut + 0.14, 0.14, 36, 1, true), copingMat);
          copingLip.position.set(cx, -0.04, cz); civilGroup.add(copingLip);

          // Galvanized perimeter safety handrail on circular tank coping!
          if (isDetached) {
            addCircleHandrail(civilGroup, cx, cz, rOut + 0.04, 0.03);
            if (tk.parentId === "clar" || tk.parentId === "uasb") {
              addTankStaircase(civilGroup, cx, cz + rOut, D, 1);
            }
          }

          // Circular process water body (with live caustic water texture)
          wMesh = new THREE.Mesh(new THREE.CylinderGeometry(rIn - 0.03, rIn - 0.03, waterH, 36), waterMat);
          wMesh.position.set(cx, waterBottomY + waterH * 0.5, cz);
          wMesh.receiveShadow = true;

          // Authentic Process Internals:
          var steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.34, metalness: 0.62, clippingPlanes: planes });
          if (tk.parentId === "clar" || tk.parentId === "sludge_hold") {
            // Inner concentric stainless steel V-notch effluent launder trough (máng tràn)
            var launder = new THREE.Mesh(new THREE.TorusGeometry(rIn - 0.28, 0.10, 8, 36), steelMat);
            launder.rotation.x = Math.PI * 0.5;
            launder.position.set(cx, waterBottomY + waterH + 0.04, cz);
            processGroup.add(launder);
            // Center steel stilling feedwell cylinder
            var feedwell = new THREE.Mesh(
              new THREE.CylinderGeometry(rIn * 0.22, rIn * 0.22, Math.min(2.2, D * 0.52), 20, 1, true),
              new THREE.MeshStandardMaterial({ color: 0x94a3b8, side: THREE.DoubleSide, roughness: 0.42, metalness: 0.5, clippingPlanes: planes })
            );
            feedwell.position.set(cx, -D * 0.28, cz);
            processGroup.add(feedwell);
            // Full Steel Grating Diametric Scraper Bridge + Twin Safety Handrails + Drive Motor
            var bridgeGrp = new THREE.Group();
            var bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(rOut * 2.08, 0.16, 0.88), steelMat);
            bridgeDeck.position.set(0, 0.20, 0); bridgeDeck.castShadow = true; bridgeGrp.add(bridgeDeck);
            [-0.40, 0.40].forEach(function (bz) {
              var bRailTop = new THREE.Mesh(new THREE.BoxGeometry(rOut * 2.04, 0.045, 0.045), safetyYellowMat);
              bRailTop.position.set(0, 1.18, bz); bridgeGrp.add(bRailTop);
              var bRailMid = new THREE.Mesh(new THREE.BoxGeometry(rOut * 2.04, 0.038, 0.038), galvRailMat);
              bRailMid.position.set(0, 0.70, bz); bridgeGrp.add(bRailMid);
              for (var bx = -rOut * 0.92; bx <= rOut * 0.94; bx += Math.max(1.5, rOut * 0.46)) {
                var bp = new THREE.Mesh(postGeo, galvRailMat);
                bp.position.set(bx, 0.68, bz); bridgeGrp.add(bp);
              }
            });
            var driveBox = new THREE.Mesh(
              new THREE.CylinderGeometry(0.45, 0.52, 0.72, 14),
              new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.32, metalness: 0.52, clippingPlanes: planes })
            );
            driveBox.position.set(0, 0.64, 0); driveBox.castShadow = true; bridgeGrp.add(driveBox);
            bridgeGrp.position.set(cx, 0, cz);
            civilGroup.add(bridgeGrp);
            // Rotating submerged steel scraper truss arms (animated smoothly in animate()!)
            var scrapGrp = new THREE.Group();
            var scrapShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, D - 0.3, 10), steelMat);
            scrapShaft.position.set(0, -D * 0.5, 0); scrapGrp.add(scrapShaft);
            var scrapArm = new THREE.Mesh(new THREE.BoxGeometry(rIn * 1.82, 0.14, 0.14), steelMat);
            scrapArm.position.set(0, waterBottomY + waterH - 0.16, 0); scrapGrp.add(scrapArm);
            var scumBlade = new THREE.Mesh(new THREE.BoxGeometry(rIn * 0.90, 0.24, 0.06), safetyYellowMat);
            scumBlade.position.set(rIn * 0.45, waterBottomY + waterH - 0.04, 0.08); scrapGrp.add(scumBlade);
            scrapGrp.position.set(cx, 0, cz);
            processGroup.add(scrapGrp);
            scrapers.push(scrapGrp);
          } else if (tk.parentId === "uasb") {
            var glsCone = new THREE.Mesh(
              new THREE.ConeGeometry(rIn * 0.78, 1.45, 28),
              new THREE.MeshStandardMaterial({ color: 0xd97706, map: tex.roof, roughness: 0.42, metalness: 0.45, clippingPlanes: planes })
            );
            glsCone.position.set(cx, 0.62, cz); glsCone.castShadow = true; processGroup.add(glsCone);
            var gasRiser = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.2, 12), steelMat);
            gasRiser.position.set(cx, 1.85, cz); gasRiser.castShadow = true; processGroup.add(gasRiser);
            // Warm glowing biogas flare pilot tip
            var flareTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 10), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9, clippingPlanes: planes }));
            flareTip.position.set(cx, 3.12, cz); processGroup.add(flareTip);
            nightFlareList.push({ x: cx, y: 3.22, z: cz });
          }
        } else {
          if (isDetached) {
            var indPad = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.65, 0.34, th + 0.65), slabMat);
            indPad.position.set(cx, -D - 0.04, cz);
            indPad.receiveShadow = true; civilGroup.add(indPad);
          }
          // 4 Textured Poured-Concrete RC Walls + Overhanging Coping Rim + Structural Buttress Ribs
          [
            [tw, D, tWall, cx, -D * 0.5, cz - th * 0.5 + tWall * 0.5],
            [tw, D, tWall, cx, -D * 0.5, cz + th * 0.5 - tWall * 0.5],
            [tWall, D, innerH, cx - tw * 0.5 + tWall * 0.5, -D * 0.5, cz],
            [tWall, D, innerH, cx + tw * 0.5 - tWall * 0.5, -D * 0.5, cz]
          ].forEach(function (d) {
            var m = new THREE.Mesh(new THREE.BoxGeometry(d[0], d[1], d[2]), wallMat);
            m.position.set(d[3], d[4], d[5]);
            m.castShadow = !xray; m.receiveShadow = true;
            civilGroup.add(m);
            var cap = new THREE.Mesh(new THREE.BoxGeometry(d[0] + 0.10, 0.12, d[2] + 0.10), copingMat);
            cap.position.set(d[3], 0.01, d[5]);
            cap.castShadow = !xray; cap.receiveShadow = true;
            civilGroup.add(cap);
          });

          // Exterior concrete structural stiffening ribs + Galvanized Handrails + Access Staircase on detached tanks
          if (isDetached) {
            var nRibX = Math.max(1, Math.floor(tw / 4.2));
            for (var rxi = 1; rxi <= nRibX; rxi++) {
              var rxPos = cx - tw * 0.5 + (rxi / (nRibX + 1)) * tw;
              instRibs.push([rxPos, -D * 0.5, cz - th * 0.5 - 0.06, 0, 0, 0, 0.24, D - 0.1, 0.24]);
              instRibs.push([rxPos, -D * 0.5, cz + th * 0.5 + 0.06, 0, 0, 0, 0.24, D - 0.1, 0.24]);
            }
            addRectHandrail(civilGroup, cx, cz, tw, th, 0.07);
            if (tk.parentId === "bio" || tk.parentId === "eq") {
              addTankStaircase(civilGroup, cx, cz + th * 0.5, D, 1);
            }
          }

          // Subtle civil CAD edge line
          var outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(tw, D, th)), edgeMat);
          outline.position.set(cx, -D * 0.5, cz);
          civilGroup.add(outline);

          // Serpentine concrete baffle walls inside Disinfection (TK-09)
          if (tk.parentId === "disinf" && innerW > 2.2) {
            for (var bfi = 1; bfi <= 2; bfi++) {
              var bx = cx - innerW * 0.5 + (bfi / 3) * innerW;
              var baf = new THREE.Mesh(new THREE.BoxGeometry(0.16, D - 0.2, innerH * 0.74), copingMat);
              baf.position.set(bx, -D * 0.5 - 0.05, cz + (bfi % 2 === 1 ? -innerH * 0.12 : innerH * 0.12));
              civilGroup.add(baf);
            }
          }

          // Submersible Mixer Hoist Davit Crane on Anoxic / Coag tanks
          if (isDetached && (tk.parentId === "anoxic" || tk.parentId === "coag")) {
            var davPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.9, 8), galvRailMat);
            davPost.position.set(cx - tw * 0.36, 0.95, cz - th * 0.44); civilGroup.add(davPost);
            var davArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.15), safetyYellowMat);
            davArm.position.set(cx - tw * 0.36, 1.88, cz - th * 0.44 + 0.52); civilGroup.add(davArm);
          }

          wMesh = new THREE.Mesh(new THREE.BoxGeometry(innerW, waterH, innerH), waterMat);
          wMesh.position.set(cx, waterBottomY + waterH * 0.5, cz);
          wMesh.receiveShadow = true;
        }

        // White Surface Aeration Foam/Boil Patches on Bio/EQ/DAF water surface (pulsing gently in animate()!)
        if (tk.parentId === "bio" || tk.parentId === "mbbr" || tk.parentId === "eq" || tk.parentId === "daf") {
          var fMat = new THREE.MeshBasicMaterial({
            color: tk.parentId === "eq" ? 0xfef3c7 : 0xf0f9ff,
            transparent: true,
            opacity: 0.48,
            clippingPlanes: planes
          });
          var fRows = Math.max(2, Math.min(4, Math.round(innerW / 2.8)));
          for (var fi = 0; fi < fRows; fi++) {
            var fStrip = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.6, innerW / (fRows + 1.2)), 0.04, Math.max(0.6, innerH * 0.68)), fMat);
            fStrip.position.set(cx - innerW * 0.32 + (fRows > 1 ? (fi / (fRows - 1)) * innerW * 0.64 : 0), waterBottomY + waterH + 0.03, cz);
            fStrip.userData = { phase: fi * 1.3 + idx };
            processGroup.add(fStrip);
            foamPatches.push(fStrip);
          }
        }

        var meta = {
          id: tid,
          tk: tk,
          cx: cx,
          cz: cz,
          tw: tw,
          th: th,
          innerW: innerW,
          innerH: innerH,
          tWall: tWall,
          D: D,
          waterH: waterH,
          waterBottomY: waterBottomY,
          freeboard: freeboard,
          shape: isCirc ? "circle" : "rect"
        };
        wMesh.userData.tankMeta = meta;
        processGroup.add(wMesh);
        pickables.push(wMesh);
        tankMetas.push(meta);

        // 30° Concrete Hopper (Civil, rectangular tanks only)
        if (!isCirc && (tk.hopper || tk.parentId === "coag")) {
          var hopR = Math.min(innerW, innerH) * 0.48;
          var hopGeo = new THREE.CylinderGeometry(hopR, hopR * 0.22, 0.85, 4);
          var hop = new THREE.Mesh(
            hopGeo,
            new THREE.MeshStandardMaterial({
              color: isLight ? 0x64748b : 0x334e68,
              roughness: 0.82,
              transparent: true,
              opacity: xray ? 0.74 : 0.95,
              clippingPlanes: planes
            })
          );
          hop.rotation.y = Math.PI * 0.25;
          hop.position.set(cx, -D + 0.43, cz);
          civilGroup.add(hop);
        }

        // Animated Rising Aeration Bubbles (collected into 1 single THREE.Points draw call!)
        if (tk.parentId === "bio" || tk.parentId === "mbbr" || tk.parentId === "eq" || tk.parentId === "daf") {
          var bCount = Math.min(18, Math.max(6, Math.round(innerW * innerH * 0.6)));
          var y0 = -D + 0.25;
          var y1 = waterBottomY + waterH - 0.1;
          for (var i = 0; i < bCount; i++) {
            bubbles.push({
              x: cx + (Math.random() - 0.5) * Math.max(0.4, innerW - 0.4),
              y: y0 + Math.random() * Math.max(0.5, y1 - y0),
              z: cz + (Math.random() - 0.5) * Math.max(0.4, innerH - 0.4),
              y0: y0,
              y1: y1,
              speed: 0.9 + Math.random() * 1.1
            });
          }
        }

        // MBBR Floating Media Carriers (1 InstancedMesh draw call per tank!)
        if (tk.parentId === "bio" || tk.parentId === "mbbr") {
          var mGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.08, 5);
          var mMat = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.4, clippingPlanes: planes });
          var mInst = new THREE.InstancedMesh(mGeo, mMat, 14);
          for (var k = 0; k < 14; k++) {
            _dummy.position.set(
              (Math.random() - 0.5) * Math.max(0.4, innerW - 0.7),
              (Math.random() - 0.5) * Math.max(0.4, waterH * 0.5),
              (Math.random() - 0.5) * Math.max(0.4, innerH - 0.7)
            );
            _dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0);
            _dummy.scale.set(1, 1, 1);
            _dummy.updateMatrix();
            mInst.setMatrixAt(k, _dummy.matrix);
          }
          mInst.instanceMatrix.needsUpdate = true;
          mInst.position.set(cx, waterBottomY + waterH * 0.55, cz);
          processGroup.add(mInst);
          mediaGroups.push(mInst);
        }

        // Floating Tank Code Label Sprite (Process)
        if (!/_t[12]$/.test(tk.id || "")) {
          var sp = makeTankSprite(THREE, tk.code, localizeTankName(tk), sLight);
          sp.position.set(cx, 0.85, cz);
          processGroup.add(sp);
          tankSprites.push({ id: tid, sprite: sp });
        }
      });

      // Above-Deck Control / Blower House (Civil) — or anchor Blower/MCC to Detached NH-02!
      var roofGroup = null;
      var blowerAnchor = (isDetached && placedAuxByKind.blower)
        ? { x: placedAuxByKind.blower.cx, z: placedAuxByKind.blower.cz }
        : { x: -L * 0.34, z: -B * 0.25 };
      if (currentBp.controlHouse) {
        var ch = currentBp.controlHouse;
        roofGroup = new THREE.Group();
        var chW = Math.max(2, ch.w * sx);
        var chH = Math.max(2, ch.h * sz);
        var rcx = wx(ch.x + ch.w * 0.5);
        var rcz = wz(ch.y + ch.h * 0.5);
        blowerAnchor = { x: rcx, z: rcz };
        var houseMat = new THREE.MeshStandardMaterial({
          color: sLight ? 0xe2e8f0 : (isNight ? 0x334155 : 0x1e3a5f),
          roughness: 0.65,
          transparent: true,
          opacity: xray ? 0.34 : 0.88,
          clippingPlanes: planes
        });
        var house = new THREE.Mesh(new THREE.BoxGeometry(chW, 2.6, chH), houseMat);
        house.position.set(rcx, 1.3, rcz);
        roofGroup.add(house);
        // Operator room architectural strip windows (warm glowing night shift at dusk/night!)
        var chWinMat = isLitShift
          ? new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb347, emissiveIntensity: isNight ? 1.35 : 0.92, roughness: 0.22, metalness: 0.12, clippingPlanes: planes })
          : new THREE.MeshStandardMaterial({ color: sLight ? 0x1e3a5f : 0x0f2744, roughness: 0.14, metalness: 0.78, clippingPlanes: planes });
        var chWinF = new THREE.Mesh(new THREE.BoxGeometry(chW * 0.72, 0.76, chH + 0.05), chWinMat);
        chWinF.position.set(rcx, 1.55, rcz);
        roofGroup.add(chWinF);
        var chWinS = new THREE.Mesh(new THREE.BoxGeometry(chW + 0.05, 0.76, chH * 0.62), chWinMat);
        chWinS.position.set(rcx, 1.55, rcz);
        roofGroup.add(chWinS);
        var hEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(chW, 2.6, chH)),
          new THREE.LineBasicMaterial({ color: sLight ? 0x0284c7 : 0x7dd3fc, clippingPlanes: planes })
        );
        hEdges.position.copy(house.position);
        roofGroup.add(hEdges);
        var roofLbl = makeDimSprite(THREE, "🏠 " + T().roofHouseLbl, "overall", sLight);
        roofLbl.scale.set(4.6, 0.96, 1);
        roofLbl.position.set(rcx, 3.05, rcz);
        roofGroup.add(roofLbl);
        roofGroup.position.y = roofLifted ? 3.5 : 0;
        civilGroup.add(roofGroup);
      }

      // Main Process Flow Ribbon (Process)
      if (currentBp.flowPath && currentBp.flowPath.length >= 2) {
        var pts = currentBp.flowPath.map(function (p) { return new THREE.Vector3(wx(p.x), -0.18, wz(p.y)); });
        var curve = new THREE.CatmullRomCurve3(pts);
        var tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, Math.max(24, pts.length * 8), 0.11, 8, false),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: isNight ? 0.92 : 0.45, clippingPlanes: planes })
        );
        processGroup.add(tube);
      }

      // ── LAYER 04: M&E PIPING & AUXILIARY SKIDS (OC-101 Khử mùi, CH-201 Clorin, BL-201 Roots Blower, P-101 Tsurumi EQ, DF-201 Diffusers, SD-301 Volute Press) ──
      var sTxt = T();
      var oem3d = null;
      try {
        if (window.WaterTechEquipCatalog && typeof window.WaterTechEquipCatalog.selectPlantEquipment === "function") {
          var qEl3d = document.getElementById("slQ");
          var khEl3d = document.getElementById("slKh");
          var lastE = window.__LAST_ENG__ || {};
          oem3d = window.WaterTechEquipCatalog.selectPlantEquipment({
            flow_m3d: Number((qEl3d && qEl3d.value) || lastE.flow_m3d || 500),
            peak_factor: Number((khEl3d && khEl3d.value) || 1.8),
            plant_h: D,
            plant_l: L,
            plant_b: B,
            bio_mode: (lastE.bio_mode || (currentBp && currentBp.bioMode) || "MBBR"),
            air_nm3_h: lastE.airNm3h || 0
          });
        }
      } catch (_) {}
      var oi3d = (oem3d && oem3d.items) ? oem3d.items : null;

      function findMeta(pred) {
        for (var mi = 0; mi < tankMetas.length; mi++) {
          if (pred(tankMetas[mi])) return tankMetas[mi];
        }
        return null;
      }
      var screenMeta = findMeta(function (m) { return m.tk.parentId === "screen" || m.tk.code === "TK-01"; });
      var eqMeta = findMeta(function (m) { return m.tk.parentId === "eq" || m.tk.code === "TK-02"; });
      var bioMeta = findMeta(function (m) { return m.tk.parentId === "bio" || m.tk.parentId === "mbbr" || m.tk.code === "TK-06"; });
      var disinfMeta = findMeta(function (m) { return m.tk.parentId === "disinf" || m.tk.code === "TK-09"; });
      var sludgeMeta = findMeta(function (m) { return m.tk.parentId === "sludge_hold" || m.tk.code === "TK-10"; });

      var padMat = new THREE.MeshStandardMaterial({ color: sLight ? 0x94a3b8 : 0x334155, roughness: 0.85, clippingPlanes: planes });
      var ssMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.72, clippingPlanes: planes });
      var motorDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55, clippingPlanes: planes });
      function addPipeSegment(targetGroup, p1, p2, radius, colorHex) {
        var v1 = new THREE.Vector3(p1[0], p1[1], p1[2]);
        var v2 = new THREE.Vector3(p2[0], p2[1], p2[2]);
        var len = v1.distanceTo(v2);
        if (len < 0.05) return;
        var mid = v1.clone().add(v2).multiplyScalar(0.5);
        var cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius, len, 8),
          new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35, metalness: 0.25, clippingPlanes: planes })
        );
        cyl.position.copy(mid);
        cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
        targetGroup.add(cyl);
      }

      // 1) OC-101 · Odor Control Scrubber (Tháp khử mùi than hoạt tính / Biofilter FRP + quạt hút + ống thu khí mùi)
      var skidBaseY = groundY;
      var ocX = isDetached
        ? ((screenMeta || eqMeta) ? (screenMeta || eqMeta).cx : -L * 0.28)
        : (L * 0.5 - 1.4);
      var ocZ = isDetached
        ? ((screenMeta || eqMeta) ? ((screenMeta || eqMeta).cz - (screenMeta || eqMeta).th * 0.5 - 1.55) : (-B * 0.5 + 3.2))
        : (-B * 0.5 - 1.55);
      var ocBaseY = skidBaseY;
      var ocPad = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 2.0), padMat);
      ocPad.position.set(ocX, ocBaseY + 0.11, ocZ);
      meGroup.add(ocPad);
      var ocTower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.66, 2.55, 20),
        new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.32, metalness: 0.15, clippingPlanes: planes })
      );
      ocTower.position.set(ocX - 0.15, ocBaseY + 1.48, ocZ);
      meGroup.add(ocTower);
      var ocCone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.62, 0.45, 16),
        new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.35, clippingPlanes: planes })
      );
      ocCone.position.set(ocX - 0.15, ocBaseY + 2.98, ocZ);
      meGroup.add(ocCone);
      var ocStack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.22, 1.55, 14),
        new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.3, clippingPlanes: planes })
      );
      ocStack.position.set(ocX - 0.15, ocBaseY + 3.92, ocZ);
      meGroup.add(ocStack);
      // Centrifugal Exhaust Fan next to scrubber
      var ocFan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.32, 14),
        new THREE.MeshStandardMaterial({ color: 0x9333ea, roughness: 0.4, metalness: 0.35, clippingPlanes: planes })
      );
      ocFan.rotation.x = Math.PI * 0.5;
      ocFan.position.set(ocX + 0.72, ocBaseY + 0.65, ocZ);
      meGroup.add(ocFan);
      // Purple Odor Suction Ductwork collecting from TK-01, TK-02, TK-10
      var odorSources = [screenMeta, eqMeta, sludgeMeta].filter(Boolean);
      odorSources.forEach(function (src) {
        addPipeSegment(meGroup, [src.cx, -0.02, src.cz], [src.cx, 0.46, src.cz], 0.085, 0xa855f7);
        addPipeSegment(meGroup, [src.cx, 0.46, src.cz], [src.cx, 0.46, ocZ + 0.55], 0.085, 0xa855f7);
        addPipeSegment(meGroup, [src.cx, 0.46, ocZ + 0.55], [ocX + 0.72, 0.46, ocZ + 0.55], 0.095, 0xa855f7);
      });
      addPipeSegment(meGroup, [ocX + 0.72, 0.46, ocZ + 0.55], [ocX + 0.72, ocBaseY + 0.65, ocZ], 0.095, 0xa855f7);
      addPipeSegment(meGroup, [ocX + 0.72, ocBaseY + 0.65, ocZ], [ocX - 0.15, ocBaseY + 0.85, ocZ], 0.095, 0xa855f7);
      var ocTitleTxt = oi3d ? ("🌬️ OC-101 · " + oi3d.odor_control.model.model) : ("🌬️ " + sTxt.ocLbl);
      var ocSp = makeDimSprite(THREE, ocTitleTxt, "water", sLight);
      ocSp.scale.set(3.5, 0.66, 1);
      ocSp.position.set(ocX, ocBaseY + 5.1, ocZ);
      meGroup.add(ocSp);

      // 2) CH-201 · Chlorine (NaOCl) & Chemical Dosing Skid (OBL / ProMinent / Seko + 2 PE Tanks + Top Mixers)
      var chX = (isDetached && placedAuxByKind.chem)
        ? placedAuxByKind.chem.cx
        : (disinfMeta ? Math.max(-L * 0.42, Math.min(L * 0.42, disinfMeta.cx)) : (L * 0.25));
      var chZ = (isDetached && placedAuxByKind.chem)
        ? (placedAuxByKind.chem.cz - placedAuxByKind.chem.h * 0.5 - 1.15)
        : (B * 0.5 + 1.25);
      var bund = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 0.22, 1.6),
        new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.6, clippingPlanes: planes })
      );
      bund.position.set(chX, skidBaseY + 0.11, chZ);
      meGroup.add(bund);
      // Tank 1: NaOCl 10% (bright emerald-lime PE tank) + top vertical mixer
      var clTank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.46, 1.48, 18),
        new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.28, transparent: true, opacity: 0.88, clippingPlanes: planes })
      );
      clTank.position.set(chX - 0.68, skidBaseY + 0.96, chZ);
      meGroup.add(clTank);
      var clMix = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 10), motorDarkMat);
      clMix.position.set(chX - 0.68, skidBaseY + 1.82, chZ);
      meGroup.add(clMix);
      // Tank 2: PAC / Polymer / NaHCO3 (amber PE tank) + top vertical mixer
      var chemTank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.40, 0.42, 1.34, 18),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.30, transparent: true, opacity: 0.88, clippingPlanes: planes })
      );
      chemTank.position.set(chX + 0.26, skidBaseY + 0.89, chZ);
      meGroup.add(chemTank);
      var chemMix = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.26, 10), motorDarkMat);
      chemMix.position.set(chX + 0.26, skidBaseY + 1.68, chZ);
      meGroup.add(chemMix);
      // Metering Dosing Pumps Shelf (4 miniature OBL/ProMinent diaphragm pump heads)
      var pumpShelf = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 1.16), ssMat);
      pumpShelf.position.set(chX + 1.02, skidBaseY + 0.46, chZ);
      meGroup.add(pumpShelf);
      var doseCol = (oi3d && oi3d.dosing_pump.model.brand === "ProMinent") ? 0x0284c7 : 0xdc2626;
      var doseMat = new THREE.MeshStandardMaterial({ color: doseCol, roughness: 0.35, metalness: 0.35, clippingPlanes: planes });
      [-0.36, -0.12, 0.12, 0.36].forEach(function (dz) {
        var dp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.16), doseMat);
        dp.position.set(chX + 1.02, skidBaseY + 0.62, chZ + dz);
        meGroup.add(dp);
      });
      // Green dosing feed line from CH-201 straight into TK-09 Disinfection
      if (disinfMeta) {
        addPipeSegment(meGroup, [chX - 0.68, skidBaseY + 0.48, chZ], [disinfMeta.cx, skidBaseY + 0.48, chZ], 0.055, 0x84cc16);
        addPipeSegment(meGroup, [disinfMeta.cx, skidBaseY + 0.48, chZ], [disinfMeta.cx, 0.34, disinfMeta.cz], 0.055, 0x84cc16);
        addPipeSegment(meGroup, [disinfMeta.cx, 0.34, disinfMeta.cz], [disinfMeta.cx, -0.45, disinfMeta.cz], 0.055, 0x84cc16);
      }
      var chTitleTxt = oi3d ? ("🧪 CH-201 · 4× " + oi3d.dosing_pump.model.brand + " " + oi3d.dosing_pump.model.model) : ("🧪 " + sTxt.chLbl);
      var chSp = makeDimSprite(THREE, chTitleTxt, "site_ok", sLight);
      chSp.scale.set(3.8, 0.66, 1);
      chSp.position.set(chX, skidBaseY + 2.38, chZ);
      meGroup.add(chSp);

      // 3) BL-201 · Parametric 3D Roots Blower Skid (N+1: Longtech / Anlet / Kaeser) + Orange Air Manifold
      var blBrand = oi3d ? oi3d.roots_blower.model.brand : "Longtech";
      var blColor = blBrand === "Kaeser" ? 0xeab308 : (blBrand === "Anlet" ? 0x1d4ed8 : 0x0284c7);
      var blMat = new THREE.MeshStandardMaterial({ color: blColor, roughness: 0.32, metalness: 0.48, clippingPlanes: planes });
      var blSkidX = (isDetached && placedAuxByKind.blower)
        ? (placedAuxByKind.blower.cx + placedAuxByKind.blower.w * 0.5 + 1.35)
        : (currentBp.controlHouse ? blowerAnchor.x : (-L * 0.5 + Math.min(4.6, L * 0.25)));
      var blSkidZ = (isDetached && placedAuxByKind.blower)
        ? placedAuxByKind.blower.cz
        : (currentBp.controlHouse ? blowerAnchor.z : (-B * 0.5 - 1.55));
      var blBaseY = isDetached ? skidBaseY : (currentBp.controlHouse ? 0.02 : skidBaseY);
      var blPad = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.85), padMat);
      blPad.position.set(blSkidX, blBaseY + 0.08, blSkidZ);
      meGroup.add(blPad);
      // Two side-by-side Roots Blower assemblies (1W + 1S)
      [-0.50, 0.50].forEach(function (bzOff) {
        // Steel channel frame
        var frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 0.68), motorDarkMat);
        frame.position.set(blSkidX, blBaseY + 0.22, blSkidZ + bzOff);
        meGroup.add(frame);
        // Horizontal 3-lobe Roots rotor casing
        var rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.56, 14), blMat);
        rotor.rotation.z = Math.PI * 0.5;
        rotor.position.set(blSkidX - 0.38, blBaseY + 0.62, blSkidZ + bzOff);
        meGroup.add(rotor);
        // Vertical intake filter silencer atop Roots head
        var intake = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.46, 12), blMat);
        intake.position.set(blSkidX - 0.38, blBaseY + 1.06, blSkidZ + bzOff);
        meGroup.add(intake);
        // Bottom discharge silencer drum
        var disch = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.66, 10), ssMat);
        disch.rotation.z = Math.PI * 0.5;
        disch.position.set(blSkidX - 0.38, blBaseY + 0.34, blSkidZ + bzOff);
        meGroup.add(disch);
        // Coupled electric motor + belt guard
        var mot = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.52, 12), motorDarkMat);
        mot.rotation.z = Math.PI * 0.5;
        mot.position.set(blSkidX + 0.42, blBaseY + 0.54, blSkidZ + bzOff);
        meGroup.add(mot);
        var guard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.38, 0.62), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45, clippingPlanes: planes }));
        guard.position.set(blSkidX + 0.04, blBaseY + 0.56, blSkidZ + bzOff);
        meGroup.add(guard);
      });
      var blTitleTxt = oi3d ? ("💨 BL-201 · " + oi3d.roots_blower.config + " " + oi3d.roots_blower.model.brand + " " + oi3d.roots_blower.model.model) : "💨 BL-201 · Roots (N+1)";
      var blSp = makeDimSprite(THREE, blTitleTxt, "overall", sLight);
      blSp.scale.set(4.0, 0.68, 1);
      blSp.position.set(blSkidX, blBaseY + 2.05, blSkidZ);
      meGroup.add(blSp);

      // Orange Air Supply Header Manifold from Roots Blower Skid to EQ & Bio tanks
      var airTargets = [eqMeta, bioMeta].filter(Boolean);
      airTargets.forEach(function (tMeta) {
        addPipeSegment(meGroup, [blSkidX, blBaseY + 0.45, blSkidZ], [blSkidX, 0.30, blSkidZ], 0.09, 0xf97316);
        addPipeSegment(meGroup, [blSkidX, 0.30, blSkidZ], [tMeta.cx, 0.30, blSkidZ], 0.09, 0xf97316);
        addPipeSegment(meGroup, [tMeta.cx, 0.30, blSkidZ], [tMeta.cx, 0.30, tMeta.cz], 0.09, 0xf97316);
        addPipeSegment(meGroup, [tMeta.cx, 0.30, tMeta.cz], [tMeta.cx, -D + 0.35, tMeta.cz], 0.075, 0xf97316);
      });

      // 3b) P-101 · Submerged Tsurumi / Grundfos / HCP Sewage Pumps + Auto-Coupling Twin SS304 Guide Rails inside TK-02 EQ
      if (eqMeta) {
        var eqBrand = oi3d ? oi3d.submersible_pump.model.brand : "Tsurumi";
        var eqCol = eqBrand === "Grundfos" ? 0x1e3a8a : (eqBrand === "HCP" ? 0x334155 : 0x0369a1);
        var eqPumpMat = new THREE.MeshStandardMaterial({ color: eqCol, roughness: 0.35, metalness: 0.55, clippingPlanes: planes });
        var railTopY = 0.25;
        var railBotY = -D + 0.28;
        var railH = Math.max(1.2, railTopY - railBotY);
        var eqSpacing = Math.min(1.1, Math.max(0.55, eqMeta.innerW * 0.22));
        [-eqSpacing, eqSpacing].forEach(function (pxOff) {
          var pX = eqMeta.cx + pxOff;
          var pZ = eqMeta.cz + Math.min(0.9, eqMeta.innerH * 0.22);
          // Cast-iron volute + vertical cylindrical submersible motor
          var vol = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.26, 12), eqPumpMat);
          vol.position.set(pX, railBotY + 0.16, pZ);
          meGroup.add(vol);
          var body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.58, 12), eqPumpMat);
          body.position.set(pX, railBotY + 0.56, pZ);
          meGroup.add(body);
          // Twin stainless auto-coupling guide rails + discharge riser pipe
          [-0.12, 0.12].forEach(function (rxOff) {
            var rail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, railH, 6), ssMat);
            rail.position.set(pX + rxOff, (railTopY + railBotY) * 0.5, pZ - 0.18);
            meGroup.add(rail);
          });
          var riser = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, railH * 0.92, 8), ssMat);
          riser.position.set(pX, (railTopY + railBotY) * 0.5, pZ - 0.34);
          meGroup.add(riser);
        });
        if (oi3d) {
          var eqSp = makeDimSprite(THREE, "💧 P-101 · " + oi3d.submersible_pump.config + " " + oi3d.submersible_pump.model.brand + " " + oi3d.submersible_pump.model.model, "water", sLight);
          eqSp.scale.set(3.8, 0.62, 1);
          eqSp.position.set(eqMeta.cx, 0.95, eqMeta.cz + Math.min(1.0, eqMeta.innerH * 0.25));
          meGroup.add(eqSp);
        }
      }

      // 3c) DF-201 · Instanced SSI / Jäger Fine-Bubble EPDM Disc Diffuser Grid on Floor of TK-06 (1 single InstancedMesh draw call!)
      if (bioMeta && bioMeta.innerW >= 2.2 && bioMeta.innerH >= 2.0) {
        var colsDf = Math.max(3, Math.min(7, Math.floor(bioMeta.innerW / 1.35)));
        var rowsDf = Math.max(2, Math.min(5, Math.floor(bioMeta.innerH / 1.35)));
        var diffY = -D + 0.34;
        var discR = (oi3d && oi3d.diffuser.model.dn >= 340) ? 0.20 : 0.16;
        var discInst = new THREE.InstancedMesh(
          new THREE.CylinderGeometry(discR, discR * 0.92, 0.065, 12),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72, metalness: 0.1, clippingPlanes: planes }),
          colsDf * rowsDf
        );
        var dDummy = new THREE.Object3D();
        var dIdx = 0;
        for (var ci = 0; ci < colsDf; ci++) {
          var fx = bioMeta.cx - bioMeta.innerW * 0.38 + (colsDf > 1 ? (ci / (colsDf - 1)) * bioMeta.innerW * 0.76 : 0);
          // Submerged SS304 lateral distribution branch
          addPipeSegment(meGroup, [fx, diffY - 0.06, bioMeta.cz - bioMeta.innerH * 0.38], [fx, diffY - 0.06, bioMeta.cz + bioMeta.innerH * 0.38], 0.032, 0x94a3b8);
          for (var ri = 0; ri < rowsDf; ri++) {
            var fz = bioMeta.cz - bioMeta.innerH * 0.36 + (rowsDf > 1 ? (ri / (rowsDf - 1)) * bioMeta.innerH * 0.72 : 0);
            dDummy.position.set(fx, diffY, fz);
            dDummy.updateMatrix();
            discInst.setMatrixAt(dIdx++, dDummy.matrix);
          }
        }
        discInst.instanceMatrix.needsUpdate = true;
        meGroup.add(discInst);
      }

      // 4) SD-301 · Upgraded Multi-Disc Screw Press Skid (AMCON Volute / HUBER Q-PRESS / DDTP + Flocculation Hopper)
      if (sludgeMeta) {
        var sdX = (isDetached && placedAuxByKind.sludge)
          ? placedAuxByKind.sludge.cx
          : Math.max(-L * 0.42, Math.min(L * 0.20, sludgeMeta.cx - 1.5));
        var sdZ = (isDetached && placedAuxByKind.sludge)
          ? (placedAuxByKind.sludge.cz + placedAuxByKind.sludge.h * 0.5 + 0.95)
          : (-B * 0.5 - 1.55);
        if (!isDetached && Math.abs(sdX - ocX) < 3.4) sdX = ocX - 3.6;
        var sdPad = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.20, 1.45), padMat);
        sdPad.position.set(sdX, skidBaseY + 0.10, sdZ);
        meGroup.add(sdPad);
        // SS304 chassis + filtrate drip tray
        var sdTray = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.92), ssMat);
        sdTray.position.set(sdX, skidBaseY + 0.46, sdZ);
        meGroup.add(sdTray);
        // Rear flocculation mixing tank + vertical agitator motor
        var sdFloc = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.88, 0.78), ssMat);
        sdFloc.position.set(sdX - 0.76, skidBaseY + 0.88, sdZ);
        meGroup.add(sdFloc);
        var sdAgit = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.10, 0.28, 10), motorDarkMat);
        sdAgit.position.set(sdX - 0.76, skidBaseY + 1.44, sdZ);
        meGroup.add(sdAgit);
        // Inclined multi-disc dewatering cylinder + front cake chute + drive reducer
        var sdDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 1.55, 14), ssMat);
        sdDrum.rotation.z = Math.PI * 0.44;
        sdDrum.position.set(sdX + 0.22, skidBaseY + 0.88, sdZ);
        meGroup.add(sdDrum);
        var sdChute = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.48, 0.58), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.5, clippingPlanes: planes }));
        sdChute.position.set(sdX + 1.05, skidBaseY + 0.78, sdZ);
        meGroup.add(sdChute);
        addPipeSegment(meGroup, [sludgeMeta.cx, -D + 0.6, sludgeMeta.cz], [sludgeMeta.cx, skidBaseY + 0.65, sludgeMeta.cz], 0.07, 0x92400e);
        addPipeSegment(meGroup, [sludgeMeta.cx, skidBaseY + 0.65, sludgeMeta.cz], [sdX - 0.76, skidBaseY + 0.85, sdZ], 0.07, 0x92400e);
        var sdTitleTxt = oi3d ? ("⚙️ SD-301 · " + oi3d.sludge_dewatering.model.brand + " " + oi3d.sludge_dewatering.model.model) : ("⚙️ " + sTxt.sdLbl);
        var sdSp = makeDimSprite(THREE, sdTitleTxt, "detail", sLight);
        sdSp.scale.set(3.5, 0.60, 1);
        sdSp.position.set(sdX, skidBaseY + 1.98, sdZ);
        meGroup.add(sdSp);
      }

      // ── LAYER 05: ELECTRICAL MCC-401, CABLE TRAY & SCADA SENSORS (DO / pH / LT / FT) ──
      var mccX = (isDetached && placedAuxByKind.blower) ? placedAuxByKind.blower.cx : (-L * 0.5 + 1.4);
      var mccZ = (isDetached && placedAuxByKind.blower) ? (placedAuxByKind.blower.cz + placedAuxByKind.blower.h * 0.5 + 0.95) : (-B * 0.5 - 1.45);
      var mccPad = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.20, 1.2), padMat);
      mccPad.position.set(mccX, skidBaseY + 0.10, mccZ);
      elecGroup.add(mccPad);
      var mccCab = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 1.85, 0.62),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.45, clippingPlanes: planes })
      );
      mccCab.position.set(mccX, skidBaseY + 1.12, mccZ);
      elecGroup.add(mccCab);
      // Glowing cyan HMI panel on front face of MCC-401
      var hmiScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.38, 0.05),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, clippingPlanes: planes })
      );
      hmiScreen.position.set(mccX - 0.28, skidBaseY + 1.42, mccZ + 0.32);
      elecGroup.add(hmiScreen);
      [0x22c55e, 0xf59e0b, 0xef4444].forEach(function (ledCol, li) {
        var led = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 8, 8),
          new THREE.MeshBasicMaterial({ color: ledCol, clippingPlanes: planes })
        );
        led.position.set(mccX + 0.32 + li * 0.16, skidBaseY + 1.72, mccZ + 0.32);
        elecGroup.add(led);
      });
      var mccTitleTxt = oi3d ? ("⚡ MCC-401 · " + oi3d.mcc_vfd.model.brand) : ("⚡ " + sTxt.mccLbl);
      var mccSp = makeDimSprite(THREE, mccTitleTxt, "detail", sLight);
      mccSp.scale.set(3.6, 0.66, 1);
      mccSp.position.set(mccX, skidBaseY + 2.55, mccZ);
      elecGroup.add(mccSp);

      // Golden Overhead Cable Tray / Campus Duct Bank linking MCC to all skids
      var trayMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.35, metalness: 0.5, clippingPlanes: planes });
      if (isDetached) {
        var spineZ = builtRoads[1] ? builtRoads[1].cz : 0;
        var traySpine = new THREE.Mesh(new THREE.BoxGeometry(L - 6.5, 0.10, 0.26), trayMat);
        traySpine.position.set(0, groundY + 0.18, spineZ - 1.7);
        elecGroup.add(traySpine);
        addPipeSegment(elecGroup, [mccX, skidBaseY + 0.9, mccZ + 0.3], [mccX, groundY + 0.18, spineZ - 1.7], 0.06, 0xeab308);
      } else {
        var trayNorth = new THREE.Mesh(new THREE.BoxGeometry(L + 0.4, 0.08, 0.22), trayMat);
        trayNorth.position.set(0, 0.14, -B * 0.5 + 0.14);
        elecGroup.add(trayNorth);
        var trayEast = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, B + 1.5), trayMat);
        trayEast.position.set(L * 0.5 - 0.14, 0.14, 0.4);
        elecGroup.add(trayEast);
        addPipeSegment(elecGroup, [mccX, 0.9, mccZ + 0.3], [mccX, 0.14, -B * 0.5 + 0.14], 0.06, 0xeab308);
      }

      // SCADA Instrumentation Probe Masts (LT at TK-02, DO/pH at TK-06, FT at TK-09)
      var sensorSpecs = [
        { meta: eqMeta, tag: "LT", col: 0xfacc15 },
        { meta: bioMeta, tag: "DO/pH", col: 0x38bdf8 },
        { meta: disinfMeta, tag: "FT/Cl₂", col: 0x4ade80 }
      ];
      sensorSpecs.forEach(function (ss) {
        if (!ss.meta) return;
        var sxPos = ss.meta.cx + ss.meta.innerW * 0.32;
        var szPos = ss.meta.cz - ss.meta.innerH * 0.32;
        addPipeSegment(elecGroup, [sxPos, -1.2, szPos], [sxPos, 0.95, szPos], 0.04, 0xe2e8f0);
        var head = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.24, 0.24),
          new THREE.MeshBasicMaterial({ color: ss.col, clippingPlanes: planes })
        );
        head.position.set(sxPos, 1.05, szPos);
        elecGroup.add(head);
      });

      // Flush remaining global InstancedMesh batches (handrail posts, rails, toe-boards, ribs, stair treads) + 1 Points call for bubbles!
      flushInstanced(civilGroup, postGeo, galvRailMat, instPosts, false, false);
      flushInstanced(civilGroup, unitBoxGeo, galvRailMat, instRails, false, false);
      flushInstanced(civilGroup, unitBoxGeo, safetyYellowMat, instYellow, false, false);
      flushInstanced(civilGroup, unitBoxGeo, copingMat, instRibs, !xray, false);
      flushInstanced(civilGroup, new THREE.BoxGeometry(0.28, 0.04, 0.78), galvRailMat, instTreads, false, false);

      var bubblePts = null;
      if (bubbles.length) {
        var bArr = new Float32Array(bubbles.length * 3);
        for (var bi = 0; bi < bubbles.length; bi++) {
          bArr[bi * 3] = bubbles[bi].x;
          bArr[bi * 3 + 1] = bubbles[bi].y;
          bArr[bi * 3 + 2] = bubbles[bi].z;
        }
        var bPtsGeo = new THREE.BufferGeometry();
        bPtsGeo.setAttribute("position", new THREE.BufferAttribute(bArr, 3));
        bubblePts = new THREE.Points(
          bPtsGeo,
          new THREE.PointsMaterial({ color: isNight ? 0x7dd3fc : 0xbae6fd, size: isNight ? 0.38 : 0.34, transparent: true, opacity: isNight ? 0.94 : 0.85, clippingPlanes: planes })
        );
        processGroup.add(bubblePts);
      }

      built = {
        L: L, B: B, D: D,
        groundY: groundY,
        elevMode: elevMode,
        tWall: tWall,
        isDetached: isDetached,
        bubbles: bubbles,
        bubblePts: bubblePts,
        mediaGroups: mediaGroups,
        scrapers: scrapers,
        foamPatches: foamPatches,
        waterTex: tex.water,
        roofGroup: roofGroup,
        tankMetas: tankMetas,
        tankSprites: tankSprites,
        roads: builtRoads,
        auxBuildings: builtAuxBuildings,
        trees: builtTrees,
        nightLamps: nightLampList,
        nightFlares: nightFlareList,
        auxPos: { ocX: ocX, ocZ: ocZ, chX: chX, chZ: chZ, mccX: mccX, mccZ: mccZ, blowerAnchor: blowerAnchor }
      };
      updateClipping();
      rebuildLandBoundary();
      applyLayerVisibility();
      syncBuilderKpiLabels();
      applyHoloModeToScene();
      updateHoloTelemetry();
      syncHoloHudVisibility();

      // Re-sync lazy Tier 2 focused tank dims if user had a tank focused when changing H or bio mode
      activeFocusKey = "";
      var activeMeta = findTankMetaById(pinnedTankId || autoFocusTankId);
      if (activeMeta && dimMode === "smart") {
        applyFocusedTank(activeMeta, Boolean(pinnedTankId));
      } else {
        pinnedTankId = null;
        autoFocusTankId = null;
        applyFocusedTank(null, false);
      }

      if (resetCam && camera && controls) {
        var span = Math.hypot(L, B);
        camera.position.set(span * 0.84, span * 0.66, span * 0.94);
        controls.target.set(0, -D * 0.22, 0);
        controls.update();
      }
    }

    /* ── Living Plant Activity: Chemical Tanker, Inspection Pickup & Hard-Hat Operators ── */
    function buildLivePlantActors() {
      if (!THREE || !liveActorsGroup || !built) return;
      disposeGroup(liveActorsGroup);
      liveVehicles = [];
      liveOperators = [];
      if (holoMode) {
        liveActorsGroup.visible = false;
        return;
      }
      liveActorsGroup.visible = Boolean(layerVis.live);

      var isLitShift = (timeOfDay === "night" || timeOfDay === "sunset");
      var isNight = (timeOfDay === "night");
      var D = built.D;
      var L = built.L;
      var B = built.B;

      var tireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.88, metalness: 0.08 });
      var rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.65 });
      var cabGlassMat = new THREE.MeshStandardMaterial({ color: 0x0f2744, roughness: 0.14, metalness: 0.82 });
      var headLampMat = new THREE.MeshBasicMaterial({ color: isLitShift ? 0xfffbeb : 0xe2e8f0 });
      var tailLampMat = new THREE.MeshBasicMaterial({ color: isLitShift ? 0xef4444 : 0x7f1d1d });
      var beamMat = isLitShift
        ? new THREE.MeshBasicMaterial({
            color: 0xfff3c4,
            transparent: true,
            opacity: isNight ? 0.14 : 0.075,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        : null;

      function addWheel(parent, wx, wy, wz, rad, width, wheelArr) {
        var wg = new THREE.Group();
        var tMesh = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, width, 12), tireMat);
        tMesh.rotation.x = Math.PI * 0.5;
        tMesh.castShadow = true;
        wg.add(tMesh);
        var rMesh = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.52, rad * 0.52, width + 0.02, 8), rimMat);
        rMesh.rotation.x = Math.PI * 0.5;
        wg.add(rMesh);
        wg.position.set(wx, wy, wz);
        parent.add(wg);
        wheelArr.push(wg);
      }

      // 1. Chemical / Sludge Tanker Truck (forward along +X)
      function makeTankerTruck() {
        var g = new THREE.Group();
        var wheels = [];
        var cabMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.38, metalness: 0.25 });
        var tankMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.55 });
        var stripeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
        var frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.35 });

        var chassis = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.24, 1.72), frameMat);
        chassis.position.set(0, 0.60, 0); chassis.castShadow = true; g.add(chassis);
        // Forward cab (+X)
        var cab = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.56, 1.88), cabMat);
        cab.position.set(1.86, 1.46, 0); cab.castShadow = true; g.add(cab);
        var windshield = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.62, 1.66), cabGlassMat);
        windshield.position.set(2.58, 1.70, 0); g.add(windshield);
        var sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.56, 1.92), cabGlassMat);
        sideWin.position.set(1.94, 1.70, 0); g.add(sideWin);
        // Cylindrical stainless chemical/sludge tank
        var tank = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 3.35, 16), tankMat);
        tank.rotation.z = Math.PI * 0.5;
        tank.position.set(-0.75, 1.56, 0); tank.castShadow = true; g.add(tank);
        var band = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.42, 16), stripeMat);
        band.rotation.z = Math.PI * 0.5;
        band.position.set(-0.75, 1.56, 0); g.add(band);
        // Wheels (front + twin rear)
        [1.72, -1.15, -2.05].forEach(function (wx) {
          addWheel(g, wx, 0.42, 0.90, 0.42, 0.26, wheels);
          addWheel(g, wx, 0.42, -0.90, 0.42, 0.26, wheels);
        });
        // Headlights (+X) + Taillights (-X) + volumetric beams at Dusk/Night
        [-0.64, 0.64].forEach(function (lz) {
          var hl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.26), headLampMat);
          hl.position.set(2.61, 0.90, lz); g.add(hl);
          var tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.24), tailLampMat);
          tl.position.set(-2.56, 0.78, lz); g.add(tl);
          if (beamMat) {
            var cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 5.2, 12, 1, true), beamMat);
            cone.rotation.z = Math.PI * 0.5;
            cone.position.set(5.20, 0.78, lz);
            g.add(cone);
          }
        });
        return { group: g, wheels: wheels, beacon: null };
      }

      // 2. Plant Utility Inspection Pickup Truck (forward along +X)
      function makeUtilityPickup() {
        var g = new THREE.Group();
        var wheels = [];
        var bodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.36, metalness: 0.18 });
        var bedMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.78 });
        var boxMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.42 });

        var base = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.62, 1.66), bodyMat);
        base.position.set(0, 0.68, 0); base.castShadow = true; g.add(base);
        var cabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.68, 1.54), bodyMat);
        cabin.position.set(0.32, 1.30, 0); cabin.castShadow = true; g.add(cabin);
        var glass = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.46, 1.58), cabGlassMat);
        glass.position.set(0.32, 1.32, 0); g.add(glass);
        var bed = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.20, 1.44), bedMat);
        bed.position.set(-1.18, 0.94, 0); g.add(bed);
        var tbox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 1.34), boxMat);
        tbox.position.set(-0.74, 1.15, 0); g.add(tbox);
        // Amber rotating safety beacon on cab roof
        var beaconMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        var beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 10), beaconMat);
        beacon.position.set(0.32, 1.73, 0);
        g.add(beacon);
        [1.22, -1.16].forEach(function (wx) {
          addWheel(g, wx, 0.34, 0.84, 0.34, 0.22, wheels);
          addWheel(g, wx, 0.34, -0.84, 0.34, 0.22, wheels);
        });
        [-0.56, 0.56].forEach(function (lz) {
          var hl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.24), headLampMat);
          hl.position.set(2.01, 0.74, lz); g.add(hl);
          var tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.22), tailLampMat);
          tl.position.set(-2.01, 0.74, lz); g.add(tl);
          if (beamMat) {
            var cone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 4.2, 10, 1, true), beamMat);
            cone.rotation.z = Math.PI * 0.5;
            cone.position.set(4.10, 0.66, lz);
            g.add(cone);
          }
        });
        return { group: g, wheels: wheels, beacon: beacon };
      }

      // 3. Articulated WWTP Engineer / Operator (height ~1.76m, forward along +X)
      function makePlantEngineer(vestHex, hatHex) {
        var g = new THREE.Group();
        var pantMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.85 });
        var vestMat = new THREE.MeshStandardMaterial({
          color: vestHex,
          emissive: isLitShift ? vestHex : 0x000000,
          emissiveIntensity: isLitShift ? 0.22 : 0,
          roughness: 0.62
        });
        var reflMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
        var skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.72 });
        var hatMat = new THREE.MeshStandardMaterial({ color: hatHex, roughness: 0.35 });

        var leftLeg = new THREE.Group();
        leftLeg.position.set(0, 0.76, 0.11);
        var lLegM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.76, 0.15), pantMat);
        lLegM.position.y = -0.38; lLegM.castShadow = true; leftLeg.add(lLegM);
        g.add(leftLeg);

        var rightLeg = new THREE.Group();
        rightLeg.position.set(0, 0.76, -0.11);
        var rLegM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.76, 0.15), pantMat);
        rLegM.position.y = -0.38; rLegM.castShadow = true; rightLeg.add(rLegM);
        g.add(rightLeg);

        var torso = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.60, 0.42), vestMat);
        torso.position.set(0, 1.06, 0); torso.castShadow = true; g.add(torso);
        var reflBand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.44), reflMat);
        reflBand.position.set(0, 0.96, 0); g.add(reflBand);

        var leftArm = new THREE.Group();
        leftArm.position.set(0, 1.30, 0.27);
        var lArmM = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.52, 0.12), vestMat);
        lArmM.position.y = -0.24; leftArm.add(lArmM);
        g.add(leftArm);

        var rightArm = new THREE.Group();
        rightArm.position.set(0, 1.30, -0.27);
        var rArmM = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.52, 0.12), vestMat);
        rArmM.position.y = -0.24; rightArm.add(rArmM);
        // Operator inspection clipboard in right hand
        var clip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.16), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 }));
        clip.position.set(0.14, -0.44, 0.04); rightArm.add(clip);
        g.add(rightArm);

        var head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), skinMat);
        head.position.set(0, 1.50, 0); head.castShadow = true; g.add(head);
        var hat = new THREE.Mesh(new THREE.SphereGeometry(0.165, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), hatMat);
        hat.position.set(0, 1.54, 0); g.add(hat);
        var brim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.025, 10), hatMat);
        brim.position.set(0.03, 1.55, 0); g.add(brim);

        return { group: g, leftLeg: leftLeg, rightLeg: rightLeg, leftArm: leftArm, rightArm: rightArm };
      }

      if (built.isDetached && built.roads && built.roads.length) {
        // Find main horizontal spine road & optional vertical cross road
        var hRoads = built.roads.filter(function (r) { return r.w >= r.h && r.w >= 12; }).sort(function (a, b) { return b.w - a.w; });
        var vRoads = built.roads.filter(function (r) { return r.h > r.w && r.h >= 10; }).sort(function (a, b) { return b.h - a.h; });
        var mainRd = hRoads[0] || built.roads[0];
        var gY = typeof built.groundY === "number" ? built.groundY : -D;
        var roadY = gY + 0.11;

        // Vehicle 1: Chemical / Sludge Tanker looping cleanly along dual lanes of the main spine avenue
        var xMin = mainRd.cx - mainRd.w * 0.42;
        var xMax = mainRd.cx + mainRd.w * 0.42;
        var laneOff = Math.min(1.05, Math.max(0.65, mainRd.h * 0.24));
        var tanker = makeTankerTruck();
        liveActorsGroup.add(tanker.group);
        liveVehicles.push({
          actor: tanker,
          axis: "x",
          y: roadY,
          a0: xMin,
          a1: xMax,
          laneA: mainRd.cz + laneOff,
          laneB: mainRd.cz - laneOff,
          speed: 3.1,
          phase: 0.14,
          pauseAt: 0.48
        });

        // Vehicle 2: Utility Inspection Pickup patrolling either vertical access road or opposite phase of spine road
        var pickup = makeUtilityPickup();
        liveActorsGroup.add(pickup.group);
        if (vRoads.length && vRoads[0].h >= 13) {
          var vRd = vRoads[0];
          var zMin = vRd.cz - vRd.h * 0.38;
          var zMax = vRd.cz + vRd.h * 0.38;
          var vLane = Math.min(0.95, Math.max(0.55, vRd.w * 0.22));
          liveVehicles.push({
            actor: pickup,
            axis: "z",
            y: roadY,
            a0: zMin,
            a1: zMax,
            laneA: vRd.cx + vLane,
            laneB: vRd.cx - vLane,
            speed: 2.7,
            phase: 0.32,
            pauseAt: 0.65
          });
        } else {
          liveVehicles.push({
            actor: pickup,
            axis: "x",
            y: roadY,
            a0: xMin,
            a1: xMax,
            laneA: mainRd.cz + laneOff,
            laneB: mainRd.cz - laneOff,
            speed: 3.4,
            phase: 0.66,
            pauseAt: 0.25
          });
        }

        // 3 Plant Engineers walking along concrete sidewalks at finished ground grade (gY)
        var walkZNorth = mainRd.cz - mainRd.h * 0.5 - 0.52;
        var walkZSouth = mainRd.cz + mainRd.h * 0.5 + 0.52;
        var opSpecs = [
          { vest: 0xf97316, hat: 0xfacc15, axis: "x", y: gY + 0.08, a0: mainRd.cx - mainRd.w * 0.36, a1: mainRd.cx - mainRd.w * 0.04, fixed: walkZSouth, speed: 1.15, phase: 0.12 },
          { vest: 0x84cc16, hat: 0xf8fafc, axis: "x", y: gY + 0.08, a0: mainRd.cx + mainRd.w * 0.02, a1: mainRd.cx + mainRd.w * 0.34, fixed: walkZNorth, speed: 1.05, phase: 0.58 },
          { vest: 0xf97316, hat: 0xfacc15, axis: "x", y: gY + 0.08, a0: mainRd.cx - mainRd.w * 0.18, a1: mainRd.cx + mainRd.w * 0.18, fixed: walkZSouth + 0.18, speed: 0.92, phase: 0.82 }
        ];
        opSpecs.forEach(function (os) {
          if (Math.abs(os.a1 - os.a0) < 3.0) return;
          var eng = makePlantEngineer(os.vest, os.hat);
          liveActorsGroup.add(eng.group);
          liveOperators.push({ actor: eng, axis: os.axis, y: os.y, a0: os.a0, a1: os.a1, fixed: os.fixed, speed: os.speed, phase: os.phase });
        });
      } else {
        // Monolithic Concrete Block:
        // - 2 Operators inspecting the top concrete coping walkway (y = 0.04, flush with surface when underground!)
        // - 1 Utility Service Pickup patrolling ON THE SURFACE APPROACH ROAD at built.groundY (NEVER buried 4.5m underground!)
        var gYm = typeof built.groundY === "number" ? built.groundY : -D;
        var eng1 = makePlantEngineer(0xf97316, 0xfacc15);
        liveActorsGroup.add(eng1.group);
        liveOperators.push({ actor: eng1, axis: "x", y: 0.04, a0: -L * 0.42, a1: L * 0.42, fixed: B * 0.5 - 0.34, speed: 0.95, phase: 0.22 });

        var eng2 = makePlantEngineer(0x84cc16, 0xf8fafc);
        liveActorsGroup.add(eng2.group);
        liveOperators.push({ actor: eng2, axis: "z", y: 0.04, a0: -B * 0.40, a1: B * 0.40, fixed: -L * 0.5 + 0.34, speed: 0.88, phase: 0.64 });

        var svcPickup = makeUtilityPickup();
        liveActorsGroup.add(svcPickup.group);
        var monoRoadHalf = Math.max(4.0, (L + 9.0) * 0.5 - 3.4);
        liveVehicles.push({
          actor: svcPickup,
          axis: "x",
          y: gYm + 0.09,
          a0: -monoRoadHalf,
          a1: monoRoadHalf,
          laneA: B * 0.5 + 4.3,
          laneB: B * 0.5 + 4.3,
          speed: 2.6,
          phase: 0.34,
          pauseAt: 0.50
        });
      }
      updateLivePlantActors(0.016, performance.now());
    }

    function updateLivePlantActors(dt, now) {
      if (!liveActorsGroup || !liveActorsGroup.visible || holoMode) return;
      var tSec = now * 0.001;

      for (var vi = 0; vi < liveVehicles.length; vi++) {
        var v = liveVehicles[vi];
        var dist = Math.max(4, Math.abs(v.a1 - v.a0));
        var halfCycle = dist / Math.max(0.8, v.speed) + 2.4;
        var fullCycle = halfCycle * 2;
        var u = ((tSec + v.phase * fullCycle) % fullCycle) / fullCycle; // 0..1
        var goingFwd = u < 0.5;
        var legU = goingFwd ? (u * 2) : ((u - 0.5) * 2); // 0..1 along current leg

        // Smooth brief stop around pauseAt (simulating chemical/sludge bay check!)
        var moving = true;
        var p = legU;
        var pauseW = 0.14;
        if (legU > v.pauseAt && legU < v.pauseAt + pauseW) {
          p = v.pauseAt;
          moving = false;
        } else if (legU >= v.pauseAt + pauseW) {
          p = v.pauseAt + (legU - v.pauseAt - pauseW) * ((1 - v.pauseAt) / Math.max(0.05, 1 - v.pauseAt - pauseW));
        }
        // Smooth ease-in-out near turnaround endpoints
        var eased = p < 0.08 ? (p * p / 0.08) : (p > 0.92 ? (1 - (1 - p) * (1 - p) / 0.08) : p);
        var posAlong = goingFwd ? (v.a0 + (v.a1 - v.a0) * eased) : (v.a1 - (v.a1 - v.a0) * eased);
        var laneCoord = goingFwd ? v.laneA : v.laneB;

        if (v.axis === "x") {
          v.actor.group.position.set(posAlong, v.y, laneCoord);
          v.actor.group.rotation.y = goingFwd ? 0 : Math.PI;
        } else {
          v.actor.group.position.set(laneCoord, v.y, posAlong);
          v.actor.group.rotation.y = goingFwd ? (-Math.PI * 0.5) : (Math.PI * 0.5);
        }
        if (moving && v.actor.wheels) {
          for (var wi = 0; wi < v.actor.wheels.length; wi++) {
            v.actor.wheels[wi].rotation.z -= dt * v.speed * 2.2;
          }
        }
        if (v.actor.beacon && v.actor.beacon.material) {
          var blink = Math.sin(tSec * 9.5 + vi * 2.1) > 0;
          v.actor.beacon.material.color.setHex(blink ? 0xfef08a : 0xd97706);
        }
      }

      for (var oi = 0; oi < liveOperators.length; oi++) {
        var op = liveOperators[oi];
        var dOp = Math.max(2, Math.abs(op.a1 - op.a0));
        var cyc = (dOp / Math.max(0.5, op.speed)) * 2 + 4.0;
        var uo = ((tSec + op.phase * cyc) % cyc) / cyc;
        var fwd = uo < 0.5;
        var lu = fwd ? (uo * 2) : ((uo - 0.5) * 2);
        var walking = true;
        var po = lu;
        if (lu > 0.44 && lu < 0.58) {
          po = 0.44;
          walking = false;
        } else if (lu >= 0.58) {
          po = 0.44 + (lu - 0.58) * (0.56 / 0.42);
        }
        var coord = fwd ? (op.a0 + (op.a1 - op.a0) * po) : (op.a1 - (op.a1 - op.a0) * po);
        if (op.axis === "x") {
          op.actor.group.position.set(coord, op.y, op.fixed);
          op.actor.group.rotation.y = fwd ? 0 : Math.PI;
        } else {
          op.actor.group.position.set(op.fixed, op.y, coord);
          op.actor.group.rotation.y = fwd ? (-Math.PI * 0.5) : (Math.PI * 0.5);
        }
        var stride = walking ? Math.sin(tSec * 6.8 + oi * 1.7) * 0.48 : 0;
        op.actor.leftLeg.rotation.z = stride;
        op.actor.rightLeg.rotation.z = -stride;
        op.actor.leftArm.rotation.z = -stride * 0.72;
        op.actor.rightArm.rotation.z = walking ? (stride * 0.35 + 0.35) : 0.65; // holds clipboard up while inspecting!
      }
    }

    /* ── Architectural Day / Sunset / Night Lighting, Sky Dome, Yard Floodlights & 3D Rainstorm ── */
    function buildRainFx(span) {
      if (rainFxGroup) disposeGroup(rainFxGroup);
      rainLines = null;
      rainDropMeta = null;
      rainSplashPts = null;
      if (!rainMode || holoMode || !rainFxGroup || !THREE || !built) return;

      var areaL = Math.max(24, built.L * 1.45);
      var areaB = Math.max(18, built.B * 1.45);
      var topY = 21;
      var botY = -built.D;
      var nDrops = 380;
      var posArr = new Float32Array(nDrops * 6);
      var meta = [];
      var rSeed = 31337;
      function rRand() {
        rSeed = (rSeed * 1664525 + 1013904223) >>> 0;
        return rSeed / 4294967296;
      }
      var streakLen = 1.25;
      var slantX = -0.24;
      var slantZ = 0.10;
      for (var i = 0; i < nDrops; i++) {
        var rx = (rRand() - 0.5) * areaL;
        var ry = botY + rRand() * (topY - botY);
        var rz = (rRand() - 0.5) * areaB;
        var spd = 23 + rRand() * 11;
        meta.push({ x: rx, y: ry, z: rz, spd: spd, minY: botY, maxY: topY, areaL: areaL, areaB: areaB });
        posArr[i * 6] = rx;
        posArr[i * 6 + 1] = ry;
        posArr[i * 6 + 2] = rz;
        posArr[i * 6 + 3] = rx + slantX * streakLen;
        posArr[i * 6 + 4] = ry + streakLen;
        posArr[i * 6 + 5] = rz + slantZ * streakLen;
      }
      var rainGeo = new THREE.BufferGeometry();
      rainGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
      var rainCol = timeOfDay === "night" ? 0x93c5fd : (timeOfDay === "sunset" ? 0xfed7aa : 0xcbd5e1);
      rainLines = new THREE.LineSegments(
        rainGeo,
        new THREE.LineBasicMaterial({
          color: rainCol,
          transparent: true,
          opacity: timeOfDay === "night" ? 0.42 : 0.48,
          depthWrite: false
        })
      );
      rainFxGroup.add(rainLines);
      rainDropMeta = meta;

      // Subtle ground-level rain splash mist droplets across yard & deck (1 Points draw call)
      var nSplash = 90;
      var spArr = new Float32Array(nSplash * 3);
      var groundY = built.isDetached ? (-built.D + 0.18) : 0.10;
      for (var si = 0; si < nSplash; si++) {
        spArr[si * 3] = (rRand() - 0.5) * built.L * 1.05;
        spArr[si * 3 + 1] = groundY + rRand() * 0.25;
        spArr[si * 3 + 2] = (rRand() - 0.5) * built.B * 1.05;
      }
      var spGeo = new THREE.BufferGeometry();
      spGeo.setAttribute("position", new THREE.BufferAttribute(spArr, 3));
      rainSplashPts = new THREE.Points(
        spGeo,
        new THREE.PointsMaterial({ color: rainCol, size: 0.24, transparent: true, opacity: 0.52, depthWrite: false })
      );
      rainFxGroup.add(rainSplashPts);
    }

    function addYardLightsToNightGroup(span, isSunset) {
      var glowTex = getRadialGlowTexture(THREE);
      var lamps = built.nightLamps || [];
      var coneMat = new THREE.MeshBasicMaterial({
        color: 0xffe4a0,
        transparent: true,
        opacity: isSunset ? 0.055 : 0.075,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      var poolMat = new THREE.MeshBasicMaterial({
        color: 0xffd27d,
        transparent: true,
        opacity: isSunset ? 0.095 : (rainMode ? 0.18 : 0.13),
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      var primaryPoles = [];
      for (var li = 0; li < lamps.length; li++) {
        var lm = lamps[li];
        var isMain = (lm.kind === "pole" || lm.kind === "mast");
        var glowSz = isMain ? (isSunset ? 2.2 : 2.8) : (lm.kind === "pier" ? 1.45 : 1.75);
        var spr = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: lm.kind === "pier" ? 0xfef08a : 0xffd97d,
            transparent: true,
            opacity: isSunset ? (isMain ? 0.52 : 0.42) : (isMain ? 0.72 : 0.56),
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        spr.position.set(lm.x, lm.y, lm.z);
        spr.scale.set(glowSz, glowSz, 1);
        spr.userData.baseScale = glowSz;
        spr.userData.phase = li * 1.13;
        nightFxGroup.add(spr);
        nightGlowSprites.push(spr);

        if (isMain) {
          primaryPoles.push(lm);
          var dropH = Math.max(2.2, lm.y - lm.groundY);
          var cRad = Math.min(3.8, dropH * 0.60);
          var coneMesh = new THREE.Mesh(new THREE.ConeGeometry(cRad, dropH, 14, 1, true), coneMat);
          coneMesh.position.set(lm.x, lm.groundY + dropH * 0.5, lm.z);
          nightFxGroup.add(coneMesh);
          var poolMesh = new THREE.Mesh(new THREE.CircleGeometry(cRad * 0.95, 18), poolMat);
          poolMesh.rotation.x = -Math.PI * 0.5;
          poolMesh.position.set(lm.x, lm.groundY + 0.03, lm.z);
          nightFxGroup.add(poolMesh);
        }
      }

      var maxPts = 4;
      var stepP = primaryPoles.length > maxPts ? (primaryPoles.length / maxPts) : 1;
      var ptRange = Math.max(22, Math.min(58, span * 0.68));
      var ptInt = isSunset ? 2.1 : 3.4;
      for (var pi = 0; pi < Math.min(maxPts, primaryPoles.length); pi++) {
        var pl = primaryPoles[Math.min(primaryPoles.length - 1, Math.floor(pi * stepP))];
        var pLight = new THREE.PointLight(0xffcf77, ptInt, ptRange, 1.35);
        pLight.position.set(pl.x, pl.y - 0.35, pl.z);
        nightFxGroup.add(pLight);
      }

      var flares = built.nightFlares || [];
      for (var fi = 0; fi < flares.length; fi++) {
        var fl = flares[fi];
        var flSpr = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, color: 0xf97316, transparent: true, opacity: isSunset ? 0.68 : 0.82, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        flSpr.position.set(fl.x, fl.y, fl.z);
        flSpr.scale.set(2.4, 2.4, 1);
        flSpr.userData.baseScale = 2.4;
        flSpr.userData.phase = fi * 2.1 + 0.7;
        flSpr.userData.isFlare = true;
        nightFxGroup.add(flSpr);
        nightGlowSprites.push(flSpr);
        if (fi === 0) {
          var fLight = new THREE.PointLight(0xf97316, isSunset ? 1.4 : 2.0, 14, 1.7);
          fLight.position.set(fl.x, fl.y + 0.2, fl.z);
          nightFxGroup.add(fLight);
        }
      }
    }

    function applyNightModeFx() {
      if (!THREE || !scene || !built) return;
      if (nightFxGroup) disposeGroup(nightFxGroup);
      if (rainFxGroup) disposeGroup(rainFxGroup);
      if (liveActorsGroup) { disposeGroup(liveActorsGroup); liveActorsGroup.visible = false; }
      nightGlowSprites = [];
      rainLines = null;
      rainDropMeta = null;
      rainSplashPts = null;
      liveVehicles = [];
      liveOperators = [];
      var isNight = (timeOfDay === "night" && !holoMode);
      var isSunset = (timeOfDay === "sunset" && !holoMode);
      if (container) container.classList.toggle("wt-3d-night-active", isNight || isSunset);

      if (holoMode) return;

      var span = Math.max(18, Math.hypot(built.L, built.B));
      if (!isNight && !isSunset) {
        if (rainMode) {
          var overcastHex = isLight ? 0x64748b : 0x162235;
          scene.background = new THREE.Color(overcastHex);
          scene.fog = new THREE.FogExp2(overcastHex, Math.min(0.0048, 0.18 / Math.max(35, span)));
          if (renderer) {
            renderer.toneMappingExposure = 1.04;
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.needsUpdate = true;
          }
          if (hemiLight) {
            hemiLight.color.setHex(0xcbd5e1);
            hemiLight.groundColor.setHex(0x334155);
            hemiLight.intensity = 0.94;
          }
          if (sunLight) {
            sunLight.color.setHex(0xdbeafe);
            sunLight.intensity = 0.96;
            sunLight.position.set(span * 0.55, span * 0.95, span * 0.45);
            sunLight.castShadow = true;
          }
          if (rimLight) {
            rimLight.color.setHex(0x94a3b8);
            rimLight.intensity = 0.42;
          }
          buildRainFx(span);
        } else {
          scene.fog = null;
          scene.background = new THREE.Color(hexToInt(bgHex, isLight ? 0xf4f7fb : 0x060e1a));
          if (renderer) {
            renderer.toneMappingExposure = 1.10;
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.needsUpdate = true;
          }
          if (hemiLight) {
            hemiLight.color.setHex(isLight ? 0xeef6ff : 0xcbd5e1);
            hemiLight.groundColor.setHex(isLight ? 0x64748b : 0x0f172a);
            hemiLight.intensity = isLight ? 1.05 : 0.78;
          }
          if (sunLight) {
            sunLight.color.setHex(0xfff6e5);
            sunLight.intensity = isLight ? 1.72 : 1.32;
            sunLight.position.set(span * 0.62, span * 0.92, span * 0.52);
            sunLight.castShadow = true;
          }
          if (rimLight) {
            rimLight.color.setHex(0x7dd3fc);
            rimLight.intensity = 0.55;
          }
        }
        buildLivePlantActors();
        return;
      }

      if (isSunset) {
        // ── GOLDEN HOUR / SUNSET ATMOSPHERE ──
        var duskBg = rainMode ? 0x262038 : 0x3b2a4a;
        scene.background = new THREE.Color(duskBg);
        scene.fog = new THREE.FogExp2(rainMode ? 0x2d243c : 0x7c4a58, Math.min(rainMode ? 0.0046 : 0.0030, (rainMode ? 0.17 : 0.11) / Math.max(35, span)));
        if (renderer) {
          renderer.toneMappingExposure = rainMode ? 1.12 : 1.16;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.needsUpdate = true;
        }
        if (hemiLight) {
          hemiLight.color.setHex(rainMode ? 0xc084fc : 0xfdba74);
          hemiLight.groundColor.setHex(0x272042);
          hemiLight.intensity = rainMode ? 0.72 : 0.86;
        }
        if (sunLight) {
          sunLight.color.setHex(rainMode ? 0xfb923c : 0xff9f59);
          sunLight.intensity = rainMode ? 1.24 : 1.88;
          sunLight.position.set(span * 0.96, span * 0.34, -span * 0.56);
          sunLight.castShadow = true;
        }
        if (rimLight) {
          rimLight.color.setHex(0x818cf8);
          rimLight.intensity = 0.44;
        }
        if (nightFxGroup) {
          // Procedural Golden-Hour Gradient Sky Dome (1 draw call!)
          var domeR = Math.max(210, span * 3.8);
          var skyDome = new THREE.Mesh(
            new THREE.SphereGeometry(domeR, 24, 16),
            new THREE.MeshBasicMaterial({ map: getSunsetSkyTexture(THREE, rainMode), side: THREE.BackSide, fog: false, depthWrite: false })
          );
          nightFxGroup.add(skyDome);
          // Blazing low sunset sun disc + huge warm coral halo on the horizon
          var glowTexS = getRadialGlowTexture(THREE);
          var sunDist = Math.max(125, span * 2.5);
          var sunPos = new THREE.Vector3(0.84, 0.22, -0.50).normalize().multiplyScalar(sunDist);
          var sunDisc = new THREE.Mesh(
            new THREE.SphereGeometry(Math.max(4.8, span * 0.10), 20, 16),
            new THREE.MeshBasicMaterial({ color: rainMode ? 0xfdba74 : 0xfff7ed, fog: false })
          );
          sunDisc.position.copy(sunPos);
          nightFxGroup.add(sunDisc);
          var sunHalo = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: glowTexS, color: 0xfb923c, transparent: true, opacity: rainMode ? 0.36 : 0.68, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
          );
          var sHaloSz = Math.max(34, span * 0.72);
          sunHalo.scale.set(sHaloSz, sHaloSz, 1);
          sunHalo.position.copy(sunPos);
          nightFxGroup.add(sunHalo);
          // Dusk streetlamps warming up
          addYardLightsToNightGroup(span, true);
        }
        buildRainFx(span);
        buildLivePlantActors();
        return;
      }

      // ── NIGHT ATMOSPHERE ──
      var nightBg = rainMode ? 0x030712 : 0x050c1b;
      scene.background = new THREE.Color(nightBg);
      scene.fog = new THREE.FogExp2(nightBg, Math.min(rainMode ? 0.0052 : 0.0044, (rainMode ? 0.19 : 0.16) / Math.max(35, span)));
      if (renderer) {
        renderer.toneMappingExposure = rainMode ? 1.24 : 1.22;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.needsUpdate = true;
      }
      if (hemiLight) {
        hemiLight.color.setHex(rainMode ? 0x1e3a5f : 0x2d4d8a);
        hemiLight.groundColor.setHex(0x0b1526);
        hemiLight.intensity = rainMode ? 0.56 : 0.64;
      }
      if (sunLight) {
        sunLight.color.setHex(0xa8ceff);
        sunLight.intensity = rainMode ? 0.66 : 0.86;
        sunLight.position.set(-span * 0.55, span * 0.85, -span * 0.48);
        sunLight.castShadow = true;
      }
      if (rimLight) {
        rimLight.color.setHex(0x38bdf8);
        rimLight.intensity = 0.36;
      }
      if (!nightFxGroup) return;

      var glowTex = getRadialGlowTexture(THREE);

      // 1. Crisp Starfield Dome + Luminous Moon (softened in rainstorms)
      if (!rainMode) {
        var starCount = 240;
        var starPos = new Float32Array(starCount * 3);
        var sSeed = 7919;
        function sRand() {
          sSeed = (sSeed * 1664525 + 1013904223) >>> 0;
          return sSeed / 4294967296;
        }
        var skyRad = Math.max(150, span * 3.4);
        for (var si = 0; si < starCount; si++) {
          var theta = sRand() * Math.PI * 2;
          var phi = 0.16 + sRand() * 1.28;
          var rr = skyRad * (0.88 + sRand() * 0.24);
          starPos[si * 3] = Math.cos(theta) * Math.sin(phi) * rr;
          starPos[si * 3 + 1] = Math.cos(phi) * rr + 6;
          starPos[si * 3 + 2] = Math.sin(theta) * Math.sin(phi) * rr;
        }
        var starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        var starsPts = new THREE.Points(
          starGeo,
          new THREE.PointsMaterial({ color: 0xe2e8f0, size: 1.75, sizeAttenuation: true, transparent: true, opacity: 0.90, fog: false, depthWrite: false })
        );
        nightFxGroup.add(starsPts);

        var moonDist = Math.max(118, span * 2.4);
        var moonPos = new THREE.Vector3(-0.68, 0.36, -0.64).normalize().multiplyScalar(moonDist);
        var moonSphere = new THREE.Mesh(
          new THREE.SphereGeometry(Math.max(4.2, span * 0.095), 20, 16),
          new THREE.MeshBasicMaterial({ color: 0xf1f5ff, fog: false })
        );
        moonSphere.position.copy(moonPos);
        nightFxGroup.add(moonSphere);
        var moonHalo = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, color: 0x93c5fd, transparent: true, opacity: 0.44, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
        );
        var haloSz = Math.max(22, span * 0.48);
        moonHalo.scale.set(haloSz, haloSz, 1);
        moonHalo.position.copy(moonPos);
        nightFxGroup.add(moonHalo);
      }

      // 2. Functional Yard Streetlights, Floodlight Masts, Gate Lamps & Biogas Flare
      addYardLightsToNightGroup(span, false);
      buildRainFx(span);
      buildLivePlantActors();
    }

    function syncTimeAndWeatherButtons() {
      var s = T();
      var todBtn = document.getElementById("wt3dsDayNightBtn");
      if (todBtn) {
        todBtn.classList.toggle("night-on", timeOfDay === "night");
        todBtn.classList.toggle("sunset-on", timeOfDay === "sunset");
        todBtn.textContent = timeOfDay === "night"
          ? (s.nightBtn || "🌙 Night")
          : (timeOfDay === "sunset" ? (s.sunsetBtn || "🌅 Sunset") : (s.dayBtn || "☀️ Day"));
      }
      var rainBtn = document.getElementById("wt3dsRainBtn");
      if (rainBtn) {
        rainBtn.classList.toggle("rain-on", Boolean(rainMode));
        rainBtn.textContent = s.rainBtn || "🌧️ Rain";
      }
    }

    function setTimeOfDay(mode, notify) {
      var next = (mode === "night" || mode === "sunset") ? mode : "day";
      timeOfDay = next;
      try { localStorage.setItem("wt_3d_tod", next); } catch (_) {}
      if (holoMode) {
        holoMode = false;
        var hBtn = document.getElementById("wt3dsHoloBtn");
        if (hBtn) hBtn.classList.remove("active");
        var qh = document.getElementById("btnQuickHolo");
        if (qh) qh.classList.remove("active");
        holoReplyVisible = false;
        syncHoloHudVisibility();
      }
      syncTimeAndWeatherButtons();
      rebuildPlant(false);
      if (renderer && scene && camera) renderer.render(scene, camera);
      if (notify) {
        var s = T();
        showToast(next === "night" ? (s.todNightToast || "🌙 Night Mode") : (next === "sunset" ? (s.todSunsetToast || "🌅 Sunset Mode") : (s.todDayToast || "☀️ Day Mode")));
      }
      return timeOfDay;
    }

    function setRainMode(on, notify) {
      rainMode = Boolean(on);
      try { localStorage.setItem("wt_3d_rain", rainMode ? "1" : "0"); } catch (_) {}
      if (rainMode && holoMode) {
        holoMode = false;
        var hBtn = document.getElementById("wt3dsHoloBtn");
        if (hBtn) hBtn.classList.remove("active");
        var qh = document.getElementById("btnQuickHolo");
        if (qh) qh.classList.remove("active");
        holoReplyVisible = false;
        syncHoloHudVisibility();
      }
      syncTimeAndWeatherButtons();
      rebuildPlant(false);
      if (renderer && scene && camera) renderer.render(scene, camera);
      if (notify) {
        var s = T();
        showToast(rainMode ? (s.rainOnToast || "🌧️ Rain ON") : (s.rainOffToast || "🌤️ Rain OFF"));
      }
      return rainMode;
    }

    /* ── JARVIS / Tony Stark Hologram Scene Transform + Animated Projector FX ── */
    function applyHoloModeToScene() {
      if (!THREE || !scene || !built) return;
      if (container) container.classList.toggle("wt-3d-holo-active", Boolean(holoMode));
      if (holoFxGroup) disposeGroup(holoFxGroup);
      holoScanPlane = null;
      holoMotes = null;
      holoRingOuter = null;
      holoRingInner = null;

      if (!holoMode) {
        applyNightModeFx();
        return;
      }
      if (nightFxGroup) disposeGroup(nightFxGroup);
      if (rainFxGroup) disposeGroup(rainFxGroup);
      if (liveActorsGroup) { disposeGroup(liveActorsGroup); liveActorsGroup.visible = false; }
      nightGlowSprites = [];
      rainLines = null;
      rainDropMeta = null;
      rainSplashPts = null;
      liveVehicles = [];
      liveOperators = [];
      if (container) container.classList.remove("wt-3d-night-active");

      scene.background = new THREE.Color(0x020814);
      scene.fog = null;
      if (renderer) renderer.shadowMap.enabled = false;
      if (hemiLight) {
        hemiLight.color.setHex(0x67e8f9);
        hemiLight.groundColor.setHex(0x021324);
        hemiLight.intensity = 1.25;
      }
      if (sunLight) {
        sunLight.color.setHex(0x38bdf8);
        sunLight.intensity = 1.38;
        sunLight.castShadow = false;
      }

      var planes = [clipPlaneX, clipPlaneY];
      // Fast unlit MeshBasicMaterial (85% less fragment ALU + zero double-sided overdraw!)
      var holoConcreteMat = new THREE.MeshBasicMaterial({
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.20,
        depthWrite: false,
        clippingPlanes: planes
      });
      var holoGroundMat = new THREE.MeshBasicMaterial({
        color: 0x041d36,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        clippingPlanes: planes
      });
      var holoWaterMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.30,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        clippingPlanes: planes
      });
      var holoProcBrightMat = new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.88,
        clippingPlanes: planes
      });
      var holoMeMat = new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.90,
        clippingPlanes: planes
      });
      var holoElecMat = new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        transparent: true,
        opacity: 0.92,
        clippingPlanes: planes
      });
      var holoTreeMat = new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.34,
        wireframe: true,
        clippingPlanes: planes
      });
      var holoEdgeCivil = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.86,
        clippingPlanes: planes
      });
      var holoEdgeAmber = new THREE.LineBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.86,
        clippingPlanes: planes
      });

      // Update world matrices once so ALL hologram wireframe edges merge into just 2 LineSegments draw calls!
      rootGroup.updateMatrixWorld(true);
      var mergedCivilEdges = [];
      var mergedAmberEdges = [];
      var tmpV = new THREE.Vector3();
      var tmpSize = new THREE.Vector3();

      function appendWorldEdges(mesh, thresholdDeg, outArr) {
        var eg = new THREE.EdgesGeometry(mesh.geometry, thresholdDeg);
        var pos = eg.attributes.position;
        if (pos) {
          var mw = mesh.matrixWorld;
          for (var vi = 0; vi < pos.count; vi++) {
            tmpV.fromBufferAttribute(pos, vi).applyMatrix4(mw);
            outArr.push(tmpV.x, tmpV.y, tmpV.z);
          }
        }
        eg.dispose();
      }

      function holoConvertGroup(grp, kind) {
        if (!grp) return;
        grp.traverse(function (obj) {
          if (obj.type === "GridHelper" && obj.material) {
            obj.material = new THREE.LineBasicMaterial({ color: 0x0c4a6e, transparent: true, opacity: 0.18 });
            return;
          }
          if (obj.isLineSegments && obj.material) {
            obj.material = kind === "me" ? holoEdgeAmber : holoEdgeCivil;
            return;
          }
          if (!obj.isMesh || !obj.geometry) return;
          if (obj.userData && obj.userData.tankMeta) return; // keep invisible raycast hitboxes untouched

          obj.castShadow = false;
          obj.receiveShadow = false;
          if (obj.isInstancedMesh) {
            if (obj.userData && obj.userData.isFoliage) {
              obj.material = holoTreeMat;
            } else {
              obj.material = kind === "process" ? holoProcBrightMat : holoConcreteMat;
            }
            return;
          }

          if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
          var bb = obj.geometry.boundingBox;
          if (bb) bb.getSize(tmpSize); else tmpSize.set(1, 1, 1);
          var diag = Math.hypot(tmpSize.x, tmpSize.y, tmpSize.z);

          if (kind === "civil") {
            var isFlatGround = tmpSize.y < 0.25 && Math.max(tmpSize.x, tmpSize.z) > 6;
            if (isFlatGround) {
              obj.material = holoGroundMat;
              appendWorldEdges(obj, 28, mergedCivilEdges);
            } else {
              obj.material = holoConcreteMat;
              if (diag > 1.75) appendWorldEdges(obj, 26, mergedCivilEdges);
            }
          } else if (kind === "process") {
            var isWaterSurf = tmpSize.y < 0.25 && Math.max(tmpSize.x, tmpSize.z) > 1.1;
            obj.material = isWaterSurf ? holoWaterMat : holoProcBrightMat;
            if (isWaterSurf && diag > 2.5) appendWorldEdges(obj, 24, mergedCivilEdges);
          } else if (kind === "me") {
            obj.material = holoMeMat;
            if (diag > 2.4) appendWorldEdges(obj, 28, mergedAmberEdges);
          } else if (kind === "elec") {
            obj.material = holoElecMat;
          }
        });
      }

      holoConvertGroup(layerGroups.civil, "civil");
      holoConvertGroup(layerGroups.process, "process");
      holoConvertGroup(layerGroups.me, "me");
      holoConvertGroup(layerGroups.elec, "elec");

      if (!holoFxGroup) return;
      if (mergedCivilEdges.length) {
        var ceGeo = new THREE.BufferGeometry();
        ceGeo.setAttribute("position", new THREE.Float32BufferAttribute(mergedCivilEdges, 3));
        holoFxGroup.add(new THREE.LineSegments(ceGeo, holoEdgeCivil));
      }
      if (mergedAmberEdges.length) {
        var aeGeo = new THREE.BufferGeometry();
        aeGeo.setAttribute("position", new THREE.Float32BufferAttribute(mergedAmberEdges, 3));
        holoFxGroup.add(new THREE.LineSegments(aeGeo, holoEdgeAmber));
      }
      var L = built.L;
      var B = built.B;
      var D = built.D;
      var R = Math.max(L, B) * 0.68;
      var baseY = -D - 0.56;

      // 1. Glowing Holographic Emitter Table Disc + Upward Projector Light Cone
      var pad = new THREE.Mesh(
        new THREE.CircleGeometry(R * 0.96, 72),
        new THREE.MeshBasicMaterial({
          color: 0x0369a1,
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      pad.rotation.x = -Math.PI * 0.5;
      pad.position.y = baseY - 0.04;
      holoFxGroup.add(pad);

      var coneH = Math.max(3.6, D * 0.95);
      var cone = new THREE.Mesh(
        new THREE.CylinderGeometry(R * 0.95, R * 0.30, coneH, 48, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0x0ea5e9,
          transparent: true,
          opacity: 0.075,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      cone.position.y = baseY - coneH * 0.5;
      holoFxGroup.add(cone);

      // 2. Counter-Rotating Outer Calibration Ring + 36 Radial Degree Ticks
      holoRingOuter = new THREE.Group();
      holoRingOuter.position.y = baseY;
      var outerRingMesh = new THREE.Mesh(
        new THREE.RingGeometry(R * 0.965, R * 1.00, 96),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      outerRingMesh.rotation.x = -Math.PI * 0.5;
      holoRingOuter.add(outerRingMesh);

      var tickPos = [];
      for (var ti = 0; ti < 36; ti++) {
        var ang = (ti / 36) * Math.PI * 2;
        var rIn = ti % 3 === 0 ? R * 0.89 : R * 0.93;
        var rOut = R * 1.03;
        tickPos.push(Math.cos(ang) * rIn, 0.02, Math.sin(ang) * rIn, Math.cos(ang) * rOut, 0.02, Math.sin(ang) * rOut);
      }
      var tickGeo = new THREE.BufferGeometry();
      tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPos, 3));
      holoRingOuter.add(new THREE.LineSegments(tickGeo, new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.65 })));
      holoFxGroup.add(holoRingOuter);

      // 3. Inner Counter-Rotating Calibration Ring + 4 Cardinal Arcs
      holoRingInner = new THREE.Group();
      holoRingInner.position.y = baseY + 0.04;
      var innerRingMesh = new THREE.Mesh(
        new THREE.RingGeometry(R * 0.76, R * 0.785, 72),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.52, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      innerRingMesh.rotation.x = -Math.PI * 0.5;
      holoRingInner.add(innerRingMesh);
      holoFxGroup.add(holoRingInner);

      // 4. Animated Volumetric Cyan Laser Scan Plane sweeping vertically through the plant
      holoScanPlane = new THREE.Group();
      var scanMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(L * 1.08, B * 1.08),
        new THREE.MeshBasicMaterial({
          color: 0x22d3ee,
          transparent: true,
          opacity: 0.12,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      scanMesh.rotation.x = -Math.PI * 0.5;
      holoScanPlane.add(scanMesh);
      var scanBorder = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(L * 1.08, 0.04, B * 1.08)),
        new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.88 })
      );
      holoScanPlane.add(scanBorder);
      holoScanPlane.position.y = -D * 0.35;
      holoFxGroup.add(holoScanPlane);

      // 5. 75 Drifting Holographic Light Motes rising gently around the projection
      var moteCount = 75;
      var moteArr = new Float32Array(moteCount * 3);
      for (var mi = 0; mi < moteCount; mi++) {
        moteArr[mi * 3] = (Math.random() - 0.5) * L * 1.35;
        moteArr[mi * 3 + 1] = -D + Math.random() * (D + 5.8);
        moteArr[mi * 3 + 2] = (Math.random() - 0.5) * B * 1.35;
      }
      var moteGeo = new THREE.BufferGeometry();
      moteGeo.setAttribute("position", new THREE.BufferAttribute(moteArr, 3));
      holoMotes = new THREE.Points(
        moteGeo,
        new THREE.PointsMaterial({
          color: 0x67e8f9,
          size: 0.34,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      holoFxGroup.add(holoMotes);
    }

    function setHoloMode(on, openVoiceDrawer) {
      holoMode = Boolean(on);
      var btn = document.getElementById("wt3dsHoloBtn");
      if (btn) btn.classList.toggle("active", holoMode);
      var qh = document.getElementById("btnQuickHolo");
      if (qh) qh.classList.toggle("active", holoMode);
      if (holoMode && openVoiceDrawer && activeDrawer !== "holo") {
        activeDrawer = "holo";
        syncDrawerVisibility();
      }
      rebuildPlant(false);
      if (holoMode) {
        var vi = isVi();
        var greet = vi
          ? "<b>⚡ J.A.R.V.I.S Hologram Đã Sẵn Sàng.</b> Chạm <b>🎙️ Nói AI</b> hoặc bấm chip mẫu để nâng công suất, đổi khu đất, cắt lớp hay soi bể trực tiếp!"
          : "<b>⚡ J.A.R.V.I.S Hologram Online.</b> Tap <b>🎙️ Voice AI</b> or a quick chip to resize flow, switch lot geometry, slice, or inspect any tank!";
        showJarvisReply(greet, false);
        updateHoloTelemetry();
      } else {
        holoReplyVisible = false;
        syncHoloHudVisibility();
      }
      if (renderer && scene && camera) renderer.render(scene, camera);
    }

    /* ── 2-Way Natural-Language J.A.R.V.I.S Voice Co-Design Engine ── */
    function stripDiacritics(str) {
      try {
        return String(str || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d");
      } catch (_) {
        return String(str || "").toLowerCase();
      }
    }

    function findTankForQuery(norm) {
      if (!built || !built.tankMetas || !built.tankMetas.length) return null;
      var codeMatch = norm.match(/\btk[-\s]?0?(\d{1,2})\b/);
      if (codeMatch) {
        var num = Number(codeMatch[1]);
        var padded = "TK-" + (num < 10 ? "0" + num : String(num));
        for (var c = 0; c < built.tankMetas.length; c++) {
          if (String(built.tankMetas[c].tk.code || "").toUpperCase() === padded) return built.tankMetas[c];
        }
      }
      var kwMap = [
        { re: /\b(be lang|lang|clarifier|lamella)\b/, keys: ["clar", "lang", "settl", "lamella"] },
        { re: /\b(uasb|ky khi)\b/, keys: ["uasb", "anaerob"] },
        { re: /\b(sinh hoc|hieu khi|aerotank|aeration|mbbr|mbr|sbr|bio)\b/, keys: ["bio", "mbbr", "mbr", "sbr", "aer"] },
        { re: /\b(dieu hoa|equaliz|\beq\b)\b/, keys: ["eq", "dieu"] },
        { re: /\b(anoxic|thieu khi)\b/, keys: ["anox"] },
        { re: /\b(daf|tuyen noi)\b/, keys: ["daf"] },
        { re: /\b(keo tu|hoa ly|coag|floc)\b/, keys: ["coag", "floc"] },
        { re: /\b(khu trung|clorin|disinf|uv)\b/, keys: ["disinf", "clor", "uv"] },
        { re: /\b(nen bun|chua bun|sludge|thick)\b/, keys: ["sludg", "thick", "bun"] },
        { re: /\b(aop|fenton|ozon)\b/, keys: ["aop"] },
        { re: /\b(\bro\b|tai su dung|reuse)\b/, keys: ["ro", "reuse"] }
      ];
      for (var k = 0; k < kwMap.length; k++) {
        if (!kwMap[k].re.test(norm)) continue;
        for (var i = 0; i < built.tankMetas.length; i++) {
          var m = built.tankMetas[i];
          var hay = stripDiacritics((m.id || "") + " " + (m.tk.parentId || "") + " " + (m.tk.code || "") + " " + (m.tk.name || "") + " " + localizeTankName(m.tk));
          for (var j = 0; j < kwMap[k].keys.length; j++) {
            if (hay.indexOf(kwMap[k].keys[j]) !== -1) return m;
          }
        }
      }
      return null;
    }

    function describeTankForTour(meta, vi) {
      var tk = meta.tk || {};
      var key = stripDiacritics((meta.id || "") + " " + (tk.parentId || "") + " " + (tk.code || "") + " " + (tk.name || ""));
      var tName = localizeTankName(tk);
      var dimStr = meta.tw.toFixed(1) + " × " + meta.th.toFixed(1) + " × " + meta.D.toFixed(1) + " m";
      var vol = Math.round(meta.innerW * meta.innerH * Math.max(1, meta.waterH || (meta.D - 0.5)));
      var hrtNum = parseFloat(String(tk.hrt || "").replace(",", "."));
      var hrtVal = (Number.isFinite(hrtNum) && hrtNum > 0) ? (hrtNum.toFixed(1) + (vi ? " giờ" : " h")) : "";
      var role = "";
      if (key.indexOf("scr") !== -1 || key.indexOf("screen") !== -1 || key.indexOf("chan rac") !== -1) {
        role = vi
          ? "tách rác thô và cặn cát ngay đầu vào, bảo vệ toàn bộ bơm chìm và đường ống phía sau."
          : "removes coarse screenings and grit upfront to protect downstream submersible pumps and piping.";
      } else if (key.indexOf("eq") !== -1 || key.indexOf("dieu hoa") !== -1) {
        role = vi
          ? "ổn định lưu lượng và nồng độ ô nhiễm giờ cao điểm, có khuấy trộn tránh lắng cặn và phát sinh mùi kỵ khí."
          : "buffers peak flow and organic shocks with continuous mixing to prevent solids settling and odors.";
      } else if (key.indexOf("daf") !== -1 || key.indexOf("tuyen noi") !== -1) {
        role = vi
          ? "dùng vi bọt khí siêu mịn bão hòa áp lực tách nhanh dầu mỡ và chất rắn lơ lửng trước khi vào sinh học."
          : "uses pressurized micro-bubbles to float fats, oils, grease, and suspended solids ahead of biology.";
      } else if (key.indexOf("coag") !== -1 || key.indexOf("keo tu") !== -1 || key.indexOf("floc") !== -1) {
        role = vi
          ? "châm hóa chất PAC và Polymer kết bông keo tụ hóa lý để loại bỏ độ màu, photpho và cặn mịn."
          : "doses PAC coagulant and polymer to destabilize colloids, color, phosphorus, and fine suspended solids.";
      } else if (key.indexOf("uasb") !== -1 || key.indexOf("ky khi") !== -1 || key.indexOf("anaerob") !== -1) {
        role = vi
          ? "phân hủy kỵ khí nước thải COD cao qua tầng bùn hạt và bộ tách 3 pha, giảm mạnh tải cho cụm hiếu khí và thu hồi khí sinh học."
          : "treats high-strength COD anaerobically through a granular sludge blanket and 3-phase separator while recovering biogas.";
      } else if (key.indexOf("anox") !== -1 || key.indexOf("thieu khi") !== -1) {
        role = vi
          ? "khử nitrat tuần hoàn nội bộ về khí Nitơ tự do và tận dụng nguồn cacbon đầu vào để thu hồi lại độ kiềm."
          : "denitrifies recycled nitrate to nitrogen gas using influent carbon while recovering alkalinity.";
      } else if (key.indexOf("mbr") !== -1) {
        role = vi
          ? "kết hợp sinh học mật độ cao và lọc màng siêu lọc UF, thay thế hoàn toàn bể lắng thứ cấp và cho nước đầu ra cực trong."
          : "combines high-MLSS biological oxidation with ultrafiltration membranes, eliminating secondary clarifiers.";
      } else if (key.indexOf("sbr") !== -1) {
        role = vi
          ? "vận hành theo chu kỳ nạp, phản ứng, lắng và thu nước trong cùng một bể mẻ, rất gọn mặt bằng."
          : "runs sequential fill, react, settle, and decant cycles inside one compact batch basin.";
      } else if (key.indexOf("bio") !== -1 || key.indexOf("mbbr") !== -1 || key.indexOf("aer") !== -1 || key.indexOf("sinh hoc") !== -1) {
        role = vi
          ? "cung cấp oxy hòa tan qua hệ đĩa phân phối khí mịn để vi sinh hiếu khí xử lý triệt để BOD và nitrat hóa Amoni."
          : "supplies dissolved oxygen via fine-bubble diffusers for aerobic BOD oxidation and ammonia nitrification.";
      } else if (key.indexOf("clar") !== -1 || key.indexOf("lang") !== -1) {
        role = vi
          ? "tách bùn hoạt tính bằng trọng lực nhờ cầu gạt bùn chậm, tuần hoàn bùn RAS về đầu bể sinh học và thu nước trong qua máng tràn."
          : "separates activated sludge by gravity with a slow scraper, returning RAS to biology and discharging clear effluent.";
      } else if (key.indexOf("disinf") !== -1 || key.indexOf("clor") !== -1 || key.indexOf("uv") !== -1 || key.indexOf("khu trung") !== -1) {
        role = vi
          ? "khử trùng diệt Coliform bằng bể tiếp xúc Clo hoặc đèn UV trước khi xả ra nguồn tiếp nhận đạt quy chuẩn."
          : "inactivates pathogens and coliforms via chlorine contact or UV disinfection before compliant discharge.";
      } else if (key.indexOf("aop") !== -1 || key.indexOf("fenton") !== -1 || key.indexOf("ozon") !== -1) {
        role = vi
          ? "oxy hóa nâng cao bẻ gãy các mạch hữu cơ khó phân hủy sinh học và xử lý triệt để độ màu."
          : "applies advanced oxidation to break down recalcitrant COD and remove residual color.";
      } else if (key.indexOf("sludg") !== -1 || key.indexOf("bun") !== -1 || key.indexOf("thick") !== -1) {
        role = vi
          ? "nén và cô đặc bùn dư nhằm giảm thể tích trước khi bơm qua máy ép bùn tách nước."
          : "thickens waste sludge to cut volume before mechanical dewatering.";
      } else {
        role = vi
          ? "là công trình công nghệ chính đảm bảo chuỗi xử lý liên tục của trạm."
          : "serves as a key treatment unit in the continuous plant process train.";
      }
      var html = vi
        ? ("<b>" + (tk.code || "") + " · " + tName + "</b> (" + dimStr + " · V≈" + vol + " m³" + (hrtVal ? " · HRT " + hrtVal : "") + "): " + role)
        : ("<b>" + (tk.code || "") + " · " + tName + "</b> (" + dimStr + " · V≈" + vol + " m³" + (hrtVal ? " · HRT " + hrtVal : "") + "): " + role);
      var spoken = vi
        ? ((tk.code || "") + ", " + tName + ", kích thước " + meta.tw.toFixed(1) + " nhân " + meta.th.toFixed(1) + " mét, sâu " + meta.D.toFixed(1) + " mét, thể tích khoảng " + vol + " mét khối" + (hrtVal ? ", thời gian lưu " + hrtVal : "") + ". Bể này có nhiệm vụ " + role)
        : ((tk.code || "") + ", " + tName + ", dimensions " + meta.tw.toFixed(1) + " by " + meta.th.toFixed(1) + " meters, depth " + meta.D.toFixed(1) + " meters, volume about " + vol + " cubic meters" + (hrtVal ? ", retention " + hrtVal : "") + ". It " + role);
      return { html: html, spoken: spoken };
    }

    function buildJarvisTourStops() {
      var vi = isVi();
      var api = window.__wtBuilderVoiceApi;
      var snap = api && typeof api.getSnapshot === "function" ? api.getSnapshot() : null;
      var stops = [];
      if (!built) return stops;

      var qNum = snap && snap.state ? Number(snap.state.flow_m3d || 500) : 500;
      var bioMode = snap && snap.state ? String(snap.state.bio_mode || "MBBR") : "MBBR";
      var layDesc = built.isDetached
        ? (vi ? "cụm bể rời khu công nghiệp" : "detached industrial campus")
        : (vi ? "khối bê tông cốt thép hợp khối" : "monolithic concrete block");

      // Collect unique primary process tanks in hydraulic order (skip duplicate twin train _t2)
      var primaryTanks = [];
      var seenCodes = {};
      (built.tankMetas || []).forEach(function (m) {
        if (!m || !m.tk) return;
        if (/_t2$/i.test(m.id || "")) return;
        var cd = String(m.tk.code || m.id || "");
        if (seenCodes[cd]) return;
        seenCodes[cd] = true;
        primaryTanks.push(m);
      });

      // Stop 0: Overview Intro
      stops.push({
        type: "overview",
        html: vi
          ? ("Chào mừng bạn tham quan 3D trạm XLNT <b>" + qNum.toLocaleString() + " m³/ngày</b> (lõi <b>" + bioMode + "</b>, bố trí " + layDesc + ", kích thước <b>" + built.L.toFixed(1) + "×" + built.B.toFixed(1) + "m</b>, gồm <b>" + primaryTanks.length + "</b> hạng mục bể chính). Hãy đi theo dòng nước từ đầu vào đến đầu ra!")
          : ("Welcome to the 3D tour of this <b>" + qNum.toLocaleString() + " m³/day</b> wastewater plant (<b>" + bioMode + "</b> core, " + layDesc + ", footprint <b>" + built.L.toFixed(1) + "×" + built.B.toFixed(1) + "m</b>, <b>" + primaryTanks.length + "</b> main basins). Let's follow the water from headworks to outfall!"),
        spoken: vi
          ? ("Chào mừng bạn tham quan trạm xử lý nước thải công suất " + qNum + " mét khối mỗi ngày, công nghệ " + bioMode + ", bố trí dạng " + layDesc + " với " + primaryTanks.length + " hạng mục bể chính. Mình sẽ dắt bạn đi một vòng theo đúng chiều dòng chảy từ đầu vào đến đầu ra.")
          : ("Welcome to the guided 3D tour of this " + qNum + " cubic meters per day " + bioMode + " wastewater plant with " + primaryTanks.length + " main process basins. Let's walk through the train from headworks to outfall.")
      });

      // Stops 1..N: Each primary process tank
      primaryTanks.slice(0, 9).forEach(function (meta) {
        var d = describeTankForTour(meta, vi);
        stops.push({
          type: "tank",
          meta: meta,
          html: d.html,
          spoken: d.spoken
        });
      });

      // Optional Stop: Auxiliary Utility Campus (NH-02 Blower, NH-03 Chemical, NH-04 Dewatering)
      var auxList = (built.auxBuildings || []).filter(function (b) { return b && b.kind !== "pond"; });
      if (auxList.length) {
        var sumX = 0, sumZ = 0;
        auxList.forEach(function (b) { sumX += b.cx; sumZ += b.cz; });
        var acx = sumX / auxList.length;
        var acz = sumZ / auxList.length;
        var auxNames = auxList.map(function (b) { return (b.code ? b.code + " " : "") + (b.label || ""); }).join(", ");
        stops.push({
          type: "aux",
          cx: acx,
          cz: acz,
          span: Math.max(12, auxList.length * 6),
          html: vi
            ? ("<b>Khu nhà kỹ thuật phụ trợ</b> (" + auxNames + "): bố trí tập trung máy thổi khí có tủ điều khiển MCC, khu pha châm hóa chất tự động và khu ép bùn tách nước gần đường giao thông nội bộ để xe bùn và xe hóa chất ra vào thuận tiện.")
            : ("<b>Utility & Support Buildings</b> (" + auxNames + "): houses the aeration blowers and MCC switchgear, automated chemical dosing skids, and sludge dewatering room right along the internal road for safe truck access."),
          spoken: vi
            ? ("Tiếp theo là cụm nhà kỹ thuật phụ trợ gồm nhà máy thổi khí và tủ điện MCC, nhà pha châm hóa chất và nhà ép bùn. Cụm này nằm sát trục đường nội bộ để xe bồn hóa chất và xe chở bùn ép ra vào an toàn.")
            : ("Next is the utility zone housing the aeration blowers, MCC electrical room, chemical dosing skids, and sludge dewatering press, placed along the access road for safe truck delivery.")
        });
      }

      // Final Stop: Overview + Audit Verdict
      var scoreTxt = snap && snap.aud ? (snap.aud.score + "/100") : "";
      var effTxt = snap && snap.eng
        ? (vi
            ? ("nước sau xử lý ước đạt COD " + snap.eng.effCod + " và Amoni " + snap.eng.effNh4 + " miligam trên lít")
            : ("projected effluent is COD " + snap.eng.effCod + " and ammonia " + snap.eng.effNh4 + " milligrams per liter"))
        : "";
      stops.push({
        type: "outro",
        html: vi
          ? ("<b>Hoàn tất vòng tham quan 3D!</b>" + (scoreTxt ? " Điểm thẩm tra trạm: <b>" + scoreTxt + "</b>" : "") + (snap && snap.eng ? " · COD đầu ra <b>" + snap.eng.effCod + "</b>, NH₄ <b>" + snap.eng.effNh4 + " mg/L</b>." : ".") + " Bạn có thể bấm bất kỳ bể nào để xem chi tiết hoặc ra lệnh đổi công suất, cắt lớp trực tiếp!")
          : ("<b>3D Plant Tour Complete!</b>" + (scoreTxt ? " Audit score: <b>" + scoreTxt + "</b>" : "") + (snap && snap.eng ? " · Effluent COD <b>" + snap.eng.effCod + "</b>, NH₄ <b>" + snap.eng.effNh4 + " mg/L</b>." : ".") + " Tap any basin to inspect or speak any design adjustment!"),
        spoken: vi
          ? ("Chúng ta vừa đi hết một vòng tham quan khu xử lý nước thải." + (scoreTxt ? " Trạm đạt điểm thẩm tra " + snap.aud.score + " trên 100, " : " ") + effTxt + ". Bạn có thể nói tiếp để điều chỉnh công suất, đổi khu đất hoặc cắt lớp soi bên trong từng bể nhé.")
          : ("That completes our 3D plant walkthrough." + (scoreTxt ? " Current audit score is " + snap.aud.score + " out of 100, " : " ") + effTxt + ". Feel free to speak any flow, layout, or section slice change.")
      });

      return stops;
    }

    function advanceJarvisTour(idx, seq) {
      if (!jarvisTourActive || seq !== jarvisTourSeq) return;
      if (idx >= jarvisTourStops.length) {
        jarvisTourActive = false;
        syncTourControlsUi();
        return;
      }
      jarvisTourIdx = idx;
      var stop = jarvisTourStops[idx];
      var total = jarvisTourStops.length;
      var vi = isVi();
      var badge = vi
        ? ("<b>🚶 Tham quan 3D (" + (idx + 1) + "/" + total + "):</b> ")
        : ("<b>🚶 3D Tour (" + (idx + 1) + "/" + total + "):</b> ");

      if (stop.type === "overview") {
        pinnedTankId = null;
        autoFocusTankId = null;
        applyFocusedTank(null, false);
        flyToView("iso");
      } else if (stop.type === "tank" && stop.meta) {
        pinnedTankId = stop.meta.id;
        autoFocusTankId = null;
        applyFocusedTank(stop.meta, true);
        flyToTank(stop.meta);
      } else if (stop.type === "aux" && THREE && camera && controls) {
        pinnedTankId = null;
        autoFocusTankId = null;
        applyFocusedTank(null, false);
        autoSpin = false;
        var sp = stop.span || 16;
        camGoal = {
          pos: new THREE.Vector3(stop.cx + sp * 0.95, Math.max(5.5, sp * 0.55), stop.cz + sp * 1.05),
          tgt: new THREE.Vector3(stop.cx, 0.5, stop.cz)
        };
      } else if (stop.type === "outro") {
        pinnedTankId = null;
        autoFocusTankId = null;
        applyFocusedTank(null, false);
        flyToView("iso");
        autoSpin = true;
        var spB = document.getElementById("wt3dsSpin");
        if (spB) spB.classList.add("active");
      }

      showJarvisReply(badge + stop.html, ttsEnabled);
      if (renderer && scene && camera) renderer.render(scene, camera);

      speakJarvis(stop.spoken, function () {
        if (!jarvisTourActive || seq !== jarvisTourSeq) return;
        if (idx + 1 >= total) {
          jarvisTourActive = false;
          syncTourControlsUi();
          return;
        }
        jarvisTourTimer = setTimeout(function () {
          advanceJarvisTour(idx + 1, seq);
        }, 700);
      });
    }

    function startJarvisTour() {
      stopJarvisTour(false);
      var stops = buildJarvisTourStops();
      if (!stops.length) return false;
      jarvisTourActive = true;
      jarvisTourStops = stops;
      jarvisTourIdx = -1;
      jarvisTourSeq += 1;
      syncTourControlsUi();
      advanceJarvisTour(0, jarvisTourSeq);
      return true;
    }

    function executeJarvisCommand(rawText) {
      var text = String(rawText || "").trim();
      if (!text) return null;
      var norm = stripDiacritics(text);
      var vi = isVi();
      var api = window.__wtBuilderVoiceApi;
      var actions = [];

      // 0. Guided 3D Plant Walkthrough Tour controls (start / stop / next)
      if (jarvisTourActive && /\b(dung tham quan|dung tour|ngung tham quan|stop tour|end tour|thoi dung|dung lai)\b/.test(norm)) {
        stopJarvisTour(true);
        return { actions: ["stop_tour"], reply: "stopped" };
      }
      if (jarvisTourActive && /\b(tiep theo|be tiep|diem tiep|bo qua|next|skip)\b/.test(norm)) {
        if (jarvisTourTimer) { clearTimeout(jarvisTourTimer); jarvisTourTimer = 0; }
        stopJarvisSpeech();
        advanceJarvisTour(jarvisTourIdx + 1, jarvisTourSeq);
        return { actions: ["next_tour_stop"], reply: "next" };
      }
      var wantsGuidedTour =
        /\b(tham quan|di mot vong|di 1 vong|dat toi di|dan toi di|dan di|gioi thieu tung be|gioi thieu tram|gioi thieu khu|gioi thieu cong trinh|thuyet minh 3d|chay tour|guided tour|walkthrough|walk me through|show me around|take me around|tour the plant|plant tour|guide me)\b/.test(norm) ||
        (/\b(vong|tour)\b/.test(norm) && /\b(tram|khu|xu ly|nuoc thai|be|plant|wwtp)\b/.test(norm));
      if (wantsGuidedTour) {
        if (startJarvisTour()) {
          return { actions: ["guided_3d_tour"], reply: "started" };
        }
      }
      // Any other explicit command stops an active tour cleanly first
      if (jarvisTourActive) stopJarvisTour(false);

      // 1. Hologram mode toggle
      if (/\b(hologram|holo|tony stark|jarvis)\b/.test(norm)) {
        if (/\b(tat|off|thoat|be tong|thuc te|concrete|normal)\b/.test(norm)) {
          setHoloMode(false, false);
          actions.push(vi ? "tắt Hologram về chế độ bê tông thực tế" : "disabled Hologram (outdoor concrete restored)");
        } else if (/\b(bat|on|mo|kich hoat|enable)\b/.test(norm) || norm === "hologram") {
          setHoloMode(true, false);
          actions.push(vi ? "bật chế độ Hologram" : "activated Hologram mode");
        }
      } else if (/\b(be tong thuc te|tat hologram|concrete mode)\b/.test(norm)) {
        setHoloMode(false, false);
        actions.push(vi ? "trở về chế độ bê tông thực tế" : "restored realistic concrete mode");
      }

      // 1b. Day / Sunset / Night & Rain Weather toggles (strictly excludes "m3/ngay"!)
      var wantsSunset = /\b(hoang hon|buoi chieu|chieu ta|nang chieu|sunset|golden hour|dusk|twilight)\b/.test(norm);
      var wantsNight = /\b(ban dem|che do dem|troi toi|buoi toi|bat den|anh sang dem|night mode|nighttime|night view|switch to night|turn on night|dark sky)\b/.test(norm) ||
        (/\bdem\b/.test(norm) && /\b(che do|chuyen|bat|xem|sang|mode)\b/.test(norm));
      var wantsDay = /\b(ban ngay|che do ngay|troi sang|buoi sang|anh sang ngay|day mode|daytime|day view|switch to day|sunlight)\b/.test(norm);
      if (wantsSunset) {
        setTimeOfDay("sunset", false);
        actions.push(vi ? "bật chế độ Hoàng hôn (nắng chiều & đèn sân bắt đầu sáng)" : "switched to Golden Hour Sunset mode");
      } else if (wantsNight) {
        setTimeOfDay("night", false);
        actions.push(vi ? "bật chế độ Ban đêm (đèn sân trạm & bầu trời sao)" : "switched to Night Mode (yard floodlights & starry sky)");
      } else if (wantsDay) {
        setTimeOfDay("day", false);
        actions.push(vi ? "chuyển về chế độ Ban ngày (ánh nắng thực tế)" : "switched to Day Mode (natural sunlight)");
      }
      var wantsRainOff = /\b(tat mua|tanh mua|het mua|ngung mua|dung mua|troi quang|stop rain|clear weather|dry weather|rain off|no rain)\b/.test(norm);
      var wantsRainOn = !wantsRainOff && /\b(bat mua|troi mua|mua rao|con mua|che do mua|mua bao|rain|rainstorm|storm|raining)\b/.test(norm);
      if (wantsRainOff) {
        setRainMode(false, false);
        actions.push(vi ? "tắt mưa, trời quang trở lại" : "turned rain off (clear weather)");
      } else if (wantsRainOn) {
        setRainMode(true, false);
        actions.push(vi ? "bật hiệu ứng Mưa rào 3D & mặt đường ướt" : "enabled 3D Rainstorm & wet reflective pavement");
      }

      // 2. Flow Q (m3/d) — handles "3000 m3", "2 nghìn rưỡi", "2.5k", "lên 4000", "flow 1500"
      var qVal = null;
      var mHalfK = norm.match(/(\d+)\s*(?:nghin|ngan)\s*ruoi/);
      if (mHalfK) {
        qVal = (Number(mHalfK[1]) + 0.5) * 1000;
      } else {
        var mK = norm.match(/(?:len|dat|luu luong|cong suat|flow|q\s*=|set)?\s*(\d+(?:[.,]\d+)?)\s*(?:k\b|nghin|ngan)/);
        if (mK && !/\bx\s*\d/.test(mK[0])) {
          qVal = Math.round(Number(mK[1].replace(",", ".")) * 1000);
        } else {
          var mNum = norm.match(/(?:cong suat|luu luong|flow|nang|tang|giam|chinh|set|q\s*=|len|xuong)[^0-9]{0,14}(\d[\d.,]*)(?:\s*m3|\s*khoi|\s*m³)?/) ||
                     norm.match(/(\d{3,5})\s*(?:m3|m³|khoi)/);
          if (mNum) {
            var rawN = Number(mNum[1].replace(/[.,](?=\d{3}\b)/g, "").replace(",", "."));
            if (rawN >= 50 && rawN <= 10000) qVal = Math.round(rawN);
          }
        }
      }
      if (qVal !== null && api && typeof api.setFlow === "function") {
        api.setFlow(qVal);
        actions.push(vi ? ("công suất Q = " + qVal.toLocaleString() + " m³/ngày") : ("flow Q = " + qVal.toLocaleString() + " m³/d"));
      }

      // 3. Site Lot dimensions L x B (e.g. "khu đất 60 x 50", "site 70x60")
      var mSite = norm.match(/(?:khu dat|dat|site|lot|dien tich)\s*(?:la\s*)?(\d{2,3})\s*[x×*]\s*(\d{2,3})/) ||
                  norm.match(/\b(\d{2,3})\s*[x×*]\s*(\d{2,3})\s*m\b/);
      if (mSite) {
        var nl = Math.max(10, Math.min(300, Number(mSite[1])));
        var nb = Math.max(10, Math.min(300, Number(mSite[2])));
        landL = nl;
        landB = nb;
        landEnabled = true;
        var inpL = document.getElementById("wt3dsLandL");
        var inpB = document.getElementById("wt3dsLandB");
        var wL = document.getElementById("wizSiteL");
        var wB = document.getElementById("wizSiteB");
        var lTog = document.getElementById("wt3dsLandTog");
        if (inpL) inpL.value = String(nl);
        if (inpB) inpB.value = String(nb);
        if (wL) wL.value = String(nl);
        if (wB) wB.value = String(nb);
        if (lTog) lTog.classList.add("active");
        rebuildLandBoundary();
        actions.push(vi ? ("khu đất " + nl + "×" + nb + "m") : ("site lot " + nl + "×" + nb + "m"));
      }

      // 4. Bio Core (check MBBR before MBR!)
      if (api && typeof api.setBioMode === "function") {
        if (/\bmbbr\b/.test(norm)) {
          api.setBioMode("MBBR");
          actions.push(vi ? "lõi sinh học MBBR" : "MBBR bio core");
        } else if (/\bmbr\b/.test(norm)) {
          api.setBioMode("MBR");
          actions.push(vi ? "lõi màng lọc MBR" : "MBR membrane core");
        } else if (/\bsbr\b/.test(norm)) {
          api.setBioMode("SBR");
          actions.push(vi ? "lõi bể mẻ SBR" : "SBR batch core");
        } else if (/\b(cas|bun hoat tinh)\b/.test(norm)) {
          api.setBioMode("CAS");
          actions.push(vi ? "lõi bùn hoạt tính CAS" : "CAS bio core");
        }
      }

      // 5. Treatment Stages (only when add/remove verb is explicitly present so "soi bể lắng" focuses instead of toggling!)
      var hasAdd = /\b(them|bo sung|bat|lap|gan|add|enable|include|turn on)\b/.test(norm);
      var hasRem = /\b(bo|xoa|tat|go|khong dung|remove|disable|drop|turn off)\b/.test(norm) && !/\bbo cuc\b/.test(norm);
      if (api && typeof api.toggleStage === "function" && (hasAdd || hasRem)) {
        var enableSt = hasAdd || !hasRem;
        var stageRules = [
          { id: "uasb", re: /\b(uasb|ky khi)\b/, lbl: "UASB" },
          { id: "daf", re: /\b(daf|tuyen noi)\b/, lbl: "DAF" },
          { id: "coag", re: /\b(keo tu|coag|hoa ly|lamella)\b/, lbl: vi ? "Keo tụ–Tạo bông" : "Coagulation" },
          { id: "anoxic", re: /\b(anoxic|thieu khi|khu nito)\b/, lbl: "Anoxic" },
          { id: "aop", re: /\b(aop|fenton|ozon)\b/, lbl: "AOP" },
          { id: "ro", re: /\b(\bro\b|tai su dung|reuse)\b/, lbl: "RO" }
        ];
        for (var sr = 0; sr < stageRules.length; sr++) {
          if (stageRules[sr].re.test(norm)) {
            api.toggleStage(stageRules[sr].id, enableSt);
            actions.push((enableSt ? (vi ? "thêm " : "added ") : (vi ? "bỏ " : "removed ")) + stageRules[sr].lbl);
          }
        }
      }

      // 6. Layout Topology & Auto-Match Lot
      if (api && typeof api.setLayout === "function") {
        if (/\b(tu chon bo cuc|tu khop|auto match|auto fit|phu hop nhat)\b/.test(norm) && typeof api.autoMatchLot === "function") {
          var best = api.autoMatchLot();
          actions.push(vi ? ("tự chọn bố cục tối ưu " + (best ? best.pattern.toUpperCase() : "")) : ("auto-matched " + (best ? best.pattern.toUpperCase() : "") + " layout"));
        } else if (/\b(dat vuong|hinh vuong|vuong|square)\b/.test(norm)) {
          api.setLayout("detached", "square");
          actions.push(vi ? "bố cục KCN đất vuông (2×2)" : "Square courtyard campus layout");
        } else if (/\b(chu l|goc l|l-shape|lshape)\b/.test(norm)) {
          api.setLayout("detached", "lshape");
          actions.push(vi ? "bố cục KCN góc chữ L" : "L-Shape corner campus layout");
        } else if (/\b(dat chat|chat hep|compact|giam cay xanh|tiet kiem dat)\b/.test(norm)) {
          api.setLayout("detached", "compact");
          actions.push(vi ? "bố cục KCN đất chật (Compact)" : "Tight-lot Compact layout");
        } else if (/\b(hanh lang|tuyen tinh|linear|cum be roi|be roi|detached)\b/.test(norm)) {
          api.setLayout("detached", "linear");
          actions.push(vi ? "bố cục cụm bể rời hành lang" : "Linear detached campus layout");
        } else if (/\b(hop khoi|monolith)\b/.test(norm) && /\b(be ngam|dat ngam|underground)\b/.test(norm)) {
          api.setLayout("monolith", "underground");
          actions.push(vi ? "bể hợp khối đặt ngầm" : "underground monolith block");
        } else if (/\b(hop khoi|monolith)\b/.test(norm)) {
          api.setLayout("monolith", "above");
          actions.push(vi ? "bể hợp khối đặt nổi" : "above-ground monolith block");
        }
      }

      // 6b. Tank Elevation vs Ground Level (Above / Semi-Buried / Underground)
      if (api && typeof api.setElevation === "function") {
        if (/\b(nua noi|nua chim|ban ngam|semi[-\s]?buried|half[-\s]?buried)\b/.test(norm)) {
          api.setElevation("semi");
          actions.push(vi ? "đổi cao độ bể sang Nửa nổi nửa chìm (±0.00m giữa thành bể)" : "switched tank elevation to Semi-Buried (±0.00m mid-wall)");
        } else if (/\b(dat ngam|be ngam|underground|buried)\b/.test(norm) && !/\b(hop khoi|monolith)\b/.test(norm)) {
          api.setElevation("underground");
          actions.push(vi ? "đổi cao độ bể sang Đặt ngầm dưới mặt đất" : "switched tank elevation to Underground buried");
        } else if (/\b(dat noi|be noi|above[-\s]?ground)\b/.test(norm) && !/\b(hop khoi|monolith)\b/.test(norm)) {
          api.setElevation("above");
          actions.push(vi ? "đổi cao độ bể sang Đặt nổi trên mặt đất" : "switched tank elevation to Above Ground");
        }
      }

      // 7. Tank Depth H
      var mDepth = norm.match(/(?:chieu sau|sau be|depth|sau h|h\s*=)\s*(\d+(?:[.,]\d+)?)\s*m?/);
      if (mDepth) {
        var hVal = Number(mDepth[1].replace(",", "."));
        if (hVal >= 3.0 && hVal <= 7.0) {
          setDepthH(hVal, true);
          actions.push("H = " + hVal.toFixed(1) + "m");
        }
      }

      // 8. Live Section Slice (Cắt lớp)
      var mSlice = norm.match(/(?:cat lop|cat|slice|section|xuyen)\s*(?:doc|sau|ngang|depth|length)?\s*(\d{2,3})\s*%?/);
      if (mSlice) {
        var pct = Math.max(15, Math.min(100, Math.round(Number(mSlice[1]))));
        if (/\b(sau|ngang|depth|horizontal)\b/.test(norm)) sliceAxis = "y";
        else if (/\b(doc|length|vertical)\b/.test(norm)) sliceAxis = "x";
        slicePct = pct;
        var slEl = document.getElementById("wt3dsSlice");
        var slValEl = document.getElementById("wt3dsSliceVal");
        if (slEl) slEl.value = String(pct);
        if (slValEl) slValEl.textContent = pct + "%";
        updateClipping();
        actions.push(vi ? ("cắt lớp 3D ở " + pct + "%") : ("3D section slice at " + pct + "%"));
      } else if (/\b(bo cat|hien day du|reset slice|full plant|100%)\b/.test(norm)) {
        slicePct = 100;
        var slEl2 = document.getElementById("wt3dsSlice");
        var slValEl2 = document.getElementById("wt3dsSliceVal");
        if (slEl2) slEl2.value = "100";
        if (slValEl2) slValEl2.textContent = "100%";
        updateClipping();
        actions.push(vi ? "mở lại 100% mô hình" : "restored 100% full model");
      }

      // 9. Focus & Zoom Specific Tank ("soi bể lắng", "focus TK-07", "zoom UASB") or General Camera Zoom In/Out
      var wantsFocus = /\b(soi|zoom|phong to|tap trung|xem gan|focus|inspect|tk[-\s]?\d+)\b/.test(norm);
      var focusedTarget = false;
      if (wantsFocus) {
        var targetMeta = findTankForQuery(norm);
        if (targetMeta) {
          focusedTarget = true;
          pinnedTankId = targetMeta.id;
          autoFocusTankId = null;
          applyFocusedTank(targetMeta, true);
          flyToTank(targetMeta);
          var tName = localizeTankName(targetMeta.tk);
          actions.push(vi
            ? ("soi cận cảnh " + targetMeta.tk.code + " · " + tName + " (" + targetMeta.tw.toFixed(1) + "×" + targetMeta.th.toFixed(1) + "×" + targetMeta.D.toFixed(1) + "m)")
            : ("focused " + targetMeta.tk.code + " · " + tName + " (" + targetMeta.tw.toFixed(1) + "×" + targetMeta.th.toFixed(1) + "×" + targetMeta.D.toFixed(1) + "m)"));
        }
      }
      if (!focusedTarget && camera && controls && THREE) {
        var wantsZoomIn = /\b(phong to|zoom gan|zoom in|lai gan|gan hon)\b/.test(norm);
        var wantsZoomOut = /\b(thu nho|zoom xa|zoom out|lui ra|xa hon)\b/.test(norm);
        if (wantsZoomIn || wantsZoomOut) {
          var offZ = camera.position.clone().sub(controls.target);
          var sphZ = new THREE.Spherical().setFromVector3(offZ);
          sphZ.radius = Math.max(6, Math.min(240, sphZ.radius * (wantsZoomIn ? 0.62 : 1.55)));
          offZ.setFromSpherical(sphZ);
          camGoal = { pos: controls.target.clone().add(offZ), tgt: controls.target.clone() };
          actions.push(wantsZoomIn ? (vi ? "phóng to cận cảnh" : "zoom in") : (vi ? "thu nhỏ toàn cảnh" : "zoom out"));
        }
      }

      // 10. Camera Presets & Auto-Spin
      if (!wantsFocus) {
        if (/\b(di dao|eye level|walk|mat dat)\b/.test(norm)) {
          flyToView("walk");
          actions.push(vi ? "góc nhìn đi dạo ngang mắt" : "eye-level walkthrough camera");
        } else if (/\b(mat bang|tu tren|top view|plan view)\b/.test(norm)) {
          flyToView("top");
          actions.push(vi ? "góc nhìn mặt bằng từ trên" : "top-down plan view");
        } else if (/\b(mat cat|side view)\b/.test(norm)) {
          flyToView("side");
          actions.push(vi ? "góc nhìn mặt cắt đứng" : "side section view");
        } else if (/\b(toan canh|goc 3d|overview|reset camera|iso)\b/.test(norm)) {
          flyToView("iso");
          actions.push(vi ? "góc nhìn tổng thể 3D" : "3D isometric overview");
        }
      }
      if (/\b(tu xoay|xoay tron|spin|rotate|orbit)\b/.test(norm)) {
        var stopSpin = /\b(dung|tat|ngung|stop|off)\b/.test(norm);
        autoSpin = !stopSpin;
        var spB = document.getElementById("wt3dsSpin");
        if (spB) spB.classList.toggle("active", autoSpin);
        actions.push(autoSpin ? (vi ? "bật tự xoay 360°" : "enabled 360° orbit") : (vi ? "dừng xoay" : "stopped orbit"));
      }

      // 11. Auto-Fix & Peer-Review Audit
      var snap = api && typeof api.getSnapshot === "function" ? api.getSnapshot() : null;
      var wantsFix = /\b(tu khac phuc|sua loi|auto fix|khac phuc)\b/.test(norm);
      var wantsAudit = /\b(tham tra|kiem tra|bay ky thuat|loi gi|audit|review|danh gia|co dat khong)\b/.test(norm);
      if (wantsFix && snap && snap.aud && Array.isArray(snap.aud.issues) && api && typeof api.applyFix === "function") {
        var fixItem = null;
        for (var fi = 0; fi < snap.aud.issues.length; fi++) {
          if (snap.aud.issues[fi].fixId) { fixItem = snap.aud.issues[fi]; break; }
        }
        if (fixItem) {
          api.applyFix(fixItem.fixId);
          snap = api.getSnapshot();
          actions.push(vi ? ("đã tự khắc phục: " + fixItem.title) : ("auto-fixed: " + fixItem.title));
        } else {
          actions.push(vi ? "trạm hiện không còn lỗi tự động sửa nào" : "no remaining auto-fixable issues");
        }
      }

      updateHoloTelemetry();

      // Build crisp JARVIS engineering confirmation & proactive trap check
      if (actions.length > 0 || wantsAudit) {
        snap = api && typeof api.getSnapshot === "function" ? api.getSnapshot() : snap;
        var auditNote = "";
        var plainSpoken = "";
        if (snap && snap.aud) {
          var score = snap.aud.score;
          var topIssues = (snap.aud.issues || []).filter(function (x) { return x.sev === "err" || x.sev === "warn"; }).slice(0, 2);
          if (wantsAudit) {
            var issueDesc = topIssues.length
              ? topIssues.map(function (x) { return "• " + x.title; }).join(" ")
              : (vi ? "Không phát hiện lỗi nghiêm trọng, đạt chuẩn xả thải & bố trí." : "No critical defects detected — effluent and layout compliant.");
            auditNote = (vi
              ? ("<br/>🛡️ <b>Thẩm tra " + score + "/100</b> (COD " + snap.eng.effCod + " · NH₄ " + snap.eng.effNh4 + " mg/L): " + issueDesc)
              : ("<br/>🛡️ <b>Audit " + score + "/100</b> (COD " + snap.eng.effCod + " · NH₄ " + snap.eng.effNh4 + " mg/L): " + issueDesc));
          } else if (topIssues.length) {
            auditNote = (vi
              ? ("<br/>⚠️ <b>Lưu ý bẫy:</b> " + topIssues[0].title + " (Điểm thẩm tra " + score + "/100)")
              : ("<br/>⚠️ <b>Alert:</b> " + topIssues[0].title + " (Audit " + score + "/100)"));
          } else {
            auditNote = vi
              ? (" · ✅ Thẩm tra <b>" + score + "/100</b> (COD " + snap.eng.effCod + ", NH₄ " + snap.eng.effNh4 + " mg/L)")
              : (" · ✅ Audit <b>" + score + "/100</b> (COD " + snap.eng.effCod + ", NH₄ " + snap.eng.effNh4 + " mg/L)");
          }
        }
        var lead = actions.length
          ? (vi ? ("<b>⚡ J.A.R.V.I.S:</b> Đã thực thi " + actions.join(", ") + ".") : ("<b>⚡ J.A.R.V.I.S:</b> Executed " + actions.join(", ") + "."))
          : (vi ? ("<b>⚡ J.A.R.V.I.S:</b> Báo cáo thẩm tra trạm " + (snap ? snap.state.flow_m3d + " m³/ngày" : "") + ":") : ("<b>⚡ J.A.R.V.I.S:</b> Plant audit report:"));
        var fullHtml = lead + auditNote;
        plainSpoken = fullHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        showJarvisReply(fullHtml, ttsEnabled);
        speakJarvis(plainSpoken);
        if (renderer && scene && camera) renderer.render(scene, camera);
        return { actions: actions, reply: plainSpoken, snap: snap };
      }

      // 12. Open-ended Engineering Q&A -> Route to WaterTech AI Worker with live 3D plant context!
      var thinking = vi
        ? ("<b>⚡ J.A.R.V.I.S:</b> Đang phân tích câu hỏi <i>\"" + text.replace(/</g, "&lt;") + "\"</i> theo thông số trạm 3D hiện tại…")
        : ("<b>⚡ J.A.R.V.I.S:</b> Analyzing <i>\"" + text.replace(/</g, "&lt;") + "\"</i> against live 3D plant telemetry…");
      showJarvisReply(thinking, true);

      if (api && api.endpoint) {
        var ctxStr = snap && snap.state && snap.eng
          ? ("Plant Q=" + snap.state.flow_m3d + " m3/d, Bio=" + snap.state.bio_mode + ", Layout=" + snap.state.layout_mode + "/" + (snap.state.detached_pattern || "mono") +
             ", Stages=" + (snap.state.stages || []).join("+") + ", Eff COD=" + snap.eng.effCod + ", NH4=" + snap.eng.effNh4 + ", Audit=" + (snap.aud ? snap.aud.score : "?") + "/100.")
          : "";
        var jProKey = "";
        var jDevId = "web-3d";
        try {
          jProKey = (localStorage.getItem("wt_pro_key") || "").trim();
          jDevId = (localStorage.getItem("wt_device_id") || localStorage.getItem("wt_dev_id") || "web-3d").trim();
        } catch (_) {}
        fetch(api.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: "[JARVIS 3D Co-Design · reply concisely in 2-3 engineering sentences] " + ctxStr + " Question: " + text,
            lang: getLang(),
            page: "custom_process_builder.html",
            lab_title: "3D Parametric Plant Studio",
            pro_key: jProKey,
            device_id: jDevId
          })
        })
          .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
          .then(function (data) {
            var ans = (data && (data.answer || data.reply || data.text || data.message)) || "";
            if (!ans) throw new Error("Empty reply");
            var clean = String(ans).replace(/</g, "&lt;").replace(/\*\*(.*?)\*\*/g, "<b>$1</b>").replace(/\n+/g, "<br/>").slice(0, 620);
            showJarvisReply("<b>⚡ J.A.R.V.I.S:</b> " + clean, ttsEnabled);
            speakJarvis(String(ans).slice(0, 420));
          })
          .catch(function () {
            var fb = vi
              ? "<b>⚡ J.A.R.V.I.S (Offline):</b> Thử nói lệnh trực tiếp như <i>\"Dắt tôi đi 1 vòng tham quan\"</i>, <i>\"Nâng lên 3000 m³/ngày, đất vuông, soi bể lắng\"</i> hoặc <i>\"Thẩm tra lỗi trạm này\"</i>."
              : "<b>⚡ J.A.R.V.I.S (Offline):</b> Try direct 3D commands like <i>\"Give me a 3D plant tour\"</i>, <i>\"Set flow 3000, square lot, focus clarifier\"</i> or <i>\"Audit plant traps\"</i>.";
            showJarvisReply(fb, false);
          });
      }
      return { actions: [], reply: thinking, snap: snap };
    }

    function toggleMic() {
      var micBtn = document.getElementById("wt3dsMicBtn");
      var vi = isVi();
      if (voiceActive && speechRec) {
        try { speechRec.stop(); } catch (_) {}
        voiceActive = false;
        if (micBtn) micBtn.classList.remove("mic-live");
        return;
      }
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        showJarvisReply(
          vi
            ? "<b>🎙️ Micro trình duyệt chưa hỗ trợ SpeechRecognition</b> — bạn hãy gõ lệnh vào ô bên dưới hoặc bấm 1 trong 4 chip lệnh mẫu!"
            : "<b>🎙️ Browser SpeechRecognition unavailable</b> — type any 3D command below or tap a quick command chip!",
          false
        );
        var jInp = document.getElementById("wt3dsJarvisInp");
        if (jInp) jInp.focus();
        return;
      }
      try {
        speechRec = new SR();
        var langMap = { vi: "vi-VN", en: "en-US", es: "es-ES", ja: "ja-JP", zh: "zh-CN", ar: "ar-SA" };
        speechRec.lang = langMap[getLang()] || "en-US";
        speechRec.interimResults = true;
        speechRec.maxAlternatives = 1;
        speechRec.onstart = function () {
          voiceActive = true;
          if (micBtn) micBtn.classList.add("mic-live");
          showJarvisReply(vi ? "<b>🎙️ J.A.R.V.I.S đang nghe…</b> Nói lệnh 3D ngay bây giờ!" : "<b>🎙️ J.A.R.V.I.S listening…</b> Speak your 3D command!", true);
        };
        speechRec.onresult = function (ev) {
          var transcript = "";
          var isFinal = false;
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            transcript += ev.results[i][0].transcript;
            if (ev.results[i].isFinal) isFinal = true;
          }
          var jInp = document.getElementById("wt3dsJarvisInp");
          if (jInp) jInp.value = transcript;
          if (isFinal && transcript.trim()) {
            executeJarvisCommand(transcript.trim());
            if (jInp) jInp.value = "";
          }
        };
        speechRec.onerror = function (ev) {
          voiceActive = false;
          if (micBtn) micBtn.classList.remove("mic-live");
          showJarvisReply(
            vi
              ? ("<b>🎙️ Không thu được giọng nói (" + (ev.error || "mic") + ")</b> — hãy cấp quyền Micro hoặc gõ lệnh vào ô bên dưới.")
              : ("<b>🎙️ Voice capture paused (" + (ev.error || "mic") + ")</b> — allow microphone or type command below."),
            false
          );
        };
        speechRec.onend = function () {
          voiceActive = false;
          if (micBtn) micBtn.classList.remove("mic-live");
        };
        speechRec.start();
      } catch (err) {
        voiceActive = false;
        if (micBtn) micBtn.classList.remove("mic-live");
        showToast("⚠️ Mic: " + String(err));
      }
    }

    /* ── 100% Offline Zero-CDN Front-Camera Air-Gesture Orbit/Tilt/Zoom Controller ── */
    function stopHandControl() {
      handActive = false;
      if (handTimer) { clearInterval(handTimer); handTimer = 0; }
      if (handStream) {
        try { handStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        handStream = null;
      }
      handVideo = null;
      handPrevFrame = null;
      handLastPt = null;
      handLastSpan = null;
      handSmoothSpan = null;
      handConsec = 0;
      handVelTheta = 0;
      handVelPhi = 0;
      handVelZoom = 0;
      var hb = document.getElementById("wt3dsHandBtn");
      if (hb) hb.classList.remove("active");
      syncHoloHudVisibility();
    }

    function toggleHandControl() {
      if (handActive) {
        stopHandControl();
        showToast(isVi() ? "🖐️ Đã tắt điều khiển cử chỉ tay" : "🖐️ Air-gesture control stopped");
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast(isVi() ? "📷 Thiết bị chưa hỗ trợ Camera trước (hãy xoay 3D bằng cảm ứng/chuột)" : "📷 Front camera unavailable — use touch/mouse to orbit");
        return;
      }
      var hb = document.getElementById("wt3dsHandBtn");
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 160 }, height: { ideal: 120 } }, audio: false })
        .then(function (stream) {
          if (disposed) {
            stream.getTracks().forEach(function (t) { t.stop(); });
            return;
          }
          handStream = stream;
          handActive = true;
          if (hb) hb.classList.add("active");
          syncHoloHudVisibility();

          handVideo = document.createElement("video");
          handVideo.muted = true;
          handVideo.playsInline = true;
          handVideo.srcObject = stream;
          handVideo.play().catch(function () {});

          var trackW = 40, trackH = 30;
          var off = document.createElement("canvas");
          off.width = trackW; off.height = trackH;
          var octx = off.getContext("2d", { willReadFrequently: true });
          var pip = holoHud.querySelector("#wt-holo-cam-canvas");
          var pctx = pip ? pip.getContext("2d") : null;
          var lbl = holoHud.querySelector("#wt-holo-cam-lbl");

          showToast(isVi()
            ? "🖐️ 1 tay vẫy để xoay · 2 tay dang ra/khép vào để phóng to–thu nhỏ (hoặc bấm 🔍 Zoom 1T)!"
            : "🖐️ 1 hand: orbit · 2 hands spread/pinch: zoom (or tap 🔍 Zoom 1T)!");

          handTimer = setInterval(function () {
            if (document.hidden || !handActive || !handVideo || handVideo.readyState < 2 || !octx) return;
            octx.save();
            octx.translate(trackW, 0);
            octx.scale(-1, 1);
            octx.drawImage(handVideo, 0, 0, trackW, trackH);
            octx.restore();

            var img = octx.getImageData(0, 0, trackW, trackH).data;
            var cur = new Uint8Array(trackW * trackH);
            var sumX = 0, sumY = 0, cnt = 0;
            var sumXL = 0, sumYL = 0, cntL = 0;
            var sumXR = 0, sumYR = 0, cntR = 0;
            var leftCut = (trackW * 0.48) | 0;
            var rightCut = (trackW * 0.52) | 0;

            for (var p = 0; p < cur.length; p++) {
              var luma = (img[p * 4] * 3 + img[p * 4 + 1] * 6 + img[p * 4 + 2]) / 10;
              cur[p] = luma;
              // Higher luma diff threshold (38 vs 26) filters out camera grain, lamp flicker & micro head nods
              if (handPrevFrame && Math.abs(luma - handPrevFrame[p]) > 38) {
                var gx = p % trackW;
                var gy = (p / trackW) | 0;
                sumX += gx; sumY += gy; cnt++;
                if (gx < leftCut) { sumXL += gx; sumYL += gy; cntL++; }
                else if (gx >= rightCut) { sumXR += gx; sumYR += gy; cntR++; }
              }
            }
            handPrevFrame = cur;

            // Render Stark cyan-tinted mirrored PIP
            if (pctx && pip) {
              pctx.save();
              pctx.translate(pip.width, 0);
              pctx.scale(-1, 1);
              pctx.drawImage(handVideo, 0, 0, pip.width, pip.height);
              pctx.restore();
              pctx.fillStyle = "rgba(6, 56, 88, 0.48)";
              pctx.fillRect(0, 0, pip.width, pip.height);
            }

            // Mode A (Default AUTO): Iron Man Two-Hand Spread/Pinch Zoom with deadzone + velocity damping!
            var twoHands = handMode === "auto" && cntL >= 14 && cntR >= 14 && cnt <= 950;
            if (twoHands) {
              var lx = (sumXL / cntL) / trackW;
              var ly = (sumYL / cntL) / trackH;
              var rx = (sumXR / cntR) / trackW;
              var ry = (sumYR / cntR) / trackH;
              var span = rx - lx;
              if (span >= 0.28) {
                handConsec = Math.min(10, handConsec + 1);
                handSmoothSpan = handSmoothSpan == null ? span : (handSmoothSpan * 0.62 + span * 0.38);
                var dSpan = handLastSpan != null ? (handSmoothSpan - handLastSpan) : 0;
                var zDead = 0.020;
                var zEff = Math.abs(dSpan) > zDead ? (dSpan > 0 ? dSpan - zDead : dSpan + zDead) : 0;
                var zCol = zEff > 0 ? "#34d399" : zEff < 0 ? "#fbbf24" : "#22d3ee";

                if (pctx && pip) {
                  var pLx = lx * pip.width, pLy = ly * pip.height;
                  var pRx = rx * pip.width, pRy = ry * pip.height;
                  pctx.strokeStyle = zCol;
                  pctx.lineWidth = 1.8;
                  pctx.beginPath();
                  pctx.arc(pLx, pLy, 8, 0, Math.PI * 2);
                  pctx.moveTo(pRx + 8, pRy);
                  pctx.arc(pRx, pRy, 8, 0, Math.PI * 2);
                  pctx.moveTo(pLx + 8, pLy);
                  pctx.lineTo(pRx - 8, pRy);
                  pctx.stroke();
                }

                if (handConsec >= 2 && zEff !== 0) {
                  camGoal = null;
                  autoSpin = false;
                  handVelZoom = Math.max(-1.6, Math.min(1.6, handVelZoom * 0.45 - zEff * 16.0));
                  if (lbl) lbl.textContent = zEff > 0 ? "🔍 2T ZOOM IN +" : "🔎 2T ZOOM OUT −";
                } else if (lbl) {
                  lbl.textContent = "⬌ 2T SPREAD=ZOOM";
                }
                handLastSpan = handSmoothSpan;
                handLastPt = null;
                return;
              }
            }

            // Reset 2-hand tracker when returning to 1 hand
            handLastSpan = null;
            handSmoothSpan = null;

            if (cnt >= 26 && cnt <= 820) {
              handConsec = Math.min(10, handConsec + 1);
              var rawNx = (sumX / cnt) / trackW;
              var rawNy = (sumY / cnt) / trackH;
              var nx = handLastPt ? (handLastPt.x * 0.45 + rawNx * 0.55) : rawNx;
              var ny = handLastPt ? (handLastPt.y * 0.45 + rawNy * 0.55) : rawNy;
              if (pctx && pip) {
                var px = nx * pip.width, py = ny * pip.height;
                pctx.strokeStyle = handMode === "zoom" ? "#34d399" : "#22d3ee";
                pctx.lineWidth = 1.6;
                pctx.beginPath();
                pctx.arc(px, py, 9, 0, Math.PI * 2);
                if (handMode === "zoom") {
                  pctx.moveTo(px, py - 16); pctx.lineTo(px, py + 16);
                  pctx.moveTo(px - 4, py - 12); pctx.lineTo(px, py - 16); pctx.lineTo(px + 4, py - 12);
                  pctx.moveTo(px - 4, py + 12); pctx.lineTo(px, py + 16); pctx.lineTo(px + 4, py + 12);
                } else {
                  pctx.moveTo(px - 14, py); pctx.lineTo(px + 14, py);
                  pctx.moveTo(px, py - 14); pctx.lineTo(px, py + 14);
                }
                pctx.stroke();
              }
              if (handConsec >= 2 && handLastPt) {
                var dx = nx - handLastPt.x;
                var dy = ny - handLastPt.y;
                if (handMode === "zoom") {
                  var dz = 0.025;
                  if (Math.abs(dy) > dz) {
                    var effY = dy > 0 ? dy - dz : dy + dz;
                    camGoal = null;
                    autoSpin = false;
                    handVelZoom = Math.max(-1.6, Math.min(1.6, handVelZoom * 0.45 + effY * 18.0));
                    if (lbl) lbl.textContent = dy < 0 ? "🔍 1T ZOOM IN +" : "🔎 1T ZOOM OUT −";
                  }
                } else {
                  var dDead = 0.030;
                  var effDx = Math.abs(dx) > dDead ? (dx > 0 ? dx - dDead : dx + dDead) : 0;
                  var effDy = Math.abs(dy) > dDead ? (dy > 0 ? dy - dDead : dy + dDead) : 0;
                  if (effDx !== 0 || effDy !== 0) {
                    camGoal = null;
                    autoSpin = false;
                    handVelTheta = Math.max(-2.6, Math.min(2.6, handVelTheta * 0.45 - effDx * 14.0));
                    handVelPhi = Math.max(-1.4, Math.min(1.4, handVelPhi * 0.45 - effDy * 8.5));
                    if (lbl) {
                      lbl.textContent = Math.abs(effDx) >= Math.abs(effDy)
                        ? (effDx > 0 ? "✋ ORBIT →" : "✋ ORBIT ←")
                        : (effDy > 0 ? "✋ TILT ↓" : "✋ TILT ↑");
                    }
                  }
                }
              }
              handLastPt = { x: nx, y: ny };
            } else {
              handConsec = 0;
              handLastPt = null;
              if (lbl) lbl.textContent = handMode === "zoom" ? "🔍 1T ↑ZOOM+ ↓ZOOM−" : "✋ 1T:XOAY · 2T:ZOOM";
            }
          }, 75);
        })
        .catch(function () {
          stopHandControl();
          showToast(isVi() ? "📷 Cần cấp quyền Camera trước để dùng cử chỉ tay" : "📷 Camera permission required for air gestures");
        });
    }

    function onTapCanvas(ev) {
      if (!THREE || !renderer || !camera || !pickables.length) return;
      var rect = renderer.domElement.getBoundingClientRect();
      var x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      var y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      var rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2(x, y), camera);
      var hits = rc.intersectObjects(pickables, false);
      if (!hits.length) {
        // Tapping empty space cleanly dismisses pinned tank focus back to high-level overview
        if (pinnedTankId || autoFocusTankId) {
          pinnedTankId = null;
          autoFocusTankId = null;
          applyFocusedTank(null, false);
        }
        return;
      }
      var meta = hits[0].object.userData && hits[0].object.userData.tankMeta;
      if (!meta || !meta.tk) return;
      pinnedTankId = meta.id;
      autoFocusTankId = null;
      applyFocusedTank(meta, true);
    }

    async function saveNativeSnapshot() {
      var dataUrl = captureStudioPng();
      var b64 = (dataUrl.split(",")[1] || "");
      var fname = "watertech_3d_studio_" + Date.now() + ".png";
      if (window.WaterTechVault && typeof window.WaterTechVault.exportFile === "function") {
        try {
          var res = await window.WaterTechVault.exportFile(fname, b64);
          if (res && res.ok) {
            showToast(isVi() ? ("✅ Đã lưu ảnh 3D: " + res.location_label) : ("✅ Saved 3D PNG: " + res.location_label));
            if (window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
              window.WaterTechNative.showExportBar(res, "image/png");
            }
            return;
          }
        } catch (err) {
          showToast("⚠️ " + String(err));
        }
      }
      // Browser fallback
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = fname;
      a.click();
      showToast(isVi() ? "📷 Đã xuất ảnh 3D PNG" : "📷 Exported 3D PNG");
    }

    function captureStudioPng() {
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL("image/png");
      }
      if (window.WaterTech3D && window.WaterTech3D.renderIsometricSnapshot) {
        return window.WaterTech3D.renderIsometricSnapshot(currentBp, { width: 1280, height: 740, isLight: isLight });
      }
      return "";
    }

    function syncSize() {
      if (!renderer || !camera || disposed) return;
      var w = Math.max(300, container.clientWidth);
      var h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(container);

    renderStudioBar();

    loadOfflineThree()
      .then(function (mod) {
        if (disposed) return;
        THREE = mod.THREE;
        var OrbitControls = mod.OrbitControls;
        statusEl.remove();

        scene = new THREE.Scene();
        scene.background = new THREE.Color(hexToInt(bgHex, isLight ? 0xf4f7fb : 0x060e1a));

        var w = Math.max(300, container.clientWidth);
        var h = Math.max(240, container.clientHeight);
        camera = new THREE.PerspectiveCamera(40, w / h, 0.2, 520);

        renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false, powerPreference: "high-performance" });
        renderer.localClippingEnabled = true;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.autoUpdate = false;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.10;
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;outline:none;touch-action:none;";
        container.appendChild(renderer.domElement);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.07;
        controls.maxPolarAngle = Math.PI * 0.495;
        controls.minDistance = 5;
        controls.maxDistance = 260;
        controls.enablePan = true;
        controls.screenSpacePanning = true;
        controls.panSpeed = 1.15;

        applyPanControls = function () {
          if (!controls || !THREE) return;
          var activePan = Boolean(panMode || spacePanHeld);
          controls.mouseButtons = {
            LEFT: activePan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.PAN,
            RIGHT: THREE.MOUSE.PAN
          };
          controls.touches = {
            ONE: panMode ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_PAN
          };
          if (renderer && renderer.domElement) {
            renderer.domElement.style.cursor = isPanDragging ? "grabbing" : (activePan ? "grab" : "");
          }
          if (studioBar) {
            var pb = studioBar.querySelector("#wt3dsPanBtn");
            if (pb) pb.classList.toggle("active", Boolean(panMode));
          }
        };

        setPanMode = function (on, notify) {
          panMode = Boolean(on);
          applyPanControls();
          if (notify) {
            var s = T();
            showToast(panMode ? (s.panToastOn || "✋ PAN ON") : (s.panToastOff || "🔄 Orbit"));
          }
        };

        applyPanControls();

        // Suppress browser middle-click auto-scroll & right-click menu on 3D viewport (AutoCAD feel)
        renderer.domElement.addEventListener("mousedown", function (e) {
          if (e.button === 1) {
            e.preventDefault();
            var nowMs = Date.now();
            if (nowMs - lastMidClickMs < 360) {
              // AutoCAD Double-Click Middle Wheel = Zoom Extents!
              lastMidClickMs = 0;
              flyToView(activeCamPreset || "iso");
              showToast(T().zoomExtToast || "📐 Zoom Extents");
            } else {
              lastMidClickMs = nowMs;
            }
          }
        });
        renderer.domElement.addEventListener("auxclick", function (e) {
          if (e.button === 1) e.preventDefault();
        });
        renderer.domElement.addEventListener("contextmenu", function (e) {
          e.preventDefault();
        });

        // Keyboard AutoCAD shortcuts: Hold Space = Temporary Hand PAN, H/P = Toggle PAN, Esc = Exit PAN
        function isTypingTarget(el) {
          if (!el) return false;
          var tag = (el.tagName || "").toUpperCase();
          return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
        }
        window.addEventListener("keydown", function (e) {
          if (!container || !container.classList.contains("active")) return;
          if (isTypingTarget(e.target)) return;
          if (e.code === "Space" && !e.repeat) {
            e.preventDefault();
            spacePanHeld = true;
            applyPanControls();
          } else if ((e.key === "p" || e.key === "P" || e.key === "h" || e.key === "H") && !e.ctrlKey && !e.metaKey && !e.altKey) {
            setPanMode(!panMode, true);
          } else if (e.key === "Escape" && panMode) {
            setPanMode(false, false);
          }
        });
        window.addEventListener("keyup", function (e) {
          if (e.code === "Space" && spacePanHeld) {
            spacePanHeld = false;
            isPanDragging = false;
            applyPanControls();
          }
        });
        window.addEventListener("blur", function () {
          if (spacePanHeld || isPanDragging) {
            spacePanHeld = false;
            isPanDragging = false;
            applyPanControls();
          }
        });

        // Detect clean tap (short pointerdown -> pointerup with <8px drag) for 3D Tank Inspector + grabbing cursor during Pan
        var pDown = null;
        renderer.domElement.addEventListener("pointerdown", function (e) {
          pDown = { x: e.clientX, y: e.clientY, t: Date.now(), btn: e.button };
          camGoal = null;
          handVelTheta = 0; handVelPhi = 0; handVelZoom = 0;
          if (panMode || spacePanHeld || e.button === 1 || e.button === 2) {
            isPanDragging = true;
            renderer.domElement.style.cursor = "grabbing";
          }
        });
        renderer.domElement.addEventListener("pointerup", function (e) {
          if (isPanDragging) {
            isPanDragging = false;
            applyPanControls();
          }
          if (!pDown) return;
          var dist = Math.hypot(e.clientX - pDown.x, e.clientY - pDown.y);
          if (pDown.btn === 0 && dist < 8 && Date.now() - pDown.t < 420) onTapCanvas(e);
          pDown = null;
        });
        renderer.domElement.addEventListener("pointercancel", function () {
          if (isPanDragging) {
            isPanDragging = false;
            applyPanControls();
          }
          pDown = null;
        });

        hemiLight = new THREE.HemisphereLight(isLight ? 0xeef6ff : 0xcbd5e1, isLight ? 0x64748b : 0x0f172a, isLight ? 1.05 : 0.78);
        scene.add(hemiLight);
        sunLight = new THREE.DirectionalLight(0xfff6e5, isLight ? 1.72 : 1.32);
        sunLight.position.set(32, 48, 28);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 1024;
        sunLight.shadow.mapSize.height = 1024;
        sunLight.shadow.bias = -0.0005;
        scene.add(sunLight);
        rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.55);
        rimLight.position.set(-28, 18, -22);
        scene.add(rimLight);

        clipPlaneX = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 999);
        clipPlaneY = new THREE.Plane(new THREE.Vector3(0, -1, 0), 999);

        rootGroup = new THREE.Group();
        landGroup = new THREE.Group();
        overallDimGroup = new THREE.Group();
        focusDimGroup = new THREE.Group();
        holoFxGroup = new THREE.Group();
        nightFxGroup = new THREE.Group();
        rainFxGroup = new THREE.Group();
        liveActorsGroup = new THREE.Group();
        scene.add(rootGroup);
        scene.add(landGroup);
        scene.add(overallDimGroup);
        scene.add(focusDimGroup);
        scene.add(holoFxGroup);
        scene.add(nightFxGroup);
        scene.add(rainFxGroup);
        scene.add(liveActorsGroup);

        selectBox = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
          new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 2 })
        );
        selectBox.visible = false;
        scene.add(selectBox);

        rebuildPlant(true);

        window.addEventListener("wt:equip-changed", function () {
          try { rebuildPlant(false); } catch (_) {}
        });

        // Expose bridge for Framed Multi-Discipline PDF Dossier, BOQ Engine & 5-Step Design Wizard
        window.__wtStudioBridge = {
          showToast: showToast,
          getLang: getLang,
          getSiteState: getSiteState,
          setSite: function (l, b, enable) {
            if (isFinite(Number(l)) && Number(l) >= 5) landL = Math.min(300, Math.round(Number(l)));
            if (isFinite(Number(b)) && Number(b) >= 4) landB = Math.min(300, Math.round(Number(b)));
            if (enable !== undefined) landEnabled = Boolean(enable);
            else landEnabled = true;
            rebuildLandBoundary();
            return getSiteState();
          },
          setLandEnabled: function (on) {
            landEnabled = Boolean(on);
            rebuildLandBoundary();
            return getSiteState();
          },
          setDepthH: function (h, silent) {
            setDepthH(Number(h), Boolean(silent));
            return getSiteState();
          },
          resetDepthH: function () {
            customDepthH = null;
            depthWarnShown = false;
            syncDepthLabel();
            rebuildPlant(false);
            return getSiteState();
          },
          autoFit: function () {
            if (!landEnabled) landEnabled = true;
            autoFitToSite();
            return getSiteState();
          },
          setCamera: function (mode) {
            activeCamPreset = mode || "iso";
            if (studioBar) {
              studioBar.querySelectorAll("[data-cam]").forEach(function (x) {
                x.classList.toggle("active", x.getAttribute("data-cam") === activeCamPreset);
              });
            }
            flyToView(activeCamPreset);
          },
          openDrawer: openDrawer,
          setPanMode: function (on) { if (typeof setPanMode === "function") setPanMode(Boolean(on), false); },
          getPanMode: function () { return Boolean(panMode); },
          setTimeOfDay: function (mode, notify) { return setTimeOfDay(mode, Boolean(notify)); },
          getTimeOfDay: function () { return timeOfDay; },
          setRainMode: function (on, notify) { return setRainMode(Boolean(on), Boolean(notify)); },
          getRainMode: function () { return Boolean(rainMode); },
          setHoloMode: function (on, openDr) { setHoloMode(Boolean(on), Boolean(openDr)); },
          runJarvisCommand: executeJarvisCommand,
          getHoloState: function () {
            return { holoMode: holoMode, voiceActive: voiceActive, handActive: handActive, ttsEnabled: ttsEnabled };
          },
          getLayerVis: function () { return Object.assign({}, layerVis); },
          setLayerVis: function (next) {
            if (!next) return;
            Object.keys(next).forEach(function (k) {
              if (k in layerVis) layerVis[k] = Boolean(next[k]);
            });
            applyLayerVisibility();
            emitStudioChange();
            if (renderer && scene && camera) renderer.render(scene, camera);
          },
          getPlantSnapshot: function () {
            var dims = getEffectiveDims(currentBp);
            var tWall = dims.D >= 5.5 ? 0.30 : 0.25;
            var titleEl = document.getElementById("plantTitle");
            var flowSl = document.getElementById("slFlow");
            var peakSl = document.getElementById("slPeak");
            var stdSel = document.getElementById("stdSelect");
            var ugBtn = document.getElementById("ugToggle");
            var bioBtn = document.querySelector("#bioRow .bio-btn.active");
            var bioMode = (bioBtn && bioBtn.getAttribute("data-bio")) || "MBBR";
            var stdLabel = stdSel && stdSel.selectedOptions && stdSel.selectedOptions[0]
              ? stdSel.selectedOptions[0].textContent.trim()
              : "QCVN 14:2025 Cột A";
            var flowM3d = Number((flowSl && flowSl.value) || 500);
            var peakFactor = Number((peakSl && peakSl.value) || 1.8);
            var underground = Boolean(ugBtn && ugBtn.classList.contains("on"));
            var stages = Array.from(document.querySelectorAll("#stageChips .stage-chip.on")).map(function (c) {
              return (c.getAttribute("data-stage") || c.textContent || "").toLowerCase();
            });
            var stageStr = stages.join(" ");
            var chArea = 0;
            if (currentBp && currentBp.controlHouse) {
              var ch = currentBp.controlHouse;
              chArea = Math.max(12, Number(ch.w || 4) * Number(ch.h || 4) * dims.linScale * dims.linScale);
            }
            var tanksOut = (built && built.tankMetas ? built.tankMetas : []).map(function (m) {
              var volEff = Math.max(0.5, m.innerW * m.innerH * m.waterH);
              var hrtH = flowM3d > 0 ? (volEff / (flowM3d / 24.0)) : 0;
              return {
                code: m.tk.code || "",
                name: localizeTankName(m.tk),
                parent_id: m.tk.parentId || "",
                shape: m.shape || m.tk.shape || "rect",
                cx: m.cx,
                cz: m.cz,
                l_outer: Number(m.tw.toFixed(2)),
                b_outer: Number(m.th.toFixed(2)),
                l_inner: Number(m.innerW.toFixed(2)),
                b_inner: Number(m.innerH.toFixed(2)),
                h_outer: Number(m.D.toFixed(2)),
                h_water: Number(m.waterH.toFixed(2)),
                freeboard: Number(m.freeboard.toFixed(2)),
                vol_eff: Number(volEff.toFixed(1)),
                hrt_h: Number(hrtH.toFixed(2))
              };
            });
            return {
              project_name: (titleEl ? titleEl.textContent.trim() : "") || "Trạm XLNT",
              layout_mode: (currentBp && currentBp.layoutMode) || "monolith",
              flow_m3d: flowM3d,
              peak_factor: peakFactor,
              bio_mode: bioMode,
              standard_label: stdLabel,
              underground: underground,
              plant_l: Number(dims.L.toFixed(2)),
              plant_b: Number(dims.B.toFixed(2)),
              plant_h: Number(dims.D.toFixed(2)),
              wall_t: tWall,
              land_l: landEnabled ? landL : 0,
              land_b: landEnabled ? landB : 0,
              power_kw: 0,
              kwh_m3: 0,
              has_odor_control: true,
              has_chlorine: true,
              has_dewatering: true,
              has_daf: stageStr.indexOf("daf") !== -1,
              has_uasb: stageStr.indexOf("uasb") !== -1,
              has_ro: stageStr.indexOf("ro") !== -1 || stageStr.indexOf("reuse") !== -1,
              has_aop: stageStr.indexOf("aop") !== -1,
              control_house_area: Number(chArea.toFixed(1)),
              tanks: tanksOut,
              roads: built ? (built.roads || []) : [],
              auxBuildings: built ? (built.auxBuildings || []) : [],
              trees: built ? (built.trees || []) : [],
              auxPos: built ? built.auxPos : null,
              hasControlHouse: Boolean(currentBp && currentBp.controlHouse),
              influent: {
                cod: Number((document.getElementById("slCod") || {}).value || 480),
                bod: Number((document.getElementById("slBod") || {}).value || 260),
                tss: Number((document.getElementById("slTss") || {}).value || 220),
                nh4: Number((document.getElementById("slNh4") || {}).value || 42),
                temp: Number((document.getElementById("slTemp") || {}).value || 25)
              }
            };
          },
          captureLayerView: function (visOverride, camPreset, bgColorHex) {
            if (!renderer || !scene || !camera || !controls || !built) return "";
            var savedVis = Object.assign({}, layerVis);
            var savedPos = camera.position.clone();
            var savedTgt = controls.target.clone();
            var savedBg = scene.background ? scene.background.clone() : null;
            var savedDimMode = dimMode;
            var savedHolo = holoMode;
            var savedSelectVis = selectBox ? selectBox.visible : false;
            var savedFocusVis = focusDimGroup ? focusDimGroup.visible : false;

            try {
              if (holoMode) {
                holoMode = false;
                rebuildPlant(false);
              }
              if (visOverride) {
                Object.keys(layerVis).forEach(function (k) {
                  layerVis[k] = Boolean(visOverride[k]);
                });
              }
              if (selectBox) selectBox.visible = false;
              if (focusDimGroup) focusDimGroup.visible = false;
              applyLayerVisibility();
              if (bgColorHex) {
                scene.background = new THREE.Color(hexToInt(bgColorHex, 0x0b192c));
              }
              var span = Math.hypot(built.L, built.B);
              var D = built.D;
              if (camPreset === "top") {
                camera.position.set(0.01, span * 1.18, 0.01);
                controls.target.set(0, -D * 0.25, 0);
              } else if (camPreset === "side") {
                camera.position.set(0, -D * 0.08, span * 0.96);
                controls.target.set(0, -D * 0.35, 0);
              } else {
                camera.position.set(span * 0.68, span * 0.56, span * 0.80);
                controls.target.set(0, -D * 0.25, 0);
              }
              controls.update();
              renderer.render(scene, camera);
              return renderer.domElement.toDataURL("image/jpeg", 0.90);
            } finally {
              if (savedHolo) {
                holoMode = true;
                rebuildPlant(false);
              }
              layerVis = savedVis;
              dimMode = savedDimMode;
              camera.position.copy(savedPos);
              controls.target.copy(savedTgt);
              if (savedBg && !savedHolo) scene.background = savedBg;
              if (selectBox) selectBox.visible = savedSelectVis;
              if (focusDimGroup) focusDimGroup.visible = savedFocusVis;
              applyLayerVisibility();
              controls.update();
              renderer.render(scene, camera);
            }
          },
          captureAllPaperViews: function (specs) {
            if (!renderer || !scene || !camera || !controls || !built) return {};
            var savedVis = Object.assign({}, layerVis);
            var savedPos = camera.position.clone();
            var savedTgt = controls.target.clone();
            var savedBg = scene.background ? scene.background.clone() : null;
            var savedDimMode = dimMode;
            var savedIsLight = isLight;
            var savedHolo = holoMode;
            var savedTod = timeOfDay;
            var savedRain = rainMode;
            var savedSelectVis = selectBox ? selectBox.visible : false;
            var savedFocusVis = focusDimGroup ? focusDimGroup.visible : false;
            var out = {};

            try {
              // Temporarily switch entire 3D scene to pure-white architectural print palette (crisp dark-navy edges + white sprites!)
              if (!isLight || holoMode || timeOfDay !== "day" || rainMode) {
                holoMode = false;
                isLight = true;
                timeOfDay = "day";
                rainMode = false;
                rebuildPlant(false);
              }
              scene.background = new THREE.Color(0xffffff);
              if (selectBox) selectBox.visible = false;
              if (focusDimGroup) focusDimGroup.visible = false;
              if (liveActorsGroup) liveActorsGroup.visible = false;

              var span = Math.hypot(built.L, built.B);
              var D = built.D;
              (specs || []).forEach(function (sp) {
                if (sp.vis) {
                  Object.keys(layerVis).forEach(function (k) {
                    layerVis[k] = Boolean(sp.vis[k]);
                  });
                }
                applyLayerVisibility();
                if (sp.cam === "top") {
                  camera.position.set(0.01, span * 1.18, 0.01);
                  controls.target.set(0, -D * 0.25, 0);
                } else if (sp.cam === "side") {
                  camera.position.set(0, -D * 0.08, span * 0.96);
                  controls.target.set(0, -D * 0.35, 0);
                } else {
                  camera.position.set(span * 0.80, span * 0.62, span * 0.90);
                  controls.target.set(0, -D * 0.22, 0);
                }
                controls.update();
                renderer.render(scene, camera);
                out[sp.key] = renderer.domElement.toDataURL("image/jpeg", 0.92);
              });
              return out;
            } finally {
              if (isLight !== savedIsLight || holoMode !== savedHolo || timeOfDay !== savedTod || rainMode !== savedRain) {
                isLight = savedIsLight;
                holoMode = savedHolo;
                timeOfDay = savedTod;
                rainMode = savedRain;
                rebuildPlant(false);
              }
              layerVis = savedVis;
              dimMode = savedDimMode;
              camera.position.copy(savedPos);
              controls.target.copy(savedTgt);
              if (savedBg && !savedHolo) scene.background = savedBg;
              if (selectBox) selectBox.visible = savedSelectVis;
              if (focusDimGroup) focusDimGroup.visible = savedFocusVis;
              applyLayerVisibility();
              controls.update();
              renderer.render(scene, camera);
            }
          }
        };

        // Expose lightweight verification/debug hook for Smart LOD Dimensions
        window.__wt3dStudioDebug = {
          getState: function () {
            return {
              dimMode: dimMode,
              layerVis: Object.assign({}, layerVis),
              overallDimChildren: overallDimGroup ? overallDimGroup.children.length : 0,
              focusDimChildren: focusDimGroup ? focusDimGroup.children.length : 0,
              pinnedTankId: pinnedTankId,
              autoFocusTankId: autoFocusTankId,
              holoMode: holoMode,
              timeOfDay: timeOfDay,
              rainMode: rainMode,
              slicePct: slicePct,
              tankCodes: built && built.tankMetas ? built.tankMetas.map(function (m) { return m.tk.code; }) : []
            };
          },
          setTimeOfDay: function (mode) { return setTimeOfDay(mode, false); },
          setRainMode: function (on) { return setRainMode(Boolean(on), false); },
          setHoloMode: function (on, openDr) { setHoloMode(Boolean(on), Boolean(openDr)); return holoMode; },
          runJarvisCommand: function (cmd) { return executeJarvisCommand(cmd); },
          getHoloState: function () { return { holoMode: holoMode, voiceActive: voiceActive, handActive: handActive, slicePct: slicePct }; },
          getRenderInfo: function () {
            return renderer && renderer.info ? {
              calls: renderer.info.render.calls,
              triangles: renderer.info.render.triangles,
              lines: renderer.info.render.lines,
              geometries: renderer.info.memory.geometries,
              dpr: renderer.getPixelRatio()
            } : null;
          },
          focusTankByCode: function (code, zoomIn) {
            if (!built || !built.tankMetas) return false;
            var hit = null;
            for (var i = 0; i < built.tankMetas.length; i++) {
              if (built.tankMetas[i].tk.code === code) { hit = built.tankMetas[i]; break; }
            }
            if (!hit) return false;
            pinnedTankId = hit.id;
            autoFocusTankId = null;
            applyFocusedTank(hit, true);
            if (zoomIn) {
              var tSpan = Math.max(4.5, Math.hypot(hit.tw, hit.th));
              camera.position.set(hit.cx + tSpan * 1.35, Math.max(4.0, tSpan * 0.95), hit.cz + tSpan * 1.45);
              controls.target.set(hit.cx, -hit.D * 0.35, hit.cz);
              controls.update();
              renderer.render(scene, camera);
            }
            return true;
          },
          simulateZoomFocus: function (code) {
            if (!built || !built.tankMetas) return false;
            var hit = null;
            for (var i = 0; i < built.tankMetas.length; i++) {
              if (built.tankMetas[i].tk.code === code) { hit = built.tankMetas[i]; break; }
            }
            if (!hit) return false;
            pinnedTankId = null;
            autoFocusTankId = null;
            camera.position.set(hit.cx + 7.4, 5.6, hit.cz + 9.2);
            controls.target.set(hit.cx, -hit.D * 0.35, hit.cz);
            controls.update();
            lastSmartCheckMs = 0;
            updateSmartFocus(performance.now());
            renderer.render(scene, camera);
            return true;
          }
        };

        var lastInteractionMs = performance.now();
        function markActive() { lastInteractionMs = performance.now(); }
        controls.addEventListener("change", markActive);
        renderer.domElement.addEventListener("pointermove", markActive, { passive: true });
        renderer.domElement.addEventListener("wheel", markActive, { passive: true });

        var lastT = performance.now();
        var lastRenderMs = 0;
        function animate(now) {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          // Zero GPU burn when tab is backgrounded or user is viewing 2D PFD/CAD!
          if (document.hidden || (container && !container.classList.contains("active"))) {
            lastT = now;
            return;
          }
          // Full uncapped 60-120fps during drag/zoom/spin/hand-gesture; sleek 30fps when idle to keep sliders & UI silky smooth!
          var isInteractive = Boolean(camGoal || autoSpin || handActive || (now - lastInteractionMs < 1400));
          if (!isInteractive && (now - lastRenderMs) < 32) return;
          lastRenderMs = now;
          var dt = Math.min(0.05, (now - lastT) / 1000);
          lastT = now;

          if (built) {
            if (built.bubblePts && built.bubbles && built.bubbles.length) {
              var bAttr = built.bubblePts.geometry.attributes.position;
              var bArr = bAttr.array;
              for (var i = 0; i < built.bubbles.length; i++) {
                var b = built.bubbles[i];
                var ny = bArr[i * 3 + 1] + b.speed * dt;
                if (ny > b.y1) ny = b.y0;
                bArr[i * 3 + 1] = ny;
              }
              bAttr.needsUpdate = true;
            }
            for (var j = 0; j < built.mediaGroups.length; j++) {
              built.mediaGroups[j].rotation.x += dt * 0.5;
              built.mediaGroups[j].rotation.y += dt * 0.7;
            }
            if (built.scrapers) {
              for (var si = 0; si < built.scrapers.length; si++) {
                built.scrapers[si].rotation.y += dt * 0.16;
              }
            }
            if (built.waterTex) {
              built.waterTex.offset.x = (built.waterTex.offset.x + dt * 0.035) % 1;
              built.waterTex.offset.y = (built.waterTex.offset.y + dt * 0.022) % 1;
            }
            if (built.foamPatches) {
              var tSec = now * 0.0024;
              for (var fi = 0; fi < built.foamPatches.length; fi++) {
                var fp = built.foamPatches[fi];
                var pulse = 0.88 + Math.sin(tSec + (fp.userData.phase || 0)) * 0.12;
                fp.scale.set(pulse, 1, pulse);
              }
            }
            if (built.roofGroup) {
              var tgtY = roofLifted ? 3.5 : 0;
              built.roofGroup.position.y += (tgtY - built.roofGroup.position.y) * Math.min(1, dt * 7);
            }
            if ((timeOfDay === "night" || timeOfDay === "sunset") && !holoMode && nightGlowSprites.length) {
              var nSec = now * 0.0028;
              for (var ngi = 0; ngi < nightGlowSprites.length; ngi++) {
                var ns = nightGlowSprites[ngi];
                var bs = ns.userData.baseScale || 2.4;
                var amp = ns.userData.isFlare ? 0.14 : 0.05;
                var sc = bs * (1 + Math.sin(nSec * (ns.userData.isFlare ? 2.4 : 1.0) + (ns.userData.phase || 0)) * amp);
                ns.scale.set(sc, sc, 1);
              }
            }
            if (rainMode && !holoMode && rainLines && rainDropMeta) {
              var rPosAttr = rainLines.geometry.attributes.position;
              var rArr = rPosAttr.array;
              var sLen = 1.25;
              var slX = -0.24;
              var slZ = 0.10;
              for (var ri = 0; ri < rainDropMeta.length; ri++) {
                var dm = rainDropMeta[ri];
                dm.y -= dm.spd * dt;
                dm.x -= slX * dm.spd * dt * 0.25;
                dm.z -= slZ * dm.spd * dt * 0.25;
                if (dm.y < dm.minY) {
                  dm.y = dm.maxY;
                  dm.x = ((ri * 73.13 + now * 0.017) % 1 - 0.5) * dm.areaL;
                  dm.z = ((ri * 41.79 + now * 0.013) % 1 - 0.5) * dm.areaB;
                }
                var idx6 = ri * 6;
                rArr[idx6] = dm.x;
                rArr[idx6 + 1] = dm.y;
                rArr[idx6 + 2] = dm.z;
                rArr[idx6 + 3] = dm.x + slX * sLen;
                rArr[idx6 + 4] = dm.y + sLen;
                rArr[idx6 + 5] = dm.z + slZ * sLen;
              }
              rPosAttr.needsUpdate = true;
              if (rainSplashPts && rainSplashPts.material) {
                rainSplashPts.material.opacity = 0.36 + Math.abs(Math.sin(now * 0.012)) * 0.24;
              }
            }
            updateLivePlantActors(dt, now);
            if (holoMode) {
              if (holoRingOuter) holoRingOuter.rotation.y += dt * 0.14;
              if (holoRingInner) holoRingInner.rotation.y -= dt * 0.22;
              if (holoScanPlane) {
                var midY = (-built.D + 3.8) * 0.5;
                var ampY = (built.D + 3.8) * 0.5;
                holoScanPlane.position.y = midY + Math.sin(now * 0.0011) * ampY;
              }
              if (holoMotes && holoMotes.geometry && holoMotes.geometry.attributes.position) {
                var posAttr = holoMotes.geometry.attributes.position;
                var arr = posAttr.array;
                for (var mi = 1; mi < arr.length; mi += 3) {
                  arr[mi] += dt * 0.65;
                  if (arr[mi] > 5.8) arr[mi] = -built.D;
                }
                posAttr.needsUpdate = true;
              }
            }
          }

          if (camGoal) {
            camera.position.lerp(camGoal.pos, Math.min(1, dt * 7));
            controls.target.lerp(camGoal.tgt, Math.min(1, dt * 7));
            if (camera.position.distanceTo(camGoal.pos) < 0.15) camGoal = null;
          } else if (Math.abs(handVelTheta) > 0.002 || Math.abs(handVelPhi) > 0.002 || Math.abs(handVelZoom) > 0.002) {
            var hOff = camera.position.clone().sub(controls.target);
            var hSph = new THREE.Spherical().setFromVector3(hOff);
            hSph.theta += handVelTheta * dt;
            hSph.phi = Math.max(0.18, Math.min(Math.PI * 0.47, hSph.phi + handVelPhi * dt));
            hSph.radius = Math.max(6, Math.min(240, hSph.radius * Math.exp(handVelZoom * dt)));
            hOff.setFromSpherical(hSph);
            camera.position.copy(controls.target).add(hOff);
            var decay = Math.exp(-dt * 7.5);
            handVelTheta *= decay;
            handVelPhi *= decay;
            handVelZoom *= decay;
            if (Math.abs(handVelTheta) < 0.002) handVelTheta = 0;
            if (Math.abs(handVelPhi) < 0.002) handVelPhi = 0;
            if (Math.abs(handVelZoom) < 0.002) handVelZoom = 0;
          } else if (autoSpin) {
            var angle = dt * 0.42;
            var offset = camera.position.clone().sub(controls.target);
            offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
            camera.position.copy(controls.target).add(offset);
          }

          controls.update();
          updateSmartFocus(now);
          renderer.render(scene, camera);
        }
        rafId = requestAnimationFrame(animate);
      })
      .catch(function () {
        if (typeof origMount === "function") origMount(container, initialBp, opts);
      });

    function onLangChange() {
      if (disposed) return;
      renderStudioBar();
      renderLegend();
      if (scene && THREE && built) {
        rebuildPlant(false);
      }
    }
    window.addEventListener("watertech:langchange", onLangChange);

    var lastRebuildMs = 0;
    var rebuildDebounceTimer = 0;
    var pendingResetCam = false;
    function scheduleRebuildPlant(resetCam) {
      var now = performance.now();
      if (resetCam) pendingResetCam = true;
      if (now - lastRebuildMs >= 55) {
        if (rebuildDebounceTimer) { clearTimeout(rebuildDebounceTimer); rebuildDebounceTimer = 0; }
        lastRebuildMs = now;
        var rc = pendingResetCam;
        pendingResetCam = false;
        rebuildPlant(rc);
        return;
      }
      if (!rebuildDebounceTimer) {
        rebuildDebounceTimer = setTimeout(function () {
          rebuildDebounceTimer = 0;
          lastRebuildMs = performance.now();
          var rc = pendingResetCam;
          pendingResetCam = false;
          if (!disposed) rebuildPlant(rc);
        }, 55);
      }
    }

    return {
      updateBlueprint: function (newBp, resetCam) {
        currentBp = newBp;
        if (pendingAutoFitAfterBio) {
          pendingAutoFitAfterBio = false;
          completeAutoFitOnBlueprint(currentBp, true);
        }
        scheduleRebuildPlant(Boolean(resetCam));
      },
      setXray: function (val) {
        xray = Boolean(val);
        rebuildPlant(false);
      },
      setRoofLifted: function (val) {
        roofLifted = Boolean(val);
      },
      setTheme: function (newBg, newIsLight) {
        bgHex = newBg || bgHex;
        isLight = Boolean(newIsLight);
        if (scene && THREE) {
          if (!holoMode && timeOfDay === "day" && !rainMode) {
            try { scene.background.set(bgHex); } catch (_) {}
          }
          rebuildPlant(false);
        }
      },
      resetCamera: function () { flyToView("iso"); },
      capturePng: captureStudioPng,
      dispose: function () {
        disposed = true;
        if (rebuildDebounceTimer) { clearTimeout(rebuildDebounceTimer); rebuildDebounceTimer = 0; }
        window.removeEventListener("watertech:langchange", onLangChange);
        stopHandControl();
        if (speechRec) { try { speechRec.stop(); } catch (_) {} speechRec = null; }
        try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
        if (rafId) cancelAnimationFrame(rafId);
        if (ro) ro.disconnect();
        disposeGroup(overallDimGroup);
        disposeGroup(focusDimGroup);
        disposeGroup(landGroup);
        disposeGroup(holoFxGroup);
        disposeGroup(nightFxGroup);
        disposeGroup(rainFxGroup);
        disposeGroup(liveActorsGroup);
        if (controls) controls.dispose();
        if (renderer) renderer.dispose();
        if (studioBar) studioBar.classList.remove("active");
        if (document.body) document.body.classList.remove("wt-3d-active");
        container.innerHTML = "";
      }
    };
  }

  /* ── Toggle Studio Bar visibility when user switches between 2D PFD/CAD & 3D Cutaway ── */
  function syncStudioBarVisibility() {
    var stage3d = document.getElementById("stage3d");
    var bar = document.getElementById("wt-3d-studio-bar");
    var isActive = Boolean(stage3d && stage3d.classList.contains("active"));
    if (bar) bar.classList.toggle("active", isActive);
    if (document.body) document.body.classList.toggle("wt-3d-active", isActive);
  }

  /* ── Persistent Native Rust Project Vault Mirror ── */
  function wireRustVaultMirror() {
    if (!window.WaterTechVault) return;
    var STORE_KEY = "wt_saved_projects_v1";

    // On boot: if localStorage is empty (e.g. after WebView cache clear), hydrate from Rust Vault!
    window.WaterTechVault.list().then(async function (items) {
      if (!Array.isArray(items) || !items.length) return;
      var cur = [];
      try { cur = JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); } catch (_) {}
      if (cur.length > 0) return;
      var restored = [];
      for (var i = 0; i < Math.min(items.length, 30); i++) {
        try {
          var rec = await window.WaterTechVault.load(items[i].id);
          if (rec && rec.payload_json) {
            restored.push(JSON.parse(rec.payload_json));
          }
        } catch (_) {}
      }
      if (restored.length) {
        localStorage.setItem(STORE_KEY, JSON.stringify(restored));
        var sel = document.getElementById("savedProjSelect");
        if (sel) {
          sel.innerHTML =
            '<option value="">' + (isVi() ? ("Phương án đã lưu (" + restored.length + ")") : ("Saved Scenarios (" + restored.length + ")")) + '</option>' +
            restored.map(function (p) {
              return '<option value="' + p.id + '">' + p.name + ' (' + (p.state ? p.state.flow_m3d : "?") + ' m³/d · ' + (p.state ? p.state.bio_mode : "") + ')</option>';
            }).join("");
        }
      }
    }).catch(function () {});

    // Mirror Save & Delete clicks cleanly to Rust Vault
    document.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("#btnSaveProj, #btnDelProj") : null;
      if (!btn) return;
      if (btn.id === "btnSaveProj") {
        setTimeout(function () {
          try {
            var arr = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
            if (arr.length && arr[0]) {
              var top = arr[0];
              window.WaterTechVault.save({
                id: top.id,
                name: top.name,
                flow_m3d: (top.state && top.state.flow_m3d) || 0,
                bio_mode: (top.state && top.state.bio_mode) || "",
                footprint: "",
                payload_json: JSON.stringify(top)
              });
            }
          } catch (_) {}
        }, 250);
      }
    });
  }

  /* ── Native Offline A4 Landscape PDF & Blob CSV/JSON Export Bridge (Android & iOS WebView) ── */
  var _blobRegistry = new Map();
  if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function" && !URL.__wtBlobPatched) {
    var _origCreateUrl = URL.createObjectURL.bind(URL);
    var _origRevokeUrl = URL.revokeObjectURL ? URL.revokeObjectURL.bind(URL) : null;
    URL.createObjectURL = function (obj) {
      var u = _origCreateUrl(obj);
      if (obj instanceof Blob) _blobRegistry.set(u, obj);
      return u;
    };
    if (_origRevokeUrl) {
      URL.revokeObjectURL = function (u) {
        setTimeout(function () { _blobRegistry.delete(u); }, 4000);
        return _origRevokeUrl(u);
      };
    }
    URL.__wtBlobPatched = true;
  }

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () {
        var s = String(fr.result || "");
        resolve(s.indexOf(",") !== -1 ? s.split(",")[1] : s);
      };
      fr.onerror = function () { reject(fr.error || new Error("read blob failed")); };
      fr.readAsDataURL(blob);
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [""];
    var words = clean.split(" ");
    var lines = [];
    var cur = words[0];
    for (var i = 1; i < words.length; i++) {
      var test = cur + " " + words[i];
      if (ctx.measureText(test).width <= maxW) {
        cur = test;
      } else {
        lines.push(cur);
        cur = words[i];
        if (maxLines && lines.length >= maxLines - 1) break;
      }
    }
    if (maxLines && lines.length === maxLines - 1 && i + 1 < words.length) {
      cur = cur + " " + words.slice(i + 1).join(" ");
    }
    if (ctx.measureText(cur).width > maxW) {
      while (cur.length > 3 && ctx.measureText(cur + "…").width > maxW) {
        cur = cur.slice(0, -1);
      }
      cur += "…";
    }
    lines.push(cur);
    return lines;
  }

  function drawContainImage(ctx, img, x, y, w, h) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    var scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    var dw = img.naturalWidth * scale;
    var dh = img.naturalHeight * scale;
    ctx.drawImage(img, x + (w - dw) * 0.5, y + (h - dh) * 0.5, dw, dh);
  }

  function drawTableCard(ctx, card, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 10);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();
    ctx.clip();

    var pad = 12;
    var cy = y + pad;
    var titleEl = card.querySelector(".pb-sec-title");
    if (titleEl) {
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 13px "Inter", "Roboto", system-ui, sans-serif';
      ctx.textBaseline = "top";
      ctx.fillText(titleEl.textContent.trim(), x + pad, cy);
      cy += 20;
      ctx.fillStyle = "#0284c7";
      ctx.fillRect(x + pad, cy, w - pad * 2, 2);
      cy += 7;
    }

    var tbl = card.querySelector("table.pb-tbl");
    var chemEl = card.querySelector(".pb-chem-bar");
    var flagsEl = card.querySelector(".pb-flags");
    var extraH = 0;
    if (chemEl) extraH += 44;
    if (flagsEl) extraH += 108;
    var footerEl = card.querySelector(".pb-note, .pb-verdict");
    if (footerEl) extraH += 48;

    if (tbl) {
      var headCells = Array.from(tbl.querySelectorAll("thead th"));
      var bodyRows = Array.from(tbl.querySelectorAll("tbody tr"));
      var cols = headCells.length || 1;
      var tblW = w - pad * 2;

      // Smart column width weights (wider for label/name/spec, compact for status/kW/numbers)
      var weights = headCells.map(function (th, idx) {
        var t = (th.textContent || "").trim().toLowerCase();
        if (cols === 5 && idx === 0) return 1.5;
        if (cols === 5 && idx === 1) return 1.6;
        if (cols === 5 && idx === 4) return 0.9;
        if (cols === 3 && idx === 0) return 1.5;
        if (cols === 3 && idx === 1) return 1.9;
        if (cols === 3 && idx === 2) return 0.85;
        if (cols === 4 && idx === 0) return 1.7;
        if (t.indexOf("kq") !== -1 || t.indexOf("eval") !== -1 || t === "☐") return 0.72;
        return 1.0;
      });
      var sumW = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
      var colXs = [];
      var colWs = [];
      var accX = x + pad;
      for (var c = 0; c < cols; c++) {
        var cw = (tblW * weights[c]) / sumW;
        colXs.push(accX);
        colWs.push(cw);
        accX += cw;
      }

      var availH = Math.max(80, (y + h - pad - extraH) - cy);
      var headerH = 24;
      var maxRowH = bodyRows.length ? Math.min(34, Math.max(19, (availH - headerH) / bodyRows.length)) : 24;

      // Header row
      ctx.fillStyle = "#e8f1fa";
      ctx.fillRect(x + pad, cy, tblW, headerH);
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 10.5px "Inter", "Roboto", system-ui, sans-serif';
      ctx.textBaseline = "middle";
      for (var hc = 0; hc < headCells.length; hc++) {
        var htxt = (headCells[hc].textContent || "").trim();
        ctx.fillText(wrapLines(ctx, htxt, colWs[hc] - 6, 1)[0], colXs[hc] + 4, cy + headerH * 0.5);
      }
      cy += headerH;

      // Data rows
      for (var r = 0; r < bodyRows.length; r++) {
        if (cy + maxRowH > y + h - extraH - 6) break;
        var tds = Array.from(bodyRows[r].querySelectorAll("td"));
        if (r % 2 === 1) {
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(x + pad, cy, tblW, maxRowH);
        }
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(x + pad, cy + maxRowH);
        ctx.lineTo(x + pad + tblW, cy + maxRowH);
        ctx.stroke();

        for (var ci = 0; ci < tds.length; ci++) {
          var td = tds[ci];
          var pill = td.querySelector(".pb-pill");
          if (pill) {
            var pTxt = (pill.textContent || "").trim();
            var isOk = pill.classList.contains("pb-ok");
            var isWarn = pill.classList.contains("pb-warn");
            var pBg = isOk ? "#dcfce7" : isWarn ? "#fef3c7" : "#fee2e2";
            var pFg = isOk ? "#166534" : isWarn ? "#92400e" : "#991b1b";
            var pw = Math.min(colWs[ci] - 4, 54);
            var ph = Math.min(maxRowH - 5, 18);
            var px = colXs[ci] + 3;
            var py = cy + (maxRowH - ph) * 0.5;
            roundRectPath(ctx, px, py, pw, ph, 9);
            ctx.fillStyle = pBg;
            ctx.fill();
            ctx.fillStyle = pFg;
            ctx.font = '800 9.5px "Inter", "Roboto", system-ui, sans-serif';
            ctx.textAlign = "center";
            ctx.fillText(pTxt, px + pw * 0.5, py + ph * 0.5 + 0.5);
            ctx.textAlign = "left";
          } else {
            var cTxt = (td.textContent || "").replace(/\s+/g, " ").trim();
            ctx.fillStyle = "#1e293b";
            var isMono = td.classList.contains("pb-mono");
            var fSize = maxRowH >= 28 ? 10.5 : 9.8;
            ctx.font = (td.querySelector("b") ? "700 " : "500 ") + fSize + 'px ' + (isMono ? '"JetBrains Mono", monospace' : '"Inter", "Roboto", system-ui, sans-serif');
            var lines = wrapLines(ctx, cTxt, colWs[ci] - 8, maxRowH >= 27 ? 2 : 1);
            var lh = fSize + 2;
            var startY = cy + maxRowH * 0.5 - ((lines.length - 1) * lh) * 0.5;
            for (var li = 0; li < lines.length; li++) {
              ctx.fillText(lines[li], colXs[ci] + 4, startY + li * lh);
            }
          }
        }
        cy += maxRowH;
      }
    }

    if (chemEl) {
      cy += 6;
      var chH = 36;
      roundRectPath(ctx, x + pad, cy, w - pad * 2, chH, 7);
      ctx.fillStyle = "#eff6ff";
      ctx.fill();
      ctx.fillStyle = "#0f2744";
      ctx.font = '700 9.5px "Inter", "Roboto", system-ui, sans-serif';
      ctx.textBaseline = "top";
      var chLines = wrapLines(ctx, chemEl.textContent.trim(), w - pad * 2 - 14, 2);
      for (var cli = 0; cli < chLines.length; cli++) {
        ctx.fillText(chLines[cli], x + pad + 7, cy + 7 + cli * 12.5);
      }
      cy += chH + 6;
    }

    if (flagsEl) {
      var remainH = Math.max(46, y + h - pad - cy);
      roundRectPath(ctx, x + pad, cy, w - pad * 2, remainH, 7);
      ctx.fillStyle = "#fffbeb";
      ctx.fill();
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#92400e";
      ctx.font = '600 9.5px "Inter", "Roboto", system-ui, sans-serif';
      ctx.textBaseline = "top";
      var fLines = [];
      var rawChildren = Array.from(flagsEl.children);
      if (rawChildren.length) {
        rawChildren.forEach(function (ch) {
          wrapLines(ctx, ch.textContent.trim(), w - pad * 2 - 14, 2).forEach(function (ln) { fLines.push(ln); });
        });
      } else {
        fLines = wrapLines(ctx, flagsEl.textContent.trim(), w - pad * 2 - 14, 6);
      }
      var maxFl = Math.floor((remainH - 12) / 13);
      for (var fi = 0; fi < Math.min(fLines.length, maxFl); fi++) {
        ctx.fillText(fLines[fi], x + pad + 7, cy + 6 + fi * 13);
      }
    }

    if (footerEl && !chemEl && !flagsEl) {
      var rH = Math.max(36, y + h - pad - cy - 4);
      roundRectPath(ctx, x + pad, cy + 4, w - pad * 2, rH, 7);
      ctx.fillStyle = "#f0fdf4";
      ctx.fill();
      ctx.fillStyle = "#166534";
      ctx.font = '600 10px "Inter", "Roboto", system-ui, sans-serif';
      ctx.textBaseline = "top";
      var vLines = wrapLines(ctx, footerEl.textContent.trim(), w - pad * 2 - 14, 3);
      for (var vi = 0; vi < vLines.length; vi++) {
        ctx.fillText(vLines[vi], x + pad + 7, cy + 10 + vi * 13);
      }
    }

    ctx.restore();
  }

  function renderBodSheetToJpeg(sheet) {
    // ISO A4 Landscape at 150 DPI (1754 × 1240 px -> exact 841.89 × 595.28 pt ratio!)
    var W = 1754;
    var H = 1240;
    var M = 28;
    var c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    var ctx = c.getContext("2d");

    // Clean white print sheet background
    ctx.fillStyle = "#f4f7fb";
    ctx.fillRect(0, 0, W, H);

    // 1. Consultant-Grade Navy Hero Header Bar
    var hdrH = 114;
    var grad = ctx.createLinearGradient(M, M, W - M, M + hdrH);
    grad.addColorStop(0, "#091b33");
    grad.addColorStop(1, "#0f3d6e");
    roundRectPath(ctx, M, M, W - M * 2, hdrH, 12);
    ctx.fillStyle = grad;
    ctx.fill();

    var eyebrow = (sheet.querySelector(".pb-eyebrow") || {}).textContent || "WATERTECH EXPLAINED · CONCEPT BOD";
    var title = (sheet.querySelector(".pb-hero-bar h2") || {}).textContent || "WaterTech Process Design";
    var sub = (sheet.querySelector(".pb-sub") || {}).textContent || "";

    ctx.textBaseline = "top";
    ctx.fillStyle = "#7dd3fc";
    ctx.font = '800 11.5px "JetBrains Mono", monospace';
    ctx.fillText(eyebrow.trim(), M + 20, M + 16);

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 26px "Inter", "Roboto", system-ui, sans-serif';
    ctx.fillText(wrapLines(ctx, title.trim(), 790, 1)[0], M + 20, M + 36);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = '600 12px "Inter", "Roboto", system-ui, sans-serif';
    ctx.fillText(wrapLines(ctx, sub.trim(), 810, 2).join("  ·  "), M + 20, M + 74);

    // Right-side 4 KPI tiles (auto-fitted font so m³/h & kWh/m³ never truncate)
    var kpis = Array.from(sheet.querySelectorAll(".pb-kpi"));
    if (kpis.length) {
      var kw = 204;
      var kh = 76;
      var kgap = 10;
      var kx0 = W - M - 16 - (kpis.length * kw + (kpis.length - 1) * kgap);
      for (var ki = 0; ki < kpis.length; ki++) {
        var kx = kx0 + ki * (kw + kgap);
        var ky = M + 19;
        roundRectPath(ctx, kx, ky, kw, kh, 9);
        ctx.fillStyle = "rgba(255,255,255,0.10)";
        ctx.fill();
        ctx.strokeStyle = "rgba(125,211,252,0.32)";
        ctx.lineWidth = 1;
        ctx.stroke();

        var kl = (kpis[ki].querySelector(".pb-kpi-lbl") || {}).textContent || "";
        var kv = ((kpis[ki].querySelector(".pb-kpi-val") || {}).textContent || "").replace(/\s+/g, " ").trim();
        ctx.fillStyle = "#bae6fd";
        ctx.font = '700 10.5px "Inter", "Roboto", system-ui, sans-serif';
        ctx.fillText(wrapLines(ctx, kl.trim(), kw - 18, 1)[0], kx + 10, ky + 14);

        ctx.fillStyle = "#ffffff";
        var kfs = 15;
        ctx.font = '800 ' + kfs + 'px "JetBrains Mono", monospace';
        while (kfs > 10.5 && ctx.measureText(kv).width > kw - 20) {
          kfs -= 0.5;
          ctx.font = '800 ' + kfs + 'px "JetBrains Mono", monospace';
        }
        ctx.fillText(kv, kx + 10, ky + 41);
      }
    }

    var curY = M + hdrH + 14;
    var footerH = 34;
    var bodyBottom = H - M - footerH;

    // 2. Drawings Row (Page 1: 2D CAD Plan + Cross-Section & 3D Cutaway)
    var dwgCards = Array.from(sheet.querySelectorAll(".pb-dwg-card"));
    if (dwgCards.length) {
      var dwgH = 498;
      var dGap = 14;
      var totalW = W - M * 2;
      var w1 = dwgCards.length >= 2 ? Math.round((totalW - dGap) * 0.58) : totalW;
      var w2 = totalW - dGap - w1;
      dwgCards.forEach(function (dc, idx) {
        var dx = idx === 0 ? M : (M + w1 + dGap);
        var dw = idx === 0 ? w1 : w2;
        roundRectPath(ctx, dx, curY, dw, dwgH, 10);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        var bar = dc.querySelector(".pb-dwg-bar");
        ctx.fillStyle = "#0f2744";
        roundRectPath(ctx, dx, curY, dw, 30, 10);
        ctx.fill();
        ctx.fillRect(dx, curY + 18, dw, 12);
        ctx.fillStyle = "#e0f2fe";
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textBaseline = "middle";
        if (bar) ctx.fillText(wrapLines(ctx, bar.textContent.replace(/\s+/g, " ").trim(), dw - 24, 1)[0], dx + 12, curY + 15);

        var img = dc.querySelector("img");
        drawContainImage(ctx, img, dx + 8, curY + 36, dw - 16, dwgH - 44);
      });
      curY += dwgH + 14;
    }

    // 3. Proof / Data Table Cards Row
    var signBoxes = Array.from(sheet.querySelectorAll(".pb-sign-box"));
    var signH = signBoxes.length ? 92 : 0;
    var cards = Array.from(sheet.querySelectorAll(".pb-card"));
    if (cards.length) {
      var cGap = 14;
      var availCardsH = Math.max(180, bodyBottom - curY - (signH ? signH + 12 : 0));
      var cols = cards.length;
      var cw = (W - M * 2 - (cols - 1) * cGap) / cols;
      for (var ci = 0; ci < cards.length; ci++) {
        drawTableCard(ctx, cards[ci], M + ci * (cw + cGap), curY, cw, availCardsH);
      }
      curY += availCardsH + 12;
    }

    // 4. Optional Signature Grid (Page 4 VIP)
    if (signBoxes.length) {
      var sGap = 14;
      var sw = (W - M * 2 - (signBoxes.length - 1) * sGap) / signBoxes.length;
      signBoxes.forEach(function (sb, si) {
        var sx = M + si * (sw + sGap);
        roundRectPath(ctx, sx, curY, sw, signH, 9);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = "#0f2744";
        ctx.font = '800 11px "Inter", "Roboto", system-ui, sans-serif';
        ctx.textBaseline = "top";
        var bTxt = (sb.querySelector("b") || {}).textContent || "";
        ctx.fillText(bTxt.trim(), sx + 14, curY + 12);
        ctx.fillStyle = "#64748b";
        ctx.font = '600 10.5px "Inter", "Roboto", system-ui, sans-serif';
        var rest = sb.textContent.replace(bTxt, "").trim();
        ctx.fillText(rest, sx + 14, curY + 62);
      });
    }

    // 5. Footer Strip
    var foot = sheet.querySelector(".pb-footer");
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, H - M - footerH + 6);
    ctx.lineTo(W - M, H - M - footerH + 6);
    ctx.stroke();
    ctx.fillStyle = "#475569";
    ctx.font = '600 10.5px "Inter", "Roboto", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    if (foot) {
      var fSpans = foot.querySelectorAll("span");
      if (fSpans[0]) ctx.fillText(wrapLines(ctx, fSpans[0].textContent.trim(), 1250, 1)[0], M + 2, H - M - 12);
      if (fSpans[1]) {
        ctx.textAlign = "right";
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.fillText(fSpans[1].textContent.trim(), W - M - 2, H - M - 12);
        ctx.textAlign = "left";
      }
    }

    return c.toDataURL("image/jpeg", 0.90);
  }

  function renderAllBodPdfPages() {
    var sheets = Array.from(document.querySelectorAll("#print-bod .pb-sheet"));
    if (!sheets.length) return [];
    return sheets.map(renderBodSheetToJpeg);
  }

  function installNativeExportBridge() {
    // Expose for Playwright inspection & direct export calls
    window.__wtRenderBodPdfPages = renderAllBodPdfPages;

    // 1. Intercept window.print() (which Android WebView ignores!) -> Real A4 PDF in Download/WaterTech/
    var origPrint = typeof window.print === "function" ? window.print.bind(window) : null;
    window.print = function () {
      var sheets = document.querySelectorAll("#print-bod .pb-sheet");
      if (sheets.length > 0 && window.WaterTechVault && typeof window.WaterTechVault.exportPdf === "function") {
        var pages = [];
        try {
          pages = renderAllBodPdfPages();
        } catch (err) {
          showToast(T().pdfErr + String(err));
          return;
        }
        if (!pages.length) {
          showToast(T().pdfErr + "empty report");
          return;
        }
        var now = new Date();
        var stamp = now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") + "_" + String(now.getHours()).padStart(2, "0") + String(now.getMinutes()).padStart(2, "0");
        var fname = "WaterTech_BOD_" + stamp + ".pdf";
        window.WaterTechVault.exportPdf(fname, pages, true)
          .then(function (res) {
            if (res && res.ok) {
              var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
              showToast(T().pdfSaved + res.location_label + " (" + pages.length + "p · " + kb + " KB)");
              if (window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
                window.WaterTechNative.showExportBar(res, "application/pdf");
              }
            } else {
              showToast(T().pdfErr + "save failed");
            }
          })
          .catch(function (err) {
            showToast(T().pdfErr + String(err));
          });
        return;
      }
      if (origPrint) origPrint();
    };

    // 2. Intercept blob:/data: <a download="..."> exports (Excel / CSV / JSON) via BOTH prototype click & DOM click!
    function handleNativeAnchorDownload(a) {
      if (!a || !window.WaterTechVault || typeof window.WaterTechVault.exportFile !== "function") return false;
      var dlAttr = a.getAttribute("download");
      if (dlAttr === null && !a.download) return false;
      var href = a.getAttribute("href") || a.href || "";
      if (href.indexOf("blob:") !== 0 && href.indexOf("data:") !== 0) return false;
      var dlName = dlAttr || a.download || ("watertech_export_" + Date.now() + ".csv");

      if (href.indexOf("data:") === 0) {
        var b64Direct = href.indexOf(",") !== -1 ? href.split(",")[1] : "";
        window.WaterTechVault.exportFile(dlName, b64Direct).then(function (res) {
          if (res && res.ok) {
            showToast(T().csvSaved + res.location_label);
            if (window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
              window.WaterTechNative.showExportBar(res, dlName.endsWith(".json") ? "application/json" : "text/csv");
            }
          }
        }).catch(function (err) { showToast(T().pdfErr + String(err)); });
        return true;
      }

      var blob = _blobRegistry.get(href);
      var p = blob ? blobToBase64(blob) : fetch(href).then(function (r) { return r.blob(); }).then(blobToBase64);
      p.then(function (b64) {
        return window.WaterTechVault.exportFile(dlName, b64);
      }).then(function (res) {
        if (res && res.ok) {
          var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
          showToast(T().csvSaved + res.location_label + " (" + kb + " KB)");
          if (window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
            window.WaterTechNative.showExportBar(res, dlName.endsWith(".json") ? "application/json" : "text/csv");
          }
        }
      }).catch(function (err) {
        showToast(T().pdfErr + String(err));
      });
      return true;
    }

    var AnchorCtor = window.HTMLAnchorElement;
    if (AnchorCtor && AnchorCtor.prototype && !AnchorCtor.prototype.__wtDlPatched) {
      var _origAnchorClick = AnchorCtor.prototype.click;
      AnchorCtor.prototype.click = function () {
        if (handleNativeAnchorDownload(this)) return;
        return _origAnchorClick.apply(this, arguments);
      };
      AnchorCtor.prototype.__wtDlPatched = true;
    }

    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a[download]") : null;
      if (a && handleNativeAnchorDownload(a)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  function upgradeControlsLayout() {
    injectStudioCss();
    var controls = document.getElementById("controls");
    if (!controls || controls.__wtBriefOrdered) return;
    controls.__wtBriefOrdered = true;

    // If the 5-Step Engineering Design Wizard is active, preserve its step structure cleanly
    // and only bind any native Dossier/DXF/Estimate buttons already rendered inside Step 5.
    if (controls.getAttribute("data-wt-wizard") === "1") {
      var wizPdf = document.getElementById("btnExportDossierPdf");
      var wizDxf = document.getElementById("btnExportDxfCad");
      var wizEst = document.getElementById("btnExportMasterEst");
      if (wizPdf && !wizPdf.__wtBound) {
        wizPdf.__wtBound = true;
        wizPdf.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportDrawingSetPdf === "function") {
            window.WaterTechDossier.exportDrawingSetPdf();
          }
        });
      }
      if (wizDxf && !wizDxf.__wtBound) {
        wizDxf.__wtBound = true;
        wizDxf.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportDxfCad === "function") {
            window.WaterTechDossier.exportDxfCad();
          }
        });
      }
      if (wizEst && !wizEst.__wtBound) {
        wizEst.__wtBound = true;
        wizEst.addEventListener("click", function () {
          if (window.WaterTechDossier && typeof window.WaterTechDossier.exportMasterEstimate === "function") {
            window.WaterTechDossier.exportMasterEstimate();
          }
        });
      }
      return;
    }

    // 1. Move Design Brief ("Đề bài": Presets + Biological Core & Discharge Standard) right under #plantTitle!
    var titleEl = document.getElementById("plantTitle");
    var presetRow = document.getElementById("presetRow");
    var bioRow = document.getElementById("bioRow");
    var presetBlock = presetRow ? presetRow.parentElement : null;
    var bioBlock = bioRow ? bioRow.parentElement : null;

    if (titleEl && titleEl.parentElement === controls && (presetBlock || bioBlock)) {
      var briefCard = document.createElement("div");
      briefCard.className = "wt-brief-card";
      briefCard.id = "wtDesignBriefCard";
      if (presetBlock && presetBlock.parentElement === controls) briefCard.appendChild(presetBlock);
      if (bioBlock && bioBlock.parentElement === controls) briefCard.appendChild(bioBlock);
      if (briefCard.children.length) {
        controls.insertBefore(briefCard, titleEl.nextSibling);
      }
    }

    // 2. Add 1-Tap Framed Multi-Discipline PDF Drawing Set & Standalone Master Estimate buttons
    var actionsRow = controls.querySelector(".actions-row");
    if (actionsRow && !document.getElementById("wtDossierActions")) {
      var box = document.createElement("div");
      box.className = "wt-dossier-actions";
      box.id = "wtDossierActions";
      var curT = T();
      box.innerHTML =
        '<button type="button" class="wt-dossier-act" id="btnExportDossierPdf">' +
          (curT.btnDossier || "📑 Drawing Set PDF") +
        '</button>' +
        '<button type="button" class="wt-dossier-act est" id="btnExportMasterEst">' +
          (curT.btnMasterEst || "💰 Master Estimate") +
        '</button>';
      actionsRow.parentElement.insertBefore(box, actionsRow);

      box.querySelector("#btnExportDossierPdf").addEventListener("click", function () {
        if (window.WaterTechDossier && typeof window.WaterTechDossier.exportDrawingSetPdf === "function") {
          window.WaterTechDossier.exportDrawingSetPdf();
        }
      });
      box.querySelector("#btnExportMasterEst").addEventListener("click", function () {
        if (window.WaterTechDossier && typeof window.WaterTechDossier.exportMasterEstimate === "function") {
          window.WaterTechDossier.exportMasterEstimate();
        }
      });
    }
  }

  function installStudioHook() {
    upgradeControlsLayout();
    if (window.WaterTechVault) installNativeExportBridge();
    // Wrap WaterTech3D.mountInteractive SYNCHRONOUSLY as soon as plant_3d_cutaway.js is present
    // (eliminates 60ms vs 80ms race condition when opened via ?view=3d deep-link inside iframe!)
    function tryPatchWaterTech3D() {
      if (!(window.WaterTech3D && typeof window.WaterTech3D.mountInteractive === "function")) return false;
      if (!window.WaterTech3D.__wtNativeStudioPatched) {
        var orig = window.WaterTech3D.mountInteractive;
        window.WaterTech3D.mountInteractive = function (container, bp, opts) {
          var ctrl = mountNativeStudio3D(container, bp, opts, orig);
          if (ctrl && typeof ctrl === "object") ctrl.__isProStudio = true;
          return ctrl;
        };
        window.WaterTech3D.__wtNativeStudioPatched = true;
      }

      // Observe #stage3d active class to toggle Studio Bar cleanly
      var stage3d = document.getElementById("stage3d");
      if (stage3d && !stage3d.__wtBarObserved) {
        stage3d.__wtBarObserved = true;
        new MutationObserver(syncStudioBarVisibility).observe(stage3d, { attributes: true, attributeFilter: ["class"] });
      }

      // Fallback auto-open ONLY if custom_process_builder's own deep-link runner didn't claim ?view=3d
      if (location.search.indexOf("view=3d") !== -1 && !window.__wtBuilderDeepLinkClaimed) {
        setTimeout(function () {
          if (window.__wtBuilderDeepLinkClaimed) return;
          var btn3d = document.querySelector('#canvasTools button[data-chart="cutaway_3d"]');
          if (btn3d && !btn3d.classList.contains("active")) {
            btn3d.click();
            btn3d.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
            window.scrollTo(0, 0);
          }
        }, 120);
      }
      return true;
    }

    if (!tryPatchWaterTech3D()) {
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        if (tryPatchWaterTech3D() || tries > 100) clearInterval(iv);
      }, 30);
    }

    // Upgrade built-in #btn3dSnap to also save via Native Rust Export!
    document.addEventListener("click", function (e) {
      var snap = e.target && e.target.closest ? e.target.closest("#btn3dSnap") : null;
      if (snap && window.WaterTechVault) {
        var studioSave = document.getElementById("wt3dsSavePng");
        if (studioSave) {
          e.preventDefault();
          e.stopImmediatePropagation();
          studioSave.click();
        }
      }
    }, true);

    wireRustVaultMirror();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installStudioHook, { once: true });
  } else {
    installStudioHook();
  }
})();
