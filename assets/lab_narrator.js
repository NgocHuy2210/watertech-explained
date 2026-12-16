/**
 * WaterTech Explained — Interactive 60s Guided Lab Tour & Studio Neural Voice Narrator
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Works in BOTH standalone lab pages and ?embed=1 iframes (including 3D WebGL lab).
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
  const DATA_URL = "../assets/lab_tours.json?v=1";
  const SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  const UI = {
    vi: {
      btn: "Thuyết minh 60s",
      btnShort: "60s",
      btnPlaying: "Đang thuyết minh",
      btnTitle: "Xem thuyết minh tương tác 60 giây — tự động chạy mô phỏng và giải thích từng kịch bản",
      nudge: "Mới vào? Bấm xem thuyết minh 60s (tự chạy mô phỏng)",
      kicker: "THUYẾT MINH TƯƠNG TÁC · 60S",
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
    },
    en: {
      btn: "60s Tour",
      btnShort: "60s",
      btnPlaying: "Tour Active",
      btnTitle: "Start a 60-second narrated interactive walkthrough with live auto-demo",
      nudge: "New here? Tap for a 60s narrated walkthrough",
      kicker: "INTERACTIVE LAB TOUR · 60S",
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
    },
    es: {
      btn: "Tour 60s",
      btnShort: "60s",
      btnPlaying: "En curso",
      btnTitle: "Inicia un recorrido interactivo narrado de 60 segundos con demostración en vivo",
      nudge: "¿Primera visita? Pulsa para ver el recorrido guiado de 60s",
      kicker: "RECORRIDO INTERACTIVO · 60S",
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
    },
    ja: {
      btn: "60秒ガイド",
      btnShort: "60s",
      btnPlaying: "ガイド中",
      btnTitle: "自動デモ付きの60秒音声ガイドを開始します",
      nudge: "初めての方へ：60秒の音声ガイドで仕組みを確認",
      kicker: "インタラクティブ解説 · 60S",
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
    },
    zh: {
      btn: "60秒导览",
      btnShort: "60s",
      btnPlaying: "导览中",
      btnTitle: "启动带实时自动演示的60秒语音互动导览",
      nudge: "初次访问？点击观看60秒互动语音导览",
      kicker: "互动实验室导览 · 60S",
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
    },
  };

  function getLang() {
    try {
      const l = (window.WaterTechI18n && window.WaterTechI18n.getLang && window.WaterTechI18n.getLang()) ||
        localStorage.getItem("watertech_lang") || "en";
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
    .wt-tour-trigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 28px;
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(16, 185, 129, 0.55);
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(56, 189, 248, 0.18));
      color: #a7f3d0;
      font: 700 11.5px/1 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.14s ease, box-shadow 0.18s ease, background 0.18s ease;
      position: relative;
      flex: 0 0 auto;
    }
    .wt-tour-trigger:hover {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.34), rgba(56, 189, 248, 0.28));
      box-shadow: 0 0 14px rgba(16, 185, 129, 0.35);
      transform: translateY(-0.5px);
    }
    .wt-tour-trigger.active {
      background: linear-gradient(135deg, #10b981, #0284c7);
      border-color: #34d399;
      color: #ffffff;
      box-shadow: 0 0 16px rgba(16, 185, 129, 0.45);
    }
    .wt-tour-trigger.wt-tour-float {
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 99940;
      height: 34px;
      padding: 0 13px;
      font-size: 12.5px;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 8px 22px rgba(2, 6, 23, 0.45);
    }
    html[data-wt-mode="light"] .wt-tour-trigger {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(2, 132, 199, 0.12));
      border-color: rgba(5, 150, 105, 0.55);
      color: #065f46;
    }
    html[data-wt-mode="light"] .wt-tour-trigger:hover {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.24), rgba(2, 132, 199, 0.20));
    }
    html[data-wt-mode="light"] .wt-tour-trigger.active {
      background: linear-gradient(135deg, #059669, #0284c7);
      color: #ffffff;
    }
    .wt-tour-nudge {
      position: fixed;
      z-index: 99950;
      max-width: 260px;
      padding: 8px 11px;
      border-radius: 10px;
      background: var(--card, #0a1829);
      color: var(--fg, #eaf4fc);
      border: 1px solid rgba(16, 185, 129, 0.6);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.48);
      font: 600 12px/1.38 system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      animation: wtTourFadeIn 0.28s ease;
    }
    html[data-wt-mode="light"] .wt-tour-nudge {
      background: #ffffff;
      color: #0f172a;
      border-color: #059669;
      box-shadow: 0 10px 26px rgba(15, 23, 42, 0.16);
    }
    .wt-tour-nudge-x {
      background: transparent;
      border: none;
      color: var(--muted, #8fb1cc);
      font-size: 13px;
      cursor: pointer;
      padding: 0 2px;
      line-height: 1;
    }
    @keyframes wtTourFadeIn {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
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

    /* Bottom-docked Interactive Subtitle & Transport Bar */
    #wt-tour-dock {
      position: fixed;
      left: 50%;
      bottom: max(12px, env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      width: min(620px, calc(100vw - 20px));
      z-index: 99975;
      background: rgba(8, 21, 38, 0.95);
      color: var(--fg, #eaf4fc);
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 14px;
      padding: 10px 13px 11px;
      box-shadow: 0 16px 40px rgba(2, 6, 23, 0.62);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      display: none;
      box-sizing: border-box;
    }
    #wt-tour-dock.open {
      display: block;
      animation: wtTourDockUp 0.22s ease;
    }
    body.wt-ci-fs-active #wt-tour-dock {
      bottom: max(66px, calc(env(safe-area-inset-bottom, 0px) + 60px));
    }
    html[data-wt-mode="light"] #wt-tour-dock {
      background: rgba(255, 255, 255, 0.97);
      color: #0f172a;
      border-color: rgba(2, 132, 199, 0.42);
      box-shadow: 0 14px 36px rgba(15, 23, 42, 0.18);
    }
    @keyframes wtTourDockUp {
      from { opacity: 0; transform: translate(-50%, 10px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .wt-td-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
      flex-wrap: wrap;
    }
    .wt-td-meta {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      flex: 1 1 200px;
    }
    .wt-td-pill {
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.04em;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.2);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.42);
      white-space: nowrap;
      flex: 0 0 auto;
    }
    html[data-wt-mode="light"] .wt-td-pill {
      background: rgba(5, 150, 105, 0.12);
      color: #065f46;
      border-color: rgba(5, 150, 105, 0.35);
    }
    .wt-td-title {
      font-size: 13px;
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
      gap: 4px;
      flex: 0 0 auto;
    }
    .wt-td-status {
      font-size: 10.5px;
      font-weight: 600;
      color: var(--muted, #8fb1cc);
      margin-right: 4px;
      white-space: nowrap;
    }
    html[data-wt-mode="light"] .wt-td-status {
      color: #475569;
    }
    .wt-td-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border, #1e3a5f);
      background: var(--card2, #0c1c31);
      color: var(--fg, #eaf4fc);
      font-size: 12.5px;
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
    .wt-td-btn.primary {
      background: linear-gradient(135deg, #10b981, #0284c7);
      border-color: transparent;
      color: #ffffff;
      width: auto;
      padding: 0 10px;
      font-weight: 700;
      font-size: 11.5px;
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
    html[data-wt-mode="light"] .wt-td-btn.primary {
      background: linear-gradient(135deg, #059669, #0284c7);
      color: #ffffff;
      border-color: transparent;
    }
    .wt-td-body {
      font-size: 13px;
      line-height: 1.48;
      color: var(--fg, #e2effa);
      margin-bottom: 9px;
      max-height: 82px;
      overflow-y: auto;
    }
    html[data-wt-mode="light"] .wt-td-body {
      color: #1e293b;
    }
    .wt-td-segs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .wt-td-seg {
      height: 5px;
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
      .wt-tour-trigger .wt-tour-lbl-full { display: none; }
      .wt-tour-trigger .wt-tour-lbl-short { display: inline; }
      .wt-td-status { display: none; }
      #wt-tour-dock { padding: 9px 11px 10px; }
      .wt-td-body { font-size: 12.2px; max-height: 76px; }
    }
    @media (min-width: 561px) {
      .wt-tour-trigger .wt-tour-lbl-short { display: none; }
    }
  `;

  let tourData = null;
  let triggerBtn = null;
  let nudgeEl = null;
  let dockEl = null;
  let active = false;
  let paused = false;
  let muted = false;
  let finished = false;
  let stepIdx = 0;
  let playToken = 0;
  let fallbackTimer = null;
  let nextStepTimer = null;
  let audioEl = null;
  const audioCache = new Map();
  const inflightFetch = new Map();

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
    const isVi = lang === "vi";
    return {
      title: (isVi ? step.title_vi : step.title_en) || step.title_en || step.title_vi || "",
      text: (isVi ? step.vi : step.en) || step.en || step.vi || "",
      audioLang: isVi ? "vi" : "en",
    };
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

  function updateTriggerLabel() {
    if (!triggerBtn) return;
    const L = T();
    triggerBtn.title = L.btnTitle;
    triggerBtn.classList.toggle("active", active);
    triggerBtn.innerHTML = `<span aria-hidden="true">${active ? "■" : "▶"}</span><span class="wt-tour-lbl-full">${active ? L.btnPlaying : L.btn}</span><span class="wt-tour-lbl-short">${active ? "■" : L.btnShort}</span>`;
  }

  function ensureDock() {
    if (dockEl) return dockEl;
    dockEl = document.createElement("div");
    dockEl.id = "wt-tour-dock";
    dockEl.setAttribute("role", "region");
    dockEl.setAttribute("aria-live", "polite");
    dockEl.innerHTML = `
      <div class="wt-td-top">
        <div class="wt-td-meta">
          <span class="wt-td-pill"></span>
          <span class="wt-td-title"></span>
        </div>
        <div class="wt-td-ctrls">
          <span class="wt-td-status"></span>
          <button type="button" class="wt-td-btn" data-act="prev">⏮</button>
          <button type="button" class="wt-td-btn" data-act="toggle">⏸</button>
          <button type="button" class="wt-td-btn" data-act="next">⏭</button>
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
        else if (act === "mute") toggleMute();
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
    document.body.appendChild(dockEl);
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
    d.classList.toggle("open", active);
    d.classList.toggle("paused", paused);

    const pill = d.querySelector(".wt-td-pill");
    const titleEl = d.querySelector(".wt-td-title");
    const bodyEl = d.querySelector(".wt-td-body");
    const segsEl = d.querySelector(".wt-td-segs");
    const toggleBtn = d.querySelector('[data-act="toggle"]');
    const muteBtn = d.querySelector('[data-act="mute"]');
    const prevBtn = d.querySelector('[data-act="prev"]');
    const nextBtn = d.querySelector('[data-act="next"]');
    const closeBtn = d.querySelector('[data-act="close"]');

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
      updateTriggerLabel();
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
    dismissNudge();

    const step = steps[stepIdx];
    const { text } = getStepContent(step);
    const L = T();

    runStepAction(step);
    updateTriggerLabel();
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
    if (dockEl) dockEl.classList.remove("open", "paused");
    updateTriggerLabel();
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

  function dismissNudge() {
    if (nudgeEl) {
      nudgeEl.remove();
      nudgeEl = null;
    }
    try { sessionStorage.setItem("wt_tour_nudge_seen", "1"); } catch (_) {}
  }

  function maybeShowFirstVisitNudge() {
    if (!triggerBtn || active) return;
    try {
      if (sessionStorage.getItem("wt_tour_nudge_seen") === "1") return;
    } catch (_) {}

    setTimeout(() => {
      if (!triggerBtn || active || !document.body.contains(triggerBtn)) return;
      const rect = triggerBtn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      nudgeEl = document.createElement("div");
      nudgeEl.className = "wt-tour-nudge";
      const top = Math.min(window.innerHeight - 70, rect.bottom + 8);
      const left = Math.max(10, Math.min(window.innerWidth - 272, rect.left - 40));
      nudgeEl.style.top = `${top}px`;
      nudgeEl.style.left = `${left}px`;
      nudgeEl.innerHTML = `<span>🎧</span><span>${T().nudge}</span><button type="button" class="wt-tour-nudge-x" aria-label="Close">✕</button>`;
      nudgeEl.addEventListener("click", (e) => {
        if (e.target.closest(".wt-tour-nudge-x")) {
          dismissNudge();
          return;
        }
        dismissNudge();
        startTour(0);
      });
      document.body.appendChild(nudgeEl);
      try { sessionStorage.setItem("wt_tour_nudge_seen", "1"); } catch (_) {}
      setTimeout(() => dismissNudge(), 7500);
    }, 1100);
  }

  function mountTriggerButton() {
    if (triggerBtn && document.body.contains(triggerBtn)) return true;

    const bar = document.querySelector(".wt-ci-bar");
    triggerBtn = document.createElement("button");
    triggerBtn.type = "button";
    triggerBtn.className = "wt-tour-trigger";
    triggerBtn.addEventListener("click", () => {
      if (active) stopTour();
      else startTour(0);
    });
    updateTriggerLabel();

    if (bar) {
      const inspectBtn = bar.querySelector('[data-act="inspect"]');
      if (inspectBtn) {
        bar.insertBefore(triggerBtn, inspectBtn);
      } else {
        bar.appendChild(triggerBtn);
      }
      maybeShowFirstVisitNudge();
      return true;
    }

    // 3D WebGL lab or labs without .wt-ci-bar: mount a neat floating pill top-left
    if (FILE === "monolithic_plant_3d.html") {
      triggerBtn.classList.add("wt-tour-float");
      document.body.appendChild(triggerBtn);
      maybeShowFirstVisitNudge();
      return true;
    }
    return false;
  }

  function waitAndMountTrigger() {
    if (mountTriggerButton()) return;
    let mounted = false;
    const obs = new MutationObserver(() => {
      if (!mounted && document.querySelector(".wt-ci-bar")) {
        mounted = mountTriggerButton();
        if (mounted) obs.disconnect();
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => {
      obs.disconnect();
      if (!mounted && (!triggerBtn || !document.body.contains(triggerBtn))) {
        triggerBtn = document.createElement("button");
        triggerBtn.type = "button";
        triggerBtn.className = "wt-tour-trigger wt-tour-float";
        triggerBtn.addEventListener("click", () => {
          if (active) stopTour();
          else startTour(0);
        });
        updateTriggerLabel();
        document.body.appendChild(triggerBtn);
        maybeShowFirstVisitNudge();
      }
    }, 1400);
  }

  async function boot() {
    injectStyles();
    try {
      const res = await fetch(DATA_URL, { cache: "force-cache" });
      if (!res.ok) return;
      const allTours = await res.json();
      tourData = allTours && allTours[FILE];
      if (!tourData || !Array.isArray(tourData.steps) || !tourData.steps.length) return;
    } catch (_) {
      return;
    }

    waitAndMountTrigger();

    window.addEventListener("watertech:langchange", () => {
      updateTriggerLabel();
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
