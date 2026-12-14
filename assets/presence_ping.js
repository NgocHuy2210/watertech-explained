/**
 * WaterTech Explained — Silent Real-Time Presence Heartbeat (Zero Public UI)
 * - Reports anonymous tab presence + optional VIP key verification to the
 *   existing `watertech-chat` Cloudflare Worker so the owner can check live
 *   online visitors & VIP members privately via Telegram `/online`.
 * - Auto-disabled during headless video capture (?capture=1), file://,
 *   embedded iframes (window.self !== window.top), and localhost tests.
 * - Zero DOM mutations, zero visible badges, zero console noise.
 */
(function () {
  if (
    location.search.includes("capture=1") ||
    location.protocol === "file:" ||
    window.self !== window.top
  ) {
    return;
  }

  const host = (location.hostname || "").toLowerCase();
  if (
    (host === "127.0.0.1" || host === "localhost" || host === "[::1]") &&
    !window.__WT_PRESENCE_TEST__
  ) {
    return;
  }

  if (window.__WT_PRESENCE_ACTIVE__) return;
  window.__WT_PRESENCE_ACTIVE__ = true;

  const BASE_ENDPOINT = (
    window.WATERTECH_CHAT_ENDPOINT ||
    "https://watertech-chat.wonderful19922.workers.dev"
  ).replace(/\/+$/, "");
  const PRESENCE_URL = `${BASE_ENDPOINT}/presence`;

  const PING_INTERVAL_MS = 60_000;
  const MIN_EVENT_GAP_MS = 2_500;
  const SID_KEY = "wt_presence_sid";
  const KEY_STORAGE = "wt_pro_key";
  const DEVICE_STORAGE = "wt_device_id";

  function makeId(prefix) {
    try {
      if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
      }
    } catch (_) {}
    return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
  }

  function getSessionId() {
    try {
      let sid = (sessionStorage.getItem(SID_KEY) || "").trim();
      if (!sid || sid.length < 8) {
        sid = makeId("s");
        sessionStorage.setItem(SID_KEY, sid);
      }
      return sid;
    } catch (_) {
      return makeId("s");
    }
  }

  function getDeviceId() {
    try {
      let did = (localStorage.getItem(DEVICE_STORAGE) || "").trim();
      if (!did || did.length < 8) {
        did = makeId("d");
        localStorage.setItem(DEVICE_STORAGE, did);
      }
      return did.slice(0, 48);
    } catch (_) {
      return "";
    }
  }

  function getLang() {
    try {
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        return window.WaterTechI18n.getLang();
      }
      return (localStorage.getItem("wt_lang") || "en").slice(0, 8);
    } catch (_) {
      return "en";
    }
  }

  function getProKey() {
    try {
      return (localStorage.getItem(KEY_STORAGE) || "").trim().slice(0, 96);
    } catch (_) {
      return "";
    }
  }

  function detectInitialPage() {
    const p = location.pathname || "/";
    if (p.includes("/simulations/")) {
      const m = p.match(/\/simulations\/([a-z0-9_.-]+\.html)/i);
      return m ? m[1] : "simulation";
    }
    const labParam = new URLSearchParams(location.search).get("lab");
    if (labParam && /^[a-z0-9_.-]+\.html$/i.test(labParam)) {
      return labParam;
    }
    return "index.html";
  }

  const sid = getSessionId();
  let currentPage = detectInitialPage();
  let lastPingAt = 0;
  let timer = null;
  let disabledByServer = false;
  let pendingTrigger = null;

  function buildPayload(offline) {
    const payload = {
      action: "presence",
      sid,
      did: getDeviceId(),
      page: currentPage,
      lang: getLang(),
      offline: Boolean(offline),
    };
    const pk = getProKey();
    if (pk) payload.pro_key = pk;
    return payload;
  }

  async function sendPing(force) {
    if (disabledByServer) return;
    if (document.visibilityState !== "visible") return;
    const now = Date.now();
    if (!force && now - lastPingAt < MIN_EVENT_GAP_MS) return;
    lastPingAt = now;

    try {
      const res = await fetch(PRESENCE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload(false)),
        keepalive: true,
        mode: "cors",
        credentials: "omit",
      });
      // Gracefully stop pinging for this session if Worker hasn't deployed /presence yet
      if (res.status === 404 || res.status === 405 || res.status === 501) {
        disabledByServer = true;
        stopTimer();
      }
    } catch (_) {
      // Silent network failure (offline / adblocker / transient DNS)
    }
  }

  function sendOfflineBeacon() {
    if (disabledByServer) return;
    try {
      const body = JSON.stringify(buildPayload(true));
      if (navigator.sendBeacon) {
        // Use text/plain Blob so sendBeacon skips CORS preflight on page unload
        const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
        navigator.sendBeacon(PRESENCE_URL, blob);
      } else {
        fetch(PRESENCE_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body,
          keepalive: true,
          mode: "cors",
          credentials: "omit",
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function scheduleEventPing() {
    if (disabledByServer || document.visibilityState !== "visible") return;
    if (pendingTrigger) clearTimeout(pendingTrigger);
    pendingTrigger = setTimeout(() => {
      pendingTrigger = null;
      sendPing(false);
    }, 600);
  }

  function startTimer() {
    if (timer || disabledByServer) return;
    timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        sendPing(true);
      }
    }, PING_INTERVAL_MS);
  }

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  window.addEventListener("watertech:labchange", (ev) => {
    const d = ev && ev.detail;
    if (!d) return;
    const nextPage = d.open && d.file ? String(d.file).slice(0, 64) : "index.html";
    if (nextPage !== currentPage) {
      currentPage = nextPage;
      scheduleEventPing();
    }
  });

  window.addEventListener("watertech:vipchange", () => {
    scheduleEventPing();
  });

  window.addEventListener("watertech:langchange", () => {
    scheduleEventPing();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      startTimer();
      if (Date.now() - lastPingAt > 15_000) {
        sendPing(false);
      }
    } else {
      stopTimer();
    }
  });

  window.addEventListener("pagehide", sendOfflineBeacon);

  // Defer initial ping slightly so it never competes with LCP or initial canvas draw
  setTimeout(() => {
    if (document.visibilityState === "visible") {
      sendPing(true);
      startTimer();
    }
  }, 1500);
})();
