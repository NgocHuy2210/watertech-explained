/* WaterTech Explained — Opt-In Field Engineer Controls + State Persistence v2
 * Loaded by every interactive lab (skipped in ?capture=1 broadcast renders).
 * - Always persists range/number/select/checkbox values across backgrounding/WebView reload.
 * - Renders −/+ glove steppers & larger touch targets ONLY when Field Engineer Mode is ON
 *   (localStorage["wt_field_mode_v1"] === "1", synced live via postMessage / storage event).
 */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (/\bcapture=1\b/.test(location.search || "")) return;
  if (!document.body || document.body.classList.contains("capture-mode")) return;

  var STORE_PREFIX = "wt_lab_state_v1:";
  var FIELD_MODE_KEY = "wt_field_mode_v1";
  var storeKey = STORE_PREFIX + (location.pathname || "/");
  var restoreTimer = null;
  var saveTimer = null;

  function isFieldMode() {
    try {
      return localStorage.getItem(FIELD_MODE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function applyFieldModeClass(enabled) {
    if (!document.body) return;
    var on = Boolean(enabled);
    document.body.classList.toggle("wt-field-mode", on);
    if (document.documentElement) {
      document.documentElement.setAttribute("data-wt-field-mode", on ? "on" : "off");
    }
  }

  function setFieldMode(enabled) {
    var on = Boolean(enabled);
    try { localStorage.setItem(FIELD_MODE_KEY, on ? "1" : "0"); } catch (_) {}
    applyFieldModeClass(on);
    try {
      window.dispatchEvent(new CustomEvent("wt:field-mode", { detail: { enabled: on } }));
    } catch (_) {}
    try { window.dispatchEvent(new Event("resize")); } catch (_) {}
  }

  function emit(el) {
    try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (_) {}
    try { el.dispatchEvent(new Event("change", { bubbles: true })); } catch (_) {}
  }

  function roundVal(v, step) {
    var decimals = 0;
    var s = String(step);
    if (s.indexOf(".") !== -1) decimals = Math.min(6, s.split(".")[1].replace(/0+$/, "").length);
    var p = Math.pow(10, decimals);
    return Math.round(v * p) / p;
  }

  function makeStepButton(label, title) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "wt-glove-step";
    b.textContent = label;
    b.setAttribute("aria-label", title);
    b.title = title;
    return b;
  }

  function enhanceRange(inp) {
    if (!inp || inp.dataset.wtGlove === "1") return;
    if (inp.closest(".capture-only")) return;
    if (
      inp.hasAttribute("data-no-glove") ||
      inp.classList.contains("wt-ci-slider") ||
      inp.classList.contains("wt-no-glove") ||
      inp.closest(".wt-ci-bar, #wt-3d-studio-bar, #wt-sim-topbar, .wt-sim-topbar, .wt-radio-pill, .wt-no-glove, [data-no-glove]")
    ) {
      inp.dataset.wtGlove = "skip";
      return;
    }
    var min = parseFloat(inp.min);
    var max = parseFloat(inp.max);
    if (!isFinite(min)) min = 0;
    if (!isFinite(max)) max = 100;
    var step = parseFloat(inp.step);
    if (!isFinite(step) || step <= 0) step = (max - min) / 20 || 1;

    inp.dataset.wtGlove = "1";
    var wrap = document.createElement("span");
    wrap.className = "wt-glove-ctl";
    if (inp.parentNode) inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);

    var minus = makeStepButton("−", "Giảm / Decrease");
    var plus = makeStepButton("+", "Tăng / Increase");
    wrap.insertBefore(minus, inp);
    wrap.appendChild(plus);

    function bump(dir) {
      var cur = parseFloat(inp.value);
      if (!isFinite(cur)) cur = min;
      var next = Math.max(min, Math.min(max, roundVal(cur + dir * step, step)));
      if (next === cur) return;
      inp.value = String(next);
      emit(inp);
    }
    minus.addEventListener("click", function (e) { e.preventDefault(); bump(-1); });
    plus.addEventListener("click", function (e) { e.preventDefault(); bump(1); });
  }

  function enhanceAll() {
    var ranges = document.querySelectorAll('input[type="range"]');
    for (var i = 0; i < ranges.length; i++) enhanceRange(ranges[i]);
  }

  function fieldId(el) {
    if (el.id) return el.id;
    var name = el.getAttribute("name");
    if (!name) return "";
    return name;
  }

  function collectState() {
    var out = {};
    var els = document.querySelectorAll("input[id], input[name], select[id], select[name]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var t = (el.type || "").toLowerCase();
      if (el.closest(".wt-glove-ctl button")) continue;
      if (el.closest(".wt-ci-bar")) continue;
      if (["button", "submit", "reset", "file", "hidden", "password", "image"].indexOf(t) >= 0) continue;
      var id = fieldId(el);
      if (!id) continue;
      if (t === "checkbox" || t === "radio") out[id] = el.checked ? 1 : 0;
      else out[id] = el.value;
    }
    return out;
  }

  function saveState() {
    try {
      localStorage.setItem(storeKey, JSON.stringify({
        v: 1,
        saved_at: Date.now(),
        fields: collectState()
      }));
    } catch (_) {}
  }

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveState, 250);
  }

  function restoreState() {
    var raw = null;
    try { raw = localStorage.getItem(storeKey); } catch (_) {}
    if (!raw) return false;
    var data = null;
    try { data = JSON.parse(raw); } catch (_) { return false; }
    var fields = data && data.fields;
    if (!fields || typeof fields !== "object") return false;
    var changed = 0;
    Object.keys(fields).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) {
        var sameName = document.getElementsByName(id);
        if (sameName && sameName.length === 1 && sameName[0].id === "") el = sameName[0];
      }
      if (!el) return;
      var t = (el.type || "").toLowerCase();
      if (["button", "submit", "reset", "file", "hidden", "password", "image"].indexOf(t) >= 0) return;
      if (t === "checkbox" || t === "radio") {
        var want = Boolean(fields[id]);
        if (el.checked !== want) { el.checked = want; changed++; emit(el); }
        return;
      }
      var val = String(fields[id]);
      if (el.value !== val) {
        el.value = val;
        changed++;
        emit(el);
      }
    });
    if (changed > 0) {
      try { window.dispatchEvent(new Event("resize")); } catch (_) {}
    }
    return changed > 0;
  }

  function resetState() {
    try { localStorage.removeItem(storeKey); } catch (_) {}
  }

  function init() {
    if (document.body.classList.contains("capture-mode")) return;
    applyFieldModeClass(isFieldMode());
    enhanceAll();
    restoreState();
    // Some labs attach handlers after DOMContentLoaded; re-apply once shortly after boot.
    if (restoreTimer) clearTimeout(restoreTimer);
    restoreTimer = setTimeout(function () {
      applyFieldModeClass(isFieldMode());
      enhanceAll();
      restoreState();
    }, 180);

    window.addEventListener("storage", function (ev) {
      if (ev && ev.key === FIELD_MODE_KEY) applyFieldModeClass(ev.newValue === "1");
    });
    window.addEventListener("message", function (ev) {
      var d = ev && ev.data;
      if (d && d.type === "wt:field-mode") {
        applyFieldModeClass(Boolean(d.enabled));
        try { window.dispatchEvent(new Event("resize")); } catch (_) {}
      }
    });

    document.addEventListener("input", scheduleSave, true);
    document.addEventListener("change", scheduleSave, true);
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.classList && (t.classList.contains("wt-glove-step") || t.tagName === "BUTTON")) scheduleSave();
    }, true);
    window.addEventListener("pagehide", saveState);
    window.addEventListener("beforeunload", saveState);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") saveState();
    });
    // Observe dynamically created sliders (e.g., tab switches in custom builder)
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () { enhanceAll(); });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    // Standalone direct-landed lab CTA -> /app (strictly skipped inside ?embed=1 iframe, ?capture=1, native app, or file://)
    mountStandaloneLabAppLink();
  }

  function mountStandaloneLabAppLink() {
    try {
      if (window.self !== window.top) return;
      if (/\b(?:embed|capture)=1\b/.test(location.search || "")) return;
      if (!location.protocol.startsWith("http")) return;
      if (window.__TAURI__ || window.__TAURI_INTERNALS__ || document.body.classList.contains("wt-native-app")) return;
      if (document.getElementById("wt-lab-app-cta")) return;

      var LABELS = {
        vi: "📱 Mở trong App Offline",
        en: "📱 Offline App",
        es: "📱 App Offline",
        ja: "📱 オフラインアプリ",
        zh: "📱 离线应用",
        ar: "📱 تطبيق أوفلاين"
      };
      var lang = (window.WaterTechI18n && window.WaterTechI18n.getLang && window.WaterTechI18n.getLang())
        || localStorage.getItem("wt_lang")
        || (document.documentElement.lang || "en").slice(0, 2);
      var a = document.createElement("a");
      a.id = "wt-lab-app-cta";
      a.href = "../app.html?utm_source=lab&utm_medium=cta&utm_campaign=operator_launch_2027_01&utm_content=sim_header";
      a.textContent = LABELS[lang] || LABELS.en;
      a.style.cssText = "display:inline-flex;align-items:center;gap:4px;margin-inline-start:10px;padding:3px 9px;border-radius:999px;background:rgba(5,150,105,0.14);border:1px solid rgba(16,185,129,0.45);color:#059669;font:700 11px/1.25 system-ui,-apple-system,sans-serif;text-decoration:none;letter-spacing:0;text-transform:none;white-space:nowrap;flex-shrink:0;";
      if (document.documentElement.getAttribute("data-wt-mode") === "dark") {
        a.style.color = "#34d399";
      }
      a.addEventListener("click", function () {
        try {
          if (window.goatcounter && typeof window.goatcounter.count === "function") {
            window.goatcounter.count({ path: "page-cta-app", title: "page-cta-app", event: true });
          }
        } catch (_) {}
      });
      window.addEventListener("watertech:langchange", function (ev) {
        var nl = (ev && ev.detail && ev.detail.lang) || localStorage.getItem("wt_lang") || "en";
        a.textContent = LABELS[nl] || LABELS.en;
      });

      var host = document.querySelector(".brand-row") || document.querySelector(".header") || document.querySelector("header");
      if (host) {
        host.appendChild(a);
      }
    } catch (_) {}
  }

  window.WaterTechGlove = {
    save: saveState,
    restore: restoreState,
    reset: resetState,
    enhance: enhanceAll,
    isFieldMode: isFieldMode,
    setFieldMode: setFieldMode,
    key: storeKey
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
