/* global XMLHttpRequest */
/**
 * WaterTech Explained — Right-Side Slide-Over Engineering AI Tutor
 * - Auto-disabled during headless video capture (`?capture=1`) and `file://` renders.
 * - Desktop (>=960px): pushes page content left + supports dragging left edge to resize (340px–780px) or 1-click expand.
 * - Renders chemistry/engineering formulas (subscripts, superscripts, Unicode math, markdown) cleanly.
 */
(function () {
  if (
    location.search.includes("capture=1") ||
    location.search.includes("embed=1") ||
    window.self !== window.top ||
    location.protocol === "file:"
  ) {
    return;
  }

  const DEFAULT_ENDPOINT =
    window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
  function isNativeBridge() {
    try {
      return Boolean(window.__WT_TAURI_BRIDGE__ || (window.top && window.top.__WT_TAURI_BRIDGE__));
    } catch (_) {
      return Boolean(window.__WT_TAURI_BRIDGE__);
    }
  }
  let netReachable = isNativeBridge() ? true : (typeof navigator === "undefined" ? true : navigator.onLine !== false);
  let netProbeInFlight = false;
  if (typeof window !== "undefined") window.__WT_NET_ONLINE__ = netReachable;

  const pathNow = location.pathname || "/";
  const isInSimDir = pathNow.includes("/simulations/");
  const isGuidePage = /\/guides\//.test(pathNow);
  const isToolPage = /\/tools\//.test(pathNow);
  const isStaticContentPage = isGuidePage || isToolPage || /\/(?:arena|privacy|study_pack)\.html$/i.test(pathNow);
  const ROOT_PREFIX = (() => {
    try {
      const cs = document.currentScript;
      if (cs && cs.src) return new URL("../", cs.src).href;
    } catch (_) {}
    if (/\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(pathNow)) return "../../";
    if (/\/(?:simulations|guides|tools)\//.test(pathNow)) return "../";
    return "";
  })();
  const ASSETS_PREFIX = `${ROOT_PREFIX}assets/`;
  const KB_URL = `${ASSETS_PREFIX}public_kb.json`;
  const LAB_PREFIX = ROOT_PREFIX;
  const currentFile = pathNow.split("/").pop() || "index.html";

  const STATIC_PAGE_UI = {
    en: {
      chatFab: "Ask AI Tutor",
      chatTitle: "WaterTech Engineering AI",
      chatSub: "Wastewater Engineering & Troubleshooting",
      chatPlaceholder: "Ask about this guide/calculator, plant readings, or attach field photos...",
      chatSend: "Send →",
      chatThinking: "Thinking...",
      chatFootOnline: "Grounded in Metcalf & Eddy · WEF · EPA",
      chatWelcome: "Hi! I'm the **WaterTech Engineering AI**. Ask me anything about this guide/tool, enter your plant measurements, or attach field photos for diagnosis.",
      guidePrefix: "📖 Reading guide:",
      toolPrefix: "🧮 Active calculator:",
      guideStarters: [
        "Summarize the top 3 takeaways & common field pitfalls in this page",
        "How do I apply these rules to my real plant readings?",
        "Explain the key formulas and thresholds on this page step by step"
      ]
    },
    vi: {
      chatFab: "Hỏi trợ lý AI",
      chatTitle: "Trợ lý AI WaterTech",
      chatSub: "Hỏi đáp kỹ thuật XLNT & QCVN 2025",
      chatPlaceholder: "Hỏi thêm về bài viết này, thông số SVI/DO/QCVN hoặc gửi ảnh sự cố...",
      chatSend: "Gửi →",
      chatThinking: "Đang suy nghĩ...",
      chatFootOnline: "Cẩm nang chuẩn Metcalf & Eddy · TCVN · QCVN 2025",
      chatWelcome: "Xin chào! Mình là **Trợ lý AI WaterTech**. Bạn có thể hỏi ngay về nội dung bài viết/công cụ đang xem, nhập số liệu trạm thực tế để chẩn đoán hoặc gửi ảnh bể xử lý nhé.",
      guidePrefix: "📖 Đang xem cẩm nang:",
      toolPrefix: "🧮 Công cụ đang mở:",
      guideStarters: [
        "Tóm tắt 3 điểm cốt lõi & lỗi hay gặp nhất ngoài trạm của bài này",
        "Áp dụng quy trình này cho số liệu thực tế trạm tôi như thế nào?",
        "Giải thích nhanh các công thức & ngưỡng vận hành trong trang này"
      ]
    },
    es: {
      chatFab: "Preguntar IA",
      chatTitle: "Tutor IA WaterTech",
      chatSub: "Ingeniería de Aguas Residuales",
      chatPlaceholder: "Pregunta sobre esta guía, cálculos o diagnóstico de planta...",
      chatSend: "Enviar →",
      chatThinking: "Pensando...",
      chatFootOnline: "Basado en Metcalf & Eddy · WEF · EPA",
      chatWelcome: "¡Hola! Soy el **Tutor IA WaterTech**. Pregunta sobre esta guía, introduce datos reales de tu planta o sube una foto de campo.",
      guidePrefix: "📖 Leyendo guía:",
      toolPrefix: "🧮 Calculadora activa:",
      guideStarters: [
        "Resume los 3 puntos clave y errores frecuentes de esta guía",
        "¿Cómo aplico esto a las mediciones reales de mi planta?",
        "Explica paso a paso las fórmulas y rangos de esta página"
      ]
    },
    ja: {
      chatFab: "AIに質問",
      chatTitle: "WaterTech AI チューター",
      chatSub: "水処理・排水処理エンジニアリング",
      chatPlaceholder: "この記事の内容や運転トラブルについて質問...",
      chatSend: "送信 →",
      chatThinking: "考え中...",
      chatFootOnline: "Metcalf & Eddy · JSWA 基準準拠",
      chatWelcome: "こんにちは！**WaterTech AI**です。閲覧中のガイドや計算ツールの内容、現場の運転数値について何でもご質問ください。",
      guidePrefix: "📖 閲覧中のガイド:",
      toolPrefix: "🧮 使用中の計算ツール:",
      guideStarters: [
        "この記事の重要ポイント3点と現場で多いミスを要約して",
        "自分の処理場の実測データにどう適用すればいい？",
        "このページの計算式と管理基準値をわかりやすく解説して"
      ]
    },
    zh: {
      chatFab: "问AI助手",
      chatTitle: "WaterTech AI 工程师助手",
      chatSub: "污水处理工艺与运维诊断",
      chatPlaceholder: "询问本指南内容、工艺参数或上传现场照片...",
      chatSend: "发送 →",
      chatThinking: "思考中...",
      chatFootOnline: "基于 Metcalf & Eddy · GB 50014 标准",
      chatWelcome: "你好！我是 **WaterTech AI 助手**。你可以直接就当前指南/计算工具提问，或输入水厂实测数据进行排查。",
      guidePrefix: "📖 当前指南:",
      toolPrefix: "🧮 当前计算工具:",
      guideStarters: [
        "总结本页最核心的3个要点与现场常见误区",
        "如何把本指南应用到我水厂的实际运行数据中？",
        "逐步解释本页涉及的关键公式与控制阈值"
      ]
    },
    ar: {
      chatFab: "اسأل AI",
      chatTitle: "مساعد WaterTech الذكي",
      chatSub: "هندسة معالجة المياه والصرف",
      chatPlaceholder: "اسأل عن هذا الدليل أو أدخل قراءات المحطة...",
      chatSend: "إرسال ←",
      chatThinking: "جارٍ التفكير...",
      chatFootOnline: "مبني على مراجع Metcalf & Eddy و WEF",
      chatWelcome: "مرحباً! أنا **مساعد WaterTech الذكي**. اسألني مباشرة عن هذا الدليل أو أدخل بيانات محطتك للتشخيص.",
      guidePrefix: "📖 الدليل المفتوح:",
      toolPrefix: "🧮 الأداة النشطة:",
      guideStarters: [
        "لخّص أهم 3 نقاط وأكثر الأخطاء الميدانية شيوعاً في هذا الدليل",
        "كيف أطبق هذه الخطوات على قراءات محطتي الفعلية؟",
        "اشرح المعادلات وحدود التشغيل في هذه الصفحة ببساطة"
      ]
    }
  };

  function detectStaticLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      return window.WaterTechI18n.getLang();
    }
    const urlM = pathNow.match(/\/(?:guides|tools)\/(vi|es|ja|zh|ar)\//i);
    if (urlM) return urlM[1].toLowerCase();
    const hLang = String(document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (/^(vi|en|es|ja|zh|ar)$/.test(hLang)) return hLang;
    return (localStorage.getItem("wt_lang") || "en").slice(0, 2).toLowerCase();
  }

  function getChatUI(uiOpt) {
    if (uiOpt) return uiOpt;
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getUI === "function") {
      return window.WaterTechI18n.getUI();
    }
    const l = detectStaticLang();
    return STATIC_PAGE_UI[l] || STATIC_PAGE_UI.en;
  }

  let kbCache = null;
  let isOpen = false;
  let isSending = false;
  const history = [];
  let getActiveFileFn = () => currentFile;

  const MIN_W = 340;
  const MAX_W = 780;
  const DEFAULT_W = 400;
  let savedWidth = parseInt(localStorage.getItem("wt_chat_width") || String(DEFAULT_W), 10);
  if (Number.isNaN(savedWidth) || savedWidth < MIN_W || savedWidth > MAX_W) {
    savedWidth = DEFAULT_W;
  }
  document.documentElement.style.setProperty("--wt-chat-w", `${savedWidth}px`);

  const STYLE = `
    #wt-chat-fab {
      position: fixed;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      z-index: 9998;
      writing-mode: vertical-rl;
      text-orientation: mixed;
      background: linear-gradient(180deg, #0ea5e9 0%, #0284c7 100%);
      color: #03111d;
      border: 1px solid rgba(56, 189, 248, 0.55);
      border-right: none;
      border-radius: 12px 0 0 12px;
      padding: 14px 10px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.04em;
      cursor: pointer;
      box-shadow: -4px 6px 24px rgba(2, 132, 199, 0.35);
      display: flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.16s ease, padding 0.16s ease;
    }
    #wt-chat-fab:hover {
      padding-right: 14px;
      filter: brightness(1.06);
    }
    #wt-chat-fab .wt-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 8px #10b981;
      flex-shrink: 0;
      animation: wtDotPulse 2.1s infinite ease-in-out;
    }
    @keyframes wtDotPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.82); }
    }
    .wt-assist-modes {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      gap: 5px;
      padding: 7px 12px;
      background: var(--bg-elev, #081526);
      border-bottom: 1px solid var(--border, #1a3550);
      scrollbar-width: none;
    }
    .wt-assist-modes::-webkit-scrollbar { display: none; }
    .wt-am-btn {
      flex-shrink: 0;
      padding: 4px 9px;
      border-radius: 7px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, #0a1829);
      color: var(--fg, #e2effa);
      font-size: 11px;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      transition: border-color 0.13s ease, background 0.13s ease;
    }
    .wt-am-btn:hover {
      border-color: var(--primary, #38bdf8);
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14));
    }
    .wt-followups {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 9px;
      padding-top: 8px;
      border-top: 1px dashed rgba(56, 189, 248, 0.22);
    }
    .wt-fu-btn {
      padding: 4px 9px;
      border-radius: 7px;
      border: 1px solid rgba(56, 189, 248, 0.34);
      background: rgba(56, 189, 248, 0.09);
      color: var(--ai-btn-fg, #7dd3fc);
      font-size: 11px;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      transition: background 0.13s ease, border-color 0.13s ease;
    }
    .wt-fu-btn:hover {
      background: rgba(56, 189, 248, 0.22);
      border-color: var(--primary, #38bdf8);
    }
    #wt-chat-drawer {
      position: fixed;
      top: 0;
      right: 0;
      width: min(var(--wt-chat-w, 400px), 100vw);
      height: 100vh;
      height: 100dvh;
      z-index: 9999;
      background: #071322;
      color: #eaf4fc;
      border-left: 1px solid #1a3550;
      box-shadow: -12px 0 40px rgba(0, 0, 0, 0.55);
      display: flex;
      flex-direction: column;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      touch-action: pan-y;
      visibility: hidden;
      pointer-events: none;
      transform: translate3d(102%, 0, 0);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0.22s;
    }
    #wt-chat-drawer.open {
      visibility: visible;
      pointer-events: auto;
      transform: translate3d(0, 0, 0);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s;
    }
    #wt-chat-drawer.swiping {
      transition: none !important;
      will-change: transform;
    }
    @media (pointer: coarse) {
      #wt-chat-drawer::before {
        content: "";
        position: absolute;
        left: 4px;
        top: 50%;
        width: 4px;
        height: 44px;
        transform: translateY(-50%);
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.35);
        pointer-events: none;
        z-index: 10001;
      }
    }
    #wt-resize-handle {
      position: absolute;
      left: -4px;
      top: 0;
      width: 8px;
      height: 100%;
      cursor: ew-resize;
      z-index: 10000;
      background: transparent;
      transition: background 0.15s ease;
    }
    #wt-resize-handle:hover,
    #wt-resize-handle.dragging {
      background: rgba(56, 189, 248, 0.45);
    }
    .wt-head {
      padding: 12px 16px;
      background: #0a1829;
      border-bottom: 1px solid #1a3550;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .wt-mobile-back {
      display: none;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, rgba(15, 36, 61, 0.85));
      color: var(--fg, #eaf4fc);
      font-size: 18px;
      font-weight: 800;
      line-height: 1;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .wt-mobile-back:active {
      transform: scale(0.95);
    }
    html[data-wt-mode="light"] .wt-mobile-back {
      background: #f1f5f9;
      color: #0f172a;
      border-color: #cbd5e1;
    }
    .wt-head-title {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1;
    }
    .wt-head-title strong {
      font-size: 15px;
      font-weight: 800;
      color: #f8fafc;
    }
    .wt-head-title span {
      font-size: 11px;
      color: #8fb1cc;
    }
    .wt-head-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .wt-icon-btn {
      background: transparent;
      border: 1px solid #1a3550;
      color: #8fb1cc;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      font-size: 15px;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .wt-icon-btn:hover,
    .wt-icon-btn.active {
      color: var(--primary, #38bdf8);
      border-color: var(--primary, #38bdf8);
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14));
    }
    .wt-hist-panel {
      display: none;
      flex-direction: column;
      gap: 6px;
      max-height: 250px;
      overflow-y: auto;
      padding: 10px 14px;
      background: var(--bg-elev, #081526);
      border-bottom: 1px solid var(--border, #1a3550);
    }
    .wt-hist-panel.open {
      display: flex;
    }
    .wt-hist-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 800;
      color: var(--muted, #8fb1cc);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .wt-hist-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 9px;
      border-radius: 9px;
      background: var(--card, #0a1829);
      border: 1px solid var(--border, #1a3550);
      cursor: pointer;
      transition: border-color 0.12s ease, background 0.12s ease;
    }
    .wt-hist-item:hover {
      border-color: var(--primary, #38bdf8);
    }
    .wt-hist-item.active {
      border-color: var(--primary, #38bdf8);
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.14));
    }
    .wt-hist-meta {
      min-width: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .wt-hist-meta strong {
      font-size: 12px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wt-hist-meta span {
      font-size: 10.5px;
      color: var(--muted, #8fb1cc);
    }
    .wt-hist-del {
      background: transparent;
      border: none;
      color: var(--dim, #6484a1);
      font-size: 14px;
      cursor: pointer;
      padding: 2px 5px;
      border-radius: 6px;
    }
    .wt-hist-del:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.12);
    }
    .wt-ctx-bar {
      display: none;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: var(--bg, rgba(13, 32, 54, 0.85));
      border-bottom: 1px solid var(--border, #1a3550);
      font-size: 11.5px;
      color: var(--primary, #38bdf8);
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wt-ctx-bar.active {
      display: flex;
    }
    .wt-ctx-bar span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wt-self-lab {
      font-weight: 600;
      color: inherit;
    }
    .wt-builder-guard {
      display: none;
      flex-direction: column;
      gap: 7px;
      padding: 10px 14px;
      background: rgba(245, 158, 11, 0.13);
      border-bottom: 1px solid rgba(245, 158, 11, 0.38);
      font-size: 12px;
      line-height: 1.45;
      color: var(--fg, #fef3c7);
    }
    .wt-builder-guard.open {
      display: flex;
    }
    .wt-bg-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .wt-bg-btn {
      border: 1px solid rgba(245, 158, 11, 0.55);
      background: #f59e0b;
      color: #1f1302;
      border-radius: 7px;
      padding: 5px 10px;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-bg-btn.sec {
      background: transparent;
      color: var(--fg, #fde68a);
      border-color: var(--border, rgba(245, 158, 11, 0.45));
    }
    .wt-spec-card {
      margin-top: 9px;
      padding: 8px 10px;
      border-radius: 9px;
      background: rgba(16, 185, 129, 0.13);
      border: 1px solid rgba(16, 185, 129, 0.42);
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 11.8px;
      line-height: 1.4;
    }
    .wt-spec-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: 800;
      color: #10b981;
    }
    .wt-spec-apply-btn {
      align-self: flex-start;
      border: 1px solid rgba(16, 185, 129, 0.5);
      background: #10b981;
      color: #03221a;
      border-radius: 7px;
      padding: 4px 10px;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-hist-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(245, 158, 11, 0.18);
      color: #f59e0b;
      margin-right: 4px;
    }
    .wt-ml-box {
      margin-top: 10px;
      padding: 10px 11px;
      border-radius: 11px;
      background: var(--card, rgba(15, 36, 62, 0.92));
      border: 1px solid var(--border-hi, rgba(56, 189, 248, 0.42));
      color: var(--fg, #e2e8f0);
      font-size: 11.8px;
      line-height: 1.4;
      display: flex;
      flex-direction: column;
      gap: 7px;
      box-sizing: border-box;
    }
    .wt-ml-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-weight: 800;
      font-size: 12px;
      color: var(--primary, #38bdf8);
    }
    .wt-ml-badge {
      font-size: 9.8px;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.16);
      color: #10b981;
      border: 1px solid rgba(16, 185, 129, 0.35);
      white-space: nowrap;
    }
    .wt-ml-body {
      display: flex;
      gap: 10px;
      align-items: stretch;
    }
    .wt-ml-controls {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .wt-ml-row {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .wt-ml-row-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 11.2px;
    }
    .wt-ml-row-top b {
      font-family: "JetBrains Mono", monospace;
      color: var(--primary, #38bdf8);
    }
    .wt-ml-row input[type="range"] {
      width: 100%;
      margin: 0;
      accent-color: var(--primary, #0284c7);
      cursor: pointer;
    }
    .wt-ml-jar {
      width: 48px;
      flex: 0 0 48px;
      border: 2px solid var(--border-hi, #64748b);
      border-top: none;
      border-radius: 0 0 9px 9px;
      background: rgba(14, 165, 233, 0.14);
      position: relative;
      overflow: hidden;
      min-height: 92px;
      display: flex;
      align-items: flex-end;
    }
    .wt-ml-jar-sludge {
      width: 100%;
      transition: height 0.15s ease, background 0.2s ease;
      background: #10b981;
      border-top: 2px solid rgba(255, 255, 255, 0.55);
    }
    .wt-ml-jar-lbl {
      position: absolute;
      top: 4px;
      left: 0;
      right: 0;
      text-align: center;
      font: 800 9px/1 "JetBrains Mono", monospace;
      color: var(--fg, #e2e8f0);
      opacity: 0.85;
      pointer-events: none;
    }
    .wt-ml-kpis {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .wt-ml-kpi {
      padding: 6px 8px;
      border-radius: 8px;
      background: var(--card2, rgba(7, 19, 34, 0.65));
      border: 1px solid var(--border, rgba(148, 163, 184, 0.22));
    }
    .wt-ml-kpi-lbl {
      font-size: 10px;
      opacity: 0.78;
    }
    .wt-ml-kpi-val {
      font: 800 13px/1.25 "JetBrains Mono", monospace;
      color: var(--fg, #f8fafc);
    }
    .wt-ml-bar-wrap {
      height: 8px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.22);
      overflow: hidden;
    }
    .wt-ml-bar-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 0.15s ease, background 0.2s ease;
    }
    .wt-ml-status {
      padding: 5px 8px;
      border-radius: 8px;
      font-size: 11.2px;
      font-weight: 700;
    }
    .wt-ml-status.ok {
      background: rgba(16, 185, 129, 0.14);
      color: #059669;
      border: 1px solid rgba(16, 185, 129, 0.35);
    }
    html[data-wt-mode="dark"] .wt-ml-status.ok { color: #34d399; }
    .wt-ml-status.warn {
      background: rgba(245, 158, 11, 0.15);
      color: #b45309;
      border: 1px solid rgba(245, 158, 11, 0.38);
    }
    html[data-wt-mode="dark"] .wt-ml-status.warn { color: #fbbf24; }
    .wt-ml-status.err {
      background: rgba(239, 68, 68, 0.15);
      color: #b91c1c;
      border: 1px solid rgba(239, 68, 68, 0.4);
    }
    html[data-wt-mode="dark"] .wt-ml-status.err { color: #f87171; }
    .wt-ml-chips {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
    }
    .wt-ml-chip {
      border: 1px solid var(--border-hi, #334155);
      background: var(--card2, #0b192c);
      color: var(--fg, #e2e8f0);
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .wt-ml-chip.on {
      background: var(--primary, #0284c7);
      border-color: var(--primary, #38bdf8);
      color: #ffffff;
    }
    .wt-messages {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .wt-msg {
      max-width: 94%;
      padding: 11px 14px;
      border-radius: 12px;
      font-size: 13.5px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .wt-msg.bot {
      align-self: flex-start;
      background: #0d2036;
      border: 1px solid #1a3550;
      color: #e2effa;
    }
    .wt-msg.user {
      align-self: flex-end;
      background: #0284c7;
      color: #f8fafc;
      font-weight: 500;
    }
    .wt-msg a {
      color: #38bdf8;
      text-decoration: underline;
    }
    .wt-msg code,
    .wt-msg .wt-math {
      font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
      background: rgba(56, 189, 248, 0.1);
      color: #bae6fd;
      padding: 1px 5px;
      border-radius: 5px;
      font-size: 0.93em;
    }
    .wt-msg .wt-math-block {
      display: block;
      margin: 8px 0;
      padding: 10px 12px;
      border-radius: 9px;
      background: rgba(56, 189, 248, 0.08);
      border: 1px solid rgba(56, 189, 248, 0.24);
      color: #e0f2fe;
      font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
      font-size: 0.92em;
      line-height: 1.5;
      overflow-x: auto;
      white-space: normal;
    }
    .wt-msg pre.wt-code-block {
      margin: 8px 0;
      padding: 9px 11px;
      border-radius: 8px;
      background: rgba(2, 8, 17, 0.7);
      border: 1px solid rgba(56, 189, 248, 0.22);
      color: #bae6fd;
      font-family: "JetBrains Mono", "Fira Code", Consolas, monospace;
      font-size: 0.86em;
      line-height: 1.45;
      overflow-x: auto;
      white-space: pre;
    }
    .wt-msg .wt-frac {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      vertical-align: middle;
      margin: 0 3px;
      padding: 0 2px;
      line-height: 1.18;
      font-size: 0.92em;
      white-space: normal;
    }
    .wt-msg .wt-frac-num {
      border-bottom: 1px solid currentColor;
      padding: 0 4px 2px;
      text-align: center;
    }
    .wt-msg .wt-frac-den {
      padding: 2px 4px 0;
      text-align: center;
    }
    .wt-msg hr.wt-hr {
      border: none;
      border-top: 1px solid rgba(148, 163, 184, 0.28);
      margin: 8px 0;
    }
    .wt-msg sub,
    .wt-msg sup {
      font-size: 0.75em;
      line-height: 0;
    }
    .wt-msg .wt-h {
      font-weight: 800;
      color: #7dd3fc;
      margin: 6px 0 2px;
      font-size: 14px;
    }
    .wt-starters {
      padding: 0 14px 10px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .wt-chip {
      background: #0a1829;
      border: 1px solid #1e3f5e;
      color: #93c5fd;
      font-size: 11.5px;
      padding: 6px 10px;
      border-radius: 999px;
      cursor: pointer;
      text-align: left;
      transition: border-color 0.12s ease, background 0.12s ease;
    }
    .wt-chip:hover {
      border-color: #38bdf8;
      background: #102742;
      color: #fff;
    }
    .wt-form {
      padding: 10px 12px;
      background: #0a1829;
      border-top: 1px solid #1a3550;
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .wt-photo-btn {
      background: var(--bg, #050d17);
      border: 1px solid var(--border, #1a3550);
      color: var(--fg, #eaf4fc);
      border-radius: 10px;
      width: 38px;
      height: 38px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      cursor: pointer;
      flex-shrink: 0;
      position: relative;
      transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
    }
    .wt-photo-btn:hover { border-color: var(--primary, #38bdf8); color: var(--primary, #38bdf8); }
    .wt-photo-btn.has-photos { border-color: #10b981; background: rgba(16, 185, 129, 0.16); color: #10b981; }
    .wt-photo-badge {
      position: absolute; top: -4px; right: -4px; min-width: 17px; height: 17px; padding: 0 4px;
      border-radius: 999px; background: #10b981; color: #fff; font-size: 10px; font-weight: 800;
      display: none; align-items: center; justify-content: center; line-height: 1;
    }
    .wt-photo-btn.has-photos .wt-photo-badge { display: inline-flex; }
    .wt-photo-tray {
      display: none; flex-direction: column; gap: 6px; padding: 8px 12px;
      background: var(--bg-elev, #081526); border-top: 1px solid var(--border, #1a3550);
    }
    .wt-photo-tray.open { display: flex; }
    .wt-pt-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 11.5px; font-weight: 700; color: var(--muted, #8fb1cc); }
    .wt-pt-clear { background: none; border: 0; color: #f87171; font-size: 11.5px; font-weight: 700; cursor: pointer; padding: 2px 6px; }
    .wt-pt-strip { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 2px; }
    .wt-pt-thumb { position: relative; flex: 0 0 54px; height: 54px; border-radius: 9px; overflow: hidden; border: 1.5px solid rgba(56, 189, 248, 0.45); background: #0f172a; }
    .wt-pt-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .wt-pt-del { position: absolute; top: 1px; right: 1px; width: 18px; height: 18px; border: 0; border-radius: 50%; background: rgba(220,38,38,0.92); color: #fff; font-size: 11px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; line-height: 1; }
    .wt-pt-add { flex: 0 0 54px; height: 54px; border-radius: 9px; border: 1.5px dashed #38bdf8; background: transparent; color: #38bdf8; font-size: 16px; font-weight: 800; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .wt-pt-add small { font-size: 9.5px; }
    .wt-tr-card { display: flex; flex-direction: column; gap: 8px; font-size: 12.8px; line-height: 1.5; }
    .wt-tr-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
    .wt-tr-pill { font-size: 11px; font-weight: 800; padding: 2px 9px; border-radius: 999px; }
    .wt-tr-pill.need_more_info,
    .wt-tr-pill.low_confidence { background: rgba(245,158,11,0.18); color: #f59e0b; border: 1px solid rgba(245,158,11,0.45); }
    .wt-tr-pill.concluded { background: rgba(16,185,129,0.18); color: #10b981; border: 1px solid rgba(16,185,129,0.45); }
    .wt-tr-pill.non_wastewater { background: rgba(239,68,68,0.18); color: #f87171; border: 1px solid rgba(239,68,68,0.45); }
    .wt-tr-conf { font-size: 11.5px; opacity: 0.85; }
    .wt-tr-title { font-size: 14px; font-weight: 800; }
    .wt-tr-sec { border-top: 1px solid rgba(148,163,184,0.22); padding-top: 7px; }
    .wt-tr-sh { font-size: 11.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.02em; color: #38bdf8; margin-bottom: 5px; }
    .wt-tr-ul { margin: 0; padding-left: 16px; display: flex; flex-direction: column; gap: 3px; }
    .wt-tr-hyp { margin-bottom: 7px; }
    .wt-tr-hlbl { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; font-size: 12.2px; font-weight: 700; margin-bottom: 3px; }
    .wt-tr-hlbl > span:first-child { min-width: 0; flex: 1; }
    .wt-tr-hlbl > span:last-child { white-space: nowrap; flex-shrink: 0; font-variant-numeric: tabular-nums; }
    .wt-tr-bar { height: 7px; border-radius: 999px; background: rgba(148,163,184,0.24); overflow: hidden; }
    .wt-tr-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #0ea5e9, #10b981); }
    .wt-tr-fill.sub { background: #64748b; }
    .wt-tr-cue { font-size: 11.5px; margin-top: 2px; }
    .wt-tr-cue.ok { color: #34d399; }
    .wt-tr-cue.miss { color: #fbbf24; }
    .wt-tr-ask { padding: 9px 10px; border-radius: 10px; background: rgba(2,132,199,0.12); border: 1px solid rgba(56,189,248,0.42); display: flex; flex-direction: column; gap: 8px; }
    .wt-tr-q { display: flex; flex-direction: column; gap: 5px; }
    .wt-tr-qtxt { font-size: 12.2px; font-weight: 700; }
    .wt-tr-chips { display: flex; flex-wrap: wrap; gap: 5px; }
    .wt-tr-qchip { min-height: 32px; padding: 5px 9px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.4); background: rgba(15,23,42,0.55); color: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; text-align: left; }
    .wt-tr-qchip.active { background: #0284c7; border-color: #38bdf8; color: #fff; }
    .wt-tr-extra { width: 100%; min-width: 0; padding: 6px 9px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.4); background: rgba(15,23,42,0.5); color: inherit; font-size: 12px; }
    .wt-tr-acts { display: flex; flex-wrap: wrap; gap: 6px; }
    .wt-tr-btn { min-height: 34px; padding: 6px 11px; border-radius: 9px; border: 1px solid transparent; font-size: 12px; font-weight: 700; cursor: pointer; }
    .wt-tr-btn.pri { background: #0284c7; color: #fff; }
    .wt-tr-btn.sec { background: rgba(148,163,184,0.18); border-color: rgba(148,163,184,0.4); color: inherit; }
    .wt-tr-btn.gold { background: #d97706; color: #fff; }
    .wt-tr-warn { padding: 7px 9px; border-radius: 9px; background: rgba(220,38,38,0.14); border: 1px solid rgba(239,68,68,0.45); margin-top: 5px; }
    .wt-user-photos { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 6px; }
    .wt-user-photos img { width: 52px; height: 52px; object-fit: cover; border-radius: 7px; border: 1px solid rgba(255,255,255,0.28); }
    html[data-wt-mode="light"] .wt-tr-sh { color: #0369a1; }
    html[data-wt-mode="light"] .wt-tr-ask { background: #f0f9ff; border-color: #7dd3fc; }
    html[data-wt-mode="light"] .wt-tr-qchip { background: #fff; color: #0f172a; border-color: #cbd5e1; }
    html[data-wt-mode="light"] .wt-tr-qchip.active { background: #0284c7; border-color: #0284c7; color: #fff; }
    html[data-wt-mode="light"] .wt-tr-extra { background: #fff; color: #0f172a; border-color: #cbd5e1; }
    html[data-wt-mode="light"] .wt-tr-cue.ok { color: #047857; }
    html[data-wt-mode="light"] .wt-tr-cue.miss { color: #b45309; }
    html[data-wt-mode="light"] .wt-tr-pill.need_more_info,
    html[data-wt-mode="light"] .wt-tr-pill.low_confidence { background: #fffbeb; color: #b45309; border-color: #fcd34d; }
    html[data-wt-mode="light"] .wt-tr-pill.concluded { background: #ecfdf5; color: #047857; border-color: #6ee7b7; }
    html[data-wt-mode="light"] .wt-tr-warn { background: #fef2f2; color: #991b1b; border-color: #fca5a5; }
    html[data-wt-mode="light"] .wt-photo-tray { background: #f8fafc; border-top-color: #e2e8f0; }
    html[data-wt-mode="light"] .wt-pt-head { color: #475569; }
    .wt-mic {
      background: var(--bg, #050d17);
      border: 1px solid var(--border, #1a3550);
      color: var(--fg, #eaf4fc);
      border-radius: 10px;
      width: 38px;
      height: 38px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
    }
    .wt-mic:hover {
      border-color: var(--primary, #38bdf8);
      color: var(--primary, #38bdf8);
    }
    .wt-mic.recording {
      background: rgba(239, 68, 68, 0.22);
      border-color: #ef4444;
      color: #ef4444;
      animation: wt-pulse 1.1s ease-in-out infinite;
    }
    .wt-mic:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    @keyframes wt-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.45); }
      50% { box-shadow: 0 0 0 5px rgba(239, 68, 68, 0); }
    }
    .wt-voice-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 14px;
      background: var(--bg-elev, #081526);
      border-top: 1px solid var(--border, #1a3550);
      font-size: 11.5px;
      color: var(--muted, #8fb1cc);
    }
    .wt-voice-bar.open {
      display: flex;
    }
    .wt-voice-bar.rec {
      color: #ef4444;
      font-weight: 600;
    }
    .wt-voice-bar.err {
      color: #f59e0b;
      font-weight: 600;
    }
    .wt-icon-btn.tts-on {
      border-color: var(--primary, #38bdf8);
      color: var(--primary, #38bdf8);
      background: var(--ai-btn-bg, rgba(56, 189, 248, 0.16));
    }
    .wt-icon-btn.gender-btn {
      font-size: 14px;
      font-weight: 800;
    }
    .wt-icon-btn.gender-btn.female {
      color: #f472b6;
      border-color: rgba(244, 114, 182, 0.45);
      background: rgba(244, 114, 182, 0.1);
    }
    .wt-icon-btn.gender-btn.male {
      color: #38bdf8;
      border-color: rgba(56, 189, 248, 0.5);
      background: rgba(56, 189, 248, 0.12);
    }
    html[data-wt-mode="light"] .wt-icon-btn.gender-btn.female {
      color: #db2777;
      border-color: rgba(219, 39, 119, 0.4);
      background: rgba(219, 39, 119, 0.08);
    }
    html[data-wt-mode="light"] .wt-icon-btn.gender-btn.male {
      color: #0284c7;
      border-color: rgba(2, 132, 199, 0.4);
      background: rgba(2, 132, 199, 0.08);
    }
    @media (max-width: 420px) {
      #wt-chat-drawer .wt-head-actions {
        gap: 4px !important;
      }
      #wt-chat-drawer .wt-icon-btn {
        width: 28px;
        height: 28px;
        font-size: 13.5px;
      }
    }
    .wt-icon-btn.hf-on {
      color: #34d399;
      border-color: rgba(52, 211, 153, 0.7);
      background: rgba(16, 185, 129, 0.18);
      animation: wt-hf-pulse 1.5s infinite;
    }
    @keyframes wt-hf-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.45); }
      50% { box-shadow: 0 0 0 6px rgba(52, 211, 153, 0); }
    }
    .wt-hf-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 11px;
      background: linear-gradient(90deg, rgba(6, 78, 59, 0.92), rgba(12, 74, 110, 0.92));
      border-top: 1px solid rgba(52, 211, 153, 0.45);
      color: #ecfdf5;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      user-select: none;
    }
    .wt-hf-bar.open { display: flex; }
    .wt-hf-bar.speaking { background: linear-gradient(90deg, rgba(12, 74, 110, 0.95), rgba(30, 58, 138, 0.95)); border-top-color: rgba(56, 189, 248, 0.55); }
    .wt-hf-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
    .wt-hf-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wt-hf-meter { display: inline-flex; align-items: flex-end; gap: 2px; height: 14px; flex-shrink: 0; }
    .wt-hf-meter i { display: block; width: 3px; height: 4px; border-radius: 2px; background: #34d399; transition: height 0.09s ease; }
    .wt-hf-bar.speaking .wt-hf-meter i { background: #38bdf8; }
    .wt-hf-stop {
      flex-shrink: 0;
      background: rgba(239, 68, 68, 0.22);
      border: 1px solid rgba(248, 113, 113, 0.65);
      color: #fecaca;
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-hf-stop:hover { background: rgba(239, 68, 68, 0.4); color: #fff; }
    .wt-speak-btn {
      background: transparent;
      border: 1px solid rgba(56, 189, 248, 0.32);
      color: #7dd3fc;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.15s ease;
    }
    .wt-speak-btn:hover, .wt-speak-btn.playing {
      color: #e0f2fe;
      border-color: rgba(56, 189, 248, 0.7);
      background: rgba(56, 189, 248, 0.16);
    }
    html[data-theme="light"] .wt-speak-btn { color: #0369a1; border-color: #bae6fd; }
    html[data-theme="light"] .wt-speak-btn:hover, html[data-theme="light"] .wt-speak-btn.playing { background: #e0f2fe; color: #0c4a6e; }
    .wt-input {
      flex: 1;
      min-width: 0;
      background: #050d17;
      border: 1px solid #1a3550;
      border-radius: 10px;
      color: #eaf4fc;
      padding: 10px 12px;
      font-size: 13.5px;
      outline: none;
      font-family: inherit;
    }
    .wt-input:focus {
      border-color: #38bdf8;
    }
    .wt-send {
      flex-shrink: 0;
      background: #38bdf8;
      color: #04101d;
      border: none;
      border-radius: 10px;
      height: 38px;
      min-height: 38px;
      padding: 0 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
    }
    .wt-send:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .wt-foot {
      padding: 6px 14px max(10px, env(safe-area-inset-bottom, 0px));
      background: #0a1829;
      font-size: 11px;
      color: #6b8ba8;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    @media (max-width: 768px) {
      /* Smartphone Web/PWA: dedicated full-screen focused Chat Mode (desktop > 768px stays resizable sidebar) */
      html.wt-chat-fullscreen,
      body.wt-chat-fullscreen {
        overflow: hidden !important;
        overscroll-behavior: none !important;
      }
      body.wt-chat-fullscreen:not(.lab-open) {
        position: fixed !important;
        inset: 0 !important;
        width: 100% !important;
        padding-right: 0 !important;
      }
      body:not(.wt-native-app) #wt-chat-drawer {
        position: fixed;
        inset: 0;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        width: 100%;
        max-width: 100%;
        height: 100%;
        height: 100dvh;
        border-left: none;
        box-shadow: none;
        visibility: hidden;
        pointer-events: none;
        opacity: 0;
        transform: translateY(16px);
        transition: opacity 0.16s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0.2s;
      }
      body:not(.wt-native-app) #wt-chat-drawer.open {
        visibility: visible;
        pointer-events: auto;
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.16s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s;
      }
      body:not(.wt-native-app) #wt-chat-drawer::before {
        display: none !important;
      }
      body:not(.wt-native-app) #wt-resize-handle,
      body:not(.wt-native-app) #wt-expand-btn,
      body:not(.wt-native-app) #wt-chat-drawer .wt-close {
        display: none !important;
      }
      body:not(.wt-native-app) .wt-mobile-back {
        display: inline-flex;
      }
      body:not(.wt-native-app) #wt-chat-drawer .wt-head {
        padding: max(10px, env(safe-area-inset-top, 0px)) 12px 10px;
        gap: 8px;
      }
      body:not(.wt-native-app) #wt-chat-drawer .wt-head-title strong,
      body:not(.wt-native-app) #wt-chat-drawer .wt-head-title span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      body:not(.wt-native-app) #wt-chat-drawer .wt-head-actions {
        gap: 5px;
        flex-shrink: 0;
      }
    }
    @media (max-width: 768px), (pointer: coarse) {
      #wt-chat-drawer .wt-head {
        padding-top: max(12px, env(safe-area-inset-top, 0px));
      }
      /* Prevent iOS Safari / WKWebView PWA auto-zoom when focusing inputs (< 16px triggers forced viewport zoom) */
      #wt-chat-drawer input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]),
      #wt-chat-drawer textarea {
        font-size: 16px;
        line-height: 1.3;
      }
      #wt-chat-drawer .wt-input {
        padding: 8px 11px;
        min-height: 40px;
      }
      #wt-chat-drawer .wt-form {
        padding: 8px 10px;
        gap: 6px;
      }
      #wt-chat-drawer.wt-kbd-open .wt-foot,
      #wt-chat-drawer.wt-kbd-open .wt-assist-modes {
        display: none !important;
      }
      #wt-chat-drawer.wt-kbd-open .wt-head {
        padding-top: 8px;
        padding-bottom: 8px;
      }
      #wt-chat-drawer.wt-kbd-open .wt-form {
        padding-bottom: 8px;
      }
    }
    .wt-foot-links {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    .wt-vip-link {
      background: rgba(245, 158, 11, 0.14);
      border: 1px solid rgba(245, 158, 11, 0.45);
      color: #fcd34d;
      border-radius: 6px;
      padding: 2px 7px;
      font-size: 10.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-vip-link:hover { filter: brightness(1.12); }
    .wt-vpack-link {
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.38);
      color: #7dd3fc;
      border-radius: 6px;
      padding: 2px 7px;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
      white-space: nowrap;
    }
    .wt-vpack-link:hover { filter: brightness(1.15); }
    .wt-vpack-link.ready {
      background: rgba(16, 185, 129, 0.16);
      border-color: rgba(52, 211, 153, 0.5);
      color: #6ee7b7;
    }
    .wt-vpack-panel {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 10px 14px;
      max-height: 265px;
      overflow-y: auto;
      background: var(--bg-elev, #081526);
      border-top: 1px solid var(--border, #1a3550);
      font-size: 11.8px;
      line-height: 1.45;
      color: var(--fg, #eaf4fc);
    }
    .wt-vpack-panel.open { display: flex; }
    .wt-vpack-card {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(148, 163, 184, 0.08);
      border: 1px solid rgba(148, 163, 184, 0.18);
    }
    html[data-wt-mode="light"] .wt-vpack-card,
    html[data-theme="light"] .wt-vpack-card {
      background: #f8fafc;
      border-color: #e2e8f0;
    }
    .wt-vpack-subhead {
      font-weight: 800;
      font-size: 11.8px;
      color: var(--fg, #eaf4fc);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    html[data-wt-mode="light"] .wt-vpack-subhead,
    html[data-theme="light"] .wt-vpack-subhead { color: #0f172a; }
    .wt-pt-offline-btn {
      border: 1px solid rgba(16, 185, 129, 0.55);
      background: rgba(16, 185, 129, 0.14);
      color: #10b981;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
      white-space: nowrap;
    }
    .wt-pt-offline-btn:hover { background: rgba(16, 185, 129, 0.24); }
    html[data-wt-mode="light"] .wt-pt-offline-btn,
    html[data-theme="light"] .wt-pt-offline-btn {
      background: #ecfdf5;
      border-color: #6ee7b7;
      color: #047857;
    }
    .wt-vpack-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: 800;
      font-size: 12px;
      color: var(--primary, #38bdf8);
    }
    .wt-vpack-close {
      background: transparent;
      border: none;
      color: var(--muted, #8fb1cc);
      font-size: 15px;
      line-height: 1;
      cursor: pointer;
      padding: 2px 6px;
      border-radius: 6px;
    }
    .wt-vpack-close:hover { background: rgba(148, 163, 184, 0.18); color: var(--fg, #eaf4fc); }
    .wt-vpack-desc { color: var(--muted, #94b8d8); font-size: 11.3px; }
    .wt-vpack-prog {
      display: none;
      height: 6px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.22);
      overflow: hidden;
    }
    .wt-vpack-prog.active { display: block; }
    .wt-vpack-prog > i {
      display: block;
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #0ea5e9, #10b981);
      transition: width 0.15s ease;
    }
    .wt-vpack-acts {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
    }
    .wt-vpack-btn {
      border: none;
      border-radius: 8px;
      padding: 6px 11px;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
      background: #0284c7;
      color: #ffffff;
    }
    .wt-vpack-btn:disabled { opacity: 0.6; cursor: default; }
    .wt-vpack-btn.danger {
      background: transparent;
      border: 1px solid rgba(248, 113, 113, 0.5);
      color: #fca5a5;
    }
    .wt-vpack-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 800;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #34d399;
    }
    html[data-theme="light"] .wt-vpack-link,
    html[data-wt-mode="light"] .wt-vpack-link {
      background: #e0f2fe;
      border-color: #7dd3fc;
      color: #0369a1;
    }
    html[data-theme="light"] .wt-vpack-link.ready,
    html[data-wt-mode="light"] .wt-vpack-link.ready {
      background: #d1fae5;
      border-color: #34d399;
      color: #047857;
    }
    html[data-theme="light"] .wt-vpack-panel,
    html[data-wt-mode="light"] .wt-vpack-panel {
      background: #f8fafc;
      border-top-color: #e2e8f0;
      color: #0f172a;
    }
    html[data-theme="light"] .wt-vpack-head,
    html[data-wt-mode="light"] .wt-vpack-head { color: #0369a1; }
    html[data-theme="light"] .wt-vpack-desc,
    html[data-wt-mode="light"] .wt-vpack-desc { color: #475569; }
    html[data-theme="light"] .wt-vpack-btn.danger,
    html[data-wt-mode="light"] .wt-vpack-btn.danger { color: #b91c1c; border-color: #fca5a5; }
    html[data-theme="light"] .wt-vpack-badge,
    html[data-wt-mode="light"] .wt-vpack-badge { background: #ecfdf5; border-color: #6ee7b7; color: #047857; }
    .wt-vip-card {
      margin-top: 8px;
      padding: 10px 12px;
      background: rgba(245, 158, 11, 0.08);
      border: 1px solid rgba(245, 158, 11, 0.42);
      border-radius: 10px;
    }
    .wt-vip-card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .wt-vip-card-btn {
      border: none;
      border-radius: 7px;
      padding: 6px 10px;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
      background: #f59e0b;
      color: #1f1302;
    }
    .wt-vip-card-btn.sec {
      background: #0d2036;
      border: 1px solid #2b547c;
      color: #bae6fd;
    }
    .wt-fb-row {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px dashed rgba(148, 163, 184, 0.2);
    }
    .wt-fb-btn {
      background: transparent;
      border: 1px solid rgba(148, 163, 184, 0.28);
      color: #94a3b8;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.15s ease;
    }
    .wt-fb-btn:hover {
      color: #fde68a;
      border-color: rgba(245, 158, 11, 0.55);
      background: rgba(245, 158, 11, 0.1);
    }
    .wt-fb-box {
      margin-top: 8px;
      padding: 9px 10px;
      border-radius: 10px;
      background: rgba(15, 31, 51, 0.92);
      border: 1px solid rgba(245, 158, 11, 0.38);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .wt-fb-title {
      font-size: 11.5px;
      font-weight: 700;
      color: #fde68a;
    }
    .wt-fb-input {
      width: 100%;
      box-sizing: border-box;
      border-radius: 7px;
      border: 1px solid #2b4c6f;
      background: #081525;
      color: #eaf4fc;
      padding: 6px 8px;
      font-size: 12px;
      font-family: inherit;
      resize: vertical;
      outline: none;
    }
    .wt-fb-input:focus { border-color: #38bdf8; }
    .wt-fb-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
    }
    .wt-fb-submit {
      border: none;
      border-radius: 7px;
      padding: 5px 10px;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
      background: #f59e0b;
      color: #1f1302;
    }
    .wt-fb-submit:disabled { opacity: 0.6; cursor: default; }
    .wt-fb-cancel {
      border: 1px solid #2b4c6f;
      border-radius: 7px;
      padding: 5px 9px;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
      background: transparent;
      color: #94a3b8;
    }
    .wt-fb-status {
      font-size: 11.5px;
      line-height: 1.35;
      color: #86efac;
    }
    .wt-fb-status.err { color: #fca5a5; }
    html[data-theme="light"] .wt-fb-btn { color: #475569; border-color: #cbd5e1; }
    html[data-theme="light"] .wt-fb-btn:hover { color: #b45309; border-color: #f59e0b; background: #fef3c7; }
    html[data-theme="light"] .wt-fb-box { background: #fffbeb; border-color: #f59e0b; }
    html[data-theme="light"] .wt-fb-title { color: #92400e; }
    html[data-theme="light"] .wt-fb-input { background: #ffffff; color: #0f172a; border-color: #cbd5e1; }
    html[data-theme="light"] .wt-fb-cancel { color: #475569; border-color: #cbd5e1; }
    html[data-theme="light"] .wt-fb-status { color: #15803d; }
    body {
      transition: padding-right 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    body.wt-resizing {
      transition: none !important;
      user-select: none;
    }
    @media (min-width: 960px) {
      body.wt-chat-open {
        padding-right: var(--wt-chat-w, 400px) !important;
      }
    }
    @media (max-width: 640px) {
      #wt-resize-handle,
      #wt-expand-btn {
        display: none;
      }
      #wt-chat-fab {
        top: auto;
        bottom: max(14px, env(safe-area-inset-bottom, 0px));
        right: 14px;
        transform: none;
        writing-mode: horizontal-tb;
        border-right: 1px solid rgba(56, 189, 248, 0.55);
        border-radius: 999px;
        padding: 10px 14px;
      }
      body.lab-open #wt-chat-fab,
      body.wt-standalone-lab #wt-chat-fab {
        display: none !important;
      }
      #wt-mobile-dock {
        display: none;
      }
      body.lab-open #wt-mobile-dock,
      body.wt-standalone-lab #wt-mobile-dock {
        position: fixed;
        left: 50%;
        bottom: max(10px, env(safe-area-inset-bottom, 0px));
        transform: translateX(-50%);
        width: auto;
        max-width: calc(100vw - 24px);
        height: 34px;
        z-index: 9998;
        display: inline-flex;
        align-items: stretch;
        border-radius: 999px;
        overflow: hidden;
        border: 1px solid rgba(15, 23, 42, 0.18);
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.24);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      body.wt-chat-open #wt-mobile-dock,
      body.wt-tour-running #wt-mobile-dock,
      body.wt-ci-fs-active #wt-mobile-dock {
        opacity: 0 !important;
        pointer-events: none !important;
        transform: translate(-50%, 10px) !important;
      }
      #wt-mobile-dock .wt-md-half {
        border: none;
        margin: 0;
        padding: 0 13px;
        height: 100%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font: 700 12px/1 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        cursor: pointer;
        white-space: nowrap;
        flex: 0 0 auto;
        -webkit-tap-highlight-color: transparent;
      }
      #wt-mobile-dock .wt-md-half:active {
        filter: brightness(0.92);
      }
      #wt-md-tour {
        background: rgba(15, 23, 42, 0.94);
        color: #f8fafc;
        border-right: 1px solid rgba(255, 255, 255, 0.16) !important;
      }
      #wt-md-chat {
        background: #0284c7;
        color: #ffffff;
      }
      #wt-mobile-dock .wt-md-ico {
        position: relative;
        font-size: 14px;
        line-height: 1;
        flex: 0 0 auto;
      }
      #wt-mobile-dock .wt-md-badge {
        position: absolute;
        top: -2px;
        right: -3px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #fde047;
      }
      #wt-mobile-dock .wt-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #10b981;
        box-shadow: 0 0 6px #10b981;
        flex-shrink: 0;
        animation: wtDotPulse 2.1s infinite ease-in-out;
      }
    }
    @media (min-width: 641px) {
      #wt-mobile-dock { display: none !important; }
    }
  `;

  const VOICE_UI_TEXT = {
    en: {
      micTitle: "Ask by voice (Whisper AI)",
      micStop: "Stop & transcribe",
      ttsOff: "Neural voice reply: OFF (click to enable)",
      ttsOn: "Neural voice reply: ON (click to mute)",
      genderFemaleTitle: "Voice gender: Female (click to switch to Male)",
      genderMaleTitle: "Voice gender: Male (click to switch to Female)",
      genderSwitchedFemale: "🎙️ Voice switched to Female.",
      genderSwitchedMale: "🎙️ Voice switched to Male.",
      hfOff: "Hands-Free 2-Way Voice Mode (auto-listen & speak)",
      hfOn: "Stop Hands-Free 2-Way Voice Mode",
      hfListening: "🎙️ Listening... (pauses 2.5–3s for thinking · tap to send now)",
      hfWaiting: (sec) => `🎙️ Still thinking? Sending in ${sec}s... (speak to continue · tap to send)`,
      hfContinue: (tail) => `🎙️ Heard "...${tail}" — keep going (tap bar to send now)`,
      hfThinking: "🧠 Thinking...",
      hfSynthesizing: "✨ Generating Neural Voice...",
      hfSpeaking: "🔊 Neural Voice speaking — tap bar to interrupt",
      hfStopBtn: "Stop",
      hfIdlePause: "🎧 Hands-Free paused after silence — tap 🎧 to resume.",
      hfFreeDone: "🎧 Hands-Free session paused — tap 🎧 to resume.",
      ttsSwitchedStandardNote: "ℹ️ Today's 6 Studio Voice turns used — seamlessly switched to Unlimited Standard AI Voice (VIP unlocks 100 Studio/day).",
      ttsFallbackNote: "ℹ️ Voice server temporarily busy — switched to device browser voice.",
      speakBtn: "🔊 Listen",
      stopSpeakBtn: "⏹ Stop",
      recStatus: (sec) => `🎙️ Listening... 0:${String(sec).padStart(2, "0")} / 0:45 (tap mic to send)`,
      transcribing: "⏳ Transcribing speech...",
      transcribingOffline: "⚡ Transcribing 100% offline (TinyASR WASM)...",
      noMic: "Microphone unavailable or blocked by browser permission.",
      emptyVoice: "Couldn't catch clear speech — try speaking closer to the mic.",
      sttErr: "Voice transcription failed",
      ttsLocale: "en-US",
    },
    vi: {
      micTitle: "Hỏi bằng giọng nói (Whisper AI)",
      micStop: "Bấm dừng & nhận diện",
      ttsOff: "Giọng đọc Neural tự động: ĐANG TẮT (bấm để bật)",
      ttsOn: "Giọng đọc Neural tự động: ĐANG BẬT (bấm để tắt)",
      genderFemaleTitle: "Giọng đọc: Nữ (bấm để đổi sang giọng Nam)",
      genderMaleTitle: "Giọng đọc: Nam (bấm để đổi sang giọng Nữ)",
      genderSwitchedFemale: "🎙️ Đã chuyển sang giọng đọc Nữ.",
      genderSwitchedMale: "🎙️ Đã chuyển sang giọng đọc Nam.",
      hfOff: "Đàm thoại 2 chiều rảnh tay ngoài công trường (tự nghe & tự đọc)",
      hfOn: "Tắt đàm thoại 2 chiều rảnh tay",
      hfListening: "🎙️ Đang nghe... (ngừng 2.5–3s sẽ tự gửi · chạm để gửi ngay)",
      hfWaiting: (sec) => `🎙️ Đang chờ bạn nói tiếp... tự gửi sau ${sec}s (chạm để gửi ngay)`,
      hfContinue: (tail) => `🎙️ Nghe được «...${tail}» — mời nói tiếp ý (chạm gửi ngay)`,
      hfThinking: "🧠 AI đang phân tích...",
      hfSynthesizing: "✨ Đang tạo giọng tiếng Việt tự nhiên...",
      hfSpeaking: "🔊 Đang đọc bằng giọng AI — chạm thanh này để ngắt & hỏi tiếp",
      hfStopBtn: "Dừng",
      hfIdlePause: "🎧 Đã tạm nghỉ vì không thấy tiếng nói — bấm 🎧 để nghe tiếp.",
      hfFreeDone: "🎧 Đã tạm dừng chế độ rảnh tay — bấm 🎧 để tiếp tục.",
      ttsSwitchedStandardNote: "ℹ️ Bạn đã dùng hết 6 lượt giọng Studio hôm nay — tự động chuyển sang giọng AI Tiêu chuẩn (không giới hạn lượt). VIP mở 100 lượt giọng Studio/ngày!",
      ttsFallbackNote: "ℹ️ Máy chủ giọng đọc tạm bận — đang dùng giọng trình duyệt trên máy.",
      speakBtn: "🔊 Nghe",
      stopSpeakBtn: "⏹ Dừng",
      recStatus: (sec) => `🎙️ Đang nghe... 0:${String(sec).padStart(2, "0")} / 0:45 (bấm mic để gửi)`,
      transcribing: "⏳ Đang nhận diện giọng nói...",
      transcribingOffline: "⚡ Đang nhận diện Offline 100% (TinyASR WASM)...",
      noMic: "Không mở được micro (kiểm tra quyền mic trên trình duyệt).",
      emptyVoice: "Chưa nghe rõ lời nói — bạn thử nói sát mic hơn nhé.",
      sttErr: "Lỗi nhận diện giọng nói",
      ttsLocale: "vi-VN",
    },
    es: {
      micTitle: "Preguntar por voz (Whisper AI)",
      micStop: "Detener y transcribir",
      ttsOff: "Voz Neural automática: APAGADA",
      ttsOn: "Voz Neural automática: ACTIVADA",
      genderFemaleTitle: "Voz: Femenina (clic para cambiar a Masculina)",
      genderMaleTitle: "Voz: Masculina (clic para cambiar a Femenina)",
      genderSwitchedFemale: "🎙️ Voz cambiada a Femenina.",
      genderSwitchedMale: "🎙️ Voz cambiada a Masculina.",
      hfOff: "Modo voz manos libres bidireccional",
      hfOn: "Detener modo manos libres",
      hfListening: "🎙️ Escuchando... (pausa 2.5–3s para pensar · toca para enviar)",
      hfWaiting: (sec) => `🎙️ ¿Sigues pensando? Enviando en ${sec}s... (habla o toca para enviar)`,
      hfContinue: (tail) => `🎙️ Escuché "...${tail}" — continúa tu idea (toca para enviar)`,
      hfThinking: "🧠 Pensando...",
      hfSynthesizing: "✨ Generando voz Neural...",
      hfSpeaking: "🔊 Hablando (Voz IA) — toca para interrumpir",
      hfStopBtn: "Parar",
      hfIdlePause: "🎧 En pausa por silencio — toca 🎧 para reanudar.",
      hfFreeDone: "🎧 Modo manos libres pausado — toca 🎧 para reanudar.",
      ttsSwitchedStandardNote: "ℹ️ Usaste tus 6 turnos diarios de Voz Estudio — cambio automático a Voz IA Estándar ilimitada (VIP: 100 Estudio/día).",
      ttsFallbackNote: "ℹ️ Servidor de voz ocupado — usando voz del navegador.",
      speakBtn: "🔊 Escuchar",
      stopSpeakBtn: "⏹ Parar",
      recStatus: (sec) => `🎙️ Escuchando... 0:${String(sec).padStart(2, "0")} / 0:45`,
      transcribing: "⏳ Transcribiendo voz...",
      transcribingOffline: "⚡ Transcribiendo 100% sin conexión (TinyASR)...",
      noMic: "Micrófono no disponible o sin permiso.",
      emptyVoice: "No se detectó voz clara; intenta hablar más cerca.",
      sttErr: "Error de transcripción",
      ttsLocale: "es-ES",
    },
    ja: {
      micTitle: "音声で質問 (Whisper AI)",
      micStop: "停止して文字起こし",
      ttsOff: "ニューラル音声読み上げ: オフ",
      ttsOn: "ニューラル音声読み上げ: オン",
      genderFemaleTitle: "音声タイプ: 女性（クリックで男性に切替）",
      genderMaleTitle: "音声タイプ: 男性（クリックで女性に切替）",
      genderSwitchedFemale: "🎙️ 女性ボイスに切り替えました。",
      genderSwitchedMale: "🎙️ 男性ボイスに切り替えました。",
      hfOff: "ハンズフリー双方向音声モード（自動聞き取り＆読み上げ）",
      hfOn: "ハンズフリー音声モードを停止",
      hfListening: "🎙️ 聞き取り中...（2.5〜3秒の無音で送信・タップで即送信）",
      hfWaiting: (sec) => `🎙️ 続きを待機中... あと${sec}秒で送信（タップで即送信）`,
      hfContinue: (tail) => `🎙️ 「…${tail}」に続けてどうぞ（タップで即送信）`,
      hfThinking: "🧠 回答を生成中...",
      hfSynthesizing: "✨ ニューラル音声を生成中...",
      hfSpeaking: "🔊 音声再生中 — タップして割り込み質問",
      hfStopBtn: "停止",
      hfIdlePause: "🎧 無音のため一時停止しました — 🎧 で再開。",
      hfFreeDone: "🎧 ハンズフリーを一時停止しました — 🎧 で再開。",
      ttsSwitchedStandardNote: "ℹ️ 本日のスタジオ音声6回を使い切りました — 無制限の標準AI音声へ自動切替しました（VIPは1日100回）。",
      ttsFallbackNote: "ℹ️ 音声サーバー混雑中 — 端末のブラウザ音声に切り替えました。",
      speakBtn: "🔊 聞く",
      stopSpeakBtn: "⏹ 停止",
      recStatus: (sec) => `🎙️ 録音中... 0:${String(sec).padStart(2, "0")} / 0:45`,
      transcribing: "⏳ 音声を文字起こし中...",
      transcribingOffline: "⚡ オフライン音声認識中 (TinyASR WASM)...",
      noMic: "マイクにアクセスできません（ブラウザの許可を確認してください）。",
      emptyVoice: "音声を聞き取れませんでした。もう一度お試しください。",
      sttErr: "音声認識に失敗しました",
      ttsLocale: "ja-JP",
    },
    zh: {
      micTitle: "语音提问 (Whisper AI)",
      micStop: "停止并识别",
      ttsOff: "神经网络语音播报: 关闭",
      ttsOn: "神经网络语音播报: 开启",
      genderFemaleTitle: "播报音色：女声（点击切换男声）",
      genderMaleTitle: "播报音色：男声（点击切换女声）",
      genderSwitchedFemale: "🎙️ 已切换为女声播报。",
      genderSwitchedMale: "🎙️ 已切换为男声播报。",
      hfOff: "免提双向语音对话模式（自动收音与播报）",
      hfOn: "停止免提双向语音模式",
      hfListening: "🎙️ 免提收音中...（停顿 2.5–3 秒发送 · 点击立即发送）",
      hfWaiting: (sec) => `🎙️ 等待继续说话... ${sec} 秒后发送（点击立即发送）`,
      hfContinue: (tail) => `🎙️ 已听到「…${tail}」— 请继续说（点击立即发送）`,
      hfThinking: "🧠 AI 思考中...",
      hfSynthesizing: "✨ 正在合成自然语音...",
      hfSpeaking: "🔊 AI 语音播报中 — 点击打断并继续提问",
      hfStopBtn: "停止",
      hfIdlePause: "🎧 检测到静音已暂停 — 点击 🎧 继续。",
      hfFreeDone: "🎧 免提模式已暂停 — 点击 🎧 继续。",
      ttsSwitchedStandardNote: "ℹ️ 今日 6 次演播室级语音已用完 — 已自动切换为不限量标准 AI 语音（VIP 每日 100 次演播室语音）。",
      ttsFallbackNote: "ℹ️ 语音服务暂时繁忙 — 已切换浏览器语音。",
      speakBtn: "🔊 收听",
      stopSpeakBtn: "⏹ 停止",
      recStatus: (sec) => `🎙️ 正在录音... 0:${String(sec).padStart(2, "0")} / 0:45`,
      transcribing: "⏳ 正在识别语音...",
      transcribingOffline: "⚡ 正在 100% 离线识别 (TinyASR WASM)...",
      noMic: "无法访问麦克风，请检查浏览器权限。",
      emptyVoice: "未识别到清晰语音，请靠近麦克风重试。",
      sttErr: "语音识别失败",
      ttsLocale: "zh-CN",
    },
    ar: {
      micTitle: "اسأل بالصوت (Whisper AI)",
      micStop: "إيقاف وتحويل النص",
      ttsOff: "القراءة الصوتية العصبية: متوقفة",
      ttsOn: "القراءة الصوتية العصبية: مفعّلة",
      genderFemaleTitle: "نوع الصوت: أنثى (اضغط للتبديل إلى ذكر)",
      genderMaleTitle: "نوع الصوت: ذكر (اضغط للتبديل إلى أنثى)",
      genderSwitchedFemale: "🎙️ تم التبديل إلى الصوت النسائي.",
      genderSwitchedMale: "🎙️ تم التبديل إلى الصوت الرجالي.",
      hfOff: "وضع المحادثة الصوتية الحرة (استماع ورد تلقائي)",
      hfOn: "إيقاف وضع المحادثة الصوتية الحرة",
      hfListening: "🎙️ جارٍ الاستماع... (توقف 2.5–3 ثوانٍ للإرسال · اضغط للإرسال فوراً)",
      hfWaiting: (sec) => `🎙️ بانتظار إكمال حديثك... الإرسال خلال ${sec}ث (اضغط للإرسال)`,
      hfContinue: (tail) => `🎙️ تم التقاط «...${tail}» — أكمل حديثك (اضغط للإرسال)`,
      hfThinking: "🧠 المعلم الذكي يفكر...",
      hfSynthesizing: "✨ جارٍ توليد الصوت العصبي...",
      hfSpeaking: "🔊 جارٍ القراءة الصوتية — اضغط للمقاطعة وطرح سؤال جديد",
      hfStopBtn: "إيقاف",
      hfIdlePause: "🎧 تم الإيقاف المؤقت عند الصمت — اضغط 🎧 للمتابعة.",
      hfFreeDone: "🎧 تم إيقاف المحادثة الصوتية — اضغط 🎧 للمتابعة.",
      ttsSwitchedStandardNote: "ℹ️ استنفدت جولات الصوت الاستوديوي الست اليوم — تم التحويل تلقائياً لصوت الذكاء الاصطناعي القياسي غير المحدود (VIP: 100/يوم).",
      ttsFallbackNote: "ℹ️ خادم الصوت مشغول مؤقتاً — تم التحويل لصوت المتصفح.",
      speakBtn: "🔊 استمع",
      stopSpeakBtn: "⏹ إيقاف",
      recStatus: (sec) => `🎙️ جارٍ التسجيل... 0:${String(sec).padStart(2, "0")} / 0:45`,
      transcribing: "⏳ جارٍ تحويل الصوت إلى نص...",
      transcribingOffline: "⚡ جارٍ التحويل محلياً بدون إنترنت (TinyASR)...",
      noMic: "تعذر الوصول إلى الميكروفون — يرجى التحقق من صلاحيات المتصفح.",
      emptyVoice: "لم يُلتقط صوت واضح — اقترب من الميكروفون وحاول مجدداً.",
      sttErr: "تعذر التعرف على الصوت",
      ttsLocale: "ar-SA",
    },
  };

  function getVoiceText(lang) {
    return VOICE_UI_TEXT[lang] || VOICE_UI_TEXT.en;
  }

  const WEB_VPACK_I18N = {
    vi: {
      pill: "📦 Offline",
      pillReady: "📦 Offline ✓",
      pillTitle: "Quản lý gói Offline cho trình duyệt / iPhone PWA (Ảnh AI, Giọng nói, Công cụ lõi)",
      title: "📦 Trạm Offline (Trình duyệt / iPhone PWA)",
      visTitle: "📷 AI Chẩn đoán Ảnh Offline (ONNX · ~10.5 MB)",
      visEmpty: "Tải 1 lần để nhận diện 6 hiện trạng bể XLNT (bọt trắng, Nocardia, bùn nổi, kỵ khí H₂S...) 100% không cần mạng trên iPhone/Web.",
      visReady: "Đã lưu mô hình Ảnh AI (~10.5 MB). Mất mạng vẫn bấm 📷 chụp/gửi 1–6 ảnh chẩn đoán ngay lập tức.",
      visDl: "⬇️ Tải AI Ảnh Offline (~10.5 MB)",
      visDownloading: (pct) => `⏳ Đang tải AI Ảnh ${pct}%...`,
      voiceTitle: "🎙️ Giọng nói Offline (TinyASR WASM)",
      coreTitle: "🧮 Lưu sẵn Công cụ Lõi Offline (~2 MB)",
      coreEmpty: "Lưu trước Trang chủ, Study Pack, Máy tính SVI/QCVN, Cẩm nang & 438 thẻ KB vào iPhone trước khi xuống hầm/trạm mất sóng.",
      coreReady: "Đã lưu sẵn Trang chủ, Study Pack, Máy tính & Cẩm nang trên máy — bật Chế độ Máy bay vẫn mở được!",
      coreDl: "⚡ Lưu sẵn để dùng Offline",
      coreDownloading: (pct) => `⏳ Đang lưu trang lõi ${pct}%...`,
      trayOfflineRun: "⚡ Chẩn đoán Offline ngay",
      trayOfflineGet: "⬇️ Bật Ảnh Offline",
      descEmpty: (nm, mb) => `Tải gói ${nm} (~${mb} MB, Apache-2.0) 1 lần vào trình duyệt / iPhone PWA — đọc câu hỏi 100% không cần mạng tại hầm bơm hoặc nhà máy.`,
      descReady: (nm, mb) => `Đã lưu sẵn ${nm} (${mb} MB) trên thiết bị. Khi mất mạng hoặc rớt sóng, bấm 🎙️ sẽ tự nhận diện 100% Offline.`,
      dlBtn: (mb) => `⬇️ Tải Giọng nói (~${mb} MB)`,
      downloading: (pct, l, t) => `⏳ Đang tải ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ Đang giải nén & lưu bộ nhớ đệm...",
      readyBadge: "✅ Sẵn sàng Offline",
      delBtn: "🗑️ Xóa",
      needNet: "⚠️ Cần kết nối mạng ngắn 1 lần để tải gói Offline về máy.",
      unsupported: "Trình duyệt này chưa hỗ trợ WebAssembly / CacheStorage cho gói Offline.",
      missingPrompt: (nm, mb) => `Chưa tải gói giọng nói Offline (${nm} · ~${mb} MB) — kết nối mạng rồi bấm nút tải ngay bên trên.`,
    },
    en: {
      pill: "📦 Offline",
      pillReady: "📦 Offline ✓",
      pillTitle: "Manage Offline Packs for Browser / iPhone PWA (Photo AI, Voice STT, Core Tools)",
      title: "📦 Offline Hub (Browser / iPhone PWA)",
      visTitle: "📷 Offline Photo Vision AI (ONNX · ~10.5 MB)",
      visEmpty: "Download once to screen 6 basin states (white foam, Nocardia, rising sludge, septic H₂S...) 100% offline on iPhone/Web.",
      visReady: "Offline Photo AI cached (~10.5 MB). Tap 📷 anytime without signal to diagnose 1–6 plant photos locally.",
      visDl: "⬇️ Download Photo AI (~10.5 MB)",
      visDownloading: (pct) => `⏳ Downloading Photo AI ${pct}%...`,
      voiceTitle: "🎙️ Offline Voice STT (TinyASR WASM)",
      coreTitle: "🧮 Pre-cache Core Offline Tools (~2 MB)",
      coreEmpty: "Save Homepage, Study Pack, SVI Calculator, Guides & 438 KB cards to your iPhone before entering zero-signal basements.",
      coreReady: "Core pages (Study Pack, SVI Calculator, Guides & Aerotank Lab) cached — ready for Airplane Mode!",
      coreDl: "⚡ Save Core Tools Offline",
      coreDownloading: (pct) => `⏳ Caching core pages ${pct}%...`,
      trayOfflineRun: "⚡ Diagnose Offline",
      trayOfflineGet: "⬇️ Enable Offline Vision",
      descEmpty: (nm, mb) => `Download ${nm} (~${mb} MB, Apache-2.0) once into your browser / iPhone PWA for 100% offline speech-to-text in basements & remote plants.`,
      descReady: (nm, mb) => `${nm} (${mb} MB) is cached on this device. Tap 🎙️ anytime offline for local speech recognition.`,
      dlBtn: (mb) => `⬇️ Download Voice (~${mb} MB)`,
      downloading: (pct, l, t) => `⏳ Downloading ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ Unpacking & saving to CacheStorage...",
      readyBadge: "✅ Offline Ready",
      delBtn: "🗑️ Remove",
      needNet: "⚠️ Connect briefly to download the offline pack once.",
      unsupported: "This browser does not support WebAssembly / CacheStorage for offline packs.",
      missingPrompt: (nm, mb) => `Offline Voice pack (${nm} · ~${mb} MB) not cached yet — tap Download above when online.`,
    },
    es: {
      pill: "📦 Offline",
      pillReady: "📦 Offline ✓",
      pillTitle: "Gestionar paquetes Offline (IA de Fotos, Voz STT y Herramientas)",
      title: "📦 Centro Offline (Navegador / iPhone PWA)",
      visTitle: "📷 IA de Diagnóstico de Fotos Offline (~10.5 MB)",
      visEmpty: "Descarga una vez para diagnosticar 6 estados del reactor (espuma, Nocardia, lodo flotante, H₂S) 100% sin señal.",
      visReady: "IA de Fotos Offline lista (~10.5 MB). Toca 📷 sin internet para analizar 1–6 fotos localmente.",
      visDl: "⬇️ Descargar IA Fotos (~10.5 MB)",
      visDownloading: (pct) => `⏳ Descargando IA Fotos ${pct}%...`,
      voiceTitle: "🎙️ Voz Offline (TinyASR WASM)",
      coreTitle: "🧮 Guardar Herramientas Clave Offline (~2 MB)",
      coreEmpty: "Guarda Inicio, Study Pack, Calculadora SVI y Guías antes de entrar a planta sin señal.",
      coreReady: "Páginas clave guardadas en caché — listas en Modo Avión.",
      coreDl: "⚡ Guardar herramientas Offline",
      coreDownloading: (pct) => `⏳ Guardando ${pct}%...`,
      trayOfflineRun: "⚡ Diagnosticar Offline",
      trayOfflineGet: "⬇️ Activar Fotos Offline",
      descEmpty: (nm, mb) => `Descarga ${nm} (~${mb} MB) una vez en tu navegador / PWA para transcribir 100% sin internet en planta.`,
      descReady: (nm, mb) => `${nm} (${mb} MB) guardado en este dispositivo. Toca 🎙️ sin señal para dictar Offline.`,
      dlBtn: (mb) => `⬇️ Descargar Voz (~${mb} MB)`,
      downloading: (pct, l, t) => `⏳ Descargando ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ Descomprimiendo y guardando...",
      readyBadge: "✅ Listo Offline",
      delBtn: "🗑️ Borrar",
      needNet: "⚠️ Conéctate brevemente una vez para descargar el paquete Offline.",
      unsupported: "Este navegador no admite WebAssembly / CacheStorage.",
      missingPrompt: (nm, mb) => `Falta el paquete Offline (${nm} · ~${mb} MB) — descárgalo arriba al tener red.`,
    },
    ja: {
      pill: "📦 オフライン",
      pillReady: "📦 オフライン ✓",
      pillTitle: "オフライン機能管理（写真AI・音声STT・主要ツール）",
      title: "📦 オフラインパック (ブラウザ / iPhone PWA)",
      visTitle: "📷 オフライン写真診断 AI (ONNX・約10.5 MB)",
      visEmpty: "一度保存すれば圏外でも 6 種の槽状態（白泡・ノカルジア・汚泥浮上・腐敗等）を端末内で診断できます。",
      visReady: "写真診断 AI 保存済み（約10.5 MB）。圏外でも 📷 から 1〜6 枚を即座に診断できます。",
      visDl: "⬇️ 写真 AI を保存（約10.5 MB）",
      visDownloading: (pct) => `⏳ 写真 AI を保存中 ${pct}%...`,
      voiceTitle: "🎙️ オフライン音声認識 (TinyASR WASM)",
      coreTitle: "🧮 主要ツールを事前保存（約2 MB）",
      coreEmpty: "圏外の現場へ入る前にホーム・試験対策・SVI計算・ガイドを事前キャッシュします。",
      coreReady: "主要ページを保存済み — 機内モードでも開けます！",
      coreDl: "⚡ 主要ツールを保存",
      coreDownloading: (pct) => `⏳ キャッシュ中 ${pct}%...`,
      trayOfflineRun: "⚡ オフライン診断",
      trayOfflineGet: "⬇️ 写真オフラインを有効化",
      descEmpty: (nm, mb) => `${nm}（約${mb} MB）を一度ダウンロードすると、地下ポンプ室や圏外でも 100% オフライン音声入力が使えます。`,
      descReady: (nm, mb) => `${nm}（${mb} MB）を保存済みです。圏外でも 🎙️ からそのまま音声質問できます。`,
      dlBtn: (mb) => `⬇️ 音声パックを保存（約${mb} MB）`,
      downloading: (pct, l, t) => `⏳ ダウンロード中 ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ 展開してキャッシュ保存中...",
      readyBadge: "✅ オフライン準備完了",
      delBtn: "🗑️ 削除",
      needNet: "⚠️ 初回ダウンロードには一時的なネット接続が必要です。",
      unsupported: "このブラウザはオフライン WASM パックに未対応です。",
      missingPrompt: (nm, mb) => `オフライン音声パック（${nm}・約${mb} MB）が未保存です。オンライン時に上から取得してください。`,
    },
    zh: {
      pill: "📦 离线包",
      pillReady: "📦 离线包 ✓",
      pillTitle: "管理浏览器 / iPhone PWA 离线包（AI 照片识病、离线语音、核心工具）",
      title: "📦 离线中心（浏览器 / iPhone PWA）",
      visTitle: "📷 离线照片诊断 AI（ONNX · 约 10.5 MB）",
      visEmpty: "下载一次即可在 iPhone/浏览器 100% 离线识别 6 类水池工况（白泡、诺卡氏菌、浮泥、发黑厌氧等）。",
      visReady: "已缓存离线照片 AI（约 10.5 MB）。无网时点 📷 即可本地诊断 1–6 张现场照片。",
      visDl: "⬇️ 下载离线照片 AI（约 10.5 MB）",
      visDownloading: (pct) => `⏳ 正在下载照片 AI ${pct}%...`,
      voiceTitle: "🎙️ 离线语音识别 (TinyASR WASM)",
      coreTitle: "🧮 预存核心离线工具（约 2 MB）",
      coreEmpty: "进入无信号泵房前一键缓存首页、备考题库、SVI 计算器与排查手册。",
      coreReady: "核心页面已缓存 — 开启飞行模式也能正常使用！",
      coreDl: "⚡ 一键缓存核心工具",
      coreDownloading: (pct) => `⏳ 正在缓存 ${pct}%...`,
      trayOfflineRun: "⚡ 立即离线诊断",
      trayOfflineGet: "⬇️ 开启离线识图",
      descEmpty: (nm, mb) => `下载一次 ${nm}（约 ${mb} MB）到浏览器缓存，断网或在地下泵房也能 100% 离线语音提问。`,
      descReady: (nm, mb) => `已缓存 ${nm}（${mb} MB）。断网时点击 🎙️ 即可自动本地识别。`,
      dlBtn: (mb) => `⬇️ 下载离线语音（约 ${mb} MB）`,
      downloading: (pct, l, t) => `⏳ 正在下载 ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ 正在解压并写入缓存...",
      readyBadge: "✅ 离线就绪",
      delBtn: "🗑️ 删除",
      needNet: "⚠️ 首次下载离线包需要短暂联网。",
      unsupported: "当前浏览器不支持离线包所需的 WebAssembly / CacheStorage。",
      missingPrompt: (nm, mb) => `尚未缓存离线语音包（${nm} · 约 ${mb} MB），请在联网后点击上方下载。`,
    },
    ar: {
      pill: "📦 أوفلاين",
      pillReady: "📦 أوفلاين ✓",
      pillTitle: "إدارة حزم الأوفلاين (تشخيص الصور، الصوت، والأدوات الأساسية)",
      title: "📦 مركز الأوفلاين (المتصفح / iPhone PWA)",
      visTitle: "📷 تشخيص الصور أوفلاين (ONNX · ~10.5 MB)",
      visEmpty: "نزّل النموذج مرة واحدة لتشخيص 6 حالات لحوض المعالجة (رغوة، نوكارديا، طفو الحمأة، H₂S) بدون إنترنت.",
      visReady: "نموذج تشخيص الصور محفوظ (~10.5 MB). اضغط 📷 بدون إنترنت لفحص 1–6 صور محلياً.",
      visDl: "⬇️ تنزيل تشخيص الصور (~10.5 MB)",
      visDownloading: (pct) => `⏳ جارٍ تنزيل نموذج الصور ${pct}%...`,
      voiceTitle: "🎙️ تحويل الصوت أوفلاين (TinyASR)",
      coreTitle: "🧮 حفظ الأدوات الأساسية أوفلاين (~2 MB)",
      coreEmpty: "احفظ الصفحة الرئيسية وحزمة الدراسة وحاسبة SVI والأدلة قبل دخول المواقع بدون تغطية.",
      coreReady: "تم حفظ الصفحات الأساسية — جاهزة في وضع الطيران!",
      coreDl: "⚡ حفظ الأدوات أوفلاين",
      coreDownloading: (pct) => `⏳ جارٍ الحفظ ${pct}%...`,
      trayOfflineRun: "⚡ فحص أوفلاين الآن",
      trayOfflineGet: "⬇️ تفعيل صور أوفلاين",
      descEmpty: (nm, mb) => `نزّل حزمة ${nm} (~${mb} MB) مرة واحدة داخل المتصفح للتحدث 100% بدون اتصال في المحطة.`,
      descReady: (nm, mb) => `تم حفظ ${nm} (${mb} MB) على جهازك. اضغط 🎙️ في أي وقت بدون إنترنت.`,
      dlBtn: (mb) => `⬇️ تنزيل الصوت (~${mb} MB)`,
      downloading: (pct, l, t) => `⏳ جارٍ التنزيل ${pct}% (${l}/${t} MB)...`,
      unpacking: "⏳ جارٍ فك الضغط والحفظ...",
      readyBadge: "✅ جاهز بدون إنترنت",
      delBtn: "🗑️ حذف",
      needNet: "⚠️ يلزم اتصال قصير بالإنترنت لتنزيل الحزمة مرة واحدة.",
      unsupported: "المتصفح لا يدعم WebAssembly / CacheStorage.",
      missingPrompt: (nm, mb) => `حزمة الصوت المحلية (${nm} · ~${mb} MB) غير محفوظة بعد — نزّلها أعلاه عند توفر الاتصال.`,
    },
  };

  function pickRecorderMime() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") return "";
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4;codecs=mp4a.40.2",
      "audio/mp4",
      "audio/ogg;codecs=opus",
    ];
    return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";
  }

  function encodeWav16kMono(samples, inputRate) {
    const targetRate = 16000;
    const ratio = inputRate / targetRate;
    const outLen = Math.max(1, Math.floor(samples.length / ratio));
    const buf = new ArrayBuffer(44 + outLen * 2);
    const view = new DataView(buf);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + outLen * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, outLen * 2, true);
    let offset = 44;
    for (let i = 0; i < outLen; i++) {
      const pos = i * ratio;
      const idx = Math.floor(pos);
      const frac = pos - idx;
      const s0 = samples[idx] || 0;
      const s1 = samples[Math.min(samples.length - 1, idx + 1)] || s0;
      const s = Math.max(-1, Math.min(1, s0 + (s1 - s0) * frac));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Blob([buf], { type: "audio/wav" });
  }

  async function prepareWhisperBlob(blob, mimeType, forceWav) {
    if (!forceWav && /webm|ogg/i.test(mimeType || blob.type || "") && blob.size <= 1200000) {
      return { blob, mime: mimeType || blob.type || "audio/webm" };
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return { blob, mime: mimeType || blob.type || "audio/mp4" };
    let actx = null;
    try {
      actx = new AudioCtx();
      const arr = await blob.arrayBuffer();
      const decoded = await actx.decodeAudioData(arr);
      const len = decoded.length;
      const mono = new Float32Array(len);
      const chCount = decoded.numberOfChannels || 1;
      for (let c = 0; c < chCount; c++) {
        const chData = decoded.getChannelData(c);
        for (let i = 0; i < len; i++) mono[i] += chData[i] / chCount;
      }
      const wavBlob = encodeWav16kMono(mono, decoded.sampleRate || 44100);
      if (wavBlob.size <= 1550000) {
        return { blob: wavBlob, mime: "audio/wav" };
      }
    } catch (_) {
    } finally {
      if (actx && typeof actx.close === "function") {
        try { await actx.close(); } catch (_) {}
      }
    }
    return { blob, mime: mimeType || blob.type || "audio/mp4" };
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const s = String(reader.result || "");
        const idx = s.indexOf(",");
        resolve(idx >= 0 ? s.slice(idx + 1) : s);
      };
      reader.onerror = () => reject(reader.error || new Error("FileReader failed"));
      reader.readAsDataURL(blob);
    });
  }

  function toSpeakableText(rawMd, lang, maxChars = 3200) {
    let s = String(rawMd || "");
    // Trim trailing References / Nguồn tham khảo lists so TTS stays focused on engineering explanation
    s = s.replace(/\n+(?:\*\*|#{1,4}\s*)?(?:Nguồn tham khảo|References|Referencias|参考文献|参考资料|المراجع)[:\s\S]*$/i, "");
    s = s.replace(/```[\s\S]*?```/g, " ");
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
    s = s.replace(/`([^`]+)`/g, "$1");
    // Preserve natural pauses across headings & bullet lists before flattening whitespace
    s = s
      .replace(/^\s*[-•·*]\s+/gm, "")
      .replace(/[*_#>]/g, " ")
      .replace(/[ \t]+(?=\r?\n)/g, "")
      .replace(/([^\n.!?。！？:;])\r?\n+/g, "$1. ")
      .replace(/\r?\n+/g, " ");
    const isVi = lang === "vi";
    s = s
      .replace(/m³\/ngày|m3\/ngày|m³\/d|m3\/d/gi, isVi ? " mét khối mỗi ngày " : " cubic meters per day ")
      .replace(/m³|m3/gi, isVi ? " mét khối " : " cubic meters ")
      .replace(/m²|m2/gi, isVi ? " mét vuông " : " square meters ")
      .replace(/mg\/L/gi, isVi ? " miligam trên lít " : " milligrams per liter ")
      .replace(/NO₃⁻|NO3-/g, isVi ? " nitrat " : " nitrate ")
      .replace(/NH₄⁺|NH4\+/g, isVi ? " amoni " : " ammonium ")
      .replace(/O₂/g, " oxy ")
      .replace(/CH₄/g, isVi ? " mêtan " : " methane ")
      .replace(/CO₂/g, " CO2 ")
      .replace(/≈/g, isVi ? " xấp xỉ " : " approximately ")
      .replace(/≥/g, isVi ? " lớn hơn hoặc bằng " : " greater than or equal to ")
      .replace(/≤/g, isVi ? " nhỏ hơn hoặc bằng " : " less than or equal to ")
      .replace(/[•·|→←↗⚡🧪🫧🔥📍⚠️✅❌🛡️💊👁️⚖️🩺]+/g, ", ")
      .replace(/\.\s*,/g, ".")
      .replace(/,\s*,+/g, ",")
      .replace(/\s+/g, " ")
      .trim();
    const limit = Math.max(400, Number(maxChars) || 3200);
    if (s.length > limit) {
      const cut = s.slice(0, limit);
      const endPunc = Math.max(
        cut.lastIndexOf(". "),
        cut.lastIndexOf("! "),
        cut.lastIndexOf("? "),
        cut.lastIndexOf("。"),
        cut.lastIndexOf("！"),
        cut.lastIndexOf("？")
      );
      s = endPunc > Math.floor(limit * 0.45) ? cut.slice(0, endPunc + 1).trim() : cut.trim();
    }
    return s;
  }

  function splitSpeakableChunks(spoken, chunkLimit = 580, maxChunks = 5) {
    const clean = String(spoken || "").trim();
    if (!clean) return [];
    if (clean.length <= chunkLimit) return [clean];
    const sentences = [];
    let start = 0;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const isCjkEnd = ch === "。" || ch === "！" || ch === "？";
      const isAsciiEnd = ch === "." || ch === "!" || ch === "?";
      if (!isCjkEnd && !isAsciiEnd) continue;
      if (isAsciiEnd) {
        const next = clean[i + 1] || "";
        if (next && !/\s/.test(next)) continue; // keep decimals (7.14) and domains intact
        if (ch === ".") {
          const prevSlice = clean.slice(Math.max(start, i - 3), i);
          if (/^(?:^|\s)\d{1,2}$/.test(prevSlice)) continue; // keep list prefixes ("1. ", "2. ", "10. ") attached
        }
      }
      const part = clean.slice(start, i + 1).trim();
      if (part) sentences.push(part);
      start = i + 1;
      while (start < clean.length && /\s/.test(clean[start])) start++;
      i = start - 1;
    }
    if (start < clean.length) {
      const tail = clean.slice(start).trim();
      if (tail) sentences.push(tail);
    }
    if (!sentences.length) sentences.push(clean);
    const chunks = [];
    let cur = "";
    const pushCur = () => {
      if (cur.trim()) chunks.push(cur.trim());
      cur = "";
    };
    for (const rawSent of sentences) {
      let sent = rawSent;
      while (sent.length > 700) {
        const slice = sent.slice(0, 680);
        const cutIdx = Math.max(slice.lastIndexOf(", "), slice.lastIndexOf("; "), slice.lastIndexOf(" "));
        const splitAt = cutIdx > 240 ? cutIdx + 1 : 680;
        if (cur) pushCur();
        chunks.push(sent.slice(0, splitAt).trim());
        sent = sent.slice(splitAt).trim();
      }
      if (!sent) continue;
      if (!cur) {
        cur = sent;
      } else if (cur.length + 1 + sent.length <= chunkLimit) {
        cur = `${cur} ${sent}`;
      } else {
        pushCur();
        cur = sent;
      }
    }
    pushCur();
    if (chunks.length > 1) {
      const last = chunks[chunks.length - 1];
      const prev = chunks[chunks.length - 2];
      if (last.length < 48 && prev.length + 1 + last.length <= 700) {
        chunks[chunks.length - 2] = `${prev} ${last}`;
        chunks.pop();
      }
    }
    return chunks.slice(0, maxChunks);
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const LATEX_SYMS = {
    times: "×",
    div: "÷",
    cdot: "·",
    ast: "*",
    pm: "±",
    mp: "∓",
    approx: "≈",
    sim: "~",
    simeq: "≃",
    cong: "≅",
    equiv: "≡",
    neq: "≠",
    ne: "≠",
    leq: "≤",
    le: "≤",
    leqslant: "≤",
    geq: "≥",
    ge: "≥",
    geqslant: "≥",
    ll: "≪",
    gg: "≫",
    propto: "∝",
    infty: "∞",
    rightarrow: "→",
    to: "→",
    longrightarrow: "→",
    leftarrow: "←",
    leftrightarrow: "↔",
    rightleftharpoons: "⇌",
    Rightarrow: "⇒",
    implies: "⇒",
    uparrow: "↑",
    downarrow: "↓",
    circ: "°",
    degree: "°",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    Delta: "Δ",
    epsilon: "ε",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    Theta: "Θ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    Sigma: "Σ",
    tau: "τ",
    phi: "φ",
    varphi: "φ",
    Phi: "Φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Omega: "Ω",
    sum: "∑",
    prod: "∏",
    int: "∫",
    partial: "∂",
    nabla: "∇",
    ln: "ln",
    log: "log",
    exp: "exp",
    max: "max",
    min: "min",
    limits: "",
    nolimits: "",
  };

  function readBracedGroup(str, idx) {
    let i = idx;
    while (i < str.length && /\s/.test(str[i])) i++;
    if (i >= str.length) return null;
    if (str[i] === "{") {
      let depth = 1;
      let j = i + 1;
      while (j < str.length && depth > 0) {
        if (str[j] === "\\" && j + 1 < str.length) {
          j += 2;
          continue;
        }
        if (str[j] === "{") depth++;
        else if (str[j] === "}") depth--;
        j++;
      }
      if (depth !== 0) return null;
      return { text: str.slice(i + 1, j - 1), next: j };
    }
    const rest = str.slice(i);
    const m = rest.match(/^(\\[A-Za-z]+|[^\s{}])/);
    if (!m) return null;
    return { text: m[1], next: i + m[1].length };
  }

  function replaceLatexCmd(str, cmdRe, argCount, fn) {
    let out = "";
    let pos = 0;
    cmdRe.lastIndex = 0;
    let m;
    while ((m = cmdRe.exec(str)) !== null) {
      out += str.slice(pos, m.index);
      const cmd = m[1];
      const g1 = readBracedGroup(str, cmdRe.lastIndex);
      if (!g1) {
        out += m[0];
        pos = cmdRe.lastIndex;
        continue;
      }
      if (argCount === 1) {
        out += fn(cmd, g1.text);
        pos = g1.next;
        cmdRe.lastIndex = pos;
      } else {
        const g2 = readBracedGroup(str, g1.next);
        if (!g2) {
          out += m[0];
          pos = cmdRe.lastIndex;
          continue;
        }
        out += fn(cmd, g1.text, g2.text);
        pos = g2.next;
        cmdRe.lastIndex = pos;
      }
    }
    return out + str.slice(pos);
  }

  function formatMathExpr(expr, sharedStash) {
    const isRoot = !sharedStash;
    const stash = sharedStash || [];
    const put = (html) => {
      const id = stash.length;
      stash.push(html);
      return `\u0001M${id}\u0001`;
    };

    let s = String(expr || "");
    if (isRoot) s = s.replace(/[\u0000\u0001]/g, "");
    s = s
      .replace(/\\begin\{(?:aligned|align\*?|cases|gather\*?)\}|\\end\{(?:aligned|align\*?|cases|gather\*?)\}/g, "")
      .replace(/\\\\/g, () => put("<br/>"))
      .replace(/&amp;/g, " ");

    // 1. Recursive structures FIRST (while raw braces/text inside arguments are intact)
    s = replaceLatexCmd(s, /\\(dfrac|tfrac|cfrac|frac)\b/g, 2, (_, num, den) => {
      return put(
        `<span class="wt-frac"><span class="wt-frac-num">${formatMathExpr(num, stash)}</span><span class="wt-frac-den">${formatMathExpr(den, stash)}</span></span>`
      );
    });
    s = replaceLatexCmd(s, /\\(sqrt|overline|bar)\b/g, 1, (cmd, arg) => {
      const inner = formatMathExpr(arg, stash);
      if (cmd === "sqrt") return put(`√(${inner})`);
      return put(`<span style="text-decoration:overline">${inner}</span>`);
    });

    // 2. Text wrappers (stashed so literal text inside \text{...} stays untouched by _ / ^ rules)
    s = replaceLatexCmd(s, /\\(text|mathrm|textbf|mathbf|mathit|mathsf|operatorname)\b/g, 1, (cmd, txt) => {
      const clean = txt
        .replace(/\\([%&_$#{}])/g, "$1")
        .replace(/\\(?:quad|qquad|,|;|:|\s)/g, " ");
      return put(cmd === "textbf" || cmd === "mathbf" ? `<strong>${clean}</strong>` : clean);
    });

    // 3. Sizing/delimiters, LaTeX escapes/spacing & symbol lookup
    s = s
      .replace(/\\(?:left|right)\./g, "")
      .replace(/\\(?:left|right|bigl?|Bigl?|biggl?|Biggl?|bigr?|Bigr?|biggr?|Biggr?|displaystyle|textstyle)\b/g, "")
      .replace(/\\([%&_$#{}])/g, "$1")
      .replace(/\\(?:quad|qquad|,|;|:| )/g, " ")
      .replace(/\\!/g, "")
      .replace(/\^\s*\\circ(?![A-Za-z])/g, "°")
      .replace(/\\([A-Za-z]+)(?![A-Za-z])/g, (full, name) => (name in LATEX_SYMS ? LATEX_SYMS[name] : full));

    // 4. Subscripts & superscripts (stashed so HTML tags stay isolated)
    s = s
      .replace(/_\{([^}]+)\}/g, (_, g) => put(`<sub>${formatMathExpr(g, stash)}</sub>`))
      .replace(/\^\{([^}]+)\}/g, (_, g) => put(`<sup>${formatMathExpr(g, stash)}</sup>`))
      .replace(/_([A-Za-z0-9+\-]+)/g, (_, g) => put(`<sub>${g}</sub>`))
      .replace(/\^([A-Za-z0-9+\-]+)/g, (_, g) => put(`<sup>${g}</sup>`));

    if (isRoot) {
      while (/\u0001M\d+\u0001/.test(s)) {
        s = s.replace(/\u0001M(\d+)\u0001/g, (_, idx) => stash[Number(idx)] ?? "");
      }
    }
    return s.replace(/[ \t]{2,}/g, " ").trim();
  }

  function renderRichText(text) {
    const slots = [];
    const stash = (html) => {
      const id = slots.length;
      slots.push(html);
      return `\u0000S${id}\u0000`;
    };

    let out = escapeHtml(String(text || "").replace(/[\u0000\u0001]/g, ""));

    // 1. Protect fenced code blocks & inline code first
    out = out.replace(/```[a-zA-Z0-9_-]*\n?([\s\S]*?)```/g, (_, code) => {
      return stash(`<pre class="wt-code-block">${code.replace(/^\n+|\n+$/g, "")}</pre>`);
    });
    out = out.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${code}</code>`));

    // 2. Display math: $$...$$ and \[...\]
    out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      return stash(`<div class="wt-math-block">${formatMathExpr(expr)}</div>`);
    });
    out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => {
      return stash(`<div class="wt-math-block">${formatMathExpr(expr)}</div>`);
    });

    // 3. Inline math: \(...\) and $...$ (avoid matching currency ranges like $9–$19)
    out = out.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => {
      return stash(`<span class="wt-math">${formatMathExpr(expr)}</span>`);
    });
    out = out.replace(/\$(?!\s)([^$\n]{1,600}?)(?<!\s)\$(?![0-9])/g, (_, expr) => {
      return stash(`<span class="wt-math">${formatMathExpr(expr)}</span>`);
    });

    // 4. Fallback for bare LaTeX commands emitted outside $...$
    if (/\\(?:dfrac|tfrac|cfrac|frac|text|mathrm|sqrt|times|approx|cdot|leq|geq|rightarrow|pm|Delta|mu)\b/.test(out)) {
      out = replaceLatexCmd(out, /\\(dfrac|tfrac|cfrac|frac)\b/g, 2, (_, num, den) => {
        return stash(
          `<span class="wt-frac"><span class="wt-frac-num">${formatMathExpr(num)}</span><span class="wt-frac-den">${formatMathExpr(den)}</span></span>`
        );
      });
      out = replaceLatexCmd(out, /\\(text|mathrm|textbf|mathbf)\b/g, 1, (cmd, txt) => {
        return cmd === "textbf" || cmd === "mathbf" ? `<strong>${txt}</strong>` : txt;
      });
      out = out.replace(/\\([A-Za-z]+)\b/g, (full, name) => (name in LATEX_SYMS ? LATEX_SYMS[name] : full));
    }

    // 5. Render [Label](url) links safely before inline emphasis
    const activeLabFile = String(getActiveFileFn() || "").trim();
    out = out.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|(?:\.\.\/)?simulations\/[^\s)]+|index\.html[^\s)]*)\)/g,
      (_, label, url) => {
        const target = url.startsWith("http") ? url : LAB_PREFIX + url.replace(/^\.\.\//, "");
        const labMatch = target.match(/(?:simulations\/|[?&]lab=)([a-z0-9_]+\.html)/i);
        const linkedFile = labMatch ? labMatch[1] : "";
        if (
          activeLabFile &&
          activeLabFile !== "index.html" &&
          linkedFile &&
          linkedFile.toLowerCase() === activeLabFile.toLowerCase()
        ) {
          return stash(`<span class="wt-self-lab">${label}</span>`);
        }
        if (linkedFile) {
          return stash(`<a href="${target}" data-wt-lab="${escapeHtml(linkedFile)}" target="_blank" rel="noopener">${label}</a>`);
        }
        return stash(`<a href="${target}" target="_blank" rel="noopener">${label}</a>`);
      }
    );

    // 6. Horizontal rules, headings, bullets, bold & italic
    out = out.replace(/^[ \t]*---+[ \t]*$/gm, '<hr class="wt-hr" />');
    out = out.replace(/^[ \t]*#{1,5}\s+(.+)$/gm, '<div class="wt-h">$1</div>');
    out = out.replace(/^[ \t]*[*-]\s+/gm, "• ");
    out = out.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[\s(>])\*([^*\n]+)\*(?=[\s.,;:!?<)]|$)/gm, "$1<em>$2</em>");

    // 7. Restore stashed code/math/link tokens
    out = out.replace(/\u0000S(\d+)\u0000/g, (_, idx) => slots[Number(idx)] ?? "");

    return out;
  }

  async function loadKB() {
    if (kbCache) return kbCache;
    try {
      const res = await fetch(KB_URL);
      if (res.ok) {
        kbCache = await res.json();
        return kbCache;
      }
    } catch (_) {}
    kbCache = { cards: [] };
    return kbCache;
  }

  const PRO_OFFLINE_CACHE_KEY = "wt_study_pack_pro_cache_v1";

  function foldOfflineText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/₃/g, "3").replace(/₂/g, "2").replace(/₄/g, "4")
      .replace(/³/g, "3").replace(/²/g, "2");
  }

  function normalizeOfflineSmallTalk(raw) {
    return foldOfflineText(raw).replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff\u0600-\u06ff\s]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function isOfflineVoiceTestQuery(raw) {
    const f = normalizeOfflineSmallTalk(raw);
    if (!f) return false;
    const tokens = f.split(" ").filter(Boolean);
    if (!tokens.length || tokens.length > 8) return false;
    const strongWords = [
      "alo", "allo", "test", "testing", "mic", "micro", "microphone", "microfono",
      "nghe", "kiem", "prueba", "probando", "check", "テスト", "もしもし", "マイク",
      "测试", "麦克风", "喂", "تجربة", "اختبار", "الو", "ميكروفون"
    ];
    const countWords = [
      "mot", "hai", "ba", "bon", "nam", "one", "two", "three", "four", "five",
      "uno", "dos", "tres", "cuatro", "1", "2", "3", "4", "5", "123", "1234",
      "一", "二", "三", "一二三", "واحد", "اثنين", "ثلاثة"
    ];
    const fillerWords = new Set([
      "alo", "allo", "a", "lo", "hello", "hi", "hey", "hola", "test", "testing", "check",
      "mic", "micro", "microphone", "microfono", "prueba", "probando",
      "kiem", "tra", "nghe", "ro", "duoc", "khong", "chua",
      "mot", "hai", "ba", "bon", "nam", "one", "two", "three", "four", "five",
      "uno", "dos", "tres", "cuatro", "1", "2", "3", "4", "5", "123", "1234",
      "ok", "okay", "u", "um", "o", "oi", "nay", "vang", "da", "la", "sao", "the", "gi", "nhi",
      "ban", "em", "anh", "chi", "nhe", "day", "can", "you", "hear", "me", "de",
      "テスト", "もしもし", "マイク", "こんにちは", "测试", "麦克风", "喂", "你好", "一", "二", "三", "一二三",
      "تجربة", "اختبار", "الو", "مرحبا", "ميكروفون", "واحد", "اثنين", "ثلاثة"
    ]);
    const hasStrong = tokens.some((t) => strongWords.includes(t)) || tokens.every((t) => countWords.includes(t));
    return hasStrong && tokens.every((t) => fillerWords.has(t));
  }

  function isOfflineGreetingQuery(raw) {
    const f = normalizeOfflineSmallTalk(raw);
    if (!f) return false;
    const greets = new Set([
      "chao", "xin chao", "chao ban", "hello", "hi", "hey", "hola", "buenos dias", "buenas tardes",
      "gracias", "thanks", "thank you", "cam on", "ok", "okay",
      "こんにちは", "おはよう", "ありがとう", "もしもし",
      "你好", "您好", "谢谢", "喂",
      "مرحبا", "اهلا", "السلام عليكم", "شكرا"
    ]);
    if (greets.has(f)) return true;
    const words = f.split(" ");
    if (words.length > 6) return false;
    const greetTokens = new Set([
      "chao", "xin", "ban", "em", "anh", "chi", "hello", "hi", "hey", "hola", "buenos", "dias", "buenas", "tardes",
      "nhe", "a", "oi", "thanks", "thank", "you", "gracias", "cam", "on", "ok", "okay",
      "こんにちは", "おはよう", "ありがとう", "你好", "您好", "谢谢", "مرحبا", "اهلا", "السلام", "عليكم", "شكرا"
    ]);
    return words.some((w) => ["chao", "hello", "hi", "hey", "hola", "gracias", "thanks", "cam", "on", "こんにちは", "你好", "谢谢", "مرحبا", "اهلا", "شكرا"].includes(w))
      && words.every((w) => greetTokens.has(w));
  }

  function isOfflineSmallTalkQuery(raw) {
    return isOfflineVoiceTestQuery(raw) || isOfflineGreetingQuery(raw);
  }

  function hashOfflineKey(k) {
    let h = 2166136261;
    const s = String(k || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  const WT_OFFLINE_SYNONYMS = [
    ["bun noi", "rising", "denitrification", "n2", "khu nitrat", "sv30", "120"],
    ["truong no", "bulking", "filamentous", "svi", "sv30", "f/m", "bun hoat tinh"],
    ["do kiem", "alkalinity", "7.14", "nitrat", "nitrification", "ph", "nh4", "caco3"],
    ["lang cat", "grit", "0.3", "0.30", "vortex", "van toc"],
    ["clorin", "chlorine", "javen", "bleach", "naocl", "8.34", "khu trung", "ct", "uv"],
    ["mang mbr", "mbr", "tmp", "fouling", "tac mang", "cip", "0.04"],
    ["mang ro", "ro", "sio2", "silica", "newater", "uf", "tai su dung", "reuse"],
    ["day noi", "buoyancy", "uplift", "be ngam", "underground", "1.2", "aci"],
    ["be lang", "clarifier", "sor", "wor", "mang tran", "ras", "was"],
    ["thoi khi", "aeration", "blower", "diffuser", "vfd", "do", "oxy", "sote"],
    ["thieu khi", "anoxic", "ky khi", "anaerobic", "uasb", "biogas", "ir", "tuan hoan"],
    ["tuyen noi", "daf", "flotation", "dau mo", "fog", "keo tu", "coag"],
    ["ep bun", "dewatering", "sludge", "polymer", "nen bun", "cake"],
    ["qcvn", "tcvn", "qcvn 14", "qcvn 40", "2025", "cot a", "cot b", "effluent", "standard"],
    ["truc doc", "hgl", "thuy luc", "hydraulics", "headloss", "cong trung", "egg", "sewer", "h2s"],
    ["mbbr", "gia the", "media", "sbr", "aerotank", "cas", "hrt", "srt", "mlss"],
  ];

  function loadCachedProCards() {
    try {
      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      if (!proKey) return [];
      const raw = localStorage.getItem(PRO_OFFLINE_CACHE_KEY);
      if (!raw) return [];
      const rec = JSON.parse(raw);
      if (!rec || rec.keyHash !== hashOfflineKey(proKey) || !rec.data) return [];
      const out = [];
      const hb = Array.isArray(rec.data.handbook) ? rec.data.handbook : [];
      for (const m of hb) {
        if (!m || m.proStub) continue;
        const en = m.en || {};
        const vi = m.vi || {};
        if (!en.formula && !vi.formula) continue;
        out.push({
          id: `PRO-${m.id}`,
          title: en.title || vi.title || m.id,
          title_vi: vi.title || en.title || m.id,
          summary: en.intuition || en.trap || "",
          summary_vi: vi.intuition || vi.trap || "",
          constants: [vi.formula || en.formula, vi.trap || en.trap].filter(Boolean).join(" · "),
          lab_url: m.lab ? `simulations/${m.lab}` : "",
          vn_refs: ["Study Pack Pro (Offline VIP Cache)"],
          intl_refs: ["Study Pack Pro (Offline VIP Cache)"],
          tags: [m.tag || "study_pack"],
          isProCache: true,
        });
      }
      const probs = Array.isArray(rec.data.problems) ? rec.data.problems : [];
      for (const p of probs) {
        if (!p || p.proStub) continue;
        const en = p.en || {};
        const vi = p.vi || {};
        out.push({
          id: `TRAP-${p.id}`,
          title: en.title || vi.title || p.id,
          title_vi: vi.title || en.title || p.id,
          summary: `${en.prompt || ""} → ${en.answer || ""}`.trim(),
          summary_vi: `${vi.prompt || ""} → ${vi.answer || ""}`.trim(),
          constants: (vi.steps || en.steps || []).slice(0, 2).join(" | "),
          lab_url: p.lab ? `simulations/${p.lab}` : "",
          vn_refs: ["25 Bẫy Thi Study Pack Pro (Offline)"],
          intl_refs: ["25 Exam Traps Study Pack Pro (Offline)"],
          tags: [p.domain || "exam_trap"],
          isProCache: true,
        });
      }
      return out;
    } catch (_) {
      return [];
    }
  }

  function detectQueryLang(query, uiLang) {
    const raw = String(query || "");
    if (/[\u0600-\u06FF]/.test(raw)) return "ar";
    if (/[\u3040-\u30FF]/.test(raw)) return "ja";
    if (/[\u4E00-\u9FFF]/.test(raw)) {
      return String(uiLang || "").toLowerCase().startsWith("ja") ? "ja" : "zh";
    }
    if (/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(raw)) {
      return "vi";
    }
    const f = foldOfflineText(raw);
    if (/\b(la gi|bao nhieu|cach tinh|tai sao|vi sao|nhu the nao|o dau|nuoc thai|be lang|bun noi|do kiem|thoi khi|khu trung|lang cat|day noi|mang loc|tieu chuan|quy chuan)\b/.test(f)) {
      return "vi";
    }
    if (/[ñ¿¡áéíóú]|\b(agua residual|aguas residuales|por que|como|diferencia|lodo|alcalinidad|tanque|aireacion|desarenador|membrana|norma)\b/i.test(raw)) {
      return "es";
    }
    const u = String(uiLang || "en").toLowerCase().slice(0, 2);
    return ["en", "vi", "es", "ja", "zh", "ar"].includes(u) ? u : "en";
  }

  /* ── Built-in Bilingual Engineering Glossary (Instant crisp answers for "X là gì?" / "What is X?" offline) ── */
  const OFFLINE_GLOSSARY = [
    {
      keys: ["mlss", "mlvss", "mixed liquor", "bun hoat tinh lo lung", "nong do bun"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "MLSS & MLVSS — Nồng độ bùn hoạt tính trong bể sinh học",
        summary: "**MLSS** (Mixed Liquor Suspended Solids) là tổng nồng độ chất rắn lơ lửng (sinh khối vi sinh + chất rắn trơ) trong hỗn hợp nước–bùn ở bể hiếu khí (Aerotank, SBR, MBR). **MLVSS** là phần chất rắn bay hơi (sinh khối vi sinh thực sự hoạt động), thường chiếm **70–80% MLSS**.",
        constants: "CAS / Aerotank: 2.000–4.000 mg/L · SBR: 2.500–4.500 mg/L · MBR (màng lọc): 8.000–12.000 mg/L · Công thức: SVI = SV30 × 1.000 / MLSS; F/M = (Q × BOD) / (V × MLVSS)",
        tip: "MLSS quá cao (>4.500 mg/L ở CAS) gây quá tải bể lắng thứ cấp; quá thấp (<1.500 mg/L) dễ sốc tải và trôi vi khuẩn nitrat hóa.",
      },
      en: {
        title: "MLSS & MLVSS — Mixed Liquor Suspended Solids",
        summary: "**MLSS** is the total suspended solids concentration (biomass + inert solids) inside an aeration basin. **MLVSS** (volatile fraction, typically **70–80% of MLSS**) represents active microorganisms.",
        constants: "CAS: 2,000–4,000 mg/L · SBR: 2,500–4,500 mg/L · MBR: 8,000–12,000 mg/L · SVI = SV30 × 1,000 / MLSS; F/M = (Q × BOD) / (V × MLVSS)",
        tip: "Excess MLSS overloads secondary clarifiers; low MLSS risks washout of slow-growing nitrifiers.",
      },
    },
    {
      keys: ["sv30", "svi", "chi so the tich bun", "lang bun 30 phut"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "SV30 & SVI — Thí nghiệm lắng 30 phút & Chỉ số thể tích bùn",
        summary: "**SV30** (mL/L) là thể tích bùn lắng sau 30 phút trong ống đong 1 lít lấy từ cuối bể hiếu khí. **SVI** (Sludge Volume Index, mL/g) là thể tích (mL) chiếm chỗ của 1 gam bùn khô sau 30 phút lắng — thước đo nhanh nhất khả năng lắng của bùn hoạt tính.",
        constants: "SVI = (SV30 [mL/L] × 1.000) / MLSS [mg/L] · Bùn khỏe: 80–150 mL/g · Bùn già/pin-floc: <70 mL/g · Bulking sợi: >200 mL/g",
        tip: "Luôn giữ cốc đến 120 phút: lắng tốt ở 30p nhưng nổi tảng bọt khí lúc 90–120p là Rising Sludge (khử nitrat N₂), không phải bulking sợi!",
      },
      en: {
        title: "SV30 & SVI — 30-Min Settling Test & Sludge Volume Index",
        summary: "**SV30** (mL/L) is settled sludge volume after 30 min in a 1-L cylinder. **SVI** (mL/g) is the volume occupied by 1 g of dry sludge — the primary daily indicator of floc settling health.",
        constants: "SVI = (SV30 × 1,000) / MLSS · Healthy: 80–150 mL/g · Pin-floc/old: <70 mL/g · Filamentous bulking: >200 mL/g",
        tip: "Keep the jar to 120 min: floating clumps with gas bubbles indicate denitrification Rising Sludge (N₂), not bulking.",
      },
    },
    {
      keys: ["bod", "bod5", "cod", "ty le bod/cod", "nhu cau oxy"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "BOD₅ & COD — Nhu cầu oxy sinh hóa và hóa học",
        summary: "**BOD₅** (mg/L) là lượng oxy vi sinh vật tiêu thụ để phân hủy chất hữu cơ dễ phân hủy sinh học trong 5 ngày ở 20°C. **COD** (mg/L) là tổng oxy cần để oxy hóa hóa học cả chất hữu cơ dễ và khó phân hủy (luôn có **COD ≥ BOD₅**).",
        constants: "Tỷ lệ BOD₅/COD ≥ 0,5: rất dễ xử lý sinh học (nước thải sinh hoạt) · 0,3–0,5: xử lý sinh học tốt · <0,3: cần tiền xử lý hóa lý (keo tụ/DAF/AOP/kỵ khí)",
        tip: "Nước thải sinh hoạt điển hình: BOD₅ 150–300 mg/L, COD 300–600 mg/L.",
      },
      en: {
        title: "BOD₅ & COD — Biochemical & Chemical Oxygen Demand",
        summary: "**BOD₅** measures biodegradable organic matter consumed by microbes over 5 days at 20°C. **COD** oxidizes both biodegradable and refractory organics chemically (**COD ≥ BOD₅**).",
        constants: "BOD₅/COD ≥ 0.5: readily biodegradable · 0.3–0.5: treatable biologically · <0.3: needs physico-chemical pretreatment (Coag/DAF/AOP)",
        tip: "Typical municipal sewage: BOD₅ 150–300 mg/L, COD 300–600 mg/L.",
      },
    },
    {
      keys: ["hrt", "thoi gian luu thuy luc", "retention time"],
      lab_url: "",
      vi: {
        title: "HRT — Thời gian lưu thủy lực (Hydraulic Retention Time)",
        summary: "**HRT** là thời gian trung bình nước thải lưu lại trong một bể xử lý. Lưu ý: khi tính kích thước bể luôn kiểm tra HRT theo **lưu lượng trung bình Q_avg** và **lưu lượng giờ cao điểm Q_peak**.",
        constants: "HRT (giờ) = V (m³) / Q (m³/h) · Bể điều hòa EQ: 4–8h · Anoxic: 1,5–3h · Aerotank CAS: 4–8h · MBBR: 3–5h · Lắng thứ cấp: 2–4h · Khử trùng Cl₂: ≥30p (Q_avg) / ≥15p (Q_peak)",
        tip: "Đừng nhầm HRT (thời gian lưu nước, tính bằng giờ) với SRT (tuổi bùn, tính bằng ngày)!",
      },
      en: {
        title: "HRT — Hydraulic Retention Time",
        summary: "**HRT** is the average time water remains inside a treatment basin (**HRT = V / Q**). Always check both Q_avg and Q_peak.",
        constants: "EQ: 4–8 h · Anoxic: 1.5–3 h · CAS: 4–8 h · MBBR: 3–5 h · Secondary Clarifier: 2–4 h · Cl₂ Contact: ≥30 min avg / ≥15 min peak",
        tip: "Never confuse HRT (water residence in hours) with SRT (sludge age in days).",
      },
    },
    {
      keys: ["srt", "mcrt", "tuoi bun", "sludge age", "sludge retention"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "SRT / MCRT — Tuổi bùn (Thời gian lưu bùn sinh học)",
        summary: "**SRT** (Solids Retention Time, ngày) là thời gian trung bình bùn vi sinh tồn tại trong hệ thống trước khi bị xả bỏ (WAS). SRT là **thông số điều khiển quan trọng nhất** quyết định hệ có nitrat hóa (khử NH₄⁺) được hay không.",
        constants: "SRT = Tổng lượng bùn trong bể (kg) / Lượng bùn xả & trôi ra mỗi ngày (kg/ngày) · Khử BOD đơn thuần: 3–5 ngày · Nitrat hóa (khử NH₄⁺): ≥8–15 ngày (20–25°C) · MBR: 15–30 ngày",
        tip: "Xả bùn dư (WAS) nhiều quá làm tụt SRT → mất nitrat hóa; xả ít quá làm SRT quá dài → bùn già, bọt nâu Nocardia, bùn nổi N₂.",
      },
      en: {
        title: "SRT / MCRT — Solids Retention Time (Sludge Age)",
        summary: "**SRT** (days) is the average residence time of biomass in the biological system, controlled directly by WAS wasting rate.",
        constants: "BOD removal only: 3–5 d · Full Nitrification: 8–15 d (warm) / 15–20 d (cold) · MBR: 15–30 d",
        tip: "Over-wasting drops SRT and washes out nitrifiers; under-wasting ages sludge and triggers Nocardia foam or rising sludge.",
      },
    },
    {
      keys: ["f/m", "fm", "ty so f/m", "food to microorganism"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "Tỷ số F/M — Tải trọng thức ăn trên vi sinh vật",
        summary: "**F/M** (Food-to-Microorganism ratio) đo lượng chất hữu cơ (BOD₅) cấp vào mỗi ngày trên 1 kg sinh khối hoạt tính (MLVSS) trong bể hiếu khí.",
        constants: "F/M = (Q × BOD₅) / (V × MLVSS) [kg BOD/kg MLVSS·ngày] · CAS chuẩn: 0,20–0,40 · Khí kéo dài (Extended Aeration): 0,05–0,15 · Nguy cơ bulking: >0,60",
        tip: "F/M quá cao → bông bùn trẻ phân tán, bọt trắng; F/M quá thấp → bùn già, pin-floc, bọt nâu đậm.",
      },
      en: {
        title: "F/M Ratio — Food-to-Microorganism Loading",
        summary: "**F/M** compares daily organic food (BOD₅) entering the reactor against active biomass (MLVSS).",
        constants: "F/M = (Q × BOD₅) / (V × MLVSS) · Conventional CAS: 0.20–0.40 d⁻¹ · Extended Aeration: 0.05–0.15 d⁻¹ · Bulking risk: >0.60",
        tip: "High F/M creates billowy white foam & dispersed floc; low F/M causes pin-floc and dark brown old-sludge foam.",
      },
    },
    {
      keys: ["do kiem", "alkalinity", "7.14", "tut ph", "nitrat hoa", "nitrification"],
      lab_url: "simulations/alkalinity_nitrification_lab.html",
      vi: {
        title: "Quy tắc 7,14 Độ kiềm & Quá trình Nitrat hóa",
        summary: "Mỗi **1 mg/L NH₄⁺-N** bị oxy hóa thành NO₃⁻ tiêu thụ tới **7,14 mg/L độ kiềm CaCO₃** (giải phóng ion H⁺). Nếu độ kiềm đầu vào thấp, pH bể hiếu khí sẽ tụt mạnh dưới 6,8 làm **chết vi khuẩn nitrat hóa** dù sục khí đủ DO.",
        constants: "Tiêu thụ: 7,14 mg CaCO₃ / mg NH₄⁺-N · Hoàn trả khi khử nitrat (Anoxic): +3,57 mg CaCO₃ / mg NO₃⁻-N · Cần giữ độ kiềm dư đầu ra ≥ 50–80 mg/L CaCO₃ · Châm NaHCO₃: 1,68 mg NaHCO₃ / mg CaCO₃",
        tip: "Luôn bố trí ngăn Anoxic phía trước (tuần hoàn nội IR 200–300%) để thu hồi lại 50% độ kiềm miễn phí!",
      },
      en: {
        title: "7.14 Alkalinity Rule & Nitrification pH Crash",
        summary: "Oxidizing **1 mg/L NH₄⁺-N** destroys **7.14 mg/L CaCO₃ alkalinity**. Without sufficient buffer, pH crashes below 6.8 and stalls nitrification even at high DO.",
        constants: "Consumed: 7.14 mg CaCO₃/mg NH₄⁺-N · Anoxic denitrification recovery: +3.57 mg/mg NO₃⁻-N · Residual target: ≥50–80 mg/L CaCO₃",
        tip: "An upstream Anoxic zone with 200–300% IR recovers half of the destroyed alkalinity for free.",
      },
    },
    {
      keys: ["8.34", "davidson", "javen", "clorin", "chlorine", "bleach", "naocl", "ct"],
      lab_url: "simulations/exam_math_intuition_lab.html",
      vi: {
        title: "Hệ số 8,34 & Bẫy châm hóa chất Javen / Clorin",
        summary: "Hệ số **8,34 lbs/gallon** là khối lượng riêng của nước (tương đương **1.000 kg/m³** trong hệ mét SI). Công thức tải lượng: `lbs/ngày = MGD × mg/L × 8,34` hoặc hệ mét **`kg/ngày = Q (m³/ngày) × C (mg/L) ÷ 1.000`**.",
        constants: "Bẫy kinh điển: Khi dùng dung dịch Javen 12,5% NaOCl hay Ca(OCl)₂ 65%, LUÔN **CHIA** cho độ tinh khiết (÷ 0,125 hoặc ÷ 0,65) · Thời gian tiếp xúc Cl₂: ≥30p (Q_avg), ≥15p (Q_peak), vách ngăn L:W ≥ 40:1",
        tip: "Liều Clorin khử trùng nước thải sau lắng thứ cấp thường 5–10 mg/L; giữ Clo dư đầu ra 0,5–1,0 mg/L.",
      },
      en: {
        title: "8.34 Davidson Pie & Commercial Chlorine Purity Trap",
        summary: "**8.34 lbs/gal** is water density (**lbs/d = MGD × mg/L × 8.34**; Metric: **kg/d = m³/d × mg/L ÷ 1,000**).",
        constants: "Exam Trap: For 12.5% liquid bleach or 65% HTH, ALWAYS **DIVIDE** pure demand by active fraction (÷ 0.125 or ÷ 0.65) · Contact time ≥15 min at Q_peak, L:W ≥ 40:1",
        tip: "Typical effluent Cl₂ dose is 5–10 mg/L to maintain 0.5–1.0 mg/L residual.",
      },
    },
    {
      keys: ["bun noi", "rising sludge", "khu nitrat", "n2", "bulking", "truong no"],
      lab_url: "simulations/aerotank_ecosystem.html",
      vi: {
        title: "Phân biệt Bùn nổi (Rising Sludge) vs Bùn trương nở (Bulking)",
        summary: "**Bùn nổi (Rising Sludge):** bùn lắng tốt lúc 30p nhưng nổi từng mảng kèm bọt khí mịn N₂ trong bể lắng (do vi khuẩn khử NO₃⁻ thành khí N₂ khi bùn lưu quá lâu). **Bùn trương nở (Bulking):** SVI > 200 mL/g, bùn xốp không chịu lắng ngay từ đầu do vi khuẩn sợi phát triển quá mức (thiếu DO, thiếu dinh dưỡng N/P, hoặc F/M sai).",
        constants: "Xử lý Rising Sludge: tăng tốc độ bơm tuần hoàn RAS (75–100% Q), giảm SRT, tăng tốc độ gạt bùn đáy · Xử lý Bulking: nâng DO lên 2–3 mg/L, thêm ngăn chọn lọc Anoxic, cân bằng BOD:N:P = 100:5:1",
        tip: "Đừng châm hóa chất diệt sợi nếu nguyên nhân thực sự là Rising Sludge N₂!",
      },
      en: {
        title: "Rising Sludge (N₂) vs. Filamentous Bulking",
        summary: "**Rising Sludge** settles well initially then floats in clumps with fine N₂ gas bubbles from denitrification in the clarifier. **Bulking** (SVI > 200 mL/g) fails to settle from minute 1 due to filamentous overgrowth.",
        constants: "Fix Rising Sludge: increase RAS rate, lower SRT, speed up sludge scraper · Fix Bulking: raise DO to 2–3 mg/L, check BOD:N:P = 100:5:1, add anoxic selector",
        tip: "Always run a 120-min settling check before dosing chlorine for suspected bulking.",
      },
    },
    {
      keys: ["ras", "was", "ir", "tuan hoan bun", "tuan hoan noi", "xa bun du"],
      lab_url: "simulations/oxygen_zones_triad.html",
      vi: {
        title: "RAS, WAS & IR — 3 Dòng bơm cốt lõi của bể sinh học",
        summary: "**RAS** (Return Activated Sludge): bơm bùn lắng từ đáy bể lắng thứ cấp về đầu bể sinh học để duy trì MLSS. **WAS** (Waste Activated Sludge): xả bùn dư sang bể nén bùn để khống chế tuổi bùn SRT. **IR** (Internal Recycle): bơm hỗn hợp bùn giàu NO₃⁻ từ cuối bể hiếu khí về bể thiếu khí Anoxic để khử Nitơ.",
        constants: "RAS: 50–100% Q (CAS) hoặc 300–400% Q (MBR) · IR (khử Nitơ): 200–300% Q · Hiệu suất khử TN lý thuyết ≈ (IR + RAS) / (1 + IR + RAS)",
        tip: "Bơm IR luôn đặt ở cuối ngăn hiếu khí (nơi DO thấp dần ~1–2 mg/L) để không mang quá nhiều oxy vào làm hỏng ngăn Anoxic!",
      },
      en: {
        title: "RAS, WAS & IR — Core Biological Recycle & Wasting Streams",
        summary: "**RAS** returns settled biomass from the clarifier to maintain MLSS. **WAS** wastes excess sludge to control SRT. **IR** recycles nitrate-rich mixed liquor from Oxic to Anoxic for denitrification.",
        constants: "RAS: 50–100% Q (CAS), 300–400% Q (MBR) · IR: 200–300% Q · Theoretical TN removal ≈ (IR + RAS)/(1 + IR + RAS)",
        tip: "Avoid excessive DO (>2 mg/L) in the IR stream so the Anoxic zone stays below 0.2 mg/L DO.",
      },
    },
    {
      keys: ["mbbr", "gia the di dong", "moving bed"],
      lab_url: "simulations/monolithic_plant_v3.html",
      vi: {
        title: "Công nghệ MBBR — Bể sinh học giá thể di động",
        summary: "**MBBR** (Moving Bed Biofilm Reactor) dùng giá thể nhựa HDPE (như K1/K3, diện tích bề mặt riêng 500–800 m²/m³) lơ lửng nhờ sục khí. Vi sinh bám thành màng sinh học dày đặc giúp **thu gọn 30–50% thể tích bể** và chống sốc tải tốt hơn CAS.",
        constants: "Tỷ lệ đổ giá thể: 30–55% thể tích bể (tối đa 67%) · HRT: 3–5 giờ · DO vận hành: 2,5–3,5 mg/L (cao hơn CAS để oxy khuếch tán vào màng) · Bắt buộc có lưới chắn giá thể Inox 304 khe 6–8mm ở đầu ra",
        tip: "Bể MBBR thuần không cần tuần hoàn bùn RAS, nhưng vẫn cần bể lắng phía sau tách màng sinh học bong tróc.",
      },
      en: {
        title: "MBBR — Moving Bed Biofilm Reactor",
        summary: "**MBBR** suspends high-surface-area HDPE media (500–800 m²/m³) via aeration, cutting reactor volume by 30–50% and protecting nitrifiers from washout.",
        constants: "Media fill: 30–55% (max 67%) · HRT: 3–5 h · Operating DO: 2.5–3.5 mg/L · Mandatory SS304 retention sieves (6–8 mm slots)",
        tip: "Pure MBBR requires no RAS, only downstream solids separation for sloughed biofilm.",
      },
    },
    {
      keys: ["mbr", "tmp", "flux", "tac mang", "fouling", "cip", "mang sinh hoc"],
      lab_url: "simulations/mbr_fouling_lab.html",
      vi: {
        title: "Công nghệ MBR — Màng lọc sinh học & Ngưỡng tắc màng TMP",
        summary: "**MBR** (Membrane Bioreactor) thay thế hoàn toàn bể lắng thứ cấp bằng module màng sợi rỗng PVDF (0,04 µm), giữ lại 100% TSS & vi khuẩn, cho phép chạy MLSS rất cao (8.000–12.000 mg/L) và nước đầu ra đạt tái sử dụng.",
        constants: "Bắt buộc lọc rác tinh 1–2 mm đầu vào (tránh bện tóc) · Thông lượng Flux thiết kế: 15–22 LMH · Ngưỡng cảnh báo TMP: 30–35 kPa (rửa CIP NaOCl + Axit Citric) · Sục khí rửa màng thô liên tục",
        tip: "Không bao giờ bỏ qua song chắn rác tinh 1–2 mm trước MBR — rác sợi và tóc sẽ phá hủy module màng chỉ sau vài tháng!",
      },
      en: {
        title: "MBR — Membrane Bioreactor & TMP Fouling Limits",
        summary: "**MBR** replaces secondary clarifiers with 0.04 µm hollow-fiber membranes at 8,000–12,000 mg/L MLSS, delivering <1 mg/L TSS reuse-grade effluent.",
        constants: "Mandatory 1–2 mm fine screening · Net flux: 15–22 LMH · Recovery CIP trigger: TMP > 30–35 kPa (NaOCl + Citric acid)",
        tip: "Coarse bubble air scouring and 1–2 mm screening are non-negotiable to prevent hair braiding.",
      },
    },
    {
      keys: ["do", "oxy hoa tan", "dissolved oxygen", "orp"],
      lab_url: "simulations/oxygen_zones_triad.html",
      vi: {
        title: "DO (Oxy hòa tan) & ORP trong 3 vùng sinh học",
        summary: "**DO** (mg/L) là lượng oxy hòa tan trong nước; **ORP** (mV) là thế oxy hóa–khử phản ánh chính xác môi trường đang ở trạng thái Kỵ khí, Thiếu khí hay Hiếu khí.",
        constants: "Hiếu khí (Oxic/Aerotank): DO 2,0–3,0 mg/L (ORP +100 đến +300 mV) · Thiếu khí (Anoxic khử NO₃⁻): DO < 0,2 mg/L (ORP -50 đến +50 mV) · Kỵ khí (Anaerobic/UASB): DO = 0 (ORP < -200 đến -350 mV)",
        tip: "Sục khí dư DO > 4 mg/L vừa tốn 20–30% điện máy thổi khí, vừa làm vỡ bông bùn và phá hỏng ngăn Anoxic khi tuần hoàn nội.",
      },
      en: {
        title: "DO (Dissolved Oxygen) & ORP Zones",
        summary: "**DO** (mg/L) and **ORP** (mV) define biological reactor zones and control nitrification, denitrification, and anaerobic digestion.",
        constants: "Oxic: DO 2.0–3.0 mg/L (ORP +100 to +300 mV) · Anoxic: DO < 0.2 mg/L (ORP -50 to +50 mV) · Anaerobic: DO = 0 (ORP < -200 mV)",
        tip: "Over-aerating above 4 mg/L wastes 20–30% blower power and shears biological floc.",
      },
    },
    {
      keys: ["qcvn", "qcvn 14", "qcvn 40", "2025", "cot a", "cot b", "tieu chuan xa thai"],
      lab_url: "",
      vi: {
        title: "QCVN 14:2025/BTNMT & QCVN 40:2025/BTNMT (Hiệu lực 01/09/2025)",
        summary: "Quy chuẩn xả thải mới nhất của Việt Nam áp dụng phân ngưỡng trực tiếp theo **công suất xả thải F (m³/ngày)** (không còn nhân hệ số Kq/Kf kiểu cũ).",
        constants: "QCVN 14:2025 (Sinh hoạt, Cột A, F≤2.000 m³/ng): BOD₅ ≤ 30 · COD ≤ 80 · TSS ≤ 50 · NH₄⁺-N ≤ 5 (≤4 cho F lớn) · QCVN 40:2025 (Công nghiệp, Cột A): COD ≤ 75 · BOD₅ ≤ 30 · TSS ≤ 50 · NH₄⁺-N ≤ 5 mg/L",
        tip: "Trong 3D Studio Builder đã cài sẵn bộ kiểm tra tự động đạt/không đạt theo QCVN 14:2025 & QCVN 40:2025!",
      },
      en: {
        title: "QCVN 14:2025 & QCVN 40:2025 Vietnam Effluent Standards",
        summary: "Effective Sept 1, 2025 — flow-tiered effluent limits without legacy Kq/Kf multipliers.",
        constants: "Municipal Col A (F≤2,000 m³/d): BOD₅ ≤ 30, COD ≤ 80, TSS ≤ 50, NH₄⁺-N ≤ 5 mg/L · Industrial Col A: COD ≤ 75, BOD₅ ≤ 30, TSS ≤ 50 mg/L",
        tip: "The 3D Process Builder checks compliance against these limits automatically.",
      },
    },
    {
      keys: ["lang cat", "grit", "0.3", "0.30", "van toc ngang"],
      lab_url: "simulations/grit_chamber_vortex.html",
      vi: {
        title: "Bể lắng cát — Nguyên tắc vận tốc 0,30 m/s",
        summary: "Bể lắng cát giữ vận tốc dòng chảy ngang (hoặc xoáy thổi khí) đúng cửa sổ vàng **0,25–0,30 m/s** để cát nặng (tỷ trọng 2,65) lắng xuống đáy trong khi chất hữu cơ nhẹ (tỷ trọng ~1,05) vẫn trôi tiếp sang bể sinh học.",
        constants: "Vận tốc ngang/xoáy: 0,25–0,30 m/s · Thời gian lưu: 45–60 giây (lắng ngang) hoặc 2–3 phút (lắng cát thổi khí) · Khí cấp: 3–8 m³/m²·h",
        tip: "Chậm quá (<0,15 m/s) cát lẫn đầy chất hữu cơ gây thối; nhanh quá (>0,40 m/s) cát trôi qua mài mòn cánh bơm & lắng chết dưới đáy bể điều hòa.",
      },
      en: {
        title: "Grit Chamber — The 0.30 m/s Velocity Window",
        summary: "Maintains **0.25–0.30 m/s** so dense inorganic sand (SG 2.65) settles while light putrescible organics (SG ~1.05) stay suspended.",
        constants: "Horizontal/helical velocity: 0.25–0.30 m/s · HRT: 45–60 s (channel) or 2–3 min (aerated) · Air supply: 3–8 m³/m²·h",
        tip: "Too slow traps septic organics; too fast sends abrasive sand into downstream pumps and basins.",
      },
    },
    {
      keys: ["sor", "wor", "be lang", "clarifier", "mang tran", "tai trong be mat"],
      lab_url: "",
      vi: {
        title: "SOR & WOR — Thông số thiết kế Bể lắng thứ cấp",
        summary: "**SOR** (Surface Overflow Rate) là tải trọng thủy lực bề mặt (`Q / A`, m³/m²·ngày) quyết định diện tích bể lắng. **WOR** (Weir Overflow Rate) là tải trọng máng tràn (`Q / L_máng`, m³/m·ngày) chống kéo trôi bông bùn ở mép tràn.",
        constants: "SOR chuẩn (Q_avg): 16–28 m³/m²·ngày (Q_peak ≤ 40–48) · WOR: ≤ 185 m³/m·ngày (khuyến nghị 125–150) · Chiều sâu hiệu dụng: 3,5–4,5 m · Tải trọng chất rắn SLR: ≤ 100–140 kg/m²·ngày",
        tip: "Khi thiết kế luôn kiểm tra SOR theo Q_peak để tránh trôi bùn hàng loạt vào giờ cao điểm!",
      },
      en: {
        title: "SOR & WOR — Secondary Clarifier Sizing Limits",
        summary: "**SOR** (`Q / A`) governs settling area; **WOR** (`Q / L_weir`) prevents floc scour over the effluent weir.",
        constants: "SOR avg: 16–28 m³/m²·d (peak ≤ 40–48) · WOR: ≤ 185 m³/m·d · Sidewater depth: 3.5–4.5 m · SLR: ≤ 100–140 kg/m²·d",
        tip: "Always verify SOR at peak hourly flow to avoid peak-hour solids washout.",
      },
    },
    {
      keys: ["uasb", "ky khi", "biogas", "anaerobic", "upflow"],
      lab_url: "simulations/uasb_biogas_lab.html",
      vi: {
        title: "Bể kỵ khí UASB — Xử lý COD cao & Thu hồi Biogas",
        summary: "**UASB** (Upflow Anaerobic Sludge Blanket) cho nước chảy ngược qua tầng bùn hạt kỵ khí, xử lý nước thải COD cao (>1.500–2.000 mg/L như bia, tinh bột, thủy sản) mà không tốn điện sục khí, đồng thời sinh khí sinh học CH₄.",
        constants: "Vận tốc dâng (Upflow velocity): 0,5–1,0 m/h · Tải trọng OLR: 5–15 kg COD/m³·ngày · pH tối ưu: 6,8–7,4 · Tách 3 pha (GLS) ở đỉnh bể · 1 kg COD khử ≈ 0,35 Nm³ CH₄",
        tip: "Cần giữ dầu mỡ (FOG < 50–100 mg/L) và SS thấp bằng DAF trước UASB để tránh làm nổi và rửa trôi bùn hạt!",
      },
      en: {
        title: "UASB — Upflow Anaerobic Sludge Blanket Reactor",
        summary: "**UASB** treats high-COD industrial wastewater (>1,500–2,000 mg/L) through granular anaerobic sludge with zero aeration power and biogas (CH₄) recovery.",
        constants: "Upflow velocity: 0.5–1.0 m/h · OLR: 5–15 kg COD/m³·d · Optimal pH: 6.8–7.4 · Yield: ~0.35 Nm³ CH₄/kg COD removed",
        tip: "Remove FOG (<50–100 mg/L) upstream via DAF to protect granular sludge from floating washout.",
      },
    },
    {
      keys: ["daf", "tuyen noi", "flotation", "dau mo", "fog"],
      lab_url: "simulations/daf_flotation_lab.html",
      vi: {
        title: "Bể tuyển nổi DAF — Tách dầu mỡ, TSS & chất lơ lửng nhẹ",
        summary: "**DAF** (Dissolved Air Flotation) bão hòa không khí vào nước tuần hoàn ở áp suất **4–6 bar**, sau đó giảm áp đột ngột tạo hàng triệu vi bọt khí (20–50 µm) bám dính và đẩy dầu mỡ/bông keo tụ nổi lên mặt để gạt bỏ.",
        constants: "Áp suất bồn tạo áp: 4–6 bar · Tỷ lệ tuần hoàn R: 15–30% Q · Tỷ số Khí/Rắn (A/S): 0,02–0,04 · Tải trọng bề mặt: 4–8 m/h · Khử 85–95% FOG & 70–90% TSS khi có keo tụ PAC/Polymer",
        tip: "DAF bắt buộc đi kèm cụm trộn nhanh PAC + tạo bông Polymer trước khi vào vùng tiếp xúc vi bọt.",
      },
      en: {
        title: "DAF — Dissolved Air Flotation",
        summary: "**DAF** dissolves air at **4–6 bar** into a recycle stream and releases 20–50 µm microbubbles that float oil/grease (FOG) and flocculated TSS to the surface.",
        constants: "Saturator pressure: 4–6 bar · Recycle: 15–30% Q · A/S ratio: 0.02–0.04 · Hydraulic loading: 4–8 m/h",
        tip: "Always pair DAF with upstream PAC coagulation and polymer flocculation for 85–95% FOG removal.",
      },
    },
    {
      keys: ["day noi", "buoyancy", "uplift", "be ngam", "underground"],
      lab_url: "simulations/tank_buoyancy_lab.html",
      vi: {
        title: "Chống đẩy nổi cho bể BTCT ngầm (Tank Buoyancy)",
        summary: "Khi bể ngầm bị hút cạn nước để vệ sinh/sửa chữa đúng mùa mưa (mực nước ngầm cao), lực đẩy Ác-si-mét có thể **nhấc bổng cả khối bể hàng trăm tấn** gây gãy ống và nứt kết cấu.",
        constants: "Hệ số an toàn đẩy nổi: SF = Trọng lượng bản thân bể (BTCT + đất đắp) / Lực đẩy nổi nước ngầm ≥ 1,20 (ACI 350.4R) · Cách chống nổi: tăng dày bản đáy, mở rộng cánh bản đáy (toe), neo cọc chống nhổ hoặc van xả áp đáy",
        tip: "Luôn tính kiểm tra đẩy nổi cho trạng thái BỂ RỖNG 100% + mực nước ngầm cao nhất tại cốt mặt đất!",
      },
      en: {
        title: "Underground Tank Buoyancy & Uplift Resistance",
        summary: "An empty buried concrete tank in high groundwater experiences massive Archimedes uplift that can float the entire structure.",
        constants: "Minimum Safety Factor: SF = Dead Weight / Uplift Force ≥ 1.20 (ACI 350.4R) · Mitigations: extended base slab toe, thicker slab, tension piles, or pressure-relief valves",
        tip: "Always check uplift with the tank 100% empty at seasonal peak groundwater elevation.",
      },
    },
    {
      keys: ["ro", "sio2", "silica", "newater", "tai su dung", "mang ro"],
      lab_url: "simulations/newater_multibarrier_lab.html",
      vi: {
        title: "Màng RO & Giới hạn cáu cặn Silica (SiO₂) trong tái sử dụng nước",
        summary: "Khi thu hồi nước tái sử dụng qua màng **UF + RO**, nồng độ khoáng trong dòng thải cô đặc (brine) tăng theo hệ số tập trung `CF = 1 / (1 - Recovery)`. Nếu **SiO₂ vượt ngưỡng bão hòa**, cáu cặn silica vô định hình sẽ khóa chết màng không rửa axit được.",
        constants: "Recovery 75% → CF = 4× · Recovery 80% → CF = 5× · Ngưỡng SiO₂ dòng brine: ≤ 120 mg/L (không hóa chất) hoặc ≤ 220–250 mg/L (có antiscalant chuyên dụng) · SDI đầu vào RO: < 3 (bắt buộc qua UF)",
        tip: "Muốn thu hồi 80% khi nước đầu vào có SiO₂ = 40 mg/L → dòng brine đạt 200 mg/L → bắt buộc châm Antiscalant chống silica!",
      },
      en: {
        title: "RO Membranes & Silica (SiO₂) Scaling Limit",
        summary: "As RO recovery increases, concentrate minerals multiply by `CF = 1 / (1 - R)`. Exceeding amorphous silica solubility causes irreversible membrane fouling.",
        constants: "75% recovery = 4× CF · 80% = 5× CF · Brine SiO₂ ceiling: ≤120 mg/L untreated (≤220–250 mg/L with antiscalant) · Feed SDI < 3 via UF",
        tip: "Check concentrate SiO₂ before pushing RO recovery above 75%.",
      },
    },
    {
      keys: ["nuoc thai sinh hoat", "xlnt sinh hoat", "xu ly nuoc thai sinh hoat", "domestic wastewater", "municipal wastewater", "sewage treatment", "sanitary wastewater", "jokaso"],
      lab_url: "simulations/custom_process_builder.html",
      vi: {
        title: "Các công nghệ xử lý nước thải sinh hoạt phổ biến nhất hiện nay",
        summary: "Nước thải sinh hoạt đặc trưng bởi tỷ lệ **BOD₅/COD ≥ 0,5** (dễ phân hủy sinh học), nhiều Amoni (NH₄⁺ 30–60 mg/L) và dầu mỡ bếp. **5 nhóm công nghệ sinh học phổ biến nhất** gồm:\n1. **A/O & A2/O (Thiếu khí – Hiếu khí truyền thống):** Rẻ nhất, vận hành ổn định, khử BOD + Nitơ tốt; phù hợp khu đô thị, chung cư, công suất vừa–lớn (≥ 200 m³/ngày).\n2. **MBBR (Giá thể di động HDPE):** Nhỏ gọn hơn A/O truyền thống **30–50%**, chịu sốc tải tốt, không lo tắc màng; rất chuộng cho khách sạn, resort, tòa nhà chật đất.\n3. **MBR (Màng lọc sinh học PVDF 0,04 µm):** Không cần bể lắng thứ cấp, MLSS 8.000–12.000 mg/L, nước ra siêu trong (**TSS < 1 mg/L**) tái sử dụng tưới cây/xả toilet; chi phí màng & rửa CIP cao hơn.\n4. **SBR (Bể phản ứng theo mẻ):** Gộp sục khí + lắng trong 1 bể theo chu kỳ (Nạp → Sục khí → Lắng → Xả nước trong), gọn, dễ tự động hóa cho trạm 50–5.000 m³/ngày.\n5. **Module hợp khối / Jokaso (Composite/FRP):** Chôn ngầm nhanh cho công suất nhỏ (< 50–100 m³/ngày: nhà hàng, văn phòng, hộ gia đình).",
        constants: "Dây chuyền chuẩn: Song chắn rác + Bể tách mỡ → Điều hòa EQ (4–8h) → Anoxic/Oxic (A/O, MBBR, SBR hoặc MBR) → Lắng thứ cấp (nếu không dùng MBR) → Khử trùng Cl₂/UV · Đầu vào điển hình: BOD₅ 150–300, COD 300–600, TSS 150–300, NH₄⁺ 30–60 mg/L · Đối chiếu QCVN 14:2025/BTNMT",
        tip: "Mẹo chọn nhanh: Đủ đất + tối ưu chi phí → A/O hoặc SBR; Hẹp đất + dễ vận hành → A/O kết hợp MBBR; Yêu cầu nước tái sử dụng / siêu sạch → MBR.",
      },
      en: {
        title: "Most Common Municipal / Domestic Wastewater Treatment Processes",
        summary: "Domestic sewage has a high **BOD₅/COD ≥ 0.5** (readily biodegradable) plus ammonia (30–60 mg/L NH₄⁺-N) and kitchen FOG. The **5 most widely used processes** are:\n1. **A/O & A2/O (Activated Sludge BNR):** Lowest lifecycle cost and proven BOD + Nitrogen/Phosphorus removal for medium-to-large municipal plants.\n2. **MBBR (Moving Bed Biofilm Reactor):** 30–50% smaller footprint than CAS, shock-load resilient, no membrane fouling — popular for resorts, hotels & retrofits.\n3. **MBR (Membrane Bioreactor, 0.04 µm):** Eliminates secondary clarifiers at 8,000–12,000 mg/L MLSS, yielding reuse-grade effluent (**TSS < 1 mg/L**), at higher membrane CAPEX/OPEX.\n4. **SBR (Sequencing Batch Reactor):** Combines aeration and settling in one cyclic basin (Fill → React → Settle → Decant); compact and easy to automate.\n5. **Packaged / Johkasou Systems:** Prefabricated underground modules for small decentralized flows (<50–100 m³/d).",
        constants: "Standard train: Screening + Grease Trap → EQ (4–8 h) → Biological (A/O, MBBR, SBR, or MBR) → Clarifier (non-MBR) → Cl₂/UV Disinfection · Typical sewage: BOD₅ 150–300, COD 300–600, NH₄⁺ 30–60 mg/L",
        tip: "Selection shortcut: Land available & low OPEX → A/O or SBR; Tight footprint & simple O&M → A/O + MBBR; Water reuse / strictest TSS → MBR.",
      },
    },
    {
      keys: ["nuoc thai cong nghiep", "xlnt cong nghiep", "industrial wastewater"],
      lab_url: "simulations/industrial_upgrade_5000_lab.html",
      vi: {
        title: "Biện pháp xử lý nước thải công nghiệp phổ biến (theo tỷ lệ BOD₅/COD)",
        summary: "Khác với nước thải sinh hoạt, nước thải công nghiệp biến động mạnh về pH, độ màu, dầu mỡ và độc tố — luôn chọn dây chuyền theo **COD** và tỷ lệ **BOD₅/COD**:\n• **COD rất cao (> 2.000 mg/L, dễ phân hủy — bia, thực phẩm, tinh bột):** Tách mỡ/DAF → **Kỵ khí UASB / IC** (khử 75–85% COD, thu Biogas) → Hiếu khí A/O hoặc MBBR.\n• **Dầu mỡ / TSS cao (thủy sản, giết mổ):** Lọc rác trống quay → **Keo tụ PAC/Polymer + Tuyển nổi DAF** → Sinh học A/O–MBBR.\n• **Khó phân hủy / độ màu cao (BOD₅/COD < 0,3 — dệt nhuộm, rỉ rác, hóa chất):** **Keo tụ–tạo bông + Lắng Lamella** → Sinh học chịu tải (MBBR/MBR) → **Oxy hóa bậc cao AOP (Fenton/Ozone)** hoặc lọc than hoạt tính.",
        constants: "BOD₅/COD ≥ 0,5: sinh học trực tiếp · 0,3–0,5: hóa lý sơ bộ + sinh học · < 0,3: bắt buộc hóa lý / AOP · Cân bằng dinh dưỡng BOD:N:P = 100:5:1 · Đối chiếu QCVN 40:2025/BTNMT",
        tip: "Không bao giờ đẩy thẳng nước thải công nghiệp COD/màu/FOG cao vào bể sinh học trước khi qua Điều hòa + Hóa lý (DAF/Keo tụ) — sẽ sốc chết toàn bộ bùn hoạt tính!",
      },
      en: {
        title: "Common Industrial Wastewater Treatment Trains (by BOD₅/COD Ratio)",
        summary: "Industrial streams vary sharply in COD, color, FOG, and toxicity — choose the train by **COD strength & BOD₅/COD**:\n• **High-COD biodegradable (>2,000 mg/L — food, brewery, starch):** DAF/FOG removal → **Anaerobic UASB/IC** (75–85% COD + Biogas) → Aerobic A/O or MBBR.\n• **High FOG/TSS (seafood, meat processing):** Rotary drum screen → **PAC/Polymer + DAF** → A/O–MBBR.\n• **Refractory / Colored (BOD₅/COD < 0.3 — textile, leachate, chemicals):** **Coagulation + Lamella** → Resilient Bio (MBBR/MBR) → **AOP (Fenton/Ozone)** or GAC.",
        constants: "BOD₅/COD ≥ 0.5: direct biological · 0.3–0.5: phys-chem + bio · <0.3: phys-chem/AOP mandatory · Nutrient balance BOD:N:P = 100:5:1",
        tip: "Always equalize flow/pH and strip FOG/toxics upstream before biological reactors.",
      },
    },
    {
      keys: ["sbr", "theo me", "sequencing batch"],
      lab_url: "simulations/sbr_cycle_lab.html",
      vi: {
        title: "Công nghệ SBR — Bể phản ứng sinh học theo mẻ",
        summary: "**SBR** (Sequencing Batch Reactor) xử lý sinh học và lắng tách bùn ngay trong **cùng một bể** theo 5 pha tuần hoàn: **Nạp (Fill) → Phản ứng sục khí/thiếu khí (React) → Lắng tĩnh (Settle) → Thu nước trong bằng Decanter (Decant) → Nghỉ/Xả bùn (Idle)**.",
        constants: "Chu kỳ điển hình: 4–6 giờ/mẻ (thường chạy song song ≥ 2 bể luân phiên) · MLSS: 2.500–4.500 mg/L · Không cần bể lắng thứ cấp và bơm tuần hoàn bùn RAS · Tiết kiệm 20–30% diện tích so với CAS",
        tip: "Ưu điểm lớn của SBR là pha lắng diễn ra hoàn toàn tĩnh nên nước trong hơn bể lắng liên tục; tuy nhiên cần tủ PLC, van điện và Decanter bền, cài đặt chu kỳ chuẩn.",
      },
      en: {
        title: "SBR — Sequencing Batch Reactor",
        summary: "**SBR** performs biological treatment and quiescent settling in a **single cyclic basin**: Fill → React (anoxic/oxic) → Settle → Decant → Idle.",
        constants: "Typical cycle: 4–6 h (≥2 parallel basins) · MLSS: 2,500–4,500 mg/L · Eliminates separate secondary clarifier & RAS pumps",
        tip: "Quiescent settling delivers clear effluent, but reliable PLC controls, actuated valves, and decanters are essential.",
      },
    },
    {
      keys: ["a2o", "a2/o", "a/o", "khu nito", "khu photpho", "bnr"],
      lab_url: "simulations/oxygen_zones_triad.html",
      vi: {
        title: "Công nghệ A/O & A2/O — Khử Nitơ và Phốt pho sinh học",
        summary: "**A/O** (Anoxic – Oxic) khử BOD và Nitơ (NO₃⁻ tuần hoàn về ngăn Anoxic khử thành khí N₂). **A2/O** (Anaerobic – Anoxic – Oxic) thêm ngăn Kỵ khí đầu vào để vi khuẩn PAOs giải phóng rồi hấp thụ mạnh Phốt pho, đạt chuẩn xả thải khắt khe cả N lẫn P.",
        constants: "HRT: Anaerobic 1–2h · Anoxic 1,5–3h (DO < 0,2 mg/L) · Oxic 4–8h (DO 2–3 mg/L) · Tuần hoàn bùn RAS: 50–100% Q · Tuần hoàn nội IR: 200–300% Q",
        tip: "Giữ DO ở cuối bể hiếu khí không quá cao trước cửa hút bơm IR để tránh kéo oxy về phá hỏng môi trường thiếu khí Anoxic.",
      },
      en: {
        title: "A/O & A2/O — Biological Nitrogen & Phosphorus Removal (BNR)",
        summary: "**A/O** (Anoxic–Oxic) removes BOD and Nitrogen via nitrification + internal recycle denitrification. **A2/O** adds an upstream Anaerobic zone to select PAOs for biological Phosphorus removal.",
        constants: "HRT: Anaerobic 1–2 h · Anoxic 1.5–3 h (DO <0.2 mg/L) · Oxic 4–8 h (DO 2–3 mg/L) · RAS: 50–100% Q · IR: 200–300% Q",
        tip: "Keep DO controlled at the Oxic effluent end so IR does not bleed excess oxygen into the Anoxic zone.",
      },
    },
  ];

  /* ── Curated Direct Engineering Comparisons (Triggers immediately on "khác nhau / so sánh / vs") ── */
  const OFFLINE_COMPARISONS = [
    {
      id: "CMP-MBR-MBBR",
      a: ["mbr", "mang loc sinh hoc", "mang sinh hoc"],
      b: ["mbbr", "gia the di dong", "moving bed"],
      lab_url: "simulations/mbr_fouling_lab.html",
      vi: {
        title: "So sánh trực diện: Công nghệ MBR vs MBBR",
        body: "**Khác biệt cốt lõi:** **MBBR** dùng *giá thể nhựa HDPE lơ lửng* để tăng mật độ vi sinh nhưng **vẫn cần bể lắng phía sau**; còn **MBR** dùng *màng lọc sợi rỗng PVDF (0,04 µm)* **thay thế hoàn toàn bể lắng thứ cấp**.\n\n" +
          "• **Cơ chế tách bùn:** `MBR` lọc cơ học qua màng (giữ 100% TSS & vi khuẩn, **không cần bể lắng**) vs `MBBR` tách màng sinh học bong tróc bằng bể lắng / Lamella / DAF.\n" +
          "• **Mật độ vi sinh & Diện tích:** `MBR` chạy **MLSS 8.000–12.000 mg/L** (nhỏ gọn nhất, giảm ~50% đất) vs `MBBR` đổ **30–55% giá thể** (giảm 30–50% thể tích bể sinh học so với CAS).\n" +
          "• **Chất lượng nước ra:** `MBR` siêu trong (**TSS < 1 mg/L**, đạt tái sử dụng tưới cây/toilet ngay) vs `MBBR` đạt chuẩn xả thải Cột A/B (cần lọc cát nếu muốn tái sử dụng).\n" +
          "• **Vận hành & Chi phí (OPEX):** `MBR` **bắt buộc song chắn rác tinh 1–2 mm**, sục khí rửa màng tốn điện hơn, phải rửa hóa chất **CIP khi TMP > 30–35 kPa** và thay màng sau 5–8 năm. `MBBR` **cực bền (giá thể 15–20 năm)**, không tắc màng, chỉ cần lưới chắn 6–8 mm và giữ DO 2,5–3,5 mg/L.\n\n" +
          "👉 **Khi nào chọn cái nào?** Chọn **MBR** khi cần **tái sử dụng nước / đất siêu hẹp / yêu cầu TSS, Coliform cực khắt khe**. Chọn **MBBR** khi cần **gọn nhẹ, chống sốc tải, ít bảo trì, chi phí vận hành thấp** (khách sạn, resort, KCN, cải tạo tăng công suất bể cũ).",
      },
      en: {
        title: "Direct Comparison: MBR vs. MBBR",
        body: "**Core Difference:** **MBBR** suspends *plastic HDPE biofilm carriers* to boost biomass but **still needs downstream clarification**; **MBR** uses *0.04 µm hollow-fiber membranes* to **completely replace secondary clarifiers**.\n\n" +
          "• **Solids Separation:** `MBR` = physical membrane filtration (100% TSS/bacteria retention, **no clarifier**) vs `MBBR` = secondary clarifier / Lamella / DAF.\n" +
          "• **Biomass & Footprint:** `MBR` runs **8,000–12,000 mg/L MLSS** (smallest footprint, ~50% less land) vs `MBBR` uses **30–55% media fill** (30–50% smaller basin than CAS).\n" +
          "• **Effluent Quality:** `MBR` yields reuse-grade water (**TSS < 1 mg/L**) vs `MBBR` meets standard discharge limits (needs polishing filter for reuse).\n" +
          "• **O&M & Lifecycle Cost:** `MBR` requires **1–2 mm fine screening**, higher scour-air energy, chemical **CIP at TMP 30–35 kPa**, and membrane replacement every 5–8 yrs. `MBBR` has **15–20 yr media life**, zero fouling risk, needs 6–8 mm sieves & 2.5–3.5 mg/L DO.\n\n" +
          "👉 **Rule of Thumb:** Choose **MBR** for water reuse, ultra-tight footprint, or strict TSS/pathogen limits. Choose **MBBR** for low-maintenance, shock-resilient operation or retrofitting existing tanks.",
      },
    },
    {
      id: "CMP-CAS-MBR",
      a: ["cas", "aerotank", "bun hoat tinh truyen thong"],
      b: ["mbr", "mang loc sinh hoc", "mang sinh hoc"],
      lab_url: "simulations/mbr_fouling_lab.html",
      vi: {
        title: "So sánh trực diện: Aerotank truyền thống (CAS) vs MBR",
        body: "**Khác biệt cốt lõi:** **CAS (Aerotank)** lắng bùn bằng trọng lực trong bể lắng thứ cấp (phụ thuộc SVI, dễ trôi bùn khi bulking); **MBR** hút nước sạch qua màng **0,04 µm** nên **miễn nhiễm với sự cố trôi bùn bể lắng**.\n\n" +
          "• **MLSS & Diện tích:** `CAS` 2.000–4.000 mg/L (tốn đất nhất) vs `MBR` 8.000–12.000 mg/L (giảm 40–60% diện tích).\n" +
          "• **Chất lượng đầu ra:** `CAS` TSS 10–30 mg/L vs `MBR` TSS < 1 mg/L, khử 4–6 log vi khuẩn.\n" +
          "• **Điện năng & Bảo trì:** `CAS` tiết kiệm điện nhất, vận hành đơn giản, không tốn tiền thay màng; `MBR` tốn điện thổi khí rửa màng (~0,5–0,8 kWh/m³), bắt buộc lọc tinh 1–2 mm & rửa CIP định kỳ.\n\n" +
          "👉 **Chọn nhanh:** Đủ quỹ đất & công suất lớn → **CAS (A/O)**. Hẹp đất hoặc cần tái sử dụng nước → **MBR**.",
      },
      en: {
        title: "Direct Comparison: Conventional Activated Sludge (CAS) vs. MBR",
        body: "**Core Difference:** **CAS** relies on gravity settling in a secondary clarifier (vulnerable to bulking/SVI); **MBR** filters through **0.04 µm membranes**, making effluent immune to settling upsets.\n\n" +
          "• **MLSS & Footprint:** `CAS` 2,000–4,000 mg/L vs `MBR` 8,000–12,000 mg/L (40–60% smaller footprint).\n" +
          "• **Effluent:** `CAS` 10–30 mg/L TSS vs `MBR` <1 mg/L TSS (reuse-ready).\n" +
          "• **OPEX:** `CAS` lowest power & no membrane replacement; `MBR` needs 1–2 mm fine screens, air scouring, and periodic CIP.\n\n" +
          "👉 **Rule of Thumb:** Choose **CAS** when land is available & OPEX matters most; choose **MBR** for tight sites or direct reuse.",
      },
    },
    {
      id: "CMP-SBR-CAS-MBBR",
      a: ["sbr", "theo me"],
      b: ["cas", "aerotank", "mbbr", "a/o", "a2o", "a2/o"],
      lab_url: "simulations/sbr_cycle_lab.html",
      vi: {
        title: "So sánh nhanh: SBR vs Aerotank (CAS) vs MBBR",
        body: "**Khác biệt cốt lõi:** **SBR** vận hành *gián đoạn theo mẻ* (gộp sục khí + lắng trong 1 bể), còn **Aerotank/A-O** và **MBBR** chạy *dòng chảy liên tục*.\n\n" +
          "• **Bể lắng thứ cấp & Bơm RAS:** `SBR` **không cần** (lắng tĩnh ngay trong bể) vs `CAS` bắt buộc bể lắng + bơm RAS vs `MBBR` không cần RAS nhưng vẫn cần bể lắng tách màng bong.\n" +
          "• **Độ gọn & Chịu sốc tải:** `MBBR` gọn nhất & chịu sốc tải tốt nhất → `SBR` gọn thứ nhì (tiết kiệm ~20–30% đất so với CAS, khử N tốt nhờ chỉnh pha thiếu khí) → `CAS` tốn diện tích nhất.\n" +
          "• **Thiết bị & Tự động hóa:** `SBR` phụ thuộc nhiều vào PLC, van điện & Decanter; `CAS/MBBR` chạy thủy lực liên tục ít thiết bị chuyển mạch hơn.\n\n" +
          "👉 **Chọn nhanh:** Trạm 50–3.000 m³/ng lưu lượng dao động theo giờ → **SBR**. Cải tạo/hẹp đất/sốc tải → **MBBR**. Trạm lớn ổn định → **A/O – A2/O**.",
      },
      en: {
        title: "Quick Comparison: SBR vs. CAS (Aerotank) vs. MBBR",
        body: "**Core Difference:** **SBR** runs *batch cycles* (aeration + settling in one basin), while **CAS** and **MBBR** run *continuous flow*.\n\n" +
          "• **Clarifier & RAS:** `SBR` needs neither (quiescent in-basin settling) vs `CAS` needs clarifier + RAS vs `MBBR` needs clarifier (no RAS).\n" +
          "• **Footprint & Shock Loads:** `MBBR` most compact & shock-tolerant; `SBR` saves ~20–30% vs `CAS`; `CAS` largest footprint.\n" +
          "• **Automation:** `SBR` depends heavily on PLC, actuated valves & decanters; `CAS/MBBR` have simpler continuous hydraulics.",
      },
    },
    {
      id: "CMP-ANOXIC-ANAEROBIC",
      a: ["anoxic", "thieu khi"],
      b: ["anaerobic", "ky khi", "ki khi"],
      lab_url: "simulations/oxygen_zones_triad.html",
      vi: {
        title: "Phân biệt Thiếu khí (Anoxic) vs Kỵ khí (Anaerobic)",
        body: "**Khác biệt cốt lõi:** Cả hai đều có **DO ≈ 0 mg/L**, nhưng **Thiếu khí (Anoxic) CÓ oxy liên kết dạng Nitrat (NO₃⁻)** còn **Kỵ khí (Anaerobic) KHÔNG CÓ cả DO lẫn NO₃⁻**.\n\n" +
          "• **Thế oxy hóa–khử (ORP):** `Anoxic`: **−50 đến +50 mV** vs `Anaerobic`: **< −200 đến −350 mV**.\n" +
          "• **Chức năng chính:** `Anoxic` thực hiện **khử Nitrat (NO₃⁻ → khí N₂)** và hoàn trả **+3,57 mg độ kiềm CaCO₃/mg N**. `Anaerobic` thực hiện **phân hủy kỵ khí COD cao sinh khí Biogas CH₄ (UASB)** hoặc **nhả Phốt pho (ngăn đầu bể A2/O)**.\n" +
          "• **Lỗi hay gặp:** Nếu để NO₃⁻ lọt vào ngăn Kỵ khí (A2/O) → vi khuẩn khử nitrat cướp hết chất hữu cơ dễ tan (VFA), làm hỏng quá trình khử Phốt pho sinh học!",
      },
      en: {
        title: "Anoxic vs. Anaerobic — Core Engineering Difference",
        body: "**Core Difference:** Both operate at **DO ≈ 0 mg/L**, but **Anoxic contains bound oxygen as Nitrate (NO₃⁻)**, while **Anaerobic has neither free DO nor NO₃⁻**.\n\n" +
          "• **ORP:** `Anoxic`: **−50 to +50 mV** vs `Anaerobic`: **< −200 to −350 mV**.\n" +
          "• **Primary Role:** `Anoxic` drives **denitrification (NO₃⁻ → N₂)** and recovers **+3.57 mg CaCO₃/mg N**. `Anaerobic` drives **methanogenesis/biogas (UASB)** or **PAO phosphorus release (A2/O)**.",
      },
    },
    {
      id: "CMP-UASB-AEROTANK",
      a: ["uasb", "ky khi", "anaerobic"],
      b: ["aerotank", "hieu khi", "cas", "aerobic"],
      lab_url: "simulations/uasb_biogas_lab.html",
      vi: {
        title: "So sánh Kỵ khí (UASB) vs Hiếu khí (Aerotank)",
        body: "**Khác biệt cốt lõi:** **UASB (kỵ khí)** không tốn điện sục khí, sinh khí **Biogas CH₄**, chuyên trị **COD rất cao (> 1.500–2.000 mg/L)**; **Aerotank (hiếu khí)** dùng máy thổi khí để xử lý triệt để COD thấp–trung bình và Nitơ đạt chuẩn xả thải.\n\n" +
          "• **Điện năng & Bùn dư:** `UASB` tiết kiệm 70–80% điện, sinh **rất ít bùn dư** (~0,05–0,1 kg VSS/kg COD) vs `Aerotank` tốn điện sục khí lớn (~1 kWh/kg BOD) và sinh nhiều bùn dư (~0,4–0,6 kg/kg BOD).\n" +
          "• **Đầu ra & Giới hạn:** `UASB` chỉ khử 75–85% COD (không khử được NH₄⁺, đầu ra vẫn còn COD vài trăm mg/L) → **bắt buộc ghép Aerotank/MBBR phía sau** để đạt QCVN Cột A/B!",
      },
      en: {
        title: "Anaerobic (UASB) vs. Aerobic (Aerotank)",
        body: "**Core Difference:** **UASB** uses zero aeration power and produces **CH₄ biogas** for high-COD streams (>1,500–2,000 mg/L); **Aerotank** uses blowers to polish BOD/COD and nitrify ammonia to discharge limits.\n\n" +
          "• **Energy & Sludge:** `UASB` cuts aeration power ~70–80% and yields minimal sludge (~0.05–0.1 vs 0.4–0.6 kg/kg).\n" +
          "• **Polishing:** `UASB` removes 75–85% COD with no NH₄⁺ removal → always pair with downstream Aerobic polishing.",
      },
    },
    {
      id: "CMP-CL-UV",
      a: ["clo", "clorin", "chlorine", "javen", "naocl"],
      b: ["uv", "den uv", "tia cuc tim"],
      lab_url: "simulations/chlorine_ct_dosing_lab.html",
      vi: {
        title: "So sánh Khử trùng Clo (Javen) vs Đèn UV",
        body: "**Khác biệt cốt lõi:** **Clo/Javen** rẻ đầu tư ban đầu và để lại **Clo dư bảo vệ đường ống**, nhưng sinh sản phẩm phụ (THMs) và độc với thủy sinh nếu xả dư; **Đèn UV** khử trùng tức thì bằng tia 254 nm, **không hóa chất, không Clo dư**, nhưng đòi hỏi nước đầu ra phải rất trong (**TSS < 10–15 mg/L, UVT ≥ 65%**).\n\n" +
          "• **Bể tiếp xúc:** `Clo` cần bể zic-zac L:W ≥ 40:1, HRT ≥ 30 phút (Q_avg) vs `UV` chỉ cần kênh hẹp vài giây.\n" +
          "• **Bảo trì:** `Clo` châm hóa chất liên tục; `UV` cần vệ sinh ống thạch anh chống bám cặn và thay bóng sau ~9.000–12.000 giờ.",
      },
      en: {
        title: "Disinfection Comparison: Chlorine (NaOCl) vs. UV",
        body: "**Core Difference:** **Chlorine** has low CAPEX and leaves a protective residual, but forms DBPs and may require dechlorination; **UV (254 nm)** is chemical-free and instant, but demands clear water (**TSS < 10–15 mg/L, UVT ≥ 65%**).\n\n" +
          "• **Footprint:** `Chlorine` needs a serpentine contact basin (≥30 min avg / 15 min peak) vs `UV` takes seconds in a compact channel.",
      },
    },
  ];

  const OFFLINE_COMPARE_RE = /\b(khac nhau|so sanh|phan biet|vs\.?|versus|compare|comparison|difference|differ|better than|hay la|chon.*nao|nen dung|nen chon|diferencia|comparar)\b|違い|比較|区别|对比|الفرق|مقارنة/i;

  function isComparisonQuery(query) {
    return OFFLINE_COMPARE_RE.test(foldOfflineText(query)) || OFFLINE_COMPARE_RE.test(String(query || ""));
  }

  function matchCuratedComparison(query, respLang) {
    const f = foldOfflineText(query);
    const qToks = new Set(
      (f.match(/[a-z0-9/.]+/g) || []).map((w) => w.replace(/^\.+|\.+$/g, "")).filter(Boolean)
    );
    function hasAny(list) {
      for (const k of list) {
        if (k.length <= 4 && /^[a-z0-9/]+$/.test(k)) {
          if (qToks.has(k)) return true;
        } else if (f.includes(k)) {
          return true;
        }
      }
      return false;
    }
    for (const cmp of OFFLINE_COMPARISONS) {
      if (hasAny(cmp.a) && hasAny(cmp.b)) {
        const loc = respLang === "vi" ? cmp.vi : cmp.en;
        return { id: cmp.id, title: loc.title, body: loc.body, lab_url: cmp.lab_url || "" };
      }
    }
    return null;
  }

  const OFFLINE_STOPWORDS = new Set([
    // Vietnamese conversational & ultra-generic water/process words (prevents "biện pháp" -> "chế biến" / "nước thải" -> "lò mổ")
    "cho", "hoi", "thu", "xin", "ban", "minh", "toi", "nay", "kia", "day", "nay", "the", "nao", "sao", "tai", "vi",
    "la", "gi", "cua", "cac", "nhung", "mot", "hai", "trong", "voi", "va", "hay", "hoac", "giua", "su", "khac", "nhau",
    "so", "sanh", "phan", "biet", "chon", "nen", "dung", "cach", "bien", "phap", "pho", "hien", "nay", "thuong", "hay",
    "cong", "nghe", "he", "thong", "phuong", "xu", "ly", "nuoc", "thai", "loai", "nhu", "khi", "nao", "bao", "nhieu",
    "duoc", "khong", "co", "can", "phai", "de", "ra", "vao", "len", "xuong", "ve", "bang", "tu", "den", "qua", "nhieu",
    // English stopwords
    "what", "how", "why", "when", "where", "which", "who", "the", "and", "for", "with", "from", "that", "this",
    "are", "was", "were", "can", "could", "should", "would", "between", "difference", "compare", "comparison",
    "vs", "versus", "common", "popular", "method", "methods", "process", "processes", "system", "systems",
    "water", "wastewater", "treatment", "plant", "about", "explain", "tell", "give", "used", "using", "use",
  ]);

  const DOMESTIC_INTENT_RE = /\b(sinh hoat|do thi|chung cu|toa nha|khu dan cu|khach san|resort|domestic|municipal|sewage|sanitary|jokaso)\b/;
  const INDUSTRIAL_SPEC_TERMS = [
    { q: /\b(lo mo|giet mo|slaughter|meat|poultry)\b/, c: /\b(lo mo|giet mo|slaughter|meat|poultry)\b/ },
    { q: /\b(det nhuom|textile|dye)\b/, c: /\b(det nhuom|textile|dye)\b/ },
    { q: /\b(ri rac|bai rac|leachate|landfill)\b/, c: /\b(ri rac|bai rac|leachate|landfill)\b/ },
    { q: /\b(xi ma|kim loai nang|plating|heavy metal|crom|cyanide)\b/, c: /\b(xi ma|plating|electroplating|cyanide)\b/ },
    { q: /\b(thuy san|che bien ca|seafood|fish|shrimp)\b/, c: /\b(thuy san|seafood)\b/ },
    { q: /\b(bia|ruou|brewery|beverage)\b/, c: /\b(bia|brewery)\b/ },
    { q: /\b(giay|bot giay|pulp|paper)\b/, c: /\b(pulp|paper mill|bot giay)\b/ },
    { q: /\b(benh vien|y te|hospital|medical)\b/, c: /\b(benh vien|hospital|medical)\b/ },
  ];

  const CASE_SENSITIVE_GLOSS_KEYS = new Set(["do", "ro", "was", "ct", "ir"]);
  function searchOfflineGlossary(query, respLang) {
    const rawQ = String(query || "");
    const f = foldOfflineText(rawQ);
    const qTokens = new Set(
      (f.match(/[a-z0-9/.]+/g) || []).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w.length >= 2)
    );
    const rawUpperTokens = new Set((rawQ.match(/\b[A-Z]{2,5}\b/g) || []));
    const isVi = respLang === "vi";
    const hits = [];
    for (const g of OFFLINE_GLOSSARY) {
      let score = 0;
      for (const k of g.keys) {
        if (CASE_SENSITIVE_GLOSS_KEYS.has(k)) {
          // Prevent Vietnamese "do"/"rõ" and English "was" from hijacking natural questions!
          if (rawUpperTokens.has(k.toUpperCase())) score = Math.max(score, 30);
        } else if (k.length <= 3) {
          if (qTokens.has(k)) score = Math.max(score, 30);
        } else if (f.includes(k)) {
          score = Math.max(score, 26 + k.length * 0.2);
        }
      }
      if (score > 0) {
        const loc = isVi ? g.vi : g.en;
        hits.push({
          score,
          card: {
            id: `GLOSS-${g.keys[0]}`,
            title: g.en.title,
            title_vi: g.vi.title,
            summary: g.en.summary,
            summary_vi: g.vi.summary,
            constants: loc.constants,
            tip: loc.tip,
            lab_url: g.lab_url || "",
            vn_refs: ["Sổ tay Kỹ thuật WaterTech (Offline)"],
            intl_refs: ["WaterTech Engineering Handbook (Offline)"],
            isGlossary: true,
          },
        });
      }
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, 2).map((x) => x.card);
  }

  /* ── Distilled 6-Language Neural Semantic Router Loader (1.06 MB INT8, < 1 ms, Zero Hallucination) ── */
  const ROUTER_JS_URL = `${ASSETS_PREFIX}kb_semantic_router.js?v=7`;
  const WEB_STT_JS_URL = `${ASSETS_PREFIX}tinyasr_web_stt.js?v=3`;
  const WEB_VISION_JS_URL = `${ASSETS_PREFIX}vision_web_offline.js?v=2`;
  let webSttScriptPromise = null;
  let webVisionScriptPromise = null;
  function ensureWebOfflineVision() {
    if (window.WaterTechWebOfflineVision) {
      return Promise.resolve(window.WaterTechWebOfflineVision);
    }
    if (webVisionScriptPromise) return webVisionScriptPromise;
    webVisionScriptPromise = new Promise((resolve) => {
      try {
        const s = document.createElement("script");
        s.src = WEB_VISION_JS_URL;
        s.async = true;
        s.onload = () => resolve(window.WaterTechWebOfflineVision || null);
        s.onerror = () => {
          webVisionScriptPromise = null;
          resolve(null);
        };
        document.head.appendChild(s);
      } catch (_) {
        webVisionScriptPromise = null;
        resolve(null);
      }
    });
    return webVisionScriptPromise;
  }
  function ensureWebOfflineStt() {
    if (window.WaterTechWebOfflineStt) {
      return Promise.resolve(window.WaterTechWebOfflineStt);
    }
    if (webSttScriptPromise) return webSttScriptPromise;
    webSttScriptPromise = new Promise((resolve) => {
      try {
        const s = document.createElement("script");
        s.src = WEB_STT_JS_URL;
        s.async = true;
        s.onload = () => resolve(window.WaterTechWebOfflineStt || null);
        s.onerror = () => {
          webSttScriptPromise = null;
          resolve(null);
        };
        document.head.appendChild(s);
      } catch (_) {
        webSttScriptPromise = null;
        resolve(null);
      }
    });
    return webSttScriptPromise;
  }
  let routerScriptPromise = null;
  function ensureSemanticRouter() {
    if (window.WaterTechKbRouter && window.WaterTechKbRouter.isReady()) {
      return Promise.resolve(true);
    }
    if (window.WaterTechKbRouter) {
      return window.WaterTechKbRouter.preload();
    }
    if (routerScriptPromise) return routerScriptPromise;
    routerScriptPromise = new Promise((resolve) => {
      try {
        const s = document.createElement("script");
        s.src = ROUTER_JS_URL;
        s.async = true;
        s.onload = () => {
          if (window.WaterTechKbRouter && typeof window.WaterTechKbRouter.preload === "function") {
            window.WaterTechKbRouter.preload().then(resolve).catch(() => resolve(false));
          } else {
            resolve(false);
          }
        };
        s.onerror = () => resolve(false);
        document.head.appendChild(s);
      } catch (_) {
        resolve(false);
      }
    });
    return routerScriptPromise;
  }

  function localSearchKB(kb, query, activePage, uiLang) {
    if (isOfflineSmallTalkQuery(query)) return [];
    const respLang = detectQueryLang(query, uiLang);
    const glossaryHits = (respLang === "en" || respLang === "vi") ? searchOfflineGlossary(query, respLang) : [];
    const foldedQ = foldOfflineText(query);
    const allRawTokens = (foldedQ.match(/[a-z0-9.:/-]+/g) || [])
      .map((w) => w.replace(/^[.:/-]+|[.:/-]+$/g, ""))
      .filter((w) => w.length >= 2);
    const rawTokens = allRawTokens.filter((w) => !OFFLINE_STOPWORDS.has(w));
    if (!rawTokens.length && !allRawTokens.length) return glossaryHits;

    // Expand bilingual wastewater synonyms cleanly (only on meaningful content tokens & multi-word phrases)
    const expanded = new Set(rawTokens);
    for (const grp of WT_OFFLINE_SYNONYMS) {
      let hit = false;
      for (const term of grp) {
        if ((term.includes(" ") && foldedQ.includes(term)) || rawTokens.includes(term)) {
          hit = true;
          break;
        }
      }
      if (hit) {
        for (const term of grp) {
          if (!OFFLINE_STOPWORDS.has(term)) expanded.add(term);
        }
      }
    }
    const tokens = Array.from(expanded);
    const allCards = [...((kb && kb.cards) || []), ...loadCachedProCards()];
    if (!allCards.length) return glossaryHits;

    const isDomesticAsk = DOMESTIC_INTENT_RE.test(foldedQ);
    const pageToMatch = activePage || currentFile;
    function termMatches(hayText, tokenSet, term) {
      if (term.length <= 3 && /^[a-z0-9]+$/.test(term)) {
        return tokenSet.has(term);
      }
      return hayText.includes(term);
    }
    const scored = allCards.map((c) => {
      const fTitle = foldOfflineText(`${c.title || ""} ${c.title_vi || ""}`);
      const fConst = foldOfflineText(`${c.constants || ""} ${c.constants_vi || ""}`);
      const fSum = foldOfflineText(`${c.summary || ""} ${c.summary_vi || ""}`);
      const fTags = foldOfflineText(`${c.category || ""} ${(c.tags || []).join(" ")} ${(c.vn_refs || []).join(" ")} ${(c.intl_refs || []).join(" ")}`);
      const hay = `${fTitle} ${fConst} ${fSum} ${fTags}`;
      const titleSet = new Set(fTitle.match(/[a-z0-9]+/g) || []);
      const constSet = new Set(fConst.match(/[a-z0-9]+/g) || []);
      const sumSet = new Set(fSum.match(/[a-z0-9]+/g) || []);
      const tagSet = new Set(fTags.match(/[a-z0-9]+/g) || []);
      const haySet = new Set(hay.match(/[a-z0-9]+/g) || []);

      let score = 0;
      if (foldedQ.length >= 6 && hay.includes(foldedQ)) score += 14;
      for (const t of rawTokens) {
        if (termMatches(fTitle, titleSet, t)) score += 6.5;
        if (termMatches(fConst, constSet, t)) score += 5.0;
        if (termMatches(fSum, sumSet, t)) score += 2.2;
        if (termMatches(fTags, tagSet, t)) score += 2.0;
      }
      for (const t of tokens) {
        if (rawTokens.includes(t)) continue;
        if (termMatches(fTitle, titleSet, t)) score += 2.2;
        else if (termMatches(fConst, constSet, t)) score += 1.8;
        else if (termMatches(hay, haySet, t)) score += 0.7;
      }
      // Domain-intent guardrail: prevent domestic sewage questions from matching niche industrial streams (e.g. slaughterhouse!)
      let domainPenalty = 0;
      for (const rule of INDUSTRIAL_SPEC_TERMS) {
        const qHas = rule.q.test(foldedQ);
        const cHas = rule.c.test(fTitle);
        if (qHas && cHas) score += 14;
        else if (isDomesticAsk && !qHas && cHas) domainPenalty += 28;
      }
      if (score > 0 && c.lab_url && pageToMatch && c.lab_url.endsWith(pageToMatch)) score += 2.5;
      score = Math.max(0, score - domainPenalty);
      return { card: c, score, kwScore: score, semScore: 0, domainPenalty };
    });

    // Hybrid Neural Semantic Fusion (6-lang distilled E5-96 router, < 1 ms, bit-verified!)
    let usedSemantic = false;
    try {
      if (window.WaterTechKbRouter && window.WaterTechKbRouter.isReady()) {
        const semHits = window.WaterTechKbRouter.search(query, 8);
        if (semHits && semHits.length) {
          const topSim = semHits[0].score;
          const fifthSim = semHits[Math.min(4, semHits.length - 1)].score;
          const semStrong = (topSim >= 0.14) || ((topSim - fifthSim) >= 0.08 && topSim >= 0.06);
          if (semStrong) {
            usedSemantic = true;
            const byId = new Map(scored.map((x) => [x.card.id, x]));
            semHits.forEach((sh, rank) => {
              const row = byId.get(sh.id);
              if (!row || row.domainPenalty > 0) return;
              row.semScore = sh.score;
              // Calibrated hybrid boost: exact keywords stay #1, while paraphrased / ES / JA / ZH / AR jump cleanly!
              const rrfBoost = 11.5 / (rank + 1.8);
              const simBoost = Math.max(0, sh.score) * 14.0;
              row.score += rrfBoost + simBoost;
            });
          }
        }
      }
    } catch (_) {}

    const kbHits = scored
      .filter((x) => x.domainPenalty === 0 && (x.kwScore >= 4.0 || (usedSemantic && x.semScore >= 0.10)))
      .sort((a, b) => b.score - a.score)
      .slice(0, glossaryHits.length ? 2 : 3)
      .map((x) => {
        if (usedSemantic && x.semScore >= 0.10) {
          return Object.assign({}, x.card, { _semUsed: true, _semScore: x.semScore });
        }
        return x.card;
      });

    return [...glossaryHits, ...kbHits].slice(0, 3);
  }

  function cleanOfflineTitle(t) {
    return String(t || "").replace(/^\s*\d+[.)]\s+/, "").trim();
  }

  /* ── Lazy-loaded 4-Language Offline KB Packs (ES / JA / ZH / AR — keeps public_kb.json light!) ── */
  const kbLangCache = {};
  const kbLangPromises = {};
  function ensureKbLangPack(lang) {
    const l = String(lang || "en").toLowerCase().slice(0, 2);
    if (l !== "es" && l !== "ja" && l !== "zh" && l !== "ar") return Promise.resolve(null);
    if (kbLangCache[l]) return Promise.resolve(kbLangCache[l]);
    if (kbLangPromises[l]) return kbLangPromises[l];
    const url = `${ASSETS_PREFIX}i18n/kb_${l}.json?v=2`;
    kbLangPromises[l] = fetch(url)
      .then((res) => (res && res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.cards) {
          kbLangCache[l] = data.cards;
          return data.cards;
        }
        return null;
      })
      .catch(() => null);
    return kbLangPromises[l];
  }

  const OFFLINE_UI_STRINGS = {
    en: {
      hdrNeural: "📡 **Offline Quick-Lookup · ⚡ Neural Semantic Router (6-Lang)** *(Verified handbook — `<1 ms`, 0% hallucination)*",
      hdrBasic: "📡 **Offline Quick-Lookup** *(Verified local engineering handbook — reconnect for full Gemini Deep RAG)*",
      best: "💡 **Best Match: ",
      more: "📚 **Related Handbook Cards**",
      consts: "Key numbers",
      tip: "Field tip",
      ref: "Ref",
      lab: "Open Offline Interactive Lab",
      empty: "📡 **Offline Quick-Lookup** — No exact card matched yet. Try concise engineering terms like **MLSS**, **SVI / SV30**, **8.34**, **7.14 alkalinity**, **HRT / SRT**, **F/M**, **0.3 grit**, **MBR**, **UASB**, **DAF**, or **buoyancy**."
    },
    vi: {
      hdrNeural: "📡 **Tra nhanh Offline · ⚡ AI Ngữ nghĩa (6 ngôn ngữ)** *(Sổ tay chuẩn — `<1 ms`, 0% bịa số)*",
      hdrBasic: "📡 **Chế độ Tra nhanh Offline** *(Sổ tay kỹ thuật chuẩn — phản hồi tức thì, 0% bịa số liệu)*",
      best: "💡 **Trả lời sát nhất: ",
      more: "📚 **Tài liệu liên quan thêm**",
      consts: "Thông số / Công thức",
      tip: "Mẹo hiện trường",
      ref: "Nguồn",
      lab: "Mở bài Lab mô phỏng Offline",
      empty: "📡 **Tra nhanh Offline** — Chưa tìm thấy thẻ khớp chính xác trong Sổ tay Offline. Hãy thử gõ ngắn gọn: **MLSS**, **SV30 / SVI**, **BOD / COD**, **HRT / SRT**, **F/M**, **7.14 độ kiềm**, **8.34 Clorin**, **bùn nổi**, **MBBR**, **MBR**, **UASB**, **DAF**, **QCVN 14:2025**, hoặc **chống đẩy nổi**."
    },
    es: {
      hdrNeural: "📡 **Consulta Offline · ⚡ Enrutador Semántico Neuronal (6 idiomas)** *(Manual verificado — `<1 ms`, 0% alucinaciones)*",
      hdrBasic: "📡 **Consulta Rápida Offline** *(Manual técnico verificado — reconéctate para Gemini Deep RAG completo)*",
      best: "💡 **Mejor coincidencia: ",
      more: "📚 **Tarjetas técnicas relacionadas**",
      consts: "Parámetros clave",
      tip: "Consejo de campo",
      ref: "Fuente",
      lab: "Abrir laboratorio interactivo Offline",
      empty: "📡 **Consulta Offline** — Aún no hay coincidencia exacta. Prueba términos concisos como **MLSS**, **SVI / SV30**, **8.34**, **7.14 alcalinidad**, **HRT / SRT**, **F/M**, **MBR**, **UASB**, **DAF** o **flotación**."
    },
    ja: {
      hdrNeural: "📡 **オフライン検索 · ⚡ 多言語ニューラル検索 (6言語)** *(検証済ハンドブック — `<1 ms`・ハルシネーション0%)*",
      hdrBasic: "📡 **オフライン高速検索** *(検証済エンジニアリング基準 — 詳細なAI解析は再接続時)*",
      best: "💡 **最も関連性の高い回答: ",
      more: "📚 **関連ハンドブック**",
      consts: "主要数値・公式",
      tip: "現場のヒント",
      ref: "出典",
      lab: "オフライン対話型ラボを開く",
      empty: "📡 **オフライン検索** — 完全一致が見つかりませんでした。**MLSS**、**SVI / SV30**、**8.34**、**7.14 アルカリ度**、**HRT / SRT**、**F/M**、**MBR**、**UASB**、**DAF** などで試してください。"
    },
    zh: {
      hdrNeural: "📡 **离线速查 · ⚡ 神经语义路由 (6语言)** *(经核验手册 — `<1 ms`，零幻觉)*",
      hdrBasic: "📡 **离线快速查询** *(经核验工程手册 — 联网后启用 Gemini 深度 RAG)*",
      best: "💡 **最相关解答: ",
      more: "📚 **相关工程卡片**",
      consts: "核心参数 / 公式",
      tip: "现场提示",
      ref: "参考依据",
      lab: "打开离线互动仿真实验",
      empty: "📡 **离线速查** — 暂未匹配到精确卡片。请尝试输入 **MLSS**、**SVI / SV30**、**8.34**、**7.14 碱度**、**HRT / SRT**、**F/M**、**MBR**、**UASB**、**DAF** 等关键词。"
    },
    ar: {
      hdrNeural: "📡 **بحث سريع بدون إنترنت · ⚡ موجّه دلالي عصبي (6 لغات)** *(دليل موثّق — `<1 ms`، بدون هلوسة)*",
      hdrBasic: "📡 **بحث سريع بدون إنترنت** *(دليل هندسي موثّق — اتصل بالإنترنت لتفعيل Gemini RAG الكامل)*",
      best: "💡 **أفضل مطابقة: ",
      more: "📚 **بطاقات هندسية ذات صلة**",
      consts: "القيم / المعادلات الأساسية",
      tip: "نصيحة ميدانية",
      ref: "المرجع",
      lab: "فتح المختبر التفاعلي بدون إنترنت",
      empty: "📡 **بحث بدون إنترنت** — لم يُعثر على مطابقة دقيقة بعد. جرّب مصطلحات مختصرة مثل **MLSS** أو **SVI / SV30** أو **8.34** أو **7.14** أو **HRT / SRT** أو **MBR** أو **UASB** أو **DAF**."
    }
  };

  /* FAITH_GATE_START */
  // Deterministic anti-hallucination gate: every number in a local-LLM draft must already exist in the
  // verified context (or the question). Catches invented limits (e.g. "Cr(VI) <= 10 mg/L") and bad
  // arithmetic; it cannot catch mis-attributed words, so the verified card always stays on screen.
  function faithNormalizeNumbers(text) {
    const out = new Set();
    const re = /(?<![A-Za-z\u00C0-\u1EF9_])\d+(?:[.,]\d+)*/g;
    const m = String(text || "").match(re) || [];
    for (const raw of m) {
      let t = raw;
      if (/^\d{1,3}(?:[.,]\d{3})+$/.test(t)) t = t.replace(/[.,]/g, "");
      else t = t.replace(",", ".");
      const n = Number(t);
      if (Number.isFinite(n)) out.add(String(n));
    }
    return out;
  }

  function numericFaithGate(answer, context, query) {
    const allowed = faithNormalizeNumbers(`${context}\n${query}`);
    const bad = [];
    for (const n of faithNormalizeNumbers(answer)) {
      const v = Number(n);
      if (Number.isInteger(v) && v >= 1 && v <= 5) continue; // enumerations / small counts
      if (!allowed.has(n)) bad.push(n);
    }
    // Fractions like "1/3" are made of tiny allowed integers, so check them verbatim.
    const ctxFlat = `${context}\n${query}`.replace(/\s+/g, "");
    const fracs = String(answer || "").match(/(?<![\d.,])\d+\s*\/\s*\d+(?!\d)/g) || [];
    for (const f of fracs) {
      const flat = f.replace(/\s+/g, "");
      if (!ctxFlat.includes(flat)) bad.push(flat);
    }
    return { ok: bad.length === 0, bad };
  }
  /* FAITH_GATE_END */

  async function tryOfflineProLlm(q, hits, respLang, thinkingEl, scrollContainer, instantHtml) {
    const api = (window.top && window.top.WaterTechOfflinePro) || window.WaterTechOfflinePro;
    if (!api || typeof api.generate !== "function" || typeof api.status !== "function") return null;
    if (localStorage.getItem("wt_offline_pro_enabled_v1") === "0") return null;
    let isVip = false;
    try {
      isVip = Boolean((localStorage.getItem("wt_pro_key") || "").trim()) ||
        Boolean(window.WaterTechVIP && typeof window.WaterTechVIP.isVerifiedPro === "function" && window.WaterTechVIP.isVerifiedPro());
    } catch (_) {}
    if (!isVip) return null;

    let st = null;
    try { st = await api.status(); } catch (_) { return null; }
    const hasAnyInstalled = Boolean(st && (st.installed || (Array.isArray(st.tiers) && st.tiers.some((t) => t && t.installed))));
    if (!hasAnyInstalled) return null;
    const resolvedTier = (st.installed && st.active_tier) ? st.active_tier
      : ((Array.isArray(st.tiers) && st.tiers.find((t) => t && t.installed)?.tier) || "standard");
    const isUltra = resolvedTier === "ultra";
    const isVi = respLang === "vi";
    const llmBadgeTitle = isUltra
      ? (isVi ? "🏆 Qwen3-4B Ultra Offline (100% · 0 mạng)" : "🏆 Qwen3-4B Ultra Offline (100% · 0 net)")
      : (isVi ? "🧠 Qwen3-1.7B Offline Pro (0 mạng)" : "🧠 Qwen3-1.7B Offline Pro (0 net)");

    const pack = (respLang === "es" || respLang === "ja" || respLang === "zh" || respLang === "ar")
      ? (kbLangCache[respLang] || null)
      : null;
    // Compact Top-2 snippets (<= ~170 tokens) for 3x faster mobile CPU prefill!
    const ctxParts = (hits || []).slice(0, 2).map((h, i) => {
      const tr = (pack && h.id && pack[h.id]) ? pack[h.id] : null;
      const ttl = cleanOfflineTitle(tr ? tr.t : ((isVi && h.title_vi) ? h.title_vi : h.title));
      const sum = String(tr ? tr.s : (isVi ? (h.summary_vi || h.summary || "") : (h.summary || ""))).slice(0, 180);
      const cst = String(tr ? tr.c : (isVi ? (h.constants_vi || h.constants || "") : (h.constants || ""))).slice(0, 140);
      return `[${i + 1}] ${ttl}: ${sum}${cst ? " (" + cst + ")" : ""}`;
    });
    const glossaryGuard = isVi
      ? "Thuật ngữ chuẩn: MLSS=khối lượng chất rắn lơ lửng (mg/L), KHÔNG dùng 'nhiệt lượng'; SVI=chỉ số thể tích bùn (mL/g). Chỉ nêu số liệu có trong mục [1]-[2], trả lời tối đa 3 câu ngắn."
      : "Use exact units from [1]-[2] only; max 3 concise sentences; never invent formulas or limits.";
    const ctx = `${glossaryGuard}\n${ctxParts.join("\n")}`.slice(0, 740);
    const reqId = `aipro-${Date.now()}`;
    const stopLbl = isVi ? "⏹ Dừng" : "⏹ Stop";
    const loadLbl = isVi ? "Đang đọc ngữ cảnh (prefill)…" : "Reading verified context (prefill)…";

    // Zero blank wait: render verified <1ms card immediately, stream Qwen3 explanation right below!
    thinkingEl.innerHTML =
      `<div data-aipro-instant="1">${instantHtml || ""}</div>` +
      `<div style="margin-top:10px;padding-top:10px;border-top:1px dashed rgba(148,163,184,0.4);">` +
        `<div style="font-size:11px;font-weight:700;opacity:.9;margin-bottom:5px;display:flex;align-items:center;justify-content:space-between;gap:8px;">` +
          `<span>${llmBadgeTitle}</span>` +
          `<button type="button" data-aipro-stop="1" style="border:1px solid #475569;background:transparent;color:inherit;border-radius:999px;padding:2px 8px;font-size:11px;cursor:pointer;">${stopLbl}</button>` +
        `</div>` +
        `<div data-aipro-body="1" style="line-height:1.5;font-size:.94em;">⏳ ${loadLbl}</div>` +
        `<div data-aipro-meta="1" style="font-size:11px;opacity:.7;margin-top:5px;"></div>` +
      `</div>`;

    const bodyEl = thinkingEl.querySelector("[data-aipro-body]");
    const metaEl = thinkingEl.querySelector("[data-aipro-meta]");
    const stopBtn = thinkingEl.querySelector("[data-aipro-stop]");
    if (stopBtn) stopBtn.addEventListener("click", () => { try { api.stop(); } catch (_) {} });

    let acc = "";
    let unlistenTok = null;
    let unlistenPre = null;
    if (typeof api.onPrefill === "function") {
      try {
        unlistenPre = await api.onPrefill((ev) => {
          if (!ev || ev.request_id !== reqId || acc.length > 0) return;
          const pct = Math.round(Number(ev.pct || 0));
          bodyEl.textContent = isVi
            ? `⚙️ Đang đọc ngữ cảnh: ${ev.processed}/${ev.total} tok (${pct}%)…`
            : `⚙️ Reading context: ${ev.processed}/${ev.total} tok (${pct}%)…`;
        });
      } catch (_) {}
    }
    if (typeof api.onToken === "function") {
      try {
        unlistenTok = await api.onToken((ev) => {
          if (!ev || ev.request_id !== reqId) return;
          acc += String(ev.delta || "");
          bodyEl.textContent = acc;
          if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;
        });
      } catch (_) {}
    }

    try {
      const done = await api.generate({
        request_id: reqId,
        query: q,
        context: ctx,
        lang: respLang,
        max_tokens: 180,
        temperature: 0.05,
      });
      if (stopBtn) stopBtn.style.display = "none";
      const outText = (done && done.text) ? done.text : acc;
      if (!outText) throw new Error("Empty model output");
      const gate = numericFaithGate(outText, ctxParts.join("\n"), q);
      if (!gate.ok) {
        try { console.warn("[WT] Qwen3 draft rejected by numeric gate:", gate.bad, outText); } catch (_) {}
        return {
          error: isVi
            ? `đã ẩn bản diễn đạt của Qwen3 vì chứa số liệu không có trong thẻ chuẩn (${gate.bad.slice(0, 4).join(", ")}). Hãy dùng thẻ chuẩn bên dưới.`
            : `Qwen3 draft hidden: it contained numbers not present in the verified card (${gate.bad.slice(0, 4).join(", ")}). Use the verified card below.`,
        };
      }
      bodyEl.innerHTML = renderRichText(outText);
      if (metaEl && done) {
        const secs = (Number(done.elapsed_ms || 0) / 1000).toFixed(1);
        const tps = Number(done.tok_per_sec || 0).toFixed(1);
        const tierTag = (done.tier === "ultra" || isUltra) ? "4B Ultra" : "1.7B";
        const note = isVi
          ? ` · ⚠️ Diễn đạt tham khảo (${tierTag}) — luôn ưu tiên số liệu thẻ chuẩn phía trên`
          : ` · ⚠️ Local ${tierTag} draft — always verify exact numbers against the verified card above`;
        metaEl.textContent = `⚡ ${secs}s · ${tps} tok/s · ${done.tokens} tok${done.stopped ? " (stopped)" : ""} · ${ctxParts.length} KB cards${note}`;
      }
      return outText;
    } catch (err) {
      if (stopBtn) stopBtn.style.display = "none";
      const errMsg = String(err && err.message ? err.message : err);
      return { error: errMsg };
    } finally {
      if (typeof unlistenTok === "function") { try { unlistenTok(); } catch (_) {} }
      if (typeof unlistenPre === "function") { try { unlistenPre(); } catch (_) {} }
    }
  }

  function formatOfflineKbAnswer(hits, uiLang, activePage, maxCards, rawQuery) {
    const respLang = detectQueryLang(rawQuery || "", uiLang);
    const isVi = respLang === "vi";
    const ui = OFFLINE_UI_STRINGS[respLang] || OFFLINE_UI_STRINGS.en;
    const rawTrim = String(rawQuery || "").trim().toLowerCase();
    if (isOfflineVoiceTestQuery(rawTrim)) {
      const vtReply = {
        vi: "👋 A lô! Mình nghe rõ ạ — **mic + STT offline đang hoạt động tốt**. Bạn cứ hỏi ngắn gọn về xử lý nước (VD: **MLSS**, **SV30 / SVI**, **7.14 độ kiềm**, **8.34 Clorin**, **MBBR vs SBR**, **máy ép bùn**) để nhận thẻ chuẩn tức thì!",
        en: "👋 Hello! I hear you clearly — **offline mic + STT is working**. Ask a short wastewater question (e.g. **MLSS**, **SV30 / SVI**, **7.14 alkalinity**, **8.34 chlorine**, **MBBR vs SBR**) for instant verified handbook cards!",
        es: "👋 ¡Hola! Te escucho claro — **el micrófono y STT offline funcionan bien**. Pregunta sobre tratamiento de aguas (ej. **MLSS**, **SV30 / SVI**, **7.14 alcalinidad**, **8.34 cloro**, **MBBR vs SBR**) para ver fichas verificadas al instante.",
        ja: "👋 聞こえています — **オフライン音声認識（STT）は正常に動作しています**。排水処理の用語（例：**MLSS**、**SV30 / SVI**、**7.14 アルカリ度**、**MBBR vs SBR**）を短く質問すると即座に技術カードを表示します。",
        zh: "👋 您好，听得很清楚 — **离线语音识别（STT）运行正常**。请直接提问污水处理问题（如 **MLSS**、**SV30 / SVI**、**7.14 碱度**、**MBBR 与 SBR**）即可即时查看离线技术卡！",
        ar: "👋 أهلاً! أسمعك بوضوح — **الميكروفون وتحويل الصوت إلى نص بدون إنترنت يعملان جيداً**. اسأل سؤالاً مختصراً عن معالجة المياه (مثل **MLSS**، **SV30 / SVI**، **7.14 القلوية**، **MBBR مقابل SBR**) للحصول على البطاقات الفورية!",
      };
      return vtReply[respLang] || vtReply.en;
    }
    if (isOfflineGreetingQuery(rawTrim)) {
      const grReply = {
        vi: "👋 Chào bạn! Mình đang ở chế độ **Offline** — hãy hỏi ngắn gọn về công nghệ hoặc triệu chứng vận hành (VD: **MLSS**, **SV30 / SVI**, **7.14 độ kiềm**, **8.34 Clorin**, **MBBR vs SBR**, **máy ép bùn**) để nhận thẻ chuẩn tức thì!",
        en: "👋 Hello! You're in **Offline** mode — ask about any process or field symptom (e.g. **MLSS**, **SV30 / SVI**, **7.14 alkalinity**, **8.34 chlorine**, **MBBR vs SBR**) for instant verified handbook cards!",
        es: "👋 ¡Hola! Estás en modo **Offline** — consulta cualquier proceso o falla operativa (ej. **MLSS**, **SV30 / SVI**, **7.14 alcalinidad**, **MBBR vs SBR**) para recibir fichas técnicas verificadas.",
        ja: "👋 こんにちは！現在**オフライン**モードです。プロセスや運転トラブル（例：**MLSS**、**SV30 / SVI**、**7.14 アルカリ度**、**MBBR vs SBR**）を質問してください。",
        zh: "👋 您好！当前为**离线模式** — 可直接咨询水处理工艺或运行故障（如 **MLSS**、**SV30 / SVI**、**7.14 碱度**、**MBBR 与 SBR**）获取离线技术卡！",
        ar: "👋 مرحباً! أنت في الوضع **بدون إنترنت** — اسأل عن أي عملية أو عطل تشغيلي (مثل **MLSS**، **SV30 / SVI**، **7.14 القلوية**، **MBBR مقابل SBR**) للحصول على بطاقات فورية!",
      };
      return grReply[respLang] || grReply.en;
    }
    const pack = (respLang === "es" || respLang === "ja" || respLang === "zh" || respLang === "ar")
      ? (kbLangCache[respLang] || null)
      : null;

    // 1. Direct Comparison Synthesizer ("sự khác nhau giữa MBR và MBBR", "so sánh A và B", "A vs B")
    if (isComparisonQuery(rawQuery || "")) {
      const curated = matchCuratedComparison(rawQuery || "", respLang);
      if (curated) {
        const cmpHdr = isVi
          ? "📡 **Trợ lý Offline · ⚖️ So sánh kỹ thuật chuẩn**"
          : "📡 **Offline Assistant · ⚖️ Direct Engineering Comparison**";
        let out = `${cmpHdr}\n\n⚖️ **${curated.title}**\n\n${curated.body}`;
        if (curated.lab_url && (!activePage || activePage === "index.html" || !curated.lab_url.endsWith(activePage))) {
          out += `\n\n• 🧪 [${ui.lab}](${curated.lab_url})`;
        }
        return out;
      }
    }

    const list = (hits || []).slice(0, maxCards || 3);
    if (!list.length) return ui.empty;
    const usedNeural = list.some((h) => h && h._semUsed);
    const hdr = usedNeural ? ui.hdrNeural : ui.hdrBasic;

    function renderCard(h, heading) {
      const tr = (pack && h.id && pack[h.id]) ? pack[h.id] : null;
      const rawTitle = tr ? tr.t : ((isVi && h.title_vi) ? h.title_vi : h.title);
      const title = cleanOfflineTitle(rawTitle);
      const sum = tr ? tr.s : (isVi ? (h.summary_vi || (h.isGlossary ? h.summary : "")) : (h.summary || ""));
      const consts = tr ? tr.c : (isVi ? (h.constants_vi || (h.isGlossary ? h.constants : "")) : (h.constants || ""));
      const tip = tr ? "" : (isVi ? (h.tip_vi || h.tip) : h.tip);
      const refs = (isVi && h.vn_refs && h.vn_refs.length) ? h.vn_refs : (h.intl_refs || []);
      let b = `${heading}${title}**`;
      if (sum) b += `\n${sum}`;
      if (consts) b += `\n• **${ui.consts}:** ${consts}`;
      if (tip) b += `\n• **${ui.tip}:** ${tip}`;
      if (refs.length) b += `\n• *${ui.ref}: ${refs.slice(0, 2).join(" · ")}*`;
      if (h.lab_url && (!activePage || activePage === "index.html" || !h.lab_url.endsWith(activePage))) {
        b += `\n• 🧪 [${ui.lab}](${h.lab_url})`;
      }
      return b;
    }

    // 2. Generic 2-Card Side-by-Side Comparison whenever user compares any 2 distinct matched topics
    if (isComparisonQuery(rawQuery || "") && list.length >= 2) {
      const cmpTitle = isVi ? "⚖️ **So sánh nhanh 2 nội dung liên quan nhất:**" : "⚖️ **Side-by-Side Comparison:**";
      const aBlock = renderCard(list[0], "**1️⃣ ");
      const bBlock = renderCard(list[1], "**2️⃣ ");
      return `${hdr}\n\n${cmpTitle}\n\n${aBlock}\n\n---\n\n${bBlock}`;
    }

    const topBlock = renderCard(list[0], ui.best);
    const rest = list.slice(1);
    if (!rest.length) {
      return `${hdr}\n\n${topBlock}`;
    }
    const moreBlocks = rest.map((h, i) => renderCard(h, `**${i + 2}. `));
    return `${hdr}\n\n${topBlock}\n\n---\n\n${ui.more}\n\n${moreBlocks.join("\n\n")}`;
  }

  function getStarterQuestions(kb, targetFile) {
    const fileToCheck = targetFile || getActiveFileFn() || currentFile;
    const match = (kb.cards || []).find((c) => c.lab_url && c.lab_url.endsWith(fileToCheck));
    if (match && match.starter_questions && match.starter_questions.length) {
      return match.starter_questions.slice(0, 3);
    }
    return [
      "Why is 8.34 used in wastewater math?",
      "Why do grit chambers spin at 0.3 m/s?",
      "Anoxic vs. Anaerobic — what is the difference?",
    ];
  }

  function setDrawerWidth(w) {
    const clamped = Math.max(MIN_W, Math.min(MAX_W, Math.round(w)));
    savedWidth = clamped;
    document.documentElement.style.setProperty("--wt-chat-w", `${clamped}px`);
    localStorage.setItem("wt_chat_width", String(clamped));
  }

  function initUI() {
    const styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    const fab = document.createElement("button");
    fab.id = "wt-chat-fab";
    fab.type = "button";
    fab.setAttribute("aria-label", "Open WaterTech AI Engineering Assistant (Ctrl+K)");
    fab.title = "WaterTech AI Assistant (Ctrl+K)";
    fab.innerHTML = `<span class="wt-dot"></span><span>AI Assistant</span>`;

    const drawer = document.createElement("aside");
    drawer.id = "wt-chat-drawer";
    drawer.setAttribute("aria-label", "WaterTech AI Engineering Tutor");
    drawer.innerHTML = `
      <div id="wt-resize-handle" title="Drag to resize chat panel"></div>
      <div class="wt-head">
        <button class="wt-mobile-back" id="wt-mobile-back-btn" type="button" title="Exit chat" aria-label="Exit chat">←</button>
        <div class="wt-head-title">
          <strong>WaterTech AI Tutor</strong>
          <span id="wt-mode-label">Engineering Knowledge Base · @WaterTechExplained</span>
        </div>
        <div class="wt-head-actions">
          <button class="wt-icon-btn" id="wt-hf-btn" type="button" title="Hands-Free 2-Way Voice Mode" aria-label="Hands-Free 2-Way Voice Mode">🎧</button>
          <button class="wt-icon-btn" id="wt-tts-btn" type="button" title="Voice reply: OFF" aria-label="Toggle voice reply">🔇</button>
          <button class="wt-icon-btn gender-btn" id="wt-voice-gender-btn" type="button" title="Voice gender: Female" aria-label="Toggle voice gender">♀</button>
          <button class="wt-icon-btn" id="wt-new-btn" type="button" title="New chat / Clear" aria-label="New chat">＋</button>
          <button class="wt-icon-btn" id="wt-hist-btn" type="button" title="Saved chat history (VIP)" aria-label="Chat history">🕘</button>
          <button class="wt-icon-btn" id="wt-expand-btn" type="button" title="Expand / Compact width" aria-label="Toggle width">⤢</button>
          <button class="wt-icon-btn wt-close" type="button" aria-label="Close chat">×</button>
        </div>
      </div>
      <div class="wt-ctx-bar" id="wt-ctx-bar"></div>
      <div class="wt-assist-modes" id="wt-assist-modes"></div>
      <div class="wt-builder-guard" id="wt-builder-guard"></div>
      <div class="wt-hist-panel" id="wt-hist-panel"></div>
      <div class="wt-messages" id="wt-messages"></div>
      <div class="wt-starters" id="wt-starters"></div>
      <div class="wt-hf-bar" id="wt-hf-bar">
        <div class="wt-hf-left">
          <span class="wt-hf-meter" id="wt-hf-meter"><i></i><i></i><i></i><i></i></span>
          <span class="wt-hf-text" id="wt-hf-text"></span>
        </div>
        <button class="wt-hf-stop" id="wt-hf-stop" type="button">Stop</button>
      </div>
      <div class="wt-vpack-panel" id="wt-vpack-panel" aria-live="polite"></div>
      <div class="wt-voice-bar" id="wt-voice-bar"></div>
      <div class="wt-photo-tray" id="wt-photo-tray" aria-live="polite"></div>
      <input type="file" id="wt-photo-input" accept="image/*" multiple hidden />
      <form class="wt-form" id="wt-form">
        <button class="wt-photo-btn" id="wt-photo-btn" type="button" title="AI Field Doctor: attach 1–6 plant photos" aria-label="Attach 1 to 6 field photos for AI diagnosis">📷<span class="wt-photo-badge" id="wt-photo-badge">0</span></button>
        <button class="wt-mic" id="wt-mic-btn" type="button" title="Ask by voice" aria-label="Ask by voice">🎙️</button>
        <input class="wt-input" id="wt-input" type="text" placeholder="Ask about SVI, 8.34, MBBR, DAF, UASB..." autocomplete="off" maxlength="400" />
        <button class="wt-send" id="wt-send" type="submit">Ask</button>
      </form>
      <div class="wt-foot">
        <span>${DEFAULT_ENDPOINT ? "AI + RAG Online · Drag left edge to resize" : "Instant KB Search Mode"}</span>
        <div class="wt-foot-links">
          <button class="wt-vpack-link" id="wt-foot-vpack-btn" type="button" style="display:none;">🎙️ Offline</button>
          <button class="wt-vip-link" id="wt-foot-vip-btn" type="button">⚡ VIP</button>
          <a href="https://www.youtube.com/@WaterTechExplained" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:none;">YouTube ↗</a>
        </div>
      </div>
    `;

    document.body.appendChild(fab);

    // Unified 50/50 Split-Pill Bottom Dock on Mobile inside Labs (Tour 60s | Ask AI)
    const isStandaloneLab = location.pathname.includes("/simulations/");
    if (isStandaloneLab) document.body.classList.add("wt-standalone-lab");
    const mobileDock = document.createElement("div");
    mobileDock.id = "wt-mobile-dock";
    mobileDock.setAttribute("role", "group");
    mobileDock.setAttribute("aria-label", "Lab Tour and AI Tutor");
    mobileDock.innerHTML = `
      <button type="button" id="wt-md-tour" class="wt-md-half">
        <span class="wt-md-ico" aria-hidden="true">🎧<span class="wt-md-badge"></span></span>
        <span class="wt-md-tour-lbl">60s Tour</span>
      </button>
      <button type="button" id="wt-md-chat" class="wt-md-half">
        <span class="wt-dot" aria-hidden="true"></span>
        <span class="wt-md-chat-lbl">Ask AI</span>
      </button>
    `;
    document.body.appendChild(mobileDock);
    document.body.appendChild(drawer);

    const msgBox = drawer.querySelector("#wt-messages");
    const ctxBar = drawer.querySelector("#wt-ctx-bar");
    const assistModesBar = drawer.querySelector("#wt-assist-modes");
    const builderGuard = drawer.querySelector("#wt-builder-guard");
    const voiceBar = drawer.querySelector("#wt-voice-bar");
    const vpackPanel = drawer.querySelector("#wt-vpack-panel");
    const footVpackBtn = drawer.querySelector("#wt-foot-vpack-btn");
    const webSttInstalledLangs = new Set();
    let webSttStatusCache = null;
    let webSttDownloading = false;
    let webSttProgressState = null;
    let webSttPanelOpen = false;
    let webSttPanelError = "";
    let webVisionInstalled = false;
    let webVisionDownloading = false;
    let webVisionPct = 0;
    let webCoreCached = localStorage.getItem("wt_pwa_core_cached_v1") === "1";
    let webCoreDownloading = false;
    let webCorePct = 0;
    const startersBox = drawer.querySelector("#wt-starters");
    const form = drawer.querySelector("#wt-form");
    const input = drawer.querySelector("#wt-input");
    const photoBtn = drawer.querySelector("#wt-photo-btn");
    const photoBadge = drawer.querySelector("#wt-photo-badge");
    const photoInput = drawer.querySelector("#wt-photo-input");
    const photoTray = drawer.querySelector("#wt-photo-tray");
    const micBtn = drawer.querySelector("#wt-mic-btn");
    const ttsBtn = drawer.querySelector("#wt-tts-btn");
    const voiceGenderBtn = drawer.querySelector("#wt-voice-gender-btn");
    const hfBtn = drawer.querySelector("#wt-hf-btn");
    const hfBar = drawer.querySelector("#wt-hf-bar");
    const hfText = drawer.querySelector("#wt-hf-text");
    const hfMeter = drawer.querySelector("#wt-hf-meter");
    const hfStopBtn = drawer.querySelector("#wt-hf-stop");
    const sendBtn = drawer.querySelector("#wt-send");
    const closeBtn = drawer.querySelector(".wt-close");
    const mobileBackBtn = drawer.querySelector("#wt-mobile-back-btn");
    const expandBtn = drawer.querySelector("#wt-expand-btn");
    const newBtn = drawer.querySelector("#wt-new-btn");
    const histBtn = drawer.querySelector("#wt-hist-btn");
    const histPanel = drawer.querySelector("#wt-hist-panel");
    const resizeHandle = drawer.querySelector("#wt-resize-handle");
    const footVipBtn = drawer.querySelector("#wt-foot-vip-btn");

    const VIP_SESS_KEY = "wt_vip_sessions_v1";
    let activeSessionId = "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    let activeSessionMode = "general";
    let builderGuardDismissed = false;
    let latestBuilderSpec = null;
    let latestBuilderSummary = null;
    let vipSessions = [];
    let cloudSyncedOnce = false;
    let cloudSyncState = "";

    function isOnBuilderPage() {
      return getActiveLabDocAndFile().file === "custom_process_builder.html";
    }

    function getCurrentBuilderSpec() {
      if (typeof window.__WT_GET_SPEC === "function") {
        try { return window.__WT_GET_SPEC(); } catch (_) {}
      }
      const frame = document.getElementById("lab-iframe");
      if (frame && frame.contentWindow && typeof frame.contentWindow.__WT_GET_SPEC === "function") {
        try { return frame.contentWindow.__WT_GET_SPEC(); } catch (_) {}
      }
      return latestBuilderSpec;
    }

    function applyBuilderSpecToPage(spec) {
      if (!spec || typeof spec !== "object") return false;
      latestBuilderSpec = spec;
      if (typeof window.__WT_APPLY_SPEC === "function") {
        try { window.__WT_APPLY_SPEC(spec); return true; } catch (_) {}
      }
      const frame = document.getElementById("lab-iframe");
      if (frame && frame.contentWindow) {
        try {
          frame.contentWindow.postMessage({ type: "wt:apply_spec", spec }, "*");
          return true;
        } catch (_) {}
      }
      return false;
    }

    window.addEventListener("message", (ev) => {
      if (ev.data && ev.data.type === "wt:builder_state" && ev.data.spec) {
        latestBuilderSpec = ev.data.spec;
        latestBuilderSummary = ev.data.summary || null;
      }
    });

    function getDeviceIdSafe() {
      let id = (localStorage.getItem("wt_device_id") || "").trim();
      if (!id || id.length < 8) {
        id =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem("wt_device_id", id);
      }
      return id;
    }

    function isVipNow() {
      return Boolean((localStorage.getItem("wt_pro_key") || "").trim());
    }

    function loadLocalSessions() {
      try {
        const raw = JSON.parse(localStorage.getItem(VIP_SESS_KEY) || "[]");
        return Array.isArray(raw) ? raw.slice(0, 15) : [];
      } catch {
        return [];
      }
    }

    function saveLocalSessions() {
      try {
        localStorage.setItem(VIP_SESS_KEY, JSON.stringify(vipSessions.slice(0, 15)));
      } catch (_) {}
    }

    function mergeSessions(localList, cloudList) {
      const map = new Map();
      [...(cloudList || []), ...(localList || [])].forEach((s) => {
        if (!s || !s.id || !Array.isArray(s.messages) || !s.messages.length) return;
        const prev = map.get(s.id);
        if (!prev || (s.updatedAt || 0) > (prev.updatedAt || 0)) {
          map.set(s.id, s);
        }
      });
      return Array.from(map.values())
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
        .slice(0, 15);
    }

    async function syncCloudHistory(mode) {
      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      if (!proKey || !DEFAULT_ENDPOINT) return;
      try {
        const res = await fetch(DEFAULT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: mode === "save" ? "chat_history_save" : "chat_history_get",
            pro_key: proKey,
            device_id: getDeviceIdSafe(),
            sessions: mode === "save" ? vipSessions.slice(0, 15) : undefined,
          }),
        });
        if (!res.ok) return;
        const d = await res.json();
        if (mode === "get" && Array.isArray(d.sessions)) {
          vipSessions = mergeSessions(vipSessions, d.sessions);
          saveLocalSessions();
          cloudSyncedOnce = true;
          cloudSyncState = d.cloud_enabled ? "☁️" : "";
          renderHistoryPanel();
        } else if (mode === "save" && d.ok) {
          cloudSyncState = "☁️";
          renderHistoryPanel();
        }
      } catch (_) {}
    }

    function saveActiveVipSession(syncRemote = false, specOverride = null) {
      if (!isVipNow() || !history.length) return;
      const firstUser = history.find((m) => m.role === "user");
      const { file: activePage } = getActiveLabDocAndFile();
      const onBuilder = activePage === "custom_process_builder.html" || activeSessionMode === "builder";
      const snapSpec = specOverride || (onBuilder ? getCurrentBuilderSpec() : null);
      const rawTitle = (snapSpec && snapSpec.name && onBuilder)
        ? snapSpec.name
        : (firstUser ? firstUser.text : "WaterTech Chat");
      const title = String(rawTitle || "WaterTech Chat").slice(0, 68);
      const rec = {
        id: activeSessionId,
        title,
        page: activePage,
        mode: onBuilder ? "builder" : "general",
        builderSpec: snapSpec || null,
        updatedAt: Date.now(),
        messages: history.slice(-24),
      };
      vipSessions = [rec, ...vipSessions.filter((s) => s.id !== activeSessionId)].slice(0, 15);
      saveLocalSessions();
      renderHistoryPanel();
      if (syncRemote) syncCloudHistory("save");
    }

    function renderHistoryPanel() {
      if (!histPanel) return;
      const lang = detectStaticLang();
      const isVi = lang === "vi";
      if (!isVipNow()) {
        histPanel.innerHTML = `
          <div class="wt-hist-head"><span>${isVi ? "Lịch sử trò chuyện (VIP)" : "Chat History (VIP)"}</span></div>
          <div style="font-size:12px;color:var(--muted,#8fb1cc);line-height:1.45;">
            ${isVi ? "Thành viên VIP được tự động lưu tối đa 15 phiên hỏi đáp và đồng bộ đám mây trên 3 thiết bị." : "VIP members unlock auto-saved multi-session history (up to 15 threads) & cross-device cloud sync."}
          </div>
          <button type="button" class="wt-vip-card-btn" id="wt-hist-vip-cta" style="align-self:flex-start;">
            ${isVi ? "⚡ Mở khóa / Nhập VIP Key" : "⚡ Unlock / Enter VIP Key"}
          </button>
        `;
        const cta = histPanel.querySelector("#wt-hist-vip-cta");
        if (cta) cta.addEventListener("click", () => openVipTarget("key"));
        return;
      }
      if (!vipSessions.length) {
        histPanel.innerHTML = `
          <div class="wt-hist-head">
            <span>${isVi ? "Lịch sử VIP" : "VIP History"} ${cloudSyncState}</span>
            <span>0/15</span>
          </div>
          <div style="font-size:12px;color:var(--muted,#8fb1cc);">
            ${isVi ? "Chưa có phiên chat nào được lưu. Đặt câu hỏi đầu tiên để tự động lưu!" : "No saved chats yet. Ask your first question to save automatically!"}
          </div>
        `;
        return;
      }
      const itemsHtml = vipSessions
        .map((s) => {
          const isCur = s.id === activeSessionId;
          const dt = new Date(s.updatedAt || Date.now());
          const tm = dt.toLocaleDateString(isVi ? "vi-VN" : "en-US", { month: "short", day: "numeric" }) + " " + dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          const cnt = Math.ceil((s.messages || []).length / 2);
          const isBld = s.mode === "builder" || s.page === "custom_process_builder.html";
          const bldBadge = isBld ? `<span class="wt-hist-badge">${isVi ? "🏗️ Thiết kế" : "🏗️ Builder"}</span>` : "";
          return `
            <div class="wt-hist-item ${isCur ? "active" : ""}" data-sid="${escapeHtml(s.id)}">
              <div class="wt-hist-meta">
                <strong>${bldBadge}${escapeHtml(s.title || "Chat")}</strong>
                <span>${tm} · ${cnt} ${isVi ? "lượt hỏi" : "Q&A"}</span>
              </div>
              <button type="button" class="wt-hist-del" data-del-sid="${escapeHtml(s.id)}" title="${isVi ? "Xóa phiên này" : "Delete"}">×</button>
            </div>`;
        })
        .join("");
      histPanel.innerHTML = `
        <div class="wt-hist-head">
          <span>${isVi ? "Lịch sử VIP" : "VIP History"} ${cloudSyncState}</span>
          <span>${vipSessions.length}/15</span>
        </div>
        ${itemsHtml}
      `;
      histPanel.querySelectorAll(".wt-hist-item").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (e.target && e.target.closest("[data-del-sid]")) return;
          const sid = el.getAttribute("data-sid");
          const target = vipSessions.find((x) => x.id === sid);
          if (target) loadSessionIntoUI(target);
        });
      });
      histPanel.querySelectorAll("[data-del-sid]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const sid = btn.getAttribute("data-del-sid");
          vipSessions = vipSessions.filter((x) => x.id !== sid);
          saveLocalSessions();
          if (sid === activeSessionId) startNewSession(false);
          renderHistoryPanel();
          syncCloudHistory("save");
        });
      });
    }

    function openVipTarget(tab) {
      if (window.WaterTechVIP && typeof window.WaterTechVIP.openModal === "function") {
        window.WaterTechVIP.openModal(tab || "vip");
        return;
      }
      const target = `${LAB_PREFIX}index.html?vip=${encodeURIComponent(tab || "vip")}`;
      window.open(target, "_blank", "noopener");
    }

    function isNetworkUsable() {
      // On Android/iOS Tauri WebView over VPN/company Wi-Fi, WebView often falsely reports
      // navigator.onLine === false even while Rust wt_api_fetch has full internet access.
      if (isNativeBridge()) return netReachable;
      return netReachable && (typeof navigator === "undefined" || navigator.onLine !== false);
    }

    function probeNetworkReachable(timeoutMs) {
      if (!DEFAULT_ENDPOINT) return Promise.resolve(true);
      const ms = Math.max(timeoutMs || 7500, 5000);
      if (typeof fetch === "function") {
        let timer = null;
        const ac = typeof AbortController !== "undefined" ? new AbortController() : null;
        if (ac) timer = setTimeout(() => { try { ac.abort(); } catch (_) {} }, ms);
        return fetch(DEFAULT_ENDPOINT, {
          method: "OPTIONS",
          signal: ac ? ac.signal : undefined,
        })
          .then((res) => {
            if (timer) clearTimeout(timer);
            return Boolean(res && res.status >= 200 && res.status < 500);
          })
          .catch(() => {
            if (timer) clearTimeout(timer);
            return false;
          });
      }
      return new Promise((resolve) => {
        try {
          const xhr = new XMLHttpRequest();
          xhr.open("OPTIONS", DEFAULT_ENDPOINT, true);
          xhr.timeout = ms;
          xhr.onload = () => resolve(xhr.status >= 200 && xhr.status < 500);
          xhr.onerror = () => resolve(false);
          xhr.ontimeout = () => resolve(false);
          xhr.send();
        } catch (_) { resolve(false); }
      });
    }

    function showNetworkBanner(online) {
      const lang = detectStaticLang();
      const vi = String(lang || "").toLowerCase().startsWith("vi");
      let el = document.getElementById("wt-net-banner");
      if (!el) {
        el = document.createElement("div");
        el.id = "wt-net-banner";
        document.body.appendChild(el);
      }
      el.style.cssText = "position:fixed;left:50%;top:calc(env(safe-area-inset-top, 0px) + 62px);bottom:auto;transform:translateX(-50%);z-index:2147483100;max-width:min(calc(100vw - 20px),520px);padding:8px 8px 8px 13px;border-radius:12px;font:700 12px/1.3 system-ui,-apple-system,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.42);pointer-events:none;display:flex;align-items:center;gap:8px;" +
        (online ? "background:rgba(6,78,59,.97);color:#d1fae5;border:1px solid rgba(52,211,153,.8);" : "background:rgba(124,45,18,.97);color:#ffedd5;border:1px solid rgba(251,146,60,.9);");
      el.dataset.online = online ? "1" : "0";
      el.innerHTML = "";
      const txt = document.createElement("span");
      txt.style.cssText = "flex:1;min-width:0;";
      const lCode = String(lang || "en").toLowerCase().slice(0, 2);
      const hasLocalLlm = isNativeBridge();
      const netMsg = {
        vi: { on: "✅ Đã có mạng trở lại — chuyển về Online", off: hasLocalLlm ? "⚠️ Mất mạng — đã chuyển sang Offline (KB + Qwen3 + Voice)" : "⚠️ Mất mạng — đã chuyển sang Offline (Sổ tay AI + Voice STT)", close: "Đóng thông báo" },
        en: { on: "✅ Back online — switched to Online", off: hasLocalLlm ? "⚠️ Offline — switched to Offline mode (KB + Qwen3 + Voice)" : "⚠️ Offline — switched to Offline mode (AI Handbook + Voice STT)", close: "Dismiss notice" },
        es: { on: "✅ Conexión restaurada — modo Online activo", off: hasLocalLlm ? "⚠️ Sin conexión — modo Offline activo (KB + Qwen3 + Voz)" : "⚠️ Sin conexión — modo Offline activo (Manual AI + Voz)", close: "Cerrar aviso" },
        ja: { on: "✅ オンライン復帰 — オンラインモードに切替", off: hasLocalLlm ? "⚠️ オフライン — オフラインモードに切替 (KB + Qwen3 + 音声)" : "⚠️ オフライン — オフラインモードに切替 (AIハンドブック + 音声)", close: "通知を閉じる" },
        zh: { on: "✅ 网络已恢复 — 已切回在线模式", off: hasLocalLlm ? "⚠️ 已离线 — 已切换离线模式 (KB + Qwen3 + 语音)" : "⚠️ 已离线 — 已切换离线模式 (AI手册 + 离线语音)", close: "关闭提示" },
        ar: { on: "✅ عاد الاتصال — تم التبديل للوضع المتصل", off: hasLocalLlm ? "⚠️ دون اتصال — تم التبديل للوضع المحلي (KB + Qwen3 + صوت)" : "⚠️ دون اتصال — تم التبديل للوضع المحلي (دليل AI + صوت)", close: "إغلاق الإشعار" },
      }[lCode] || { on: "✅ Back online — switched to Online", off: "⚠️ Offline — switched to Offline mode (AI Handbook + Voice STT)", close: "Dismiss notice" };
      txt.textContent = online ? netMsg.on : netMsg.off;
      el.appendChild(txt);
      const x = document.createElement("button");
      x.type = "button";
      x.id = "wt-net-banner-close";
      x.setAttribute("aria-label", netMsg.close);
      x.textContent = "✕";
      x.style.cssText = "pointer-events:auto;flex:0 0 auto;border:none;background:rgba(255,255,255,.14);color:inherit;border-radius:999px;width:26px;height:26px;font:800 12px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation;";
      x.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        if (el.__wtHideTimer) { clearTimeout(el.__wtHideTimer); el.__wtHideTimer = null; }
        try { if (el.parentNode) el.parentNode.removeChild(el); } catch (_) {}
      });
      el.appendChild(x);
      if (el.__wtHideTimer) { clearTimeout(el.__wtHideTimer); el.__wtHideTimer = null; }
      el.__wtHideTimer = setTimeout(() => {
        try { if (el && el.parentNode) el.parentNode.removeChild(el); } catch (_) {}
      }, online ? 4000 : 6500);
    }

    function setNetworkReachable(ok, reason) {
      const next = Boolean(ok);
      const changed = next !== netReachable;
      netReachable = next;
      try { window.__WT_NET_ONLINE__ = next; } catch (_) {}
      if (changed) {
        try { syncVipHeader(!next); } catch (_) {}
        showNetworkBanner(next);
        try {
          window.dispatchEvent(new CustomEvent("watertech:networkchange", { detail: { online: next, reason: reason || "" } }));
        } catch (_) {}
      } else if (reason === "init" && !next) {
        showNetworkBanner(false);
      }
    }

    async function checkNetworkNow() {
      if (!DEFAULT_ENDPOINT || netProbeInFlight) return;
      netProbeInFlight = true;
      try {
        const ok = await probeNetworkReachable(3500);
        setNetworkReachable(ok, "probe");
      } finally {
        netProbeInFlight = false;
      }
    }

    function syncVipHeader(forceOffline) {
      const subEl = drawer.querySelector("#wt-mode-label");
      const footSpan = drawer.querySelector(".wt-foot > span");
      const active = Boolean((localStorage.getItem("wt_pro_key") || "").trim());
      const lang = detectStaticLang();
      const isOff = forceOffline === true || !isNetworkUsable();
      if (footVipBtn) {
        footVipBtn.textContent = active ? (lang === "vi" ? "⚡ VIP Đang Bật" : "⚡ VIP Active") : "⚡ VIP";
      }
      if (subEl) {
        if (isOff) {
          subEl.textContent = lang === "vi"
            ? "📡 Chế độ Offline · KB/Router + Calculator + Voice STT"
            : "📡 Offline Mode · KB/Router + Calculator + Voice STT";
        } else if (active) {
          subEl.textContent = lang === "vi" ? "⚡ Chế độ Thành viên VIP · 200 câu/ngày" : "⚡ VIP Pro Active · 200 Q/day Priority";
        } else {
          subEl.textContent = lang === "vi"
            ? "Sổ tay & Trợ lý Kỹ thuật Nước · @WaterTechExplained"
            : "Engineering Knowledge Base · @WaterTechExplained";
        }
      }
      if (footSpan) {
        if (isOff) {
          const hasLocalLlm = isNativeBridge();
          footSpan.textContent = lang === "vi"
            ? (hasLocalLlm ? "📡 Offline · KB + Qwen3 + Voice STT" : "📡 Offline · Sổ tay AI + Voice STT")
            : (hasLocalLlm ? "📡 Offline · KB + Qwen3 + Voice STT" : "📡 Offline · AI Handbook + Voice STT");
        } else {
          footSpan.textContent = lang === "vi" ? "AI + RAG Trực tuyến" : "AI + RAG Online";
        }
      }
    }
    window.addEventListener("offline", () => {
      if (isNativeBridge()) {
        // Verify via Rust wt_api_fetch before trusting WebView's offline event (VPN false-offline guard)
        setTimeout(() => checkNetworkNow(), 400);
      } else {
        setNetworkReachable(false, "offline-event");
      }
    });
    window.addEventListener("online", () => setTimeout(() => checkNetworkNow(), 350));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkNetworkNow();
    });
    setInterval(() => {
      if (document.visibilityState === "visible") checkNetworkNow();
    }, 15000);
    setNetworkReachable(isNativeBridge() ? true : (typeof navigator === "undefined" ? true : navigator.onLine !== false), "init");
    if (isNativeBridge() || typeof navigator === "undefined" || navigator.onLine !== false) {
      setTimeout(() => checkNetworkNow(), 1800);
    }

    function getWelcomeMarkdown(ui, lang, mode) {
      if (mode === "builder") {
        return lang === "vi"
          ? "Chào bạn! Bạn đang ở **Phiên Tư Vấn Thiết Kế Trạm XLNT riêng**.\nHãy gõ hoặc bấm **🎙️ Micro** mô tả nguồn nước thải (**công nghiệp** dệt nhuộm, thủy sản, bia, xi mạ... hoặc **sinh hoạt**) + lưu lượng — tôi sẽ trao đổi làm rõ đầu bài, **in công thức tính toán từng bể** và **tự điền toàn bộ thông số vào sơ đồ bên trái**."
          : "Welcome to your dedicated **WWTP Process Design Consultant** session.\nType or tap **🎙️ Mic** to describe your industrial or municipal wastewater stream — I will clarify the basis of design, **print step-by-step sizing formulas**, and **auto-sync the plant flowsheet & CAD on the left**.";
      }
      return (
        (ui && ui.chatWelcome) ||
        "Hi! I'm the **WaterTech Engineering Tutor**. Ask me about wastewater formulas (8.34, 7.14, F/M, SVI), unit processes, or any simulation lab on this page."
      );
    }

    function syncBuilderGuard() {
      if (!builderGuard) return;
      const onBuilder = isOnBuilderPage();
      if (!onBuilder) {
        builderGuard.classList.remove("open");
        builderGuard.innerHTML = "";
        return;
      }
      if (history.length === 0) {
        activeSessionMode = "builder";
        builderGuardDismissed = false;
        builderGuard.classList.remove("open");
        builderGuard.innerHTML = "";
        return;
      }
      if (activeSessionMode === "builder" || builderGuardDismissed) {
        builderGuard.classList.remove("open");
        builderGuard.innerHTML = "";
        return;
      }
      const lang = detectStaticLang();
      const isVi = lang === "vi";
      const latestSavedBld = vipSessions.find((s) => s.mode === "builder" || s.page === "custom_process_builder.html");
      builderGuard.innerHTML = `
        <div>
          <b>${isVi ? "⚠️ Khuyến nghị tạo Phiên Thiết Kế Trạm riêng" : "⚠️ Dedicated Design Session Recommended"}</b><br/>
          ${
            isVi
              ? "Phiên chat hiện tại đang chứa nội dung từ bài Lab khác. Hãy mở 1 phiên riêng hoàn toàn cho Bộ Thiết Kế để AI tính công thức chuẩn và tự đồng bộ thông số vào sơ đồ công nghiệp/sinh hoạt."
              : "Your current chat thread holds context from another lab. Start a clean Process Builder session so sizing formulas & plant parameters stay isolated and synced."
          }
        </div>
        <div class="wt-bg-actions">
          <button type="button" class="wt-bg-btn" id="wt-bg-new">${isVi ? "⚡ Tạo Phiên Thiết Kế Mới" : "⚡ Start Clean Design Session"}</button>
          ${
            latestSavedBld
              ? `<button type="button" class="wt-bg-btn sec" id="wt-bg-restore">${isVi ? "📂 Mở Phiên Thiết Kế Gần Nhất" : "📂 Resume Last Design"}</button>`
              : ""
          }
          <button type="button" class="wt-bg-btn sec" id="wt-bg-keep">${isVi ? "Để sau" : "Keep Current"}</button>
        </div>
      `;
      builderGuard.classList.add("open");
      const newBldBtn = builderGuard.querySelector("#wt-bg-new");
      if (newBldBtn) newBldBtn.addEventListener("click", () => startNewSession(true, "builder"));
      const restBtn = builderGuard.querySelector("#wt-bg-restore");
      if (restBtn && latestSavedBld) restBtn.addEventListener("click", () => loadSessionIntoUI(latestSavedBld));
      const keepBtn = builderGuard.querySelector("#wt-bg-keep");
      if (keepBtn) {
        keepBtn.addEventListener("click", () => {
          builderGuardDismissed = true;
          activeSessionMode = "builder";
          syncBuilderGuard();
        });
      }
    }

    function startNewSession(focusInput = true, forcedMode = null) {
      if (isSending) return;
      saveActiveVipSession(false);
      history.length = 0;
      activeSessionId = "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
      activeSessionMode = forcedMode || (isOnBuilderPage() ? "builder" : "general");
      builderGuardDismissed = false;
      if (typeof resetChatPhotoCase === "function") resetChatPhotoCase();
      msgBox.innerHTML = "";
      msgBox.appendChild(welcomeDiv);
      const ui = getChatUI();
      const lang = detectStaticLang();
      welcomeDiv.innerHTML = renderRichText(getWelcomeMarkdown(ui, lang, activeSessionMode));
      startersBox.style.display = "flex";
      if (histPanel) histPanel.classList.remove("open");
      if (histBtn) histBtn.classList.remove("active");
      syncBuilderGuard();
      refreshStarters();
      renderHistoryPanel();
      if (focusInput) input.focus();
    }

    function loadSessionIntoUI(sess) {
      if (!sess || isSending) return;
      activeSessionId = sess.id;
      activeSessionMode = sess.mode || (sess.page === "custom_process_builder.html" ? "builder" : "general");
      builderGuardDismissed = false;
      history.length = 0;
      msgBox.innerHTML = "";
      (sess.messages || []).forEach((m) => {
        const uiRole = m.role === "user" ? "user" : "bot";
        appendMsg(uiRole, m.text);
        history.push({ role: m.role, text: m.text });
      });
      if (sess.builderSpec && isOnBuilderPage()) {
        applyBuilderSpecToPage(sess.builderSpec);
      }
      startersBox.style.display = history.length ? "none" : "flex";
      if (histPanel) histPanel.classList.remove("open");
      if (histBtn) histBtn.classList.remove("active");
      syncBuilderGuard();
      renderHistoryPanel();
    }

    if (newBtn) {
      newBtn.addEventListener("click", () => {
        stopSpeaking();
        startNewSession(true);
      });
    }
    if (histBtn && histPanel) {
      histBtn.addEventListener("click", () => {
        const willOpen = !histPanel.classList.contains("open");
        histPanel.classList.toggle("open", willOpen);
        histBtn.classList.toggle("active", willOpen);
        renderHistoryPanel();
        if (willOpen && isVipNow() && !cloudSyncedOnce) {
          syncCloudHistory("get");
        }
      });
    }

    if (isVipNow()) {
      vipSessions = loadLocalSessions();
      renderHistoryPanel();
    }

    if (footVipBtn) {
      footVipBtn.addEventListener("click", () => {
        const active = Boolean((localStorage.getItem("wt_pro_key") || "").trim());
        openVipTarget(active ? "key" : "vip");
      });
    }
    window.addEventListener("watertech:vipchange", () => {
      syncVipHeader();
      if (isVipNow()) {
        vipSessions = loadLocalSessions();
        syncCloudHistory("get");
      }
      renderHistoryPanel();
    });
    syncVipHeader();

    function wireLabLinks(container) {
      if (!container || typeof window.WaterTechOpenLab !== "function") return;
      container.querySelectorAll("a[data-wt-lab]").forEach((a) => {
        a.addEventListener("click", (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          const lf = a.getAttribute("data-wt-lab");
          if (lf) {
            e.preventDefault();
            window.WaterTechOpenLab(`simulations/${lf}`);
          }
        });
      });
    }

    function appendMsg(role, text) {
      const div = document.createElement("div");
      div.className = `wt-msg ${role}`;
      div.innerHTML = role === "bot" ? renderRichText(text) : escapeHtml(text);
      if (role === "bot") wireLabLinks(div);
      msgBox.appendChild(div);
      msgBox.scrollTop = msgBox.scrollHeight;
      return div;
    }

    const welcomeDiv = appendMsg(
      "bot",
      "Hi! I'm the **WaterTech Engineering Tutor**. Ask me about wastewater formulas (8.34, 7.14, F/M, SVI), unit processes, or any simulation lab on this page."
    );

    function refreshStarters(uiOpt, kbOpt) {
      if (!startersBox || startersBox.style.display === "none") return;
      const activeFile = getActiveLabDocAndFile().file;
      const lang = detectStaticLang();
      const ui = getChatUI(uiOpt);
      const labLoc = window.WaterTechI18n ? window.WaterTechI18n.getLabInfo(activeFile, lang) : null;
      const stUi = STATIC_PAGE_UI[lang] || STATIC_PAGE_UI.en;
      let qs = null;
      if (activeFile === "custom_process_builder.html") {
        qs =
          lang === "vi"
            ? [
                "Thiết kế HTXLNT dệt nhuộm 800 m³/ngày, pH 10.5, độ màu cao đạt QCVN 40:2025 Cột A",
                "Thiết kế trạm XLNT chế biến thủy sản 600 m³/ngày nhiều dầu mỡ & COD 2800",
                "Kiểm tra & tự cân chỉnh các cảnh báo trên sơ đồ trạm hiện tại",
              ]
            : [
                "Design an 800 m³/d textile dyeing WWTP (pH 10.5, high color) to Class A",
                "Design a 600 m³/d seafood processing plant (high FOG & COD 2800 mg/L)",
                "Audit & fix all engineering warnings on the current flowsheet",
              ];
      } else if ((isGuidePage || isToolPage) && stUi && Array.isArray(stUi.guideStarters)) {
        qs = stUi.guideStarters;
      } else if (labLoc && labLoc.ask) {
        const base = ui && ui.chatStarters ? ui.chatStarters.slice(0, 2) : [];
        qs = [labLoc.ask, ...base];
      } else if (ui && ui.chatStarters) {
        qs = ui.chatStarters;
      } else if (kbOpt || kbCache) {
        qs = getStarterQuestions(kbOpt || kbCache, activeFile);
      }
      if (!qs || !qs.length) return;
      startersBox.innerHTML = "";
      const photoChipLbl = {
        vi: "🩺 Chẩn đoán sự cố từ ảnh (1–6 ảnh)",
        en: "🩺 Diagnose plant photos (1–6 photos)",
        es: "🩺 Diagnosticar fotos de planta (1–6 fotos)",
        ja: "🩺 現場写真からAI診断（1〜6枚）",
        zh: "🩺 上传现场照片AI会诊（1–6张）",
        ar: "🩺 تشخيص أعطال المحطة بالصور (1–6 صور)",
      };
      const phChip = document.createElement("button");
      phChip.type = "button";
      phChip.className = "wt-chip";
      phChip.textContent = photoChipLbl[lang] || photoChipLbl.en;
      phChip.addEventListener("click", () => {
        if (photoInput) photoInput.click();
      });
      startersBox.appendChild(phChip);
      qs.forEach((q) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wt-chip";
        btn.textContent = q;
        btn.addEventListener("click", () => {
          input.value = q;
          form.dispatchEvent(new Event("submit", { cancelable: true }));
        });
        startersBox.appendChild(btn);
      });
    }

    function syncActiveLabUI() {
      const { doc, file } = getActiveLabDocAndFile();
      const lang = detectStaticLang();
      const stUi = STATIC_PAGE_UI[lang] || STATIC_PAGE_UI.en;
      const onBuilder = file === "custom_process_builder.html";
      if (onBuilder && history.length === 0) {
        activeSessionMode = "builder";
      } else if (!onBuilder && history.length === 0) {
        activeSessionMode = "general";
      }
      if (ctxBar) {
        if (file && file !== "index.html") {
          const title = getActiveLabTitle(file, doc) || file;
          const prefix = onBuilder
            ? (lang === "vi" ? "🏗️ Chế độ Tư Vấn Thiết Kế:" : "🏗️ Process Design Copilot:")
            : isGuidePage
              ? (stUi.guidePrefix || "📖 Guide:")
              : isToolPage
                ? (stUi.toolPrefix || "🧮 Calculator:")
                : (lang === "vi" ? "📍 Đang xem:" : "📍 Active lab:");
          ctxBar.innerHTML = `<span>${escapeHtml(prefix)} ${escapeHtml(title)}</span>`;
          ctxBar.title = title;
          ctxBar.classList.add("active");
        } else {
          ctxBar.innerHTML = "";
          ctxBar.classList.remove("active");
        }
      }
      if (history.length === 0) {
        const ui = getChatUI();
        welcomeDiv.innerHTML = renderRichText(getWelcomeMarkdown(ui, lang, activeSessionMode));
      }
      syncBuilderGuard();
      refreshStarters();
    }

    function applyChatLang(ui) {
      if (!ui) return;
      const fabSpan = fab.querySelector("span:last-child");
      if (fabSpan && ui.chatFab) fabSpan.textContent = ui.chatFab;
      const langDock = detectStaticLang();
      const MD_TOUR = { vi: "Thuyết minh 60s", en: "60s Tour", es: "Tour 60s", ja: "60秒ガイド", zh: "60秒导览", ar: "جولة 60ث" };
      const MD_CHAT = { vi: "Hỏi trợ lý AI", en: "Ask AI", es: "Preguntar IA", ja: "AIに質問", zh: "问AI助手", ar: "اسأل AI" };
      const mdTourLbl = mobileDock.querySelector(".wt-md-tour-lbl");
      const mdChatLbl = mobileDock.querySelector(".wt-md-chat-lbl");
      if (mdTourLbl) mdTourLbl.textContent = MD_TOUR[langDock] || MD_TOUR.en;
      if (mdChatLbl) mdChatLbl.textContent = MD_CHAT[langDock] || MD_CHAT.en;
      const headStrong = drawer.querySelector(".wt-head-title strong");
      const headSub = drawer.querySelector("#wt-mode-label");
      if (headStrong && ui.chatTitle) headStrong.textContent = ui.chatTitle;
      if (headSub && ui.chatSub) headSub.textContent = ui.chatSub;
      if (ui.chatPlaceholder) input.placeholder = ui.chatPlaceholder;
      if (ui.chatSend) sendBtn.textContent = ui.chatSend;
      const footSpan = drawer.querySelector(".wt-foot > span");
      if (footSpan && DEFAULT_ENDPOINT && ui.chatFootOnline) footSpan.textContent = ui.chatFootOnline;
      const langNow = detectStaticLang();
      if (newBtn) newBtn.title = langNow === "vi" ? "Tạo phiên chat mới / Xóa màn hình" : "New chat / Clear";
      if (histBtn) histBtn.title = langNow === "vi" ? "Lịch sử chat đã lưu (VIP)" : "Saved chat history (VIP)";
      syncVoiceButtons();
      renderHistoryPanel();
      if (typeof syncWebVoicePackUi === "function") syncWebVoicePackUi();
      if (history.length === 0 && ui.chatWelcome) {
        welcomeDiv.innerHTML = renderRichText(ui.chatWelcome);
      }
      syncActiveLabUI();
      syncVipHeader();
    }

    window.addEventListener("watertech:langchange", (e) => {
      if (e.detail && e.detail.ui) applyChatLang(e.detail.ui);
      syncVipHeader();
    });
    window.addEventListener("watertech:labchange", () => {
      syncActiveLabUI();
      syncVipHeader();
    });

    loadKB().then((kb) => {
      if (window.WaterTechI18n) {
        applyChatLang(window.WaterTechI18n.getUI());
        return;
      }
      applyChatLang(getChatUI());
      refreshStarters(null, kb);
    });

    function isCoarseTouchDevice() {
      try {
        return Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
      } catch (_) {
        return false;
      }
    }

    function isMobileFullscreenChat() {
      return !isNativeBridge() && window.innerWidth <= 768;
    }

    let savedMobileChatScrollY = 0;

    function resetDrawerVisualViewport() {
      drawer.style.left = "";
      drawer.style.top = "";
      drawer.style.width = "";
      drawer.style.height = "";
      drawer.style.bottom = "";
      drawer.classList.remove("wt-kbd-open");
    }

    function syncDrawerVisualViewport() {
      if (!isOpen) {
        resetDrawerVisualViewport();
        return;
      }
      const vv = window.visualViewport;
      if (!vv) return;
      const isNarrow = window.innerWidth <= 768 || isCoarseTouchDevice();
      const kbdOpen = isNarrow && (window.innerHeight - vv.height > 90);
      if (kbdOpen) {
        if (isMobileFullscreenChat()) {
          drawer.style.left = `${Math.max(0, Math.round(vv.offsetLeft))}px`;
          drawer.style.width = `${Math.round(vv.width)}px`;
        }
        drawer.style.top = `${Math.max(0, Math.round(vv.offsetTop))}px`;
        drawer.style.height = `${Math.max(240, Math.round(vv.height))}px`;
        drawer.style.bottom = "auto";
        drawer.classList.add("wt-kbd-open");
      } else {
        resetDrawerVisualViewport();
      }
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncDrawerVisualViewport);
      window.visualViewport.addEventListener("scroll", syncDrawerVisualViewport);
    }
    input.addEventListener("focus", () => {
      if (!isOpen) return;
      setTimeout(() => {
        syncDrawerVisualViewport();
        msgBox.scrollTop = msgBox.scrollHeight;
      }, 120);
    });
    input.addEventListener("blur", () => {
      setTimeout(syncDrawerVisualViewport, 120);
    });
    // IME-safe Enter guard (prevents premature submit while composing VI/JA/ZH text)
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && (ev.isComposing || ev.keyCode === 229)) {
        ev.preventDefault();
      }
    });

    function toggleDrawer(force) {
      isOpen = typeof force === "boolean" ? force : !isOpen;
      drawer.classList.remove("swiping");
      drawer.style.transform = "";
      drawer.classList.toggle("open", isOpen);
      document.body.classList.toggle("wt-chat-open", isOpen);
      const useMobileFs = isMobileFullscreenChat();
      if (isOpen && useMobileFs) {
        if (!document.body.classList.contains("lab-open")) {
          savedMobileChatScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        }
        document.documentElement.classList.add("wt-chat-fullscreen");
        document.body.classList.add("wt-chat-fullscreen");
        drawer.setAttribute("role", "dialog");
        drawer.setAttribute("aria-modal", "true");
      } else if (!isOpen) {
        const wasFs = document.body.classList.contains("wt-chat-fullscreen");
        document.documentElement.classList.remove("wt-chat-fullscreen");
        document.body.classList.remove("wt-chat-fullscreen");
        drawer.removeAttribute("role");
        drawer.removeAttribute("aria-modal");
        if (wasFs && !document.body.classList.contains("lab-open") && savedMobileChatScrollY > 0) {
          window.scrollTo(0, savedMobileChatScrollY);
        }
      }
      window.dispatchEvent(new CustomEvent("watertech:chatchange", { detail: { open: isOpen } }));
      if (isOpen) {
        syncActiveLabUI();
        warmupOfflineVoiceIfInstalled();
        ensureSemanticRouter();
        if (typeof syncWebVoicePackUi === "function") syncWebVoicePackUi(true);
        if (isVipNow() && !cloudSyncedOnce) {
          syncCloudHistory("get");
        }
        syncDrawerVisualViewport();
        if (!isCoarseTouchDevice()) {
          setTimeout(() => input.focus(), 180);
        }
      } else {
        try { input.blur(); } catch (_) {}
        resetDrawerVisualViewport();
        stopSpeaking();
      }
    }

    // 60fps Swipe-Right-to-Dismiss on Touch (Android Native App & Tablet Sidebar only;
    // disabled in Smartphone Full-Screen Web/PWA Chat Mode so users never get half-swiped states)
    (function bindDrawerSwipeDismiss() {
      let startX = 0;
      let startY = 0;
      let startTs = 0;
      let lastDx = 0;
      let mode = ""; // "" | "vertical" | "dismiss"

      function isHorizontalScrollTarget(node) {
        let el = node && node.nodeType === 1 ? node : (node && node.parentElement);
        while (el && el !== drawer) {
          if (el.id === "wt-resize-handle") return true;
          if (el.matches && el.matches("input, textarea, select, .wt-pt-strip, .wt-assist-modes")) return true;
          if (el.scrollWidth > el.clientWidth + 6) {
            const ovX = window.getComputedStyle(el).overflowX;
            if ((ovX === "auto" || ovX === "scroll") && el.scrollLeft > 2) return true;
          }
          el = el.parentElement;
        }
        return false;
      }

      drawer.addEventListener("touchstart", (ev) => {
        if (!isOpen || isMobileFullscreenChat() || !ev.touches || ev.touches.length !== 1) return;
        if (isHorizontalScrollTarget(ev.target)) {
          mode = "vertical";
          return;
        }
        const t = ev.touches[0];
        startX = t.clientX;
        startY = t.clientY;
        startTs = Date.now();
        lastDx = 0;
        mode = "";
      }, { passive: true });

      drawer.addEventListener("touchmove", (ev) => {
        if (!isOpen || !ev.touches || ev.touches.length !== 1 || mode === "vertical") return;
        const t = ev.touches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (!mode) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
          if (dx > 12 && dx > Math.abs(dy) * 1.35) {
            mode = "dismiss";
            drawer.classList.add("swiping");
          } else {
            mode = "vertical";
            return;
          }
        }
        if (mode === "dismiss") {
          lastDx = Math.max(0, dx);
          drawer.style.transform = `translateX(${lastDx}px)`;
          if (ev.cancelable) ev.preventDefault();
        }
      }, { passive: false });

      function finishSwipe() {
        if (mode !== "dismiss") {
          mode = "";
          return;
        }
        const dt = Math.max(1, Date.now() - startTs);
        const vx = lastDx / dt; // px/ms
        const threshold = Math.min(110, (drawer.offsetWidth || 380) * 0.26);
        drawer.classList.remove("swiping");
        if (lastDx > threshold || (lastDx > 44 && vx > 0.42)) {
          try {
            if (window.WaterTechNative && typeof window.WaterTechNative.vibrate === "function") {
              window.WaterTechNative.vibrate(15);
            }
          } catch (_) {}
          toggleDrawer(false);
        } else {
          drawer.style.transform = "";
        }
        mode = "";
        lastDx = 0;
      }

      drawer.addEventListener("touchend", finishSwipe, { passive: true });
      drawer.addEventListener("touchcancel", () => {
        drawer.classList.remove("swiping");
        drawer.style.transform = "";
        mode = "";
        lastDx = 0;
      }, { passive: true });

      // On Android Native App (especially Tablet where left 25% of hub is visible),
      // tapping outside the drawer also collapses it cleanly without aiming for ×.
      document.addEventListener("pointerdown", (ev) => {
        if (!isOpen || !document.body.classList.contains("wt-native-app")) return;
        const tgt = ev.target;
        if (!tgt) return;
        if (drawer.contains(tgt)) return;
        if (tgt.closest && tgt.closest("#wt-app-tabbar, #wt-chat-fab, #wt-mobile-dock, #wt-field-toolkit-modal, #wt-settings-modal")) return;
        toggleDrawer(false);
      }, { passive: true });
    })();

    // Cross-browser Voice Q&A: MediaRecorder -> Cloudflare Whisper STT + 2-tier Neural TTS (Studio + Unlimited Self-Host)
    let ttsEnabled = localStorage.getItem("wt_tts_on") === "1";
    let ttsGender = localStorage.getItem("wt_tts_gender") === "male" ? "male" : "female";
    let standardNoticeShownDate = localStorage.getItem("wt_tts_std_notice_day") || "";
    let handsFreeMode = false;
    let handsFreeFreeTurns = 0;
    let pendingVoiceDraft = "";
    let hfContinueCount = 0;
    let hfManualSendNow = false;
    let isRecording = false;
    let isTranscribing = false;
    let isSpeaking = false;
    let nativeTtsRetryTimer = null;
    let nativeTtsDoneTimer = null;
    let sttWarmupPackId = "";
    let activeRecorder = null;
    let activeStream = null;
    let pcmCapture = null;

    const WT_VOICE_STT_PACKS = {
      vi: { packId: "voice_stt_vi", lang: "vi", sizeMb: 32, name: "Tiếng Việt (VI)" },
      en: { packId: "voice_stt_en", lang: "en", sizeMb: 42, name: "English (EN)" },
      es: { packId: "voice_stt_es", lang: "es", sizeMb: 62, name: "Español (ES)" },
      ja: { packId: "voice_stt_ja", lang: "ja", sizeMb: 69, name: "日本語 (JA)" },
      zh: { packId: "voice_stt_zh", lang: "zh", sizeMb: 60, name: "中文 (ZH)" },
      ar: { packId: "voice_stt_ar", lang: "ar", sizeMb: 135, name: "العربية (AR)" },
    };

    function getVoiceSttPackMeta(lang) {
      const code = String(lang || "en").toLowerCase().slice(0, 2);
      return WT_VOICE_STT_PACKS[code] || WT_VOICE_STT_PACKS.en;
    }

    function getWebVpackText(lang) {
      const code = String(lang || "en").toLowerCase().slice(0, 2);
      return WEB_VPACK_I18N[code] || WEB_VPACK_I18N.en;
    }

    function hasNativeOfflineVoice() {
      const nv = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
      return Boolean(nv && typeof nv.status === "function" && typeof nv.sttTranscribe === "function");
    }

    function renderWebVoicePackPanel() {
      if (!vpackPanel || !footVpackBtn) return;
      if (isNativeBridge() || hasNativeOfflineVoice()) {
        footVpackBtn.style.display = "none";
        vpackPanel.classList.remove("open");
        return;
      }
      const curLang = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
      const t = getWebVpackText(curLang);
      const isVoiceReady = webSttInstalledLangs.has(curLang);
      const anyReady = isVoiceReady || webVisionInstalled || webCoreCached;
      footVpackBtn.style.display = "inline-flex";
      footVpackBtn.textContent = anyReady ? t.pillReady : t.pill;
      footVpackBtn.title = t.pillTitle;
      footVpackBtn.classList.toggle("ready", anyReady);

      if (!webSttPanelOpen) {
        vpackPanel.classList.remove("open");
        return;
      }
      const meta = (window.WaterTechWebOfflineStt && window.WaterTechWebOfflineStt.getPackMeta(curLang)) || {
        name: curLang.toUpperCase(),
        totalDlMb: 37,
      };
      const cachedMb = webSttStatusCache && webSttStatusCache.cachedBytes
        ? (webSttStatusCache.cachedBytes / (1024 * 1024)).toFixed(1)
        : String(meta.totalDlMb);
      const sttSupported = !window.WaterTechWebOfflineStt || window.WaterTechWebOfflineStt.isSupported();
      const visSupported = !window.WaterTechWebOfflineVision || window.WaterTechWebOfflineVision.isSupported();
      const pct = webSttProgressState ? webSttProgressState.pct : 0;

      let visActHtml = "";
      if (!visSupported) {
        visActHtml = `<span class="wt-vpack-desc" style="color:#f59e0b;">${escapeHtml(t.unsupported)}</span>`;
      } else if (webVisionDownloading) {
        visActHtml = `<button type="button" class="wt-vpack-btn" disabled>${escapeHtml(t.visDownloading(webVisionPct))}</button>`;
      } else if (webVisionInstalled) {
        visActHtml = `<span class="wt-vpack-badge">${escapeHtml(t.readyBadge)}</span>` +
          `<button type="button" class="wt-vpack-btn danger" id="wt-vis-del">${escapeHtml(t.delBtn)}</button>`;
      } else {
        visActHtml = `<button type="button" class="wt-vpack-btn" id="wt-vis-dl">${escapeHtml(t.visDl)}</button>`;
      }

      let sttActHtml = "";
      if (!sttSupported) {
        sttActHtml = `<span class="wt-vpack-desc" style="color:#f59e0b;">${escapeHtml(t.unsupported)}</span>`;
      } else if (webSttDownloading) {
        const lbl = webSttProgressState && webSttProgressState.phase === "unpack"
          ? t.unpacking
          : t.downloading(pct, (webSttProgressState && webSttProgressState.loadedMb) || 0, (webSttProgressState && webSttProgressState.totalMb) || meta.totalDlMb);
        sttActHtml = `<button type="button" class="wt-vpack-btn" disabled>${escapeHtml(lbl)}</button>`;
      } else if (isVoiceReady) {
        sttActHtml = `<span class="wt-vpack-badge">${escapeHtml(t.readyBadge)}</span>` +
          `<button type="button" class="wt-vpack-btn danger" id="wt-vpack-del">${escapeHtml(t.delBtn)}</button>`;
      } else {
        sttActHtml = `<button type="button" class="wt-vpack-btn" id="wt-vpack-dl">${escapeHtml(t.dlBtn(meta.totalDlMb))}</button>`;
      }

      let coreActHtml = "";
      if (webCoreDownloading) {
        coreActHtml = `<button type="button" class="wt-vpack-btn" disabled>${escapeHtml(t.coreDownloading(webCorePct))}</button>`;
      } else if (webCoreCached) {
        coreActHtml = `<span class="wt-vpack-badge">${escapeHtml(t.readyBadge)}</span>` +
          `<button type="button" class="wt-vpack-btn" id="wt-core-dl">${escapeHtml(t.coreDl)}</button>`;
      } else {
        coreActHtml = `<button type="button" class="wt-vpack-btn" id="wt-core-dl">${escapeHtml(t.coreDl)}</button>`;
      }

      vpackPanel.innerHTML =
        `<div class="wt-vpack-head"><span>${escapeHtml(t.title)}</span><button type="button" class="wt-vpack-close" id="wt-vpack-close" aria-label="Close">×</button></div>` +
        (webSttPanelError ? `<div class="wt-vpack-desc" style="color:#f59e0b;font-weight:700;">${escapeHtml(webSttPanelError)}</div>` : "") +
        `<div class="wt-vpack-card">` +
          `<div class="wt-vpack-subhead"><span>${escapeHtml(t.visTitle)}</span></div>` +
          `<div class="wt-vpack-desc">${escapeHtml(webVisionInstalled ? t.visReady : t.visEmpty)}</div>` +
          `<div class="wt-vpack-prog${webVisionDownloading ? " active" : ""}"><i style="width:${webVisionPct}%"></i></div>` +
          `<div class="wt-vpack-acts">${visActHtml}</div>` +
        `</div>` +
        `<div class="wt-vpack-card">` +
          `<div class="wt-vpack-subhead"><span>${escapeHtml(t.voiceTitle)}</span></div>` +
          `<div class="wt-vpack-desc">${escapeHtml(isVoiceReady ? t.descReady(meta.name, cachedMb) : t.descEmpty(meta.name, meta.totalDlMb))}</div>` +
          `<div class="wt-vpack-prog${webSttDownloading ? " active" : ""}"><i style="width:${pct}%"></i></div>` +
          `<div class="wt-vpack-acts">${sttActHtml}</div>` +
        `</div>` +
        `<div class="wt-vpack-card">` +
          `<div class="wt-vpack-subhead"><span>${escapeHtml(t.coreTitle)}</span></div>` +
          `<div class="wt-vpack-desc">${escapeHtml(webCoreCached ? t.coreReady : t.coreEmpty)}</div>` +
          `<div class="wt-vpack-prog${webCoreDownloading ? " active" : ""}"><i style="width:${webCorePct}%"></i></div>` +
          `<div class="wt-vpack-acts">${coreActHtml}</div>` +
        `</div>`;
      vpackPanel.classList.add("open");

      const closeEl = vpackPanel.querySelector("#wt-vpack-close");
      if (closeEl) closeEl.addEventListener("click", () => { webSttPanelOpen = false; webSttPanelError = ""; renderWebVoicePackPanel(); });
      const visDlEl = vpackPanel.querySelector("#wt-vis-dl");
      if (visDlEl) visDlEl.addEventListener("click", () => startWebVisionPackDownload());
      const visDelEl = vpackPanel.querySelector("#wt-vis-del");
      if (visDelEl) visDelEl.addEventListener("click", () => removeWebVisionPack());
      const dlEl = vpackPanel.querySelector("#wt-vpack-dl");
      if (dlEl) dlEl.addEventListener("click", () => startWebVoicePackDownload(curLang));
      const delEl = vpackPanel.querySelector("#wt-vpack-del");
      if (delEl) delEl.addEventListener("click", () => removeWebVoicePack(curLang));
      const coreDlEl = vpackPanel.querySelector("#wt-core-dl");
      if (coreDlEl) coreDlEl.addEventListener("click", () => startCoreOfflinePrecache());
    }

    async function syncWebVoicePackUi(probeCache) {
      if (isNativeBridge() || hasNativeOfflineVoice()) {
        if (footVpackBtn) footVpackBtn.style.display = "none";
        return;
      }
      renderWebVoicePackPanel();
      if (!probeCache && !window.WaterTechWebOfflineStt && !window.WaterTechWebOfflineVision) return;
      try {
        const [sttApi, visApi] = await Promise.all([
          ensureWebOfflineStt().catch(() => null),
          ensureWebOfflineVision().catch(() => null),
        ]);
        if (sttApi && sttApi.isSupported()) {
          const curLang = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
          const st = await sttApi.status(curLang);
          webSttStatusCache = st;
          webSttInstalledLangs.clear();
          if (st && Array.isArray(st.installedLangs)) {
            st.installedLangs.forEach((lc) => webSttInstalledLangs.add(lc));
          }
        }
        if (visApi && visApi.isSupported()) {
          webVisionInstalled = await visApi.hasPack();
        }
        renderWebVoicePackPanel();
        if (chatPendingPhotos.length) renderChatPhotoTray();
      } catch (_) {}
    }

    async function startWebVisionPackDownload() {
      if (webVisionDownloading) return;
      const curLang = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
      const t = getWebVpackText(curLang);
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        webSttPanelError = t.needNet;
        renderWebVoicePackPanel();
        return;
      }
      webVisionDownloading = true;
      webVisionPct = 2;
      webSttPanelError = "";
      renderWebVoicePackPanel();
      try {
        const api = await ensureWebOfflineVision();
        if (!api || !api.isSupported()) throw new Error(t.unsupported);
        await api.downloadPack((ev) => {
          webVisionPct = Math.max(webVisionPct, Math.min(100, Number(ev && ev.pct) || 0));
          renderWebVoicePackPanel();
        });
        webVisionInstalled = await api.hasPack();
      } catch (err) {
        webSttPanelError = String((err && err.message) || err || "Vision download failed");
      } finally {
        webVisionDownloading = false;
        renderWebVoicePackPanel();
        if (chatPendingPhotos.length) renderChatPhotoTray();
      }
    }

    async function removeWebVisionPack() {
      try {
        const api = await ensureWebOfflineVision();
        if (api) await api.deletePack();
        webVisionInstalled = false;
        webSttPanelError = "";
        renderWebVoicePackPanel();
        if (chatPendingPhotos.length) renderChatPhotoTray();
      } catch (err) {
        webSttPanelError = String((err && err.message) || err || "Delete failed");
        renderWebVoicePackPanel();
      }
    }

    async function startCoreOfflinePrecache() {
      if (webCoreDownloading) return;
      const curLang = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
      const t = getWebVpackText(curLang);
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        webSttPanelError = t.needNet;
        renderWebVoicePackPanel();
        return;
      }
      if (typeof caches === "undefined") {
        webSttPanelError = t.unsupported;
        renderWebVoicePackPanel();
        return;
      }
      webCoreDownloading = true;
      webCorePct = 5;
      webSttPanelError = "";
      renderWebVoicePackPanel();
      const rootOrigin = location.origin;
      const urls = [
        "/",
        "/index.html",
        "/app.html",
        "/study_pack.html",
        "/tools/vi/index.html",
        "/tools/vi/svi-fm-ratio-sludge-age-calculator.html",
        "/tools/index.html",
        "/tools/svi-fm-ratio-sludge-age-calculator.html",
        "/guides/vi/index.html",
        "/guides/index.html",
        "/simulations/aerotank_ecosystem.html",
        "/assets/public_kb.json",
        "/assets/kb_semantic_router.js?v=7",
        "/assets/models/wt_kb_router.json?v=6",
      ];
      try {
        const names = await caches.keys();
        const targetName = names.find((k) => k.startsWith("watertech-pwa-")) || "watertech-pwa-v100";
        const cache = await caches.open(targetName);
        let okCount = 0;
        for (let i = 0; i < urls.length; i++) {
          const full = rootOrigin + urls[i];
          try {
            const resp = await fetch(full, { credentials: "same-origin" });
            if (resp && resp.ok) {
              await cache.put(full, resp.clone());
              okCount++;
            }
          } catch (_) {}
          webCorePct = Math.max(8, Math.round(((i + 1) / urls.length) * 100));
          renderWebVoicePackPanel();
        }
        if (okCount > 0) {
          webCoreCached = true;
          try { localStorage.setItem("wt_pwa_core_cached_v1", "1"); } catch (_) {}
        }
      } catch (err) {
        webSttPanelError = String((err && err.message) || err || "Pre-cache failed");
      } finally {
        webCoreDownloading = false;
        renderWebVoicePackPanel();
      }
    }

    async function startWebVoicePackDownload(langCode) {
      if (webSttDownloading) return;
      const t = getWebVpackText(langCode);
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        webSttPanelError = t.needNet;
        renderWebVoicePackPanel();
        return;
      }
      webSttDownloading = true;
      webSttPanelError = "";
      webSttProgressState = { phase: "download", pct: 2, loadedMb: 0, totalMb: 37 };
      renderWebVoicePackPanel();
      try {
        const api = await ensureWebOfflineStt();
        if (!api || !api.isSupported()) throw new Error(t.unsupported);
        const st = await api.download(langCode, (ev) => {
          webSttProgressState = ev;
          renderWebVoicePackPanel();
        });
        webSttStatusCache = st;
        webSttInstalledLangs.clear();
        if (st && Array.isArray(st.installedLangs)) {
          st.installedLangs.forEach((lc) => webSttInstalledLangs.add(lc));
        }
      } catch (err) {
        webSttPanelError = String((err && err.message) || err || "Download failed");
      } finally {
        webSttDownloading = false;
        webSttProgressState = null;
        renderWebVoicePackPanel();
      }
    }

    async function removeWebVoicePack(langCode) {
      try {
        const api = await ensureWebOfflineStt();
        if (!api) return;
        const st = await api.remove(langCode);
        webSttStatusCache = st;
        webSttInstalledLangs.clear();
        if (st && Array.isArray(st.installedLangs)) {
          st.installedLangs.forEach((lc) => webSttInstalledLangs.add(lc));
        }
        webSttPanelError = "";
        renderWebVoicePackPanel();
      } catch (err) {
        webSttPanelError = String((err && err.message) || err || "Delete failed");
        renderWebVoicePackPanel();
      }
    }

    if (footVpackBtn) {
      footVpackBtn.addEventListener("click", () => {
        webSttPanelOpen = !webSttPanelOpen;
        webSttPanelError = "";
        syncWebVoicePackUi(true);
      });
    }
    renderWebVoicePackPanel();

    function warmupOfflineVoiceIfInstalled() {
      const curLang = detectStaticLang();
      const pm = getVoiceSttPackMeta(curLang);
      if (sttWarmupPackId === pm.packId) return;
      const nv = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
      if (nv && typeof nv.status === "function" && typeof nv.sttWarmup === "function") {
        sttWarmupPackId = pm.packId;
        Promise.resolve(nv.status(pm.packId)).then((vst) => {
          if (vst && vst.installed && (!vst.pack_id || vst.pack_id === pm.packId)) {
            try { nv.sttWarmup(vst.model_dir || ""); } catch (_) {}
          } else {
            if (sttWarmupPackId === pm.packId) sttWarmupPackId = "";
          }
        }).catch(() => { if (sttWarmupPackId === pm.packId) sttWarmupPackId = ""; });
        return;
      }
      // Browser / iPhone PWA: only pre-warm TinyASR WASM RAM when offline or recording if pack is cached
      if (!isNativeBridge() && !isNetworkUsable() && webSttInstalledLangs.has(pm.lang)) {
        sttWarmupPackId = "web_" + pm.lang;
        ensureWebOfflineStt().then((api) => {
          if (api && typeof api.warmup === "function") return api.warmup(pm.lang);
        }).catch(() => {
          if (sttWarmupPackId === "web_" + pm.lang) sttWarmupPackId = "";
        });
      }
    }
    let recChunks = [];
    let recTimerId = null;
    let recSeconds = 0;
    let voiceNoticeTimer = null;
    let vadAudioCtx = null;
    let vadTimerId = null;
    let hfLoopTimer = null;
    let speakSessionId = 0;
    let activeTtsAbort = null;
    let prefetchTtsAbort = null;
    let activeAudioUrl = null;
    let activeSpeakBtn = null;
    let speakPulseTimer = null;
    const neuralAudio = new Audio();
    neuralAudio.preload = "auto";
    try { neuralAudio.playsInline = true; } catch (_) {}

    function hasActiveVipKey() {
      const k = (localStorage.getItem("wt_pro_key") || "").trim();
      return k.length >= 6;
    }

    function unlockAudioElement() {
      try {
        if (!neuralAudio.src) {
          neuralAudio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        }
        const p = neuralAudio.play();
        if (p && typeof p.then === "function") {
          p.then(() => { try { neuralAudio.pause(); neuralAudio.currentTime = 0; } catch (_) {} }).catch(() => {});
        }
      } catch (_) {}
    }

    function pauseBgAudio() {
      try {
        const audioApi =
          window.WaterTechAudio ||
          (window.parent && window.parent !== window && window.parent.WaterTechAudio);
        if (audioApi && typeof audioApi.pauseForVoice === "function") {
          audioApi.pauseForVoice();
        }
      } catch (_) {}
    }

    function resumeBgAudio() {
      try {
        const audioApi =
          window.WaterTechAudio ||
          (window.parent && window.parent !== window && window.parent.WaterTechAudio);
        if (audioApi && typeof audioApi.resumeFromVoice === "function") {
          audioApi.resumeFromVoice();
        }
      } catch (_) {}
    }

    function setMeterBars(levels) {
      if (!hfMeter) return;
      const bars = hfMeter.querySelectorAll("i");
      bars.forEach((b, idx) => {
        const h = Math.max(3, Math.min(14, Math.round(levels[idx] || 4)));
        b.style.height = h + "px";
      });
    }

    function stopSpeakPulse() {
      if (speakPulseTimer) {
        clearInterval(speakPulseTimer);
        speakPulseTimer = null;
      }
      setMeterBars([4, 4, 4, 4]);
    }

    function startSpeakPulse() {
      stopSpeakPulse();
      speakPulseTimer = setInterval(() => {
        setMeterBars([
          4 + Math.random() * 10,
          5 + Math.random() * 9,
          4 + Math.random() * 10,
          3 + Math.random() * 8,
        ]);
      }, 130);
    }

    function updateHandsFreeBar(phase = "") {
      if (!hfBar || !hfText) return;
      const langNow = detectStaticLang();
      const vt = getVoiceText(langNow);
      if (hfStopBtn) hfStopBtn.textContent = vt.hfStopBtn || "Stop";
      if (!handsFreeMode) {
        hfBar.className = "wt-hf-bar";
        stopSpeakPulse();
        return;
      }
      hfBar.className = "wt-hf-bar open" + (phase === "speaking" ? " speaking" : "");
      if (phase === "listening") hfText.textContent = vt.hfListening;
      else if (phase === "transcribing") hfText.textContent = vt.transcribing;
      else if (phase === "thinking") hfText.textContent = vt.hfThinking;
      else if (phase === "synthesizing") hfText.textContent = vt.hfSynthesizing;
      else if (phase === "speaking") hfText.textContent = vt.hfSpeaking;
      else hfText.textContent = vt.hfListening;
    }

    function stopVadMonitor() {
      if (vadTimerId) {
        clearInterval(vadTimerId);
        vadTimerId = null;
      }
      if (vadAudioCtx) {
        try { vadAudioCtx.close(); } catch (_) {}
        vadAudioCtx = null;
      }
      setMeterBars([4, 4, 4, 4]);
    }

    function clearSpeakBtnState() {
      if (activeSpeakBtn) {
        const langNow = detectStaticLang();
        activeSpeakBtn.textContent = getVoiceText(langNow).speakBtn || "🔊 Listen";
        activeSpeakBtn.classList.remove("playing");
        activeSpeakBtn = null;
      }
    }

    function stopSpeaking(resumeBg = true) {
      speakSessionId += 1;
      isSpeaking = false;
      stopSpeakPulse();
      if (hfLoopTimer) {
        clearTimeout(hfLoopTimer);
        hfLoopTimer = null;
      }
      if (activeTtsAbort) {
        try { activeTtsAbort.abort(); } catch (_) {}
        activeTtsAbort = null;
      }
      if (prefetchTtsAbort) {
        try { prefetchTtsAbort.abort(); } catch (_) {}
        prefetchTtsAbort = null;
      }
      try {
        neuralAudio.onended = null;
        neuralAudio.onerror = null;
        neuralAudio.pause();
        neuralAudio.currentTime = 0;
      } catch (_) {}
      if (activeAudioUrl) {
        try { URL.revokeObjectURL(activeAudioUrl); } catch (_) {}
        activeAudioUrl = null;
      }
      if (nativeTtsRetryTimer) {
        clearTimeout(nativeTtsRetryTimer);
        nativeTtsRetryTimer = null;
      }
      if (nativeTtsDoneTimer) {
        clearTimeout(nativeTtsDoneTimer);
        nativeTtsDoneTimer = null;
      }
      try {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      } catch (_) {}
      try {
        const nv = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
        if (nv && typeof nv.ttsStop === "function") nv.ttsStop();
      } catch (_) {}
      clearSpeakBtnState();
      if (resumeBg && !handsFreeMode) resumeBgAudio();
    }

    function looksIncompleteUtterance(text, lang) {
      const raw = String(text || "").trim();
      if (!raw) return false;
      if (/[?？]$/.test(raw)) return false;
      const cleaned = raw.replace(/[.,;:!…]+$/g, "").trim();
      if (!cleaned) return false;
      const lc = String(lang || "en").toLowerCase().slice(0, 2);
      if (lc === "vi") {
        if (/(?:không|chưa|nhỉ|nhé|nha|vậy|sao|thế nào|bao nhiêu|ở đâu|là gì|được không|phải không|không nhỉ|đúng không)$/i.test(cleaned)) {
          return false;
        }
        return /(?:^|\s)(?:vào cái việc|trong cái việc|về cái việc|cái việc|ví dụ như|ví dụ|nhưng mà|tại vì|bởi vì|cho nên|nếu mà|khi mà|để mà|hoặc là|hay là|tức là|nghĩa là|với lại|thì là|là cái|của cái|về cái|vào cái|như là|cho tôi hỏi|cho mình hỏi|à|ờ|ừm|và|nhưng|hoặc|thì|nếu|khi|tại|bởi|vì|nên|để|của|với|trong|vào|bằng|cho|từ|đến|sang|mà|là)$/i.test(cleaned);
      }
      if (lc === "en") {
        return /(?:^|\s)(?:and|but|or|so|because|if|when|that|which|about|into|for|with|from|to|the|a|an|like|um|uh)$/i.test(cleaned);
      }
      if (lc === "es") {
        return /(?:^|\s)(?:y|pero|porque|si|para|que|con|en|de|del|la|el|los|las|como|este)$/i.test(cleaned);
      }
      if (lc === "ja") {
        return /(?:けど|けれど|ので|から|って|のに|て|で|が|を|に|は|の|と)$/.test(cleaned);
      }
      if (lc === "zh") {
        return /(?:但是|因为|所以|如果|就是|关于|那个|然后|而且|或者|以及|这个|在|的|把|给|对|跟)$/.test(cleaned);
      }
      if (lc === "ar") {
        return /(?:^|\s)(?:و|لكن|لأن|إذا|في|على|عن|من|إلى|مع|أو|أن|الذي|التي)$/.test(cleaned);
      }
      return false;
    }

    function stopHandsFreeMode(notice = "", noticeMode = "") {
      handsFreeMode = false;
      hfContinueCount = 0;
      hfManualSendNow = false;
      if (pendingVoiceDraft) {
        input.value = pendingVoiceDraft.slice(0, 400);
        pendingVoiceDraft = "";
      }
      if (hfLoopTimer) {
        clearTimeout(hfLoopTimer);
        hfLoopTimer = null;
      }
      stopVadMonitor();
      if (isRecording && activeRecorder) {
        isRecording = false;
        try { activeRecorder.onstop = null; activeRecorder.stop(); } catch (_) {}
        activeRecorder = null;
      }
      stopStreamTracks();
      stopSpeaking(true);
      updateHandsFreeBar("");
      syncVoiceButtons();
      if (notice) showVoiceBar(notice, noticeMode, 5200);
    }

    function scheduleNextHandsFreeTurn() {
      if (!handsFreeMode || !drawer.classList.contains("open")) return;
      handsFreeFreeTurns += 1;
      updateHandsFreeBar("listening");
      hfLoopTimer = setTimeout(() => {
        hfLoopTimer = null;
        if (handsFreeMode && !isRecording && !isSending && !isTranscribing && drawer.classList.contains("open")) {
          startRecordingInternal(true);
        }
      }, 480);
    }

    function speakWithBrowserFallback(spoken, lang, onDone, _retryCount) {
      const nativeVoice = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
      if (nativeVoice && typeof nativeVoice.ttsSpeak === "function") {
        let nr = null;
        try { nr = nativeVoice.ttsSpeak(spoken, lang); } catch (_) {}
        if (nr && nr.ok) {
          isSpeaking = true;
          if (handsFreeMode) {
            updateHandsFreeBar("speaking");
            startSpeakPulse();
          }
          const estMs = Math.max(1200, Math.min(45000, spoken.length * 58));
          if (nativeTtsDoneTimer) clearTimeout(nativeTtsDoneTimer);
          nativeTtsDoneTimer = setTimeout(() => {
            nativeTtsDoneTimer = null;
            if (isSpeaking) onDone();
          }, estMs);
          return;
        }
        // Android TextToSpeech initializes asynchronously on first call -> retry up to 3x (~1.5s)
        const tries = Number(_retryCount || 0);
        if (nr && nr.pending && tries < 3) {
          if (nativeTtsRetryTimer) clearTimeout(nativeTtsRetryTimer);
          nativeTtsRetryTimer = setTimeout(() => {
            nativeTtsRetryTimer = null;
            speakWithBrowserFallback(spoken, lang, onDone, tries + 1);
          }, 500);
          return;
        }
      }
      if (!("speechSynthesis" in window)) {
        onDone();
        return;
      }
      try {
        const vt = getVoiceText(lang);
        const u = new SpeechSynthesisUtterance(spoken);
        u.lang = vt.ttsLocale;
        u.rate = lang === "vi" ? 1.03 : 1.0;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const langVoices = voices.filter(
          (v) => v.lang && (v.lang.toLowerCase().startsWith(lang) || v.lang.toLowerCase() === vt.ttsLocale.toLowerCase())
        );
        const maleRx = /\b(nam|minh|an|david|daniel|alex|aaron|ryan|george|jorge|diego|otoya|ichiro|yunxi|kangkang|majed|maged|male)\b/i;
        const femaleRx = /\b(nu|linh|hoai|my|samantha|ava|victoria|karen|monica|paulina|kyoko|ting|tingting|xiaoxiao|mariam|laila|female)\b/i;
        const match =
          langVoices.find((v) => (ttsGender === "male" ? maleRx : femaleRx).test(v.name || "")) ||
          langVoices[0] ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
        if (match) u.voice = match;
        isSpeaking = true;
        if (handsFreeMode) {
          updateHandsFreeBar("speaking");
          startSpeakPulse();
        }
        u.onend = () => onDone();
        u.onerror = () => onDone();
        window.speechSynthesis.speak(u);
      } catch (_) {
        onDone();
      }
    }

    async function speakAnswer(rawMd, lang, opts = {}) {
      const forcePlay = Boolean(opts.force);
      const localOnly = Boolean(opts.localOnly);
      const triggerBtn = opts.btn || null;
      if (!forcePlay && !ttsEnabled && !handsFreeMode) return;
      const spoken = toSpeakableText(rawMd, lang, 3200);
      const chunks = splitSpeakableChunks(spoken, 580, 5);
      if (!chunks.length) {
        if (handsFreeMode) scheduleNextHandsFreeTurn();
        else resumeBgAudio();
        return;
      }
      stopSpeaking(false);
      const mySession = speakSessionId;
      pauseBgAudio();

      const vt = getVoiceText(lang);
      if (triggerBtn) {
        activeSpeakBtn = triggerBtn;
        triggerBtn.textContent = vt.stopSpeakBtn || "⏹ Stop";
        triggerBtn.classList.add("playing");
      }

      let finished = false;
      const onFinish = () => {
        if (finished || mySession !== speakSessionId) return;
        finished = true;
        isSpeaking = false;
        stopSpeakPulse();
        clearSpeakBtnState();
        if (activeAudioUrl) {
          try { URL.revokeObjectURL(activeAudioUrl); } catch (_) {}
          activeAudioUrl = null;
        }
        if (handsFreeMode && !forcePlay) {
          scheduleNextHandsFreeTurn();
        } else {
          resumeBgAudio();
        }
      };

      const playChunksOffline = (startIdx) => {
        const playIdx = (idx) => {
          if (mySession !== speakSessionId) return;
          if (idx >= chunks.length) {
            onFinish();
            return;
          }
          speakWithBrowserFallback(chunks[idx], lang, () => playIdx(idx + 1));
        };
        playIdx(startIdx);
      };

      if (DEFAULT_ENDPOINT && !localOnly && isNetworkUsable()) {
        const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
        const devId = getDeviceIdSafe();
        const turnId = `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

        const fetchChunkBlob = async (idx, isPrefetch = false) => {
          if (mySession !== speakSessionId) return { ok: false, aborted: true };
          const ac = typeof AbortController !== "undefined" ? new AbortController() : null;
          if (isPrefetch) prefetchTtsAbort = ac;
          else activeTtsAbort = ac;
          const abortTimer = ac ? setTimeout(() => { try { ac.abort(); } catch (_) {} }, 22000) : null;
          try {
            const res = await fetch(DEFAULT_ENDPOINT, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              signal: ac ? ac.signal : undefined,
              body: JSON.stringify({
                action: "voice_tts",
                text: chunks[idx],
                lang,
                gender: ttsGender,
                turn_id: turnId,
                chunk_index: idx,
                pro_key: proKey,
                device_id: devId,
              }),
            });
            if (abortTimer) clearTimeout(abortTimer);
            if (isPrefetch && prefetchTtsAbort === ac) prefetchTtsAbort = null;
            if (!isPrefetch && activeTtsAbort === ac) activeTtsAbort = null;
            if (mySession !== speakSessionId) return { ok: false, aborted: true };
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.ok && data.audio_base64) {
              const bin = atob(data.audio_base64);
              const arr = new Uint8Array(bin.length);
              for (let j = 0; j < bin.length; j++) arr[j] = bin.charCodeAt(j);
              const blob = new Blob([arr], { type: data.mime_type || "audio/mpeg" });
              return { ok: true, blob, data };
            }
            return { ok: false, status: res.status, data };
          } catch (err) {
            if (abortTimer) clearTimeout(abortTimer);
            if (isPrefetch && prefetchTtsAbort === ac) prefetchTtsAbort = null;
            if (!isPrefetch && activeTtsAbort === ac) activeTtsAbort = null;
            return { ok: false, aborted: Boolean(err && err.name === "AbortError" && mySession !== speakSessionId) };
          }
        };

        const playAudioBlob = (blob) =>
          new Promise((resolve) => {
            if (mySession !== speakSessionId) { resolve("aborted"); return; }
            if (activeAudioUrl) {
              try { URL.revokeObjectURL(activeAudioUrl); } catch (_) {}
              activeAudioUrl = null;
            }
            activeAudioUrl = URL.createObjectURL(blob);
            neuralAudio.src = activeAudioUrl;
            neuralAudio.onended = () => resolve("ended");
            neuralAudio.onerror = () => resolve("error");
            isSpeaking = true;
            if (handsFreeMode) {
              updateHandsFreeBar("speaking");
              startSpeakPulse();
            }
            try {
              const playPromise = neuralAudio.play();
              if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => resolve("error"));
              }
            } catch (_) {
              resolve("error");
            }
          });

        if (handsFreeMode) updateHandsFreeBar("synthesizing");
        let nextPromise = fetchChunkBlob(0, false);

        for (let i = 0; i < chunks.length; i++) {
          if (mySession !== speakSessionId) return;
          const res = await nextPromise;
          nextPromise = null;
          if (mySession !== speakSessionId || (res && res.aborted)) return;

          if (!res || !res.ok || !res.blob) {
            if (i === 0 && res && res.status === 429 && res.data && res.data.code === "TTS_LIMIT" && !hasActiveVipKey()) {
              showVoiceBar(vt.ttsFallbackNote, "", 5500);
            }
            playChunksOffline(i);
            return;
          }

          if (i === 0 && res.data && res.data.switched_to_standard && Number(res.data.studio_remaining) === 0 && !hasActiveVipKey()) {
            const todayStr = new Date().toISOString().slice(0, 10);
            if (standardNoticeShownDate !== todayStr) {
              standardNoticeShownDate = todayStr;
              try { localStorage.setItem("wt_tts_std_notice_day", todayStr); } catch (_) {}
              showVoiceBar(vt.ttsSwitchedStandardNote, "", 6800);
            }
          }

          // Prefetch chunk i+1 in the background while chunk i plays -> seamless 0ms paragraph handoff
          if (i + 1 < chunks.length) {
            nextPromise = fetchChunkBlob(i + 1, true);
          }

          const outcome = await playAudioBlob(res.blob);
          if (mySession !== speakSessionId) return;
          if (outcome === "error") {
            if (prefetchTtsAbort) {
              try { prefetchTtsAbort.abort(); } catch (_) {}
              prefetchTtsAbort = null;
            }
            playChunksOffline(i);
            return;
          }
        }

        if (mySession === speakSessionId) onFinish();
        return;
      }

      playChunksOffline(0);
    }

    function showVoiceBar(msg, mode = "", autoClearMs = 0) {
      if (!voiceBar) return;
      if (voiceNoticeTimer) {
        clearTimeout(voiceNoticeTimer);
        voiceNoticeTimer = null;
      }
      if (!msg) {
        voiceBar.textContent = "";
        voiceBar.className = "wt-voice-bar";
        return;
      }
      voiceBar.textContent = msg;
      voiceBar.className = `wt-voice-bar open${mode ? " " + mode : ""}`;
      if (autoClearMs > 0) {
        voiceNoticeTimer = setTimeout(() => showVoiceBar(""), autoClearMs);
      }
    }

    function syncVoiceButtons() {
      const langNow = detectStaticLang();
      const vt = getVoiceText(langNow);
      if (ttsBtn) {
        ttsBtn.textContent = ttsEnabled ? "🔊" : "🔇";
        ttsBtn.title = ttsEnabled ? vt.ttsOn : vt.ttsOff;
        ttsBtn.classList.toggle("tts-on", ttsEnabled);
      }
      if (voiceGenderBtn) {
        const isMale = ttsGender === "male";
        voiceGenderBtn.textContent = isMale ? "♂" : "♀";
        voiceGenderBtn.title = isMale ? vt.genderMaleTitle : vt.genderFemaleTitle;
        voiceGenderBtn.setAttribute("aria-label", voiceGenderBtn.title);
        voiceGenderBtn.classList.toggle("male", isMale);
        voiceGenderBtn.classList.toggle("female", !isMale);
      }
      if (hfBtn) {
        hfBtn.title = handsFreeMode ? vt.hfOn : vt.hfOff;
        hfBtn.classList.toggle("hf-on", handsFreeMode);
        hfBtn.disabled = !DEFAULT_ENDPOINT;
      }
      if (micBtn) {
        micBtn.textContent = isRecording ? "⏹" : "🎙️";
        micBtn.title = isRecording ? vt.micStop : vt.micTitle;
        micBtn.classList.toggle("recording", isRecording);
        micBtn.disabled = isSending || isTranscribing || !DEFAULT_ENDPOINT;
      }
    }

    if (ttsBtn) {
      ttsBtn.addEventListener("click", () => {
        unlockAudioElement();
        ttsEnabled = !ttsEnabled;
        localStorage.setItem("wt_tts_on", ttsEnabled ? "1" : "0");
        if (!ttsEnabled) {
          if (handsFreeMode) stopHandsFreeMode();
          else stopSpeaking();
        }
        syncVoiceButtons();
      });
    }

    if (voiceGenderBtn) {
      voiceGenderBtn.addEventListener("click", () => {
        unlockAudioElement();
        ttsGender = ttsGender === "male" ? "female" : "male";
        try { localStorage.setItem("wt_tts_gender", ttsGender); } catch (_) {}
        syncVoiceButtons();
        const vtNow = getVoiceText(detectStaticLang());
        showVoiceBar(ttsGender === "male" ? vtNow.genderSwitchedMale : vtNow.genderSwitchedFemale, "", 2400);
      });
    }

    if (hfBtn) {
      if (!DEFAULT_ENDPOINT) {
        hfBtn.style.display = "none";
      } else {
        hfBtn.addEventListener("click", () => {
          unlockAudioElement();
          if (handsFreeMode) {
            stopHandsFreeMode();
            return;
          }
          handsFreeMode = true;
          handsFreeFreeTurns = 0;
          ttsEnabled = true;
          localStorage.setItem("wt_tts_on", "1");
          syncVoiceButtons();
          updateHandsFreeBar("listening");
          startRecordingInternal(true);
        });
      }
    }

    if (hfStopBtn) {
      hfStopBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        stopHandsFreeMode();
      });
    }

    if (hfBar) {
      hfBar.addEventListener("click", () => {
        if (!handsFreeMode) return;
        unlockAudioElement();
        if (isSpeaking || activeTtsAbort) {
          stopSpeaking(false);
          pendingVoiceDraft = "";
          hfContinueCount = 0;
          hfManualSendNow = false;
          startRecordingInternal(true);
        } else if (isRecording && activeRecorder) {
          hfManualSendNow = true;
          isRecording = false;
          stopVadMonitor();
          syncVoiceButtons();
          try { activeRecorder.stop(); } catch (_) { stopStreamTracks(); }
        }
      });
    }

    function stopStreamTracks() {
      stopVadMonitor();
      if (recTimerId) {
        clearInterval(recTimerId);
        recTimerId = null;
      }
      if (activeStream) {
        try {
          activeStream.getTracks().forEach((tr) => tr.stop());
        } catch (_) {}
        activeStream = null;
      }
    }

    function xhrPostJson(url, bodyObj, timeoutMs) {
      return new Promise((resolve, reject) => {
        try {
          const xhr = new XMLHttpRequest();
          xhr.open("POST", url, true);
          xhr.setRequestHeader("Content-Type", "application/json");
          xhr.timeout = timeoutMs || 35000;
          xhr.onload = function () {
            let data = {};
            try { data = JSON.parse(xhr.responseText || "{}"); } catch (_) {}
            resolve({ status: xhr.status, ok: xhr.status >= 200 && xhr.status < 300, data: data || {} });
          };
          xhr.onerror = function () { reject(new Error("WebView network error")); };
          xhr.ontimeout = function () { reject(new Error("WebView timeout")); };
          xhr.send(JSON.stringify(bodyObj));
        } catch (e) { reject(e); }
      });
    }

    function voiceErrText(err, uiLang) {
      let msg = "";
      if (err && typeof err === "object" && err.message != null) msg = String(err.message);
      else if (err != null) msg = String(err);
      if (!msg || msg === "undefined" || msg === "null") msg = "network error";
      msg = msg.replace(/^Error:\s*/i, "").trim();
      const isNetMsg = /webview network error|webview timeout|failed to fetch|network\s*error|networkerror|load failed|timed? ?out|abort/i.test(msg);
      if (isNetMsg || !msg || msg === "network error") {
        const offlineNow = !isNetworkUsable();
        return String(uiLang || "").startsWith("vi")
          ? (offlineNow ? "Không có mạng — nếu đã cài gói Voice STT offline, hãy thử lại; hoặc gõ câu hỏi / dùng thẻ KB offline." : "Lỗi kết nối — vui lòng thử lại hoặc gõ câu hỏi.")
          : (offlineNow ? "No connection — retry if offline Voice STT pack is installed, or type your question / use offline KB cards." : "Connection error — try again or type your question.");
      }
      return msg.slice(0, 220);
    }

    function startPcmCapture(stream) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx || !stream || typeof AudioCtx.prototype.createScriptProcessor !== "function") return null;
      try {
        const ctx = new AudioCtx();
        try { if (ctx.state === "suspended" && typeof ctx.resume === "function") ctx.resume(); } catch (_) {}
        const source = ctx.createMediaStreamSource(stream);
        const proc = ctx.createScriptProcessor(4096, 1, 1);
        const gain = ctx.createGain();
        gain.gain.value = 0;
        const chunks = [];
        let total = 0;
        proc.onaudioprocess = function (ev) {
          try {
            const inp = ev.inputBuffer.getChannelData(0);
            const copy = new Float32Array(inp.length);
            copy.set(inp);
            chunks.push(copy);
            total += copy.length;
          } catch (_) {}
        };
        source.connect(proc);
        proc.connect(gain);
        gain.connect(ctx.destination);
        return { ctx: ctx, source: source, proc: proc, gain: gain, chunks: chunks, sampleRate: ctx.sampleRate || 48000, total: function () { return total; } };
      } catch (_) { return null; }
    }

    function stopPcmCapture() {
      const cap = pcmCapture;
      pcmCapture = null;
      if (!cap) return null;
      try { cap.proc.onaudioprocess = null; } catch (_) {}
      try { cap.source.disconnect(); } catch (_) {}
      try { cap.proc.disconnect(); } catch (_) {}
      try { cap.gain.disconnect(); } catch (_) {}
      const sr = cap.sampleRate || 48000;
      try { cap.ctx.close(); } catch (_) {}
      if (!cap.chunks || !cap.chunks.length) return null;
      let total = 0;
      for (let i = 0; i < cap.chunks.length; i++) total += cap.chunks[i].length;
      if (total < Math.floor(sr * 0.25)) return null;
      const merged = new Float32Array(total);
      let off = 0;
      for (let i = 0; i < cap.chunks.length; i++) { merged.set(cap.chunks[i], off); off += cap.chunks[i].length; }
      try { return encodeWav16kMono(merged, sr); } catch (_) { return null; }
    }

    async function sendAudioToWhisper(rawBlob, mimeType, offlineWavBlob) {
      const uiLang = detectStaticLang();
      const vt = getVoiceText(uiLang);
      isTranscribing = true;
      syncVoiceButtons();
      if (handsFreeMode) updateHandsFreeBar("transcribing");
      else showVoiceBar(vt.transcribing);

      const nativeVoice = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
      const langCode = String(uiLang || "").toLowerCase().slice(0, 2);
      const packMeta = getVoiceSttPackMeta(langCode);

      function missingPackMessage() {
        const mb = packMeta.sizeMb;
        const nm = packMeta.name;
        const msgs = {
          vi: `Chưa cài gói Voice STT offline (${nm}) — vào Cài đặt → 📦 Gói để tải (~${mb} MB).`,
          en: `Offline Voice STT pack (${nm}) not installed — open Settings → 📦 Packs to download (~${mb} MB).`,
          es: `Falta el paquete STT offline (${nm}) — abre Ajustes → 📦 Paquetes para descargarlo (~${mb} MB).`,
          ja: `オフライン音声認識パック（${nm}）が未インストールです — 設定 → 📦 パックからダウンロードしてください（約${mb} MB）。`,
          zh: `尚未安装离线语音识别包（${nm}）— 请前往设置 → 📦 离线包下载（约 ${mb} MB）。`,
          ar: `حزمة تحويل الصوت لنص بدون إنترنت (${nm}) غير مثبتة — افتح الإعدادات ← 📦 الحزم للتنزيل (~${mb} MB).`,
        };
        return msgs[packMeta.lang] || msgs.en;
      }

      function deliverRecognizedText(rawTranscript) {
        const piece = String(rawTranscript || "").trim();
        const combined = (pendingVoiceDraft ? `${pendingVoiceDraft} ${piece}` : piece).replace(/\s+/g, " ").trim();
        if (combined.length < 1) {
          pendingVoiceDraft = "";
          hfContinueCount = 0;
          hfManualSendNow = false;
          if (handsFreeMode) stopHandsFreeMode(vt.hfIdlePause, "");
          else {
            showVoiceBar(vt.emptyVoice, "err", 4000);
            resumeBgAudio();
          }
          return true;
        }
        // If user paused mid-thought on a trailing connector in Hands-Free mode, hold draft & listen 1 more beat
        if (handsFreeMode && !hfManualSendNow && hfContinueCount < 1 && piece.length >= 2 && looksIncompleteUtterance(combined, langCode)) {
          pendingVoiceDraft = combined;
          hfContinueCount += 1;
          input.value = pendingVoiceDraft.slice(0, 400);
          showVoiceBar("");
          const words = pendingVoiceDraft.split(/\s+/);
          const tail = words.slice(-4).join(" ").slice(-28);
          if (hfText) hfText.textContent = vt.hfContinue ? vt.hfContinue(tail) : vt.hfListening;
          setTimeout(() => {
            if (handsFreeMode && !isRecording && !isSending && !isTranscribing && drawer.classList.contains("open")) {
              startRecordingInternal(true, true);
            }
          }, 220);
          return true;
        }
        pendingVoiceDraft = "";
        hfContinueCount = 0;
        hfManualSendNow = false;
        showVoiceBar("");
        if (handsFreeMode) updateHandsFreeBar("thinking");
        input.value = combined.slice(0, 400);
        input.focus();
        form.dispatchEvent(new Event("submit", { cancelable: true }));
        return true;
      }

      async function runOfflineStt() {
        // 1. Native Android APK bridge (sherpa-onnx) — preserved intact
        if (nativeVoice && typeof nativeVoice.status === "function" && typeof nativeVoice.sttTranscribe === "function") {
          let vst = null;
          try { vst = await nativeVoice.status(packMeta.packId); } catch (_) { vst = null; }
          if (vst && vst.pack_id && vst.pack_id !== packMeta.packId) {
            throw new Error(langCode === "vi"
              ? `Gói STT offline ${packMeta.name} cần cập nhật APK v2.3.15+.`
              : `Offline STT pack for ${packMeta.name} requires APK v2.3.15+.`);
          }
          if (!vst || !vst.installed) {
            throw new Error(missingPackMessage());
          }
          const wavSource = offlineWavBlob || (/wav/i.test(mimeType || rawBlob.type || "") ? rawBlob : null);
          const localPrep = wavSource ? { blob: wavSource, mime: "audio/wav" } : await prepareWhisperBlob(rawBlob, mimeType, true);
          const localB64 = await blobToBase64(localPrep.blob);
          const tr = nativeVoice.sttTranscribe(localB64, vst.model_dir || "");
          if (!tr || !tr.ok) {
            throw new Error("STT offline: " + ((tr && tr.error) || "không nhận dạng được"));
          }
          return deliverRecognizedText(tr.text || "");
        }

        // 2. Desktop Web / Mobile Web / iPhone PWA — 100% Offline TinyASR WASM (CacheStorage)
        const wtText = getWebVpackText(langCode);
        const webStt = await ensureWebOfflineStt();
        if (!webStt || !webStt.isSupported()) {
          throw new Error(wtText.unsupported);
        }
        const wst = await webStt.status(langCode);
        webSttStatusCache = wst;
        webSttInstalledLangs.clear();
        if (wst && Array.isArray(wst.installedLangs)) {
          wst.installedLangs.forEach((lc) => webSttInstalledLangs.add(lc));
        }
        if (!wst || !wst.installed) {
          const wMeta = webStt.getPackMeta(langCode);
          webSttPanelOpen = true;
          webSttPanelError = "";
          renderWebVoicePackPanel();
          throw new Error(wtText.missingPrompt(wMeta.name, wMeta.totalDlMb));
        }
        if (!handsFreeMode) showVoiceBar(vt.transcribingOffline || vt.transcribing);
        const audioSrc = offlineWavBlob || rawBlob;
        const trWeb = await webStt.transcribeBlob(audioSrc, langCode);
        if (!trWeb || !trWeb.ok) {
          throw new Error("TinyASR offline: " + ((trWeb && trWeb.error) || "transcription failed"));
        }
        return deliverRecognizedText(trWeb.text || "");
      }

      try {
        // Offline -> go straight to local sherpa-onnx STT (0 network)
        if (!isNetworkUsable()) {
          await runOfflineStt();
          return;
        }

        // Online -> prioritize high-accuracy Whisper AI Worker (technical acronyms: SVI, UASB, MBBR, QCVN)
        const prepared = await prepareWhisperBlob(rawBlob, mimeType);
        const audioB64 = await blobToBase64(prepared.blob);
        const { doc: activeDoc, file: activePage } = getActiveLabDocAndFile();
        const activeLabTitle = getActiveLabTitle(activePage, activeDoc);
        const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
        const devId = getDeviceIdSafe();
        const payload = {
          action: "voice_stt",
          audio_base64: audioB64,
          mime_type: prepared.mime,
          lang: uiLang,
          page: activePage,
          lab_title: activeLabTitle,
          pro_key: proKey,
          device_id: devId,
        };

        let res = null;
        let data = {};
        try {
          res = await fetch(DEFAULT_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          data = await res.json().catch(() => ({}));
          if (res && res.ok) setNetworkReachable(true, "fetch-ok");
        } catch (nativeFetchErr) {
          try {
            // Android WebView Chromium network stack fallback (proxy/VPN/CA aware)
            const fb = await xhrPostJson(DEFAULT_ENDPOINT, payload, 35000);
            res = { ok: fb.ok, status: fb.status };
            data = fb.data || {};
            if (res && res.ok) setNetworkReachable(true, "xhr-ok");
          } catch (xhrErr) {
            // Sudden network drop during recording -> seamlessly fall back to offline STT on the SAME WAV!
            setNetworkReachable(false, "voice-stt-failed");
            if (nativeVoice && typeof nativeVoice.status === "function") {
              let vstFb = null;
              try { vstFb = await nativeVoice.status(packMeta.packId); } catch (_) { vstFb = null; }
              if (vstFb && vstFb.installed && (!vstFb.pack_id || vstFb.pack_id === packMeta.packId)) {
                await runOfflineStt();
                return;
              }
            } else if (!isNativeBridge()) {
              try {
                const webSttFb = await ensureWebOfflineStt();
                if (webSttFb && webSttFb.isSupported()) {
                  const wstFb = await webSttFb.status(langCode);
                  if (wstFb && wstFb.installed) {
                    await runOfflineStt();
                    return;
                  }
                }
              } catch (_) {}
            }
            throw xhrErr;
          }
        }
        if (!res.ok || !data.ok) {
          if (handsFreeMode) stopHandsFreeMode(data.error || `${vt.sttErr} (${res.status})`, "err");
          else {
            showVoiceBar(data.error || `${vt.sttErr} (${res.status})`, "err", 4800);
            resumeBgAudio();
          }
          return;
        }
        const transcript = String(data.text || "").trim();
        if (transcript.length < 2 && !pendingVoiceDraft) {
          if (handsFreeMode) stopHandsFreeMode(vt.hfIdlePause, "");
          else {
            showVoiceBar(vt.emptyVoice, "err", 4000);
            resumeBgAudio();
          }
          return;
        }
        deliverRecognizedText(transcript);
      } catch (err) {
        const detail = voiceErrText(err, uiLang);
        if (handsFreeMode) stopHandsFreeMode(`${vt.sttErr}: ${detail}`, "err");
        else {
          showVoiceBar(`${vt.sttErr}: ${detail}`, "err", 6500);
          resumeBgAudio();
        }
      } finally {
        isTranscribing = false;
        syncVoiceButtons();
      }
    }

    async function startRecordingInternal(useVad = false, isContinuation = false) {
      const uiLang = detectStaticLang();
      const vt = getVoiceText(uiLang);

      if (isSending || isTranscribing || isRecording || !DEFAULT_ENDPOINT) return;
      if (!isContinuation) {
        pendingVoiceDraft = "";
        hfContinueCount = 0;
      }
      hfManualSendNow = false;
      stopSpeaking(false);
      pauseBgAudio();

      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function" || typeof MediaRecorder === "undefined") {
        if (handsFreeMode) stopHandsFreeMode(vt.noMic, "err");
        else {
          showVoiceBar(vt.noMic, "err", 4500);
          resumeBgAudio();
        }
        return;
      }

      try {
        activeStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch (_) {
        try {
          activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (_2) {
          if (handsFreeMode) stopHandsFreeMode(vt.noMic, "err");
          else {
            showVoiceBar(vt.noMic, "err", 4500);
            resumeBgAudio();
          }
          return;
        }
      }

      const chosenMime = pickRecorderMime();
      try {
        activeRecorder = chosenMime ? new MediaRecorder(activeStream, { mimeType: chosenMime }) : new MediaRecorder(activeStream);
      } catch (_) {
        try {
          activeRecorder = new MediaRecorder(activeStream);
        } catch (err) {
          stopStreamTracks();
          if (handsFreeMode) stopHandsFreeMode(vt.noMic, "err");
          else {
            resumeBgAudio();
            showVoiceBar(vt.noMic, "err", 4500);
          }
          return;
        }
      }

      recChunks = [];
      recSeconds = 0;
      isRecording = true;
      let vadSpeechDetected = false;
      let vadSpeechStreak = 0;
      let vadNoiseFloor = 0.012;
      let vadNoiseSamples = 0;
      let vadFirstSpeechTs = 0;
      let vadLastSpeechTs = Date.now();
      let vadPauseCount = 0;
      let vadInPause = false;
      let vadLastCountdownSec = -1;
      let vadTimedOutSilent = false;
      const startTime = Date.now();
      const listeningBannerText =
        isContinuation && pendingVoiceDraft && vt.hfContinue
          ? vt.hfContinue(pendingVoiceDraft.split(/\s+/).slice(-4).join(" ").slice(-28))
          : vt.hfListening;
      syncVoiceButtons();
      if (useVad && handsFreeMode) {
        updateHandsFreeBar("listening");
        if (hfText) hfText.textContent = listeningBannerText;
        showVoiceBar("");
      } else {
        showVoiceBar(vt.recStatus(0), "rec");
      }

      if (useVad && handsFreeMode) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          try {
            vadAudioCtx = new AudioCtx();
            const srcNode = vadAudioCtx.createMediaStreamSource(activeStream);
            const analyser = vadAudioCtx.createAnalyser();
            analyser.fftSize = 1024;
            // Band-pass human voice (300–3400 Hz) before VAD RMS to reject low aircraft rumble & Roots blower hum
            if (typeof vadAudioCtx.createBiquadFilter === "function") {
              const hp = vadAudioCtx.createBiquadFilter();
              hp.type = "highpass";
              hp.frequency.value = 300;
              hp.Q.value = 0.7;
              const lp = vadAudioCtx.createBiquadFilter();
              lp.type = "lowpass";
              lp.frequency.value = 3400;
              lp.Q.value = 0.7;
              srcNode.connect(hp);
              hp.connect(lp);
              lp.connect(analyser);
            } else {
              srcNode.connect(analyser);
            }
            const buf = new Float32Array(analyser.fftSize);
            vadTimerId = setInterval(() => {
              if (!isRecording || !activeRecorder) return;
              analyser.getFloatTimeDomainData(buf);
              let sumSq = 0;
              for (let i = 0; i < buf.length; i++) sumSq += buf[i] * buf[i];
              const rms = Math.sqrt(sumSq / buf.length);
              const now = Date.now();
              const elapsed = now - startTime;

              // Calibrate ambient noise floor during first ~340ms (4 frames) & track slow background rumble
              if (vadNoiseSamples < 4) {
                vadNoiseFloor = vadNoiseSamples === 0 ? rms : (vadNoiseFloor * 0.65 + rms * 0.35);
                vadNoiseSamples += 1;
              }
              const speechThresh = Math.max(0.022, Math.min(0.11, vadNoiseFloor * 2.45 + 0.008));
              const holdThresh = speechThresh * 0.76;

              const amp = Math.min(1, Math.max(0, (rms - vadNoiseFloor * 0.75) * 16));
              setMeterBars([
                3 + amp * 10 * (0.7 + Math.random() * 0.3),
                3 + amp * 11,
                3 + amp * 11 * (0.8 + Math.random() * 0.2),
                3 + amp * 9,
              ]);

              if (!vadSpeechDetected) {
                if (vadNoiseSamples >= 4 && rms > speechThresh) {
                  vadSpeechStreak += 1;
                  if (vadSpeechStreak >= 3) {
                    vadSpeechDetected = true;
                    vadFirstSpeechTs = now;
                    vadLastSpeechTs = now;
                  }
                } else {
                  vadSpeechStreak = 0;
                  if (vadNoiseSamples >= 4) {
                    vadNoiseFloor = vadNoiseFloor * 0.93 + rms * 0.07;
                  }
                }
              } else if (rms > holdThresh) {
                if (vadInPause) {
                  vadPauseCount += 1;
                  vadInPause = false;
                }
                if (vadLastCountdownSec !== -1) {
                  vadLastCountdownSec = -1;
                  if (hfText) hfText.textContent = listeningBannerText;
                }
                vadLastSpeechTs = now;
              } else {
                const silentFor = now - vadLastSpeechTs;
                if (silentFor >= 450) vadInPause = true;
                const speechSpan = vadFirstSpeechTs ? (vadLastSpeechTs - vadFirstSpeechTs) : 0;
                const silenceTargetMs = isContinuation
                  ? 2200
                  : ((speechSpan < 3500 || vadPauseCount >= 2) ? 2950 : 2400);
                if (silentFor >= 850 && silentFor < silenceTargetMs && vt.hfWaiting) {
                  const remSec = Math.max(1, Math.ceil((silenceTargetMs - silentFor) / 1000));
                  if (remSec !== vadLastCountdownSec) {
                    vadLastCountdownSec = remSec;
                    if (hfText) hfText.textContent = vt.hfWaiting(remSec);
                  }
                }
                if (elapsed >= 1100 && silentFor >= silenceTargetMs) {
                  isRecording = false;
                  stopVadMonitor();
                  syncVoiceButtons();
                  try { activeRecorder.stop(); } catch (_) {}
                }
              }

              const idleLimitMs = isContinuation ? 5500 : 10000;
              if (!vadSpeechDetected && elapsed >= idleLimitMs) {
                vadTimedOutSilent = true;
                isRecording = false;
                stopVadMonitor();
                syncVoiceButtons();
                try { activeRecorder.stop(); } catch (_) {}
              }
            }, 85);
          } catch (_) {}
        }
      }

      recTimerId = setInterval(() => {
        recSeconds = Math.floor((Date.now() - startTime) / 1000);
        if (!useVad || !handsFreeMode) {
          showVoiceBar(vt.recStatus(Math.min(45, recSeconds)), "rec");
        }
        if (recSeconds >= 45 && isRecording && activeRecorder) {
          isRecording = false;
          stopVadMonitor();
          syncVoiceButtons();
          try { activeRecorder.stop(); } catch (_) {}
        }
      }, 450);

      activeRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
      };

      activeRecorder.onstop = () => {
        const mimeUsed = (activeRecorder && activeRecorder.mimeType) || chosenMime || "audio/webm";
        const dur = Date.now() - startTime;
        const chunks = recChunks.slice();
        recChunks = [];
        activeRecorder = null;
        isRecording = false;
        const pcmWav = stopPcmCapture();
        stopStreamTracks();
        syncVoiceButtons();

        if (vadTimedOutSilent) {
          if (pendingVoiceDraft) {
            const draftSubmit = pendingVoiceDraft;
            pendingVoiceDraft = "";
            hfContinueCount = 0;
            hfManualSendNow = false;
            showVoiceBar("");
            if (handsFreeMode) updateHandsFreeBar("thinking");
            input.value = draftSubmit.slice(0, 400);
            input.focus();
            form.dispatchEvent(new Event("submit", { cancelable: true }));
            return;
          }
          stopHandsFreeMode(vt.hfIdlePause, "");
          return;
        }
        const mediaBlob = new Blob(chunks, { type: mimeUsed });
        const rawBlob = (!isNetworkUsable() && pcmWav) ? pcmWav : (mediaBlob.size >= 400 ? mediaBlob : (pcmWav || mediaBlob));
        const rawMime = rawBlob === pcmWav ? "audio/wav" : mimeUsed;
        if (dur < 450 || rawBlob.size < 400) {
          if (pendingVoiceDraft) {
            const draftSubmit = pendingVoiceDraft;
            pendingVoiceDraft = "";
            hfContinueCount = 0;
            hfManualSendNow = false;
            showVoiceBar("");
            if (handsFreeMode) updateHandsFreeBar("thinking");
            input.value = draftSubmit.slice(0, 400);
            input.focus();
            form.dispatchEvent(new Event("submit", { cancelable: true }));
            return;
          }
          if (handsFreeMode) stopHandsFreeMode(vt.hfIdlePause, "");
          else {
            showVoiceBar(vt.emptyVoice, "err", 3500);
            resumeBgAudio();
          }
          return;
        }
        if (!ttsEnabled && !handsFreeMode) resumeBgAudio();
        sendAudioToWhisper(rawBlob, rawMime, pcmWav || null);
      };

      try {
        const nvRec = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
        const langRec = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
        // Capture lightweight 16 kHz PCM in parallel whenever native or Web TinyASR STT exists so offline & sudden drops never need re-recording
        if (!isNetworkUsable() || (nvRec && typeof nvRec.sttTranscribe === "function") || webSttInstalledLangs.has(langRec)) {
          pcmCapture = startPcmCapture(activeStream);
          warmupOfflineVoiceIfInstalled();
        }
        activeRecorder.start();
      } catch (_) {
        stopPcmCapture();
        isRecording = false;
        activeRecorder = null;
        stopStreamTracks();
        if (handsFreeMode) stopHandsFreeMode(vt.noMic, "err");
        else {
          resumeBgAudio();
          showVoiceBar(vt.noMic, "err", 4500);
        }
        syncVoiceButtons();
      }
    }

    async function toggleVoiceRecording() {
      unlockAudioElement();
      if (isRecording && activeRecorder) {
        isRecording = false;
        stopVadMonitor();
        syncVoiceButtons();
        try { activeRecorder.stop(); } catch (_) { stopStreamTracks(); }
        return;
      }
      if (isSpeaking && handsFreeMode) {
        stopSpeaking(false);
        startRecordingInternal(true);
        return;
      }
      await startRecordingInternal(handsFreeMode);
    }

    if (micBtn) {
      if (!DEFAULT_ENDPOINT) {
        micBtn.style.display = "none";
      } else {
        micBtn.addEventListener("click", toggleVoiceRecording);
      }
    }
    syncVoiceButtons();

    fab.addEventListener("click", () => toggleDrawer(true));
    const mdChatBtn = mobileDock.querySelector("#wt-md-chat");
    const mdTourBtn = mobileDock.querySelector("#wt-md-tour");
    if (mdChatBtn) mdChatBtn.addEventListener("click", () => toggleDrawer(true));
    if (mdTourBtn) {
      mdTourBtn.addEventListener("click", () => {
        // Call synchronously on same-origin iframe/window to preserve iOS Safari audio gesture!
        try {
          if (window.WaterTechTour && typeof window.WaterTechTour.start === "function") {
            window.WaterTechTour.start(0);
            return;
          }
          const iframe = document.getElementById("lab-iframe");
          if (iframe && iframe.contentWindow) {
            if (iframe.contentWindow.WaterTechTour && typeof iframe.contentWindow.WaterTechTour.start === "function") {
              iframe.contentWindow.WaterTechTour.start(0);
              return;
            }
            iframe.contentWindow.postMessage({ type: "wt:start-tour" }, "*");
          }
        } catch (_) {}
      });
    }
    window.addEventListener("message", (ev) => {
      if (!ev.data || ev.data.type !== "wt:tour-state") return;
      document.body.classList.toggle("wt-tour-running", Boolean(ev.data.active));
    });
    window.addEventListener("watertech:tourstate", (ev) => {
      document.body.classList.toggle("wt-tour-running", Boolean(ev.detail && ev.detail.active));
    });
    window.addEventListener("watertech:labchange", () => {
      document.body.classList.remove("wt-tour-running");
    });
    closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (mobileBackBtn) mobileBackBtn.addEventListener("click", () => toggleDrawer(false));
    expandBtn.addEventListener("click", () => {
      setDrawerWidth(savedWidth > 500 ? DEFAULT_W : 620);
    });

    // Smooth drag-to-resize on left edge
    let dragging = false;
    resizeHandle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      dragging = true;
      resizeHandle.classList.add("dragging");
      document.body.classList.add("wt-resizing");
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const newW = window.innerWidth - e.clientX;
      setDrawerWidth(newW);
    });
    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      resizeHandle.classList.remove("dragging");
      document.body.classList.remove("wt-resizing");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) toggleDrawer(false);
    });

    function getActiveLabDocAndFile() {
      if (isInSimDir || isStaticContentPage) return { doc: document, file: currentFile };
      const overlay = document.getElementById("lab-stage-overlay");
      const frame = document.getElementById("lab-iframe");
      if (overlay && overlay.classList.contains("open") && frame) {
        try {
          const urlLab = new URLSearchParams(location.search).get("lab") || "";
          const fName = (frame.dataset.labFile || urlLab || "").trim() || currentFile;
          return { doc: frame.contentDocument || document, file: fName };
        } catch (_) {}
      }
      return { doc: null, file: currentFile };
    }

    getActiveFileFn = () => getActiveLabDocAndFile().file;

    function getActiveLabTitle(file, doc) {
      if (!file || file === "index.html") return "";
      const lang = detectStaticLang();
      const labLoc = window.WaterTechI18n ? window.WaterTechI18n.getLabInfo(file, lang) : null;
      if (labLoc && labLoc.title) return labLoc.title;
      if (doc && (isGuidePage || isToolPage)) {
        const h1 = doc.querySelector("main h1, article h1, .hero h1, h1");
        const h1Txt = h1 ? String(h1.innerText || h1.textContent || "").replace(/\s+/g, " ").trim() : "";
        if (h1Txt) return h1Txt;
      }
      const rawTitle = doc && doc.title ? String(doc.title) : "";
      return rawTitle.replace(/\s*[—–|-]\s*WaterTech Explained.*$/i, "").trim();
    }

    function collectLiveLabState() {
      const { doc } = getActiveLabDocAndFile();
      if (!doc) return "";
      const parts = [];
      if (isGuidePage || isToolPage) {
        const metaDesc = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim();
        if (metaDesc) parts.push("Page summary: " + metaDesc.slice(0, 180));
        const numInputs = Array.from(doc.querySelectorAll('input[type="number"]')).slice(0, 6);
        numInputs.forEach((inp) => {
          const lbl =
            (inp.id && doc.querySelector(`label[for="${inp.id}"]`)?.textContent?.trim()) ||
            inp.closest("label, .field, .input-group, .form-group")?.querySelector("label, span")?.textContent?.trim() ||
            inp.id || inp.name || "Input";
          if (inp.value !== "") parts.push(`${lbl.replace(/\s+/g, " ").slice(0, 32)} = ${inp.value}`);
        });
      }
      const activeBtns = Array.from(
        doc.querySelectorAll(
          ".controls button.active, .presets button.active, .btn-row button.active, .bar button.active, .bio-btn.active, .tab-btn.active, button.btn.active"
        )
      )
        .map((b) => b.textContent.trim().replace(/\s+/g, " "))
        .filter(Boolean);
      if (activeBtns.length) parts.push("Active mode: " + [...new Set(activeBtns)].join(", "));

      const selects = Array.from(doc.querySelectorAll("select")).slice(0, 3);
      selects.forEach((sel) => {
        const lbl =
          (sel.id && doc.querySelector(`label[for="${sel.id}"]`)?.textContent?.trim()) || sel.id || "Option";
        const valText = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : sel.value;
        if (valText) parts.push(`${lbl.replace(/\s+/g, " ")} = ${valText}`);
      });

      const sliders = Array.from(doc.querySelectorAll('input[type="range"]')).slice(0, 5);
      sliders.forEach((s) => {
        const lbl =
          (s.id && doc.querySelector(`label[for="${s.id}"]`)?.textContent?.trim()) ||
          s.closest(".ctrl-group, .slider-row, .param-row, .ctrl-g")?.querySelector("label, .slider-head, .param-head")?.textContent?.trim() ||
          s.id ||
          "Slider";
        parts.push(`${lbl.replace(/\s+/g, " ")} = ${s.value}`);
      });

      const pill = doc.getElementById("capPill")?.textContent?.trim();
      const sub = doc.getElementById("capSub")?.textContent?.trim();
      const mainCap = doc.getElementById("capMain")?.textContent?.trim();
      const capBits = [pill, sub, mainCap].filter(Boolean).join(" · ");
      if (capBits) parts.push("Screen readout: " + capBits.slice(0, 220));
      return parts.join(" | ").slice(0, 480);
    }

    if (!window.WaterTechI18n) {
      applyChatLang(getChatUI());
    } else {
      syncActiveLabUI();
    }

    /* ── Multi-Photo Clinical Field Doctor (1–6 photos · 2-round multi-criteria triage) ── */
    let chatPendingPhotos = [];
    let chatActiveCase = null; // { photos: [...], symptom: "", history: [], lastResult: null }

    const TRIAGE_UI_COPY = {
      vi: {
        tray: (n) => `🩺 Hồ sơ ảnh hiện trường (${n}/6) — bấm Gửi để Bác sĩ AI hội chẩn`,
        clear: "Xóa ảnh",
        add: "Thêm",
        thinking: (n) => `🩺 Bác sĩ AI đang phân tích đa tiêu chí ${n} ảnh hiện trường...`,
        offline: "⚠️ Bác sĩ ảnh AI cần kết nối mạng. Khi offline trên App Android, hãy dùng mục Công cụ Hiện trường → AI Ảnh Offline hoặc Thước SV30!",
        pillNeed: (r, m) => `🩺 Hội chẩn · Vòng ${r}/${m}`,
        pillLow: "⚠️ Chưa đủ tin cậy (< 75%) · Đối chiếu Top 3",
        pillDone: "✅ Đã chốt chẩn đoán",
        pillNon: "🚫 Ảnh ngoài phạm vi XLNT",
        conf: "Tin cậy",
        photosLbl: "ảnh",
        obsH: "👁️ Quan sát thực chứng từng ảnh",
        hypH: "⚖️ Chẩn đoán phân biệt đa tiêu chí",
        askH: "🩺 Bác sĩ hỏi thêm để phân tách đúng bệnh (chạm chọn nhanh):",
        extraPh: "Số đo thêm nếu có (SV30 mL/L, DO, pH, RAS, mùi...)",
        reqH: "📷 Ảnh chụp bổ sung gợi ý (tùy chọn):",
        addMore: "📷 Thêm ảnh vào ca này",
        sendRefine: "🩺 Gửi trả lời & Hội chẩn tiếp",
        concludeNow: "✅ Chốt ngay với ảnh hiện có",
        rxPrelim: "💊 Hướng dẫn an toàn tạm thời (0–24h)",
        rxFinal: "💊 Phác đồ xử lý vận hành",
        immH: "⚡ Làm ngay (0–24h):",
        avoidH: "⛔ Tuyệt đối tránh:",
        stabH: "🔧 Ổn định (3–14 ngày):",
        verH: "✅ Kiểm chứng sau 24–48h:",
        photoBtnTitle: "Bác sĩ ảnh AI: đính kèm 1–6 ảnh hiện trường",
      },
      en: {
        tray: (n) => `🩺 Field photo case (${n}/6) — press Ask for Multi-Criteria AI Doctor`,
        clear: "Clear",
        add: "Add",
        thinking: (n) => `🩺 AI Field Doctor is evaluating ${n} field photo(s)...`,
        offline: "⚠️ Online AI Field Doctor requires internet. Offline on Android App, use Field Toolkit → Offline AI or SV30 Ruler!",
        pillNeed: (r, m) => `🩺 Triage · Round ${r}/${m}`,
        pillLow: "⚠️ Low Confidence (< 75%) · Review Top 3",
        pillDone: "✅ Clinical Conclusion",
        pillNon: "🚫 Non-Wastewater Photo",
        conf: "Confidence",
        photosLbl: "photo(s)",
        obsH: "👁️ Visual Evidence by Photo",
        hypH: "⚖️ Multi-Criteria Differential Diagnosis",
        askH: "🩺 Targeted Questions to Confirm Root Cause (tap to select):",
        extraPh: "Optional meter readings (SV30 mL/L, DO, pH, RAS, odor...)",
        reqH: "📷 Suggested Extra Photo (optional):",
        addMore: "📷 Add Photo to Case",
        sendRefine: "🩺 Send Answers & Refine",
        concludeNow: "✅ Conclude with Current Photos",
        rxPrelim: "💊 Safe Preliminary Guidance (0–24h)",
        rxFinal: "💊 Actionable Treatment Plan",
        immH: "⚡ Immediate (0–24h):",
        avoidH: "⛔ Do NOT Do:",
        stabH: "🔧 Stabilize (3–14 days):",
        verH: "✅ Verify in 24–48h:",
        photoBtnTitle: "AI Field Doctor: attach 1–6 plant photos",
      },
    };
    function getTriageCopy(langOverride) {
      const l = String(langOverride || detectStaticLang() || "en").toLowerCase().slice(0, 2);
      return l === "vi" ? TRIAGE_UI_COPY.vi : TRIAGE_UI_COPY.en;
    }
    function escHtmlSimple(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function compressChatPhoto(file) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const rawUrl = String(reader.result || "");
          const img = new Image();
          img.onload = () => {
            const maxDim = 960;
            let w = img.naturalWidth || img.width || 800;
            let h = img.naturalHeight || img.height || 600;
            if (Math.max(w, h) > maxDim) {
              const sc = maxDim / Math.max(w, h);
              w = Math.max(1, Math.round(w * sc));
              h = Math.max(1, Math.round(h * sc));
            }
            const c = document.createElement("canvas");
            c.width = w; c.height = h;
            c.getContext("2d").drawImage(img, 0, 0, w, h);
            let outUrl = rawUrl;
            try { outUrl = c.toDataURL("image/jpeg", 0.78); } catch (_) {}
            resolve({ id: "cp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), label: (file.name || "Photo").replace(/\.[^.]+$/, "").slice(0, 40), dataUrl: outUrl });
          };
          img.onerror = () => resolve(null);
          img.src = rawUrl;
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
    }
    function resetChatPhotoCase() {
      chatPendingPhotos = [];
      chatActiveCase = null;
      renderChatPhotoTray();
    }
    function renderChatPhotoTray() {
      if (!photoTray || !photoBtn || !photoBadge) return;
      const cp = getTriageCopy();
      photoBtn.title = cp.photoBtnTitle;
      const n = chatPendingPhotos.length;
      photoBadge.textContent = String(n);
      photoBtn.classList.toggle("has-photos", n > 0);
      if (!n) {
        photoTray.classList.remove("open");
        photoTray.innerHTML = "";
        return;
      }
      photoTray.classList.add("open");
      const curLang = String(detectStaticLang() || "en").toLowerCase().slice(0, 2);
      const vt = getWebVpackText(curLang);
      const showWebOfflineBtn = !isNativeBridge() && !hasNativeOfflineVoice();
      const offBtnHtml = showWebOfflineBtn
        ? `<button type="button" class="wt-pt-offline-btn" id="wt-pt-offline-btn">${escHtmlSimple(webVisionInstalled ? vt.trayOfflineRun : vt.trayOfflineGet)}</button>`
        : "";
      photoTray.innerHTML = `
        <div class="wt-pt-head">
          <span>${escHtmlSimple(cp.tray(n))}</span>
          <span style="display:inline-flex;align-items:center;gap:6px;">
            ${offBtnHtml}
            <button type="button" class="wt-pt-clear" id="wt-pt-clear">${escHtmlSimple(cp.clear)}</button>
          </span>
        </div>
        <div class="wt-pt-strip">
          ${chatPendingPhotos.map((p, idx) => `
            <div class="wt-pt-thumb">
              <img src="${p.dataUrl}" alt="Photo ${idx + 1}" />
              <button type="button" class="wt-pt-del" data-cp-del="${idx}" aria-label="Remove photo ${idx + 1}">×</button>
            </div>`).join("")}
          ${n < 6 ? `<button type="button" class="wt-pt-add" id="wt-pt-add" aria-label="Add photo">＋<small>${escHtmlSimple(cp.add)}</small></button>` : ""}
        </div>
      `;
      const offBtn = photoTray.querySelector("#wt-pt-offline-btn");
      if (offBtn) {
        offBtn.addEventListener("click", () => {
          if (webVisionInstalled) {
            const q = input.value.trim();
            input.value = "";
            runChatPhotoTriage({ symptomText: q, forceOffline: true });
          } else {
            webSttPanelOpen = true;
            webSttPanelError = "";
            syncWebVoicePackUi(true);
            if (vpackPanel) vpackPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      }
      const clr = photoTray.querySelector("#wt-pt-clear");
      if (clr) clr.addEventListener("click", () => { chatPendingPhotos = []; renderChatPhotoTray(); });
      const addB = photoTray.querySelector("#wt-pt-add");
      if (addB && photoInput) addB.addEventListener("click", () => photoInput.click());
      photoTray.querySelectorAll("[data-cp-del]").forEach((b) => {
        b.addEventListener("click", () => {
          const i = parseInt(b.getAttribute("data-cp-del"), 10);
          if (isFinite(i) && i >= 0 && i < chatPendingPhotos.length) {
            chatPendingPhotos.splice(i, 1);
            renderChatPhotoTray();
          }
        });
      });
    }
    if (photoBtn && photoInput) {
      photoBtn.addEventListener("click", () => {
        if (!isSending) photoInput.click();
      });
      photoInput.addEventListener("change", async () => {
        const capLeft = Math.max(0, 6 - chatPendingPhotos.length);
        const files = Array.from(photoInput.files || []).slice(0, capLeft);
        photoInput.value = "";
        for (const f of files) {
          const item = await compressChatPhoto(f);
          if (item) chatPendingPhotos.push(item);
        }
        renderChatPhotoTray();
        if (chatPendingPhotos.length && !isCoarseTouchDevice()) input.focus();
      });
    }

    function renderChatTriageCard(targetDiv, tr, caseRef, langOverride) {
      const cp = getTriageCopy(langOverride);
      const st = tr.status || "concluded";
      const pillTxt = st === "non_wastewater"
        ? cp.pillNon
        : (st === "low_confidence"
          ? cp.pillLow
          : (st === "need_more_info" ? cp.pillNeed(tr.round || 1, tr.max_rounds || 2) : cp.pillDone));
      const selectedMap = {};

      function paint() {
        let html = `<div class="wt-tr-card" aria-live="polite">
          <div class="wt-tr-top">
            <span class="wt-tr-pill ${escHtmlSimple(st)}">${escHtmlSimple(pillTxt)}</span>
            <span class="wt-tr-conf">${escHtmlSimple(cp.conf)}: <b>${Number(tr.confidence_pct) || 0}%</b> · ${tr.photo_count || 1} ${escHtmlSimple(cp.photosLbl)}</span>
          </div>
          <div class="wt-tr-title">${escHtmlSimple(tr.case_title || "")}</div>`;

        if (tr.photo_observations && tr.photo_observations.length) {
          html += `<div class="wt-tr-sec"><div class="wt-tr-sh">${escHtmlSimple(cp.obsH)}</div><ul class="wt-tr-ul">` +
            tr.photo_observations.map((p) => `<li><b>#${p.photo_index}${p.scene ? ` (${escHtmlSimple(p.scene)})` : ""}:</b> ${escHtmlSimple(p.findings)}</li>`).join("") +
            `</ul></div>`;
        }
        if (tr.hypotheses && tr.hypotheses.length) {
          html += `<div class="wt-tr-sec"><div class="wt-tr-sh">${escHtmlSimple(cp.hypH)}</div>` +
            tr.hypotheses.map((h, i) => {
              const pct = Math.max(1, Math.min(100, Number(h.likelihood_pct) || 30));
              return `<div class="wt-tr-hyp">
                <div class="wt-tr-hlbl"><span>#${i + 1} ${escHtmlSimple(h.name)}</span><span>${pct}%</span></div>
                <div class="wt-tr-bar"><div class="wt-tr-fill ${i === 0 ? "" : "sub"}" style="width:${pct}%"></div></div>
                ${h.supporting && h.supporting.length ? `<div class="wt-tr-cue ok">✓ ${escHtmlSimple(h.supporting.join(" · "))}</div>` : ""}
                ${h.missing_or_against && h.missing_or_against.length ? `<div class="wt-tr-cue miss">? ${escHtmlSimple(h.missing_or_against.join(" · "))}</div>` : ""}
              </div>`;
            }).join("") + `</div>`;
        }

        if (st === "need_more_info") {
          html += `<div class="wt-tr-ask"><div class="wt-tr-sh">${escHtmlSimple(cp.askH)}</div>`;
          (tr.triage_questions || []).forEach((q) => {
            html += `<div class="wt-tr-q"><div class="wt-tr-qtxt">${escHtmlSimple(q.question)}</div><div class="wt-tr-chips">` +
              (q.quick_options || []).map((opt) => {
                const act = selectedMap[q.id] === opt;
                return `<button type="button" class="wt-tr-qchip${act ? " active" : ""}" aria-pressed="${act ? "true" : "false"}" data-qid="${escHtmlSimple(q.id)}" data-opt="${escHtmlSimple(opt)}">${escHtmlSimple(opt)}</button>`;
              }).join("") + `</div></div>`;
          });
          html += `<input type="text" class="wt-tr-extra" placeholder="${escHtmlSimple(cp.extraPh)}" />`;
          if (tr.requested_photos && tr.requested_photos.length) {
            html += `<div style="font-size:11.8px;"><b>${escHtmlSimple(cp.reqH)}</b><ul class="wt-tr-ul">${tr.requested_photos.map((rp) => `<li>${escHtmlSimple(rp)}</li>`).join("")}</ul></div>`;
          }
          html += `<div class="wt-tr-acts">
            <button type="button" class="wt-tr-btn pri" data-tr-act="refine">${escHtmlSimple(cp.sendRefine)}</button>
            ${caseRef.photos.length < 6 ? `<button type="button" class="wt-tr-btn sec" data-tr-act="addphoto">${escHtmlSimple(cp.addMore)} (${caseRef.photos.length}/6)</button>` : ""}
            <button type="button" class="wt-tr-btn gold" data-tr-act="conclude">${escHtmlSimple(cp.concludeNow)}</button>
          </div></div>`;
        }

        const rx = tr.prescription || {};
        if ((rx.immediate_0_24h && rx.immediate_0_24h.length) || (rx.do_not_do && rx.do_not_do.length) || (rx.stabilize_3_14d && rx.stabilize_3_14d.length)) {
          html += `<div class="wt-tr-sec"><div class="wt-tr-sh">${escHtmlSimple(st === "need_more_info" || st === "low_confidence" ? cp.rxPrelim : cp.rxFinal)}</div>`;
          if (rx.immediate_0_24h && rx.immediate_0_24h.length) {
            html += `<div style="font-weight:700;font-size:12px;margin-bottom:3px;">${escHtmlSimple(cp.immH)}</div><ul class="wt-tr-ul">${rx.immediate_0_24h.map((s) => `<li>${escHtmlSimple(s)}</li>`).join("")}</ul>`;
          }
          if (rx.do_not_do && rx.do_not_do.length) {
            html += `<div class="wt-tr-warn"><b>${escHtmlSimple(cp.avoidH)}</b><ul class="wt-tr-ul">${rx.do_not_do.map((s) => `<li>${escHtmlSimple(s)}</li>`).join("")}</ul></div>`;
          }
          if (rx.stabilize_3_14d && rx.stabilize_3_14d.length) {
            html += `<div style="font-weight:700;font-size:12px;margin:6px 0 3px;">${escHtmlSimple(cp.stabH)}</div><ul class="wt-tr-ul">${rx.stabilize_3_14d.map((s) => `<li>${escHtmlSimple(s)}</li>`).join("")}</ul>`;
          }
          if (rx.verify_after_24h && rx.verify_after_24h.length) {
            html += `<div style="font-weight:700;font-size:12px;margin:6px 0 3px;">${escHtmlSimple(cp.verH)}</div><ul class="wt-tr-ul">${rx.verify_after_24h.map((s) => `<li>${escHtmlSimple(s)}</li>`).join("")}</ul>`;
          }
          if (rx.safety_and_standards) {
            html += `<div style="font-size:11.5px;opacity:.88;margin-top:5px;">🛡️ ${escHtmlSimple(rx.safety_and_standards)}</div>`;
          }
          html += `</div>`;
        }
        if (tr.scope_note) {
          html += `<div style="font-size:11.5px;opacity:.82;font-style:italic;">ℹ️ ${escHtmlSimple(tr.scope_note)}</div>`;
        }
        html += `</div>`;
        targetDiv.innerHTML = html;

        const extraEl = targetDiv.querySelector(".wt-tr-extra");
        targetDiv.querySelectorAll(".wt-tr-qchip").forEach((b) => {
          b.addEventListener("click", () => {
            const qid = b.getAttribute("data-qid");
            const opt = b.getAttribute("data-opt");
            selectedMap[qid] = selectedMap[qid] === opt ? "" : opt;
            b.classList.toggle("active", selectedMap[qid] === opt);
            b.setAttribute("aria-pressed", selectedMap[qid] === opt ? "true" : "false");
          });
        });
        const addBtn = targetDiv.querySelector('[data-tr-act="addphoto"]');
        if (addBtn && photoInput) {
          addBtn.addEventListener("click", () => photoInput.click());
        }
        const refBtn = targetDiv.querySelector('[data-tr-act="refine"]');
        if (refBtn) {
          refBtn.addEventListener("click", () => {
            const answers = [];
            (tr.triage_questions || []).forEach((q) => {
              if (selectedMap[q.id]) answers.push(`${q.question} => ${selectedMap[q.id]}`);
            });
            const extraNote = extraEl ? extraEl.value.trim() : "";
            runChatPhotoTriage({ isFollowUp: true, forceConclude: false, answers, extraNote, caseRef });
          });
        }
        const concBtn = targetDiv.querySelector('[data-tr-act="conclude"]');
        if (concBtn) {
          concBtn.addEventListener("click", () => {
            const answers = [];
            (tr.triage_questions || []).forEach((q) => {
              if (selectedMap[q.id]) answers.push(`${q.question} => ${selectedMap[q.id]}`);
            });
            const extraNote = extraEl ? extraEl.value.trim() : "";
            runChatPhotoTriage({ isFollowUp: true, forceConclude: true, answers, extraNote, caseRef });
          });
        }
        targetDiv.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      paint();
    }

    function buildOfflineVisionTriagePayload(res, uiLang) {
      const vi = String(uiLang || "en").toLowerCase().startsWith("vi");
      const info = res.primary_info || {};
      const confPct = Math.round((res.primary_confidence || 0) * 100);
      const isNon = res.primary_class === "other_non_basin";
      const topPhoto = res.per_photo && res.per_photo[0];
      const hyps = ((topPhoto && topPhoto.result && topPhoto.result.probabilities) || []).slice(0, 3).map((pr) => {
        const ci = window.WaterTechWebOfflineVision
          ? window.WaterTechWebOfflineVision.getClassInfo(pr.id, uiLang)
          : { name: pr.id };
        return {
          name: ci.name || pr.id,
          likelihood_pct: Math.max(1, Math.round((pr.probability || 0) * 100)),
          supporting: pr.id === res.primary_class ? [info.obs || ""] : [],
          missing_or_against: [],
        };
      });
      const obsList = (res.per_photo || []).map((p) => ({
        photo_index: p.index,
        scene: `${Math.round((p.result.confidence || 0) * 100)}% · ${p.result.inference_ms || 0}ms`,
        findings: `${(p.info && p.info.name) || p.result.top_class} — ${(p.info && p.info.obs) || ""}`,
      }));
      const isLow = !isNon && !res.passed_gate;
      return {
        ok: true,
        status: isNon ? "non_wastewater" : (isLow ? "low_confidence" : "concluded"),
        confidence_pct: confPct,
        photo_count: res.photo_count || 1,
        case_title: isLow
          ? (vi
            ? `⚠️ Nghi vấn: ${info.name || res.primary_class} (chưa chốt — xem thêm #2/#3)`
            : `⚠️ Possible: ${info.name || res.primary_class} (unconfirmed — compare #2/#3)`)
          : `⚡ ${info.name || res.primary_class}`,
        photo_observations: obsList,
        hypotheses: hyps,
        prescription: {
          immediate_0_24h: info.imm || [],
          do_not_do: info.avoid || [],
          stabilize_3_14d: info.stab || [],
          safety_and_standards: vi
            ? `Chẩn đoán 100% Offline trên máy (ONNX WASM · ${res.total_inference_ms}ms · 0 mạng). Khi có mạng 4G/Wi-Fi, gửi lại ảnh để Bác sĩ AI Online hội chẩn sâu 2 vòng.`
            : `100% On-Device Offline Vision (ONNX WASM · ${res.total_inference_ms}ms · 0 network). Connect online anytime for 2-round Multi-Criteria AI Doctor.`,
        },
        scope_note: isLow
          ? (vi
            ? `Độ tin cậy (${confPct}%) thấp hơn ngưỡng chốt 75% — KHÔNG nên can thiệp hóa chất/xả bùn chỉ từ 1 ảnh này. Hãy đối chiếu thêm giả thuyết #2/#3, đo SV30/DO/NO₃⁻ hoặc gửi lại khi có mạng để Bác sĩ AI hội chẩn 2 vòng.`
            : `Confidence (${confPct}%) is below the 75% confirmation gate — do NOT make chemical/WAS changes from this photo alone. Compare #2/#3 hypotheses, check SV30/DO/NO₃⁻, or run Online AI Doctor when connected.`)
          : "",
      };
    }

    async function tryRunWebOfflineVision(active, thinkingEl, uiLang) {
      const api = await ensureWebOfflineVision();
      if (!api || !api.isSupported()) return false;
      const ready = await api.hasPack();
      webVisionInstalled = ready;
      if (!ready) return false;
      const vi = String(uiLang || "en").toLowerCase().startsWith("vi");
      thinkingEl.innerHTML = renderRichText(
        vi
          ? `⚡ Đang chạy AI Ảnh Offline (ONNX WASM · 0 mạng) cho ${active.photos.length} ảnh...`
          : `⚡ Running 100% Offline Photo AI (ONNX WASM · 0 network) on ${active.photos.length} photo(s)...`
      );
      const res = await api.diagnoseMany(active.photos, uiLang);
      const payload = buildOfflineVisionTriagePayload(res, uiLang);
      active.lastResult = payload;
      renderChatTriageCard(thinkingEl, payload, active, uiLang);
      return true;
    }

    async function runChatPhotoTriage({ isFollowUp = false, forceConclude = false, forceOffline = false, symptomText = "", answers = [], extraNote = "", caseRef = null } = {}) {
      if (isSending) return;
      const pageLang = detectStaticLang();
      const rawCaption = String(symptomText || extraNote || (caseRef && caseRef.symptom) || "");
      const hasViText = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(rawCaption);
      const uiLang = hasViText ? "vi" : pageLang;
      const cp = getTriageCopy(uiLang);

      let active = isFollowUp && caseRef ? caseRef : null;
      if (!active) {
        active = {
          photos: chatPendingPhotos.slice(0, 6),
          symptom: symptomText || "",
          history: [],
          lastResult: null,
        };
        chatPendingPhotos = [];
        renderChatPhotoTray();
      } else if (chatPendingPhotos.length) {
        const merged = active.photos.concat(chatPendingPhotos).slice(0, 6);
        active.photos = merged;
        chatPendingPhotos = [];
        renderChatPhotoTray();
      }
      if (!active.photos.length) return;
      chatActiveCase = active;

      // Render user bubble with attached thumbnails / follow-up answers
      const userDiv = document.createElement("div");
      userDiv.className = "wt-msg wt-user";
      let uHtml = "";
      if (!isFollowUp || active.photos.length > (active.lastResult ? active.lastResult.photo_count : 0)) {
        uHtml += `<div class="wt-user-photos">${active.photos.map((p, i) => `<img src="${p.dataUrl}" alt="Photo ${i + 1}" />`).join("")}</div>`;
      }
      const userSummary = isFollowUp
        ? (forceConclude
          ? `${cp.concludeNow}${answers.length ? " · " + answers.join(" | ") : ""}${extraNote ? " · " + extraNote : ""}`
          : ([...answers, extraNote].filter(Boolean).join(" | ") || `📸 ${active.photos.length} ${cp.photosLbl}`))
        : (active.symptom || `${forceOffline ? "⚡" : "🩺"} ${active.photos.length} ${cp.photosLbl}`);
      uHtml += `<div>${escHtmlSimple(userSummary)}</div>`;
      userDiv.innerHTML = uHtml;
      msgBox.appendChild(userDiv);
      startersBox.style.display = "none";
      msgBox.scrollTop = msgBox.scrollHeight;

      const offlineNow = forceOffline || !DEFAULT_ENDPOINT || !isNetworkUsable();
      if (offlineNow) {
        isSending = true;
        sendBtn.disabled = true;
        syncVoiceButtons();
        const thinking = appendMsg("bot", cp.thinking(active.photos.length));
        try {
          const ranWebOffline = await tryRunWebOfflineVision(active, thinking, uiLang);
          if (!ranWebOffline) {
            const vi = String(uiLang || "en").toLowerCase().startsWith("vi");
            thinking.innerHTML = renderRichText(
              isNativeBridge()
                ? cp.offline
                : (vi
                  ? "⚠️ Chưa tải gói **AI Ảnh Offline (~10.5 MB)**. Khi có mạng 1 lần, bấm nút **📦 Offline** ở góc dưới khung chat để tải về dùng 100% không cần mạng trên iPhone/Web!"
                  : "⚠️ **Offline Photo AI (~10.5 MB)** is not cached yet. Connect briefly once and tap **📦 Offline** in the chat footer to enable 100% offline photo diagnosis on iPhone/Web!")
            );
          }
        } catch (err) {
          thinking.innerHTML = renderRichText(`⚠️ Offline Vision: ${err && err.message ? err.message : String(err)}`);
        } finally {
          isSending = false;
          sendBtn.disabled = false;
          syncVoiceButtons();
          if (thinking && thinking.querySelector(".wt-tr-card")) {
            thinking.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            msgBox.scrollTop = msgBox.scrollHeight;
          }
        }
        return;
      }

      isSending = true;
      sendBtn.disabled = true;
      syncVoiceButtons();
      const thinking = appendMsg("bot", cp.thinking(active.photos.length));

      const nextHist = active.history.slice();
      if (isFollowUp && active.lastResult) {
        nextHist.push({
          round: active.lastResult.round || (nextHist.length + 1),
          ai_summary: `${active.lastResult.case_title || ""} — ${(active.lastResult.hypotheses || []).map((h) => `${h.name} (${h.likelihood_pct}%)`).join("; ")}`,
          user_answers: answers,
          user_note: extraNote,
        });
      }

      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      let deviceId = (localStorage.getItem("wt_device_id") || "").trim();
      if (!deviceId || deviceId.length < 8) {
        deviceId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem("wt_device_id", deviceId);
      }

      try {
        const res = await fetch(DEFAULT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "field_vision_triage",
            images: active.photos.map((p, idx) => ({ id: p.id, label: p.label || `Photo #${idx + 1}`, mime_type: "image/jpeg", data_base64: p.dataUrl })),
            category: "auto",
            symptom: active.symptom,
            history: nextHist,
            force_conclude: forceConclude,
            pro_key: proKey || undefined,
            device_id: deviceId,
            lang: uiLang,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data && data.ok) {
          active.history = nextHist;
          active.lastResult = data;
          renderChatTriageCard(thinking, data, active);
          history.push({ role: "user", text: `[Field Photos ×${active.photos.length}] ${userSummary}` });
          history.push({ role: "assistant", text: data.summary_markdown || data.case_title || "" });
          saveActiveVipSession(false);
        } else {
          thinking.innerHTML = renderRichText(`⚠️ ${data.error || `HTTP ${res.status}`}`);
        }
      } catch (err) {
        // Seamless offline fallback if connection drops mid-upload & Vision pack is cached
        const fellBack = await tryRunWebOfflineVision(active, thinking, uiLang).catch(() => false);
        if (!fellBack) {
          thinking.innerHTML = renderRichText(cp.offline);
        }
      } finally {
        isSending = false;
        sendBtn.disabled = false;
        syncVoiceButtons();
        if (thinking && thinking.querySelector(".wt-tr-card")) {
          thinking.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          msgBox.scrollTop = msgBox.scrollHeight;
        }
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (isSending) return;
      if (chatPendingPhotos.length > 0) {
        input.value = "";
        const joinOngoing = Boolean(chatActiveCase && chatActiveCase.lastResult && chatActiveCase.lastResult.status === "need_more_info");
        await runChatPhotoTriage({
          isFollowUp: joinOngoing,
          forceConclude: false,
          symptomText: q,
          extraNote: joinOngoing ? q : "",
          caseRef: joinOngoing ? chatActiveCase : null,
        });
        return;
      }
      if (!q) return;
      input.value = "";
      appendMsg("user", q);
      startersBox.style.display = "none";

      isSending = true;
      sendBtn.disabled = true;
      syncVoiceButtons();
      const thinking = appendMsg("bot", (getChatUI() && getChatUI().chatThinking) || "Thinking...");

      const { doc: activeDoc, file: activePage } = getActiveLabDocAndFile();
      const onBuilder = activePage === "custom_process_builder.html";
      const activeLabTitle = getActiveLabTitle(activePage, activeDoc);
      const rawLive = collectLiveLabState();
      const bldFlags = onBuilder && latestBuilderSummary && Array.isArray(latestBuilderSummary.flags)
        ? " | Warnings: " + latestBuilderSummary.flags.slice(0, 4).join("; ")
        : "";
      const liveState = (rawLive + bldFlags).slice(0, 490);
      const builderState = onBuilder ? getCurrentBuilderSpec() : null;
      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      const uiLang = detectStaticLang();
      const refSrc = sessionStorage.getItem("wt_ref") || localStorage.getItem("wt_first_ref") || "direct";
      let deviceId = (localStorage.getItem("wt_device_id") || "").trim();
      if (!deviceId || deviceId.length < 8) {
        deviceId =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem("wt_device_id", deviceId);
      }

      try {
        if (DEFAULT_ENDPOINT && isNetworkUsable()) {
          const payload = JSON.stringify({
            question: q,
            page: activePage,
            lab_title: activeLabTitle,
            live_state: liveState,
            builder_mode: onBuilder,
            builder_state: builderState,
            history: history.slice(onBuilder ? -8 : -4),
            pro_key: proKey,
            device_id: deviceId,
            lang: uiLang,
            ref: refSrc,
            voice_mode: handsFreeMode,
            study_tutor: !onBuilder && String(activePage || "").includes("study_pack"),
          });
          let res;
          try {
            res = await fetch(DEFAULT_ENDPOINT, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: payload,
            });
          } catch (netErr) {
            await new Promise((r) => setTimeout(r, 600));
            res = await fetch(DEFAULT_ENDPOINT, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: payload,
            });
          }
          const data = await res.json();
          setNetworkReachable(true, "fetch-ok");
          if (res.status === 403 && data.code === "VIP_BLOCKED") {
            const isVi = uiLang === "vi";
            localStorage.removeItem("wt_pro_key");
            localStorage.removeItem("wt_pro_plan");
            window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: false } }));
            thinking.innerHTML = `
              <div>${escapeHtml(data.error || (isVi ? "Mã VIP Key đã hết hiệu lực hoặc vượt quá số thiết bị cho phép." : "VIP Key blocked or exceeded device limit."))}</div>
              <div class="wt-vip-card">
                <div class="wt-vip-card-actions">
                  <button type="button" class="wt-vip-card-btn" data-vip-act="key">${isVi ? "🔑 Nhập VIP Key khác" : "🔑 Enter Another Key"}</button>
                </div>
              </div>
            `;
            thinking.querySelectorAll("[data-vip-act]").forEach((btn) => {
              btn.addEventListener("click", () => openVipTarget(btn.getAttribute("data-vip-act")));
            });
            resumeBgAudio();
            return;
          }
          if (res.status === 429) {
            const isVi = uiLang === "vi";
            const isHardGuard = data && (data.code === "BURST_LIMIT" || data.code === "ABUSE_COOLDOWN");
            if (isHardGuard) {
              thinking.innerHTML = `<div>${escapeHtml(data.error || (isVi ? "Vui lòng chờ vài giây rồi thử lại." : "Please wait a few seconds and try again."))}</div>`;
              resumeBgAudio();
              return;
            }
            let kbAns = (data && typeof data.kb_answer === "string" && data.kb_answer.trim()) ? data.kb_answer.trim() : "";
            if (!kbAns) {
              try {
                const kb = await loadKB();
                await ensureSemanticRouter();
                const respLang = detectQueryLang(q, uiLang);
                await ensureKbLangPack(respLang);
                const hits = localSearchKB(kb, q, activePage, uiLang);
                kbAns = formatOfflineKbAnswer(hits, uiLang, activePage, 2, q);
              } catch (_) {}
            }
            const limitNote = data.error || (isVi
              ? "Bạn đã dùng hết hạn mức AI online hôm nay — hệ thống tự chuyển sang tra cứu tức thì từ Sổ tay KB kiểm chứng."
              : "Daily online AI quota reached — switched seamlessly to Verified KB lookup below.");
            thinking.innerHTML = `
              ${kbAns ? `<div style="margin-bottom:10px;">${renderRichText(kbAns)}</div>` : ""}
              <div class="wt-vip-card">
                <div style="font-size:12px;opacity:.92;margin-bottom:6px;">ℹ️ ${escapeHtml(limitNote)}</div>
                <strong style="color:#fde68a;font-size:12.5px;">${isVi ? "⚡ Mở khóa 200 câu AI Pro/ngày + Xuất CAD PDF / .DXF" : "⚡ Unlock 200 Pro AI Q/day + CAD PDF / .DXF"}</strong>
                <div class="wt-vip-card-actions">
                  <button type="button" class="wt-vip-card-btn" data-vip-act="vip">${isVi ? "⚡ Xem gói VIP Pro" : "⚡ Explore VIP Pro"}</button>
                  <button type="button" class="wt-vip-card-btn sec" data-vip-act="key">${isVi ? "🔑 Nhập VIP Key" : "🔑 Enter VIP Key"}</button>
                </div>
              </div>
            `;
            wireLabLinks(thinking);
            thinking.querySelectorAll("[data-vip-act]").forEach((btn) => {
              btn.addEventListener("click", () => openVipTarget(btn.getAttribute("data-vip-act")));
            });
            resumeBgAudio();
            return;
          }
          if (!res.ok) {
            throw new Error(data.error || `HTTP ${res.status}`);
          }
          const ans = data.answer || "No response.";
          const isRefusal = isPolicyRefusalAnswer(ans, data);
          thinking.innerHTML = renderRichText(ans);
          wireLabLinks(thinking);
          if (data.builder_spec && onBuilder && !isRefusal) {
            const sp = data.builder_spec;
            applyBuilderSpecToPage(sp);
            const isVi = uiLang === "vi";
            const card = document.createElement("div");
            card.className = "wt-spec-card";
            card.innerHTML = `
              <div class="wt-spec-card-head">
                <span>${isVi ? "✅ Đã tự động đồng bộ vào sơ đồ trạm" : "✅ Auto-Synced to Plant Model"}</span>
              </div>
              <div>
                <b>${escapeHtml(sp.name || "Custom Plant")}</b><br/>
                Q = ${Number(sp.flow_m3d || 0).toLocaleString()} m³/${isVi ? "ngày" : "d"} · COD ${sp.cod_mgl} / BOD ${sp.bod_mgl} · pH ${sp.ph_in} · ${escapeHtml(sp.bio_mode)} (${(sp.stages || []).length} ${isVi ? "công đoạn" : "stages"})
              </div>
              <button type="button" class="wt-spec-apply-btn">${isVi ? "🔄 Áp dụng lại vào mô hình" : "🔄 Re-apply to Model"}</button>
            `;
            card.querySelector(".wt-spec-apply-btn").addEventListener("click", () => applyBuilderSpecToPage(sp));
            thinking.appendChild(card);
          }
          if (!isRefusal) {
            attachParametricMicroLab(thinking, q, detectQueryLang(q, uiLang));
            attachFollowupChips(thinking, q, ans, uiLang, onBuilder);
            attachRebuttalControl(thinking, q, ans, activePage, activeLabTitle, uiLang);
            history.push({ role: "user", text: q }, { role: "assistant", text: ans });
            saveActiveVipSession(true, data.builder_spec || null);
            speakAnswer(ans, uiLang);
          } else if (handsFreeMode) {
            speakAnswer(ans, uiLang, { localOnly: true });
          }
        } else {
          syncVipHeader(true);
          const kb = await loadKB();
          await ensureSemanticRouter();
          const respLang = detectQueryLang(q, uiLang);
          const isGreeting = isOfflineSmallTalkQuery(q);
          await ensureKbLangPack(respLang);
          const hits = localSearchKB(kb, q, activePage, uiLang);
          const localAns = formatOfflineKbAnswer(hits, uiLang, activePage, 3, q);
          const instantHtml = renderRichText(formatOfflineKbAnswer(hits, uiLang, activePage, 1, q));
          const proRes = isGreeting ? null : await tryOfflineProLlm(q, hits, respLang, thinking, msgBox, instantHtml);
          if (typeof proRes === "string" && proRes.length > 0) {
            wireLabLinks(thinking);
            attachParametricMicroLab(thinking, q, respLang);
            history.push({ role: "user", text: q }, { role: "assistant", text: proRes });
            if (ttsEnabled) speakAnswer(proRes, respLang, { localOnly: true });
            resumeBgAudio();
          } else {
            const warnLine = (proRes && proRes.error) ? `\n\n*(⚠️ Qwen3 Offline fallback: ${proRes.error})*` : "";
            thinking.innerHTML = renderRichText(localAns + warnLine);
            wireLabLinks(thinking);
            attachParametricMicroLab(thinking, q, respLang);
            if (hits.length) {
              attachFollowupChips(thinking, q, localAns, respLang, onBuilder);
              history.push({ role: "user", text: q }, { role: "assistant", text: localAns });
            }
            if (ttsEnabled) speakAnswer(localAns, respLang, { localOnly: true });
            resumeBgAudio();
          }
        }
      } catch (err) {
        const isVi = detectQueryLang(q, uiLang) === "vi";
        const isNetErr = !isNetworkUsable() || navigator.onLine === false || !err || !err.message || /failed to fetch|network|load failed|abort|timeout/i.test(String(err.message));
        if (isNetErr) {
          setNetworkReachable(false, "fetch-failed");
          try {
            syncVipHeader(true);
            const kb = await loadKB();
            await ensureSemanticRouter();
            const respLang = detectQueryLang(q, uiLang);
            const isGreeting = isOfflineSmallTalkQuery(q);
            await ensureKbLangPack(respLang);
            const hits = localSearchKB(kb, q, activePage, uiLang);
            const localAns = formatOfflineKbAnswer(hits, uiLang, activePage, 3, q);
            const instantHtml = renderRichText(formatOfflineKbAnswer(hits, uiLang, activePage, 1, q));
            const proRes = isGreeting ? null : await tryOfflineProLlm(q, hits, respLang, thinking, msgBox, instantHtml);
            if (typeof proRes === "string" && proRes.length > 0) {
              wireLabLinks(thinking);
              attachParametricMicroLab(thinking, q, respLang);
              history.push({ role: "user", text: q }, { role: "assistant", text: proRes });
              if (ttsEnabled) speakAnswer(proRes, respLang, { localOnly: true });
              resumeBgAudio();
              return;
            }
            const warnLine = (proRes && proRes.error) ? `\n\n*(⚠️ Qwen3 Offline fallback: ${proRes.error})*` : "";
            thinking.innerHTML = renderRichText(localAns + warnLine);
            wireLabLinks(thinking);
            attachParametricMicroLab(thinking, q, respLang);
            if (hits.length) {
              history.push({ role: "user", text: q }, { role: "assistant", text: localAns });
            }
            if (ttsEnabled) speakAnswer(localAns, respLang, { localOnly: true });
            resumeBgAudio();
            return;
          } catch (_) {}
        }
        const safeErr =
          err && err.message && /[\u00C0-\u024F\u1E00-\u1EFF]|⏳|🛡️|limit|busy|tạm bận/i.test(err.message)
            ? err.message
            : isVi
              ? "⏳ Kết nối tạm gián đoạn — bạn vui lòng gửi lại sau vài giây nhé."
              : "⏳ Connection hiccup — please resend your question in a few seconds.";
        thinking.innerHTML = renderRichText(safeErr);
        if (handsFreeMode) stopHandsFreeMode("", "");
        else resumeBgAudio();
      } finally {
        isSending = false;
        sendBtn.disabled = false;
        syncVoiceButtons();
        if (thinking && thinking.querySelector(".wt-tr-card")) {
          thinking.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          msgBox.scrollTop = msgBox.scrollHeight;
        }
      }
    });

    const ASSIST_MODE_I18N = {
      en: [
        { lbl: "🔧 Troubleshoot", prefill: "[Field Issue] Plant flow: ___ m³/d | Symptom (bulking / high NH4 / foam): " },
        { lbl: "📐 Quick Sizing", prefill: "[Quick Sizing] Flow: ___ m³/d | Influent COD/BOD/NH4: ___ | Target: Class A" },
        { lbl: "📋 Permit Limits", ask: "Summarize key US EPA / EU / Title 22 effluent & water reuse limits (COD, BOD5, TSS, NH4-N, Turbidity)." },
        { lbl: "⚖️ MBBR vs MBR", ask: "Compare MBBR vs. MBR vs. SBR for a 300–500 m³/d plant (footprint, kWh/m³, CAPEX/OPEX, and main design traps)." },
      ],
      vi: [
        { lbl: "🔧 Chẩn đoán sự cố", prefill: "[Sự cố vận hành] Q = ___ m³/d | Hiện tượng (bùn nổi / SVI / NH4 vượt / bọt): " },
        { lbl: "📐 Tính nhanh bể", prefill: "[Tính nhanh] Lưu lượng Q = ___ m³/d | COD/BOD/NH4 = ___ | Chuẩn QCVN 14:2025 Cột A" },
        { lbl: "📋 Tra QCVN 2025", ask: "Tóm tắt nhanh ngưỡng xả thải mới nhất QCVN 14:2025/BTNMT và QCVN 40:2025/BTNMT (Cột A/B, phân tầng F≤2000 và F>2000, bỏ hệ số Kq/Kf)." },
        { lbl: "⚖️ MBBR vs MBR", ask: "So sánh thực chiến MBBR, MBR và SBR cho trạm 300–500 m³/ngày (diện tích, kWh/m³, OPEX/m³ và bẫy thẩm tra)." },
      ],
      es: [
        { lbl: "🔧 Diagnóstico", prefill: "[Falla] Caudal: ___ m³/d | Síntoma (bulking / NH4 alto / espuma): " },
        { lbl: "📐 Dimensionar", prefill: "[Cálculo rápido] Q = ___ m³/d | COD/BOD/NH4 = ___ | Norma Clase A" },
        { lbl: "📋 Límites", ask: "Resume los límites clave de descarga Clase A y reúso industrial (COD, BOD5, TSS, NH4-N, turbidez)." },
        { lbl: "⚖️ MBBR vs MBR", ask: "Compara MBBR, MBR y SBR para una PTAR de 300–500 m³/d en área, energía y OPEX." },
      ],
      ja: [
        { lbl: "🔧 トラブル診断", prefill: "[運転異常] 水量 ___ m³/日 | 症状 (バルキング/NH4超過/発泡): " },
        { lbl: "📐 概略計算", prefill: "[概略設計] Q = ___ m³/日 | COD/BOD/NH4 = ___ | 高度処理基準" },
        { lbl: "📋 基準確認", ask: "高度処理および再生水利用におけるCOD・BOD・SS・NH4-Nの主要基準を要約してください。" },
        { lbl: "⚖️ MBBR vs MBR", ask: "300〜500 m³/日規模でMBBR・MBR・SBRの設置面積・電力・運転費を比較してください。" },
      ],
      zh: [
        { lbl: "🔧 故障诊断", prefill: "[运行故障] 水量 ___ m³/d | 现象（污泥膨胀/氨氮超标/泡沫）：" },
        { lbl: "📐 快速估算", prefill: "[池容估算] Q = ___ m³/d | 进水 COD/BOD/NH4 = ___ | A 级排放" },
        { lbl: "📋 排放限值", ask: "总结工业与市政 A 级排放及回用水的关键指标限值（COD、BOD5、TSS、氨氮、浊度）。" },
        { lbl: "⚖️ MBBR 对比 MBR", ask: "对比 300–500 m³/d 规模下 MBBR、MBR 与 SBR 的占地、电耗、单位 OPEX 及设计陷阱。" },
      ],
      ar: [
        { lbl: "🔧 تشخيص عطل", prefill: "[عطل تشغيلي] التدفق ___ m³/d | العَرض (انتفاخ حمأة / ارتفاع NH4 / رغوة): " },
        { lbl: "📐 تحجيم سريع", prefill: "[تصميم أولي] Q = ___ m³/d | COD/BOD/NH4 = ___ | معيار إعادة الاستخدام" },
        { lbl: "📋 حدود التصريف", ask: "لخّص حدود التصريف القياسية ومعايير إعادة استخدام المياه (COD و BOD5 و TSS و NH4-N والعكارة حسب ISO/WHO/Title 22)." },
        { lbl: "⚖️ MBBR مقابل MBR", ask: "قارن عملياً بين MBBR و MBR و SBR لمحطة 300–500 m³/d من حيث المساحة واستهلاك الطاقة و OPEX." },
      ],
    };

    const FOLLOWUP_I18N = {
      en: [
        { lbl: "🧮 Worked numeric example", q: "Show a quick worked numerical calculation with concrete numbers for the answer above." },
        { lbl: "⚠️ Top 3 field traps", q: "What are the top 3 real-world commissioning or peer-review traps engineers miss on this topic?" },
        { lbl: "🏗️ Open 2D/3D Builder", openBuilder: true },
      ],
      vi: [
        { lbl: "🧮 Tính ví dụ bằng số", q: "Cho tôi 1 ví dụ tính nhanh bằng số liệu thực tế minh họa cho phần trả lời trên." },
        { lbl: "⚠️ 3 bẫy thiết kế hay sai", q: "Nêu 3 lỗi thực tế dễ bị tuýt còi khi thẩm tra hoặc vận hành liên quan tới vấn đề trên." },
        { lbl: "🏗️ Mở Bộ thiết kế 2D/3D", openBuilder: true },
      ],
      es: [
        { lbl: "🧮 Ejemplo numérico", q: "Muestra un cálculo numérico paso a paso para el punto anterior." },
        { lbl: "⚠️ 3 errores típicos", q: "¿Cuáles son los 3 errores más frecuentes de diseño u operación en este tema?" },
        { lbl: "🏗️ Abrir Constructor 2D/3D", openBuilder: true },
      ],
      ja: [
        { lbl: "🧮 数値計算例", q: "上記の回答について具体的な数値を使った簡易計算例を示してください。" },
        { lbl: "⚠️ 設計の落とし穴3選", q: "このテーマで実務照査や試運転時によく見落とされる3つの注意点は？" },
        { lbl: "🏗️ 2D/3D設計ツールを開く", openBuilder: true },
      ],
      zh: [
        { lbl: "🧮 举个算例", q: "请用具体工程数据给出上述内容的快速数值计算示例。" },
        { lbl: "⚠️ 3 大常见设计坑", q: "针对上述问题，工程审查或调试中最容易踩的 3 个坑是什么？" },
        { lbl: "🏗️ 打开 2D/3D 工艺生成器", openBuilder: true },
      ],
      ar: [
        { lbl: "🧮 مثال حسابي بالأرقام", q: "اعرض مثالاً حسابياً عملياً سريعاً بالأرقام لتوضيح الإجابة السابقة." },
        { lbl: "⚠️ أبرز 3 أخطاء ميدانية", q: "ما أبرز 3 أخطاء شائعة في التصميم أو التشغيل الميداني تتعلق بهذا الموضوع؟" },
        { lbl: "🏗️ فتح مصمم 2D/3D", openBuilder: true },
      ],
    };

    function renderAssistModes() {
      if (!assistModesBar) return;
      const lang = detectStaticLang();
      const items = ASSIST_MODE_I18N[lang] || ASSIST_MODE_I18N.en;
      assistModesBar.innerHTML = "";
      items.forEach((m) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "wt-am-btn";
        b.textContent = m.lbl;
        b.addEventListener("click", () => {
          if (m.ask) {
            input.value = m.ask;
            form.dispatchEvent(new Event("submit", { cancelable: true }));
          } else if (m.prefill) {
            input.value = m.prefill;
            input.focus();
            try { input.setSelectionRange(input.value.length, input.value.length); } catch (_) {}
          }
        });
        assistModesBar.appendChild(b);
      });
    }

    const ML_UI = {
      vi: {
        badge: "Micro-Lab 100% Offline",
        sviTitle: "🧪 Micro-Lab: Cốc lắng SV30 & Chỉ số SVI / MLSS",
        sv30Lbl: "Thể tích bùn lắng SV30",
        mlssLbl: "Nồng độ bùn MLSS",
        sviLbl: "Chỉ số SVI",
        zoneLbl: "Chẩn đoán lắng",
        sviPin: "⚠️ Bùn già / Pin-floc (<70 mL/g) — nên xả bùn dư (WAS) giảm SRT",
        sviOk: "✅ Bùn hoạt tính khỏe (80–150 mL/g) — lắng trong, bông chặt",
        sviMid: "⚠️ Hơi xốp (151–200 mL/g) — theo dõi DO & F/M, chuẩn bị kiểm tra sợi",
        sviBulk: "🚨 Bùn trương nở Bulking (>200 mL/g) — kiểm tra thiếu DO, dinh dưỡng N/P & F/M!",
        fmTitle: "🦠 Micro-Lab: Tỷ số F/M & Thời gian lưu HRT",
        qLbl: "Lưu lượng Q",
        bodLbl: "BOD₅ đầu vào",
        volLbl: "Thể tích bể V",
        mlvssLbl: "Sinh khối MLVSS",
        hrtLbl: "Thời gian lưu HRT",
        fmLbl: "Tỷ số F/M",
        fmExt: "✅ Khí kéo dài (0,05–0,15) — ít bùn dư, nitrat hóa tốt nhưng bể lớn",
        fmOk: "✅ Vùng CAS tối ưu (0,20–0,40) — bông bùn chắc, xử lý ổn định",
        fmHigh: "⚠️ Tải cao (>0,50) — bông bùn trẻ, dễ tạo bọt trắng & tăng TSS đầu ra",
        alkTitle: "⚗️ Micro-Lab: Quy tắc 7,14 Độ kiềm & Châm NaHCO₃",
        nh4Lbl: "NH₄⁺-N bị nitrat hóa",
        alkInLbl: "Độ kiềm đầu vào (CaCO₃)",
        anoxLbl: "Có ngăn Anoxic (+3,57)",
        alkRemLbl: "Độ kiềm dư đầu ra",
        sodaLbl: "Cần châm NaHCO₃",
        alkOk: "✅ Đủ đệm pH (≥80 mg/L CaCO₃) — vi khuẩn nitrat hóa ổn định",
        alkCrash: "🚨 Nguy cơ tụt pH < 6,8! Cần châm thêm NaHCO₃ hoặc tăng tuần hoàn Anoxic",
        doseTitle: "💧 Micro-Lab: Tải lượng 8,34 / Hệ mét & Bẫy Javen",
        doseLbl: "Liều Cl₂ nguyên chất",
        pureLbl: "Hóa chất nguyên chất",
        commLbl: "Lượng thương phẩm thực bơm",
        doseTip: "💡 Luôn CHIA cho độ tinh khiết dung dịch (Javen 12,5% → chia 0,125 = gấp 8 lần!)",
        sorTitle: "🌊 Micro-Lab: Tải trọng Bể lắng thứ cấp (SOR & WOR)",
        areaLbl: "Diện tích bề mặt bể A",
        weirLbl: "Chiều dài máng tràn L",
        sorLbl: "Tải bề mặt SOR",
        worLbl: "Tải máng tràn WOR",
        sorOk: "✅ Đạt chuẩn (SOR ≤ 28 m³/m²·ng & WOR ≤ 185 m³/m·ng)",
        sorWarn: "🚨 Quá tải bể lắng! Tăng diện tích A hoặc kéo dài máng tràn (máng đôi) để tránh trôi bùn"
      },
      en: {
        badge: "100% Offline Micro-Lab",
        sviTitle: "🧪 Micro-Lab: SV30 Settleometer & SVI / MLSS",
        sv30Lbl: "30-min Settled Volume SV30",
        mlssLbl: "Mixed Liquor MLSS",
        sviLbl: "SVI Result",
        zoneLbl: "Floc Health",
        sviPin: "⚠️ Old Sludge / Pin-Floc (<70 mL/g) — increase WAS to lower SRT",
        sviOk: "✅ Healthy Floc (80–150 mL/g) — clear supernatant & compact settling",
        sviMid: "⚠️ Light Floc (151–200 mL/g) — monitor DO & F/M closely",
        sviBulk: "🚨 Filamentous Bulking (>200 mL/g) — check low DO, N/P ratio & F/M!",
        fmTitle: "🦠 Micro-Lab: F/M Loading & Hydraulic Retention (HRT)",
        qLbl: "Flow Q",
        bodLbl: "Influent BOD₅",
        volLbl: "Basin Volume V",
        mlvssLbl: "Active MLVSS",
        hrtLbl: "Retention HRT",
        fmLbl: "F/M Ratio",
        fmExt: "✅ Extended Aeration (0.05–0.15) — low sludge yield, full nitrification",
        fmOk: "✅ Optimal CAS Zone (0.20–0.40) — dense floc & stable BOD removal",
        fmHigh: "⚠️ High Load (>0.50) — dispersed young floc, white foam & TSS risk",
        alkTitle: "⚗️ Micro-Lab: 7.14 Alkalinity Balance & NaHCO₃ Dose",
        nh4Lbl: "NH₄⁺-N Nitrified",
        alkInLbl: "Influent Alkalinity (CaCO₃)",
        anoxLbl: "Anoxic Recovery (+3.57)",
        alkRemLbl: "Residual Alkalinity",
        sodaLbl: "NaHCO₃ Dose Needed",
        alkOk: "✅ Safe pH Buffer (≥80 mg/L CaCO₃) — nitrification protected",
        alkCrash: "🚨 pH Crash Risk (<80 mg/L)! Dose NaHCO₃ or boost Anoxic recycle",
        doseTitle: "💧 Micro-Lab: 8.34 / Metric Mass Loading & Bleach Trap",
        doseLbl: "Pure Cl₂ Dose",
        pureLbl: "Pure Chemical Demand",
        commLbl: "Commercial Product to Pump",
        doseTip: "💡 Always DIVIDE by active purity (12.5% bleach ÷ 0.125 = 8× pure demand!)",
        sorTitle: "🌊 Micro-Lab: Secondary Clarifier SOR & WOR Check",
        areaLbl: "Clarifier Surface Area A",
        weirLbl: "Effluent Weir Length L",
        sorLbl: "Surface Loading SOR",
        worLbl: "Weir Loading WOR",
        sorOk: "✅ Within Limits (SOR ≤ 28 m³/m²·d & WOR ≤ 185 m³/m·d)",
        sorWarn: "🚨 Clarifier Overloaded! Expand area A or add double-sided weir length"
      }
    };

    function pickMicroLabKind(question) {
      const f = foldOfflineText(question);
      if (/\b(mlss|mlvss|sv30|svi|bulking|truong no|bun noi|rising sludge)\b/.test(f)) return "svi_mlss";
      if (/\b(7\.14|do kiem|alkalinity|nahco3|tut ph|nitrat)\b/.test(f)) return "alk_714";
      if (/\b(8\.34|javen|clorin|chlorine|bleach|naocl|davidson)\b/.test(f)) return "dose_834";
      if (/\b(sor|wor|mang tran|be lang|clarifier|tai trong be mat)\b/.test(f)) return "clarifier_sor";
      if (/\b(f\/m|fm|hrt|thoi gian luu|bod5|bod\/cod|srt|tuoi bun)\b/.test(f)) return "fm_hrt";
      return null;
    }

    function attachParametricMicroLab(msgEl, question, langCode) {
      if (!msgEl) return;
      const kind = pickMicroLabKind(question);
      if (!kind) return;
      const u = langCode === "vi" ? ML_UI.vi : ML_UI.en;
      const box = document.createElement("div");
      box.className = "wt-ml-box";
      box.setAttribute("data-microlab", kind);

      if (kind === "svi_mlss") {
        box.innerHTML =
          `<div class="wt-ml-head"><span>${u.sviTitle}</span><span class="wt-ml-badge">${u.badge}</span></div>` +
          `<div class="wt-ml-body">` +
            `<div class="wt-ml-jar"><span class="wt-ml-jar-lbl">1000mL</span><div class="wt-ml-jar-sludge" id="mlSviFill"></div></div>` +
            `<div class="wt-ml-controls">` +
              `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.sv30Lbl}</span><b id="mlSv30V">350 mL/L</b></div><input type="range" id="mlSv30" min="50" max="950" step="10" value="350"></div>` +
              `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.mlssLbl}</span><b id="mlMlssV">3,000 mg/L</b></div><input type="range" id="mlMlss" min="1000" max="12000" step="250" value="3000"></div>` +
              `<div class="wt-ml-kpis"><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.sviLbl}</div><div class="wt-ml-kpi-val" id="mlSviVal">117 mL/g</div></div><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">MLVSS (~75%)</div><div class="wt-ml-kpi-val" id="mlMlvssVal">2,250 mg/L</div></div></div>` +
            `</div>` +
          `</div>` +
          `<div class="wt-ml-status ok" id="mlSviSt"></div>`;
        const slSv = box.querySelector("#mlSv30");
        const slMl = box.querySelector("#mlMlss");
        const paint = () => {
          const sv30 = Number(slSv.value);
          const mlss = Number(slMl.value);
          const svi = (sv30 * 1000) / mlss;
          box.querySelector("#mlSv30V").textContent = `${sv30} mL/L`;
          box.querySelector("#mlMlssV").textContent = `${mlss.toLocaleString()} mg/L`;
          box.querySelector("#mlSviVal").textContent = `${Math.round(svi)} mL/g`;
          box.querySelector("#mlMlvssVal").textContent = `${Math.round(mlss * 0.75).toLocaleString()} mg/L`;
          const fill = box.querySelector("#mlSviFill");
          fill.style.height = `${Math.max(8, Math.min(94, sv30 / 10))}%`;
          const st = box.querySelector("#mlSviSt");
          if (svi < 70) {
            fill.style.background = "#f59e0b"; st.className = "wt-ml-status warn"; st.textContent = u.sviPin;
          } else if (svi <= 150) {
            fill.style.background = "#10b981"; st.className = "wt-ml-status ok"; st.textContent = u.sviOk;
          } else if (svi <= 200) {
            fill.style.background = "#f59e0b"; st.className = "wt-ml-status warn"; st.textContent = u.sviMid;
          } else {
            fill.style.background = "#ef4444"; st.className = "wt-ml-status err"; st.textContent = u.sviBulk;
          }
        };
        slSv.addEventListener("input", paint);
        slMl.addEventListener("input", paint);
        paint();
      } else if (kind === "fm_hrt") {
        box.innerHTML =
          `<div class="wt-ml-head"><span>${u.fmTitle}</span><span class="wt-ml-badge">${u.badge}</span></div>` +
          `<div class="wt-ml-controls">` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.qLbl}</span><b id="mlQV">500 m³/d</b></div><input type="range" id="mlQ" min="50" max="5000" step="50" value="500"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.bodLbl}</span><b id="mlBodV">260 mg/L</b></div><input type="range" id="mlBod" min="80" max="1500" step="20" value="260"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.volLbl}</span><b id="mlVolV">160 m³</b></div><input type="range" id="mlVol" min="20" max="2000" step="10" value="160"></div>` +
            `<div class="wt-ml-kpis"><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.hrtLbl}</div><div class="wt-ml-kpi-val" id="mlHrtVal">7.7 h</div></div><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.fmLbl} (MLVSS 2.4g/L)</div><div class="wt-ml-kpi-val" id="mlFmVal">0.34 d⁻¹</div></div></div>` +
            `<div class="wt-ml-bar-wrap"><div class="wt-ml-bar-fill" id="mlFmBar"></div></div>` +
          `</div>` +
          `<div class="wt-ml-status ok" id="mlFmSt"></div>`;
        const sQ = box.querySelector("#mlQ"), sB = box.querySelector("#mlBod"), sV = box.querySelector("#mlVol");
        const paint = () => {
          const q = Number(sQ.value), bod = Number(sB.value), v = Number(sV.value);
          const hrt = (v / (q / 24));
          const fm = (q * bod) / (v * 2400);
          box.querySelector("#mlQV").textContent = `${q.toLocaleString()} m³/d`;
          box.querySelector("#mlBodV").textContent = `${bod} mg/L`;
          box.querySelector("#mlVolV").textContent = `${v} m³`;
          box.querySelector("#mlHrtVal").textContent = `${hrt.toFixed(1)} h`;
          box.querySelector("#mlFmVal").textContent = `${fm.toFixed(2)} d⁻¹`;
          const bar = box.querySelector("#mlFmBar");
          bar.style.width = `${Math.min(100, (fm / 0.8) * 100)}%`;
          const st = box.querySelector("#mlFmSt");
          if (fm <= 0.17) {
            bar.style.background = "#38bdf8"; st.className = "wt-ml-status ok"; st.textContent = u.fmExt;
          } else if (fm <= 0.48) {
            bar.style.background = "#10b981"; st.className = "wt-ml-status ok"; st.textContent = u.fmOk;
          } else {
            bar.style.background = "#ef4444"; st.className = "wt-ml-status err"; st.textContent = u.fmHigh;
          }
        };
        [sQ, sB, sV].forEach((el) => el.addEventListener("input", paint));
        paint();
      } else if (kind === "alk_714") {
        box.innerHTML =
          `<div class="wt-ml-head"><span>${u.alkTitle}</span><span class="wt-ml-badge">${u.badge}</span></div>` +
          `<div class="wt-ml-controls">` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.nh4Lbl}</span><b id="mlNh4V">40 mg/L</b></div><input type="range" id="mlNh4" min="5" max="120" step="1" value="40"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.alkInLbl}</span><b id="mlAlkV">180 mg/L</b></div><input type="range" id="mlAlk" min="40" max="450" step="5" value="180"></div>` +
            `<div class="wt-ml-chips"><button type="button" class="wt-ml-chip on" id="mlAnoxTog">✓ ${u.anoxLbl}</button></div>` +
            `<div class="wt-ml-kpis"><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.alkRemLbl}</div><div class="wt-ml-kpi-val" id="mlAlkRem">0 mg/L</div></div><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.sodaLbl}</div><div class="wt-ml-kpi-val" id="mlSodaVal">0 mg/L</div></div></div>` +
          `</div>` +
          `<div class="wt-ml-status ok" id="mlAlkSt"></div>`;
        let anox = true;
        const sN = box.querySelector("#mlNh4"), sA = box.querySelector("#mlAlk"), tog = box.querySelector("#mlAnoxTog");
        const paint = () => {
          const nh4 = Number(sN.value), alkIn = Number(sA.value);
          const consumed = nh4 * 7.14;
          const rec = anox ? nh4 * 0.7 * 3.57 : 0;
          const rem = alkIn - consumed + rec;
          const deficit = Math.max(0, 80 - rem);
          const soda = deficit * 1.68;
          box.querySelector("#mlNh4V").textContent = `${nh4} mg/L`;
          box.querySelector("#mlAlkV").textContent = `${alkIn} mg/L`;
          box.querySelector("#mlAlkRem").textContent = `${Math.round(rem)} mg/L`;
          box.querySelector("#mlSodaVal").textContent = `${Math.round(soda)} mg/L`;
          const st = box.querySelector("#mlAlkSt");
          if (rem >= 80) {
            st.className = "wt-ml-status ok"; st.textContent = u.alkOk;
          } else {
            st.className = "wt-ml-status err"; st.textContent = u.alkCrash;
          }
        };
        tog.addEventListener("click", () => {
          anox = !anox;
          tog.classList.toggle("on", anox);
          tog.textContent = `${anox ? "✓ " : "✕ "}${u.anoxLbl}`;
          paint();
        });
        sN.addEventListener("input", paint);
        sA.addEventListener("input", paint);
        paint();
      } else if (kind === "dose_834") {
        box.innerHTML =
          `<div class="wt-ml-head"><span>${u.doseTitle}</span><span class="wt-ml-badge">${u.badge}</span></div>` +
          `<div class="wt-ml-controls">` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.qLbl}</span><b id="mlDQV">500 m³/d</b></div><input type="range" id="mlDQ" min="50" max="5000" step="50" value="500"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.doseLbl}</span><b id="mlDCV">8 mg/L</b></div><input type="range" id="mlDC" min="1" max="25" step="0.5" value="8"></div>` +
            `<div class="wt-ml-chips"><button type="button" class="wt-ml-chip" data-p="0.10">Javen 10%</button><button type="button" class="wt-ml-chip on" data-p="0.125">Javen 12.5%</button><button type="button" class="wt-ml-chip" data-p="0.65">HTH 65%</button><button type="button" class="wt-ml-chip" data-p="1.0">Cl₂ 100%</button></div>` +
            `<div class="wt-ml-kpis"><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.pureLbl}</div><div class="wt-ml-kpi-val" id="mlPureV">4.0 kg/d</div></div><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.commLbl}</div><div class="wt-ml-kpi-val" id="mlCommV">32.0 kg/d</div></div></div>` +
          `</div>` +
          `<div class="wt-ml-status warn">${u.doseTip}</div>`;
        let purity = 0.125;
        const sQ = box.querySelector("#mlDQ"), sC = box.querySelector("#mlDC");
        const paint = () => {
          const q = Number(sQ.value), c = Number(sC.value);
          const pureKg = (q * c) / 1000;
          const commKg = pureKg / purity;
          const commLbs = commKg * 2.20462;
          box.querySelector("#mlDQV").textContent = `${q.toLocaleString()} m³/d`;
          box.querySelector("#mlDCV").textContent = `${c} mg/L`;
          box.querySelector("#mlPureV").textContent = `${pureKg.toFixed(1)} kg/d`;
          box.querySelector("#mlCommV").textContent = `${commKg.toFixed(1)} kg/d (${commLbs.toFixed(0)} lbs)`;
        };
        box.querySelectorAll("[data-p]").forEach((btn) => {
          btn.addEventListener("click", () => {
            purity = Number(btn.getAttribute("data-p")) || 0.125;
            box.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("on", b === btn));
            paint();
          });
        });
        sQ.addEventListener("input", paint);
        sC.addEventListener("input", paint);
        paint();
      } else if (kind === "clarifier_sor") {
        box.innerHTML =
          `<div class="wt-ml-head"><span>${u.sorTitle}</span><span class="wt-ml-badge">${u.badge}</span></div>` +
          `<div class="wt-ml-controls">` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.qLbl}</span><b id="mlSQV">500 m³/d</b></div><input type="range" id="mlSQ" min="50" max="5000" step="50" value="500"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.areaLbl}</span><b id="mlSAV">25 m²</b></div><input type="range" id="mlSA" min="8" max="250" step="2" value="25"></div>` +
            `<div class="wt-ml-row"><div class="wt-ml-row-top"><span>${u.weirLbl}</span><b id="mlSLV">10 m</b></div><input type="range" id="mlSL" min="3" max="100" step="1" value="10"></div>` +
            `<div class="wt-ml-kpis"><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.sorLbl}</div><div class="wt-ml-kpi-val" id="mlSorV">20.0 m³/m²·d</div></div><div class="wt-ml-kpi"><div class="wt-ml-kpi-lbl">${u.worLbl}</div><div class="wt-ml-kpi-val" id="mlWorV">50 m³/m·d</div></div></div>` +
          `</div>` +
          `<div class="wt-ml-status ok" id="mlSorSt"></div>`;
        const sQ = box.querySelector("#mlSQ"), sA = box.querySelector("#mlSA"), sL = box.querySelector("#mlSL");
        const paint = () => {
          const q = Number(sQ.value), a = Number(sA.value), l = Number(sL.value);
          const sor = q / a, wor = q / l;
          box.querySelector("#mlSQV").textContent = `${q.toLocaleString()} m³/d`;
          box.querySelector("#mlSAV").textContent = `${a} m²`;
          box.querySelector("#mlSLV").textContent = `${l} m`;
          box.querySelector("#mlSorV").textContent = `${sor.toFixed(1)} m³/m²·d`;
          box.querySelector("#mlWorV").textContent = `${Math.round(wor)} m³/m·d`;
          const st = box.querySelector("#mlSorSt");
          if (sor <= 28 && wor <= 185) {
            st.className = "wt-ml-status ok"; st.textContent = u.sorOk;
          } else {
            st.className = "wt-ml-status err"; st.textContent = u.sorWarn;
          }
        };
        [sQ, sA, sL].forEach((el) => el.addEventListener("input", paint));
        paint();
      }
      msgEl.appendChild(box);
    }

    function attachFollowupChips(msgEl, question, answer, lang, onBuilder) {
      if (!msgEl || msgEl.querySelector(".wt-followups")) return;
      const items = (FOLLOWUP_I18N[lang] || FOLLOWUP_I18N.en).filter((it) => !(it.openBuilder && onBuilder));
      if (!items.length) return;
      const wrap = document.createElement("div");
      wrap.className = "wt-followups";
      items.forEach((it) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "wt-fu-btn";
        b.textContent = it.lbl;
        b.addEventListener("click", () => {
          if (it.openBuilder) {
            if (typeof window.WaterTechOpenLab === "function") {
              window.WaterTechOpenLab("simulations/custom_process_builder.html");
            } else {
              window.location.href = `${LAB_PREFIX}simulations/custom_process_builder.html`;
            }
            return;
          }
          input.value = it.q;
          form.dispatchEvent(new Event("submit", { cancelable: true }));
        });
        wrap.appendChild(b);
      });
      msgEl.appendChild(wrap);
    }

    renderAssistModes();
    window.addEventListener("watertech:langchange", renderAssistModes);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleDrawer(true);
        setTimeout(() => input.focus(), 120);
      } else if (e.key === "Escape" && isOpen) {
        toggleDrawer(false);
      }
    });

    const FB_I18N = {
      en: {
        btn: "🚩 Flag / Suggest Correction",
        title: "Spot a formula, standard, or engineering error? Help verify & train the AI:",
        phCorr: "Explain what is inaccurate and provide the correct engineering value or logic...",
        phSrc: "Reference standard / textbook (optional: EPA, Title 22, Metcalf & Eddy, ASHRAE...)",
        submit: "Send Correction",
        cancel: "Cancel",
        sending: "Submitting...",
        sent: "✅ Thank you! Logged for Chief Engineer verification & KB regression testing.",
        queued: "✅ Saved locally for review (server queue syncing soon).",
        errMin: "Please write at least 8 characters describing the technical correction.",
      },
      vi: {
        btn: "🚩 Phản biện / Báo sai",
        title: "Phát hiện công thức, quy chuẩn hoặc kiến thức chưa chuẩn? Gửi phản biện để huấn luyện AI:",
        phCorr: "Nêu rõ điểm chưa đúng và giá trị/công thức/quy chuẩn chính xác...",
        phSrc: "Nguồn dẫn chiếu (tùy chọn: QCVN 14:2025, TCVN 7957, Metcalf & Eddy, giáo trình...)",
        submit: "Gửi phản biện",
        cancel: "Đóng",
        sending: "Đang gửi...",
        sent: "✅ Cảm ơn bạn! Đã ghi nhận để Kỹ sư trưởng đối chiếu giáo trình & cập nhật tri thức AI.",
        queued: "✅ Đã lưu tạm phản biện để đối chiếu kỹ thuật.",
        errMin: "Vui lòng nhập ít nhất 8 ký tự mô tả nội dung cần hiệu chỉnh.",
      },
      es: {
        btn: "🚩 Corregir / Debatir",
        title: "¿Detectaste un error de fórmula o norma? Envía tu corrección técnica:",
        phCorr: "Explica el error y cuál es el valor o criterio de ingeniería correcto...",
        phSrc: "Norma o libro de referencia (opcional: CONAGUA, WEF, Metcalf & Eddy...)",
        submit: "Enviar corrección",
        cancel: "Cancelar",
        sending: "Enviando...",
        sent: "✅ ¡Gracias! Registrado para verificación técnica y mejora de la base de conocimiento.",
        queued: "✅ Guardado localmente para revisión técnica.",
        errMin: "Por favor escribe al menos 8 caracteres describiendo la corrección.",
      },
      ja: {
        btn: "🚩 技術的な指摘・修正提案",
        title: "数式・設計基準・技術解説の誤りを見つけましたか？検証用に送信してください：",
        phCorr: "誤っている点と正しい設計値・根拠を入力してください...",
        phSrc: "出典規格・指針（任意：下水道施設計画・設計指針、JSWA、Metcalf & Eddy 等）",
        submit: "指摘を送信",
        cancel: "閉じる",
        sending: "送信中...",
        sent: "✅ ありがとうございます！技術責任者の検証キューへ登録しました。",
        queued: "✅ ローカルに一時保存しました（検証キュー同期待ち）。",
        errMin: "修正内容を8文字以上で入力してください。",
      },
      zh: {
        btn: "🚩 纠错 / 专业反馈",
        title: "发现公式、规范或工艺参数有误？提交专业反馈协助校准 AI 知识库：",
        phCorr: "请说明不准确之处，并给出正确的工程参数、公式或逻辑...",
        phSrc: "参考规范或教材（选填：GB 50014、室外排水设计标准、Metcalf & Eddy 等）",
        submit: "提交纠错",
        cancel: "取消",
        sending: "正在提交...",
        sent: "✅ 感谢反馈！已登记至总工复核与知识库回归测试队列。",
        queued: "✅ 已在本地暂存，待同步至复核队列。",
        errMin: "请至少输入 8 个字符说明具体的技术修正内容。",
      },
      ar: {
        btn: "🚩 تصحيح / ملاحظة هندسية",
        title: "هل لاحظت خطأً في معادلة أو معيار؟ أرسل ملاحظتك الهندسية لتحسين قاعدة المعرفة:",
        phCorr: "اشرح النقطة غير الدقيقة مع القيمة أو المعادلة الهندسية الصحيحة...",
        phSrc: "المرجع أو المعيار (اختياري: Metcalf & Eddy، ISO، WHO، EPA، SASO...)",
        submit: "إرسال التصحيح",
        cancel: "إلغاء",
        sending: "جارٍ الإرسال...",
        sent: "✅ شكراً لك! تم تسجيل ملاحظتك لمراجعة المهندسين وتحديث قاعدة المعرفة.",
        queued: "✅ تم الحفظ محلياً بانتظار المزامنة مع قائمة المراجعة.",
        errMin: "يرجى إدخال 8 أحرف على الأقل لتوضيح التصحيح الفني.",
      },
    };

    function isPolicyRefusalAnswer(ans, data) {
      if (data && data.guard_blocked) return true;
      const s = String(ans || "").trim();
      if (!s) return false;
      if (s.startsWith("🛡️")) return true;
      if (s.length <= 360) {
        const low = s.toLowerCase();
        if (
          /(ngoài phạm vi|chỉ hỗ trợ các chủ đề|không hỗ trợ viết code|không có thông tin về|vui lòng đặt câu hỏi liên quan đến.*(kỹ thuật|xử lý nước|ngành nước)|out of scope|only answer questions about|only assist with|cannot help with.*(coding|programming|off-topic)|strictly dedicated to water|fuera de alcance|solo respondo|対象外|専用アシスタント|超出专业范围|仅解答)/.test(
            low
          )
        ) {
          return true;
        }
      }
      return false;
    }

    function getFbStrings(lang) {
      const k = (lang || detectStaticLang() || "en").slice(0, 2).toLowerCase();
      return FB_I18N[k] || FB_I18N.en;
    }

    async function submitRebuttal(opts = {}) {
      const correction = String(opts.correction || "").trim();
      const uiLang = opts.lang || detectStaticLang();
      const str = getFbStrings(uiLang);
      if (correction.length < 8) {
        return { ok: false, error: str.errMin };
      }
      const { doc: activeDoc, file: activePage } = getActiveLabDocAndFile();
      const payload = {
        question: String(opts.question || "").slice(0, 500),
        answer: String(opts.answer || "").slice(0, 1200),
        correction: correction.slice(0, 800),
        source_ref: String(opts.source_ref || "").trim().slice(0, 220),
        page: String(opts.page || activePage || "index.html").slice(0, 80),
        lab_title: String(opts.lab_title || getActiveLabTitle(activePage, activeDoc) || "").slice(0, 120),
        lang: String(uiLang || "en").slice(0, 8),
        pro_key: (localStorage.getItem("wt_pro_key") || "").trim().slice(0, 96),
        device_id: (localStorage.getItem("wt_device_id") || "web_dev").trim().slice(0, 64),
      };
      const endpointBase = String(DEFAULT_ENDPOINT || "").replace(/\/+$/, "");
      if (endpointBase) {
        try {
          const res = await fetch(`${endpointBase}/kb-feedback`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (res.ok) {
            const data = await res.json().catch(() => ({}));
            return { ok: true, id: data.id || "queued", message: str.sent };
          }
          if (res.status === 404 || res.status === 405 || res.status === 501) {
            // Worker endpoint not rolled out yet — queue locally cleanly with zero console spam
            try {
              const prev = JSON.parse(localStorage.getItem("wt_pending_kb_fb") || "[]");
              prev.push({ ...payload, ts: new Date().toISOString() });
              localStorage.setItem("wt_pending_kb_fb", JSON.stringify(prev.slice(-10)));
            } catch (_) {}
            return { ok: true, localQueued: true, message: str.queued };
          }
          const errData = await res.json().catch(() => ({}));
          return { ok: false, error: errData.error || `HTTP ${res.status}` };
        } catch (_) {
          try {
            const prev = JSON.parse(localStorage.getItem("wt_pending_kb_fb") || "[]");
            prev.push({ ...payload, ts: new Date().toISOString() });
            localStorage.setItem("wt_pending_kb_fb", JSON.stringify(prev.slice(-10)));
          } catch (_) {}
          return { ok: true, localQueued: true, message: str.queued };
        }
      }
      return { ok: true, localQueued: true, message: str.queued };
    }

    function attachRebuttalControl(msgEl, question, answer, page, labTitle, lang) {
      if (!msgEl || !answer || msgEl.querySelector(".wt-fb-row")) return;
      const str = getFbStrings(lang);
      const row = document.createElement("div");
      row.className = "wt-fb-row";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wt-fb-btn";
      btn.textContent = str.btn;
      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "wt-speak-btn";
      const spTxt = getVoiceText(detectStaticLang() || lang);
      speakBtn.textContent = spTxt.speakBtn || "🔊 Listen";
      speakBtn.addEventListener("click", () => {
        unlockAudioElement();
        if (activeSpeakBtn === speakBtn && (isSpeaking || activeTtsAbort)) {
          stopSpeaking(true);
          return;
        }
        const curL = detectStaticLang() || lang;
        speakAnswer(answer, curL, { force: true, btn: speakBtn });
      });
      row.appendChild(speakBtn);
      row.appendChild(btn);
      msgEl.appendChild(row);

      let box = null;
      btn.addEventListener("click", () => {
        if (box) {
          box.remove();
          box = null;
          return;
        }
        const curStr = getFbStrings(detectStaticLang() || lang);
        box = document.createElement("div");
        box.className = "wt-fb-box";
        box.innerHTML = `
          <div class="wt-fb-title">${escapeHtml(curStr.title)}</div>
          <textarea class="wt-fb-input wt-fb-corr" rows="2" maxlength="800" placeholder="${escapeHtml(curStr.phCorr)}"></textarea>
          <input type="text" class="wt-fb-input wt-fb-src" maxlength="220" placeholder="${escapeHtml(curStr.phSrc)}" />
          <div class="wt-fb-status" style="display:none;"></div>
          <div class="wt-fb-actions">
            <button type="button" class="wt-fb-cancel">${escapeHtml(curStr.cancel)}</button>
            <button type="button" class="wt-fb-submit">${escapeHtml(curStr.submit)}</button>
          </div>
        `;
        msgEl.appendChild(box);
        const corrEl = box.querySelector(".wt-fb-corr");
        const srcEl = box.querySelector(".wt-fb-src");
        const statEl = box.querySelector(".wt-fb-status");
        const cancelBtn = box.querySelector(".wt-fb-cancel");
        const subBtn = box.querySelector(".wt-fb-submit");
        corrEl.focus();
        msgBox.scrollTop = msgBox.scrollHeight;

        cancelBtn.addEventListener("click", () => {
          if (box) { box.remove(); box = null; }
        });
        subBtn.addEventListener("click", async () => {
          const val = corrEl.value.trim();
          if (val.length < 8) {
            statEl.textContent = curStr.errMin;
            statEl.className = "wt-fb-status err";
            statEl.style.display = "block";
            return;
          }
          subBtn.disabled = true;
          subBtn.textContent = curStr.sending;
          const res = await submitRebuttal({
            question,
            answer,
            correction: val,
            source_ref: srcEl.value.trim(),
            page,
            lab_title: labTitle,
            lang: detectStaticLang() || lang,
          });
          if (res.ok) {
            box.innerHTML = `<div class="wt-fb-status">${escapeHtml(res.message || curStr.sent)}</div>`;
            btn.style.display = "none";
          } else {
            subBtn.disabled = false;
            subBtn.textContent = curStr.submit;
            statEl.textContent = `⚠️ ${res.error || "Error"}`;
            statEl.className = "wt-fb-status err";
            statEl.style.display = "block";
          }
        });
      });
    }

    async function tryInlineOfflineProLlm(q, hits, respLang, opts) {
      const api = (window.top && window.top.WaterTechOfflinePro) || window.WaterTechOfflinePro;
      if (!api || typeof api.generate !== "function" || typeof api.status !== "function") return null;
      if (localStorage.getItem("wt_offline_pro_enabled_v1") === "0") return null;
      let isVip = false;
      try {
        isVip = Boolean((localStorage.getItem("wt_pro_key") || "").trim()) ||
          Boolean(window.WaterTechVIP && typeof window.WaterTechVIP.isVerifiedPro === "function" && window.WaterTechVIP.isVerifiedPro());
      } catch (_) {}
      if (!isVip) return null;

      let st = null;
      try { st = await api.status(); } catch (_) { return null; }
      const hasAnyInstalled = Boolean(st && (st.installed || (Array.isArray(st.tiers) && st.tiers.some((t) => t && t.installed))));
      if (!hasAnyInstalled) return null;
      const resolvedTier = (st.installed && st.active_tier) ? st.active_tier
        : ((Array.isArray(st.tiers) && st.tiers.find((t) => t && t.installed)?.tier) || "standard");

      const isVi = respLang === "vi";
      const pack = (respLang === "es" || respLang === "ja" || respLang === "zh" || respLang === "ar")
        ? (kbLangCache[respLang] || null)
        : null;
      const ctxParts = [];
      if (opts && opts.referenceExplanation) {
        ctxParts.push(`[0] ${String(opts.referenceExplanation).slice(0, 520)}`);
      }
      (hits || []).slice(0, 2).forEach((h, i) => {
        const tr = (pack && h.id && pack[h.id]) ? pack[h.id] : null;
        const ttl = cleanOfflineTitle(tr ? tr.t : ((isVi && h.title_vi) ? h.title_vi : h.title));
        const sum = String(tr ? tr.s : (isVi ? (h.summary_vi || h.summary || "") : (h.summary || ""))).slice(0, 220);
        const cst = String(tr ? tr.c : (isVi ? (h.constants_vi || h.constants || "") : (h.constants || ""))).slice(0, 140);
        ctxParts.push(`[${i + 1}] ${ttl}: ${sum}${cst ? " (" + cst + ")" : ""}`);
      });
      const guardRule = isVi
        ? "Chỉ dùng số liệu có trong đề bài và mục [0]-[2]. Trả lời rõ ràng, trực quan, tối đa 4 câu."
        : "Use only verified figures from the question and notes [0]-[2]. Reply clearly in at most 4 concise sentences.";
      const ctx = `${guardRule}\n${ctxParts.join("\n")}`.slice(0, 960);
      const compactQ = String(q || "").replace(/\s+/g, " ").trim().slice(0, 620);
      const reqId = `sp-aipro-${Date.now()}`;

      let acc = "";
      let unlistenTok = null;
      if (opts && typeof opts.onStream === "function" && typeof api.onToken === "function") {
        try {
          unlistenTok = await api.onToken((ev) => {
            if (!ev || ev.request_id !== reqId) return;
            acc += String(ev.delta || "");
            try { opts.onStream(acc, resolvedTier); } catch (_) {}
          });
        } catch (_) {}
      }
      try {
        const done = await api.generate({
          request_id: reqId,
          query: compactQ,
          context: ctx,
          lang: respLang,
          max_tokens: 210,
          temperature: 0.12,
        });
        const outText = String((done && done.text) ? done.text : acc).trim();
        if (!outText) return null;
        const gate = numericFaithGate(outText, ctxParts.join("\n"), compactQ);
        if (!gate.ok) return null;
        return {
          text: outText,
          tier: (done && done.tier) || resolvedTier,
          elapsedMs: done ? Number(done.elapsed_ms || 0) : 0,
        };
      } catch (_) {
        return null;
      } finally {
        if (typeof unlistenTok === "function") { try { unlistenTok(); } catch (_) {} }
      }
    }

    async function queryInline(question, opts = {}) {
      const q = String(question || "").trim();
      if (!q) return { ok: false, error: "Empty question" };
      const { doc: activeDoc, file: activePage } = getActiveLabDocAndFile();
      const activeLabTitle = getActiveLabTitle(activePage, activeDoc);
      const rawLive = collectLiveLabState();
      const focusNote = opts.elementName ? `Selected element: ${opts.elementName}` : "";
      const liveState = [focusNote, rawLive].filter(Boolean).join(" | ").slice(0, 490);
      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      const uiLang = detectStaticLang();
      const refSrc = sessionStorage.getItem("wt_ref") || localStorage.getItem("wt_first_ref") || "direct";
      let deviceId = (localStorage.getItem("wt_device_id") || "").trim();
      if (!deviceId || deviceId.length < 8) {
        deviceId =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem("wt_device_id", deviceId);
      }

      const inlineHist = Array.isArray(opts.history) ? opts.history.slice(-4) : [];
      const promptQ = opts.concise
        ? `${q}\n(Keep the answer concise and practical: 3–5 short bullet points with key engineering numbers/formulas, easy to scan in a compact inspector popup.)`
        : q;

      let failReason = "";
      const shouldTryCloud = Boolean(
        DEFAULT_ENDPOINT &&
        (isNativeBridge() || Boolean(opts && opts.forceOnline) || typeof navigator === "undefined" || navigator.onLine !== false)
      );
      if (shouldTryCloud) {
        try {
          const payload = JSON.stringify({
            question: promptQ,
            page: activePage,
            lab_title: activeLabTitle,
            live_state: liveState,
            builder_mode: false,
            builder_state: null,
            history: inlineHist,
            pro_key: proKey,
            device_id: deviceId,
            lang: uiLang,
            ref: refSrc,
            study_tutor: Boolean(opts.studyTutor || String(activePage || "").includes("study_pack")),
            tutor_role: String(opts.tutorRole || ""),
          });
          const doPost = async () => {
            const ac = typeof AbortController !== "undefined" ? new AbortController() : null;
            const tId = ac ? setTimeout(() => { try { ac.abort(); } catch (_) {} }, 28000) : null;
            try {
              const r = await fetch(DEFAULT_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: ac ? ac.signal : undefined,
                body: payload,
              });
              if (tId) clearTimeout(tId);
              return r;
            } catch (e) {
              if (tId) clearTimeout(tId);
              throw e;
            }
          };
          let res;
          try {
            res = await doPost();
          } catch (_) {
            await new Promise((r) => setTimeout(r, 450));
            res = await doPost();
          }
          const data = await res.json();
          setNetworkReachable(true, "inline-ok");
          if (res.status === 403 && data && data.code === "VIP_BLOCKED") {
            return {
              ok: false,
              vipBlocked: true,
              error: data.error || (uiLang === "vi" ? "Mã VIP đã hết hạn hoặc vượt quá số thiết bị." : "VIP key expired or exceeded device limit."),
            };
          }
          if (res.status === 429) {
            if (data && (data.code === "BURST_LIMIT" || data.code === "ABUSE_COOLDOWN")) {
              return {
                ok: false,
                rateLimited: true,
                error: data.error || (uiLang === "vi" ? "Vui lòng chờ vài giây rồi thử lại." : "Please wait a few seconds and try again."),
              };
            }
            const limitNote = data.error || (uiLang === "vi"
              ? "Đã dùng hết lượt AI online hôm nay — đang trả lời từ Sổ tay KB kiểm chứng (không giới hạn)."
              : "Daily online AI limit reached — answered seamlessly from Verified KB (unlimited).");
            if (data && typeof data.kb_answer === "string" && data.kb_answer.trim()) {
              return {
                ok: true,
                answer: data.kb_answer.trim(),
                html: renderRichText(data.kb_answer.trim()),
                source: "offline_kb",
                fromLocalKB: true,
                rateLimited: true,
                limitNote,
                fallbackReason: "limit",
              };
            }
            failReason = "limit";
            throw new Error(limitNote);
          }
          if (!res.ok) {
            failReason = `HTTP ${res.status}`;
            throw new Error((data && data.error) || failReason);
          }
          const ans = (data && data.answer) || "No response.";
          return {
            ok: true,
            answer: ans,
            html: renderRichText(ans),
            source: "cloud",
            provider: (res.headers && res.headers.get("x-ai-provider")) || "cloud",
            aiTier: (data && data.ai_tier) || (res.headers && res.headers.get("x-ai-tier")) || "",
            remaining: data && typeof data.remaining === "number" ? data.remaining : undefined,
            limit: data && typeof data.limit === "number" ? data.limit : undefined,
            guardBlocked: isPolicyRefusalAnswer(ans, data),
          };
        } catch (err) {
          const msg = String((err && err.message) || "");
          if (!failReason) {
            failReason = /abort|timeout/i.test(msg) ? "timeout" : "network";
          }
        }
      } else {
        failReason = "offline";
      }

      // Offline / Unreachable fallback: 1) Try VIP On-Device Qwen3-1.7B/4B Pro first; 2) Verified Local KB
      try {
        const kb = await loadKB();
        await ensureSemanticRouter();
        const queryText = opts.elementName ? `${opts.elementName} ${q}` : q;
        const respLang = detectQueryLang(queryText, uiLang);
        await ensureKbLangPack(respLang);
        const hits = localSearchKB(kb, queryText, activePage, uiLang);
        if (!opts.skipOfflineLlm) {
          const llmRes = await tryInlineOfflineProLlm(promptQ, hits, respLang, opts);
          if (llmRes && llmRes.text) {
            return {
              ok: true,
              answer: llmRes.text,
              html: renderRichText(llmRes.text),
              source: "offline_llm",
              fromOfflineLlm: true,
              offlineTier: llmRes.tier,
              fallbackReason: failReason,
            };
          }
        }
        const ans = formatOfflineKbAnswer(hits, uiLang, activePage, 2, queryText);
        return {
          ok: true,
          answer: ans,
          html: renderRichText(ans),
          source: "offline_kb",
          fromLocalKB: true,
          fallbackReason: failReason,
        };
      } catch (_) {}
      return { ok: false, error: failReason || "Unavailable" };
    }

    window.WaterTechChat = {
      open: () => toggleDrawer(true),
      close: () => toggleDrawer(false),
      toggle: () => toggleDrawer(),
      hasMessages: () => history.length > 0,
      newSession: (focus = false) => startNewSession(focus),
      queryInline,
      submitRebuttal,
      renderRichText,
      ask: (question) => {
        toggleDrawer(true);
        if (question && typeof question === "string") {
          input.value = question.trim();
          form.dispatchEvent(new Event("submit", { cancelable: true }));
        }
      },
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }
})();
