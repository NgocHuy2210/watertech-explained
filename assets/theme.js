/**
 * WaterTech Explained — Multi-Theme Engine v2 (Hub + VIP + Chat + All 20 Simulation Labs & Canvas)
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Provides 1-click Light/Dark toggle + 6 curated presets (Engineering, Masculine, Feminine, Calm Study).
 * - Adapts BOTH DOM panels and 2D <canvas> colors across Dark & Light themes in real time.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") {
    return;
  }

  const STORAGE_KEY = "wt_theme";
  const LAST_DARK_KEY = "wt_last_dark_theme";
  const LAST_LIGHT_KEY = "wt_last_light_theme";
  const DEFAULT_THEME = document.documentElement.getAttribute("data-wt-default") || "daylight-clean";
  try {
    if (window.self !== window.top || location.search.includes("embed=1")) {
      document.documentElement.setAttribute("data-wt-embed", "1");
    }
  } catch (_) {}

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
        "--card2": "#081322",
        "--card-hover": "#0e2038",
        "--panel": "rgba(9, 24, 42, 0.94)",
        "--panel2": "#102a46",
        "--fg": "#eaf4fc",
        "--text": "#f1f5f9",
        "--muted": "#8fb1cc",
        "--dim": "#6484a1",
        "--border": "#1a3550",
        "--border-hi": "#2b547c",
        "--primary": "#38bdf8",
        "--cyan": "#38bdf8",
        "--primary-deep": "#0284c7",
        "--emerald": "#10b981",
        "--green": "#10b981",
        "--amber": "#f59e0b",
        "--topbar-bg": "rgba(5, 13, 23, 0.92)",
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
      canvas: { bg: "#050d17", panel: "#0a1829", panel2: "#0f2942", grid: "#1a3550", fg: "#eaf4fc", muted: "#8fb1cc", accent: "#38bdf8" },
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
        "--card2": "#10141c",
        "--card-hover": "#1c2230",
        "--panel": "rgba(21, 26, 36, 0.94)",
        "--panel2": "#1d2433",
        "--fg": "#f1f5f9",
        "--text": "#f1f5f9",
        "--muted": "#9aa6b8",
        "--dim": "#6e7a8c",
        "--border": "#273040",
        "--border-hi": "#3f4c63",
        "--primary": "#f59e0b",
        "--cyan": "#f59e0b",
        "--primary-deep": "#d97706",
        "--emerald": "#10b981",
        "--green": "#10b981",
        "--amber": "#fbbf24",
        "--topbar-bg": "rgba(11, 14, 20, 0.94)",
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
      canvas: { bg: "#0b0e14", panel: "#151a24", panel2: "#1f2635", grid: "#2a3345", fg: "#f1f5f9", muted: "#9aa6b8", accent: "#f59e0b" },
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
        "--card2": "#180d20",
        "--card-hover": "#2b1838",
        "--panel": "rgba(32, 18, 41, 0.94)",
        "--panel2": "#2d193a",
        "--fg": "#fdf2f8",
        "--text": "#fdf2f8",
        "--muted": "#cbb2d6",
        "--dim": "#967aa6",
        "--border": "#3b224a",
        "--border-hi": "#5c3473",
        "--primary": "#f472b6",
        "--cyan": "#f472b6",
        "--primary-deep": "#db2777",
        "--emerald": "#34d399",
        "--green": "#34d399",
        "--amber": "#fbbf24",
        "--topbar-bg": "rgba(19, 10, 24, 0.94)",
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
      canvas: { bg: "#130a18", panel: "#201229", panel2: "#2f1a3c", grid: "#462859", fg: "#fdf2f8", muted: "#cbb2d6", accent: "#f472b6" },
    },
    {
      id: "daylight-clean",
      mode: "light",
      swatchBg: "#f3f7fb",
      swatchAccent: "#0284c7",
      label: { vi: "Daylight Lab", en: "Daylight Lab", es: "Daylight Lab", ja: "デイライト", zh: "晴空实验" },
      tag: { vi: "Sáng · Kỹ thuật", en: "Light · Clean", es: "Claro · Técnico", ja: "ライト・標準", zh: "浅色 · 专业" },
      vars: {
        "--bg": "#f6f8fb",
        "--bg-grad": "#f6f8fb",
        "--bg-elev": "#ffffff",
        "--card": "#ffffff",
        "--card2": "#f8fafc",
        "--card-hover": "#f1f5f9",
        "--panel": "rgba(255, 255, 255, 0.96)",
        "--panel2": "#eef4fa",
        "--fg": "#0f172a",
        "--text": "#0f172a",
        "--muted": "#475569",
        "--dim": "#64748b",
        "--border": "#e2e8f0",
        "--border-hi": "#94a3b8",
        "--primary": "#0284c7",
        "--cyan": "#0284c7",
        "--primary-deep": "#0369a1",
        "--emerald": "#059669",
        "--green": "#059669",
        "--amber": "#b45309",
        "--topbar-bg": "rgba(255, 255, 255, 0.92)",
        "--input-bg": "#ffffff",
        "--path-bg": "#ffffff",
        "--path-hover": "#f8fafc",
        "--on-primary": "#ffffff",
        "--ai-btn-bg": "rgba(2, 132, 199, 0.08)",
        "--ai-btn-border": "rgba(2, 132, 199, 0.34)",
        "--ai-btn-fg": "#0369a1",
        "--chat-bot-bg": "#f1f5f9",
        "--chat-bot-fg": "#0f172a",
        "--chat-user-bg": "#0284c7",
        "--chat-user-fg": "#ffffff",
        "--chat-code-bg": "rgba(2, 132, 199, 0.09)",
        "--chat-code-fg": "#075985",
      },
      canvas: { bg: "#f6f8fb", panel: "#ffffff", panel2: "#eef4fa", grid: "#dbe4ee", fg: "#0f172a", muted: "#475569", accent: "#0284c7" },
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
        "--card2": "#fff9fc",
        "--card-hover": "#fdf0f6",
        "--panel": "rgba(255, 255, 255, 0.95)",
        "--panel2": "#fce7f2",
        "--fg": "#2b1423",
        "--text": "#2b1423",
        "--muted": "#6e4660",
        "--dim": "#916882",
        "--border": "#efd2e1",
        "--border-hi": "#e59bc0",
        "--primary": "#db2777",
        "--cyan": "#db2777",
        "--primary-deep": "#be185d",
        "--emerald": "#0d9488",
        "--green": "#0d9488",
        "--amber": "#b45309",
        "--topbar-bg": "rgba(255, 251, 253, 0.94)",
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
      canvas: { bg: "#fdf6f9", panel: "#ffffff", panel2: "#fcebf4", grid: "#ead0de", fg: "#2b1423", muted: "#6e4660", accent: "#db2777" },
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
        "--card2": "#f7fcfa",
        "--card-hover": "#edf7f2",
        "--panel": "rgba(255, 255, 255, 0.95)",
        "--panel2": "#e2f3eb",
        "--fg": "#0f2922",
        "--text": "#0f2922",
        "--muted": "#3f6258",
        "--dim": "#63857b",
        "--border": "#c9e2d8",
        "--border-hi": "#6cc4a8",
        "--primary": "#059669",
        "--cyan": "#059669",
        "--primary-deep": "#047857",
        "--emerald": "#059669",
        "--green": "#059669",
        "--amber": "#b45309",
        "--topbar-bg": "rgba(249, 253, 251, 0.94)",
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
      canvas: { bg: "#f1f7f4", panel: "#ffffff", panel2: "#e6f4ed", grid: "#c6dfd4", fg: "#0f2922", muted: "#3f6258", accent: "#059669" },
    },
  ];

  const UI_STR = {
    vi: {
      btnTitle: "Đổi giao diện (Sáng / Tối / Phong cách)",
      quickTitle: "Chuyển nhanh Sáng / Tối",
      darkGroup: "🌙 Giao diện Tối",
      lightGroup: "☀️ Giao diện Sáng",
      btnLabel: "Giao diện",
    },
    en: {
      btnTitle: "Switch theme (Light / Dark / Style)",
      quickTitle: "Quick Light / Dark toggle",
      darkGroup: "🌙 Dark Themes",
      lightGroup: "☀️ Light Themes",
      btnLabel: "Theme",
    },
    es: {
      btnTitle: "Cambiar tema (Claro / Oscuro)",
      quickTitle: "Alternar Claro / Oscuro",
      darkGroup: "🌙 Temas Oscuros",
      lightGroup: "☀️ Temas Claros",
      btnLabel: "Tema",
    },
    ja: {
      btnTitle: "テーマ切替 (ライト / ダーク)",
      quickTitle: "ライト / ダーク切替",
      darkGroup: "🌙 ダークテーマ",
      lightGroup: "☀️ ライトテーマ",
      btnLabel: "テーマ",
    },
    zh: {
      btnTitle: "切换主题（浅色 / 深色 / 风格）",
      quickTitle: "快速切换深浅模式",
      darkGroup: "🌙 深色主题",
      lightGroup: "☀️ 浅色主题",
      btnLabel: "主题",
    },
    ar: {
      btnTitle: "تغيير المظهر (فاتح / داكن)",
      quickTitle: "تبديل سريع بين الفاتح والداكن",
      darkGroup: "🌙 مظاهر داكنة",
      lightGroup: "☀️ مظاهر فاتحة",
      btnLabel: "المظهر",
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

  const isSim = location.pathname.includes("/simulations/");
  const isLightAuthored = location.pathname.includes("exam_math_intuition_lab");
  let currentTheme = findTheme(localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME);

  /* ── Canvas 2D Smart Color Remapper ── */
  const colorCache = new Map();

  function parseCssColor(raw) {
    if (typeof raw !== "string") return null;
    const s = raw.trim().toLowerCase();
    if (!s || s === "none" || s === "transparent") return null;
    if (s === "white") return [255, 255, 255, 1];
    if (s === "black") return [0, 0, 0, 1];
    if (s[0] === "#") {
      const hex = s.slice(1);
      if (hex.length === 3 || hex.length === 4) {
        const r = parseInt(hex[0] + hex[0], 16);
        const g = parseInt(hex[1] + hex[1], 16);
        const b = parseInt(hex[2] + hex[2], 16);
        const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return [r, g, b, a];
      }
      if (hex.length === 6 || hex.length === 8) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return [r, g, b, a];
      }
    }
    const m = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/);
    if (m) {
      return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1];
    }
    return null;
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [h, s, l];
  }

  function hslToRgb(h, s, l) {
    if (s === 0) {
      const v = Math.round(l * 255);
      return [v, v, v];
    }
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
      Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      Math.round(hue2rgb(p, q, h) * 255),
      Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
    ];
  }

  function formatColor(r, g, b, a) {
    if (a >= 0.999) return `rgb(${r},${g},${b})`;
    return `rgba(${r},${g},${b},${Number(a.toFixed(3))})`;
  }

  function blendRgb(hexA, hexB, t) {
    const a = parseCssColor(hexA) || [0, 0, 0, 1];
    const b = parseCssColor(hexB) || [255, 255, 255, 1];
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];
  }

  function remapCanvasColor(raw, ctx) {
    if (typeof raw !== "string") return raw;
    if (window.__WT_THEME_NATIVE__ || (ctx && ctx.canvas && ctx.canvas.dataset && ctx.canvas.dataset.wtThemeNative === "1")) {
      return raw;
    }
    if (!isLightAuthored && currentTheme.id === "ocean-dark") return raw;
    if (isLightAuthored && currentTheme.id === "daylight-clean") return raw;

    const ck = `${currentTheme.id}|${raw}`;
    if (colorCache.has(ck)) return colorCache.get(ck);

    const parsed = parseCssColor(raw);
    if (!parsed) return raw;
    const [r, g, b, a] = parsed;
    const [h, s, l] = rgbToHsl(r, g, b);
    const pal = currentTheme.canvas;
    let out = raw;

    if (!isLightAuthored) {
      // Source canvas is dark-authored (Ocean Navy #050d17 base)
      if (currentTheme.mode === "dark") {
        // Shift dark navy/slate surfaces to active dark preset (Carbon Steel / Midnight Rose)
        if (l <= 0.16 && s < 0.72) {
          const t = Math.min(1, l / 0.14);
          const [nr, ng, nb] = blendRgb(pal.bg, pal.panel2, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l > 0.16 && l <= 0.30 && s < 0.65) {
          const t = (l - 0.16) / 0.14;
          const [nr, ng, nb] = blendRgb(pal.panel2, pal.grid, t);
          out = formatColor(nr, ng, nb, a);
        }
      } else {
        // Light Theme on dark-authored canvas
        if (l <= 0.12 && s < 0.75) {
          // Deep background / dark panels -> crisp light canvas / elevated card
          const t = Math.min(1, Math.max(0, (l - 0.03) / 0.09));
          const [nr, ng, nb] = blendRgb(pal.bg, pal.panel, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l > 0.12 && l <= 0.25 && s < 0.70) {
          // Subtle tank panels / borders
          const t = (l - 0.12) / 0.13;
          const [nr, ng, nb] = blendRgb(pal.panel2, pal.grid, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l >= 0.68 && (s < 0.45 || (h > 0.50 && h < 0.65 && l >= 0.80))) {
          // Light text / ice-blue labels -> crisp dark theme ink
          const t = Math.min(1, Math.max(0, (0.98 - l) / 0.30));
          const [nr, ng, nb] = blendRgb(pal.fg, pal.muted, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l > 0.54 && s >= 0.45 && a >= 0.65) {
          // Opaque neon colors (cyan/emerald/amber/red) -> richer contrast on bright paper
          const targetL = Math.min(l, 0.42);
          const [nr, ng, nb] = hslToRgb(h, Math.min(1, s * 1.05), targetL);
          out = formatColor(nr, ng, nb, a);
        }
      }
    } else {
      // Source canvas is light-authored (exam_math_intuition_lab.html fallback)
      if (currentTheme.mode === "dark") {
        if (l >= 0.88 && (s < 0.45 || l >= 0.93)) {
          const t = Math.min(1, Math.max(0, (1.0 - l) / 0.12));
          const [nr, ng, nb] = blendRgb(pal.bg, pal.panel, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l >= 0.74 && l < 0.88 && s < 0.40) {
          const t = (0.88 - l) / 0.14;
          const [nr, ng, nb] = blendRgb(pal.panel2, pal.grid, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l <= 0.35 && s < 0.50) {
          const t = Math.min(1, Math.max(0, l / 0.35));
          const [nr, ng, nb] = blendRgb(pal.fg, pal.muted, t);
          out = formatColor(nr, ng, nb, a);
        } else if (l < 0.50 && s >= 0.45 && a >= 0.65) {
          const [nr, ng, nb] = hslToRgb(h, s, Math.max(l, 0.58));
          out = formatColor(nr, ng, nb, a);
        }
      } else if (currentTheme.id !== "daylight-clean") {
        // Tint light backgrounds softly to Blossom / Nordic Sage
        if (l >= 0.90 && s < 0.35) {
          const t = Math.min(1, Math.max(0, (1.0 - l) / 0.10));
          const [nr, ng, nb] = blendRgb(pal.bg, pal.panel, t);
          out = formatColor(nr, ng, nb, a);
        }
      }
    }

    if (colorCache.size > 1200) colorCache.clear();
    colorCache.set(ck, out);
    return out;
  }

  function installCanvasThemeHook() {
    if (!isSim || window.__WT_CANVAS_THEME_HOOKED__) return;
    window.__WT_CANVAS_THEME_HOOKED__ = true;

    const proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
    if (proto) {
      for (const prop of ["fillStyle", "strokeStyle", "shadowColor"]) {
        const desc = Object.getOwnPropertyDescriptor(proto, prop);
        if (desc && desc.set && desc.get) {
          Object.defineProperty(proto, prop, {
            configurable: true,
            enumerable: desc.enumerable,
            get: function () {
              return desc.get.call(this);
            },
            set: function (val) {
              return desc.set.call(this, typeof val === "string" ? remapCanvasColor(val, this) : val);
            },
          });
        }
      }
    }

    const gradProto = window.CanvasGradient && window.CanvasGradient.prototype;
    if (gradProto && gradProto.addColorStop) {
      const origStop = gradProto.addColorStop;
      gradProto.addColorStop = function (offset, color) {
        return origStop.call(this, offset, typeof color === "string" ? remapCanvasColor(color) : color);
      };
    }
  }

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
    .wt-theme-quick { padding: 0 8px; font-size: 14px; }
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
      position: fixed;
      top: 56px;
      left: 8px;
      width: 248px;
      max-width: calc(100vw - 16px);
      max-height: calc(100vh - 24px);
      overflow-y: auto;
      background: var(--bg-elev, #081526);
      border: 1px solid var(--border-hi, #2b547c);
      border-radius: 13px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.35);
      padding: 10px;
      z-index: 10150;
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
    .wt-theme-item-left { display: flex; align-items: center; gap: 9px; min-width: 0; }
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
    .wt-theme-meta { display: flex; flex-direction: column; line-height: 1.25; min-width: 0; }
    .wt-theme-meta strong { font-size: 12.5px; font-weight: 700; color: var(--fg, #eaf4fc); }
    .wt-theme-meta span { font-size: 10.5px; color: var(--muted, #8fb1cc); }
    .wt-theme-check { font-size: 13px; font-weight: 800; color: var(--primary, #38bdf8); }

    @container topbar (max-width: 960px) { .wt-theme-label { display: none; } }
    @media (max-width: 720px) { .wt-theme-label { display: none; } }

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
    html[data-wt-theme] .card-actions { border-top-color: var(--border) !important; }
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
    html[data-wt-mode="light"] .pill-flagship {
      color: #b45309 !important;
      background: rgba(245, 158, 11, 0.14) !important;
      border-color: rgba(217, 119, 6, 0.45) !important;
    }
    html[data-wt-mode="light"] .card { box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05); }
    html[data-wt-mode="light"] .path-card { box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04); }

    /* ── Simulation Labs Full-Surface Adaptation + Calm Minimalist Embed Mode ── */
    html[data-wt-theme] #stageBox,
    html[data-wt-theme] .stage-wrap,
    html[data-wt-theme] .canvas-area,
    html[data-wt-theme] #viewport,
    html[data-wt-theme] #lab-iframe {
      background: var(--bg) !important;
    }
    html[data-wt-theme] .hud-top,
    html[data-wt-theme] .sim-head,
    html[data-wt-theme] .bottom-dock {
      background: var(--topbar-bg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .sim-controls,
    html[data-wt-theme] .cap-panel {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    /* Inside SPA ?embed=1: drop duplicate inner brand pill & quiet down ALL-CAPS capsule headers */
    html[data-wt-embed="1"] body:not(.capture-mode) .sim-brand,
    html[data-wt-embed="1"] body:not(.capture-mode) .cap-brand,
    html[data-wt-embed="1"] body:not(.capture-mode) .brand-pill,
    html[data-wt-embed="1"] body:not(.capture-mode) .brand-mini,
    html[data-wt-embed="1"] body:not(.capture-mode) .header .brand-row,
    html[data-wt-embed="1"] body:not(.capture-mode) header.topbar > a[href*="index.html"] {
      display: none !important;
    }
    html[data-wt-embed="1"] body:not(.capture-mode) .sim-head,
    html[data-wt-embed="1"] body:not(.capture-mode) .hud-top {
      padding: 5px 14px !important;
      min-height: 0 !important;
      gap: 6px !important;
      box-shadow: none !important;
    }
    html[data-wt-embed="1"] body:not(.capture-mode) .sim-pill,
    html[data-wt-embed="1"] body:not(.capture-mode) .chap-pill,
    html[data-wt-embed="1"] body:not(.capture-mode) .chapter-pill,
    html[data-wt-embed="1"] body:not(.capture-mode) .cap-pill {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 2px 0 !important;
      border-radius: 0 !important;
      font-size: 12.5px !important;
      font-weight: 700 !important;
      letter-spacing: -0.01em !important;
      color: var(--fg) !important;
    }
    @media (max-width: 640px) {
      html[data-wt-embed="1"] body:not(.capture-mode) .sim-pill,
      html[data-wt-embed="1"] body:not(.capture-mode) .chap-pill,
      html[data-wt-embed="1"] body:not(.capture-mode) .chapter-pill,
      html[data-wt-embed="1"] body:not(.capture-mode) .cap-pill {
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        max-width: 100% !important;
      }
      /* Unlock BOTH <html> and <body> ONLY on 2D simulation pages (never index.html/lab-open, Full-Screen, ?capture=1, or 3D WebGL #viewport). */
      html[data-wt-theme]:not(.wt-ci-fs-lock):has(#app, .stage-wrap, #simCanvas, #bpCanvas, #controls):has(body:not(.capture-mode):not(.capture):not(.lab-open)):not(:has(#viewport)) {
        height: auto !important;
        max-height: none !important;
        min-height: 100% !important;
        overflow-y: auto !important;
        overflow-x: clip !important;
        overscroll-behavior-y: contain !important;
        -webkit-overflow-scrolling: touch !important;
      }
      html[data-wt-theme]:not(.wt-ci-fs-lock):has(#app, .stage-wrap, #simCanvas, #bpCanvas, #controls):not(:has(#viewport)) body:not(.capture-mode):not(.capture):not(.lab-open) {
        height: auto !important;
        max-height: none !important;
        min-height: 100% !important;
        overflow-y: visible !important;
        overflow-x: clip !important;
      }
      html[data-wt-theme]:not(.wt-ci-fs-lock) body:not(.capture-mode):not(.capture):not(.lab-open) #app {
        height: auto !important;
        max-height: none !important;
        min-height: 0 !important;
        overflow: visible !important;
      }
      html[data-wt-theme]:not(.wt-ci-fs-lock) body:not(.capture-mode):not(.capture):not(.lab-open) #app > .stage-wrap,
      html[data-wt-theme]:not(.wt-ci-fs-lock) body:not(.capture-mode):not(.capture):not(.lab-open) > .stage-wrap {
        flex: 0 0 auto !important;
        height: 460px !important;
        min-height: 420px !important;
      }
      /* Keep every bottom button, slider & caption card cleanly reachable above floating #wt-mobile-dock */
      html[data-wt-theme]:not(.wt-ci-fs-lock):has(#app, .stage-wrap, #simCanvas, #bpCanvas, #controls):not(:has(#viewport)) body:not(.capture-mode):not(.capture):not(.lab-open):not(.wt-native-app) {
        padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px)) !important;
      }
      html[data-wt-theme]:not(.wt-ci-fs-lock) body:not(.capture-mode):not(.capture):not(.lab-open):not(.wt-native-app) .sim-controls,
      html[data-wt-theme]:not(.wt-ci-fs-lock) body:not(.capture-mode):not(.capture):not(.lab-open):not(.wt-native-app) .bottom-dock {
        padding-bottom: 20px !important;
      }
    }
    /* Calm single-icon theme toggle across subpages (hide redundant "Theme / Giao diện" text pill) */
    .topbar .wt-theme-trigger {
      display: none !important;
    }
    html[data-wt-theme] .controls,
    html[data-wt-theme] .panel,
    html[data-wt-theme] .card2,
    html[data-wt-theme] .stage-hud,
    html[data-wt-theme] .alerts-bar,
    html[data-wt-theme] .caption-card,
    html[data-wt-theme] .caption-bar,
    html[data-wt-theme] .cinema-bar,
    html[data-wt-theme] .cap-box,
    html[data-wt-theme] .brand-pill,
    html[data-wt-theme] .chap-pill,
    html[data-wt-theme] .chapter-pill,
    html[data-wt-theme] .slider-box,
    html[data-wt-theme] .kpi,
    html[data-wt-theme] .sub-link,
    html[data-wt-theme] .inspector,
    html[data-wt-theme] .legend,
    html[data-wt-theme] .hud-card,
    html[data-wt-theme] .ai-box,
    html[data-wt-theme] #controls,
    html[data-wt-theme] .sidebar {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .caption-card,
    html[data-wt-theme] .caption-bar,
    html[data-wt-theme] .cinema-bar {
      border-left-color: var(--primary) !important;
    }
    html[data-wt-theme] .caption-main,
    html[data-wt-theme] .cap-main,
    html[data-wt-theme] .ctrl-title,
    html[data-wt-theme] h1,
    html[data-wt-theme] h2,
    html[data-wt-theme] h3 {
      color: var(--fg) !important;
    }
    html[data-wt-theme] .chap-pill,
    html[data-wt-theme] .chapter-pill,
    html[data-wt-theme] .brand-pill,
    html[data-wt-theme] .brand-mini,
    html[data-wt-theme] .ai-status,
    html[data-wt-theme] .ctrl-g label span,
    html[data-wt-theme] .kpi-val:not(.warn):not(.ok):not(.crit) {
      color: var(--primary) !important;
    }
    html[data-wt-theme] .kpi-lbl,
    html[data-wt-theme] .sec-lbl,
    html[data-wt-theme] .ai-quota,
    html[data-wt-theme] .controls label,
    html[data-wt-theme] .ctrl-g label,
    html[data-wt-theme] .legend-item {
      color: var(--muted) !important;
    }
    html[data-wt-theme] .btn,
    html[data-wt-theme] .tab-btn,
    html[data-wt-theme] .preset-btn,
    html[data-wt-theme] .stage-chip,
    html[data-wt-theme] .act-btn:not(.print-btn) {
      background: var(--card2, var(--bg-elev)) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .btn:hover,
    html[data-wt-theme] .tab-btn:hover,
    html[data-wt-theme] .preset-btn:hover,
    html[data-wt-theme] .stage-chip:hover {
      border-color: var(--primary) !important;
    }
    html[data-wt-theme] .btn.active,
    html[data-wt-theme] .tab-btn.active,
    html[data-wt-theme] .preset-btn.active {
      background: var(--primary) !important;
      border-color: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme] .stage-chip.on {
      background: rgba(16, 185, 129, 0.14) !important;
      border-color: var(--emerald) !important;
      color: var(--emerald) !important;
    }
    html[data-wt-theme] .json-drawer {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--primary) !important;
    }
    html[data-wt-theme] .btn.danger.active {
      background: #dc2626 !important;
      border-color: #ef4444 !important;
      color: #ffffff !important;
    }
    html[data-wt-theme] .btn.warn.active {
      background: #d97706 !important;
      border-color: #f59e0b !important;
      color: #ffffff !important;
    }
    html[data-wt-theme] .controls input[type="range"],
    html[data-wt-theme] .ctrl-g input[type="range"],
    html[data-wt-theme] .slider-box input[type="range"] {
      accent-color: var(--primary) !important;
    }
    html[data-wt-theme] select,
    html[data-wt-theme] input[type="text"],
    html[data-wt-theme] input[type="number"],
    html[data-wt-theme] textarea {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] .caption-sub,
    html[data-wt-mode="light"] .cap-sub { color: #b45309 !important; }
    html[data-wt-mode="light"] .kpi-val.ok { color: #047857 !important; }
    html[data-wt-mode="light"] .kpi-val.warn { color: #b45309 !important; }
    html[data-wt-mode="light"] .kpi-val.crit { color: #b91c1c !important; }
    html[data-wt-mode="light"] .flag-ok { color: #065f46 !important; }
    html[data-wt-mode="light"] .flag-warn { color: #92400e !important; }
    html[data-wt-mode="light"] .flag-crit { color: #991b1b !important; }

    /* High-contrast Inspector, Note Boxes, Chips & Status Badges across all 20 Labs */
    html[data-wt-theme] .note-box,
    html[data-wt-theme] .ins-desc,
    html[data-wt-theme] .spec-box {
      color: var(--fg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .note-box {
      background: var(--card2, var(--bg)) !important;
    }
    html[data-wt-theme] .note-box strong {
      color: var(--primary) !important;
    }
    html[data-wt-theme] .note-box.amber strong,
    html[data-wt-theme] .ins-cad {
      color: var(--amber) !important;
    }
    html[data-wt-theme] .chip {
      background: var(--card2, var(--bg)) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .chip:hover,
    html[data-wt-theme] .chip.active {
      background: var(--primary) !important;
      border-color: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-mode="light"] .btn.surge-on,
    html[data-wt-mode="light"] .btn.amber-on,
    html[data-wt-mode="light"] .vip-badge,
    html[data-wt-mode="light"] .ug-toggle.on {
      background: rgba(217, 119, 6, 0.14) !important;
      border-color: #d97706 !important;
      color: #92400e !important;
    }
    html[data-wt-mode="light"] .wb-badge-chip.fail,
    html[data-wt-mode="light"] .btn.off {
      background: rgba(220, 38, 38, 0.10) !important;
      border-color: rgba(220, 38, 38, 0.45) !important;
      color: #b91c1c !important;
    }
    html[data-wt-mode="light"] .wb-badge-chip.pass {
      background: rgba(5, 150, 105, 0.10) !important;
      border-color: rgba(5, 150, 105, 0.42) !important;
      color: #047857 !important;
    }
    html[data-wt-mode="light"] .challenge-bar {
      background: rgba(225, 29, 72, 0.08) !important;
      border-color: rgba(225, 29, 72, 0.35) !important;
      color: #881337 !important;
    }
    html[data-wt-mode="light"] .challenge-bar strong {
      color: #be123c !important;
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
    html[data-wt-mode="light"] .wt-strip-btn.wt-strip-btn-sec,
    html[data-wt-mode="light"] .wt-strip-card.vip .wt-strip-btn.wt-strip-btn-sec {
      background: var(--ai-btn-bg, rgba(2, 132, 199, 0.1)) !important;
      border-color: var(--ai-btn-border, rgba(2, 132, 199, 0.4)) !important;
      color: var(--ai-btn-fg, #0369a1) !important;
    }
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
    html[data-wt-theme] .wt-vm-tabs { border-color: var(--border) !important; }
    html[data-wt-theme] .wt-vm-tabs { background: var(--input-bg) !important; }
    html[data-wt-theme] .wt-vm-head h2,
    html[data-wt-theme] .wt-vm-tab.active { color: var(--fg) !important; }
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
    html[data-wt-theme] #wt-vip-modal input,
    html[data-wt-theme] #wt-vip-modal select {
      background: var(--input-bg) !important;
      color: var(--fg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-vm-field label {
      color: var(--primary) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-vm-panel p {
      color: var(--muted) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-cmp-table th,
    html[data-wt-theme] #wt-vip-modal .wt-cmp-table td {
      border-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-cmp-table th {
      background: var(--card2, var(--input-bg)) !important;
      color: var(--primary) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-cmp-table td {
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] #wt-vip-modal .wt-cmp-table td:last-child {
      color: #b45309 !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-vm-sec {
      background: var(--card2, var(--input-bg)) !important;
      border-color: var(--border-hi) !important;
      color: var(--primary) !important;
    }
    html[data-wt-theme] #wt-vip-modal .wt-vm-sec:hover {
      background: var(--ai-btn-bg) !important;
      border-color: var(--primary) !important;
    }
    html[data-wt-mode="light"] #wt-vip-modal .wt-vm-msg.ok {
      color: #065f46 !important;
    }
    html[data-wt-mode="light"] #wt-vip-modal .wt-vm-msg.err {
      color: #991b1b !important;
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
    html[data-wt-theme] #wt-chat-drawer .wt-msg .wt-h { color: var(--primary) !important; }
    html[data-wt-theme] #wt-chat-drawer .wt-msg code,
    html[data-wt-theme] #wt-chat-drawer .wt-msg .wt-math,
    html[data-wt-theme] #wt-chat-drawer .wt-msg .wt-math-block,
    html[data-wt-theme] #wt-chat-drawer .wt-msg pre.wt-code-block {
      background: var(--chat-code-bg) !important;
      color: var(--chat-code-fg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-msg hr.wt-hr {
      border-top-color: var(--border) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-starters {
      background: transparent !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-chip {
      background: var(--ai-btn-bg) !important;
      border-color: var(--ai-btn-border) !important;
      color: var(--ai-btn-fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-chip:hover {
      background: var(--primary) !important;
      border-color: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-form,
    html[data-wt-theme] #wt-chat-drawer .wt-input-wrap,
    html[data-wt-theme] #wt-chat-drawer .wt-foot {
      background: var(--card) !important;
      border-top-color: var(--border) !important;
      color: var(--muted) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-input,
    html[data-wt-theme] #wt-chat-input {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-input::placeholder {
      color: var(--dim) !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-send,
    html[data-wt-theme] #wt-chat-send {
      background: var(--primary) !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-mode="light"] #wt-chat-drawer .wt-vip-link {
      background: rgba(245, 158, 11, 0.14) !important;
      border-color: rgba(217, 119, 6, 0.45) !important;
      color: #b45309 !important;
    }
    html[data-wt-mode="light"] #wt-chat-drawer .wt-vip-card {
      background: rgba(245, 158, 11, 0.09) !important;
      border-color: rgba(217, 119, 6, 0.42) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] #wt-chat-drawer .wt-vip-card strong {
      color: #b45309 !important;
    }
    html[data-wt-theme] #wt-chat-drawer .wt-vip-card-btn.sec {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #wt-chat-fab {
      background: linear-gradient(180deg, var(--primary) 0%, var(--primary-deep) 100%) !important;
      color: var(--on-primary) !important;
      border-color: var(--primary) !important;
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
    html[data-wt-theme] .wt-audio-pill {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .wt-audio-btn {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--muted) !important;
    }
    html[data-wt-theme] .wt-audio-btn:hover {
      border-color: var(--primary) !important;
      color: var(--fg) !important;
    }
    html[data-wt-mode="light"] .wt-audio-btn.playing {
      background: rgba(16, 185, 129, 0.14) !important;
      border-color: rgba(5, 150, 105, 0.45) !important;
      color: #047857 !important;
    }
    html[data-wt-theme] .wt-audio-skip { color: var(--muted) !important; }
    html[data-wt-theme] .wt-audio-skip:hover { color: var(--primary) !important; }
    html[data-wt-theme] .wt-audio-vol { accent-color: var(--primary) !important; }

    html[data-wt-theme] .wt-lang-bar {
      background: var(--input-bg) !important;
      border-color: var(--border) !important;
    }
    html[data-wt-theme] .wt-lang-pill {
      background: var(--card2, var(--bg-elev)) !important;
    }
    html[data-wt-theme] .wt-lang-opt {
      background: transparent !important;
      color: var(--muted) !important;
    }
    html[data-wt-theme] .wt-lang-opt.active {
      background: transparent !important;
      color: var(--on-primary) !important;
    }
    html[data-wt-theme] .wt-lang-slider {
      background: linear-gradient(135deg, var(--primary) 0%, var(--emerald) 100%) !important;
    }
    html[data-wt-theme] .wt-lang-more {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] .wt-lang-more:hover,
    html[data-wt-theme] .wt-lang-more.active {
      border-color: var(--primary) !important;
      color: var(--primary) !important;
    }
    html[data-wt-theme] #hub-back-btn {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    html[data-wt-theme] #hub-back-btn:hover {
      border-color: var(--primary) !important;
      color: var(--primary) !important;
    }
    html[data-wt-theme] .nav-btn:not(.nav-btn-ai):not(.nav-btn-vip) {
      background: var(--card) !important;
      border-color: var(--border) !important;
      color: var(--fg) !important;
    }
    /* Prevent iOS Safari / WKWebView forced auto-zoom on touch text inputs (< 16px triggers page zoom) */
    @media (pointer: coarse) and (hover: none) {
      input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="file"]),
      textarea {
        font-size: max(16px, 1em);
      }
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
    colorCache.clear();
    const root = document.documentElement;
    root.setAttribute("data-wt-theme", t.id);
    root.setAttribute("data-wt-mode", t.mode);
    root.setAttribute("data-theme", t.mode);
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
    window.dispatchEvent(new CustomEvent("watertech:themechange", { detail: { theme: t.id, mode: t.mode, bg: t.vars["--bg"] } }));
    if (isSim) {
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }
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
    (document.body || document.documentElement).appendChild(menu);

    function positionMenu() {
      if (!menu.classList.contains("open")) return;
      const rect = trig.getBoundingClientRect();
      const vw = window.innerWidth || document.documentElement.clientWidth || 360;
      const vh = window.innerHeight || document.documentElement.clientHeight || 640;
      const menuW = Math.min(252, Math.max(200, vw - 16));
      menu.style.width = `${menuW}px`;
      let left = rect.right - menuW;
      if (left < 8) left = Math.max(8, rect.left);
      if (left + menuW > vw - 8) left = Math.max(8, vw - menuW - 8);
      let top = rect.bottom + 8;
      const estH = menu.offsetHeight || 340;
      if (top + estH > vh - 8 && rect.top - estH - 8 >= 8) {
        top = rect.top - estH - 8;
      } else if (top + estH > vh - 8) {
        top = Math.max(8, vh - estH - 8);
      }
      menu.style.left = `${Math.round(left)}px`;
      menu.style.top = `${Math.round(top)}px`;
      menu.style.right = "auto";
    }

    trig.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains("open");
      menu.classList.toggle("open", willOpen);
      trig.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        positionMenu();
        requestAnimationFrame(positionMenu);
      }
    });

    window.addEventListener("resize", positionMenu);
    window.addEventListener("scroll", positionMenu, true);

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target) && !menu.contains(e.target)) {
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
    if (trig) trig.title = s.btnTitle;
    if (dot) dot.style.background = currentTheme.swatchAccent;
    if (lbl) lbl.textContent = s.btnLabel;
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

    const hubSlot = document.getElementById("theme-switcher-mount");
    if (hubSlot) {
      hubSlot.appendChild(buildWidget());
      refreshWidgetUI();
      return;
    }

    const simSlot = document.getElementById("wt-sim-theme-slot");
    if (simSlot) {
      simSlot.appendChild(buildWidget());
      refreshWidgetUI();
      return;
    }

    const simRight = document.querySelector("#wt-sim-topbar .wt-sim-nav-right");
    if (simRight) {
      const slot = document.createElement("div");
      slot.id = "wt-sim-theme-slot";
      slot.appendChild(buildWidget());
      simRight.insertBefore(slot, simRight.firstChild);
      refreshWidgetUI();
    }
  }

  injectStyle();
  installCanvasThemeHook();
  applyTheme(currentTheme.id, false);

  // Prevent browser auto-translate (e.g. Chrome Google Translate) from hijacking our native 6-language UI
  try {
    document.documentElement.setAttribute("translate", "no");
    document.documentElement.classList.add("notranslate");
    if (document.head && !document.querySelector('meta[name="google"][content="notranslate"]')) {
      const mt = document.createElement("meta");
      mt.name = "google";
      mt.content = "notranslate";
      document.head.appendChild(mt);
    }
  } catch (_) {}

  // Auto-load Unified Porcelain Site Shell across all non-simulation content pages
  (function loadUnifiedSiteShell() {
    const p = location.pathname || "/";
    if (
      window.self !== window.top ||
      location.search.includes("embed=1") ||
      location.search.includes("capture=1") ||
      p.includes("/simulations/") ||
      p.includes("/journey/") ||
      p.includes("/assets/formula_map")
    ) {
      return;
    }
    const root = /\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(p)
      ? "../../"
      : (/\/(?:guides|tools)\//.test(p) ? "../" : "");
    if (!document.querySelector('link[href*="site_shell.css"]')) {
      const lk = document.createElement("link");
      lk.rel = "stylesheet";
      lk.href = `${root}assets/site_shell.css?v=3`;
      (document.head || document.documentElement).appendChild(lk);
    }
    if (!document.querySelector('script[src*="site_shell.js"]')) {
      const sc = document.createElement("script");
      sc.src = `${root}assets/site_shell.js?v=3`;
      sc.defer = true;
      (document.head || document.documentElement).appendChild(sc);
    }
    // Auto-mount Engineering AI Tutor FAB & slide-over drawer across all Cẩm nang (Guides), Calculators & content pages
    if (
      !/\/(?:404\.html|google[a-z0-9]+\.html)$/i.test(p) &&
      !document.querySelector('script[src*="watertech_chat.js"]')
    ) {
      const chatSc = document.createElement("script");
      chatSc.src = `${root}assets/watertech_chat.js?v=66`;
      chatSc.defer = true;
      (document.head || document.documentElement).appendChild(chatSc);
    }
  })();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountWidget();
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
    toggleMode: toggleLightDark,
    list: () => THEMES.map((t) => ({ id: t.id, mode: t.mode })),
  };
})();
