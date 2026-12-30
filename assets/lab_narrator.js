/**
 * WaterTech Explained — Interactive 60s Guided Lab Tour & Studio Neural Voice Narrator
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Works in BOTH standalone lab pages and ?embed=1 iframes (including 3D WebGL lab).
 * - Renders a prominent, draggable, collapsible Floating Action Bubble ("🎧 Thuyết minh 60s")
 *   harmonized with the AI Chat FAB (bottom-right on desktop, bottom-left on mobile).
 * - Automatically clicks real simulation presets/sliders in sync with 4-step narration
 *   streamed from 30-day Cloudflare Edge-cached POST /tour-audio (with read-along fallback).
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") {
    return;
  }
  if (window.__WT_LAB_NARRATOR_INIT__) return;
  window.__WT_LAB_NARRATOR_INIT__ = true;

  const FILE = (location.pathname.split("/").pop() || "").toLowerCase();
  if (!FILE || !FILE.endsWith(".html")) return;

  const TOUR_API = "https://api.watertechexplained.tech/tour-audio";
  const DATA_URL = "../assets/lab_tours.json?v=8";
  const SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  const UI = {
    vi: {
      btn: "Thuyết minh 60s",
      sub: "Tự chạy · 4 bước",
      btnTitle: "Nghe thuyết minh tương tác 60 giây — tự động chạy mô phỏng và giải thích từng kịch bản (có thể kéo di chuyển)",
      collapseTitle: "Thu gọn thành bong bóng nhỏ",
      expandTitle: "Mở thuyết minh 60s",
      loading: "Đang tạo giọng Studio...",
      studioHd: "Giọng Studio HD",
      readAlong: "Chế độ đọc (tắt tiếng)",
      fallback: "Chế độ đọc tự động",
      paused: "Đang tạm dừng",
      doneTitle: "Hoàn thành thuyết minh 60s!",
      doneText: "Bây giờ bạn có thể tự kéo thanh thông số, bấm từng chế độ hoặc chạm vào nút Hỏi khối để hỏi trợ lý AI.",
      replay: "Xem lại",
      close: "Đóng",
      prev: "Bước trước",
      next: "Bước tiếp",
      play: "Tiếp tục",
      pause: "Tạm dừng",
      mute: "Tắt giọng đọc",
      unmute: "Bật giọng đọc",
      ccShow: "Hiện phụ đề chữ",
      ccHide: "Ẩn phụ đề chữ",
    },
    en: {
      btn: "60s Guided Tour",
      sub: "Auto-demo · 4 steps",
      btnTitle: "Play a 60-second narrated interactive walkthrough with live auto-demo (draggable)",
      collapseTitle: "Minimize to compact bubble",
      expandTitle: "Start 60s Guided Tour",
      loading: "Loading Studio voice...",
      studioHd: "Studio Neural HD",
      readAlong: "Muted · Read-along",
      fallback: "Visual read-along",
      paused: "Paused",
      doneTitle: "60s Walkthrough Complete!",
      doneText: "Try tweaking the controls yourself or tap Ask Block above to inspect any tank or formula with AI.",
      replay: "Replay",
      close: "Close",
      prev: "Previous step",
      next: "Next step",
      play: "Resume",
      pause: "Pause",
      mute: "Mute voice",
      unmute: "Unmute voice",
      ccShow: "Show captions",
      ccHide: "Hide captions",
    },
    es: {
      btn: "Tour Guiado 60s",
      sub: "Demo vivo · 4 pasos",
      btnTitle: "Inicia un recorrido narrado de 60 segundos con demostración interactiva",
      collapseTitle: "Minimizar burbuja",
      expandTitle: "Iniciar Tour 60s",
      loading: "Cargando voz Studio...",
      studioHd: "Voz Studio HD",
      readAlong: "Silenciado · Lectura",
      fallback: "Lectura automática",
      paused: "En pausa",
      doneTitle: "¡Recorrido de 60s completado!",
      doneText: "Ahora prueba los controles manualmente o pulsa Consultar arriba para preguntar a la IA.",
      replay: "Repetir",
      close: "Cerrar",
      prev: "Paso anterior",
      next: "Paso siguiente",
      play: "Reanudar",
      pause: "Pausar",
      mute: "Silenciar",
      unmute: "Activar voz",
      ccShow: "Mostrar subtítulos",
      ccHide: "Ocultar subtítulos",
    },
    ja: {
      btn: "60秒ガイド",
      sub: "自動デモ · 4ステップ",
      btnTitle: "自動デモ付きの60秒音声ガイドを開始します",
      collapseTitle: "小さく折りたたむ",
      expandTitle: "60秒ガイドを開始",
      loading: "音声を生成中...",
      studioHd: "Studio HD音声",
      readAlong: "ミュート・字幕モード",
      fallback: "自動字幕モード",
      paused: "一時停止中",
      doneTitle: "60秒ガイド完了！",
      doneText: "下のパラメータを操作したり、上の「要素を質問」でAIに詳しく質問できます。",
      replay: "もう一度",
      close: "閉じる",
      prev: "前へ",
      next: "次へ",
      play: "再開",
      pause: "一時停止",
      mute: "ミュート",
      unmute: "音声オン",
      ccShow: "字幕を表示",
      ccHide: "字幕を隠す",
    },
    zh: {
      btn: "60秒语音导览",
      sub: "自动演示 · 4步",
      btnTitle: "启动带实时自动演示的60秒语音互动导览",
      collapseTitle: "收起为小气泡",
      expandTitle: "开启60秒导览",
      loading: "正在加载语音...",
      studioHd: "Studio 高清语音",
      readAlong: "静音 · 字幕模式",
      fallback: "自动字幕演示",
      paused: "已暂停",
      doneTitle: "60秒导览完成！",
      doneText: "现在可以自由调节下方参数，或点击上方按钮向AI助手提问。",
      replay: "重播",
      close: "关闭",
      prev: "上一步",
      next: "下一步",
      play: "继续",
      pause: "暂停",
      mute: "静音",
      unmute: "开启语音",
      ccShow: "显示字幕",
      ccHide: "隐藏字幕",
    },
    ar: {
      btn: "جولة صوتية 60ث",
      sub: "عرض تلقائي · 4 خطوات",
      btnTitle: "ابدأ جولة صوتية تفاعلية مدتها 60 ثانية مع عرض تلقائي",
      collapseTitle: "تصغير إلى فقاعة",
      expandTitle: "فتح جولة 60 ثانية",
      loading: "جارٍ تحميل الصوت...",
      studioHd: "صوت استوديو عالي الدقة",
      readAlong: "صامت · وضع النص",
      fallback: "عرض تلقائي بالترجمة",
      paused: "متوقف مؤقتاً",
      doneTitle: "اكتملت جولة الـ 60 ثانية!",
      doneText: "يمكنك الآن تعديل عناصر التحكم أدناه بحرية أو سؤال المعلم الذكي.",
      replay: "إعادة",
      close: "إغلاق",
      prev: "السابق",
      next: "التالي",
      play: "متابعة",
      pause: "إيقاف مؤقت",
      mute: "كتم",
      unmute: "تشغيل الصوت",
      ccShow: "إظهار النص",
      ccHide: "إخفاء النص",
    },
  };

  function getLang() {
    try {
      const l = (window.WaterTechI18n && window.WaterTechI18n.getLang && window.WaterTechI18n.getLang()) ||
        localStorage.getItem("wt_lang") || localStorage.getItem("watertech_lang") || "en";
      return UI[l] ? l : "en";
    } catch (_) {
      return "en";
    }
  }

  function T() {
    return UI[getLang()] || UI.en;
  }

  function getAudioEngine() {
    try {
      if (window.parent && window.parent !== window && window.parent.WaterTechAudio) {
        return window.parent.WaterTechAudio;
      }
    } catch (_) {}
    return window.WaterTechAudio || null;
  }

  function duckRadio(on) {
    try {
      const eng = getAudioEngine();
      if (!eng) return;
      if (on && typeof eng.pauseForVoice === "function") eng.pauseForVoice();
      if (!on && typeof eng.resumeFromVoice === "function") eng.resumeFromVoice();
    } catch (_) {}
  }

  const STYLES = `
    /* Prominent Floating Bubble FAB (mirrors AI Chat FAB polish, zero collision) */
    #wt-tour-fab {
      position: fixed;
      right: 18px;
      bottom: max(16px, env(safe-area-inset-bottom, 0px));
      z-index: 99965;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 8px 10px 8px 11px;
      border-radius: 999px;
      border: 1px solid rgba(52, 211, 153, 0.72);
      background: linear-gradient(135deg, #059669 0%, #0284c7 100%);
      color: #ffffff;
      box-shadow: 0 10px 28px rgba(2, 132, 199, 0.38), 0 0 0 0 rgba(16, 185, 129, 0.5);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      cursor: pointer;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      transition: right 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.16s ease, box-shadow 0.2s ease, opacity 0.2s ease;
      animation: wtTourFabGlow 3.2s ease-in-out infinite;
    }
    @media (min-width: 960px) {
      body.wt-chat-open #wt-tour-fab:not(.dragging):not([style*="left"]) {
        right: calc(var(--wt-chat-w, 400px) + 18px);
      }
    }
    #wt-tour-fab:hover {
      transform: translateY(-2px) scale(1.02);
      box-shadow: 0 14px 32px rgba(16, 185, 129, 0.48);
    }
    #wt-tour-fab.dragging {
      transition: none;
      cursor: grabbing;
      animation: none;
    }
    #wt-tour-fab.hidden-active {
      opacity: 0;
      pointer-events: none;
      transform: translateY(10px) scale(0.92);
    }
    #wt-tour-fab.compact {
      padding: 0;
      width: 46px;
      height: 46px;
      justify-content: center;
      gap: 0;
    }
    #wt-tour-fab.compact .wt-tf-txt,
    #wt-tour-fab.compact .wt-tf-min {
      display: none;
    }
    html[data-wt-mode="light"] #wt-tour-fab {
      background: linear-gradient(135deg, #059669 0%, #0369a1 100%);
      border-color: rgba(5, 150, 105, 0.85);
      box-shadow: 0 10px 26px rgba(3, 105, 161, 0.32);
    }
    @keyframes wtTourFabGlow {
      0%, 100% { box-shadow: 0 10px 26px rgba(2, 132, 199, 0.36), 0 0 0 0 rgba(52, 211, 153, 0.45); }
      55%      { box-shadow: 0 12px 30px rgba(16, 185, 129, 0.46), 0 0 0 8px rgba(52, 211, 153, 0); }
    }
    .wt-tf-ico {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      position: relative;
      flex: 0 0 auto;
    }
    #wt-tour-fab.compact .wt-tf-ico {
      width: 34px;
      height: 34px;
      font-size: 16px;
    }
    .wt-tf-dot {
      position: absolute;
      top: 1px;
      right: 1px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #fde047;
      border: 1.5px solid #047857;
    }
    .wt-tf-txt {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1.18;
      padding-right: 2px;
    }
    .wt-tf-main {
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.01em;
      white-space: nowrap;
    }
    .wt-tf-sub {
      font-size: 10.5px;
      font-weight: 600;
      opacity: 0.9;
      white-space: nowrap;
    }
    .wt-tf-min {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.22);
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-left: 1px;
      flex: 0 0 auto;
      transition: background 0.15s ease;
    }
    .wt-tf-min:hover {
      background: rgba(0, 0, 0, 0.42);
    }

    /* Mobile: hide standalone bubble when unified 50/50 split-pill dock handles it */
    @media (max-width: 640px) {
      body.wt-has-unified-dock #wt-tour-fab {
        display: none !important;
      }
      #wt-tour-fab {
        right: auto;
        left: 12px;
        bottom: max(18px, env(safe-area-inset-bottom, 0px));
        padding: 7px 10px 7px 9px;
        gap: 7px;
      }
      .wt-tf-ico { width: 26px; height: 26px; font-size: 13px; }
      .wt-tf-main { font-size: 12px; }
      .wt-tf-sub { display: none; }
    }
    body.wt-ci-fs-active #wt-tour-fab {
      bottom: max(68px, calc(env(safe-area-inset-bottom, 0px) + 62px));
    }

    @keyframes wtTourHiPulse {
      0%   { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.85), 0 0 16px rgba(16, 185, 129, 0.6); }
      70%  { box-shadow: 0 0 0 8px rgba(56, 189, 248, 0), 0 0 22px rgba(16, 185, 129, 0.4); }
      100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
    }
    .wt-tour-hi {
      outline: 2px solid #38bdf8 !important;
      outline-offset: 2px !important;
      animation: wtTourHiPulse 1.2s ease-out 2 !important;
    }

    /* Slim Zero-Overlap Tour Mini-Player (docks in-flow below .wt-ci-bar on 2D labs; floats only in 3D/FS) */
    #wt-tour-dock {
      position: fixed;
      left: 50%;
      bottom: max(10px, env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      width: min(560px, calc(100vw - 20px));
      z-index: 99975;
      background: rgba(8, 21, 38, 0.96);
      color: var(--fg, #eaf4fc);
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 16px;
      padding: 7px 10px 8px;
      box-shadow: 0 12px 32px rgba(2, 6, 23, 0.58);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      display: none;
      box-sizing: border-box;
    }
    #wt-tour-dock.wt-td-inline {
      position: relative;
      left: auto;
      bottom: auto;
      transform: none;
      width: 100%;
      max-width: none;
      flex: 0 0 auto;
      z-index: 44;
      border-radius: 0;
      border: none;
      border-bottom: 1px solid rgba(56, 189, 248, 0.34);
      padding: 6px 12px 6px;
      box-shadow: none;
      background: rgba(7, 20, 36, 0.96);
    }
    #wt-tour-dock.open {
      display: block;
      animation: wtTourDockUp 0.18s ease;
    }
    #wt-tour-dock.wt-td-inline.open {
      animation: none;
    }
    body.wt-ci-fs-active #wt-tour-dock,
    body.wt-ci-fs-active #wt-tour-dock.wt-td-inline {
      position: fixed !important;
      left: 50% !important;
      bottom: max(64px, calc(env(safe-area-inset-bottom, 0px) + 58px)) !important;
      transform: translateX(-50%) !important;
      width: min(540px, calc(100vw - 20px)) !important;
      border-radius: 14px !important;
      border: 1px solid rgba(56, 189, 248, 0.45) !important;
      z-index: 99984 !important;
      box-shadow: 0 12px 30px rgba(2, 6, 23, 0.55) !important;
    }
    html[data-wt-mode="light"] #wt-tour-dock,
    html[data-wt-mode="light"] #wt-tour-dock.wt-td-inline {
      background: rgba(248, 250, 252, 0.98);
      color: #0f172a;
      border-color: rgba(2, 132, 199, 0.32);
    }
    @keyframes wtTourDockUp {
      from { opacity: 0; transform: translate(-50%, 10px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .wt-td-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: nowrap;
    }
    .wt-td-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex: 1 1 auto;
      cursor: pointer;
    }
    .wt-td-pill {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.03em;
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.22);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.45);
      white-space: nowrap;
      flex: 0 0 auto;
    }
    html[data-wt-mode="light"] .wt-td-pill {
      background: rgba(5, 150, 105, 0.12);
      color: #065f46;
      border-color: rgba(5, 150, 105, 0.35);
    }
    .wt-td-title {
      font-size: 12px;
      font-weight: 700;
      color: var(--fg, #eaf4fc);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    html[data-wt-mode="light"] .wt-td-title {
      color: #0f172a;
    }
    .wt-td-ctrls {
      display: flex;
      align-items: center;
      gap: 3px;
      flex: 0 0 auto;
    }
    .wt-td-status {
      font-size: 10px;
      font-weight: 600;
      color: var(--muted, #8fb1cc);
      margin-right: 3px;
      white-space: nowrap;
    }
    html[data-wt-mode="light"] .wt-td-status {
      color: #475569;
    }
    .wt-td-btn {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      border: 1px solid var(--border, #1e3a5f);
      background: var(--card2, #0c1c31);
      color: var(--fg, #eaf4fc);
      font-size: 11.5px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease, border-color 0.15s ease;
      padding: 0;
    }
    .wt-td-btn:hover {
      border-color: var(--primary, #38bdf8);
      background: rgba(56, 189, 248, 0.16);
    }
    .wt-td-btn.cc-on {
      background: rgba(56, 189, 248, 0.24);
      border-color: rgba(56, 189, 248, 0.65);
      color: #7dd3fc;
      font-weight: 800;
      font-size: 10px;
    }
    .wt-td-btn.wt-td-cc {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .wt-td-btn.primary {
      background: linear-gradient(135deg, #10b981, #0284c7);
      border-color: transparent;
      color: #ffffff;
      width: auto;
      padding: 0 8px;
      font-weight: 700;
      font-size: 11px;
    }
    html[data-wt-mode="light"] .wt-td-btn {
      background: #f1f5f9;
      color: #0f172a;
      border-color: #cbd5e1;
    }
    html[data-wt-mode="light"] .wt-td-btn:hover {
      background: #e0f2fe;
      border-color: #0284c7;
    }
    html[data-wt-mode="light"] .wt-td-btn.cc-on {
      background: #e0f2fe;
      border-color: #0284c7;
      color: #0369a1;
    }
    html[data-wt-mode="light"] .wt-td-btn.primary {
      background: linear-gradient(135deg, #059669, #0284c7);
      color: #ffffff;
      border-color: transparent;
    }
    .wt-td-body {
      display: none;
      font-size: 12.2px;
      line-height: 1.44;
      color: var(--fg, #e2effa);
      margin-top: 7px;
      padding-top: 6px;
      border-top: 1px solid rgba(148, 163, 184, 0.16);
      max-height: 68px;
      overflow-y: auto;
    }
    #wt-tour-dock.cc-open .wt-td-body {
      display: block;
    }
    html[data-wt-mode="light"] .wt-td-body {
      color: #1e293b;
      border-top-color: #e2e8f0;
    }
    .wt-td-segs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 5px;
      margin-top: 7px;
    }
    .wt-td-seg {
      height: 3.5px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.25);
      border: none;
      padding: 0;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .wt-td-seg.done {
      background: #10b981;
    }
    .wt-td-seg.active {
      background: rgba(56, 189, 248, 0.28);
    }
    .wt-td-seg.active::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, #10b981, #38bdf8);
      transform-origin: left center;
      animation: wtTourBar 14s linear forwards;
    }
    #wt-tour-dock.paused .wt-td-seg.active::after {
      animation-play-state: paused;
    }
    @keyframes wtTourBar {
      from { transform: scaleX(0.05); }
      to { transform: scaleX(1); }
    }
    @media (max-width: 560px) {
      .wt-td-status { display: none; }
      #wt-tour-dock { padding: 6px 9px 7px; border-radius: 14px; }
      .wt-td-btn { width: 25px; height: 25px; font-size: 11px; }
      .wt-td-title { font-size: 11.5px; }
      .wt-td-body { font-size: 11.8px; max-height: 62px; }
    }
  `;

  let tourData = null;
  let fabEl = null;
  let dockEl = null;
  let active = false;
  let paused = false;
  let muted = false;
  let showCaptions = false;
  let finished = false;
  let compact = false;
  let stepIdx = 0;
  let playToken = 0;
  let fallbackTimer = null;
  let nextStepTimer = null;
  let audioEl = null;
  const audioCache = new Map();
  const inflightFetch = new Map();

  try {
    compact = sessionStorage.getItem("wt_tour_fab_compact") === "1";
  } catch (_) {}

  function injectStyles() {
    if (document.getElementById("wt-tour-style")) return;
    const s = document.createElement("style");
    s.id = "wt-tour-style";
    s.textContent = STYLES;
    document.head.appendChild(s);
  }

  function ensureAudioEl() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = "auto";
      audioEl.playsInline = true;
    }
    return audioEl;
  }

  function unlockAudioSync() {
    try {
      const a = ensureAudioEl();
      a.src = SILENT_WAV;
      const p = a.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }

  function clearTimers() {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (nextStepTimer) {
      clearTimeout(nextStepTimer);
      nextStepTimer = null;
    }
  }

  function stopAudioNow() {
    if (!audioEl) return;
    try {
      audioEl.onended = null;
      audioEl.onerror = null;
      audioEl.pause();
    } catch (_) {}
  }

  function getStepContent(step) {
    const lang = getLang();
    const title = step[`title_${lang}`] || step.title_en || step.title_vi || "";
    const text = step[lang] || step.en || step.vi || "";
    const audioLang = step[lang] ? lang : "en";
    return { title, text, audioLang };
  }

  function pulseEl(el) {
    if (!el) return;
    el.classList.remove("wt-tour-hi");
    void el.offsetWidth;
    el.classList.add("wt-tour-hi");
    setTimeout(() => {
      try { el.classList.remove("wt-tour-hi"); } catch (_) {}
    }, 2500);
  }

  function runStepAction(step) {
    if (!step) return;
    try {
      if (step.click) {
        const target = document.querySelector(step.click);
        if (target) {
          target.click();
          pulseEl(target);
        }
      }
      if (step.slider && step.slider.selector) {
        const sl = document.querySelector(step.slider.selector);
        if (sl) {
          sl.value = String(step.slider.value);
          sl.dispatchEvent(new Event("input", { bubbles: true }));
          sl.dispatchEvent(new Event("change", { bubbles: true }));
          pulseEl(sl);
        }
      }
    } catch (_) {}
  }

  async function fetchTourAudioUrl(idx) {
    if (!tourData || !tourData.steps || !tourData.steps[idx]) return null;
    const { text, audioLang } = getStepContent(tourData.steps[idx]);
    const key = `${FILE}:${idx}:${audioLang}`;
    if (audioCache.has(key)) return audioCache.get(key);
    if (inflightFetch.has(key)) return inflightFetch.get(key);

    const req = (async () => {
      try {
        const res = await fetch(TOUR_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lab: FILE, step: idx, lang: audioLang, text }),
        });
        if (!res.ok) return null;
        const blob = await res.blob();
        if (!blob || blob.size < 1200) return null;
        const url = URL.createObjectURL(blob);
        audioCache.set(key, url);
        return url;
      } catch (_) {
        return null;
      } finally {
        inflightFetch.delete(key);
      }
    })();

    inflightFetch.set(key, req);
    return req;
  }

  function prefetchNext(idx) {
    if (muted || !tourData || !tourData.steps) return;
    if (idx + 1 < tourData.steps.length) {
      fetchTourAudioUrl(idx + 1).catch(() => {});
    }
  }

  function emitTourState(isOn) {
    try {
      window.dispatchEvent(new CustomEvent("watertech:tourstate", { detail: { active: Boolean(isOn) } }));
    } catch (_) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "wt:tour-state", active: Boolean(isOn) }, "*");
      }
    } catch (_) {}
  }

  function updateFab() {
    if (!fabEl) return;
    const L = T();
    fabEl.classList.toggle("hidden-active", active);
    fabEl.classList.toggle("compact", compact);
    fabEl.title = compact ? L.expandTitle : L.btnTitle;
    const mainEl = fabEl.querySelector(".wt-tf-main");
    const subEl = fabEl.querySelector(".wt-tf-sub");
    const minBtn = fabEl.querySelector(".wt-tf-min");
    if (mainEl) mainEl.textContent = L.btn;
    if (subEl) subEl.textContent = L.sub;
    if (minBtn) minBtn.title = L.collapseTitle;
    emitTourState(active);
  }

  function mountFab() {
    if (fabEl && document.body.contains(fabEl)) return;
    fabEl = document.createElement("div");
    fabEl.id = "wt-tour-fab";
    fabEl.setAttribute("role", "button");
    fabEl.setAttribute("tabindex", "0");
    fabEl.innerHTML = `
      <span class="wt-tf-ico" aria-hidden="true">🎧<span class="wt-tf-dot"></span></span>
      <span class="wt-tf-txt">
        <span class="wt-tf-main"></span>
        <span class="wt-tf-sub"></span>
      </span>
      <button type="button" class="wt-tf-min" aria-label="Minimize">—</button>
    `;

    // Smooth pointer drag so user can move the bubble anywhere if desired
    let dragStartX = 0;
    let dragStartY = 0;
    let origLeft = 0;
    let origTop = 0;
    let dragged = false;
    let pointerActive = false;

    fabEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".wt-tf-min")) return;
      pointerActive = true;
      dragged = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      const r = fabEl.getBoundingClientRect();
      origLeft = r.left;
      origTop = r.top;
      try { fabEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    fabEl.addEventListener("pointermove", (e) => {
      if (!pointerActive) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!dragged && Math.hypot(dx, dy) > 7) {
        dragged = true;
        fabEl.classList.add("dragging");
      }
      if (dragged) {
        const w = fabEl.offsetWidth || 46;
        const h = fabEl.offsetHeight || 46;
        const nx = Math.max(8, Math.min(window.innerWidth - w - 8, origLeft + dx));
        const ny = Math.max(8, Math.min(window.innerHeight - h - 8, origTop + dy));
        fabEl.style.left = `${nx}px`;
        fabEl.style.top = `${ny}px`;
        fabEl.style.right = "auto";
        fabEl.style.bottom = "auto";
      }
    });

    fabEl.addEventListener("pointerup", (e) => {
      if (!pointerActive) return;
      pointerActive = false;
      fabEl.classList.remove("dragging");
      try { fabEl.releasePointerCapture(e.pointerId); } catch (_) {}
      if (!dragged) {
        if (compact) {
          compact = false;
          try { sessionStorage.setItem("wt_tour_fab_compact", "0"); } catch (_) {}
          updateFab();
        }
        startTour(0);
      }
    });

    fabEl.addEventListener("pointercancel", () => {
      pointerActive = false;
      fabEl.classList.remove("dragging");
    });

    fabEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startTour(0);
      }
    });

    const minBtn = fabEl.querySelector(".wt-tf-min");
    if (minBtn) {
      minBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        compact = true;
        try { sessionStorage.setItem("wt_tour_fab_compact", "1"); } catch (_) {}
        updateFab();
      });
    }

    document.body.appendChild(fabEl);
    updateFab();
  }

  function notifyLayoutResize() {
    requestAnimationFrame(() => {
      try { window.dispatchEvent(new Event("resize")); } catch (_) {}
    });
  }

  function ensureDock() {
    if (dockEl) {
      // Re-attach cleanly below .wt-ci-bar if bar mounted after dock creation
      const barNow = document.querySelector(".wt-ci-bar");
      if (barNow && !dockEl.classList.contains("wt-td-inline") && barNow.parentElement) {
        dockEl.classList.add("wt-td-inline");
        barNow.insertAdjacentElement("afterend", dockEl);
      }
      return dockEl;
    }
    dockEl = document.createElement("div");
    dockEl.id = "wt-tour-dock";
    dockEl.setAttribute("role", "region");
    dockEl.setAttribute("aria-live", "polite");
    dockEl.innerHTML = `
      <div class="wt-td-top">
        <div class="wt-td-meta" data-act="cc">
          <span class="wt-td-pill"></span>
          <span class="wt-td-title"></span>
        </div>
        <div class="wt-td-ctrls">
          <span class="wt-td-status"></span>
          <button type="button" class="wt-td-btn" data-act="prev">⏮</button>
          <button type="button" class="wt-td-btn wt-td-toggle" data-act="toggle">⏸</button>
          <button type="button" class="wt-td-btn" data-act="next">⏭</button>
          <button type="button" class="wt-td-btn wt-td-cc" data-act="cc">CC</button>
          <button type="button" class="wt-td-btn" data-act="mute">🔊</button>
          <button type="button" class="wt-td-btn" data-act="close">✕</button>
        </div>
      </div>
      <div class="wt-td-body"></div>
      <div class="wt-td-segs"></div>
    `;
    dockEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (btn) {
        const act = btn.getAttribute("data-act");
        if (act === "prev") prevStep();
        else if (act === "next") nextStep();
        else if (act === "toggle") togglePause();
        else if (act === "cc") {
          showCaptions = !showCaptions;
          renderDock();
          notifyLayoutResize();
        } else if (act === "mute") toggleMute();
        else if (act === "close") stopTour();
        else if (act === "replay") startTour(0);
        return;
      }
      const seg = e.target.closest("[data-seg]");
      if (seg) {
        const idx = parseInt(seg.getAttribute("data-seg"), 10);
        if (!Number.isNaN(idx)) playStep(idx);
      }
    });
    const ciBar = document.querySelector(".wt-ci-bar");
    if (ciBar && ciBar.parentElement) {
      dockEl.classList.add("wt-td-inline");
      ciBar.insertAdjacentElement("afterend", dockEl);
    } else {
      document.body.appendChild(dockEl);
    }
    return dockEl;
  }

  function setStatusText(txt) {
    if (!dockEl) return;
    const el = dockEl.querySelector(".wt-td-status");
    if (el) el.textContent = txt;
  }

  function renderDock(statusLabel) {
    const d = ensureDock();
    const L = T();
    const steps = (tourData && tourData.steps) || [];
    const wasOpen = d.classList.contains("open");
    d.classList.toggle("open", active);
    d.classList.toggle("paused", paused);
    if (wasOpen !== active) notifyLayoutResize();

    const pill = d.querySelector(".wt-td-pill");
    const titleEl = d.querySelector(".wt-td-title");
    const bodyEl = d.querySelector(".wt-td-body");
    const segsEl = d.querySelector(".wt-td-segs");
    const toggleBtn = d.querySelector(".wt-td-toggle");
    const ccBtn = d.querySelector(".wt-td-cc");
    const muteBtn = d.querySelector('[data-act="mute"]');
    const prevBtn = d.querySelector('[data-act="prev"]');
    const nextBtn = d.querySelector('[data-act="next"]');
    const closeBtn = d.querySelector('[data-act="close"]');

    const ccOpen = showCaptions || muted;
    d.classList.toggle("cc-open", ccOpen);
    if (ccBtn) {
      ccBtn.classList.toggle("cc-on", ccOpen);
      ccBtn.title = ccOpen ? L.ccHide : L.ccShow;
    }

    if (prevBtn) prevBtn.title = L.prev;
    if (nextBtn) nextBtn.title = L.next;
    if (closeBtn) closeBtn.title = L.close;
    if (muteBtn) {
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.title = muted ? L.unmute : L.mute;
    }

    if (finished) {
      pill.textContent = "✓ 4/4";
      titleEl.textContent = L.doneTitle;
      bodyEl.textContent = L.doneText;
      if (toggleBtn) {
        toggleBtn.textContent = "↺ " + L.replay;
        toggleBtn.classList.add("primary");
        toggleBtn.setAttribute("data-act", "replay");
      }
      setStatusText("");
      segsEl.innerHTML = steps.map((_, i) => `<button type="button" class="wt-td-seg done" data-seg="${i}" aria-label="Step ${i + 1}"></button>`).join("");
      return;
    }

    if (toggleBtn) {
      toggleBtn.classList.remove("primary");
      toggleBtn.setAttribute("data-act", "toggle");
      toggleBtn.textContent = paused ? "▶" : "⏸";
      toggleBtn.title = paused ? L.play : L.pause;
    }

    const step = steps[stepIdx];
    if (step) {
      const content = getStepContent(step);
      pill.textContent = `${stepIdx + 1}/${steps.length}`;
      titleEl.textContent = content.title;
      bodyEl.textContent = content.text;
    }
    if (typeof statusLabel === "string") setStatusText(statusLabel);

    segsEl.style.gridTemplateColumns = `repeat(${Math.max(1, steps.length)}, 1fr)`;
    segsEl.innerHTML = steps
      .map((_, i) => {
        const cls = i < stepIdx ? "done" : i === stepIdx ? "active" : "";
        return `<button type="button" class="wt-td-seg ${cls}" data-seg="${i}" aria-label="Step ${i + 1}"></button>`;
      })
      .join("");
  }

  function scheduleAdvance(myToken, delayMs) {
    clearTimers();
    fallbackTimer = setTimeout(() => {
      if (!active || paused || playToken !== myToken) return;
      advanceOrFinish();
    }, delayMs);
  }

  function advanceOrFinish() {
    const steps = (tourData && tourData.steps) || [];
    if (stepIdx + 1 < steps.length) {
      playStep(stepIdx + 1);
    } else {
      finished = true;
      paused = false;
      stopAudioNow();
      clearTimers();
      duckRadio(false);
      renderDock("");
      updateFab();
    }
  }

  async function playStep(idx) {
    if (!tourData || !tourData.steps || !tourData.steps.length) return;
    const steps = tourData.steps;
    stepIdx = Math.max(0, Math.min(idx, steps.length - 1));
    active = true;
    paused = false;
    finished = false;
    const myToken = ++playToken;

    clearTimers();
    stopAudioNow();

    const step = steps[stepIdx];
    const { text } = getStepContent(step);
    const L = T();

    runStepAction(step);
    updateFab();
    renderDock(muted ? L.readAlong : L.loading);

    const readMs = Math.max(7800, Math.min(18000, text.length * 54));

    if (muted) {
      scheduleAdvance(myToken, readMs);
      return;
    }

    duckRadio(true);
    prefetchNext(stepIdx);

    const url = await fetchTourAudioUrl(stepIdx);
    if (!active || paused || playToken !== myToken) return;

    if (!url) {
      setStatusText(L.fallback);
      scheduleAdvance(myToken, readMs);
      return;
    }

    try {
      const a = ensureAudioEl();
      a.src = url;
      a.currentTime = 0;
      setStatusText("● " + L.studioHd);
      a.onended = () => {
        if (!active || paused || playToken !== myToken) return;
        nextStepTimer = setTimeout(() => {
          if (!active || paused || playToken !== myToken) return;
          advanceOrFinish();
        }, 950);
      };
      a.onerror = () => {
        if (!active || paused || playToken !== myToken) return;
        setStatusText(L.fallback);
        scheduleAdvance(myToken, readMs);
      };
      const p = a.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (!active || paused || playToken !== myToken) return;
          setStatusText(L.fallback);
          scheduleAdvance(myToken, readMs);
        });
      }
    } catch (_) {
      setStatusText(L.fallback);
      scheduleAdvance(myToken, readMs);
    }
  }

  function startTour(fromStep) {
    if (!tourData || !tourData.steps || !tourData.steps.length) return;
    unlockAudioSync();
    playStep(typeof fromStep === "number" ? fromStep : 0);
  }

  function stopTour() {
    playToken++;
    active = false;
    paused = false;
    finished = false;
    clearTimers();
    stopAudioNow();
    duckRadio(false);
    if (dockEl) {
      dockEl.classList.remove("open", "paused");
      notifyLayoutResize();
    }
    updateFab();
  }

  function togglePause() {
    if (!active || finished) return;
    const L = T();
    if (!paused) {
      paused = true;
      clearTimers();
      try { if (audioEl && !audioEl.paused) audioEl.pause(); } catch (_) {}
      duckRadio(false);
      renderDock(L.paused);
    } else {
      paused = false;
      if (!muted && audioEl && audioEl.src && audioEl.src !== SILENT_WAV && audioEl.currentTime > 0 && !audioEl.ended) {
        duckRadio(true);
        renderDock("● " + L.studioHd);
        const p = audioEl.play();
        if (p && typeof p.catch === "function") p.catch(() => playStep(stepIdx));
      } else {
        playStep(stepIdx);
      }
    }
  }

  function toggleMute() {
    muted = !muted;
    if (active && !finished) {
      if (muted) {
        stopAudioNow();
        duckRadio(false);
        playStep(stepIdx);
      } else {
        unlockAudioSync();
        playStep(stepIdx);
      }
    } else if (dockEl) {
      renderDock();
    }
  }

  function nextStep() {
    if (!active) return startTour(0);
    if (finished) return startTour(0);
    const steps = (tourData && tourData.steps) || [];
    if (stepIdx + 1 < steps.length) playStep(stepIdx + 1);
    else advanceOrFinish();
  }

  function prevStep() {
    if (!active) return startTour(0);
    playStep(Math.max(0, stepIdx - 1));
  }

  async function boot() {
    injectStyles();
    try {
      let res = await fetch(DATA_URL, { cache: "default" });
      if (!res.ok) return;
      let allTours = await res.json();
      tourData = allTours && allTours[FILE];
      if (!tourData || !Array.isArray(tourData.steps) || !tourData.steps.length) {
        // Retry bypassing HTTP cache once in case a newly shipped lab isn't in a cached tour JSON
        res = await fetch(DATA_URL, { cache: "reload" });
        if (!res.ok) return;
        allTours = await res.json();
        tourData = allTours && allTours[FILE];
      }
      if (!tourData || !Array.isArray(tourData.steps) || !tourData.steps.length) return;
    } catch (_) {
      return;
    }

    mountFab();

    function syncUnifiedDockFlag() {
      const hasParentDock = window.parent && window.parent !== window;
      const hasLocalDock = Boolean(document.getElementById("wt-mobile-dock"));
      document.body.classList.toggle("wt-has-unified-dock", hasParentDock || hasLocalDock);
    }
    syncUnifiedDockFlag();
    setTimeout(syncUnifiedDockFlag, 700);

    window.addEventListener("message", (ev) => {
      if (ev.data && ev.data.type === "wt:start-tour") {
        startTour(0);
      }
    });

    window.addEventListener("watertech:langchange", () => {
      updateFab();
      if (active) {
        if (finished) renderDock("");
        else playStep(stepIdx);
      }
    });

    window.addEventListener("beforeunload", () => {
      if (active) duckRadio(false);
    });
  }

  window.WaterTechTour = {
    start: (idx) => startTour(idx),
    stop: stopTour,
    next: nextStep,
    prev: prevStep,
    isActive: () => active,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
