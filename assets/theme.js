/**
 * WaterTech Explained — Multi-Theme Engine (Dark & Light Presets)
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Provides 1-click Light/Dark toggle + 6 curated presets (Engineering, Masculine, Feminine, Calm Study).
 * - Persists choice in localStorage ("wt_theme") and syncs live across SPA lab iframes and open tabs.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") {
    return;
  }

  const STORAGE_KEY = "wt_theme";
  const LAST_DARK_KEY = "wt_last_dark_theme";
  const LAST_LIGHT_KEY = "wt_last_light_theme";
  const DEFAULT_THEME = "ocean-dark";

  const THEMES = [
    {
      id: "ocean-dark",
      mode: "dark",
      swatchBg: "#050d17",
      swatchAccent: "#38bdf8",
      label: { vi: "Ocean Tech", en: "Ocean Tech", es: "Ocean Tech", ja: "Ocean Tech", zh: "深海科技" },
      tag: { vi: "Tối · Mặc định", en: "Dark · Default", es: "Oscuro · Base", ja: "ダーク・標準", zh: "深色 · 默认" },
      vars: {
        "--bg": "#050d17",
        "--bg-grad": "radial-gradient(circle at top right, #0c2744 0%, #050d17 52%)",
        "--bg-elev": "#081526",
        "--card": "#0a1829",
        "--card-hover": "#0e2038",
        "--fg": "#eaf4fc",
        "--muted": "#8fb1cc",
        "--dim": "#6484a1",
        "--border": "#1a3550",
        "--border-hi": "#2b547c",
        "--primary": "#38bdf8",
        "--primary-deep": "#0284c7",
        "--emerald": "#10b981",
        "--amber": "#f59e0b",
        "--topbar-bg": "rgba(5, 13, 23, 0.90)",
        "--input-bg": "#071322",
        "--path-bg": "linear-gradient(145deg, #0b1b2f 0%, #071322 100%)",
        "--path-hover": "#0e233c",
        "--on-primary": "#04101d",
        "--ai-btn-bg": "rgba(56, 189, 248, 0.14)",
        "--ai-btn-border": "rgba(56, 189, 248, 0.45)",
        "--ai-btn-fg": "#7dd3fc",
        "--chat-bot-bg": "#0d2036",
        "--chat-bot-fg": "#e2effa",
        "--chat-user-bg": "#0284c7",
        "--chat-user-fg": "#f8fafc",
        "--chat-code-bg": "rgba(56, 189, 248, 0.12)",
        "--chat-code-fg": "#bae6fd",
      },
    },
    {
      id: "carbon-slate",
      mode: "dark",
      swatchBg: "#0d1016",
      swatchAccent: "#f59e0b",
      label: { vi: "Carbon Steel", en: "Carbon Steel", es: "Carbon Steel", ja: "カーボンスチール", zh: "碳钢极客" },
      tag: { vi: "Tối · Nam tính", en: "Dark · Masculine", es: "Oscuro · Sobrio", ja: "ダーク・重厚", zh: "深色 · 硬朗" },
      vars: {
        "--bg": "#0b0e14",
        "--bg-grad": "radial-gradient(circle at top right, #1f2430 0%, #0b0e14 55%)",
        "--bg-elev": "#121620",
        "--card": "#151a24",
        "--card-hover": "#1c2230",
        "--fg": "#f1f5f9",
        "--muted": "#9aa6b8",
        "--dim": "#6e7a8c",
        "--border": "#273040",
        "--border-hi": "#3f4c63",
        "--primary": "#f59e0b",
        "--primary-deep": "#d97706",
        "--emerald": "#10b981",
        "--amber": "#fbbf24",
        "--topbar-bg": "rgba(11, 14, 20, 0.92)",
        "--input-bg": "#10141c",
        "--path-bg": "linear-gradient(145deg, #181e2a 0%, #10141c 100%)",
        "--path-hover": "#212838",
        "--on-primary": "#140d02",
        "--ai-btn-bg": "rgba(245, 158, 11, 0.15)",
        "--ai-btn-border": "rgba(245, 158, 11, 0.48)",
        "--ai-btn-fg": "#fcd34d",
        "--chat-bot-bg": "#191f2c",
        "--chat-bot-fg": "#e2e8f0",
        "--chat-user-bg": "#d97706",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(245, 158, 11, 0.14)",
        "--chat-code-fg": "#fde68a",
      },
    },
    {
      id: "midnight-rose",
      mode: "dark",
      swatchBg: "#160c1d",
      swatchAccent: "#f472b6",
      label: { vi: "Midnight Rose", en: "Midnight Rose", es: "Midnight Rose", ja: "ミッドナイトローズ", zh: "暗夜玫瑰" },
      tag: { vi: "Tối · Nữ tính", en: "Dark · Feminine", es: "Oscuro · Elegante", ja: "ダーク・華やか", zh: "深色 · 优雅" },
      vars: {
        "--bg": "#130a18",
        "--bg-grad": "radial-gradient(circle at top right, #31143e 0%, #130a18 55%)",
        "--bg-elev": "#1b0f22",
        "--card": "#201229",
        "--card-hover": "#2b1838",
        "--fg": "#fdf2f8",
        "--muted": "#cbb2d6",
        "--dim": "#967aa6",
        "--border": "#3b224a",
        "--border-hi": "#5c3473",
        "--primary": "#f472b6",
        "--primary-deep": "#db2777",
        "--emerald": "#34d399",
        "--amber": "#fbbf24",
        "--topbar-bg": "rgba(19, 10, 24, 0.92)",
        "--input-bg": "#190d20",
        "--path-bg": "linear-gradient(145deg, #271533 0%, #180c20 100%)",
        "--path-hover": "#311a40",
        "--on-primary": "#260717",
        "--ai-btn-bg": "rgba(244, 114, 182, 0.16)",
        "--ai-btn-border": "rgba(244, 114, 182, 0.48)",
        "--ai-btn-fg": "#fbcfe8",
        "--chat-bot-bg": "#261532",
        "--chat-bot-fg": "#fae8ff",
        "--chat-user-bg": "#db2777",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(244, 114, 182, 0.15)",
        "--chat-code-fg": "#fbcfe8",
      },
    },
    {
      id: "daylight-clean",
      mode: "light",
      swatchBg: "#f3f7fb",
      swatchAccent: "#0284c7",
      label: { vi: "Daylight Lab", en: "Daylight Lab", es: "Daylight Lab", ja: "デイライト", zh: "晴空实验" },
      tag: { vi: "Sáng · Kỹ thuật", en: "Light · Clean", es: "Claro · Técnico", ja: "ライト・標準", zh: "浅色 · 专业" },
      vars: {
        "--bg": "#f2f6fb",
        "--bg-grad": "radial-gradient(circle at top right, #dcecfc 0%, #f2f6fb 52%)",
        "--bg-elev": "#ffffff",
        "--card": "#ffffff",
        "--card-hover": "#f8fbff",
        "--fg": "#0f172a",
        "--muted": "#475569",
        "--dim": "#64748b",
        "--border": "#cbd9e8",
        "--border-hi": "#7cb4dc",
        "--primary": "#0284c7",
        "--primary-deep": "#0369a1",
        "--emerald": "#059669",
        "--amber": "#d97706",
        "--topbar-bg": "rgba(255, 255, 255, 0.92)",
        "--input-bg": "#f8fafc",
        "--path-bg": "linear-gradient(145deg, #ffffff 0%, #f1f7fd 100%)",
        "--path-hover": "#e8f3fd",
        "--on-primary": "#ffffff",
        "--ai-btn-bg": "rgba(2, 132, 199, 0.10)",
        "--ai-btn-border": "rgba(2, 132, 199, 0.42)",
        "--ai-btn-fg": "#0369a1",
        "--chat-bot-bg": "#f1f5f9",
        "--chat-bot-fg": "#0f172a",
        "--chat-user-bg": "#0284c7",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(2, 132, 199, 0.10)",
        "--chat-code-fg": "#075985",
      },
    },
    {
      id: "blossom-light",
      mode: "light",
      swatchBg: "#fdf5f8",
      swatchAccent: "#db2777",
      label: { vi: "Blossom Soft", en: "Blossom Soft", es: "Blossom Soft", ja: "ブロッサム", zh: "樱花粉白" },
      tag: { vi: "Sáng · Nữ tính", en: "Light · Feminine", es: "Claro · Suave", ja: "ライト・優しい", zh: "浅色 · 柔和" },
      vars: {
        "--bg": "#fdf6f9",
        "--bg-grad": "radial-gradient(circle at top right, #fce2ee 0%, #fdf6f9 55%)",
        "--bg-elev": "#ffffff",
        "--card": "#ffffff",
        "--card-hover": "#fff9fc",
        "--fg": "#2b1423",
        "--muted": "#6e4660",
        "--dim": "#916882",
        "--border": "#efd2e1",
        "--border-hi": "#e59bc0",
        "--primary": "#db2777",
        "--primary-deep": "#be185d",
        "--emerald": "#0d9488",
        "--amber": "#d97706",
        "--topbar-bg": "rgba(255, 251, 253, 0.93)",
        "--input-bg": "#fff7fa",
        "--path-bg": "linear-gradient(145deg, #ffffff 0%, #fdf0f6 100%)",
        "--path-hover": "#fce7f2",
        "--on-primary": "#ffffff",
        "--ai-btn-bg": "rgba(219, 39, 119, 0.10)",
        "--ai-btn-border": "rgba(219, 39, 119, 0.40)",
        "--ai-btn-fg": "#be185d",
        "--chat-bot-bg": "#fdf0f6",
        "--chat-bot-fg": "#2b1423",
        "--chat-user-bg": "#db2777",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(219, 39, 119, 0.10)",
        "--chat-code-fg": "#9d174d",
      },
    },
    {
      id: "sage-nordic",
      mode: "light",
      swatchBg: "#f2f8f5",
      swatchAccent: "#059669",
      label: { vi: "Nordic Sage", en: "Nordic Sage", es: "Nordic Sage", ja: "ノルディックセージ", zh: "北欧青翠" },
      tag: { vi: "Sáng · Dịu mắt", en: "Light · Calm", es: "Claro · Calma", ja: "ライト・穏やか", zh: "浅色 · 护眼" },
      vars: {
        "--bg": "#f1f7f4",
        "--bg-grad": "radial-gradient(circle at top right, #d7efe4 0%, #f1f7f4 55%)",
        "--bg-elev": "#ffffff",
        "--card": "#ffffff",
        "--card-hover": "#f7fcfa",
        "--fg": "#0f2922",
        "--muted": "#3f6258",
        "--dim": "#63857b",
        "--border": "#c9e2d8",
        "--border-hi": "#6cc4a8",
        "--primary": "#059669",
        "--primary-deep": "#047857",
        "--emerald": "#059669",
        "--amber": "#d97706",
        "--topbar-bg": "rgba(249, 253, 251, 0.93)",
        "--input-bg": "#f5fbf8",
        "--path-bg": "linear-gradient(145deg, #ffffff 0%, #edf7f2 100%)",
        "--path-hover": "#e2f3eb",
        "--on-primary": "#ffffff",
        "--ai-btn-bg": "rgba(5, 150, 105, 0.10)",
        "--ai-btn-border": "rgba(5, 150, 105, 0.40)",
        "--ai-btn-fg": "#047857",
        "--chat-bot-bg": "#edf6f2",
        "--chat-bot-fg": "#0f2922",
        "--chat-user-bg": "#059669",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(5, 150, 105, 0.10)",
        "--chat-code-fg": "#065f46",
      },
    },
  ];

  const UI_STR = {
    vi: {
      btnTitle: "Đổi giao diện (Sáng / Tối / Phong cách)",
      quickTitle: "Chuyển nhanh Sáng / Tối",
      menuTitle: "Chọn Giao Diện",
      darkGroup: "🌙 Giao diện Tối",
      lightGroup: "☀️ Giao diện Sáng",
      btnLabel: "Giao diện",
    },
    en: {
      btnTitle: "Switch theme (Light / Dark / Style)",
      quickTitle: "Quick Light / Dark toggle",
      menuTitle: "Choose Theme",
      darkGroup: "🌙 Dark Themes",
      lightGroup: "☀️ Light Themes",
      btnLabel: "Theme",
    },
    es: {
      btnTitle: "Cambiar tema (Claro / Oscuro)",
      quickTitle: "Alternar Claro / Oscuro",
      menuTitle: "Elegir Tema",
      darkGroup: "🌙 Temas Oscuros",
      lightGroup: "☀️ Temas Claros",
      btnLabel: "Tema",
    },
    ja: {
      btnTitle: "テーマ切替 (ライト / ダーク)",
      quickTitle: "ライト / ダーク切替",
      menuTitle: "テーマを選択",
      darkGroup: "🌙 ダークテーマ",
      lightGroup: "☀️ ライトテーマ",
      btnLabel: "テーマ",
    },
    zh: {
      btnTitle: "切换主题（浅色 / 深色 / 风格）",
      quickTitle: "快速切换深浅模式",
      menuTitle: "选择界面主题",
      darkGroup: "🌙 深色主题",
      lightGroup: "☀️ 浅色主题",
      btnLabel: "主题",
    },
  };

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      return window.WaterTechI18n.getLang();
    }
    return localStorage.getItem("wt_lang") || "en";
  }

  function ui() {
    return UI_STR[getLang()] || UI_STR.en;
  }

  function findTheme(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  let currentTheme = findTheme(localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME);

  const THEME_STYLE = `
    /* ── Theme Switcher Widget ── */
    .wt-theme-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .wt-theme-quick,
    .wt-theme-trigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 32px;
      padding: 0 9px;
      border-radius: 9px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, #0a1829);
      color: var(--fg, #eaf4fc);
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: border-color 0.14s ease, background 0.14s ease, transform 0.12s ease;
    }
    .wt-theme-quick {
      padding: 0 8px;
      font-size: 14px;
    }
    .wt-theme-quick:hover,
    .wt-theme-trigger:hover {
      border-color: var(--primary, #38bdf8);
      transform: translateY(-1px);
    }
    .wt-theme-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 255, 255, 0.55);
      flex-shrink: 0;
    }
    .wt-theme-menu {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 248px;
      background: var(--bg-elev, #081526);
      border: 1px solid var(--border-hi, #2b547c);
      border-radius: 13px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.35);
      padding: 10px;
      z-index: 10100;
      display: none;
      color: var(--fg, #eaf4fc);
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    }
    .wt-theme-menu.open { display: block; }
    .wt-theme-group {
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--dim, #6484a1);
      padding: 6px 6px 4px;
    }
    .wt-theme-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 8px;
      border-radius: 9px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--fg, #eaf4fc);
      font-family: inherit;
      font-size: 12.5px;
      cursor: pointer;
      text-align: left;
      transition: background 0.12s ease, border-color 0.12s ease;
    }
    .wt-theme-item:hover {
      background: var(--card-hover, rgba(56, 189, 248, 0.1));
      border-color: var(--border, #1a3550);
    }
    .wt-theme-item.active {
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14));
      border-color: var(--primary, #38bdf8);
    }
    .wt-theme-item-left {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }
    .wt-swatch {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 1.5px solid var(--border-hi, #2b547c);
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
    }
    .wt-swatch::after {
      content: "";
      position: absolute;
      right: 0;
      top: 0;
      width: 50%;
      height: 100%;
      background: var(--sw-accent, #38bdf8);
    }
    .wt-theme-meta {
      display: flex;
      flex-direction: column;
      line-height: 1.25;
      min-width: 0;
    }
    .wt-theme-meta strong {
      font-size: 12.5px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
    }
    .wt-theme-meta span {
      font-size: 10.5px;
      color: var(--muted, #8fb1cc);
    }
    .wt-theme-check {
      font-size: 13px;
      font-weight: 800;
      color: var(--primary, #38bdf8);
    }

    @container topbar (max-width: 960px) {
      .wt-theme-label { display: none; }
    }
    @media (max-width: 720px) {
      .wt-theme-label { display: none; }
    }

    /* ── Global Surface Bindings (Hub, VIP, Chat, Topbar) ── */
    html[data-wt-theme] body {
      background: var(--bg-grad, var(--bg)) !important;
      color: var(--fg) !important;
      transition: background 0.2s ease, color 0.2s ease;
    }
    html[data-wt-theme] .topbar {
      background: var(--topbar-bg) !important;
      border-bottom-color: var(--border) !important;
    }
    html[data-wt-theme] .search-input {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .path-card {
      background: var(--path-bg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .path-card:hover,
    html[data-wt-theme] .path-card.active {
      background: var(--path-hover) !important;
      border-color: var(--primary) !important;
    }
    html[data-wt-theme] .card {
      background: var(--card) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .card:hover {
      background: var(--card-hover) !important;
      border-color: var(--primary) !important;
    }
    html[data-wt-theme] .card-actions {
      border-top-color: var(--border) !important;
    }
    html[data-wt-theme] .tab-btn.active,
    html[data-wt-theme] .empty-state button {
      background: var(--primary) !important;
      border-color: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme] .nav-btn-ai,
    html[data-wt-theme] .card-ask {
      background: var(--ai-btn-bg) !important;
      border-color: var(--ai-btn-border) !important;
      color: var(--ai-btn-fg) !important;
    }
    html[data-wt-theme] .nav-btn-ai:hover,
    html[data-wt-theme] .card-ask:hover {
      background: var(--primary) !important;
      border-color: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme="light"] .pill-flagship,
    html[data-wt-mode="light"] .pill-flagship {
      color: #b45309 !important;
      background: rgba(245, 158, 11, 0.14) !important;
      border-color: rgba(217, 119, 6, 0.45) !important;
    }
    html[data-wt-mode="light"] .card {
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
    }
    html[data-wt-mode="light"] .path-card {
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }

    /* ── VIP Hub Strip & Modal Theme Adaptation ── */
    html[data-wt-mode="light"] .wt-strip-card {
      background: var(--card) !important;
      border-color: var(--border) !important;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
    }
    html[data-wt-mode="light"] .wt-strip-card.vip {
      background: linear-gradient(145deg, #fffbeb 0%, #ffffff 100%) !important;
      border-color: rgba(217, 119, 6, 0.42) !important;
    }
    html[data-wt-mode="light"] .wt-strip-title { color: var(--fg) !important; }
    html[data-wt-mode="light"] .wt-strip-desc { color: var(--muted) !important; }
    html[data-wt-mode="light"] .wt-strip-badge { color: #047857 !important; }
    html[data-wt-mode="light"] .wt-strip-card.vip .wt-strip-badge { color: #b45309 !important; }
    html[data-wt-mode="light"] .nav-btn-vip {
      background: rgba(245, 158, 11, 0.14) !important;
      border-color: rgba(217, 119, 6, 0.5) !important;
      color: #b45309 !important;
    }
    html[data-wt-mode="light"] .nav-btn-vip.is-pro {
      background: rgba(16, 185, 129, 0.14) !important;
      border-color: rgba(5, 150, 105, 0.5) !important;
      color: #047857 !important;
    }
    html[data-wt-theme] #wt-vip-modal {
      background: var(--bg-elev) !important;
      border-color: var(--border-hi) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .wt-vm-head,
    html[data-wt-theme] .wt-vm-tabs {
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .wt-vm-tabs {
      background: var(--input-bg) !important;
    }
    html[data-wt-theme] .wt-vm-head h2,
    html[data-wt-theme] .wt-vm-tab.active {
      color: var(--fg) !important;
    }
    html[data-wt-theme] .wt-vm-head p,
    html[data-wt-theme] .wt-vm-tab {
      color: var(--muted) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .wt-vm-tab.active {
      background: var(--ai-btn-bg) !important;
      border-color: var(--primary) !important;
    }
    html[data-wt-theme] .wt-vm-close {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] #wt-vip-modal input,
    html[data-wt-mode="light"] #wt-vip-modal select {
      background: var(--input-bg) !important;
      color: var(--fg) !important;
      border-color: var(--border) !important;
    }

    /* ── AI Chat Drawer Theme Adaptation ── */
    html[data-wt-theme] #wt-chat-drawer {
      background: var(--bg-elev) !important;
      color: var(--fg) !important;
      border-left-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-head {
      background: var(--card) !important;
      border-bottom-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-head-title strong { color: var(--fg) !important; }
    html[data-wt-theme] #wt-chat-drawer .wt-head-title span { color: var(--muted) !important; }
    html[data-wt-theme] #wt-chat-drawer .wt-icon-btn {
      border-color: var(--border) !important;
      color: var(--muted) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-icon-btn:hover {
      border-color: var(--primary) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-msg.bot {
      background: var(--chat-bot-bg) !important;
      border-color: var(--border) !important;
      color: var(--chat-bot-fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-msg.user {
      background: var(--chat-user-bg) !important;
      color: var(--chat-user-fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-msg a { color: var(--primary) !important; }
    html[data-wt-theme] #wt-chat-drawer .wt-msg code,
    html[data-wt-theme] #wt-chat-drawer .wt-msg .wt-math {
      background: var(--chat-code-bg) !important;
      color: var(--chat-code-fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-input-wrap,
    html[data-wt-theme] #wt-chat-drawer .wt-foot {
      background: var(--card) !important;
      border-top-color: var(--border) !important;
      color: var(--muted) !important;
    }
    html[data-wt-theme] #wt-chat-input {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-chat-send {
      background: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme] #wt-chat-fab {
      background: linear-gradient(180deg, var(--primary) 0%, var(--primary-deep) 100%) !important;
      color: var(--on-primary) !important;
      border-color: var(--primary) !important;
    }
    html[data-wt-mode="light"] #wt-chat-drawer .wt-starter-btn {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] #wt-chat-drawer .wt-starter-btn:hover {
      border-color: var(--primary) !important;
      background: var(--path-hover) !important;
    }

    /* ── Focus Audio, Language Switcher & Sim Topbar Adaptation ── */
    html[data-wt-theme] #wt-sim-topbar {
      background: var(--topbar-bg) !important;
      border-bottom-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-sim-topbar .wt-sim-brand { color: var(--fg) !important; }
    html[data-wt-theme] #wt-sim-topbar .wt-sim-back-btn,
    html[data-wt-theme] #wt-sim-topbar .wt-sim-nav-btn {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-sim-topbar .wt-sim-nav-btn-ai {
      background: var(--ai-btn-bg) !important;
      border-color: var(--ai-btn-border) !important;
      color: var(--ai-btn-fg) !important;
    }
    html[data-wt-mode="light"] .wt-audio-pill,
    html[data-wt-mode="light"] .wt-lang-toggle,
    html[data-wt-mode="light"] .wt-lang-more {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] .wt-lang-opt {
      color: var(--muted) !important;
    }
    html[data-wt-mode="light"] .wt-lang-opt.active {
      background: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-mode="light"] #hub-back-btn {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] #hub-back-btn:hover {
      border-color: var(--primary) !important;
      color: var(--primary) !important;
    }
  `;

  function injectStyle() {
    if (document.getElementById("wt-theme-style")) return;
    const st = document.createElement("style");
    st.id = "wt-theme-style";
    st.textContent = THEME_STYLE;
    (document.head || document.documentElement).appendChild(st);
  }

  function applyTheme(themeId, persist = true) {
    const t = findTheme(themeId);
    currentTheme = t;
    const root = document.documentElement;
    root.setAttribute("data-wt-theme", t.id);
    root.setAttribute("data-wt-mode", t.mode);
    root.style.colorScheme = t.mode;
    for (const [k, v] of Object.entries(t.vars)) {
      root.style.setProperty(k, v);
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.vars["--bg"]);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, t.id);
        if (t.mode === "dark") localStorage.setItem(LAST_DARK_KEY, t.id);
        else localStorage.setItem(LAST_LIGHT_KEY, t.id);
      } catch (_) {}
    }

    // Sync into SPA iframe if open on index.html
    const iframe = document.getElementById("lab-iframe");
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage({ type: "wt:theme", theme: t.id }, "*");
      } catch (_) {}
    }

    refreshWidgetUI();
    window.dispatchEvent(new CustomEvent("watertech:themechange", { detail: { theme: t.id, mode: t.mode } }));
  }

  function toggleLightDark() {
    if (currentTheme.mode === "dark") {
      const lastLight = localStorage.getItem(LAST_LIGHT_KEY) || "daylight-clean";
      applyTheme(findTheme(lastLight).mode === "light" ? lastLight : "daylight-clean", true);
    } else {
      const lastDark = localStorage.getItem(LAST_DARK_KEY) || "ocean-dark";
      applyTheme(findTheme(lastDark).mode === "dark" ? lastDark : "ocean-dark", true);
    }
  }

  function buildWidget() {
    const wrap = document.createElement("div");
    wrap.className = "wt-theme-wrap";
    wrap.id = "wt-theme-widget";

    const quick = document.createElement("button");
    quick.type = "button";
    quick.className = "wt-theme-quick";
    quick.id = "wt-theme-quick";
    quick.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLightDark();
    });

    const trig = document.createElement("button");
    trig.type = "button";
    trig.className = "wt-theme-trigger";
    trig.id = "wt-theme-trigger";
    trig.setAttribute("aria-haspopup", "true");
    trig.setAttribute("aria-expanded", "false");
    trig.innerHTML = `<span class="wt-theme-dot" id="wt-theme-dot"></span><span class="wt-theme-label" id="wt-theme-label"></span>`;

    const menu = document.createElement("div");
    menu.className = "wt-theme-menu";
    menu.id = "wt-theme-menu";
    menu.setAttribute("role", "menu");

    trig.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains("open");
      menu.classList.toggle("open", willOpen);
      trig.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        menu.classList.remove("open");
        trig.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        menu.classList.remove("open");
        trig.setAttribute("aria-expanded", "false");
      }
    });

    wrap.appendChild(quick);
    wrap.appendChild(trig);
    wrap.appendChild(menu);
    return wrap;
  }

  function refreshWidgetUI() {
    const lang = getLang();
    const s = ui();
    const quick = document.getElementById("wt-theme-quick");
    const trig = document.getElementById("wt-theme-trigger");
    const dot = document.getElementById("wt-theme-dot");
    const lbl = document.getElementById("wt-theme-label");
    const menu = document.getElementById("wt-theme-menu");

    if (quick) {
      quick.textContent = currentTheme.mode === "dark" ? "☀️" : "🌙";
      quick.title = s.quickTitle;
      quick.setAttribute("aria-label", s.quickTitle);
    }
    if (trig) {
      trig.title = s.btnTitle;
    }
    if (dot) {
      dot.style.background = currentTheme.swatchAccent;
    }
    if (lbl) {
      lbl.textContent = s.btnLabel;
    }
    if (menu) {
      const darkItems = THEMES.filter((t) => t.mode === "dark");
      const lightItems = THEMES.filter((t) => t.mode === "light");
      const renderItem = (t) => {
        const active = t.id === currentTheme.id;
        const name = t.label[lang] || t.label.en;
        const tag = t.tag[lang] || t.tag.en;
        return `
          <button type="button" class="wt-theme-item ${active ? "active" : ""}" data-theme-id="${t.id}" role="menuitem">
            <span class="wt-theme-item-left">
              <span class="wt-swatch" style="background:${t.swatchBg};--sw-accent:${t.swatchAccent};"></span>
              <span class="wt-theme-meta">
                <strong>${name}</strong>
                <span>${tag}</span>
              </span>
            </span>
            <span class="wt-theme-check">${active ? "✓" : ""}</span>
          </button>`;
      };
      menu.innerHTML =
        `<div class="wt-theme-group">${s.darkGroup}</div>` +
        darkItems.map(renderItem).join("") +
        `<div class="wt-theme-group" style="margin-top:4px;border-top:1px solid var(--border,#1a3550);padding-top:8px;">${s.lightGroup}</div>` +
        lightItems.map(renderItem).join("");

      menu.querySelectorAll(".wt-theme-item").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          applyTheme(btn.getAttribute("data-theme-id"), true);
          menu.classList.remove("open");
          if (trig) trig.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function mountWidget() {
    if (window.self !== window.top) return; // Inside SPA iframe: inherit theme, no duplicate button
    if (document.getElementById("wt-theme-widget")) {
      refreshWidgetUI();
      return;
    }

    // 1. Hub mount point (index.html)
    const hubSlot = document.getElementById("theme-switcher-mount");
    if (hubSlot) {
      hubSlot.appendChild(buildWidget());
      refreshWidgetUI();
      return;
    }

    // 2. Simulation topbar mount point (injected by i18n.js)
    const simSlot = document.getElementById("wt-sim-theme-slot");
    if (simSlot) {
      simSlot.appendChild(buildWidget());
      refreshWidgetUI();
      return;
    }

    // 3. Fallback if i18n topbar mounted before slot existed
    const simRight = document.querySelector("#wt-sim-topbar .wt-sim-nav-right");
    if (simRight) {
      const slot = document.createElement("div");
      slot.id = "wt-sim-theme-slot";
      slot.appendChild(buildWidget());
      simRight.insertBefore(slot, simRight.firstChild);
      refreshWidgetUI();
    }
  }

  // Apply immediately to avoid flash
  injectStyle();
  applyTheme(currentTheme.id, false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountWidget();
      // Retry shortly in case i18n mounts sim topbar on DOMContentLoaded
      setTimeout(mountWidget, 250);
    });
  } else {
    mountWidget();
    setTimeout(mountWidget, 250);
  }

  window.addEventListener("watertech:langchange", refreshWidgetUI);
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      applyTheme(e.newValue, false);
    }
  });
  window.addEventListener("message", (e) => {
    if (e && e.data && e.data.type === "wt:theme" && e.data.theme) {
      applyTheme(e.data.theme, false);
    }
  });

  window.WaterTechTheme = {
    getTheme: () => currentTheme.id,
    getMode: () => currentTheme.mode,
    setTheme: (id) => applyTheme(id, true),
    toggle: toggleLightDark,
    list: () => THEMES.map((t) => ({ id: t.id, mode: t.mode })),
  };
})();
