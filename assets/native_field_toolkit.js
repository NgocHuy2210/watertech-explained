/**
 * WaterTech Explained — Native Field Engineer Toolkit (v1.9.0 · Nhóm 2)
 * Hardware-accelerated field instrumentation for Android & iOS Tauri v2:
 *   1. Site Camera + GPS/Timestamp Engineering Watermark + Gemini AI Vision Diagnosis + A4 PDF Report Export
 *   2. Blower Room Noise Meter (Native Android AudioRecord dB SPL vs. QCVN 26:2010 & OSHA 85 dBA)
 *   3. Inclinometer & Bubble Level (Native Android Gravity/Accelerometer vs. Weir ±0.25° & TCVN 7957 Pipe Slopes)
 *   4. Background SV30 Timer (30m/120m) + Quick SVI Calculator + Offline Field Log Vault
 */
(function () {
  if (window.__WT_FIELD_TOOLKIT_INIT__) return;
  window.__WT_FIELD_TOOLKIT_INIT__ = true;

  var isIframe = false;
  try { isIframe = window.self !== window.top; } catch (_) { isIframe = true; }
  if (isIframe) return; // Mount strictly in top-level app shell

  var LOGS_KEY = "wt_field_logs_v1";
  var PLANT_KEY = "wt_field_plant_v1";
  var NOISE_OFFSET_KEY = "wt_noise_offset_db_v1";
  var API_URL = "https://api.watertechexplained.tech";

  var state = {
    open: false,
    tab: "camera",
    plantName: "",
    category: "sv30",
    note: "",
    gps: null,
    gpsStatus: "",
    rawPhotoUrl: "",
    stampedPhotoUrl: "",
    photos: [],
    activePhotoIdx: 0,
    triageResult: null,
    triageHistory: [],
    triageAnswers: {},
    triageExtraNote: "",
    diagnosis: "",
    diagnosisProvider: "",
    diagnosisBusy: false,
    attachedNoise: null,
    attachedSlope: null,
    // Noise meter state
    noiseRunning: false,
    noiseHeld: false,
    noiseDb: null,
    noiseMin: null,
    noiseMax: null,
    noiseAvg: null,
    noiseOffset: 0,
    noiseLastWarnMs: 0,
    // Inclinometer state
    slopeRunning: false,
    slopeHeld: false,
    slopeMode: "weir", // weir | pipe
    pipeDn: "DN200",
    pitch: 0,
    roll: 0,
    tilt: 0,
    slopePct: 0,
    zeroed: false,
    slopeWasLevel: false,
    // Quick SVI calc
    sv30Input: 350,
    mlssInput: 3000,
    // Stage 1 (v2.2.0) Offline Edge Vision + 0-KB Optical SV30 Caliper
    caliperOpen: false,
    caliperTop: 0.18,      // 1000 mL top meniscus (fraction 0..1 of image height)
    caliperSludge: 0.54,   // Sludge interface line
    caliperBot: 0.86,      // 0 mL cylinder bottom
    caliperSv30: 471,
    caliperOptical: null,
    offlineVisionLast: null
  };

  try {
    state.plantName = localStorage.getItem(PLANT_KEY) || "";
    var savedOff = parseFloat(localStorage.getItem(NOISE_OFFSET_KEY) || "0");
    if (isFinite(savedOff)) state.noiseOffset = Math.max(-15, Math.min(15, savedOff));
    var savedSv30 = parseFloat(localStorage.getItem("wt_sv30_input_v1") || "");
    if (isFinite(savedSv30)) state.sv30Input = Math.max(1, Math.min(1000, savedSv30));
    var savedMlss = parseFloat(localStorage.getItem("wt_mlss_input_v1") || "");
    if (isFinite(savedMlss)) state.mlssInput = Math.max(200, Math.min(15000, savedMlss));
    var savedUc = JSON.parse(localStorage.getItem("wt_uc_state_v1") || "null");
    if (savedUc && isFinite(savedUc.q) && savedUc.q >= 0 && isFinite(savedUc.c) && savedUc.c >= 0) {
      state.ucFlow = savedUc.q; state.ucUnit = savedUc.u || "m3d"; state.ucConc = savedUc.c;
    }
  } catch (_) {}

  function isVi() {
    try {
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        return String(window.WaterTechI18n.getLang() || "").toLowerCase().startsWith("vi");
      }
      return String(localStorage.getItem("wt_lang") || document.documentElement.lang || "vi").toLowerCase().startsWith("vi");
    } catch (_) {
      return true;
    }
  }

  function getLangCode() {
    try {
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        return String(window.WaterTechI18n.getLang() || "vi").toLowerCase().slice(0, 2);
      }
      return String(localStorage.getItem("wt_lang") || document.documentElement.lang || "vi").toLowerCase().slice(0, 2);
    } catch (_) {
      return "vi";
    }
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTimestamp(d) {
    var dt = d instanceof Date ? d : new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    return dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate()) +
      " " + p(dt.getHours()) + ":" + p(dt.getMinutes()) + ":" + p(dt.getSeconds());
  }

  function formatGpsLine(gps) {
    if (!gps || !gps.ok) return isVi() ? "Chưa có GPS" : "No GPS fix";
    var lat = Number(gps.lat || 0).toFixed(5);
    var lon = Number(gps.lon || 0).toFixed(5);
    var acc = gps.accuracy ? (" (±" + Math.round(Number(gps.accuracy)) + "m)") : "";
    return lat + ", " + lon + acc;
  }

  function getSensorSummaryText() {
    var parts = [];
    if (state.attachedNoise && isFinite(state.attachedNoise.db)) {
      parts.push("Noise " + state.attachedNoise.db.toFixed(1) + " dB (Max " + state.attachedNoise.max.toFixed(1) + " dB)");
    }
    if (state.attachedSlope && isFinite(state.attachedSlope.tilt)) {
      parts.push("Tilt " + state.attachedSlope.tilt.toFixed(2) + "° (" + state.attachedSlope.slopePct.toFixed(2) + "%)");
    }
    return parts.join(" | ");
  }

  function getCategoryLabel(cat, vi) {
    var map = {
      sv30: vi ? "🧪 Ống đong SV30" : "🧪 SV30 Jar",
      foam: vi ? "🫧 Bọt / Bùn nổi" : "🫧 Foam / Bulking",
      equipment: vi ? "⚙️ Thiết bị / MCC" : "⚙️ Equipment / MCC",
      site: vi ? "🏗️ Khảo sát mặt bằng" : "🏗️ Site Survey"
    };
    return map[cat] || map.sv30;
  }

  function loadLogs() {
    try {
      var arr = JSON.parse(localStorage.getItem(LOGS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveLogs(arr) {
    var list = Array.isArray(arr) ? arr.slice(0, 200) : [];
    while (list.length > 0) {
      try {
        localStorage.setItem(LOGS_KEY, JSON.stringify(list));
        return true;
      } catch (_) {
        list.pop();
      }
    }
    return false;
  }

  function haptic(kind) {
    try {
      if (window.WaterTechNative && typeof window.WaterTechNative.vibratePattern === "function") {
        window.WaterTechNative.vibratePattern(kind || "tick");
      } else if (window.WaterTechNative && typeof window.WaterTechNative.vibrate === "function") {
        window.WaterTechNative.vibrate(kind === "warn" ? 45 : 18);
      }
    } catch (_) {}
  }

  /* ── GPS Acquisition ── */
  function refreshGps() {
    var vi = isVi();
    state.gpsStatus = vi ? "⏳ Đang lấy tọa độ GPS..." : "⏳ Acquiring GPS fix...";
    updateGpsChip();
    if (window.WaterTechNative && window.WaterTechNative.isAvailable() && typeof window.WaterTechNative.requestGpsLocation === "function") {
      var res = window.WaterTechNative.requestGpsLocation();
      if (res && res.ok === false && res.error) {
        state.gpsStatus = "⚠️ " + res.error;
        updateGpsChip();
      }
      return;
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          state.gps = {
            ok: true,
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            provider: "web",
            timestamp: Date.now()
          };
          state.gpsStatus = "📍 " + formatGpsLine(state.gps);
          updateGpsChip();
          if (state.rawPhotoUrl) restampCurrentPhoto();
        },
        function (err) {
          state.gpsStatus = "⚠️ " + (err && err.message ? err.message : (vi ? "Không lấy được GPS" : "GPS unavailable"));
          updateGpsChip();
        },
        { enableHighAccuracy: true, timeout: 6000 }
      );
    } else {
      state.gpsStatus = vi ? "⚠️ Thiết bị không hỗ trợ GPS" : "⚠️ GPS unavailable";
      updateGpsChip();
    }
  }

  function updateGpsChip() {
    var el = document.getElementById("wt-ft-gps-txt");
    if (el) el.textContent = state.gps && state.gps.ok ? ("📍 " + formatGpsLine(state.gps)) : (state.gpsStatus || (isVi() ? "📍 Chưa lấy GPS" : "📍 No GPS"));
  }

  /* ── Engineering Watermark Stamping on Photo ── */
  function stampPhotoDataUrl(rawUrl, opts, cb) {
    var img = new Image();
    img.onload = function () {
      var maxW = 1280;
      var w = img.naturalWidth || img.width || 800;
      var h = img.naturalHeight || img.height || 600;
      if (w > maxW) {
        h = Math.round(h * (maxW / w));
        w = maxW;
      }
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      var ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);

      var barH = Math.max(76, Math.round(h * 0.145));
      var padX = Math.max(16, Math.round(w * 0.025));
      var grad = ctx.createLinearGradient(0, h - barH - 22, 0, h);
      grad.addColorStop(0, "rgba(4,12,24,0)");
      grad.addColorStop(0.28, "rgba(4,12,24,0.82)");
      grad.addColorStop(1, "rgba(4,12,24,0.95)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, h - barH - 22, w, barH + 22);

      // Teal left accent strip
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(padX, h - barH + 10, 4, barH - 20);

      var f1 = Math.max(15, Math.round(w * 0.021));
      var f2 = Math.max(13, Math.round(w * 0.0175));
      var plant = (opts.plantName || (isVi() ? "TRẠM XLNT HIỆN TRƯỜNG" : "WWTP FIELD SITE")).toUpperCase().slice(0, 42);
      var catLbl = getCategoryLabel(opts.category, isVi()).replace(/[^\w\sÀ-ỹ()./\-:+]/g, "").trim();
      var ts = opts.timestamp || formatTimestamp(new Date());
      var gpsTxt = opts.gps && opts.gps.ok ? ("GPS: " + formatGpsLine(opts.gps)) : "GPS: N/A";
      var sensorTxt = opts.sensorSummary ? (" · " + opts.sensorSummary) : "";

      ctx.textBaseline = "top";
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 " + f1 + "px system-ui, -apple-system, sans-serif";
      ctx.fillText("WATERTECH FIELD LOG · " + plant + " · " + catLbl, padX + 12, h - barH + 10, w - padX * 2 - 16);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = "600 " + f2 + "px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(ts + "  |  " + gpsTxt + sensorTxt, padX + 12, h - barH + 14 + f1 + 6, w - padX * 2 - 16);

      if (opts.note) {
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "500 " + Math.max(12, f2 - 1) + "px system-ui, sans-serif";
        ctx.fillText("Note: " + String(opts.note).slice(0, 90), padX + 12, h - barH + 18 + f1 + f2 + 10, w - padX * 2 - 16);
      }

      try {
        var out = c.toDataURL("image/jpeg", 0.84);
        cb(out);
      } catch (_) {
        cb(rawUrl);
      }
    };
    img.onerror = function () { cb(rawUrl); };
    img.src = rawUrl;
  }

  function restampCurrentPhoto() {
    if (!state.rawPhotoUrl) return;
    stampPhotoDataUrl(
      state.rawPhotoUrl,
      {
        plantName: state.plantName,
        category: state.category,
        note: state.note,
        gps: state.gps,
        sensorSummary: getSensorSummaryText(),
        timestamp: formatTimestamp(new Date())
      },
      function (stamped) {
        state.stampedPhotoUrl = stamped;
        var imgEl = document.getElementById("wt-ft-photo-preview");
        if (imgEl) imgEl.src = stamped;
      }
    );
  }

  function makeThumbDataUrl(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      var tw = 320;
      var th = Math.round((img.height / Math.max(1, img.width)) * tw);
      var c = document.createElement("canvas");
      c.width = tw;
      c.height = th;
      c.getContext("2d").drawImage(img, 0, 0, tw, th);
      try { cb(c.toDataURL("image/jpeg", 0.65)); } catch (_) { cb(""); }
    };
    img.onerror = function () { cb(""); };
    img.src = dataUrl;
  }

  /* ── AI Vision Diagnosis (Online Gemini Vision + Offline Engineering Fallback) ── */
  function buildOfflineFieldFallback(cat, vi) {
    if (cat === "sv30") {
      return vi
        ? "**[Chế độ Offline — Sổ tay chẩn đoán nhanh SV30]**\n\n" +
          "1. **Đọc chỉ số SVI = (SV30 × 1.000) / MLSS:**\n" +
          "   • 80–150 mL/g: Bùn khỏe, lắng tốt.\n" +
          "   • < 70 mL/g: Bùn già / pin-floc (nước trên đục nhẹ, dễ trôi cặn mịn).\n" +
          "   • > 200 mL/g: Nguy cơ trương nở bùn sợi (Filamentous Bulking).\n" +
          "2. **Phân biệt nhanh tại hiện trường:** Giữ nguyên cốc đến phút **90–120** — nếu phút 30 lắng tốt nhưng phút 90–120 bùn nổi mảng kèm bọt khí nhỏ là **Rising Sludge (khử nitrat N₂)**, KHÔNG phải bulking sợi!\n" +
          "3. **Hành động ngay:** Kiểm tra DO cuối bể hiếu khí (mục tiêu 2,0–3,0 mg/L), điều chỉnh tỷ lệ tuần hoàn RAS & xả bùn dư WAS."
        : "**[Offline Mode — Quick SV30 Field Checklist]**\n\n" +
          "1. **Compute SVI = (SV30 × 1,000) / MLSS:** Healthy 80–150 mL/g; Pin-floc < 70 mL/g; Filamentous Bulking > 200 mL/g.\n" +
          "2. **30-min vs. 120-min Trap:** Good settling at 30 min followed by floating clumps with gas bubbles at 90–120 min = **Denitrification Rising Sludge (N₂)**, NOT bulking!\n" +
          "3. **Immediate Checks:** Verify aeration DO (2.0–3.0 mg/L), adjust RAS return rate & WAS wasting.";
    }
    if (cat === "foam") {
      return vi
        ? "**[Chế độ Offline — Sổ tay chẩn đoán Bọt & Bùn nổi]**\n\n" +
          "• **Bọt trắng xốp, bồng bềnh:** Bùn non (SRT thấp, tải F/M cao) hoặc sốc chất hoạt động bề mặt → giảm xả bùn WAS để tăng MLSS.\n" +
          "• **Bọt nâu sẫm, đặc, nhờn như sô-cô-la:** Vi khuẩn *Nocardia / Microthrix* (SRT quá dài, dầu mỡ cao) → tăng xả bùn WAS hạ SRT, vớt bọt bề mặt (không hoàn lưu bọt về đầu nguồn!).\n" +
          "• **Mảng bùn nổi trên bể lắng thứ cấp kèm bọt khí:** Khử nitrat sinh khí N₂ → tăng nhẹ RAS giảm thời gian lưu bùn ở đáy bể lắng."
        : "**[Offline Mode — Foam & Floating Sludge Checklist]**\n\n" +
          "• **Crisp white billowing foam:** Young sludge (low SRT / high F/M) or surfactant surge → reduce WAS to build MLSS.\n" +
          "• **Thick greasy brown foam:** *Nocardia / Microthrix* (high SRT + FOG) → increase WAS to lower SRT and skim foam out of loop.\n" +
          "• **Dark sludge clumps with tiny bubbles in clarifier:** Denitrification N₂ rising sludge → increase RAS slightly to shorten clarifier sludge blanket residence time.";
    }
    if (cat === "equipment") {
      return vi
        ? "**[Chế độ Offline — Kiểm tra nhanh Thiết bị & Tủ MCC]**\n\n" +
          "• **Máy thổi khí Roots/Ly tâm:** Kiểm tra áp suất xả, chênh áp lọc hút, nhiệt độ gối bi & độ ồn phòng máy (dùng tab **Đo Độ ồn dB** bên cạnh; > 85 dBA bắt buộc nút bịt tai).\n" +
          "• **Tủ MCC / Biến tần VFD:** Ghi mã lỗi (OC/OV/OL), dòng ampe thực tế so với dòng định mức nameplate, kiểm tra quạt làm mát tủ.\n" +
          "• **Màng MBR / Bơm hóa chất:** Kiểm tra áp suất xuyên màng TMP (báo động 30–50 kPa), bọt khí sục rửa màng, và lọc chữ Y đầu hút bơm định lượng."
        : "**[Offline Mode — Equipment & MCC Quick Check]**\n\n" +
          "• **Blowers:** Check discharge pressure, intake filter ΔP, bearing temperature & room noise (use the **dB Noise Meter** tab; > 85 dBA requires hearing protection).\n" +
          "• **MCC / VFD:** Record exact fault code (OC/OV/OL), phase amps vs. nameplate FLA, cabinet fan airflow.\n" +
          "• **MBR / Dosing:** Verify TMP (alarm 30–50 kPa), coarse scour air distribution, and dosing suction strainers.";
    }
    return vi
      ? "**[Chế độ Offline — Checklist Khảo sát Mặt bằng Trạm XLNT]**\n\n" +
        "• Đo kiểm cao độ mực nước ngầm & cốt ngập lụt lịch sử (kiểm tra hệ số chống đẩy nổi SF ≥ 1,2).\n" +
        "• Kiểm tra độ cân bằng máng răng cưa bể lắng (±0,25°) và độ dốc tuyến ống tự chảy bằng tab **Độ dốc & Thủy bình**.\n" +
        "• Ghi rõ tọa độ GPS, hướng gió chủ đạo, khoảng cách cách ly mùi và điểm đấu nối điện 3 pha / nguồn tiếp nhận."
      : "**[Offline Mode — WWTP Site Survey Checklist]**\n\n" +
        "• Verify peak groundwater table & flood elevation (buoyancy safety factor SF ≥ 1.2).\n" +
        "• Measure clarifier weir level (±0.25°) and gravity sewer pipe slopes via the **Inclinometer** tab.\n" +
        "• Record GPS coordinates, prevailing wind / odor setback, 3-phase power tie-in, and discharge outfall.";
  }

  function formatMdBasic(text) {
    var cleaned = String(text || "")
      .replace(/\\times/g, "×")
      .replace(/\\div/g, "÷")
      .replace(/\\ge(?:q)?/g, "≥")
      .replace(/\\le(?:q)?/g, "≤")
      .replace(/\\pm/g, "±")
      .replace(/\\approx/g, "≈")
      .replace(/\$\$([^$]+)\$\$/g, "$1")
      .replace(/\$([^$\n]{1,90})\$/g, "$1");
    return esc(cleaned)
      .replace(/^\s*[\*\-•]\s+/gm, "• ")
      .replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(\[])\*([^*\n]+?)\*(?=[\s).,!?:;\]]|$)/g, "$1<em>$2</em>")
      .replace(/\n/g, "<br>");
  }

  function compressPhotoForTriage(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      var maxDim = 960;
      var w = img.naturalWidth || img.width || 800;
      var h = img.naturalHeight || img.height || 600;
      if (Math.max(w, h) > maxDim) {
        var r = maxDim / Math.max(w, h);
        w = Math.max(1, Math.round(w * r));
        h = Math.max(1, Math.round(h * r));
      }
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      try {
        cb(c.toDataURL("image/jpeg", 0.78));
      } catch (_) {
        cb(dataUrl);
      }
    };
    img.onerror = function () { cb(dataUrl); };
    img.src = dataUrl;
  }

  function syncActivePhotoState() {
    if (!state.photos.length) {
      state.activePhotoIdx = 0;
      state.rawPhotoUrl = "";
      state.stampedPhotoUrl = "";
      return;
    }
    if (state.activePhotoIdx >= state.photos.length) state.activePhotoIdx = state.photos.length - 1;
    if (state.activePhotoIdx < 0) state.activePhotoIdx = 0;
    var cur = state.photos[state.activePhotoIdx];
    state.rawPhotoUrl = cur.rawUrl || "";
    state.stampedPhotoUrl = cur.stampedUrl || cur.rawUrl || "";
  }

  function resetTriageSession(clearPhotos) {
    state.triageResult = null;
    state.triageHistory = [];
    state.triageAnswers = {};
    state.triageExtraNote = "";
    state.diagnosis = "";
    state.diagnosisProvider = "";
    state.offlineVisionLast = null;
    if (clearPhotos) {
      state.photos = [];
      state.activePhotoIdx = 0;
      syncActivePhotoState();
    }
  }

  async function runAiVisionDiagnosis(opts) {
    var forceConclude = Boolean(opts && opts.forceConclude);
    var isFollowUp = Boolean(opts && opts.isFollowUp);
    if (!state.photos.length && !state.stampedPhotoUrl) return;
    if (state.diagnosisBusy) return;
    var vi = isVi();
    state.diagnosisBusy = true;
    if (!isFollowUp) {
      state.triageHistory = [];
      state.triageAnswers = {};
      state.triageExtraNote = "";
      state.triageResult = null;
    }
    state.diagnosis = vi
      ? ("🩺 Bác sĩ AI đang hội chẩn " + Math.max(1, state.photos.length) + " ảnh theo ma trận đa tiêu chí...")
      : ("🩺 AI Field Doctor is analyzing " + Math.max(1, state.photos.length) + " photo(s) across multi-criteria checks...");
    state.diagnosisProvider = "";
    renderCameraDiagnosis();
    haptic("tick");

    if (!navigator.onLine || window.__WT_NET_ONLINE__ === false) {
      if (state.category === "sv30") {
        state.diagnosisBusy = false;
        state.caliperOpen = true;
        renderTabBody();
        runOpticalSv30Diagnosis();
        return;
      }
      if (window.WaterTechVision && typeof window.WaterTechVision.diagnoseOffline === "function") {
        state.diagnosisBusy = false;
        await runOfflineEdgeVision();
        return;
      }
      state.diagnosisBusy = false;
      state.triageResult = null;
      state.diagnosis = buildOfflineFieldFallback(state.category, vi);
      state.diagnosisProvider = "offline_handbook";
      renderCameraDiagnosis();
      return;
    }

    try {
      var headers = { "Content-Type": "application/json" };
      var proKey = "";
      var devId = "";
      try {
        proKey = (
          (window.WaterTechVIP && typeof window.WaterTechVIP.getKey === "function" ? window.WaterTechVIP.getKey() : "") ||
          localStorage.getItem("wt_pro_key") ||
          ""
        ).trim();
        devId = (
          (window.WaterTechVIP && typeof window.WaterTechVIP.getDeviceId === "function" ? window.WaterTechVIP.getDeviceId() : "") ||
          localStorage.getItem("wt_device_id") ||
          ""
        ).trim();
        if (proKey) headers["X-Pro-Key"] = proKey;
        if (devId) headers["X-Device-Id"] = devId;
      } catch (_) {}

      // If follow-up round, snapshot prior AI summary + operator chip answers into triageHistory
      var nextHistory = state.triageHistory.slice();
      if (isFollowUp && state.triageResult) {
        var ansList = [];
        var qs = state.triageResult.triage_questions || [];
        for (var qi = 0; qi < qs.length; qi++) {
          var qObj = qs[qi];
          var chosen = state.triageAnswers[qObj.id];
          if (chosen) ansList.push(qObj.question + " => " + chosen);
        }
        nextHistory.push({
          round: state.triageResult.round || (nextHistory.length + 1),
          ai_summary: (state.triageResult.case_title || "") + " — " + (state.triageResult.hypotheses || []).map(function (h) { return h.name + " (" + h.likelihood_pct + "%)"; }).join("; "),
          user_answers: ansList,
          user_note: (state.triageExtraNote || "").trim()
        });
      }

      var imagesPayload = (state.photos.length ? state.photos : [{ uploadB64: state.stampedPhotoUrl, label: getCategoryLabel(state.category, vi) }])
        .slice(0, 6)
        .map(function (p, i) {
          return {
            id: p.id || ("p" + (i + 1)),
            label: p.label || (getCategoryLabel(state.category, vi) + " #" + (i + 1)),
            mime_type: "image/jpeg",
            data_base64: p.uploadB64 || p.stampedUrl || p.rawUrl
          };
        });

      var res = await fetch(API_URL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
          action: "field_vision_triage",
          pro_key: proKey || undefined,
          device_id: devId || undefined,
          images: imagesPayload,
          category: state.category,
          plant_name: state.plantName,
          symptom: state.note,
          sensor_summary: getSensorSummaryText(),
          history: nextHistory,
          force_conclude: forceConclude,
          lang: getLangCode()
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data && data.ok) {
        state.offlineVisionLast = null;
        state.triageHistory = nextHistory;
        state.triageResult = data;
        state.triageAnswers = {};
        state.triageExtraNote = "";
        state.diagnosis = data.summary_markdown || data.case_title || "";
        state.diagnosisProvider = (vi ? "Bác sĩ AI Đa tiêu chí" : "Multi-Criteria AI Doctor") +
          (typeof data.remaining === "number" ? (" · " + (vi ? "Còn " : "Left: ") + data.remaining + (vi ? " lượt/ngày" : "/day")) : "");
        haptic("ok");
      } else {
        state.offlineVisionLast = null;
        state.triageResult = null;
        state.diagnosis = "⚠️ " + (data.error || ("HTTP " + res.status)) + "\n\n" + buildOfflineFieldFallback(state.category, vi);
        state.diagnosisProvider = "fallback";
        haptic("warn");
      }
    } catch (e) {
      state.offlineVisionLast = null;
      state.triageResult = null;
      state.diagnosis = buildOfflineFieldFallback(state.category, vi);
      state.diagnosisProvider = "offline_fallback";
    } finally {
      state.diagnosisBusy = false;
      renderCameraDiagnosis();
    }
  }

  /* ── Stage 1 (v2.2.0): Pure-Rust tract-onnx Offline Edge Vision + 0-KB Optical SV30 Caliper ── */
  var OFFLINE_VISION_CLASSES = {
    healthy_aerobic: {
      viName: "Bể hiếu khí khỏe (Mixed Liquor ổn định)",
      enName: "Healthy Aerobic Mixed Liquor",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Mặt bể sục khí có màu nâu nhạt/nâu đất đồng đều, bọt khí mịn phân bố tốt, chưa thấy váng dầu hay bọt bất thường.\n\n" +
        "**Hành động khuyến nghị:**\n" +
        "• Duy trì **DO cuối bể hiếu khí 2,0–3,0 mg/L** (tránh thổi thừa > 4 mg/L tốn điện).\n" +
        "• Kiểm tra định kỳ **SV30** (mục tiêu SVI 80–150 mL/g) và ghi nhận **MLSS / pH / nhiệt độ** vào nhật ký ca.\n" +
        "• Giữ tỷ lệ xả bùn dư **WAS** ổn định để giữ tuổi bùn SRT mục tiêu.",
      enPlan:
        "**Offline Assessment (Rust AI):** Uniform light-brown aerobic mixed liquor with healthy fine-bubble turbulence and no abnormal foam crust.\n\n" +
        "**Recommended Actions:**\n" +
        "• Maintain aeration tail **DO at 2.0–3.0 mg/L** (avoid over-aeration > 4 mg/L).\n" +
        "• Log routine **SV30** (target SVI 80–150 mL/g), **MLSS**, and **pH**.\n" +
        "• Keep **WAS** wasting steady to hold target SRT."
    },
    white_foam: {
      viName: "Bọt trắng bồng bềnh (Bùn non / Chất hoạt động bề mặt)",
      enName: "White Billowing Foam (Young Sludge / Surfactants)",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Bọt trắng xốp, bồng bềnh phủ mặt bể hiếu khí — dấu hiệu điển hình của **bùn non (SRT thấp, tải F/M cao)** hoặc sốc **chất hoạt động bề mặt (xà phòng/tẩy rửa)**.\n\n" +
        "**Hành động ngay tại hiện trường:**\n" +
        "• **Giảm hoặc tạm dừng xả bùn dư (WAS)** để nâng MLSS & kéo dài tuổi bùn SRT.\n" +
        "• Kiểm tra lưu lượng nước thải đầu vào (COD đột biến, hóa chất tẩy rửa) và bật phun sương dập bọt (water spray) nếu có.\n" +
        "• Đo kiểm **SV30** và kiểm tra **DO** tránh sục khí quá mạnh làm tung bọt.",
      enPlan:
        "**Offline Assessment (Rust AI):** Crisp white billowing/frothy aeration foam — classic signature of **young sludge (low SRT, high F/M)** or a **surfactant/detergent shock load**.\n\n" +
        "**Immediate Field Actions:**\n" +
        "• **Reduce or pause WAS wasting** to build MLSS and increase SRT.\n" +
        "• Check influent for high COD or detergent surges; activate surface **water sprays** to knock down foam.\n" +
        "• Verify aeration intensity and run an **SV30 jar test**."
    },
    brown_greasy_foam: {
      viName: "Bọt nâu đặc / nhờn (Nocardia · Bùn già · Dầu mỡ)",
      enName: "Thick Brown/Greasy Foam (Nocardia / Old Sludge)",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Lớp bọt/váng **nâu sẫm, đặc, nhờn như sô-cô-la** — đặc trưng của vi khuẩn dạng sợi kỵ nước (*Nocardia / Microthrix*) do **tuổi bùn SRT quá cao** kết hợp **dầu mỡ (FOG)**.\n\n" +
        "**Hành động ngay tại hiện trường:**\n" +
        "• **Tăng tỷ lệ xả bùn dư (WAS)** từ từ (10–15%/ngày) để hạ SRT và trẻ hóa hệ vi sinh.\n" +
        "• **Vớt/tách bỏ váng bọt ra ngoài** (TUYỆT ĐỐI không hoàn lưu bọt về bể điều hòa đầu nguồn!).\n" +
        "• Kiểm tra lại bể tách dầu mỡ đầu vào và đảm bảo **DO ≥ 2,0 mg/L** không có vùng chết.",
      enPlan:
        "**Offline Assessment (Rust AI):** Thick, dark-brown, greasy scum/foam — classic **Nocardia / Microthrix** filamentous foaming driven by **excessively high SRT** and **fats, oils & grease (FOG)**.\n\n" +
        "**Immediate Field Actions:**\n" +
        "• **Increase WAS wasting** gradually (10–15%/day) to lower SRT.\n" +
        "• **Physically skim and waste foam out of the system** (NEVER recycle skimmed foam back to headworks!).\n" +
        "• Inspect upstream grease traps and maintain **DO ≥ 2.0 mg/L**."
    },
    rising_sludge: {
      viName: "Bùn nổi bể lắng (Khử Nitrat N₂ / Bulking)",
      enName: "Rising / Floating Clarifier Sludge (Denitrification N₂)",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Mảng bùn nâu nổi thành từng đám/váng trên mặt bể lắng thứ cấp — điển hình của **khử nitrat sinh bọt khí N₂ (Rising Sludge)** khi bùn lưu quá lâu dưới đáy bể lắng.\n\n" +
        "**Hành động ngay tại hiện trường:**\n" +
        "• **Tăng nhẹ lưu lượng tuần hoàn bùn RAS** (tăng 10–20%) để rút nhanh lớp bùn đáy, giảm thời gian lưu bùn trong bể lắng.\n" +
        "• Kiểm tra **tốc độ gạt bùn** và chiều sâu tầng bùn (sludge blanket depth).\n" +
        "• Kiểm tra **NO₃⁻-N đầu ra bể hiếu khí** và hiệu quả tuần hoàn nội bộ về bể thiếu khí (Anoxic).",
      enPlan:
        "**Offline Assessment (Rust AI):** Clumped dark sludge mats/patches rising to the secondary clarifier surface — classic **denitrification (N₂ gas) rising sludge** from excessive clarifier sludge blanket residence time.\n\n" +
        "**Immediate Field Actions:**\n" +
        "• **Increase RAS return rate** slightly (+10–20%) to thin the clarifier sludge blanket.\n" +
        "• Check sludge scraper speed and measure **sludge blanket depth**.\n" +
        "• Verify effluent **NO₃⁻-N** and anoxic internal recycle (IR) efficiency."
    },
    septic_black: {
      viName: "Nước / Bùn đen kỵ khí (Thiếu oxy / Septic H₂S)",
      enName: "Dark/Black Septic Anaerobic Sludge (Low DO / H₂S)",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Nước thải/bùn chuyển **màu đen sẫm / xám đen** — dấu hiệu **thiếu oxy nghiêm trọng (DO ≈ 0 mg/L)**, chuyển trạng thái kỵ khí sinh mùi hôi **H₂S**.\n\n" +
        "**Hành động khẩn cấp & An toàn:**\n" +
        "• **CẢNH BÁO AN TOÀN:** Nguy cơ khí độc **H₂S** trong không gian kín/hầm bơm — đảm bảo thông gió trước khi tiếp cận!\n" +
        "• Kiểm tra ngay **máy thổi khí (blower)**, biến tần VFD, van phân phối khí và đĩa phân phối khí có bị tắc/vỡ.\n" +
        "• Tăng sục khí tối đa và kiểm tra tải sốc COD đầu vào.",
      enPlan:
        "**Offline Assessment (Rust AI):** Very dark/black septic wastewater or sludge — indicator of **severe oxygen depletion (DO ≈ 0 mg/L)** and anaerobic **H₂S** formation.\n\n" +
        "**Urgent Actions & Safety:**\n" +
        "• **SAFETY ALERT:** Potential **H₂S** toxic gas hazard in confined/covered basins — ventilate and monitor gas before entry!\n" +
        "• Immediately inspect **blowers, VFD faults, air headers, and diffusers**.\n" +
        "• Boost aeration output and check for sudden influent COD shock loads."
    },
    other_non_basin: {
      viName: "Không phải mặt bể nước thải (Thiết bị / SV30 / Khác)",
      enName: "Non-Basin Photo (Equipment / SV30 / Other)",
      viPlan:
        "**Đánh giá Offline (Rust AI):** Ảnh này trông giống **thiết bị, tủ điện, ống đong SV30, bể khô hoặc ngoại cảnh** — không phải bề mặt nước/bọt bể sinh học.\n\n" +
        "**Gợi ý đúng công cụ:**\n" +
        "• Nếu là **ống đong SV30**: chọn hạng mục **🧪 Ống đong SV30** để dùng **Thước đo Quang học 0 KB**.\n" +
        "• Nếu là **tủ MCC / máy thổi khí / bơm**: bấm **🤖 AI Online** khi có mạng để phân tích mã lỗi & cơ điện.\n" +
        "• Nếu muốn kiểm tra **bọt / bùn nổi**: chụp cận cảnh thẳng xuống mặt nước bể rõ sáng hơn!",
      enPlan:
        "**Offline Assessment (Rust AI):** This photo appears to show **equipment, MCC panel, SV30 jar, dry tank, or surroundings** rather than a biological basin surface.\n\n" +
        "**Suggested Tool:**\n" +
        "• For **SV30 jars**: switch category to **🧪 SV30 Jar** to use the **0-KB Optical Caliper**.\n" +
        "• For **MCC panels / blowers / pumps**: tap **🤖 Online AI** when connected for detailed equipment diagnosis.\n" +
        "• For **foam / sludge checks**: retake a closer, well-lit shot of the water surface."
    }
  };

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    var h = 0, s = max === 0 ? 0 : d / max, v = max;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return { h: h, s: s, v: v };
  }

  function analyzeSv30OpticalStrip(imgEl, topFrac, sludgeFrac, botFrac) {
    try {
      var cw = 160, ch = 220;
      var c = document.createElement("canvas");
      c.width = cw; c.height = ch;
      var ctx = c.getContext("2d");
      ctx.drawImage(imgEl, 0, 0, cw, ch);

      function sampleBand(y0f, y1f) {
        var y0 = Math.max(0, Math.min(ch - 2, Math.round(y0f * ch)));
        var y1 = Math.max(y0 + 1, Math.min(ch, Math.round(y1f * ch)));
        var x0 = Math.round(cw * 0.35), x1 = Math.round(cw * 0.65);
        var d = ctx.getImageData(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0)).data;
        var r = 0, g = 0, b = 0, n = 0;
        for (var i = 0; i < d.length; i += 4) {
          r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
        }
        if (!n) return { r: 120, g: 120, b: 120, h: 0, s: 0, v: 0.5 };
        r /= n; g /= n; b /= n;
        var hsv = rgbToHsv(r, g, b);
        return { r: Math.round(r), g: Math.round(g), b: Math.round(b), h: Math.round(hsv.h), s: hsv.s, v: hsv.v };
      }

      var supTop = Math.min(sludgeFrac - 0.03, topFrac + 0.03);
      var supBot = Math.max(supTop + 0.04, sludgeFrac - 0.03);
      var sldTop = Math.min(botFrac - 0.04, sludgeFrac + 0.03);
      var sldBot = Math.max(sldTop + 0.04, botFrac - 0.03);

      var sup = sampleBand(supTop, supBot);
      var sld = sampleBand(sldTop, sldBot);

      var sludgeTone = "healthy_brown";
      if (sld.v < 0.24 && sld.s < 0.32) sludgeTone = "septic_dark";
      else if (sld.v < 0.38) sludgeTone = "dark_old";
      else if (sld.v > 0.62 && sld.s < 0.28) sludgeTone = "pale_young";

      var clarity = "clear";
      var contrast = sup.v - sld.v;
      if (contrast < 0.08 && sup.v < 0.45) clarity = "turbid";
      else if (contrast < 0.16) clarity = "slightly_turbid";

      return { sup: sup, sld: sld, sludgeTone: sludgeTone, clarity: clarity };
    } catch (_) {
      return null;
    }
  }

  function computeCaliperSv30() {
    var denom = Math.max(0.05, state.caliperBot - state.caliperTop);
    var raw = ((state.caliperBot - state.caliperSludge) / denom) * 1000;
    state.caliperSv30 = Math.max(0, Math.min(1000, Math.round(raw)));
    state.sv30Input = state.caliperSv30;
    return state.caliperSv30;
  }

  function runOpticalSv30Diagnosis() {
    var vi = isVi();
    var sv30 = computeCaliperSv30();
    var mlss = Math.max(100, Number(state.mlssInput) || 3000);
    var svi = Math.round((sv30 * 1000) / mlss);

    var imgEl = document.getElementById("wt-ft-caliper-img") || document.getElementById("wt-ft-photo-preview");
    var opt = imgEl ? analyzeSv30OpticalStrip(imgEl, state.caliperTop, state.caliperSludge, state.caliperBot) : null;
    state.caliperOptical = opt;

    var sviStatus = svi < 70
      ? (vi ? "⚠️ Bùn già / Pin-floc (SVI < 70 mL/g — dễ trôi cặn mịn đầu ra)" : "⚠️ Old sludge / Pin-floc (SVI < 70 mL/g — fine carryover risk)")
      : (svi <= 150
        ? (vi ? "✅ Bùn khỏe, lắng chuẩn (SVI 80–150 mL/g)" : "✅ Healthy settling sludge (SVI 80–150 mL/g)")
        : (svi <= 200
          ? (vi ? "🟠 Bùn lắng chậm (SVI 150–200 mL/g — theo dõi nguy cơ bulking)" : "🟠 Slow settling (SVI 150–200 mL/g — monitor bulking trend)")
          : (vi ? "🔴 Nguy cơ trương nở bùn sợi (Filamentous Bulking · SVI > 200 mL/g)!" : "🔴 High Filamentous Bulking risk (SVI > 200 mL/g)!")));

    var colorNote = "";
    if (opt) {
      var toneMap = {
        healthy_brown: vi ? "Nâu vàng / nâu đất khỏe mạnh" : "Healthy golden/earthy brown",
        dark_old: vi ? "Nâu sẫm (dấu hiệu bùn già / SRT dài)" : "Dark brown (older sludge / high SRT)",
        septic_dark: vi ? "Xám đen / sẫm (cảnh báo thiếu oxy DO / kỵ khí!)" : "Dark grey/black (low DO / septic warning!)",
        pale_young: vi ? "Nâu nhạt / xốp (dấu hiệu bùn non / F/M cao)" : "Pale/light tan (young sludge / high F/M)"
      };
      var clarMap = {
        clear: vi ? "Nước trên trong (tạo bông tốt)" : "Clear supernatant (good flocculation)",
        slightly_turbid: vi ? "Nước trên hơi đục (kiểm tra pin-floc / bùn non)" : "Slightly turbid supernatant (check pin-floc)",
        turbid: vi ? "Nước trên đục rõ (cặn mịn lơ lửng cao)" : "Turbid supernatant (dispersed / poor flocculation)"
      };
      colorNote = vi
        ? ("\n• **Cảm biến màu HSV (Offline):** Màu bùn *" + toneMap[opt.sludgeTone] + "* · " + clarMap[opt.clarity] + ".")
        : ("\n• **Optical HSV Check (Offline):** Sludge *" + toneMap[opt.sludgeTone] + "* · " + clarMap[opt.clarity] + ".");
    }

    var actions = svi > 200
      ? (vi
        ? "• Kiểm tra **DO bể hiếu khí** (giữ 2,0–3,0 mg/L), cân bằng dinh dưỡng **BOD:N:P = 100:5:1**.\n• Kiểm tra bọt/sợi dưới kính hiển vi; tránh tăng sốc RAS gây rửa trôi bể lắng."
        : "• Verify aeration **DO (2.0–3.0 mg/L)** and nutrient balance (**BOD:N:P = 100:5:1**).\n• Check filamentous bacteria; avoid excessive RAS surge.")
      : (svi < 70
        ? (vi
          ? "• **Tăng nhẹ xả bùn dư WAS** để hạ SRT, tránh bùn quá già vỡ bông (pin-floc).\n• Giảm cường độ khuấy/sục khí quá mức ở cuối bể hiếu khí."
          : "• **Increase WAS wasting slightly** to lower SRT and curb pin-floc.\n• Reduce excessive shear/aeration at basin outlet.")
        : (vi
          ? "• Duy trì chế độ **RAS/WAS** và **DO 2,0–3,0 mg/L** hiện tại.\n• **Bẫy 90–120 phút:** Giữ cốc thêm 60–90 phút — nếu bùn nổi mảng kèm bọt khí nhỏ là **khử nitrat N₂ (Rising Sludge)**, KHÔNG phải bulking!"
          : "• Maintain current **RAS/WAS** and **DO 2.0–3.0 mg/L**.\n• **90–120 min Check:** If sludge floats later with tiny gas bubbles, that is **Denitrification Rising Sludge (N₂)**, NOT bulking!"));

    state.diagnosis = vi
      ? ("**[Thước đo Quang học SV30 · 100% Offline]**\n\n" +
         "• **SV30 đo được:** **" + sv30 + " mL/L** (tại MLSS = " + mlss + " mg/L)\n" +
         "• **Chỉ số SVI:** **" + svi + " mL/g** — " + sviStatus +
         colorNote + "\n\n**Khuyến nghị vận hành ngay:**\n" + actions)
      : ("**[Optical SV30 Caliper · 100% Offline]**\n\n" +
         "• **Measured SV30:** **" + sv30 + " mL/L** (at MLSS = " + mlss + " mg/L)\n" +
         "• **Computed SVI:** **" + svi + " mL/g** — " + sviStatus +
         colorNote + "\n\n**Immediate Operational Actions:**\n" + actions);
    state.diagnosisProvider = "optical_sv30_offline · 0 KB";
    state.offlineVisionLast = null;
    haptic("ok");
    renderCameraDiagnosis();
  }

  async function runOfflineEdgeVision() {
    if (!state.stampedPhotoUrl && !state.rawPhotoUrl) return;
    var vi = isVi();

    if (!window.WaterTechVision || typeof window.WaterTechVision.diagnoseOffline !== "function") {
      state.diagnosis = buildOfflineFieldFallback(state.category, vi);
      state.diagnosisProvider = "offline_handbook";
      renderCameraDiagnosis();
      return;
    }

    state.diagnosisBusy = true;
    state.diagnosis = vi ? "⚡ Đang chạy mô hình AI Offline (Rust tract-onnx) ngay trên máy..." : "⚡ Running on-device Rust tract-onnx Offline Vision...";
    state.diagnosisProvider = "rust_tract_onnx";
    state.offlineVisionLast = null;
    renderCameraDiagnosis();
    haptic("tick");

    try {
      var res = await window.WaterTechVision.diagnoseOffline(state.rawPhotoUrl || state.stampedPhotoUrl);
      if (!res || !res.ok) {
        throw new Error((res && res.error) || "offline_model_unavailable");
      }
      state.offlineVisionLast = res;
      var pct = Math.round((Number(res.confidence) || 0) * 100);
      var gatePct = Math.round((Number(res.confidence_gate) || 0.75) * 100);
      var clsMeta = OFFLINE_VISION_CLASSES[res.top_class] || OFFLINE_VISION_CLASSES.healthy_aerobic;
      var clsLabel = vi ? clsMeta.viName : clsMeta.enName;
      var srcLbl = res.model_source === "ota" ? "OTA" : "Bundled";

      state.diagnosisProvider = "⚡ Rust tract-onnx (" + srcLbl + " · " + (res.inference_ms || 0) + " ms · 0 mạng)";

      if (res.top_class === "other_non_basin") {
        state.diagnosis = (vi
          ? ("🚫 **Đã phát hiện ảnh ngoài phạm vi mặt bể (" + pct + "%) — Bỏ qua phân loại sinh học!**\n\n")
          : ("🚫 **Non-basin photo detected (" + pct + "%) — Skipping biological classification!**\n\n")) +
          (vi ? clsMeta.viPlan : clsMeta.enPlan);
        haptic("warn");
      } else if (res.passed_gate) {
        state.diagnosis =
          (vi
            ? ("**[Chẩn đoán Offline đạt chuẩn · Độ tin cậy " + pct + "% ≥ " + gatePct + "%]**\n" +
               "• **Phân loại mặt bể:** **" + clsLabel + "**\n\n")
            : ("**[Verified Offline Diagnosis · Confidence " + pct + "% ≥ " + gatePct + "%]**\n" +
               "• **Basin Surface Class:** **" + clsLabel + "**\n\n")) +
          (vi ? clsMeta.viPlan : clsMeta.enPlan);
        haptic("ok");
      } else {
        state.diagnosis = vi
          ? ("⚠️ **Độ tin cậy Offline chưa đạt ngưỡng an toàn (" + pct + "% < " + gatePct + "%) — Hệ thống không đoán mò!**\n\n" +
             "• Khả năng cao nhất tạm tính: **" + clsLabel + " (" + pct + "%)**.\n" +
             "• **Lý do thường gặp:** Ảnh chụp xa, ngược sáng, góc chụp không phải mặt bể (VD: ống đong SV30, tủ điện, máy bơm) hoặc nhiều hiện tượng chồng lấn.\n" +
             "• **Khuyến nghị:** Chụp cận cảnh thẳng xuống mặt nước bể rõ sáng hơn, hoặc bấm **🤖 AI Online (Gemini Vision)** khi có 4G/Wi-Fi để phân tích sâu!")
          : ("⚠️ **Offline confidence below safety gate (" + pct + "% < " + gatePct + "%) — Refusing to guess!**\n\n" +
             "• Tentative top class: **" + clsLabel + " (" + pct + "%)**.\n" +
             "• **Likely cause:** Distant/glare shot, non-basin subject (SV30 jar, MCC panel, pump), or mixed surface conditions.\n" +
             "• **Next step:** Retake a clear close-up of the basin surface, or tap **🤖 Online AI Vision** once back on 4G/Wi-Fi!");
        haptic("warn");
      }
    } catch (e) {
      state.offlineVisionLast = null;
      state.diagnosis = "⚠️ " + (vi ? "Không chạy được AI Offline: " : "Offline Vision error: ") + String(e && e.message ? e.message : e) + "\n\n" + buildOfflineFieldFallback(state.category, vi);
      state.diagnosisProvider = "offline_fallback";
      haptic("warn");
    } finally {
      state.diagnosisBusy = false;
      renderCameraDiagnosis();
    }
  }

  function renderCameraDiagnosis() {
    var box = document.getElementById("wt-ft-diag-box");
    if (!box) return;
    box.setAttribute("aria-live", "polite");
    if (!state.diagnosis && !state.triageResult) {
      box.style.display = "none";
      return;
    }
    var vi = isVi();
    box.style.display = "block";
    var badge = state.diagnosisProvider ? ('<div class="wt-ft-diag-meta">🩺 ' + esc(state.diagnosisProvider) + '</div>') : "";

    // Rich Interactive Multi-Photo Clinical Triage Doctor View
    if (state.triageResult && !state.diagnosisBusy) {
      var tr = state.triageResult;
      var st = tr.status || "concluded";
      var stBadge = st === "non_wastewater"
        ? (vi ? "🚫 Ảnh ngoài phạm vi XLNT" : "🚫 Non-Wastewater Photo")
        : (st === "need_more_info"
          ? (vi ? ("🩺 Đang hội chẩn · Vòng " + (tr.round || 1) + "/" + (tr.max_rounds || 2)) : ("🩺 Triage Round " + (tr.round || 1) + "/" + (tr.max_rounds || 2)))
          : (vi ? "✅ Chẩn đoán chốt (Đa tiêu chí)" : "✅ Clinical Conclusion"));
      var confPct = Math.max(0, Math.min(100, Number(tr.confidence_pct) || 0));

      var html = badge +
        '<div class="wt-ft-tr-head">' +
          '<span class="wt-ft-tr-pill ' + esc(st) + '">' + esc(stBadge) + '</span>' +
          '<span class="wt-ft-tr-conf">' + (vi ? "Tin cậy: " : "Confidence: ") + '<b>' + confPct + '%</b> · ' + (tr.photo_count || 1) + ' ' + (vi ? "ảnh" : "photo(s)") + '</span>' +
        '</div>' +
        '<div class="wt-ft-tr-title">' + esc(tr.case_title || "") + '</div>';

      if (tr.photo_observations && tr.photo_observations.length) {
        html += '<div class="wt-ft-tr-sec"><div class="wt-ft-tr-sec-h">👁️ ' + (vi ? "Quan sát thực chứng từ ảnh" : "Visual Evidence") + '</div><ul class="wt-ft-tr-list">' +
          tr.photo_observations.map(function (p) {
            return '<li><b>' + (vi ? "Ảnh " : "Photo ") + p.photo_index + (p.scene ? (" (" + esc(p.scene) + ")") : "") + ':</b> ' + esc(p.findings) + '</li>';
          }).join("") + '</ul></div>';
      }

      if (tr.hypotheses && tr.hypotheses.length) {
        html += '<div class="wt-ft-tr-sec"><div class="wt-ft-tr-sec-h">⚖️ ' + (vi ? "Chẩn đoán phân biệt đa tiêu chí" : "Differential Diagnosis") + '</div>' +
          tr.hypotheses.map(function (h, i) {
            var pct = Math.max(1, Math.min(100, Number(h.likelihood_pct) || 30));
            return '<div class="wt-ft-hyp">' +
              '<div class="wt-ft-ov-lbl"><span>#' + (i + 1) + ' ' + esc(h.name) + '</span><b>' + pct + '%</b></div>' +
              '<div class="wt-ft-ov-track"><div class="wt-ft-ov-fill ' + (i === 0 ? "ok" : "sub") + '" style="width:' + pct + '%;"></div></div>' +
              (h.supporting && h.supporting.length ? '<div class="wt-ft-hyp-sub ok">✓ ' + esc(h.supporting.join(" · ")) + '</div>' : '') +
              (h.missing_or_against && h.missing_or_against.length ? '<div class="wt-ft-hyp-sub miss">? ' + esc(h.missing_or_against.join(" · ")) + '</div>' : '') +
            '</div>';
          }).join("") + '</div>';
      }

      if (st === "need_more_info") {
        html += '<div class="wt-ft-tr-ask">' +
          '<div class="wt-ft-tr-sec-h">🩺 ' + (vi ? "Bác sĩ hỏi thêm để chốt đúng nguyên nhân (chạm chọn nhanh):" : "Targeted Questions to Confirm Root Cause (tap to answer):") + '</div>';
        (tr.triage_questions || []).forEach(function (q) {
          var sel = state.triageAnswers[q.id] || "";
          html += '<div class="wt-ft-qblock">' +
            '<div class="wt-ft-qtxt">' + esc(q.question) + '</div>' +
            '<div class="wt-ft-qchips">' +
              (q.quick_options || []).map(function (opt) {
                var active = sel === opt;
                return '<button type="button" class="wt-ft-qchip' + (active ? " active" : "") + '" aria-pressed="' + (active ? "true" : "false") + '" data-qid="' + esc(q.id) + '" data-qopt="' + esc(opt) + '">' + esc(opt) + '</button>';
              }).join("") +
            '</div>' +
          '</div>';
        });

        html += '<div class="wt-ft-qextra">' +
          '<label for="wt-ft-tr-extra">' + (vi ? "Số đo thêm nếu có (SV30 mL/L, DO, pH, mùi, RAS...):" : "Optional extra meter readings (SV30 mL/L, DO, pH, RAS...):") + '</label>' +
          '<input type="text" id="wt-ft-tr-extra" value="' + esc(state.triageExtraNote) + '" placeholder="' + (vi ? "VD: SV30 30p = 280 mL/L, DO = 2.5 mg/L..." : "e.g. SV30 30m = 280 mL/L, DO = 2.5 mg/L...") + '" />' +
        '</div>';

        if (tr.requested_photos && tr.requested_photos.length) {
          html += '<div class="wt-ft-req-photos">' +
            '<div><b>📷 ' + (vi ? "Ảnh chụp thêm gợi ý (nếu tiện):" : "Suggested Extra Photo (optional):") + '</b></div>' +
            '<ul>' + tr.requested_photos.map(function (rp) { return '<li>' + esc(rp) + '</li>'; }).join("") + '</ul>' +
            (state.photos.length < 6
              ? '<div class="wt-ft-btn-row cols-2" style="margin-top:6px;">' +
                  '<button type="button" class="wt-ft-mini-btn" id="wt-ft-tr-addcam">📷 ' + (vi ? "Chụp bổ sung" : "Add Photo") + ' (' + state.photos.length + '/6)</button>' +
                  '<button type="button" class="wt-ft-mini-btn" id="wt-ft-tr-addgal">🖼️ ' + (vi ? "Thêm từ thư viện" : "From Gallery") + '</button>' +
                '</div>'
              : '') +
          '</div>';
        }

        html += '<div class="wt-ft-btn-row cols-2" style="margin-top:10px;">' +
          '<button type="button" class="wt-ft-btn primary" id="wt-ft-tr-submit">🩺 ' + (vi ? "Gửi & Hội chẩn tiếp" : "Send & Refine") + '</button>' +
          '<button type="button" class="wt-ft-btn gold" id="wt-ft-tr-conclude">✅ ' + (vi ? "Chốt với ảnh hiện có" : "Conclude Now") + '</button>' +
        '</div></div>';
      }

      var rx = tr.prescription || {};
      if ((rx.immediate_0_24h && rx.immediate_0_24h.length) || (rx.do_not_do && rx.do_not_do.length) || (rx.stabilize_3_14d && rx.stabilize_3_14d.length)) {
        html += '<div class="wt-ft-tr-sec"><div class="wt-ft-tr-sec-h">💊 ' +
          (st === "need_more_info" ? (vi ? "Hướng dẫn an toàn tạm thời (0–24h)" : "Safe Preliminary Guidance (0–24h)") : (vi ? "Phác đồ xử lý vận hành" : "Actionable Treatment Plan")) + '</div>';
        if (rx.immediate_0_24h && rx.immediate_0_24h.length) {
          html += '<div class="wt-ft-rx-lbl">⚡ ' + (vi ? "Làm ngay (0–24h):" : "Immediate (0–24h):") + '</div><ul class="wt-ft-tr-list">' +
            rx.immediate_0_24h.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>';
        }
        if (rx.do_not_do && rx.do_not_do.length) {
          html += '<div class="wt-ft-rx-warn"><b>⛔ ' + (vi ? "Tuyệt đối tránh:" : "Do NOT Do:") + '</b><ul>' +
            rx.do_not_do.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>';
        }
        if (rx.stabilize_3_14d && rx.stabilize_3_14d.length) {
          html += '<div class="wt-ft-rx-lbl">🔧 ' + (vi ? "Ổn định dài hạn (3–14 ngày):" : "Stabilize (3–14 days):") + '</div><ul class="wt-ft-tr-list">' +
            rx.stabilize_3_14d.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>';
        }
        if (rx.verify_after_24h && rx.verify_after_24h.length) {
          html += '<div class="wt-ft-rx-lbl">✅ ' + (vi ? "Kiểm chứng sau 24–48h:" : "Verify in 24–48h:") + '</div><ul class="wt-ft-tr-list">' +
            rx.verify_after_24h.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul>';
        }
        if (rx.safety_and_standards) {
          html += '<div class="wt-ft-footnote" style="margin-top:6px;">🛡️ ' + esc(rx.safety_and_standards) + '</div>';
        }
        html += '</div>';
      }

      if (tr.scope_note) {
        html += '<div class="wt-ft-footnote" style="margin-top:8px;font-style:italic;">ℹ️ ' + esc(tr.scope_note) + '</div>';
      }

      box.innerHTML = html;

      box.querySelectorAll(".wt-ft-qchip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var qid = btn.getAttribute("data-qid");
          var opt = btn.getAttribute("data-qopt");
          state.triageAnswers[qid] = (state.triageAnswers[qid] === opt) ? "" : opt;
          haptic("tick");
          renderCameraDiagnosis();
        });
      });
      var exInp = box.querySelector("#wt-ft-tr-extra");
      if (exInp) {
        exInp.addEventListener("input", function () { state.triageExtraNote = exInp.value; });
      }
      var addCam = box.querySelector("#wt-ft-tr-addcam");
      if (addCam) addCam.addEventListener("click", function () {
        var b = document.getElementById("wt-ft-btn-cam");
        if (b) b.click();
      });
      var addGal = box.querySelector("#wt-ft-tr-addgal");
      if (addGal) addGal.addEventListener("click", function () {
        var b = document.getElementById("wt-ft-btn-gal");
        if (b) b.click();
      });
      var subBtn = box.querySelector("#wt-ft-tr-submit");
      if (subBtn) subBtn.addEventListener("click", function () {
        runAiVisionDiagnosis({ isFollowUp: true, forceConclude: false });
      });
      var concBtn = box.querySelector("#wt-ft-tr-conclude");
      if (concBtn) concBtn.addEventListener("click", function () {
        runAiVisionDiagnosis({ isFollowUp: true, forceConclude: true });
      });
      return;
    }

    var probsHtml = "";
    if (state.offlineVisionLast && Array.isArray(state.offlineVisionLast.probabilities)) {
      var top3 = state.offlineVisionLast.probabilities.slice(0, 3);
      var passed = Boolean(state.offlineVisionLast.passed_gate);
      probsHtml = '<div class="wt-ft-ov-bars ' + (passed ? "pass" : "warn") + '">' +
        top3.map(function (p, i) {
          var meta = OFFLINE_VISION_CLASSES[p.id];
          var name = meta ? (vi ? meta.viName : meta.enName) : p.id;
          var pct = Math.max(0, Math.min(100, Math.round((Number(p.probability) || 0) * 100)));
          return '<div class="wt-ft-ov-row">' +
            '<div class="wt-ft-ov-lbl"><span>' + esc(name) + '</span><b>' + pct + '%</b></div>' +
            '<div class="wt-ft-ov-track"><div class="wt-ft-ov-fill ' + (i === 0 ? (passed ? "ok" : "low") : "sub") + '" style="width:' + pct + '%;"></div></div>' +
          '</div>';
        }).join("") +
      '</div>';
    }

    var gateCtaHtml = "";
    if (state.offlineVisionLast && !state.offlineVisionLast.passed_gate) {
      gateCtaHtml = '<div style="margin-top:8px;">' +
        '<button type="button" class="wt-ft-btn gold" id="wt-ft-gate-online" style="width:100%;">🩺 ' +
          (vi ? "Hội chẩn sâu bằng Bác sĩ AI Online" : "Run Deep Multi-Criteria Online Doctor") +
        '</button>' +
      '</div>';
    }

    box.innerHTML = badge + probsHtml + '<div class="wt-ft-diag-body">' + formatMdBasic(state.diagnosis) + '</div>' + gateCtaHtml;
    var gateBtn = box.querySelector("#wt-ft-gate-online");
    if (gateBtn) {
      gateBtn.addEventListener("click", function () {
        runAiVisionDiagnosis();
      });
    }
  }

  /* ── A4 Field Inspection PDF Report Generator (Offscreen Canvas -> Rust native_export_pdf -> Share Sheet) ── */
  function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
    var paragraphs = String(text || "").replace(/\*\*([^*]+?)\*\*/g, "$1").replace(/\*([^*\n]+?)\*/g, "$1").split(/\r?\n/);
    var drawn = 0;
    for (var p = 0; p < paragraphs.length; p++) {
      var words = paragraphs[p].trim().split(/\s+/);
      if (!paragraphs[p].trim()) {
        y += Math.round(lineH * 0.45);
        continue;
      }
      var line = "";
      for (var w = 0; w < words.length; w++) {
        var test = line ? (line + " " + words[w]) : words[w];
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x, y);
          y += lineH;
          drawn++;
          if (drawn >= maxLines) return y;
          line = words[w];
        } else {
          line = test;
        }
      }
      if (line) {
        ctx.fillText(line, x, y);
        y += lineH;
        drawn++;
        if (drawn >= maxLines) return y;
      }
    }
    return y;
  }

  function renderA4FieldReportJpeg(entry, cb) {
    var W = 1240;
    var H = 1754;
    var c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    var ctx = c.getContext("2d");
    var vi = isVi();

    // Pure white A4 sheet
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Outer engineering border
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Header banner
    ctx.fillStyle = "#08203a";
    ctx.fillRect(36, 36, W - 72, 118);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(36, 150, W - 72, 5);

    ctx.textBaseline = "top";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "800 18px system-ui, -apple-system, sans-serif";
    ctx.fillText("WATERTECH EXPLAINED · FIELD INSPECTION REPORT", 64, 56);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 32px system-ui, -apple-system, sans-serif";
    ctx.fillText(
      vi ? "BIÊN BẢN KHẢO SÁT & CHẨN ĐOÁN HIỆN TRƯỜNG" : "WWTP FIELD INSPECTION & DIAGNOSTIC REPORT",
      64, 88
    );

    // Metadata grid
    var my = 178;
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(58, my, W - 116, 146);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(58, my, W - 116, 146);

    var plant = entry.plantName || (vi ? "Trạm XLNT Hiện trường" : "WWTP Field Site");
    var catTxt = getCategoryLabel(entry.category, vi).replace(/[^\w\sÀ-ỹ()./\-:+]/g, "").trim();
    var tsTxt = entry.timestamp || formatTimestamp(new Date());
    var gpsTxt = entry.gpsText || "N/A";
    var sensorTxt = entry.sensorSummary || (vi ? "Không đính kèm cảm biến" : "No sensor reading attached");

    ctx.fillStyle = "#0f172a";
    ctx.font = "700 20px system-ui, sans-serif";
    ctx.fillText((vi ? "Trạm / Công trình: " : "Plant / Site: ") + plant, 78, my + 16, W - 160);
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillStyle = "#334155";
    ctx.fillText((vi ? "Hạng mục: " : "Category: ") + catTxt + "    |    " + (vi ? "Thời gian: " : "Timestamp: ") + tsTxt, 78, my + 50, W - 160);
    ctx.fillText("GPS: " + gpsTxt, 78, my + 82, W - 160);
    ctx.fillText((vi ? "Thông số cảm biến: " : "Field Sensors: ") + sensorTxt, 78, my + 114, W - 160);

    function finishWithPhoto(imgObj) {
      var photoY = 346;
      var boxW = W - 116;
      var boxH = 540;
      ctx.fillStyle = "#0b1626";
      ctx.fillRect(58, photoY, boxW, boxH);
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2;
      ctx.strokeRect(58, photoY, boxW, boxH);

      if (imgObj) {
        var scale = Math.min(boxW / imgObj.width, boxH / imgObj.height);
        var dw = Math.round(imgObj.width * scale);
        var dh = Math.round(imgObj.height * scale);
        var dx = 58 + Math.round((boxW - dw) / 2);
        var dy = photoY + Math.round((boxH - dh) / 2);
        ctx.drawImage(imgObj, dx, dy, dw, dh);
      }

      var curY = photoY + boxH + 26;
      if (entry.note) {
        ctx.fillStyle = "#0369a1";
        ctx.font = "800 20px system-ui, sans-serif";
        ctx.fillText(vi ? "1. GHI CHÚ KỸ SƯ HIỆN TRƯỜNG" : "1. OPERATOR FIELD NOTES", 58, curY);
        curY += 30;
        ctx.fillStyle = "#1e293b";
        ctx.font = "500 19px system-ui, sans-serif";
        curY = wrapCanvasText(ctx, entry.note, 58, curY, W - 116, 26, 4) + 14;
      }

      ctx.fillStyle = "#0369a1";
      ctx.font = "800 20px system-ui, sans-serif";
      ctx.fillText(vi ? "2. PHÂN TÍCH & KHUYẾN NGHỊ XỬ LÝ SỰ CỐ" : "2. ENGINEERING DIAGNOSIS & FIELD ACTIONS", 58, curY);
      curY += 32;
      ctx.fillStyle = "#0f172a";
      ctx.font = "500 18.5px system-ui, sans-serif";
      var diagText = entry.diagnosis || (vi ? "Chưa chạy chẩn đoán AI cho ảnh này." : "No AI diagnosis attached.");
      wrapCanvasText(ctx, diagText, 58, curY, W - 116, 26, 23);

      // Footer sign-off
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(58, H - 112);
      ctx.lineTo(W - 58, H - 112);
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.font = "600 16px system-ui, sans-serif";
      ctx.fillText(
        (vi ? "Kỹ sư kiểm tra: ___________________________" : "Inspected by: ___________________________") +
        "          WaterTech Explained Mobile v2.1.0 · watertechexplained.tech",
        58, H - 88
      );

      var b64 = c.toDataURL("image/jpeg", 0.88).replace(/^data:image\/jpeg;base64,/, "");
      cb(b64);
    }

    if (entry.photoUrl) {
      var im = new Image();
      im.onload = function () { finishWithPhoto(im); };
      im.onerror = function () { finishWithPhoto(null); };
      im.src = entry.photoUrl;
    } else {
      finishWithPhoto(null);
    }
  }

  async function exportReportPdf(entry) {
    var vi = isVi();
    haptic("ok");
    renderA4FieldReportJpeg(entry, async function (jpegB64) {
      var safePlant = String(entry.plantName || "FieldSite").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 24) || "FieldSite";
      var fname = "WaterTech_FieldReport_" + safePlant + "_" + Date.now().toString().slice(-6) + ".pdf";
      if (window.WaterTechVault && typeof window.WaterTechVault.exportPdf === "function") {
        try {
          var res = await window.WaterTechVault.exportPdf(fname, [jpegB64], false);
          if (res && res.saved_path && window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
            window.WaterTechNative.showExportBar(res, "application/pdf");
            return;
          }
        } catch (e) {
          showToast("⚠️ " + String(e));
        }
      }
      // Browser fallback download
      var a = document.createElement("a");
      a.href = "data:image/jpeg;base64," + jpegB64;
      a.download = fname.replace(/\.pdf$/, ".jpg");
      a.click();
      showToast(vi ? "✅ Đã tải xuống biên bản hiện trường" : "✅ Field report downloaded");
    });
  }

  async function exportStampedPhoto() {
    if (!state.stampedPhotoUrl) return;
    var vi = isVi();
    haptic("ok");
    var b64 = state.stampedPhotoUrl.replace(/^data:image\/[a-z]+;base64,/, "");
    var fname = "WaterTech_FieldPhoto_" + Date.now().toString().slice(-6) + ".jpg";
    if (window.WaterTechVault && typeof window.WaterTechVault.exportFile === "function") {
      try {
        var res = await window.WaterTechVault.exportFile(fname, b64);
        if (res && res.saved_path && window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
          window.WaterTechNative.showExportBar(res, "image/jpeg");
          return;
        }
      } catch (e) {
        showToast("⚠️ " + String(e));
      }
    }
    var a = document.createElement("a");
    a.href = state.stampedPhotoUrl;
    a.download = fname;
    a.click();
    showToast(vi ? "✅ Đã lưu ảnh đóng dấu GPS" : "✅ Stamped photo saved");
  }

  function utf8ToB64(str) {
    var bytes = new window.TextEncoder().encode(String(str || ""));
    var bin = "";
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function formatTzOffset(d) {
    var dt = d instanceof Date ? d : new Date();
    var mins = -dt.getTimezoneOffset();
    var sign = mins >= 0 ? "+" : "-";
    var abs = Math.abs(mins);
    var hh = String(Math.floor(abs / 60)).padStart(2, "0");
    var mm = String(abs % 60).padStart(2, "0");
    return "UTC" + sign + hh + ":" + mm;
  }

  function detectDefaultCsvDelim() {
    try {
      var saved = localStorage.getItem("wt_csv_delim_v1");
      if (saved === "," || saved === ";") return saved;
    } catch (_) {}
    try {
      if (typeof Intl !== "undefined" && Intl.NumberFormat) {
        var dec = (1.1).toLocaleString();
        if (dec.indexOf(",") !== -1) return ";";
      }
    } catch (_) {}
    return isVi() ? ";" : ",";
  }

  function parseTimestampParts(rawTs, fallbackTz) {
    var s = String(rawTs || "").trim();
    var m = s.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?)(.*)$/);
    if (m) {
      var dateIso = m[1];
      var timeIso = m[2].length === 5 ? (m[2] + ":00") : m[2];
      var rest = (m[3] || "").trim();
      var tz = rest ? (rest.indexOf("UTC") === 0 ? rest : ("UTC" + rest)) : (fallbackTz || formatTzOffset(new Date()));
      var off = tz.replace(/^UTC/, "");
      return {
        dateIso: dateIso,
        time24h: timeIso,
        utcOffset: tz,
        isoFull: dateIso + "T" + timeIso + (off === "Z" || /^[+-]\d{2}:\d{2}$/.test(off) ? off : "")
      };
    }
    var tzNow = fallbackTz || formatTzOffset(new Date());
    return { dateIso: s, time24h: "", utcOffset: tzNow, isoFull: s };
  }

  function csvTextSafe(v) {
    var s = String(v == null ? "" : v).replace(/\r?\n/g, " ").trim();
    // Prevent Excel formula injection or auto-coercion on text notes starting with =, +, -, @
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return s;
  }

  function csvNumCell(v, delim) {
    if (v == null || v === "") return "";
    var n = Number(v);
    if (!isFinite(n)) return csvTextSafe(v);
    var s = String(n);
    // In semicolon-locale Excel (EU/VN/LatAm), decimal point is ',' — avoids '12.5' being parsed as May 12!
    if (delim === ";") s = s.replace(".", ",");
    return s;
  }

  function csvCell(v) {
    var s = String(v == null ? "" : v).replace(/\r?\n/g, " ").replace(/"/g, '""');
    return '"' + s + '"';
  }

  function entryKind(lg) {
    if (!lg) return "";
    if (lg.kind) return lg.kind;
    return lg.thumbUrl || lg.diagnosis ? "inspection" : "round";
  }

  function buildLogsCsv(logs, opts) {
    var delim = (opts && (opts.delimiter === ";" || opts.delimiter === ",")) ? opts.delimiter : detectDefaultCsvDelim();
    var header = [
      "date_iso", "time_24h", "utc_offset", "timestamp_iso",
      "id", "kind", "plant", "category",
      "sv30_mL_L", "mlss_mg_L", "svi_mL_g", "noise_db", "slope_pct",
      "gps", "note", "diagnosis"
    ];
    var lines = [header.map(csvCell).join(delim)];
    (logs || []).forEach(function (lg) {
      var r = (lg && lg.readings) || {};
      var tp = parseTimestampParts(lg && lg.timestamp, lg && lg.utcOffset);
      var sv30 = lg.sv30 != null ? lg.sv30 : (r.sv30 != null ? r.sv30 : "");
      var mlss = lg.mlss != null ? lg.mlss : (r.mlss != null ? r.mlss : "");
      var svi = lg.svi != null ? lg.svi : (r.svi != null ? r.svi : "");
      var noise = lg.noiseDb != null ? lg.noiseDb : (r.noiseDb != null ? r.noiseDb : "");
      var slope = lg.slopePct != null ? lg.slopePct : (r.slopePct != null ? r.slopePct : "");
      var row = [
        // ISO-8601 split into unambiguous Date / Time / UTC Offset + full ISO timestamp
        csvCell(tp.dateIso),
        csvCell(tp.time24h),
        csvCell(tp.utcOffset),
        csvCell(tp.isoFull),
        csvCell(csvTextSafe(lg.id || "")),
        csvCell(csvTextSafe(entryKind(lg))),
        csvCell(csvTextSafe(lg.plantName || "")),
        csvCell(csvTextSafe(lg.category || "")),
        csvCell(csvNumCell(sv30, delim)),
        csvCell(csvNumCell(mlss, delim)),
        csvCell(csvNumCell(svi, delim)),
        csvCell(csvNumCell(noise, delim)),
        csvCell(csvNumCell(slope, delim)),
        csvCell(csvTextSafe(lg.gpsText || "")),
        csvCell(csvTextSafe(lg.note || "")),
        csvCell(csvTextSafe(lg.diagnosis || ""))
      ];
      lines.push(row.join(delim));
    });
    return "\uFEFF" + lines.join("\r\n") + "\r\n";
  }

  function xmlEsc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function buildLogsXls(logs) {
    // SpreadsheetML 2003 XML (.xls): opens natively in Microsoft Excel across ALL locales (, or ;)
    // with explicit String types for timestamps (never reinterpreted!) and explicit Number types for readings.
    var headers = [
      "Date (YYYY-MM-DD)", "Time (24h)", "UTC Offset", "ISO Timestamp",
      "Entry ID", "Kind", "Plant / Site", "Category",
      "SV30 (mL/L)", "MLSS (mg/L)", "SVI (mL/g)", "Noise (dB)", "Slope (%)",
      "GPS Coordinates", "Field Notes", "Diagnosis / Formula"
    ];
    var widths = [110, 82, 85, 165, 115, 78, 150, 85, 78, 82, 78, 75, 75, 160, 210, 230];
    var colsXml = widths.map(function (w) { return '<Column ss:AutoFitWidth="0" ss:Width="' + w + '"/>'; }).join("");
    var headXml = "<Row ss:StyleID=\"sHead\">" + headers.map(function (h) {
      return '<Cell><Data ss:Type="String">' + xmlEsc(h) + "</Data></Cell>";
    }).join("") + "</Row>";
    var bodyXml = (logs || []).map(function (lg) {
      var r = (lg && lg.readings) || {};
      var tp = parseTimestampParts(lg && lg.timestamp, lg && lg.utcOffset);
      function sCell(val, style) {
        var st = style ? (' ss:StyleID="' + style + '"') : "";
        return "<Cell" + st + '><Data ss:Type="String">' + xmlEsc(val == null ? "" : val) + "</Data></Cell>";
      }
      function nCell(val) {
        if (val == null || val === "" || !isFinite(Number(val))) return '<Cell><Data ss:Type="String"></Data></Cell>';
        return '<Cell ss:StyleID="sNum"><Data ss:Type="Number">' + Number(val) + "</Data></Cell>";
      }
      var sv30 = lg.sv30 != null ? lg.sv30 : (r.sv30 != null ? r.sv30 : "");
      var mlss = lg.mlss != null ? lg.mlss : (r.mlss != null ? r.mlss : "");
      var svi = lg.svi != null ? lg.svi : (r.svi != null ? r.svi : "");
      var noise = lg.noiseDb != null ? lg.noiseDb : (r.noiseDb != null ? r.noiseDb : "");
      var slope = lg.slopePct != null ? lg.slopePct : (r.slopePct != null ? r.slopePct : "");
      return "<Row>" +
        sCell(tp.dateIso, "sText") +
        sCell(tp.time24h, "sText") +
        sCell(tp.utcOffset, "sText") +
        sCell(tp.isoFull, "sText") +
        sCell(lg.id || "", "sText") +
        sCell(entryKind(lg)) +
        sCell(lg.plantName || "") +
        sCell(lg.category || "") +
        nCell(sv30) +
        nCell(mlss) +
        nCell(svi) +
        nCell(noise) +
        nCell(slope) +
        sCell(lg.gpsText || "") +
        sCell(lg.note || "") +
        sCell(lg.diagnosis || "") +
      "</Row>";
    }).join("\n");

    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<?mso-application progid="Excel.Sheet"?>\n' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"\n' +
      ' xmlns:o="urn:schemas-microsoft-com:office:office"\n' +
      ' xmlns:x="urn:schemas-microsoft-com:office:excel"\n' +
      ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n' +
      '<Styles>\n' +
      ' <Style ss:ID="Default" ss:Name="Normal"><Font ss:FontName="Calibri" ss:Size="10"/></Style>\n' +
      ' <Style ss:ID="sHead"><Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0F172A" ss:Pattern="Solid"/></Style>\n' +
      ' <Style ss:ID="sText"><NumberFormat ss:Format="@"/></Style>\n' +
      ' <Style ss:ID="sNum"><NumberFormat ss:Format="0.##"/></Style>\n' +
      '</Styles>\n' +
      '<Worksheet ss:Name="Shift_Rounds_Log">\n' +
      '<Table>\n' + colsXml + "\n" + headXml + "\n" + bodyXml + "\n</Table>\n" +
      "</Worksheet>\n</Workbook>\n";
  }

  function deliverExportFile(fname, content, mime, okMsg, failMsg) {
    var b64 = utf8ToB64(content);
    if (window.WaterTechVault && typeof window.WaterTechVault.exportFile === "function") {
      window.WaterTechVault.exportFile(fname, b64).then(function (res) {
        if (res && res.saved_path) {
          if (window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
            window.WaterTechNative.showExportBar(res, mime);
          }
          showToast(okMsg);
        } else {
          showToast(failMsg);
        }
      }).catch(function (err) {
        showToast("⚠️ " + String(err && err.message ? err.message : err));
      });
      return;
    }
    try {
      var blob = new Blob([content], { type: mime + ";charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = fname;
      a.click();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 4000);
      showToast(okMsg);
    } catch (_) {
      showToast(failMsg);
    }
  }

  function exportLogsCsv(delimOverride) {
    var vi = isVi();
    var logs = loadLogs();
    if (!logs.length) {
      showToast(vi ? "ℹ️ Chưa có nhật ký để xuất CSV." : "ℹ️ No field logs to export yet.");
      return;
    }
    var delim = (delimOverride === ";" || delimOverride === ",") ? delimOverride : detectDefaultCsvDelim();
    var csv = buildLogsCsv(logs, { delimiter: delim });
    var now = new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    var stamp = now.getFullYear() + p(now.getMonth() + 1) + p(now.getDate()) + "_" + p(now.getHours()) + p(now.getMinutes());
    var tag = delim === ";" ? "_EU" : "_US";
    var fname = "WaterTech_Rounds_" + stamp + tag + ".csv";
    deliverExportFile(
      fname, csv, "text/csv",
      vi ? ("✅ Đã xuất CSV (" + (delim === ";" ? "dấu ; VN/EU" : "dấu , US") + ")!") : ("✅ Rounds CSV (" + (delim === ";" ? "semicolon ;" : "comma ,") + ") exported!"),
      vi ? "⚠️ Không xuất được CSV trên nền tảng này." : "⚠️ CSV export unavailable on this platform."
    );
  }

  function exportLogsXls() {
    var vi = isVi();
    var logs = loadLogs();
    if (!logs.length) {
      showToast(vi ? "ℹ️ Chưa có nhật ký để xuất Excel." : "ℹ️ No field logs to export yet.");
      return;
    }
    var xls = buildLogsXls(logs);
    var now = new Date();
    function p(n) { return String(n).padStart(2, "0"); }
    var stamp = now.getFullYear() + p(now.getMonth() + 1) + p(now.getDate()) + "_" + p(now.getHours()) + p(now.getMinutes());
    var fname = "WaterTech_Rounds_" + stamp + ".xls";
    deliverExportFile(
      fname, xls, "application/vnd.ms-excel",
      vi ? "✅ Đã xuất bảng Excel (.xls) chống lệch cột & ngày giờ!" : "✅ Locale-safe Excel (.xls) exported!",
      vi ? "⚠️ Không xuất được Excel trên nền tảng này." : "⚠️ Excel export unavailable on this platform."
    );
  }

  function saveRoundLog() {
    var vi = isVi();
    var sv30 = Math.max(1, Math.min(1000, parseFloat(state.sv30Input) || 0));
    var mlss = Math.max(200, Math.min(15000, parseFloat(state.mlssInput) || 0));
    var svi = Math.round((sv30 * 1000) / mlss);
    var nowDt = new Date();
    var ts = formatTimestamp(nowDt);
    var entry = {
      id: "RD-" + Date.now(),
      kind: "round",
      timestamp: ts,
      utcOffset: formatTzOffset(nowDt),
      plantName: state.plantName || (vi ? "Trạm XLNT Hiện trường" : "WWTP Field Site"),
      category: "sv30",
      sv30: sv30,
      mlss: mlss,
      svi: svi,
      readings: { sv30: sv30, mlss: mlss, svi: svi },
      note: state.note || "",
      gps: state.gps,
      gpsText: formatGpsLine(state.gps),
      sensorSummary: "SV30 " + sv30 + " mL/L · MLSS " + mlss + " mg/L · SVI " + svi + " mL/g",
      diagnosis: "SVI = SV30 × 1000 / MLSS = " + svi + " mL/g",
      thumbUrl: ""
    };
    var logs = loadLogs();
    logs.unshift(entry);
    saveLogs(logs);
    haptic("ok");
    showToast(vi ? "✅ Đã lưu kết quả ca trực vào nhật ký offline!" : "✅ Saved rounds reading to offline log!");
    return entry;
  }

  function saveCurrentLogToVault() {
    var vi = isVi();
    if (!state.stampedPhotoUrl && !state.note && !state.attachedNoise && !state.attachedSlope) {
      showToast(vi ? "ℹ️ Hãy chụp ảnh hoặc ghi chú trước khi lưu nhật ký." : "ℹ️ Capture a photo or add a note before saving.");
      return;
    }
    function commitEntry(thumbUrl) {
      var entry = {
        id: "FL-" + Date.now(),
        timestamp: formatTimestamp(new Date()),
        plantName: state.plantName || (vi ? "Trạm XLNT Hiện trường" : "WWTP Field Site"),
        category: state.category,
        note: state.note,
        gps: state.gps,
        gpsText: formatGpsLine(state.gps),
        sensorSummary: getSensorSummaryText(),
        diagnosis: state.diagnosis,
        thumbUrl: thumbUrl || ""
      };
      var logs = loadLogs();
      logs.unshift(entry);
      saveLogs(logs);
      haptic("ok");
      showToast(vi ? "✅ Đã lưu vào Nhật ký Hiện trường offline!" : "✅ Saved to Offline Field Log Vault!");
    }
    if (state.stampedPhotoUrl) {
      makeThumbDataUrl(state.stampedPhotoUrl, commitEntry);
    } else {
      commitEntry("");
    }
  }

  function showToast(msg) {
    var prev = document.getElementById("wt-ft-toast");
    if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
    var t = document.createElement("div");
    t.id = "wt-ft-toast";
    t.className = "wt-ft-toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () {
      if (t && t.parentNode) t.parentNode.removeChild(t);
    }, 3200);
  }

  /* ── Hardware Sensor Control Helpers ── */
  function stopAllSensors() {
    if (state.noiseRunning) {
      state.noiseRunning = false;
      if (window.WaterTechNative && typeof window.WaterTechNative.stopNoiseMeter === "function") {
        window.WaterTechNative.stopNoiseMeter();
      }
    }
    if (state.slopeRunning) {
      state.slopeRunning = false;
      if (window.WaterTechNative && typeof window.WaterTechNative.stopInclinometer === "function") {
        window.WaterTechNative.stopInclinometer();
      }
    }
  }

  function toggleNoiseMeter() {
    var vi = isVi();
    if (state.noiseRunning) {
      state.noiseRunning = false;
      if (window.WaterTechNative && typeof window.WaterTechNative.stopNoiseMeter === "function") {
        window.WaterTechNative.stopNoiseMeter();
      }
      renderTabBody();
      return;
    }
    if (window.WaterTechNative && window.WaterTechNative.isAvailable() && typeof window.WaterTechNative.startNoiseMeter === "function") {
      state.noiseHeld = false;
      state.noiseMin = null;
      state.noiseMax = null;
      state.noiseAvg = null;
      var res = window.WaterTechNative.startNoiseMeter(state.noiseOffset);
      if (res && res.ok) {
        state.noiseRunning = true;
        haptic("tick");
      } else {
        showToast("⚠️ " + (res && res.error ? res.error : (vi ? "Không mở được micro" : "Microphone unavailable")));
      }
      renderTabBody();
    } else {
      showToast(vi ? "ℹ️ Máy đo độ ồn dùng cảm biến Mic phần cứng trên ứng dụng Android." : "ℹ️ Native Noise Meter uses Android hardware microphone.");
    }
  }

  function toggleInclinometer() {
    var vi = isVi();
    if (state.slopeRunning) {
      state.slopeRunning = false;
      if (window.WaterTechNative && typeof window.WaterTechNative.stopInclinometer === "function") {
        window.WaterTechNative.stopInclinometer();
      }
      renderTabBody();
      return;
    }
    if (window.WaterTechNative && window.WaterTechNative.isAvailable() && typeof window.WaterTechNative.startInclinometer === "function") {
      state.slopeHeld = false;
      var res = window.WaterTechNative.startInclinometer();
      if (res && res.ok) {
        state.slopeRunning = true;
        haptic("tick");
      } else {
        showToast("⚠️ " + (res && res.error ? res.error : (vi ? "Không có cảm biến gia tốc" : "Accelerometer unavailable")));
      }
      renderTabBody();
    } else {
      showToast(vi ? "ℹ️ Thủy bình & đo độ dốc dùng cảm biến gia tốc trên ứng dụng Android." : "ℹ️ Native Inclinometer uses Android hardware accelerometer.");
    }
  }

  /* ── Live UI Updates for Sensors (zero full-DOM re-render flicker!) ── */
  function paintNoiseLive() {
    var valEl = document.getElementById("wt-ft-db-val");
    var barEl = document.getElementById("wt-ft-db-bar");
    var zoneEl = document.getElementById("wt-ft-db-zone");
    var minEl = document.getElementById("wt-ft-db-min");
    var avgEl = document.getElementById("wt-ft-db-avg");
    var maxEl = document.getElementById("wt-ft-db-max");
    if (!valEl) return;

    var db = state.noiseDb;
    if (db == null || !isFinite(db)) {
      valEl.textContent = "--.-";
      return;
    }
    valEl.textContent = db.toFixed(1);
    if (minEl && state.noiseMin != null) minEl.textContent = state.noiseMin.toFixed(1) + " dB";
    if (avgEl && state.noiseAvg != null) avgEl.textContent = state.noiseAvg.toFixed(1) + " dB";
    if (maxEl && state.noiseMax != null) maxEl.textContent = state.noiseMax.toFixed(1) + " dB";

    var pct = Math.max(4, Math.min(100, ((db - 30) / 80) * 100));
    var color = "#10b981";
    var vi = isVi();
    var msg = vi ? "✅ Yên tĩnh · Đạt QCVN 26 ban đêm (≤ 55 dBA)" : "✅ Quiet · Within night limit (≤ 55 dBA)";
    if (db >= 85) {
      color = "#ef4444";
      msg = vi ? "🔴 CẢNH BÁO ≥ 85 dBA (Phòng máy thổi khí · Bắt buộc nút bịt tai OSHA!)" : "🔴 DANGER ≥ 85 dBA (Blower room · OSHA hearing protection required!)";
      var now = Date.now();
      if (state.noiseRunning && !state.noiseHeld && now - state.noiseLastWarnMs > 4000) {
        state.noiseLastWarnMs = now;
        haptic("warn");
      }
    } else if (db >= 70) {
      color = "#f59e0b";
      msg = vi ? "🟠 Ồn cao (70–85 dBA) · Vượt ngưỡng ban ngày QCVN 26 (70 dBA)" : "🟠 Elevated (70–85 dBA) · Exceeds 70 dBA daytime ambient limit";
    } else if (db >= 55) {
      color = "#38bdf8";
      msg = vi ? "🟢 Bình thường (55–70 dBA) · Đạt QCVN 26 ban ngày (≤ 70 dBA)" : "🟢 Normal (55–70 dBA) · Within 70 dBA daytime ambient limit";
    }
    valEl.style.color = color;
    if (barEl) {
      barEl.style.width = pct.toFixed(1) + "%";
      barEl.style.background = color;
    }
    if (zoneEl) {
      zoneEl.textContent = msg;
      zoneEl.style.borderColor = color;
    }
  }

  var PIPE_MIN_SLOPE = { DN110: 1.0, DN160: 0.7, DN200: 0.5, DN300: 0.3 };

  function paintSlopeLive() {
    var bubble = document.getElementById("wt-ft-bubble");
    var tiltEl = document.getElementById("wt-ft-tilt-val");
    var pctEl = document.getElementById("wt-ft-slope-pct");
    var pmEl = document.getElementById("wt-ft-slope-pm");
    var ratioEl = document.getElementById("wt-ft-slope-ratio");
    var prEl = document.getElementById("wt-ft-pr-val");
    var statusEl = document.getElementById("wt-ft-slope-status");
    if (!tiltEl) return;

    var tilt = Number(state.tilt || 0);
    var slopePct = Number(state.slopePct || 0);
    var permille = slopePct * 10;
    var ratioStr = slopePct >= 0.05 ? ("1 : " + Math.round(100 / slopePct)) : "1 : ∞";

    tiltEl.textContent = tilt.toFixed(2) + "°";
    if (pctEl) pctEl.textContent = slopePct.toFixed(2) + "%";
    if (pmEl) pmEl.textContent = permille.toFixed(1) + "‰";
    if (ratioEl) ratioEl.textContent = ratioStr;
    if (prEl) prEl.textContent = "Roll " + Number(state.roll || 0).toFixed(1) + "° · Pitch " + Number(state.pitch || 0).toFixed(1) + "°";

    if (bubble) {
      // Clamp visual travel to radius 56px (~±15 deg full range)
      var maxDeg = 15;
      var nx = Math.max(-1, Math.min(1, Number(state.roll || 0) / maxDeg));
      var ny = Math.max(-1, Math.min(1, Number(state.pitch || 0) / maxDeg));
      var len = Math.sqrt(nx * nx + ny * ny);
      if (len > 1) { nx /= len; ny /= len; }
      bubble.style.transform = "translate(" + (nx * 54).toFixed(1) + "px, " + (ny * 54).toFixed(1) + "px)";
    }

    var vi = isVi();
    var color = "#10b981";
    var msg = "";
    if (state.slopeMode === "weir") {
      if (tilt <= 0.25) {
        color = "#10b981";
        msg = vi ? "✅ CÂN BẰNG CHUẨN MÁNG RĂNG CƯA (≤ 0,25°)" : "✅ LEVEL WITHIN CLARIFIER WEIR SPEC (≤ 0.25°)";
        if (!state.slopeWasLevel && state.slopeRunning) {
          state.slopeWasLevel = true;
          haptic("tick");
        }
      } else if (tilt <= 0.6) {
        state.slopeWasLevel = false;
        color = "#f59e0b";
        msg = vi ? "⚠️ Lệch nhẹ (0,25–0,60°) · Cần siết chỉnh bu-lông máng tràn" : "⚠️ Slight tilt (0.25–0.60°) · Adjust V-notch weir bolts";
      } else {
        state.slopeWasLevel = false;
        color = "#ef4444";
        msg = vi ? "❌ LỆCH CAO (> 0,60°) · Nguy cơ dòng ngắn mạch bể lắng!" : "❌ OUT OF LEVEL (> 0.60°) · Risk of clarifier short-circuiting!";
      }
    } else {
      var minS = PIPE_MIN_SLOPE[state.pipeDn] || 0.5;
      if (slopePct >= minS && slopePct <= 15) {
        color = "#10b981";
        msg = vi
          ? ("✅ ĐẠT ĐỘ DỐC TỰ LÀM SẠCH " + state.pipeDn + " (≥ " + minS + "% · TCVN 7957)")
          : ("✅ MEETS SELF-CLEANSING SLOPE " + state.pipeDn + " (≥ " + minS + "%)");
      } else if (slopePct > 15) {
        color = "#f59e0b";
        msg = vi
          ? ("⚠️ Dốc quá lớn (> 15%) · Coi chừng vận tốc vượt mức gây mài mòn ống")
          : ("⚠️ Steep slope (> 15%) · Watch max scouring velocity");
      } else {
        color = "#ef4444";
        msg = vi
          ? ("❌ CHƯA ĐẠT ĐỘ DỐC TỐI THIỂU " + state.pipeDn + " (Cần ≥ " + minS + "%, hiện " + slopePct.toFixed(2) + "%)")
          : ("❌ BELOW MIN SLOPE FOR " + state.pipeDn + " (Need ≥ " + minS + "%, now " + slopePct.toFixed(2) + "%)");
      }
    }
    if (bubble) bubble.style.background = color;
    if (statusEl) {
      statusEl.textContent = msg;
      statusEl.style.borderColor = color;
    }
  }

  /* ── Native Event Listeners ── */
  window.addEventListener("watertech:gps", function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (d.ok) {
      state.gps = d;
      state.gpsStatus = "📍 " + formatGpsLine(d);
      updateGpsChip();
      if (state.rawPhotoUrl) restampCurrentPhoto();
    } else if (d.error) {
      state.gpsStatus = "⚠️ " + d.error;
      updateGpsChip();
    }
  });

  window.addEventListener("watertech:fieldphotoready", function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (d.cancelled) return;
    if (!d.ok) {
      showToast("⚠️ " + (d.error || (isVi() ? "Không thể nhận ảnh từ camera" : "Camera capture failed")));
      return;
    }
    var payload = (window.WaterTechNative && typeof window.WaterTechNative.consumeLastFieldPhoto === "function")
      ? window.WaterTechNative.consumeLastFieldPhoto()
      : null;
    if (!payload || !payload.ok || !payload.dataUrl) {
      showToast("⚠️ " + (isVi() ? "Dữ liệu ảnh trống" : "Empty photo payload"));
      return;
    }
    handleIncomingRawPhoto(payload.dataUrl);
  });

  window.addEventListener("watertech:noisemeter", function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (d.running === false) {
      state.noiseRunning = false;
      if (d.error) showToast("⚠️ " + d.error);
      if (state.open && state.tab === "noise") renderTabBody();
      return;
    }
    if (!state.noiseRunning) state.noiseRunning = true;
    if (state.noiseHeld) return;
    if (typeof d.db === "number") {
      state.noiseDb = d.db;
      state.noiseMin = d.min;
      state.noiseMax = d.max;
      state.noiseAvg = d.avg;
      if (state.open && state.tab === "noise") paintNoiseLive();
    }
  });

  window.addEventListener("watertech:inclinometer", function (ev) {
    var d = ev && ev.detail ? ev.detail : {};
    if (d.running === false) {
      state.slopeRunning = false;
      if (state.open && state.tab === "slope") renderTabBody();
      return;
    }
    if (!state.slopeRunning) state.slopeRunning = true;
    if (state.slopeHeld) return;
    if (typeof d.tilt === "number") {
      state.pitch = d.pitch;
      state.roll = d.roll;
      state.tilt = d.tilt;
      state.slopePct = d.slopePct;
      state.zeroed = Boolean(d.zeroed);
      if (state.open && state.tab === "slope") paintSlopeLive();
    }
  });

  window.addEventListener("watertech:sv30change", function () {
    if (state.open && state.tab === "logs") renderTabBody();
  });

  window.addEventListener("watertech:vipchange", function () {
    if (state.diagnosisProvider === "fallback") {
      state.diagnosis = "";
      state.diagnosisProvider = "";
      if (state.open && state.tab === "camera") renderCameraDiagnosis();
    }
  });

  function handleIncomingRawPhoto(dataUrl) {
    var vi = isVi();
    if (state.photos.length >= 6) {
      showToast(vi ? "⚠️ Tối đa 6 ảnh cho mỗi ca hội chẩn." : "⚠️ Maximum 6 photos per diagnostic case.");
      return;
    }
    var keepOngoingTriage = Boolean(state.triageResult && state.triageResult.status === "need_more_info");
    if (!keepOngoingTriage) {
      state.diagnosis = "";
      state.diagnosisProvider = "";
      state.triageResult = null;
      state.triageHistory = [];
      state.triageAnswers = {};
      state.offlineVisionLast = null;
    }
    state.caliperOpen = (state.category === "sv30" && state.photos.length === 0);
    var catLbl = getCategoryLabel(state.category, vi).replace(/[^\w\sÀ-ỹ()./\-:+]/g, "").trim();
    var entry = {
      id: "ph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      rawUrl: dataUrl,
      stampedUrl: dataUrl,
      uploadB64: dataUrl,
      label: catLbl
    };
    state.photos.push(entry);
    state.activePhotoIdx = state.photos.length - 1;
    syncActivePhotoState();

    compressPhotoForTriage(dataUrl, function (compressed) {
      entry.uploadB64 = compressed;
    });
    stampPhotoDataUrl(
      dataUrl,
      {
        plantName: state.plantName,
        category: state.category,
        note: state.note,
        gps: state.gps,
        sensorSummary: getSensorSummaryText(),
        timestamp: formatTimestamp(new Date())
      },
      function (stamped) {
        entry.stampedUrl = stamped;
        syncActivePhotoState();
        haptic("ok");
        if (state.open && state.tab === "camera") renderTabBody();
      }
    );
  }

  /* ── Modal DOM Construction & Tab Rendering ── */
  function ensureModal() {
    var el = document.getElementById("wt-field-toolkit-modal");
    if (el) return el;
    el = document.createElement("div");
    el.id = "wt-field-toolkit-modal";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="wt-ft-sheet">' +
        '<div class="wt-ft-header">' +
          '<div class="wt-ft-title-wrap"><span class="wt-ft-badge">FIELD PRO</span><h3 id="wt-ft-title"></h3></div>' +
          '<div class="wt-ft-head-acts">' +
            '<button type="button" class="wt-glove-chip" id="wt-ft-glove-toggle" aria-pressed="false"></button>' +
            '<button type="button" class="wt-ft-close" id="wt-ft-close" aria-label="Close">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="wt-ft-tabs" id="wt-ft-tabs"></div>' +
        '<div class="wt-ft-body" id="wt-ft-body"></div>' +
      '</div>' +
      '<input type="file" id="wt-ft-file-cam" accept="image/*" capture="environment" style="display:none" />' +
      '<input type="file" id="wt-ft-file-gal" accept="image/*" multiple style="display:none" />';

    el.addEventListener("click", function (e) {
      if (e.target === el) closeToolkit();
    });
    el.querySelector("#wt-ft-close").addEventListener("click", closeToolkit);
    var gloveBtn = el.querySelector("#wt-ft-glove-toggle");
    function paintGloveChip() {
      if (!gloveBtn) return;
      var vi = isVi();
      var on = false;
      try {
        on = (window.WaterTechFieldMode && typeof window.WaterTechFieldMode.isEnabled === "function")
          ? window.WaterTechFieldMode.isEnabled()
          : (localStorage.getItem("wt_field_mode_v1") === "1");
      } catch (_) {}
      gloveBtn.classList.toggle("active", on);
      gloveBtn.setAttribute("aria-pressed", on ? "true" : "false");
      gloveBtn.textContent = on ? (vi ? "🧤 Nút lớn: BẬT" : "🧤 Glove: ON") : (vi ? "🧤 Nút lớn" : "🧤 Glove");
      gloveBtn.title = vi ? "Bật/tắt chế độ nút lớn cho kỹ sư hiện trường (đeo găng tay)" : "Toggle large glove-friendly controls for field engineers";
    }
    if (gloveBtn) {
      paintGloveChip();
      gloveBtn.addEventListener("click", function () {
        var cur = false;
        try {
          cur = (window.WaterTechFieldMode && typeof window.WaterTechFieldMode.isEnabled === "function")
            ? window.WaterTechFieldMode.isEnabled()
            : (localStorage.getItem("wt_field_mode_v1") === "1");
        } catch (_) {}
        var next = !cur;
        if (window.WaterTechFieldMode && typeof window.WaterTechFieldMode.setEnabled === "function") {
          window.WaterTechFieldMode.setEnabled(next);
        } else {
          try { localStorage.setItem("wt_field_mode_v1", next ? "1" : "0"); } catch (_) {}
          document.body.classList.toggle("wt-field-mode", next);
        }
        haptic("tick");
        paintGloveChip();
      });
      window.addEventListener("wt:field-mode", paintGloveChip);
    }

    function wireFileInput(id) {
      var inp = el.querySelector("#" + id);
      if (!inp) return;
      inp.addEventListener("change", function () {
        var files = Array.prototype.slice.call(inp.files || [], 0, Math.max(0, 6 - state.photos.length));
        inp.value = "";
        files.forEach(function (f) {
          var reader = new FileReader();
          reader.onload = function () {
            if (typeof reader.result === "string") handleIncomingRawPhoto(reader.result);
          };
          reader.readAsDataURL(f);
        });
      });
    }
    wireFileInput("wt-ft-file-cam");
    wireFileInput("wt-ft-file-gal");

    var ftSheet = el.querySelector(".wt-ft-sheet");
    if (ftSheet && window.WaterTechSwipeTabs && typeof window.WaterTechSwipeTabs.attach === "function") {
      window.WaterTechSwipeTabs.attach(ftSheet, {
        getIndex: function () {
          var idx = FT_TAB_IDS.indexOf(state.tab);
          return idx >= 0 ? idx : 0;
        },
        getCount: function () { return FT_TAB_IDS.length; },
        getTrackEl: function () { return el.querySelector("#wt-ft-body"); },
        canSwipe: function () { return Boolean(state.open); },
        ignoreSelector: ".wt-ft-tray, .wt-ft-triage-chips, .wt-ft-photo-row, .wt-ft-slope-gauge, canvas",
        onSelect: function (nextIdx, step) {
          var nextId = FT_TAB_IDS[nextIdx];
          if (nextId) switchFieldTab(nextId, step);
        }
      });
    }

    document.body.appendChild(el);
    return el;
  }

  var FT_TAB_IDS = ["camera", "noise", "slope", "logs"];

  function switchFieldTab(next, slideDir) {
    if (!next || FT_TAB_IDS.indexOf(next) === -1) return;
    if (next !== "noise" && state.noiseRunning) toggleNoiseMeter();
    if (next !== "slope" && state.slopeRunning) toggleInclinometer();
    state.tab = next;
    haptic("tick");
    renderTabs();
    renderTabBody();
    var body = document.getElementById("wt-ft-body");
    if (body) {
      body.scrollTop = 0;
      if (slideDir && window.WaterTechSwipeTabs && typeof window.WaterTechSwipeTabs.animate === "function") {
        window.WaterTechSwipeTabs.animate(body, slideDir);
      }
    }
  }

  var FT_TAB_I18N = {
    vi: { title: "🧰 Bộ Công cụ Hiện trường", camera: "📸 Ảnh & AI", noise: "🔊 Độ ồn dB", slope: "📐 Độ dốc", logs: "🧪 SV30 & Log" },
    en: { title: "🧰 Field Engineer Toolkit", camera: "📸 Photo AI", noise: "🔊 Noise dB", slope: "📐 Slope", logs: "🧪 SV30 & Logs" },
    es: { title: "🧰 Herramientas de Campo", camera: "📸 Foto IA", noise: "🔊 Ruido dB", slope: "📐 Pendiente", logs: "🧪 SV30 y Reg." },
    ja: { title: "🧰 現場エンジニアツール", camera: "📸 写真 AI", noise: "🔊 騒音計 dB", slope: "📐 勾配・水平", logs: "🧪 SV30・記録" },
    zh: { title: "🧰 现场工程师工具箱", camera: "📸 拍照 AI", noise: "🔊 噪音 dB", slope: "📐 坡度水平", logs: "🧪 SV30与记录" },
    ar: { title: "🧰 أدوات المهندس الميداني", camera: "📸 كاميرا AI", noise: "🔊 الضوضاء dB", slope: "📐 الميل", logs: "🧪 SV30 والسجل" }
  };

  function renderTabs() {
    var l = getLangCode();
    var ft = FT_TAB_I18N[l] || FT_TAB_I18N.en;
    var titleEl = document.getElementById("wt-ft-title");
    if (titleEl) titleEl.textContent = ft.title;
    var tabsEl = document.getElementById("wt-ft-tabs");
    if (!tabsEl) return;
    tabsEl.setAttribute("role", "tablist");
    var defs = [
      { id: "camera", label: ft.camera },
      { id: "noise", label: ft.noise },
      { id: "slope", label: ft.slope },
      { id: "logs", label: ft.logs }
    ];
    tabsEl.innerHTML = defs.map(function (d) {
      var active = state.tab === d.id;
      return '<button type="button" role="tab" aria-selected="' + (active ? "true" : "false") + '" class="wt-ft-tab ' + (active ? "active" : "") + '" data-ft-tab="' + d.id + '">' + d.label + '</button>';
    }).join("");
    tabsEl.querySelectorAll("[data-ft-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-ft-tab");
        var oldIdx = FT_TAB_IDS.indexOf(state.tab);
        var newIdx = FT_TAB_IDS.indexOf(next);
        var dir = newIdx > oldIdx ? 1 : (newIdx < oldIdx ? -1 : 0);
        switchFieldTab(next, dir);
      });
    });
  }

  function renderTabBody() {
    var body = document.getElementById("wt-ft-body");
    if (!body) return;
    if (state.tab === "camera") renderCameraTab(body);
    else if (state.tab === "noise") renderNoiseTab(body);
    else if (state.tab === "slope") renderSlopeTab(body);
    else renderLogsTab(body);
  }

  function renderCameraTab(body) {
    var vi = isVi();
    var cats = ["sv30", "foam", "equipment", "site"];
    var sensorSummary = getSensorSummaryText();
    body.innerHTML =
      '<div class="wt-ft-card">' +
        '<div class="wt-ft-gps-row">' +
          '<span id="wt-ft-gps-txt" class="wt-ft-gps-chip">' + esc(state.gps && state.gps.ok ? ("📍 " + formatGpsLine(state.gps)) : (state.gpsStatus || (vi ? "📍 Chưa lấy GPS" : "📍 No GPS"))) + '</span>' +
          '<button type="button" class="wt-ft-mini-btn" id="wt-ft-gps-btn">🔄 GPS</button>' +
        '</div>' +
        '<div class="wt-ft-field">' +
          '<label>' + (vi ? "Tên trạm / Công trình" : "Plant / Site Name") + '</label>' +
          '<input type="text" id="wt-ft-plant" value="' + esc(state.plantName) + '" placeholder="' + (vi ? "VD: Trạm XLNT KCN VSIP 1.000 m³/ngđ" : "e.g. Industrial WWTP 1,000 m³/d") + '" />' +
        '</div>' +
        '<div class="wt-ft-field">' +
          '<label>' + (vi ? "Hạng mục kiểm tra" : "Inspection Category") + '</label>' +
          '<div class="wt-ft-pills">' +
            cats.map(function (c) {
              return '<button type="button" class="wt-ft-pill ' + (state.category === c ? "active" : "") + '" data-ft-cat="' + c + '">' + getCategoryLabel(c, vi) + '</button>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="wt-ft-field">' +
          '<label>' + (vi ? "Ghi chú nhanh (màu bùn, mùi, áp suất, lưu lượng...)" : "Field Notes (color, odor, pressure, flow...)") + '</label>' +
          '<textarea id="wt-ft-note" rows="2" placeholder="' + (vi ? "VD: SV30 sau 30p = 650 mL/L, nước trên trong, DO bể hiếu khí 1.8 mg/L" : "e.g. SV30 at 30 min = 650 mL/L, clear supernatant, DO = 1.8 mg/L") + '">' + esc(state.note) + '</textarea>' +
        '</div>' +
        (sensorSummary ? '<div class="wt-ft-attached-sensors">📎 ' + esc(sensorSummary) + ' <button type="button" id="wt-ft-clr-sens" class="wt-ft-link-btn">✕</button></div>' : '') +
        '<div class="wt-ft-btn-row cols-2">' +
          '<button type="button" class="wt-ft-btn primary" id="wt-ft-btn-cam">📷 ' + (vi ? "Chụp ảnh GPS" : "GPS Photo") + '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-btn-gal">🖼️ ' + (vi ? "Chọn ảnh" : "Gallery") + '</button>' +
        '</div>' +
      '</div>' +

      (state.stampedPhotoUrl
        ? '<div class="wt-ft-card">' +
            '<div class="wt-ft-tray-head">' +
              '<span class="wt-ft-sub">📸 ' + (vi ? ("Hồ sơ ca bệnh (" + state.photos.length + "/6 ảnh)") : ("Diagnostic Case (" + state.photos.length + "/6 photos)")) + '</span>' +
              '<button type="button" class="wt-ft-mini-btn danger" id="wt-ft-new-case">↺ ' + (vi ? "Ca mới" : "New Case") + '</button>' +
            '</div>' +
            '<div class="wt-ft-tray-strip">' +
              state.photos.map(function (ph, idx) {
                var act = idx === state.activePhotoIdx;
                return '<div class="wt-ft-tray-item' + (act ? " active" : "") + '">' +
                  '<button type="button" class="wt-ft-tray-sel" data-ph-idx="' + idx + '" aria-label="' + (vi ? ("Xem ảnh " + (idx + 1)) : ("View photo " + (idx + 1))) + '">' +
                    '<img src="' + ph.stampedUrl + '" alt="Photo ' + (idx + 1) + '" />' +
                    '<span class="wt-ft-tray-num">#' + (idx + 1) + '</span>' +
                  '</button>' +
                  '<button type="button" class="wt-ft-tray-del" data-ph-del="' + idx + '" aria-label="' + (vi ? ("Xóa ảnh " + (idx + 1)) : ("Remove photo " + (idx + 1))) + '">×</button>' +
                '</div>';
              }).join("") +
              (state.photos.length < 6
                ? '<button type="button" class="wt-ft-tray-add" id="wt-ft-tray-add">＋<small>' + (vi ? "Thêm" : "Add") + '</small></button>'
                : '') +
            '</div>' +
            (state.caliperOpen
              ? '<div class="wt-ft-caliper-wrap" id="wt-ft-caliper-wrap">' +
                  '<img id="wt-ft-caliper-img" class="wt-ft-photo" src="' + (state.rawPhotoUrl || state.stampedPhotoUrl) + '" alt="SV30 Caliper" />' +
                  '<div class="wt-ft-cal-line top" data-cal="top" style="top:' + (state.caliperTop * 100).toFixed(1) + '%;"><span>1000 mL ⇅</span></div>' +
                  '<div class="wt-ft-cal-line sludge" data-cal="sludge" style="top:' + (state.caliperSludge * 100).toFixed(1) + '%;"><span>' + (vi ? "Mặt bùn ⇅" : "Sludge ⇅") + '</span></div>' +
                  '<div class="wt-ft-cal-line bot" data-cal="bot" style="top:' + (state.caliperBot * 100).toFixed(1) + '%;"><span>0 mL ⇅</span></div>' +
                '</div>' +
                '<div class="wt-ft-cal-bar">' +
                  '<div class="wt-ft-cal-stat"><span>SV30</span><strong id="wt-ft-cal-sv30">' + computeCaliperSv30() + ' mL/L</strong></div>' +
                  '<div class="wt-ft-cal-stat"><span>MLSS (mg/L)</span><input type="number" id="wt-ft-cal-mlss" value="' + state.mlssInput + '" min="200" max="15000" step="100" /></div>' +
                  '<div class="wt-ft-cal-stat"><span>SVI</span><strong id="wt-ft-cal-svi">' + Math.round((state.caliperSv30 * 1000) / Math.max(100, state.mlssInput)) + ' mL/g</strong></div>' +
                '</div>' +
                '<div class="wt-ft-btn-row cols-1" style="margin-top:8px;">' +
                  '<button type="button" class="wt-ft-btn primary" id="wt-ft-cal-run">✅ ' + (vi ? "Chẩn đoán SV30 Offline" : "Diagnose SV30 Offline") + '</button>' +
                '</div>'
              : '<img id="wt-ft-photo-preview" class="wt-ft-photo" src="' + state.stampedPhotoUrl + '" alt="Stamped Field Photo" />') +
            '<div class="wt-ft-btn-row cols-3" style="margin-top:10px;">' +
              '<button type="button" class="wt-ft-btn gold" id="wt-ft-btn-ai">🩺 ' + (vi ? ("Bác sĩ AI (" + state.photos.length + " ảnh)") : ("AI Doctor (" + state.photos.length + ")")) + '</button>' +
              '<button type="button" class="wt-ft-btn offline" id="wt-ft-btn-offline">⚡ ' + (vi ? "AI Offline" : "Offline AI") + '</button>' +
              '<button type="button" class="wt-ft-btn secondary" id="wt-ft-btn-caliper">📏 ' + (state.caliperOpen ? (vi ? "Ẩn thước" : "Hide Ruler") : (vi ? "Thước SV30" : "SV30 Ruler")) + '</button>' +
              '<button type="button" class="wt-ft-btn primary" id="wt-ft-btn-pdf">📄 ' + (vi ? "Xuất PDF" : "Export PDF") + '</button>' +
              '<button type="button" class="wt-ft-btn secondary" id="wt-ft-btn-save">💾 ' + (vi ? "Lưu Log" : "Save Log") + '</button>' +
              '<button type="button" class="wt-ft-btn secondary" id="wt-ft-btn-shareimg">📤 ' + (vi ? "Gửi ảnh" : "Share JPG") + '</button>' +
            '</div>' +
            '<div id="wt-ft-diag-box" class="wt-ft-diag-box" style="display:none;"></div>' +
          '</div>'
        : '<div class="wt-ft-empty">' +
            (vi
              ? "🩺 Chụp hoặc chọn <b>1–6 ảnh sự cố</b> (bọt/váng bể lắng, bình SV30, màng MBR/RO, cống, thiết bị...).<br><b>Bác sĩ AI</b> sẽ phân tích đa tiêu chí, hỏi thêm đúng 2–3 câu chốt bệnh (chọn nhanh bằng nút) rồi xuất <b>Biên bản PDF A4</b>!"
              : "🩺 Capture or pick <b>1–6 field photos</b> (basin foam/scum, SV30 jar, MBR/RO membrane, sewer, equipment...).<br><b>AI Field Doctor</b> runs multi-criteria differential triage, asks 2–3 targeted questions, and exports an <b>A4 PDF Report</b>!") +
          '</div>');

    renderCameraDiagnosis();

    body.querySelector("#wt-ft-gps-btn").addEventListener("click", refreshGps);
    var plantInp = body.querySelector("#wt-ft-plant");
    plantInp.addEventListener("input", function () {
      state.plantName = plantInp.value;
      try { localStorage.setItem(PLANT_KEY, state.plantName); } catch (_) {}
    });
    plantInp.addEventListener("blur", function () { if (state.rawPhotoUrl) restampCurrentPhoto(); });

    var noteInp = body.querySelector("#wt-ft-note");
    noteInp.addEventListener("input", function () { state.note = noteInp.value; });
    noteInp.addEventListener("blur", function () { if (state.rawPhotoUrl) restampCurrentPhoto(); });

    body.querySelectorAll("[data-ft-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.category = b.getAttribute("data-ft-cat");
        haptic("tick");
        renderCameraTab(body);
        if (state.rawPhotoUrl) restampCurrentPhoto();
      });
    });

    var clrSens = body.querySelector("#wt-ft-clr-sens");
    if (clrSens) {
      clrSens.addEventListener("click", function () {
        state.attachedNoise = null;
        state.attachedSlope = null;
        renderCameraTab(body);
        if (state.rawPhotoUrl) restampCurrentPhoto();
      });
    }

    body.querySelector("#wt-ft-btn-cam").addEventListener("click", function () {
      haptic("tick");
      if (window.WaterTechNative && window.WaterTechNative.isAvailable() && typeof window.WaterTechNative.captureFieldPhoto === "function") {
        window.WaterTechNative.captureFieldPhoto();
      } else {
        var inp = document.getElementById("wt-ft-file-cam");
        if (inp) inp.click();
      }
    });

    body.querySelector("#wt-ft-btn-gal").addEventListener("click", function () {
      haptic("tick");
      if (window.WaterTechNative && window.WaterTechNative.isAvailable() && typeof window.WaterTechNative.pickFieldPhoto === "function") {
        window.WaterTechNative.pickFieldPhoto();
      } else {
        var inp = document.getElementById("wt-ft-file-gal");
        if (inp) inp.click();
      }
    });

    var offBtn = body.querySelector("#wt-ft-btn-offline");
    if (offBtn) {
      offBtn.addEventListener("click", function () {
        if (state.caliperOpen) {
          state.caliperOpen = false;
          renderCameraTab(body);
        }
        runOfflineEdgeVision();
      });
    }

    var calToggleBtn = body.querySelector("#wt-ft-btn-caliper");
    if (calToggleBtn) {
      calToggleBtn.addEventListener("click", function () {
        state.caliperOpen = !state.caliperOpen;
        haptic("tick");
        renderCameraTab(body);
        if (state.caliperOpen) runOpticalSv30Diagnosis();
      });
    }

    var calWrap = body.querySelector("#wt-ft-caliper-wrap");
    if (calWrap) {
      var updateCalReadout = function () {
        var sv = computeCaliperSv30();
        var svEl = body.querySelector("#wt-ft-cal-sv30");
        var sviEl = body.querySelector("#wt-ft-cal-svi");
        if (svEl) svEl.textContent = sv + " mL/L";
        if (sviEl) sviEl.textContent = Math.round((sv * 1000) / Math.max(100, Number(state.mlssInput) || 3000)) + " mL/g";
      };
      calWrap.querySelectorAll(".wt-ft-cal-line").forEach(function (lineEl) {
        var which = lineEl.getAttribute("data-cal");
        var onMove = function (clientY) {
          var rect = calWrap.getBoundingClientRect();
          if (rect.height < 20) return;
          var frac = Math.max(0.03, Math.min(0.97, (clientY - rect.top) / rect.height));
          if (which === "top") state.caliperTop = Math.min(frac, state.caliperSludge - 0.04);
          else if (which === "bot") state.caliperBot = Math.max(frac, state.caliperSludge + 0.04);
          else state.caliperSludge = Math.max(state.caliperTop + 0.02, Math.min(state.caliperBot - 0.02, frac));
          var val = which === "top" ? state.caliperTop : (which === "bot" ? state.caliperBot : state.caliperSludge);
          lineEl.style.top = (val * 100).toFixed(1) + "%";
          updateCalReadout();
        };
        lineEl.addEventListener("pointerdown", function (ev) {
          ev.preventDefault();
          try { lineEl.setPointerCapture(ev.pointerId); } catch (_) {}
          var moveH = function (e2) { e2.preventDefault(); onMove(e2.clientY); };
          var upH = function () {
            lineEl.removeEventListener("pointermove", moveH);
            lineEl.removeEventListener("pointerup", upH);
            lineEl.removeEventListener("pointercancel", upH);
          };
          lineEl.addEventListener("pointermove", moveH);
          lineEl.addEventListener("pointerup", upH);
          lineEl.addEventListener("pointercancel", upH);
        });
      });
      var mlssInp = body.querySelector("#wt-ft-cal-mlss");
      if (mlssInp) mlssInp.addEventListener("input", function () {
        state.mlssInput = Math.max(100, parseFloat(mlssInp.value) || 3000);
        updateCalReadout();
      });
      var calRun = body.querySelector("#wt-ft-cal-run");
      if (calRun) calRun.addEventListener("click", runOpticalSv30Diagnosis);
      var calClose = body.querySelector("#wt-ft-cal-close");
      if (calClose) calClose.addEventListener("click", function () {
        state.caliperOpen = false;
        renderCameraTab(body);
      });
    }

    var aiBtn = body.querySelector("#wt-ft-btn-ai");
    if (aiBtn) aiBtn.addEventListener("click", function () { runAiVisionDiagnosis({ isFollowUp: false, forceConclude: false }); });

    var newCaseBtn = body.querySelector("#wt-ft-new-case");
    if (newCaseBtn) newCaseBtn.addEventListener("click", function () {
      resetTriageSession(true);
      haptic("tick");
      renderCameraTab(body);
    });
    body.querySelectorAll("[data-ph-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.activePhotoIdx = parseInt(b.getAttribute("data-ph-idx"), 10) || 0;
        syncActivePhotoState();
        haptic("tick");
        renderCameraTab(body);
      });
    });
    body.querySelectorAll("[data-ph-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = parseInt(b.getAttribute("data-ph-del"), 10);
        if (isFinite(idx) && idx >= 0 && idx < state.photos.length) {
          state.photos.splice(idx, 1);
          syncActivePhotoState();
          if (!state.photos.length) resetTriageSession(false);
          haptic("tick");
          renderCameraTab(body);
        }
      });
    });
    var trayAdd = body.querySelector("#wt-ft-tray-add");
    if (trayAdd) trayAdd.addEventListener("click", function () {
      var gal = body.querySelector("#wt-ft-btn-gal");
      if (gal) gal.click();
    });

    var saveBtn = body.querySelector("#wt-ft-btn-save");
    if (saveBtn) saveBtn.addEventListener("click", saveCurrentLogToVault);

    var pdfBtn = body.querySelector("#wt-ft-btn-pdf");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", function () {
        exportReportPdf({
          plantName: state.plantName,
          category: state.category,
          timestamp: formatTimestamp(new Date()),
          gpsText: formatGpsLine(state.gps),
          sensorSummary: getSensorSummaryText(),
          note: state.note,
          diagnosis: state.diagnosis,
          photoUrl: state.stampedPhotoUrl
        });
      });
    }

    var shareImgBtn = body.querySelector("#wt-ft-btn-shareimg");
    if (shareImgBtn) shareImgBtn.addEventListener("click", exportStampedPhoto);
  }

  function renderNoiseTab(body) {
    var vi = isVi();
    body.innerHTML =
      '<div class="wt-ft-card wt-ft-center">' +
        '<div class="wt-ft-sub">' + (vi ? "ĐO ĐỘ ỒN PHÒNG MÁY THỔI KHÍ / MÔI TRƯỜNG" : "BLOWER ROOM & AMBIENT NOISE METER") + '</div>' +
        '<div class="wt-ft-big-readout"><span id="wt-ft-db-val">' + (state.noiseDb != null ? state.noiseDb.toFixed(1) : "--.-") + '</span><small> dB</small></div>' +
        '<div class="wt-ft-meter-track"><div id="wt-ft-db-bar" class="wt-ft-meter-fill" style="width:12%;"></div></div>' +
        '<div id="wt-ft-db-zone" class="wt-ft-status-box">' + (vi ? "Bấm Bắt đầu đo để đọc mức ồn thực tế từ micro" : "Tap Start to measure live sound level") + '</div>' +
        '<div class="wt-ft-stat-grid">' +
          '<div class="wt-ft-stat"><span>Min</span><strong id="wt-ft-db-min">' + (state.noiseMin != null ? state.noiseMin.toFixed(1) + " dB" : "--") + '</strong></div>' +
          '<div class="wt-ft-stat"><span>Avg</span><strong id="wt-ft-db-avg">' + (state.noiseAvg != null ? state.noiseAvg.toFixed(1) + " dB" : "--") + '</strong></div>' +
          '<div class="wt-ft-stat"><span>Peak</span><strong id="wt-ft-db-max">' + (state.noiseMax != null ? state.noiseMax.toFixed(1) + " dB" : "--") + '</strong></div>' +
        '</div>' +
        '<div class="wt-ft-btn-row cols-3" style="margin-top:12px;">' +
          '<button type="button" class="wt-ft-btn ' + (state.noiseRunning ? "gold" : "primary") + '" id="wt-ft-noise-toggle">' +
            (state.noiseRunning ? (vi ? "⏹ Dừng đo" : "⏹ Stop") : (vi ? "▶ Bắt đầu đo" : "▶ Start Meter")) +
          '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-noise-hold">' +
            (state.noiseHeld ? (vi ? "▶ Tiếp tục" : "▶ Resume") : (vi ? "⏸ Giữ số" : "⏸ Hold")) +
          '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-noise-attach">📎 ' + (vi ? "Đính báo cáo" : "Attach") + '</button>' +
        '</div>' +
        '<div class="wt-ft-calib-row">' +
          '<label>' + (vi ? "Hiệu chuẩn Mic (Offset):" : "Mic Calibration Offset:") + ' <b id="wt-ft-off-lbl">' + (state.noiseOffset >= 0 ? "+" : "") + state.noiseOffset.toFixed(1) + ' dB</b></label>' +
          '<input type="range" id="wt-ft-off-rng" min="-12" max="12" step="0.5" value="' + state.noiseOffset + '" />' +
        '</div>' +
      '</div>' +
      '<div class="wt-ft-card">' +
        '<div class="wt-ft-sub" style="margin-bottom:8px;">' + (vi ? "NGƯỠNG ĐỐI CHIẾU NHANH (QCVN 26:2010 & OSHA)" : "REFERENCE THRESHOLDS (AMBIENT & OSHA)") + '</div>' +
        '<div class="wt-ft-ref-list">' +
          '<div>🟢 <b>≤ 55 dBA:</b> ' + (vi ? "Khu thông thường ban đêm (21h–6h) · QCVN 26" : "Nighttime residential/ambient limit") + '</div>' +
          '<div>🔵 <b>≤ 70 dBA:</b> ' + (vi ? "Khu thông thường ban ngày (6h–21h) · QCVN 26" : "Daytime general ambient limit") + '</div>' +
          '<div>🟠 <b>70–85 dBA:</b> ' + (vi ? "Ồn cơ khí cao — kiểm tra gối bi / ống giảm thanh blower" : "High mechanical noise — check blower bearings/silencer") + '</div>' +
          '<div>🔴 <b>≥ 85 dBA:</b> ' + (vi ? "Ngưỡng bảo hộ lao động (OSHA/QCVN 24) — bắt buộc nút bịt tai!" : "OSHA Action Level — mandatory hearing protection!") + '</div>' +
        '</div>' +
        '<div class="wt-ft-footnote">' + (vi ? "* Micro điện thoại dùng sàng lọc hiện trường (±3 dB); đo nghiệm thu pháp lý dùng máy đo chuẩn IEC 61672." : "* Smartphone mic is for field screening (±3 dB); legal compliance requires a Class 1/2 IEC 61672 meter.") + '</div>' +
      '</div>';

    paintNoiseLive();

    body.querySelector("#wt-ft-noise-toggle").addEventListener("click", toggleNoiseMeter);
    body.querySelector("#wt-ft-noise-hold").addEventListener("click", function () {
      state.noiseHeld = !state.noiseHeld;
      haptic("tick");
      renderNoiseTab(body);
    });
    body.querySelector("#wt-ft-noise-attach").addEventListener("click", function () {
      if (state.noiseDb == null) {
        showToast(vi ? "ℹ️ Hãy đo vài giây trước khi đính kết quả." : "ℹ️ Run meter first before attaching.");
        return;
      }
      state.attachedNoise = { db: state.noiseDb, min: state.noiseMin || state.noiseDb, max: state.noiseMax || state.noiseDb, avg: state.noiseAvg || state.noiseDb };
      haptic("ok");
      showToast(vi ? ("📎 Đã đính độ ồn " + state.noiseDb.toFixed(1) + " dB vào Nhật ký ảnh!") : ("📎 Attached " + state.noiseDb.toFixed(1) + " dB to Field Log!"));
      if (state.rawPhotoUrl) restampCurrentPhoto();
    });
    var offRng = body.querySelector("#wt-ft-off-rng");
    offRng.addEventListener("input", function () {
      state.noiseOffset = parseFloat(offRng.value) || 0;
      var lbl = document.getElementById("wt-ft-off-lbl");
      if (lbl) lbl.textContent = (state.noiseOffset >= 0 ? "+" : "") + state.noiseOffset.toFixed(1) + " dB";
      try { localStorage.setItem(NOISE_OFFSET_KEY, String(state.noiseOffset)); } catch (_) {}
      if (window.WaterTechNative && typeof window.WaterTechNative.setNoiseOffset === "function") {
        window.WaterTechNative.setNoiseOffset(state.noiseOffset);
      }
    });
  }

  function renderSlopeTab(body) {
    var vi = isVi();
    var pipes = ["DN110", "DN160", "DN200", "DN300"];
    body.innerHTML =
      '<div class="wt-ft-card wt-ft-center">' +
        '<div class="wt-ft-pills" style="justify-content:center;margin-bottom:10px;">' +
          '<button type="button" class="wt-ft-pill ' + (state.slopeMode === "weir" ? "active" : "") + '" data-sl-mode="weir">⚖️ ' + (vi ? "Máng răng cưa (±0,25°)" : "Clarifier Weir (±0.25°)") + '</button>' +
          '<button type="button" class="wt-ft-pill ' + (state.slopeMode === "pipe" ? "active" : "") + '" data-sl-mode="pipe">📏 ' + (vi ? "Ống tự chảy (TCVN 7957)" : "Gravity Pipe Slope") + '</button>' +
        '</div>' +
        (state.slopeMode === "pipe"
          ? '<div class="wt-ft-pills" style="justify-content:center;margin-bottom:10px;">' +
              pipes.map(function (p) {
                return '<button type="button" class="wt-ft-pill ' + (state.pipeDn === p ? "active" : "") + '" data-pipe-dn="' + p + '">' + p + ' (≥' + PIPE_MIN_SLOPE[p] + '%)</button>';
              }).join("") +
            '</div>'
          : '') +
        '<div class="wt-ft-bullseye">' +
          '<div class="wt-ft-ring outer"></div>' +
          '<div class="wt-ft-ring inner"></div>' +
          '<div class="wt-ft-cross-h"></div>' +
          '<div class="wt-ft-cross-v"></div>' +
          '<div id="wt-ft-bubble" class="wt-ft-bubble"></div>' +
        '</div>' +
        '<div id="wt-ft-pr-val" class="wt-ft-footnote" style="margin-top:6px;">Roll 0.0° · Pitch 0.0°</div>' +
        '<div id="wt-ft-slope-status" class="wt-ft-status-box" style="margin-top:8px;">' + (vi ? "Đặt cạnh máy áp lên máng tràn hoặc thân ống rồi bấm Bắt đầu đo" : "Place device edge on weir or pipe and tap Start") + '</div>' +
        '<div class="wt-ft-stat-grid cols4">' +
          '<div class="wt-ft-stat"><span>' + (vi ? "Góc nghiêng" : "Tilt") + '</span><strong id="wt-ft-tilt-val">0.00°</strong></div>' +
          '<div class="wt-ft-stat"><span>' + (vi ? "Độ dốc %" : "Slope %") + '</span><strong id="wt-ft-slope-pct">0.00%</strong></div>' +
          '<div class="wt-ft-stat"><span>' + (vi ? "Độ dốc ‰" : "Permille") + '</span><strong id="wt-ft-slope-pm">0.0‰</strong></div>' +
          '<div class="wt-ft-stat"><span>' + (vi ? "Tỷ lệ" : "Ratio") + '</span><strong id="wt-ft-slope-ratio">1 : ∞</strong></div>' +
        '</div>' +
        '<div class="wt-ft-btn-row cols-4" style="margin-top:12px;">' +
          '<button type="button" class="wt-ft-btn ' + (state.slopeRunning ? "gold" : "primary") + '" id="wt-ft-slope-toggle">' +
            (state.slopeRunning ? (vi ? "⏹ Dừng đo" : "⏹ Stop") : (vi ? "▶ Bắt đầu đo" : "▶ Start Level")) +
          '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-slope-zero">' + (state.zeroed ? (vi ? "↺ Hủy mốc 0" : "↺ Clear Zero") : (vi ? "🎯 Đặt mốc 0" : "🎯 Zero / Tare")) + '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-slope-hold">' + (state.slopeHeld ? (vi ? "▶ Tiếp tục" : "▶ Resume") : (vi ? "⏸ Giữ số" : "⏸ Hold")) + '</button>' +
          '<button type="button" class="wt-ft-btn secondary" id="wt-ft-slope-attach">📎 ' + (vi ? "Đính báo cáo" : "Attach") + '</button>' +
        '</div>' +
      '</div>';

    paintSlopeLive();

    body.querySelectorAll("[data-sl-mode]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.slopeMode = b.getAttribute("data-sl-mode");
        haptic("tick");
        renderSlopeTab(body);
      });
    });
    body.querySelectorAll("[data-pipe-dn]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.pipeDn = b.getAttribute("data-pipe-dn");
        haptic("tick");
        renderSlopeTab(body);
      });
    });
    body.querySelector("#wt-ft-slope-toggle").addEventListener("click", toggleInclinometer);
    body.querySelector("#wt-ft-slope-zero").addEventListener("click", function () {
      if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
        if (state.zeroed) {
          window.WaterTechNative.resetInclinometerZero();
          state.zeroed = false;
        } else {
          window.WaterTechNative.zeroInclinometer();
          state.zeroed = true;
        }
        haptic("ok");
        renderSlopeTab(body);
      }
    });
    body.querySelector("#wt-ft-slope-hold").addEventListener("click", function () {
      state.slopeHeld = !state.slopeHeld;
      haptic("tick");
      renderSlopeTab(body);
    });
    body.querySelector("#wt-ft-slope-attach").addEventListener("click", function () {
      state.attachedSlope = { tilt: state.tilt, slopePct: state.slopePct, mode: state.slopeMode, pipeDn: state.pipeDn };
      haptic("ok");
      showToast(vi ? ("📎 Đã đính độ dốc " + state.slopePct.toFixed(2) + "% (" + state.tilt.toFixed(2) + "°) vào Báo cáo!") : ("📎 Attached slope " + state.slopePct.toFixed(2) + "% to Field Report!"));
      if (state.rawPhotoUrl) restampCurrentPhoto();
    });
  }

  function renderLogsTab(body) {
    var vi = isVi();
    var sv30St = (window.WaterTechNative && typeof window.WaterTechNative.getSv30Status === "function")
      ? window.WaterTechNative.getSv30Status()
      : { active: false, stage: 0, remainingSec: 0 };
    var sv30Active = Boolean(sv30St && sv30St.active);
    var remMin = Math.floor(Math.max(0, Number(sv30St.remainingSec || 0)) / 60);
    var remSec = Math.floor(Math.max(0, Number(sv30St.remainingSec || 0)) % 60);

    var svi = state.mlssInput > 0 ? Math.round((state.sv30Input * 1000) / state.mlssInput) : 0;
    var sviVerdict = svi < 70
      ? (vi ? "⚠️ Bùn già / Pin-floc (< 70)" : "⚠️ Old sludge / Pin-floc (< 70)")
      : (svi <= 150
        ? (vi ? "✅ Bùn khỏe, lắng tốt (80–150)" : "✅ Healthy settling (80–150)")
        : (svi <= 200
          ? (vi ? "🟠 Bắt đầu khó lắng (150–200)" : "🟠 Watch bulking trend (150–200)")
          : (vi ? "🔴 Nguy cơ Bulking sợi (> 200)!" : "🔴 Filamentous Bulking risk (> 200)!")));

    var logs = loadLogs();

    body.innerHTML =
      '<div class="wt-ft-card">' +
        '<div class="wt-ft-sub">🧪 ' + (vi ? "ĐỒNG HỒ SV30 CHẠY NỀN (30P + 120P N₂)" : "BACKGROUND SV30 FIELD TIMER (30M + 120M N₂)") + '</div>' +
        '<div class="wt-ft-footnote" style="margin:6px 0 10px;">' +
          (sv30Active
            ? (vi ? ("⏱️ Đang chạy Mốc " + (sv30St.stage === 2 ? "2/2 (120p N₂)" : "1/2 (30p SV30)") + " · còn " + String(remMin).padStart(2, "0") + ":" + String(remSec).padStart(2, "0"))
                  : ("⏱️ Stage " + (sv30St.stage === 2 ? "2/2 (120m N₂)" : "1/2 (30m SV30)") + " · " + String(remMin).padStart(2, "0") + ":" + String(remSec).padStart(2, "0") + " left"))
            : (vi ? "Báo chuông/rung đúng phút 30 (đọc SV30) & phút 120 (kiểm tra bùn nổi N₂) kể cả khi khóa máy." : "Alerts at 30 min (SV30) & 120 min (Rising N₂ check) even with screen locked.")) +
        '</div>' +
        '<div class="wt-ft-btn-row ' + (!sv30Active ? "cols-timer" : "cols-1") + '">' +
          (!sv30Active
            ? '<button type="button" class="wt-ft-btn primary" id="wt-ft-sv30-go">▶ ' + (vi ? "Chạy SV30 (30p + 120p)" : "Start SV30 (30m + 120m)") + '</button>' +
              '<button type="button" class="wt-ft-btn secondary" id="wt-ft-sv30-test">⚡ ' + (vi ? "Thử 1p" : "1m Demo") + '</button>'
            : '<button type="button" class="wt-ft-btn gold" id="wt-ft-sv30-stop">⏹ ' + (vi ? "Dừng đồng hồ" : "Stop Timer") + '</button>') +
        '</div>' +
      '</div>' +

      '<div class="wt-ft-card">' +
        '<div class="wt-ft-sub">🧮 ' + (vi ? "TÍNH NHANH CHỈ SỐ SVI TẠI BỂ" : "QUICK FIELD SVI CALCULATOR") + '</div>' +
        '<div class="wt-ft-svi-row">' +
          '<div><label>SV30 (mL/L)</label><input type="number" id="wt-ft-sv30-num" value="' + state.sv30Input + '" min="0" max="1000" step="10" inputmode="decimal" /></div>' +
          '<div><label>MLSS (mg/L)</label><input type="number" id="wt-ft-mlss-num" value="' + state.mlssInput + '" min="1" max="30000" step="100" inputmode="decimal" /></div>' +
          '<div class="wt-ft-svi-res"><span>SVI</span><strong id="wt-ft-svi-out">' + svi + ' mL/g</strong></div>' +
        '</div>' +
        '<div id="wt-ft-svi-warn" role="alert" style="display:none;margin-top:8px;padding:8px 10px;border-radius:10px;background:#fef2f2;border:1.5px solid #dc2626;color:#991b1b;font-size:13px;font-weight:700;line-height:1.4;"></div>' +
        '<div id="wt-ft-svi-verdict" class="wt-ft-footnote" style="margin-top:6px;font-weight:700;">' + sviVerdict + '</div>' +
        '<div class="wt-ft-footnote" style="margin-top:4px;">SVI = SV30 (mL/L) × 1000 / MLSS (mg/L) → mL/g</div>' +
        '<div class="wt-ft-btn-row cols-1" style="margin-top:10px;">' +
          '<button type="button" class="wt-ft-btn primary" id="wt-ft-svi-save">💾 ' + (vi ? "Lưu ca trực" : "Save Round") + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="wt-ft-card">' +
        '<div class="wt-ft-sub">🔄 ' + (vi ? "ĐỔI ĐƠN VỊ & TẢI LƯỢNG (8,34 · OFFLINE)" : "UNIT & MASS-LOAD CONVERTER (8.34 · OFFLINE)") + '</div>' +
        '<div class="wt-ft-svi-row" style="margin-top:8px;">' +
          '<div><label>' + (vi ? "Lưu lượng Q" : "Flow Q") + '</label><input type="number" id="wt-ft-uc-q" value="' + (state.ucFlow != null ? state.ucFlow : 1) + '" min="0" step="0.1" inputmode="decimal" /></div>' +
          '<div><label>' + (vi ? "Đơn vị Q" : "Flow Unit") + '</label><select id="wt-ft-uc-unit" class="wt-ft-select">' +
            '<option value="mgd"' + ((state.ucUnit || "m3d") === "mgd" ? " selected" : "") + '>MGD</option>' +
            '<option value="m3h"' + ((state.ucUnit || "m3d") === "m3h" ? " selected" : "") + '>m³/h</option>' +
            '<option value="m3d"' + ((state.ucUnit || "m3d") === "m3d" ? " selected" : "") + '>m³/d</option>' +
            '<option value="gpm"' + ((state.ucUnit || "m3d") === "gpm" ? " selected" : "") + '>gpm</option>' +
          '</select></div>' +
          '<div><label>' + (vi ? "Nồng độ (mg/L)" : "Conc (mg/L)") + '</label><input type="number" id="wt-ft-uc-c" value="' + (state.ucConc != null ? state.ucConc : 200) + '" min="0" step="10" inputmode="decimal" /></div>' +
        '</div>' +
        '<div id="wt-ft-uc-warn" role="alert" style="display:none;margin-top:8px;padding:8px 10px;border-radius:10px;background:#fef2f2;border:1.5px solid #dc2626;color:#991b1b;font-size:13px;font-weight:700;"></div>' +
        '<div id="wt-ft-uc-out" class="wt-ft-uc-out"></div>' +
        '<div class="wt-ft-footnote" style="margin-top:4px;">' + (vi ? "1 MGD = 3.785,41 m³/d = 157,73 m³/h = 694,44 gpm · lb/day = Q(MGD)×C(mg/L)×8,34 · kg/day = Q(m³/d)×C(mg/L)/1000" : "1 MGD = 3,785.41 m³/d = 157.73 m³/h = 694.44 gpm · lb/day = Q(MGD)×C(mg/L)×8.34 · kg/day = Q(m³/d)×C(mg/L)/1000") + '</div>' +
      '</div>' +

      '<div class="wt-ft-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<div class="wt-ft-sub">📋 ' + (vi ? "NHẬT KÝ HIỆN TRƯỜNG ĐÃ LƯU OFFLINE (" : "SAVED OFFLINE FIELD LOGS (") + logs.length + ')</div>' +
          (logs.length > 0
            ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                '<select id="wt-ft-csv-delim" class="wt-ft-select" style="width:auto;min-height:36px;padding:4px 8px;font-size:12px;" aria-label="CSV delimiter">' +
                  '<option value=","' + (detectDefaultCsvDelim() === "," ? " selected" : "") + '>CSV ( , US/ISO )</option>' +
                  '<option value=";"' + (detectDefaultCsvDelim() === ";" ? " selected" : "") + '>CSV ( ; EU/VN )</option>' +
                '</select>' +
                '<button type="button" class="wt-ft-mini-btn" id="wt-ft-export-csv">📥 CSV</button>' +
                '<button type="button" class="wt-ft-mini-btn" id="wt-ft-export-xls">📊 Excel</button>' +
              '</div>'
            : '') +
        '</div>' +
        (logs.length === 0
          ? '<div class="wt-ft-footnote">' + (vi ? "Chưa có nhật ký nào. Hãy sang tab Ảnh & AI để chụp và lưu biên bản đầu tiên." : "No saved logs yet. Capture and save your first inspection in Photo AI tab.") + '</div>'
          : '<div class="wt-ft-log-list">' +
              logs.map(function (lg, idx) {
                return '<div class="wt-ft-log-item">' +
                  (lg.thumbUrl ? '<img class="wt-ft-log-thumb" src="' + lg.thumbUrl + '" alt="Log" />' : '<div class="wt-ft-log-thumb empty">📋</div>') +
                  '<div class="wt-ft-log-info">' +
                    '<div class="wt-ft-log-title">' + esc(lg.plantName) + ' · <span>' + (entryKind(lg) === "round" ? (vi ? "Ca trực" : "Round") : getCategoryLabel(lg.category, vi)) + '</span></div>' +
                    '<div class="wt-ft-log-meta">' + esc(lg.timestamp) + ' · 📍 ' + esc(lg.gpsText || "N/A") + '</div>' +
                    (lg.sensorSummary ? '<div class="wt-ft-log-meta">📎 ' + esc(lg.sensorSummary) + '</div>' : '') +
                    (lg.note ? '<div class="wt-ft-log-note">' + esc(lg.note.slice(0, 110)) + '</div>' : '') +
                    '<div class="wt-ft-log-acts">' +
                      '<button type="button" class="wt-ft-mini-btn" data-log-pdf="' + idx + '">📄 PDF</button>' +
                      '<button type="button" class="wt-ft-mini-btn danger" data-log-del="' + idx + '">🗑️ ' + (vi ? "Xóa" : "Delete") + '</button>' +
                    '</div>' +
                  '</div>' +
                '</div>';
              }).join("") +
            '</div>') +
      '</div>';

    var goBtn = body.querySelector("#wt-ft-sv30-go");
    if (goBtn) goBtn.addEventListener("click", function () {
      if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
        window.WaterTechNative.startSv30Timer(30, 120, state.plantName || "SV30 Jar", getLangCode());
        haptic("ok");
        renderLogsTab(body);
      }
    });
    var testBtn = body.querySelector("#wt-ft-sv30-test");
    if (testBtn) testBtn.addEventListener("click", function () {
      if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
        window.WaterTechNative.startSv30Timer(1, 2, "SV30 Demo", getLangCode());
        haptic("tick");
        renderLogsTab(body);
      }
    });
    var stopBtn = body.querySelector("#wt-ft-sv30-stop");
    if (stopBtn) stopBtn.addEventListener("click", function () {
      if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
        window.WaterTechNative.stopSv30Timer();
        haptic("tick");
        renderLogsTab(body);
      }
    });

    function recalcSvi() {
      var svEl = body.querySelector("#wt-ft-sv30-num");
      var mlEl = body.querySelector("#wt-ft-mlss-num");
      var warnEl = body.querySelector("#wt-ft-svi-warn");
      var outEl = body.querySelector("#wt-ft-svi-out");
      var verdEl = body.querySelector("#wt-ft-svi-verdict");
      var saveBtn = body.querySelector("#wt-ft-svi-save");
      var svRaw = parseFloat(svEl.value);
      var mlRaw = parseFloat(mlEl.value);
      var errs = [];
      var softWarns = [];
      if (!isFinite(svRaw) || svRaw < 0 || svRaw > 1000) {
        errs.push(vi
          ? ("⚠️ SV30 = " + (isFinite(svRaw) ? svRaw : "trống") + " mL/L nằm ngoài 0–1000 mL/L — kiểm tra lại ống đong 1 L, chưa tính SVI!")
          : ("⚠️ Invalid SV30 (" + (isFinite(svRaw) ? svRaw : "empty") + " mL/L) — must be 0–1000 mL/L for a 1 L jar. Refusing to compute SVI!"));
      }
      if (!isFinite(mlRaw) || mlRaw <= 0 || mlRaw > 30000) {
        errs.push(vi
          ? ("⚠️ MLSS = " + (isFinite(mlRaw) ? mlRaw : "trống") + " mg/L bất hợp lý (phải > 0 và ≤ 30.000 mg/L) — chưa tính SVI!")
          : ("⚠️ Invalid MLSS (" + (isFinite(mlRaw) ? mlRaw : "empty") + " mg/L) — must be > 0 and ≤ 30,000 mg/L. Refusing to compute SVI!"));
      } else if (mlRaw < 200 || mlRaw > 15000) {
        softWarns.push(vi
          ? ("⚠️ Cảnh báo MLSS = " + mlRaw + " mg/L nằm ngoài dải thông thường (200–15.000 mg/L) — kiểm tra lại đơn vị!")
          : ("⚠️ Unusual MLSS (" + mlRaw + " mg/L) outside typical 200–15,000 mg/L — double-check units!"));
      }
      if (errs.length) {
        if (warnEl) { warnEl.style.display = "block"; warnEl.style.background = "#fef2f2"; warnEl.style.borderColor = "#dc2626"; warnEl.style.color = "#991b1b"; warnEl.textContent = errs.join(" "); }
        if (outEl) outEl.textContent = "— mL/g";
        if (verdEl) verdEl.textContent = vi ? "⛔ Đã chặn tính toán sai do input không hợp lệ" : "⛔ Blocked nonsense calculation (fix input above)";
        if (saveBtn) saveBtn.disabled = true;
        return false;
      }
      if (warnEl) {
        if (softWarns.length) { warnEl.style.display = "block"; warnEl.style.background = "#fffbeb"; warnEl.style.borderColor = "#d97706"; warnEl.style.color = "#92400e"; warnEl.textContent = softWarns.join(" "); }
        else { warnEl.style.display = "none"; warnEl.textContent = ""; }
      }
      if (saveBtn) saveBtn.disabled = false;
      state.sv30Input = svRaw;
      state.mlssInput = mlRaw;
      try {
        localStorage.setItem("wt_sv30_input_v1", String(state.sv30Input));
        localStorage.setItem("wt_mlss_input_v1", String(state.mlssInput));
      } catch (_) {}
      var v = Math.round((state.sv30Input * 1000) / state.mlssInput);
      outEl.textContent = v + " mL/g";
      verdEl.textContent = v < 70
        ? (vi ? "⚠️ Bùn già / Pin-floc (< 70)" : "⚠️ Old sludge / Pin-floc (< 70)")
        : (v <= 150
          ? (vi ? "✅ Bùn khỏe, lắng tốt (80–150)" : "✅ Healthy settling (80–150)")
          : (v <= 200
            ? (vi ? "🟠 Bắt đầu khó lắng (150–200)" : "🟠 Watch bulking trend (150–200)")
            : (vi ? "🔴 Nguy cơ Bulking sợi (> 200)!" : "🔴 Filamentous Bulking risk (> 200)!")));
      return true;
    }
    body.querySelector("#wt-ft-sv30-num").addEventListener("input", recalcSvi);
    body.querySelector("#wt-ft-mlss-num").addEventListener("input", recalcSvi);
    body.querySelector("#wt-ft-sv30-num").addEventListener("change", recalcSvi);
    body.querySelector("#wt-ft-mlss-num").addEventListener("change", recalcSvi);
    recalcSvi();

    function recalcUnitConv() {
      var qEl = body.querySelector("#wt-ft-uc-q");
      var uEl = body.querySelector("#wt-ft-uc-unit");
      var cEl = body.querySelector("#wt-ft-uc-c");
      var wEl = body.querySelector("#wt-ft-uc-warn");
      var oEl = body.querySelector("#wt-ft-uc-out");
      if (!qEl || !uEl || !cEl || !oEl) return;
      var qRaw = parseFloat(qEl.value);
      var cRaw = parseFloat(cEl.value);
      var unit = uEl.value || "m3d";
      if (!isFinite(qRaw) || qRaw < 0 || !isFinite(cRaw) || cRaw < 0) {
        if (wEl) { wEl.style.display = "block"; wEl.textContent = vi ? "⚠️ Lưu lượng hoặc nồng độ phải ≥ 0!" : "⚠️ Flow and concentration must be ≥ 0!"; }
        oEl.textContent = "—";
        return;
      }
      if (wEl) { wEl.style.display = "none"; wEl.textContent = ""; }
      state.ucFlow = qRaw; state.ucUnit = unit; state.ucConc = cRaw;
      try { localStorage.setItem("wt_uc_state_v1", JSON.stringify({ q: qRaw, u: unit, c: cRaw })); } catch (_) {}
      var m3d = unit === "mgd" ? qRaw * 3785.411784 : (unit === "m3h" ? qRaw * 24 : (unit === "gpm" ? qRaw * 5.45099297 : qRaw));
      var mgd = m3d / 3785.411784;
      var m3h = m3d / 24;
      var gpm = m3d / 5.45099297;
      var lbDay = mgd * cRaw * 8.34;
      var kgDay = (m3d * cRaw) / 1000;
      var unitSys = (window.WaterTechUnits && typeof window.WaterTechUnits.getSystem === "function")
        ? window.WaterTechUnits.getSystem()
        : (getLangCode() === "en" ? "us" : "si");
      var flowLine = unitSys === "us"
        ? ('<b>' + mgd.toFixed(3) + '</b> MGD · <b>' + gpm.toFixed(1) + '</b> gpm · <b>' + m3d.toFixed(1) + '</b> m³/d · <b>' + m3h.toFixed(2) + '</b> m³/h')
        : ('<b>' + m3d.toFixed(1) + '</b> m³/d · <b>' + m3h.toFixed(2) + '</b> m³/h · <b>' + mgd.toFixed(3) + '</b> MGD · <b>' + gpm.toFixed(1) + '</b> gpm');
      var loadLine = unitSys === "us"
        ? ('<b>' + lbDay.toFixed(1) + '</b> lb/day · <b>' + kgDay.toFixed(2) + '</b> kg/day')
        : ('<b>' + kgDay.toFixed(2) + '</b> kg/day · <b>' + lbDay.toFixed(1) + '</b> lb/day');
      oEl.innerHTML =
        '<div><b>' + (vi ? "Lưu lượng:" : "Flow:") + '</b> ' + flowLine + '</div>' +
        '<div style="margin-top:4px;"><b>' + (vi ? "Tải lượng chất:" : "Mass Load:") + '</b> ' + loadLine + '</div>';
    }
    var ucQ = body.querySelector("#wt-ft-uc-q"), ucU = body.querySelector("#wt-ft-uc-unit"), ucC = body.querySelector("#wt-ft-uc-c");
    if (ucQ && ucU && ucC) {
      ucQ.addEventListener("input", recalcUnitConv);
      ucU.addEventListener("change", recalcUnitConv);
      ucC.addEventListener("input", recalcUnitConv);
      recalcUnitConv();
    }

    var sviSaveBtn = body.querySelector("#wt-ft-svi-save");
    if (sviSaveBtn) sviSaveBtn.addEventListener("click", function () {
      if (!recalcSvi()) return;
      saveRoundLog();
      renderLogsTab(body);
    });
    var csvDelimEl = body.querySelector("#wt-ft-csv-delim");
    if (csvDelimEl) csvDelimEl.addEventListener("change", function () {
      try { localStorage.setItem("wt_csv_delim_v1", csvDelimEl.value); } catch (_) {}
    });
    var csvBtn = body.querySelector("#wt-ft-export-csv");
    if (csvBtn) csvBtn.addEventListener("click", function () {
      exportLogsCsv(csvDelimEl ? csvDelimEl.value : undefined);
    });
    var xlsBtn = body.querySelector("#wt-ft-export-xls");
    if (xlsBtn) xlsBtn.addEventListener("click", exportLogsXls);

    body.querySelectorAll("[data-log-pdf]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-log-pdf"), 10);
        var item = loadLogs()[idx];
        if (!item) return;
        exportReportPdf({
          plantName: item.plantName,
          category: item.category,
          timestamp: item.timestamp,
          gpsText: item.gpsText,
          sensorSummary: item.sensorSummary,
          note: item.note,
          diagnosis: item.diagnosis,
          photoUrl: item.thumbUrl
        });
      });
    });

    body.querySelectorAll("[data-log-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-log-del"), 10);
        var arr = loadLogs();
        arr.splice(idx, 1);
        saveLogs(arr);
        haptic("tick");
        renderLogsTab(body);
      });
    });
  }

  function openToolkit(tabId) {
    if (tabId && ["camera", "noise", "slope", "logs"].indexOf(tabId) !== -1) {
      state.tab = tabId;
    }
    var modal = ensureModal();
    state.open = true;
    modal.classList.add("open");
    renderTabs();
    renderTabBody();
    window.dispatchEvent(new CustomEvent("watertech:fieldtoolkit", { detail: { open: true } }));
    if (!state.gps || !state.gps.ok) {
      refreshGps();
    }
  }

  function closeToolkit() {
    stopAllSensors();
    state.open = false;
    var modal = document.getElementById("wt-field-toolkit-modal");
    if (modal) modal.classList.remove("open");
    window.dispatchEvent(new CustomEvent("watertech:fieldtoolkit", { detail: { open: false } }));
  }

  window.addEventListener("watertech:langchange", function () {
    if (state.open) {
      renderTabs();
      renderTabBody();
    }
  });
  window.addEventListener("watertech:unitchange", function (ev) {
    var sys = (ev && ev.detail && ev.detail.system) || (getLangCode() === "en" ? "us" : "si");
    state.ucUnit = sys === "us" ? "mgd" : "m3d";
    if (state.open && state.tab === "logs") {
      renderTabBody();
    }
  });

  window.WaterTechFieldToolkit = {
    open: openToolkit,
    close: closeToolkit,
    isOpen: function () { return Boolean(state.open); },
    getLogs: loadLogs,
    buildLogsCsv: function (opts) { return buildLogsCsv(loadLogs(), opts); },
    buildLogsXls: function () { return buildLogsXls(loadLogs()); },
    exportLogsCsv: exportLogsCsv,
    exportLogsXls: exportLogsXls,
    saveRoundLog: saveRoundLog
  };
})();
