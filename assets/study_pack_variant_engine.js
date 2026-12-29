/**
 * WaterTech Explained — 50-Problem 100% Offline Parametric Variant Generator & Auto-Grader
 * - Covers ALL 50 worked textbook problems (P01–P50 across 10 canonical WWTP chapters).
 * - Generates fresh, physically realistic randomized parameters on every tap (0 network, 0 API tokens).
 * - Auto-grades student numeric input (supports both VI comma & EN decimal formats, smart rounding tolerance).
 * - Tracks per-problem active-recall mastery locally in localStorage (`wt_sp_variants_v1`).
 */
(function () {
  if (window.WaterTechVariantEngine) return;

  const STORAGE_KEY = "wt_sp_variants_v1";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function r3(n) { return Math.round(n * 1000) / 1000; }

  function fmt(n, dec, lang) {
    const v = Number(n);
    if (!Number.isFinite(v)) return "0";
    const d = typeof dec === "number" ? dec : (Math.abs(v) >= 100 ? 0 : (Math.abs(v) >= 10 ? 1 : 2));
    const fixed = v.toFixed(d);
    if (lang === "vi") {
      const parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return parts.length > 1 ? `${parts[0]},${parts[1]}` : parts[0];
    }
    const parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  function parseUserNumber(raw, expectedVal) {
    let s = String(raw || "").trim().replace(/\s+/g, "");
    if (!s) return NaN;
    s = s.replace(/%$/, "");
    // Handle both comma and dot intelligently
    const hasComma = s.includes(",");
    const hasDot = s.includes(".");
    if (hasComma && hasDot) {
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) {
        // VI style: 1.250,5
        s = s.replace(/\./g, "").replace(",", ".");
      } else {
        // EN style: 1,250.5
        s = s.replace(/,/g, "");
      }
    } else if (hasComma) {
      if (/^\d{1,3}(,\d{3})+$/.test(s) && Math.abs(expectedVal) >= 100) {
        s = s.replace(/,/g, "");
      } else {
        s = s.replace(",", ".");
      }
    } else if (hasDot) {
      if (/^\d{1,3}(\.\d{3})+$/.test(s) && Math.abs(expectedVal) >= 100) {
        s = s.replace(/\./g, "");
      }
    }
    const val = Number(s);
    return Number.isFinite(val) ? val : NaN;
  }

  function loadSolvedMap() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function recordSolved(probId) {
    const map = loadSolvedMap();
    map[probId] = (Number(map[probId]) || 0) + 1;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch (_) {}
    window.dispatchEvent(new CustomEvent("watertech:variant-solved", { detail: { id: probId, count: map[probId] } }));
    return map[probId];
  }

  function getSolvedCount(probId) {
    return Number(loadSolvedMap()[probId]) || 0;
  }

  function getTotalSolvedProblems() {
    const map = loadSolvedMap();
    return Object.keys(map).filter((k) => Number(map[k]) > 0).length;
  }

  const UI = {
    vi: {
      btn: "🎲 Đổi số tự giải",
      title: "🎲 Luyện biến thể số mới (Tự chấm 100% Offline)",
      newBtn: "🎲 Đổi bộ số khác",
      hintBtn: "💡 Gợi ý bước 1",
      solBtn: "👁️ Xem lời giải",
      checkBtn: "✓ Kiểm tra",
      placeholder: "Nhập đáp số của bạn...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ Đã tự giải ${n}×`,
      correct: (ansStr) => `✅ Chính xác! Đáp số chuẩn là ${ansStr}. Bấm "🎲 Đổi bộ số khác" để rèn phản xạ chắc tay hơn!`,
      wrongClose: (got, unit) => `⚠️ Gần đúng rồi (${got} ${unit}) — kiểm tra lại làm tròn hoặc bước đổi đơn vị nhé!`,
      wrong: (got, unit) => `❌ Chưa khớp (${got} ${unit}). Kiểm tra lại công thức / hệ số đổi đơn vị, hoặc bấm "💡 Gợi ý bước 1"!`,
      invalidNum: "⚠️ Vui lòng nhập một con số hợp lệ (VD: 252 hoặc 0,35).",
      hintPrefix: "💡 Bước 1: ",
      solTitle: "Lời giải chi tiết cho bộ số này:",
    },
    en: {
      btn: "🎲 New Numbers Drill",
      title: "🎲 Infinite Variant Practice (100% Offline Auto-Grade)",
      newBtn: "🎲 Fresh Numbers",
      hintBtn: "💡 Step 1 Hint",
      solBtn: "👁️ Full Solution",
      checkBtn: "✓ Check",
      placeholder: "Type your numeric answer...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ Solved ${n}×`,
      correct: (ansStr) => `✅ Spot on! Exact answer: ${ansStr}. Tap "🎲 Fresh Numbers" to lock in muscle memory!`,
      wrongClose: (got, unit) => `⚠️ Very close (${got} ${unit}) — double-check rounding or unit factor!`,
      wrong: (got, unit) => `❌ Not quite (${got} ${unit}). Check your unit conversion or tap "💡 Step 1 Hint"!`,
      invalidNum: "⚠️ Please enter a valid number (e.g., 252 or 0.35).",
      hintPrefix: "💡 Step 1: ",
      solTitle: "Step-by-step solution for these numbers:",
    },
    es: {
      btn: "🎲 Practicar con otros datos",
      title: "🎲 Práctica Infinita (Autocorrección 100% Offline)",
      newBtn: "🎲 Nuevos datos",
      hintBtn: "💡 Pista paso 1",
      solBtn: "👁️ Ver solución",
      checkBtn: "✓ Comprobar",
      placeholder: "Escribe tu resultado numérico...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ Resuelto ${n}×`,
      correct: (ansStr) => `✅ ¡Correcto! Respuesta exacta: ${ansStr}.`,
      wrongClose: (got, unit) => `⚠️ Muy cerca (${got} ${unit}) — revisa redondeo o unidades.`,
      wrong: (got, unit) => `❌ Incorrecto (${got} ${unit}). Revisa la fórmula o pulsa "💡 Pista paso 1".`,
      invalidNum: "⚠️ Introduce un número válido.",
      hintPrefix: "💡 Paso 1: ",
      solTitle: "Solución paso a paso:",
    },
    ja: {
      btn: "🎲 数値変更ドリル",
      title: "🎲 数値ランダム演習（完全オフライン自動採点）",
      newBtn: "🎲 別の数値",
      hintBtn: "💡 ヒント",
      solBtn: "👁️ 解答を見る",
      checkBtn: "✓ 判定",
      placeholder: "計算結果の数値を入力...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ 正解 ${n}回`,
      correct: (ansStr) => `✅ 正解！計算結果: ${ansStr}`,
      wrongClose: (got, unit) => `⚠️ 惜しい（${got} ${unit}）— 単位換算と丸めを確認しましょう。`,
      wrong: (got, unit) => `❌ 不正解（${got} ${unit}）。ヒントを確認してください。`,
      invalidNum: "⚠️ 有効な数値を入力してください。",
      hintPrefix: "💡 ステップ1: ",
      solTitle: "この数値のステップ解説:",
    },
    zh: {
      btn: "🎲 换数自测",
      title: "🎲 无限换数演练（100% 离线自动批改）",
      newBtn: "🎲 换一组数",
      hintBtn: "💡 第一步提示",
      solBtn: "👁️ 查看解析",
      checkBtn: "✓ 核对",
      placeholder: "输入你的计算数值...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ 已自解 ${n}次`,
      correct: (ansStr) => `✅ 回答正确！标准结果：${ansStr}。点“换一组数”再练一次！`,
      wrongClose: (got, unit) => `⚠️ 很接近（${got} ${unit}）— 请检查四舍五入或单位换算！`,
      wrong: (got, unit) => `❌ 还不准确（${got} ${unit}）。请检查单位换算或点击“第一步提示”！`,
      invalidNum: "⚠️ 请输入有效数字。",
      hintPrefix: "💡 第一步：",
      solTitle: "本题参数分步解析：",
    },
    ar: {
      btn: "🎲 تمرين بأرقام جديدة",
      title: "🎲 تدريب بأرقام متجددة (تصحيح ذاتي أوفلاين)",
      newBtn: "🎲 أرقام جديدة",
      hintBtn: "💡 تلميح الخطوة 1",
      solBtn: "👁️ عرض الحل",
      checkBtn: "✓ تحقق",
      placeholder: "أدخل الناتج الرقمي...",
      closeBtn: "✕",
      solvedTag: (n) => `✓ تم الحل ${n}×`,
      correct: (ansStr) => `✅ إجابة صحيحة! الناتج الدقيق: ${ansStr}.`,
      wrongClose: (got, unit) => `⚠️ قريب جداً (${got} ${unit}) — راجع التقريب أو تحويل الوحدات.`,
      wrong: (got, unit) => `❌ غير مطابق (${got} ${unit}). راجع المعادلة أو اضغط تلميح.`,
      invalidNum: "⚠️ يرجى إدخال رقم صالح.",
      hintPrefix: "💡 الخطوة 1: ",
      solTitle: "الحل التفصيلي لهذه الأرقام:",
    },
  };

  function getUi(lang) { return UI[lang] || UI.en; }

  /* ── 50 Verified Deterministic Parametric Generators (P01–P50) ── */
  const GENERATORS = {
    // ── CHAPTER 1: Characteristics, Lab & Loading ──
    P01: (lang, unitSys) => {
      const vi = lang === "vi";
      const isUs = unitSys === "us";
      if (!isUs) {
        const qh = pick([35, 45, 50, 75, 80, 100, 125, 150]);
        const bod = pick([180, 210, 250, 280, 320, 360]);
        const qd = qh * 24;
        const ans = (qd * bod) / 1000;
        return {
          q: vi
            ? `Trạm tiếp nhận lưu lượng trung bình <b>${fmt(qh, 0, "vi")} m³/h</b> với BOD₅ đầu vào <b>${bod} mg/L</b>. Tải lượng BOD₅ mỗi ngày là bao nhiêu?`
            : `A plant receives an average flow of <b>${fmt(qh, 0, lang)} m³/h</b> with influent BOD₅ = <b>${bod} mg/L</b>. Calculate daily BOD₅ mass loading (SI).`,
          unit: vi ? "kg BOD₅/ngày" : "kg BOD₅/d", answer: ans, dec: 1,
          hint: vi
            ? `Đổi lưu lượng sang m³/ngày trước: Q = ${qh} × 24 = ${fmt(qd, 0, "vi")} m³/ngày.`
            : `Convert hourly flow to daily first: Q = ${qh} × 24 = ${fmt(qd, 0, lang)} m³/d.`,
          steps: [
            vi ? `Đổi lưu lượng ngày: Q = ${qh} m³/h × 24 h/ngày = ${fmt(qd, 0, "vi")} m³/ngày.` : `Daily flow: Q = ${qh} m³/h × 24 h/d = ${fmt(qd, 0, lang)} m³/d.`,
            vi ? `Tải lượng BOD₅ = (Q × C) / 1.000 = (${fmt(qd, 0, "vi")} × ${bod}) / 1.000 = ${fmt(ans, 1, "vi")} kg BOD₅/ngày.` : `SI Loading: L_BOD = (${fmt(qd, 0, lang)} × ${bod}) / 1,000 = ${fmt(ans, 1, lang)} kg BOD₅/d.`,
          ],
        };
      }
      const gpm = pick([750, 1000, 1500, 1750, 2000, 2500]);
      const bod = pick([180, 220, 260, 300, 340]);
      const mgd = (gpm * 1440) / 1e6;
      const ans = mgd * bod * 8.34;
      return {
        q: vi
          ? `Trạm nhận lưu lượng <b>${fmt(gpm, 0, "vi")} gpm</b> với BOD₅ = <b>${bod} mg/L</b>. Tính tải lượng BOD₅ ngày theo hệ Mỹ (8,34)?`
          : `A plant receives <b>${fmt(gpm, 0, "en")} gpm</b> of raw sewage at BOD₅ = <b>${bod} mg/L</b>. What is the daily BOD₅ loading?`,
        unit: "lbs/day", answer: ans, dec: 0,
        hint: `Convert gpm to MGD first: Q = (${gpm} × 1,440) / 1,000,000 = ${r2(mgd)} MGD.`,
        steps: [
          `Convert flow: Q = (${fmt(gpm, 0, "en")} × 1,440) / 1,000,000 = ${mgd.toFixed(2)} MGD.`,
          `Davidson Pie: Load = ${mgd.toFixed(2)} × ${bod} × 8.34 = ${fmt(ans, 0, "en")} lbs/day.`,
        ],
      };
    },
    P14: (lang) => {
      const vi = lang === "vi";
      const vs = pick([6, 10, 12, 15, 20]);
      const doi = pick([8.0, 8.2, 8.4, 8.6]);
      const dof = pick([3.2, 3.6, 4.0, 4.4, 4.8]);
      const p = vs / 300;
      const ans = (doi - dof) / p;
      return {
        q: vi
          ? `Thí nghiệm BOD₅ chai 300 mL dùng <b>${vs} mL</b> mẫu nước thải (pha đầy 300 mL). DO ban đầu <b>${fmt(doi, 1, "vi")} mg/L</b>, sau 5 ngày DO còn <b>${fmt(dof, 1, "vi")} mg/L</b>. Tính BOD₅?`
          : `A 300 mL BOD₅ bottle contains <b>${vs} mL</b> of wastewater. Initial DO = <b>${doi.toFixed(1)} mg/L</b>, final 5-day DO = <b>${dof.toFixed(1)} mg/L</b>. Calculate BOD₅.`,
        unit: "mg/L", answer: ans, dec: 1,
        hint: vi ? `Tỷ lệ pha loãng P = ${vs} / 300 = ${p.toFixed(4)}. Kiểm tra ΔDO = ${r1(doi - dof)} ≥ 2 mg/L và DO_cuối ≥ 1 mg/L.` : `Dilution fraction P = ${vs} / 300 = ${p.toFixed(4)}.`,
        steps: [
          vi ? `Hệ số pha loãng P = ${vs} / 300 = ${p.toFixed(4)} (ΔDO = ${fmt(doi - dof, 1, "vi")} ≥ 2,0 mg/L · hợp lệ).` : `P = ${vs} / 300 = ${p.toFixed(4)} (ΔDO = ${(doi - dof).toFixed(1)} ≥ 2.0 mg/L, valid).`,
          `BOD₅ = (${fmt(doi, 1, lang)} − ${fmt(dof, 1, lang)}) / ${p.toFixed(4)} = ${fmt(ans, 1, lang)} mg/L.`,
        ],
      };
    },
    P15: (lang) => {
      const vi = lang === "vi";
      const vml = pick([20, 25, 40, 50]);
      const w1 = pick([1.210, 1.320, 1.450]);
      const diff = pick([0.064, 0.080, 0.095, 0.112, 0.130]);
      const w2 = r3(w1 + diff);
      const ans = (diff * 1e6) / vml;
      return {
        q: vi
          ? `Lọc <b>${vml} mL</b> mẫu bùn Aerotank qua giấy lọc nặng <b>${fmt(w1, 3, "vi")} g</b>. Sau sấy 105 °C giấy + cặn nặng <b>${fmt(w2, 3, "vi")} g</b>. Nồng độ MLSS là bao nhiêu?`
          : `Filtering <b>${vml} mL</b> of mixed liquor on a <b>${w1.toFixed(3)} g</b> dry filter yields <b>${w2.toFixed(3)} g</b> after 105 °C drying. Calculate MLSS.`,
        unit: "mg/L", answer: ans, dec: 0,
        hint: vi ? `Cặn khô = (${w2} − ${w1}) = ${diff.toFixed(3)} g = ${(diff * 1000).toFixed(1)} mg.` : `Dry solids = (${w2} − ${w1}) × 1,000 = ${(diff * 1000).toFixed(1)} mg.`,
        steps: [
          vi ? `Khối lượng cặn khô = (${fmt(w2, 3, "vi")} − ${fmt(w1, 3, "vi")}) g = ${fmt(diff * 1000, 1, "vi")} mg.` : `Solids mass = ${(diff * 1000).toFixed(1)} mg in ${vml / 1000} L.`,
          `MLSS = ${fmt(diff * 1000, 1, lang)} mg / ${(vml / 1000)} L = ${fmt(ans, 0, lang)} mg/L.`,
        ],
      };
    },
    P26: (lang) => {
      const vi = lang === "vi";
      const q = pick([1200, 1800, 3000, 3600, 4800]);
      const bod = pick([220, 260, 300, 350, 400]);
      const ans = (q * bod) / 60;
      return {
        q: vi
          ? `Lưu lượng nước thải <b>${fmt(q, 0, "vi")} m³/ngày</b>, BOD₅ = <b>${bod} mg/L</b>. Biết 1 dân số tương đương (PE) thải <b>60 g BOD₅/người·ngày</b>, tính tổng PE?`
          : `Wastewater flow <b>${fmt(q, 0, "en")} m³/d</b> at BOD₅ = <b>${bod} mg/L</b>. Using <b>60 g BOD₅/(PE·d)</b>, calculate Population Equivalent (PE).`,
        unit: "PE", answer: ans, dec: 0,
        hint: vi ? `Tải lượng BOD₅ = Q × C / 1.000 = ${fmt((q * bod) / 1000, 0, "vi")} kg/ngày = ${fmt(q * bod, 0, "vi")} g/ngày.` : `Daily BOD load = ${(q * bod / 1000).toFixed(0)} kg/d = ${fmt(q * bod, 0, "en")} g/d.`,
        steps: [
          vi ? `Tổng tải lượng BOD₅ = ${fmt(q, 0, "vi")} × ${bod} = ${fmt(q * bod, 0, "vi")} g/ngày (${fmt((q * bod) / 1000, 0, "vi")} kg/ngày).` : `Daily BOD load = ${fmt(q * bod, 0, "en")} g/d.`,
          `PE = ${fmt(q * bod, 0, lang)} / 60 = ${fmt(ans, 0, lang)} PE.`,
        ],
      };
    },
    P27: (lang) => {
      const vi = lang === "vi";
      const q1 = pick([800, 1000, 1200, 1600]);
      const c1 = pick([300, 350, 400, 450]);
      const q2 = pick([200, 300, 400, 500]);
      const c2 = pick([1800, 2100, 2400, 3000]);
      const ans = (q1 * c1 + q2 * c2) / (q1 + q2);
      return {
        q: vi
          ? `Pha trộn dòng 1 (<b>${fmt(q1, 0, "vi")} m³/ng</b>, COD <b>${c1} mg/L</b>) với dòng 2 (<b>${fmt(q2, 0, "vi")} m³/ng</b>, COD <b>${fmt(c2, 0, "vi")} mg/L</b>). Tính nồng độ COD hỗn hợp?`
          : `Blend Stream 1 (<b>${fmt(q1, 0, "en")} m³/d</b>, COD <b>${c1} mg/L</b>) with Stream 2 (<b>${fmt(q2, 0, "en")} m³/d</b>, COD <b>${fmt(c2, 0, "en")} mg/L</b>). Find blended COD.`,
        unit: "mg/L", answer: ans, dec: 1,
        hint: vi ? `Dùng cân bằng khối lượng: C_hh = (Q₁·C₁ + Q₂·C₂) / (Q₁ + Q₂) — không lấy trung bình cộng!` : `Use flow-weighted balance: C_mix = (Q₁C₁ + Q₂C₂) / (Q₁ + Q₂).`,
        steps: [
          `Q_tổng = ${fmt(q1, 0, lang)} + ${fmt(q2, 0, lang)} = ${fmt(q1 + q2, 0, lang)} m³/d.`,
          `C = (${fmt(q1, 0, lang)}×${c1} + ${fmt(q2, 0, lang)}×${fmt(c2, 0, lang)}) / ${fmt(q1 + q2, 0, lang)} = ${fmt(ans, 1, lang)} mg/L.`,
        ],
      };
    },

    // ── CHAPTER 2: Preliminary & Primary Treatment ──
    P28: (lang) => {
      const vi = lang === "vi";
      const qp = pick([0.24, 0.30, 0.36, 0.45, 0.54]);
      const vs = pick([0.75, 0.80, 0.90]);
      const h = pick([0.50, 0.60, 0.75]);
      const frac = pick([0.60, 0.65, 0.70]);
      const anet = qp / vs;
      const agross = anet / frac;
      const ans = agross / h;
      return {
        q: vi
          ? `Kênh song chắn rác nhận Q_max = <b>${fmt(qp, 2, "vi")} m³/s</b>, chiều sâu nước h = <b>${fmt(h, 2, "vi")} m</b>, vận tốc qua khe v = <b>${fmt(vs, 2, "vi")} m/s</b>, tỷ lệ khe thoáng = <b>${Math.round(frac * 100)}%</b>. Chiều rộng kênh W cần thiết là bao nhiêu?`
          : `Screen channel receives Q_peak = <b>${qp.toFixed(2)} m³/s</b>, depth h = <b>${h.toFixed(2)} m</b>, slot velocity v = <b>${vs.toFixed(2)} m/s</b>, open-area ratio = <b>${Math.round(frac * 100)}%</b>. Required channel width W?`,
        unit: "m", answer: ans, dec: 2,
        hint: vi ? `A_thoáng = Q_max / v = ${r3(anet)} m², sau đó chia cho tỷ lệ khe thoáng ${frac} để ra A_kênh.` : `A_net = Q_peak / v = ${r3(anet)} m², then divide by ${frac} to get A_gross.`,
        steps: [
          `A_net = ${fmt(qp, 2, lang)} / ${fmt(vs, 2, lang)} = ${fmt(anet, 3, lang)} m² → A_gross = ${fmt(anet, 3, lang)} / ${fmt(frac, 2, lang)} = ${fmt(agross, 3, lang)} m².`,
          `W = A_gross / h = ${fmt(agross, 3, lang)} / ${fmt(h, 2, lang)} = ${fmt(ans, 2, lang)} m.`,
        ],
      };
    },
    P29: (lang) => {
      const vi = lang === "vi";
      const qh = pick([900, 1200, 1500, 2100, 2400]);
      const hrt = pick([2.5, 3.0, 3.5]);
      const ans = (qh / 60) * hrt;
      return {
        q: vi
          ? `Bể lắng cát thổi khí thiết kế theo Q_max = <b>${fmt(qh, 0, "vi")} m³/h</b> với thời gian lưu HRT = <b>${fmt(hrt, 1, "vi")} phút</b>. Thể tích hữu ích của bể là bao nhiêu?`
          : `An aerated grit chamber receives Q_peak = <b>${fmt(qh, 0, "en")} m³/h</b> with peak HRT = <b>${hrt.toFixed(1)} min</b>. Calculate required volume.`,
        unit: "m³", answer: ans, dec: 1,
        hint: vi ? `Đổi Q_max sang m³/phút bằng cách chia 60: ${qh} / 60 = ${r1(qh / 60)} m³/phút.` : `Convert Q_peak to m³/min: ${qh} / 60 = ${r1(qh / 60)} m³/min.`,
        steps: [
          `Q_min = ${fmt(qh, 0, lang)} / 60 = ${fmt(qh / 60, 1, lang)} m³/min.`,
          `V = ${fmt(qh / 60, 1, lang)} × ${fmt(hrt, 1, lang)} = ${fmt(ans, 1, lang)} m³.`,
        ],
      };
    },
    P30: (lang) => {
      const vi = lang === "vi";
      const q = pick([8000, 10000, 14000, 16000, 20000]);
      const d = pick([14, 16, 18, 20]);
      const area = 2 * 0.7854 * d * d;
      const ans = q / area;
      return {
        q: vi
          ? `Trạm có <b>2 bể lắng sơ cấp</b> hình tròn đường kính mỗi bể D = <b>${d} m</b>, tổng lưu lượng Q = <b>${fmt(q, 0, "vi")} m³/ngày</b>. Tính tải trọng bề mặt SOR?`
          : `Two parallel circular primary clarifiers (D = <b>${d} m</b> each) treat Q = <b>${fmt(q, 0, "en")} m³/d</b>. Calculate Surface Overflow Rate (SOR).`,
        unit: vi ? "m³/m²·ngày" : "m³/m²·d", answer: ans, dec: 1,
        hint: vi ? `Tổng diện tích 2 bể: A = 2 × 0,7854 × ${d}² = ${r1(area)} m².` : `Total area of 2 tanks: A = 2 × 0.7854 × ${d}² = ${r1(area)} m².`,
        steps: [
          `A_tổng = 2 × 0.7854 × ${d}² = ${fmt(area, 1, lang)} m².`,
          `SOR = ${fmt(q, 0, lang)} / ${fmt(area, 1, lang)} = ${fmt(ans, 1, lang)} m³/m²·d.`,
        ],
      };
    },
    P31: (lang) => {
      const vi = lang === "vi";
      const q = pick([5000, 8000, 12000, 15000]);
      const tss = pick([220, 250, 280, 320]);
      const rem = pick([55, 60, 65]);
      const dsPct = pick([3.5, 4.0, 4.5, 5.0]);
      const dryKg = (q * tss * (rem / 100)) / 1000;
      const ans = dryKg / (dsPct * 10);
      return {
        q: vi
          ? `Trạm Q = <b>${fmt(q, 0, "vi")} m³/ngày</b>, TSS vào <b>${tss} mg/L</b>, bể lắng sơ cấp tách <b>${rem}%</b> TSS. Bùn tươi xả đáy đạt <b>${fmt(dsPct, 1, "vi")}% chất khô</b> (tỷ trọng ~1.000 kg/m³). Tính thể tích bùn ướt mỗi ngày?`
          : `Plant Q = <b>${fmt(q, 0, "en")} m³/d</b>, influent TSS = <b>${tss} mg/L</b>, primary removal = <b>${rem}%</b>. Underflow sludge is <b>${dsPct.toFixed(1)}% DS</b> (~1,000 kg/m³). Find daily wet sludge volume.`,
        unit: vi ? "m³/ngày" : "m³/d", answer: ans, dec: 1,
        hint: vi ? `Chất rắn khô tách được M = Q × TSS × ${rem}% / 1.000 = ${fmt(dryKg, 0, "vi")} kg DS/ngày.` : `Dry solids removed = ${fmt(dryKg, 0, "en")} kg DS/d.`,
        steps: [
          `M_DS = (${fmt(q, 0, lang)} × ${tss} × ${rem / 100}) / 1,000 = ${fmt(dryKg, 1, lang)} kg DS/d.`,
          `V_bùn = ${fmt(dryKg, 1, lang)} / (${fmt(dsPct, 1, lang)}% × 1,000) = ${fmt(ans, 1, lang)} m³/d.`,
        ],
      };
    },
    P32: (lang) => {
      const vi = lang === "vi";
      const hrs = pick([8, 10, 12]);
      const qin = pick([60, 80, 120, 150]);
      const qout = (qin * hrs) / 24;
      const margin = pick([15, 20, 25]);
      const active = (qin - qout) * hrs;
      const ans = active * (1 + margin / 100);
      return {
        q: vi
          ? `Nhà máy sản xuất <b>${hrs} giờ/ngày</b> xả Q_vào = <b>${qin} m³/h</b>; cụm sinh học chạy đều 24 giờ/ngày ở Q_ra = <b>${fmt(qout, 1, "vi")} m³/h</b>. Cộng thêm <b>${margin}%</b> dự phòng khuấy trộn, thể tích bể Điều hòa là bao nhiêu?`
          : `A factory discharges Q_in = <b>${qin} m³/h</b> for <b>${hrs} h/d</b> while the bio-plant runs 24 h/d at Q_out = <b>${qout.toFixed(1)} m³/h</b>. With a <b>${margin}%</b> mixing margin, size the EQ tank.`,
        unit: "m³", answer: ans, dec: 0,
        hint: vi ? `Thể tích tích lũy dư = (Q_vào − Q_ra) × ${hrs} giờ = ${fmt(active, 0, "vi")} m³.` : `Net excess storage = (Q_in − Q_out) × ${hrs} h = ${fmt(active, 0, "en")} m³.`,
        steps: [
          `V_active = (${qin} − ${fmt(qout, 1, lang)}) × ${hrs} = ${fmt(active, 1, lang)} m³.`,
          `V_design = ${fmt(active, 1, lang)} × (1 + ${margin}%) = ${fmt(ans, 0, lang)} m³.`,
        ],
      };
    },

    // ── CHAPTER 3: Chemical & Phys-Chem ──
    P24: (lang) => {
      const vi = lang === "vi";
      const qh = pick([360, 540, 720, 900, 1080]);
      const v = pick([3.0, 4.5, 6.0, 9.0]);
      const g = pick([700, 800, 900]);
      const tSec = v / (qh / 3600);
      const ans = g * tSec;
      return {
        q: vi
          ? `Bể khuấy nhanh V = <b>${fmt(v, 1, "vi")} m³</b>, Q = <b>${fmt(qh, 0, "vi")} m³/h</b>, gradient vận tốc G = <b>${g} s⁻¹</b>. Tính tích số khuấy trộn G·t (Camp number)?`
          : `Rapid-mix basin V = <b>${v.toFixed(1)} m³</b>, Q = <b>${fmt(qh, 0, "en")} m³/h</b>, G = <b>${g} s⁻¹</b>. Calculate the dimensionless Camp number G·t.`,
        unit: "(G·t)", answer: ans, dec: 0,
        hint: vi ? `Đổi Q sang m³/s: ${qh} / 3.600 = ${r3(qh / 3600)} m³/s → t = V / Q_s = ${r1(tSec)} giây.` : `Q_s = ${qh} / 3,600 = ${r3(qh / 3600)} m³/s → t = ${r1(tSec)} s.`,
        steps: [
          `t = V / (Q / 3,600) = ${fmt(v, 1, lang)} / ${fmt(qh / 3600, 3, lang)} = ${fmt(tSec, 1, lang)} s.`,
          `G·t = ${g} × ${fmt(tSec, 1, lang)} = ${fmt(ans, 0, lang)}.`,
        ],
      };
    },
    P33: (lang) => {
      const vi = lang === "vi";
      const qh = pick([100, 150, 200, 250, 300]);
      const dose = pick([40, 50, 65, 80]);
      const ans = (qh * dose) / 105; // 10% w/w PAC at 1.05 kg/L = 105 g/L
      return {
        q: vi
          ? `Lưu lượng Q = <b>${qh} m³/h</b>, liều PAC khô từ Jar Test = <b>${dose} mg/L</b>. Pha dung dịch PAC <b>10%</b> (tỷ trọng 1,05 kg/L → 105 g PAC/L). Lưu lượng bơm định lượng cần chỉnh là bao nhiêu?`
          : `Flow Q = <b>${qh} m³/h</b>, dry PAC dose = <b>${dose} mg/L</b>. Prepared PAC solution is <b>10% w/w</b> (1.05 kg/L = 105 g/L). Find dosing pump flow.`,
        unit: "L/h", answer: ans, dec: 1,
        hint: vi ? `Lượng PAC khô mỗi giờ = ${qh} × ${dose} = ${fmt(qh * dose, 0, "vi")} g/h.` : `Dry PAC mass/h = ${qh} × ${dose} = ${fmt(qh * dose, 0, "en")} g/h.`,
        steps: [
          `M_PAC = ${qh} m³/h × ${dose} g/m³ = ${fmt(qh * dose, 0, lang)} g/h.`,
          `Q_pump = ${fmt(qh * dose, 0, lang)} / 105 = ${fmt(ans, 1, lang)} L/h.`,
        ],
      };
    },
    P34: (lang) => {
      const vi = lang === "vi";
      const alkIn = pick([60, 75, 90, 110]);
      const alum = pick([60, 80, 100, 120]);
      const used = alum * 0.45;
      const ans = alkIn - used;
      return {
        q: vi
          ? `Nước thô có độ kiềm <b>${alkIn} mg CaCO₃/L</b>, châm phèn nhôm liều <b>${alum} mg/L</b> (1 mg phèn tiêu thụ 0,45 mg CaCO₃). Độ kiềm còn lại sau keo tụ là bao nhiêu?`
          : `Raw water alkalinity is <b>${alkIn} mg CaCO₃/L</b>; alum dose is <b>${alum} mg/L</b> (consumes 0.45 mg CaCO₃ per mg alum). Calculate residual alkalinity.`,
        unit: "mg CaCO₃/L", answer: ans, dec: 1,
        hint: vi ? `Độ kiềm tiêu thụ = ${alum} × 0,45 = ${fmt(used, 1, "vi")} mg CaCO₃/L.` : `Alkalinity consumed = ${alum} × 0.45 = ${used.toFixed(1)} mg/L.`,
        steps: [
          `Alk_used = ${alum} × 0.45 = ${fmt(used, 1, lang)} mg CaCO₃/L.`,
          `Alk_rem = ${alkIn} − ${fmt(used, 1, lang)} = ${fmt(ans, 1, lang)} mg CaCO₃/L.`,
        ],
      };
    },
    P35: (lang) => {
      const vi = lang === "vi";
      const tss = pick([400, 500, 600, 800]);
      const rPct = pick([20, 25, 30, 35]);
      const pG = pick([4.5, 5.0, 5.5, 6.0]);
      const airRel = 20 * (0.8 * (pG + 1) - 1);
      const ans = ((rPct / 100) * airRel) / tss;
      return {
        q: vi
          ? `Bể tuyển nổi DAF xử lý TSS = <b>${tss} mg/L</b>, tỷ lệ tuần hoàn R = <b>${rPct}%</b>, áp suất bình bão hòa P_đồng hồ = <b>${fmt(pG, 1, "vi")} atm</b> (hiệu suất f = 0,80; độ hòa tan khí c_s = 20 mg/L). Tính tỷ số Khí/Rắn (A/S)?`
          : `DAF unit treats TSS = <b>${tss} mg/L</b> with recycle R = <b>${rPct}%</b> at gauge pressure P = <b>${pG.toFixed(1)} atm</b> (f = 0.80, c_s = 20 mg/L). Calculate A/S ratio.`,
        unit: "kg/kg", answer: ans, dec: 4,
        hint: vi ? `P_tuyệt đối = ${fmt(pG, 1, "vi")} + 1 = ${fmt(pG + 1, 1, "vi")} atm → Khí nhả ra = 20 × (0,8 × P_abs − 1) = ${fmt(airRel, 1, "vi")} mg/L.` : `P_abs = ${pG} + 1 = ${pG + 1} atm → Air released = ${airRel.toFixed(1)} mg/L.`,
        steps: [
          `Air_rel = 20 × (0.80 × ${fmt(pG + 1, 1, lang)} − 1) = ${fmt(airRel, 1, lang)} mg/L.`,
          `A/S = (${rPct / 100} × ${fmt(airRel, 1, lang)}) / ${tss} = ${fmt(ans, 4, lang)} kg air/kg TSS.`,
        ],
      };
    },
    P36: (lang) => {
      const vi = lang === "vi";
      const q = pick([1800, 2400, 3000, 3600]);
      const n = pick([80, 100, 120, 150]);
      const lp = pick([1.5, 2.0, 2.5]);
      const aEff = n * 1.0 * lp * 0.5; // W=1.0m, cos 60° = 0.5
      const ans = q / aEff;
      return {
        q: vi
          ? `Bể lắng Lamella lưu lượng <b>${fmt(q, 0, "vi")} m³/ngày</b> lắp <b>${n} tấm</b> (rộng 1,0 m × dài <b>${fmt(lp, 1, "vi")} m</b>) nghiêng <b>60°</b> (cos 60° = 0,50). Tính tải trọng bề mặt thực theo hình chiếu ngang?`
          : `Lamella settler treats <b>${fmt(q, 0, "en")} m³/d</b> with <b>${n} plates</b> (1.0 m × <b>${lp.toFixed(1)} m</b>) inclined at <b>60°</b> (cos 60° = 0.50). Calculate effective SOR.`,
        unit: vi ? "m³/m²·ngày" : "m³/m²·d", answer: ans, dec: 1,
        hint: vi ? `Diện tích hình chiếu ngang = N × W × L × cos(60°) = ${n} × 1 × ${lp} × 0,5 = ${r1(aEff)} m².` : `Effective area = N × W × L × cos(60°) = ${r1(aEff)} m².`,
        steps: [
          `A_eff = ${n} × 1.0 × ${fmt(lp, 1, lang)} × 0.50 = ${fmt(aEff, 1, lang)} m².`,
          `SOR = ${fmt(q, 0, lang)} / ${fmt(aEff, 1, lang)} = ${fmt(ans, 1, lang)} m³/m²·d.`,
        ],
      };
    },

    // ── CHAPTER 4: Activated Sludge & Secondary Clarifier ──
    P06: (lang) => {
      const vi = lang === "vi";
      const q = pick([1500, 2000, 2500, 3000]);
      const bod = pick([180, 220, 260, 300]);
      const v = pick([600, 800, 1000, 1200]);
      const mlss = pick([3000, 3500, 4000]);
      const ratio = pick([0.72, 0.75, 0.78]);
      const mlvss = mlss * ratio;
      const ans = (q * bod) / (v * mlvss);
      return {
        q: vi
          ? `Bể Aerotank V = <b>${fmt(v, 0, "vi")} m³</b>, Q = <b>${fmt(q, 0, "vi")} m³/ngày</b>, BOD₅ = <b>${bod} mg/L</b>, MLSS = <b>${fmt(mlss, 0, "vi")} mg/L</b> (MLVSS = <b>${Math.round(ratio * 100)}%</b> MLSS). Tính tỷ số F/M?`
          : `Aeration basin V = <b>${fmt(v, 0, "en")} m³</b>, Q = <b>${fmt(q, 0, "en")} m³/d</b>, BOD₅ = <b>${bod} mg/L</b>, MLSS = <b>${fmt(mlss, 0, "en")} mg/L</b> (MLVSS = <b>${Math.round(ratio * 100)}%</b> MLSS). Calculate F/M.`,
        unit: "kg/kg·d", answer: ans, dec: 2,
        hint: vi ? `Tính MLVSS trước: ${mlss} × ${ratio} = ${fmt(mlvss, 0, "vi")} mg/L (không dùng MLSS!).` : `Find MLVSS first: ${mlss} × ${ratio} = ${fmt(mlvss, 0, "en")} mg/L.`,
        steps: [
          `F = (${fmt(q, 0, lang)} × ${bod}) / 1,000 = ${fmt((q * bod) / 1000, 1, lang)} kg BOD/d; MLVSS = ${fmt(mlvss, 0, lang)} mg/L.`,
          `M = (${fmt(v, 0, lang)} × ${fmt(mlvss, 0, lang)}) / 1,000 = ${fmt((v * mlvss) / 1000, 1, lang)} kg → F/M = ${fmt(ans, 2, lang)} d⁻¹.`,
        ],
      };
    },
    P08: (lang) => {
      const vi = lang === "vi";
      const sv30 = pick([280, 350, 450, 560, 680, 750]);
      const mlss = pick([2500, 3000, 3500, 4000]);
      const ans = (sv30 * 1000) / mlss;
      return {
        q: vi
          ? `Ống đong 1.000 mL đo SV30 = <b>${sv30} mL/L</b>, nồng độ MLSS = <b>${fmt(mlss, 0, "vi")} mg/L</b>. Tính chỉ số thể tích bùn SVI?`
          : `A 1,000 mL settleometer reads SV30 = <b>${sv30} mL/L</b> at MLSS = <b>${fmt(mlss, 0, "en")} mg/L</b>. Calculate SVI.`,
        unit: "mL/g", answer: ans, dec: 0,
        hint: vi ? `SVI = (SV30 × 1.000) / MLSS (hoặc SV30 chia cho MLSS theo g/L).` : `SVI = (SV30 × 1,000) / MLSS.`,
        steps: [
          `MLSS = ${fmt(mlss / 1000, 2, lang)} g/L.`,
          `SVI = ${sv30} / ${fmt(mlss / 1000, 2, lang)} = ${fmt(ans, 0, lang)} mL/g.`,
        ],
      };
    },
    P05: (lang) => {
      const vi = lang === "vi";
      const d = pick([12, 16, 18, 20, 24]);
      const q = pick([2500, 4000, 5500, 7200, 9000]);
      const area = 0.7854 * d * d;
      const ans = q / area;
      return {
        q: vi
          ? `Bể lắng tròn thứ cấp đường kính D = <b>${d} m</b> nhận Q = <b>${fmt(q, 0, "vi")} m³/ngày</b>. Tính tải trọng bề mặt SOR?`
          : `Circular secondary clarifier (D = <b>${d} m</b>) receives Q = <b>${fmt(q, 0, "en")} m³/d</b>. Calculate SOR.`,
        unit: vi ? "m³/m²·ngày" : "m³/m²·d", answer: ans, dec: 1,
        hint: vi ? `Diện tích hình tròn A = 0,7854 × D² = 0,7854 × ${d}² = ${r1(area)} m².` : `Area A = 0.7854 × D² = ${r1(area)} m².`,
        steps: [
          `A = 0.7854 × ${d}² = ${fmt(area, 1, lang)} m².`,
          `SOR = ${fmt(q, 0, lang)} / ${fmt(area, 1, lang)} = ${fmt(ans, 1, lang)} m³/m²·d.`,
        ],
      };
    },
    P07: (lang) => {
      const vi = lang === "vi";
      const v = pick([1000, 1200, 1500, 2000]);
      const mlss = pick([3000, 3500, 4000]);
      const qw = pick([30, 40, 50, 60]);
      const xw = pick([7500, 8000, 9000]);
      const q = pick([3000, 4000, 5000]);
      const xe = pick([12, 15, 20]);
      const inv = (v * mlss) / 1000;
      const loss = (qw * xw + (q - qw) * xe) / 1000;
      const ans = inv / loss;
      return {
        q: vi
          ? `Bể Aerotank V = <b>${fmt(v, 0, "vi")} m³</b> (MLSS <b>${fmt(mlss, 0, "vi")} mg/L</b>), Q = <b>${fmt(q, 0, "vi")} m³/ng</b>, xả bùn dư Q_w = <b>${qw} m³/ng</b> (nồng độ <b>${fmt(xw, 0, "vi")} mg/L</b>), TSS đầu ra = <b>${xe} mg/L</b>. Tính tuổi bùn SRT?`
          : `Basin V = <b>${fmt(v, 0, "en")} m³</b> (MLSS <b>${fmt(mlss, 0, "en")} mg/L</b>), Q = <b>${fmt(q, 0, "en")} m³/d</b>, WAS Q_w = <b>${qw} m³/d</b> (<b>${fmt(xw, 0, "en")} mg/L</b>), effluent TSS = <b>${xe} mg/L</b>. Find SRT.`,
        unit: vi ? "ngày" : "days", answer: ans, dec: 1,
        hint: vi ? `Tổng bùn thoát mỗi ngày = Bùn xả WAS + Bùn trôi đầu ra (Q−Q_w)×TSS_e.` : `Total solids leaving = WAS + effluent TSS loss.`,
        steps: [
          `M_bể = ${fmt(inv, 0, lang)} kg; M_WAS = ${fmt((qw * xw) / 1000, 1, lang)} kg/d; M_eff = ${fmt(((q - qw) * xe) / 1000, 1, lang)} kg/d.`,
          `SRT = ${fmt(inv, 0, lang)} / ${fmt(loss, 1, lang)} = ${fmt(ans, 1, lang)} d.`,
        ],
      };
    },
    P37: (lang) => {
      const vi = lang === "vi";
      const q = pick([1500, 2000, 2500, 3000]);
      const bod = pick([200, 240, 280]);
      const nh4 = pick([25, 30, 35, 40]);
      const aF = pick([0.45, 0.50, 0.55]);
      const aor = (q * (1.2 * bod + 4.57 * nh4)) / 1000;
      const ans = aor / aF;
      return {
        q: vi
          ? `Trạm Q = <b>${fmt(q, 0, "vi")} m³/ngày</b> khử <b>${bod} mg/L</b> BOD₅ (1,2 kg O₂/kg) và nitrat hóa <b>${nh4} mg/L</b> NH₄⁺-N (4,57 kg O₂/kg). Với hệ số quy đổi αF = <b>${fmt(aF, 2, "vi")}</b>, tính nhu cầu oxy tiêu chuẩn SOTR?`
          : `Plant Q = <b>${fmt(q, 0, "en")} m³/d</b> removes <b>${bod} mg/L</b> BOD₅ (1.2 kg O₂/kg) & nitrifies <b>${nh4} mg/L</b> NH₄⁺-N (4.57 kg O₂/kg). With αF = <b>${aF.toFixed(2)}</b>, calculate SOTR.`,
        unit: vi ? "kg O₂/ngày" : "kg O₂/d", answer: ans, dec: 0,
        hint: vi ? `Tính AOR thực tế trước: AOR = Q × (1,2×BOD + 4,57×NH₄) / 1.000 = ${fmt(aor, 1, "vi")} kg O₂/ng.` : `Find AOR first: ${aor.toFixed(1)} kg O₂/d, then divide by αF.`,
        steps: [
          `AOR = ${fmt(q, 0, lang)} × (1.2×${bod} + 4.57×${nh4}) / 1,000 = ${fmt(aor, 1, lang)} kg O₂/d.`,
          `SOTR = AOR / αF = ${fmt(aor, 1, lang)} / ${fmt(aF, 2, lang)} = ${fmt(ans, 0, lang)} kg O₂/d.`,
        ],
      };
    },

    // ── CHAPTER 5: BNR, SBR & MBBR ──
    P02: (lang) => {
      const vi = lang === "vi";
      const q = pick([800, 1000, 1500, 2000]);
      const nh4 = pick([30, 35, 40, 45]);
      const alkIn = pick([140, 160, 180, 200]);
      const alkNeed = nh4 * 7.14 + 80;
      const deficit = Math.max(10, alkNeed - alkIn);
      const ans = (deficit * 1.68 * q) / 1000;
      return {
        q: vi
          ? `Trạm Q = <b>${fmt(q, 0, "vi")} m³/ng</b> nitrat hóa <b>${nh4} mg/L</b> NH₄⁺-N (7,14 mg CaCO₃/mg N). Độ kiềm vào <b>${alkIn} mg/L</b>, cần giữ kiềm dư an toàn <b>80 mg/L</b>. Cần châm bao nhiêu kg NaHCO₃/ngày (1,68 mg NaHCO₃/mg CaCO₃)?`
          : `Plant Q = <b>${fmt(q, 0, "en")} m³/d</b> nitrifies <b>${nh4} mg/L</b> NH₄⁺-N (7.14 rule). Influent Alk = <b>${alkIn} mg/L</b>; maintain <b>80 mg/L</b> residual. Find daily NaHCO₃ mass (1.68 ratio).`,
        unit: vi ? "kg NaHCO₃/ngày" : "kg NaHCO₃/d", answer: ans, dec: 1,
        hint: vi ? `Tổng kiềm cần = ${nh4} × 7,14 + 80 = ${fmt(alkNeed, 1, "vi")} mg/L → Thiếu hụt = ${fmt(deficit, 1, "vi")} mg/L.` : `Total Alk needed = ${alkNeed.toFixed(1)} mg/L → Deficit = ${deficit.toFixed(1)} mg/L.`,
        steps: [
          `Alk_thiếu = (${nh4} × 7.14 + 80) − ${alkIn} = ${fmt(deficit, 1, lang)} mg CaCO₃/L.`,
          `M_NaHCO₃ = (${fmt(deficit, 1, lang)} × 1.68 × ${fmt(q, 0, lang)}) / 1,000 = ${fmt(ans, 1, lang)} kg/d.`,
        ],
      };
    },
    P21: (lang) => {
      const vi = lang === "vi";
      const ir = pick([2.0, 2.5, 3.0, 3.5, 4.0, 5.0]);
      const ans = (ir / (1 + ir)) * 100;
      return {
        q: vi
          ? `Bể thiếu khí–hiếu khí (MLE/AO) chạy tỷ lệ tuần hoàn nội bộ tổng R = <b>${fmt(ir, 1, "vi")} Q</b> (${Math.round(ir * 100)}%). Trần hiệu suất khử Nitrat lý thuyết tối đa là bao nhiêu %?`
          : `An MLE (Anoxic–Oxic) basin operates at total internal recycle ratio R = <b>${ir.toFixed(1)} Q</b> (${Math.round(ir * 100)}%). What is the theoretical max nitrate removal %?`,
        unit: "%", answer: ans, dec: 1,
        hint: vi ? `Công thức trần khử Nitrat MLE: η_max = R / (1 + R) × 100%.` : `Formula: η_max = R / (1 + R) × 100%.`,
        steps: [
          `η_max = ${fmt(ir, 1, lang)} / (1 + ${fmt(ir, 1, lang)}) × 100% = ${fmt(ans, 1, lang)}%.`,
        ],
      };
    },
    P22: (lang) => {
      const vi = lang === "vi";
      const load = pick([200, 250, 300, 400, 500]);
      const salr = pick([8, 10, 12]);
      const ssa = pick([500, 600, 650]);
      const fill = pick([0.40, 0.45, 0.50]);
      const areaNeed = (load * 1000) / salr;
      const vMedia = areaNeed / ssa;
      const ans = vMedia / fill;
      return {
        q: vi
          ? `Bể MBBR xử lý tải BOD = <b>${load} kg/ngày</b>, SALR = <b>${salr} g/m²·ng</b>, giá thể có SSA = <b>${ssa} m²/m³</b>, hệ số điền đầy = <b>${Math.round(fill * 100)}%</b>. Tính thể tích bể MBBR?`
          : `MBBR removes <b>${load} kg BOD/d</b> at SALR = <b>${salr} g/m²·d</b>, media SSA = <b>${ssa} m²/m³</b>, fill = <b>${Math.round(fill * 100)}%</b>. Calculate total tank volume.`,
        unit: "m³", answer: ans, dec: 1,
        hint: vi ? `Thể tích giá thể V_media = (${load}×1.000 / ${salr}) / ${ssa} = ${r1(vMedia)} m³, sau đó chia cho ${fill}.` : `Media volume = ${r1(vMedia)} m³, then divide by fill fraction ${fill}.`,
        steps: [
          `A_cần = ${fmt(areaNeed, 0, lang)} m² → V_media = ${fmt(vMedia, 1, lang)} m³.`,
          `V_bể = V_media / ${fmt(fill, 2, lang)} = ${fmt(ans, 1, lang)} m³.`,
        ],
      };
    },
    P38: (lang) => {
      const vi = lang === "vi";
      const qd = pick([2400, 3600, 4800, 6000]);
      const decants = pick([8, 12, 16]);
      const tMin = pick([45, 48, 60]);
      const volPer = qd / decants;
      const ans = volPer / (tMin / 60);
      return {
        q: vi
          ? `Trạm SBR Q_tb = <b>${fmt(qd, 0, "vi")} m³/ng</b> có tổng cộng <b>${decants} lần xả/ngày</b> (mỗi lần xả kéo dài <b>${tMin} phút</b>, chỉ 1 bể xả tại 1 thời điểm). Tính lưu lượng xả tức thời của Decanter?`
          : `SBR plant Q_avg = <b>${fmt(qd, 0, "en")} m³/d</b> runs <b>${decants} staggered decants/day</b> (<b>${tMin} min</b> each). Find instantaneous decanter flow.`,
        unit: "m³/h", answer: ans, dec: 1,
        hint: vi ? `Thể tích 1 lần xả = ${qd} / ${decants} = ${r1(volPer)} m³; thời gian xả = ${tMin}/60 giờ.` : `Volume/decant = ${r1(volPer)} m³; time = ${tMin}/60 h.`,
        steps: [
          `V_xả = ${fmt(qd, 0, lang)} / ${decants} = ${fmt(volPer, 1, lang)} m³.`,
          `Q_decanter = ${fmt(volPer, 1, lang)} / (${tMin} / 60) = ${fmt(ans, 1, lang)} m³/h.`,
        ],
      };
    },
    P39: (lang) => {
      const vi = lang === "vi";
      const q = pick([2000, 3000, 4000, 5000, 6000]);
      const dno3 = pick([10, 12, 15, 18, 20]);
      const kg = (q * dno3 * 3.0) / 1000;
      const ans = kg / 0.79;
      return {
        q: vi
          ? `Bể thiếu khí Q = <b>${fmt(q, 0, "vi")} m³/ng</b> cần khử <b>${dno3} mg/L</b> NO₃⁻-N bằng Methanol (tỷ lệ thực tế <b>3,0 mg MeOH/mg N</b>, tỷ trọng <b>0,79 kg/L</b>). Tính thể tích Methanol lỏng cần châm mỗi ngày?`
          : `Post-anoxic tank Q = <b>${fmt(q, 0, "en")} m³/d</b> removes <b>${dno3} mg/L</b> NO₃⁻-N using Methanol (<b>3.0 mg/mg N</b>, ρ = <b>0.79 kg/L</b>). Calculate daily liquid volume.`,
        unit: vi ? "L/ngày" : "L/d", answer: ans, dec: 1,
        hint: vi ? `Khối lượng Methanol = Q × ${dno3} × 3,0 / 1.000 = ${fmt(kg, 1, "vi")} kg/ngày, sau đó chia cho 0,79 kg/L.` : `Methanol mass = ${kg.toFixed(1)} kg/d, then divide by 0.79 kg/L.`,
        steps: [
          `M_MeOH = (${fmt(q, 0, lang)} × ${dno3} × 3.0) / 1,000 = ${fmt(kg, 1, lang)} kg/d.`,
          `V_MeOH = ${fmt(kg, 1, lang)} / 0.79 = ${fmt(ans, 1, lang)} L/d.`,
        ],
      };
    },

    // ── CHAPTER 6: Anaerobic, Biogas & Sludge ──
    P04: (lang) => {
      const vi = lang === "vi";
      const v1 = pick([20, 30, 40, 50, 60, 80]);
      const m1 = pick([98, 98.5, 99]);
      const m2 = pick([75, 80, 82]);
      const c1 = 100 - m1;
      const c2 = 100 - m2;
      const ans = (v1 * c1) / c2;
      return {
        q: vi
          ? `Ép <b>${v1} m³/ngày</b> bùn lỏng có độ ẩm <b>${fmt(m1, 1, "vi")}%</b> xuống bánh bùn độ ẩm <b>${m2}%</b>. Thể tích bánh bùn sau ép còn bao nhiêu?`
          : `Dewatering <b>${v1} m³/d</b> of <b>${m1}%</b> moisture sludge down to <b>${m2}%</b> moisture cake yields what daily cake volume?`,
        unit: vi ? "m³/ngày" : "m³/d", answer: ans, dec: 2,
        hint: vi ? `Chất khô đầu vào C₁ = 100 − ${m1} = ${r1(c1)}%, đầu ra C₂ = 100 − ${m2} = ${c2}%. Dùng V₁·C₁ = V₂·C₂.` : `Solids C₁ = ${r1(c1)}%, C₂ = ${c2}%. Use V₁C₁ = V₂C₂.`,
        steps: [
          `C₁ = ${fmt(c1, 1, lang)}%, C₂ = ${c2}%.`,
          `V₂ = (${v1} × ${fmt(c1, 1, lang)}) / ${c2} = ${fmt(ans, 2, lang)} m³/d.`,
        ],
      };
    },
    P23: (lang) => {
      const vi = lang === "vi";
      const qs = pick([40, 50, 60, 80, 100]);
      const ds = pick([2.0, 2.5, 3.0, 4.0]);
      const dose = pick([6, 8, 10, 12]);
      const tons = qs * (ds / 100);
      const ans = tons * dose;
      return {
        q: vi
          ? `Máy ép bùn xử lý <b>${qs} m³/ng</b> bùn nén nồng độ <b>${fmt(ds, 1, "vi")}% DS</b>, liều Polymer = <b>${dose} kg/tấn chất khô (tDS)</b>. Cần bao nhiêu kg Polymer khô mỗi ngày?`
          : `Press handles <b>${qs} m³/d</b> thickened sludge at <b>${ds.toFixed(1)}% DS</b> with polymer dose <b>${dose} kg/tDS</b>. Calculate daily dry polymer mass.`,
        unit: vi ? "kg/ngày" : "kg/d", answer: ans, dec: 1,
        hint: vi ? `Khối lượng chất khô = ${qs} × ${ds}% = ${r2(tons)} tấn DS/ngày (KHÔNG nhân với ${qs} tấn bùn ướt!).` : `Dry solids = ${qs} × ${ds}% = ${r2(tons)} tDS/d.`,
        steps: [
          `M_DS = ${qs} × ${fmt(ds / 100, 3, lang)} = ${fmt(tons, 2, lang)} tDS/d.`,
          `M_poly = ${fmt(tons, 2, lang)} × ${dose} = ${fmt(ans, 1, lang)} kg/d.`,
        ],
      };
    },
    P09: (lang) => {
      const vi = lang === "vi";
      const vsIn = pick([0.70, 0.72, 0.75, 0.78]);
      const vsOut = pick([0.48, 0.50, 0.52, 0.55]);
      const ans = ((vsIn - vsOut) / (vsIn - vsIn * vsOut)) * 100;
      return {
        q: vi
          ? `Bể phân hủy kỵ khí có tỷ lệ chất rắn bay hơi đầu vào VS_in = <b>${Math.round(vsIn * 100)}%</b>, đầu ra VS_out = <b>${Math.round(vsOut * 100)}%</b>. Tính hiệu suất phân hủy VSR theo công thức Van Kleeck?`
          : `Anaerobic digester feed is <b>${Math.round(vsIn * 100)}% VS</b> and digested sludge is <b>${Math.round(vsOut * 100)}% VS</b>. Calculate % VSR via Van Kleeck.`,
        unit: "%", answer: ans, dec: 1,
        hint: vi ? `Van Kleeck: VSR = (VS_in − VS_out) / (VS_in − VS_in × VS_out) × 100%.` : `Van Kleeck: (VS_in − VS_out) / (VS_in − VS_in·VS_out) × 100%.`,
        steps: [
          `Tử số = ${fmt(vsIn, 2, lang)} − ${fmt(vsOut, 2, lang)} = ${fmt(vsIn - vsOut, 2, lang)}; Mẫu = ${fmt(vsIn - vsIn * vsOut, 4, lang)}.`,
          `VSR = ${fmt(ans, 1, lang)}%.`,
        ],
      };
    },
    P13: (lang) => {
      const vi = lang === "vi";
      const q = pick([400, 500, 600, 800, 1000]);
      const codIn = pick([3000, 4000, 5000, 6000]);
      const eff = pick([0.75, 0.80, 0.85]);
      const codRemKg = (q * codIn * eff) / 1000;
      const ans = codRemKg * 0.35;
      return {
        q: vi
          ? `Bể UASB xử lý Q = <b>${fmt(q, 0, "vi")} m³/ng</b>, COD_vào = <b>${fmt(codIn, 0, "vi")} mg/L</b>, hiệu suất khử COD = <b>${Math.round(eff * 100)}%</b> (1 kg COD khử sinh <b>0,35 Nm³ CH₄</b>). Tính sản lượng khí Metan mỗi ngày?`
          : `UASB treats Q = <b>${fmt(q, 0, "en")} m³/d</b> at COD = <b>${fmt(codIn, 0, "en")} mg/L</b> with <b>${Math.round(eff * 100)}%</b> COD removal (<b>0.35 Nm³ CH₄/kg COD</b>). Find daily CH₄ yield.`,
        unit: vi ? "Nm³ CH₄/ngày" : "Nm³ CH₄/d", answer: ans, dec: 0,
        hint: vi ? `COD bị khử = Q × COD_vào × ${Math.round(eff * 100)}% / 1.000 = ${fmt(codRemKg, 0, "vi")} kg/ng.` : `COD removed = ${fmt(codRemKg, 0, "en")} kg/d.`,
        steps: [
          `COD_rem = (${fmt(q, 0, lang)} × ${fmt(codIn, 0, lang)} × ${fmt(eff, 2, lang)}) / 1,000 = ${fmt(codRemKg, 0, lang)} kg/d.`,
          `Q_CH₄ = ${fmt(codRemKg, 0, lang)} × 0.35 = ${fmt(ans, 0, lang)} Nm³/d.`,
        ],
      };
    },
    P40: (lang) => {
      const vi = lang === "vi";
      const q = pick([800, 1000, 1200, 1500]);
      const cod = pick([3600, 4200, 4800, 5400]);
      const olr = pick([8, 9, 10, 12]);
      const load = (q * cod) / 1000;
      const ans = load / olr;
      return {
        q: vi
          ? `Nước thải thực phẩm Q = <b>${fmt(q, 0, "vi")} m³/ng</b>, COD = <b>${fmt(cod, 0, "vi")} mg/L</b>. Thiết kế bể UASB với tải hữu cơ thể tích OLR = <b>${olr} kg COD/m³·ngày</b>. Tính thể tích bể UASB?`
          : `Food wastewater Q = <b>${fmt(q, 0, "en")} m³/d</b>, COD = <b>${fmt(cod, 0, "en")} mg/L</b>. Size UASB reactor for design OLR = <b>${olr} kg COD/(m³·d)</b>.`,
        unit: "m³", answer: ans, dec: 0,
        hint: vi ? `Tải lượng COD ngày = Q × COD / 1.000 = ${fmt(load, 0, "vi")} kg/ngày.` : `Daily COD load = ${fmt(load, 0, "en")} kg/d.`,
        steps: [
          `L_COD = (${fmt(q, 0, lang)} × ${fmt(cod, 0, lang)}) / 1,000 = ${fmt(load, 0, lang)} kg COD/d.`,
          `V = ${fmt(load, 0, lang)} / ${olr} = ${fmt(ans, 0, lang)} m³.`,
        ],
      };
    },

    // ── CHAPTER 7: Filtration, Membranes & Reuse ──
    P19: (lang) => {
      const vi = lang === "vi";
      const q = pick([600, 800, 1000, 1200, 1500]);
      const j = pick([15, 18, 20, 22]);
      const qLh = (q * 1000) / 24;
      const ans = qLh / j;
      return {
        q: vi
          ? `Trạm MBR lưu lượng thực Q = <b>${fmt(q, 0, "vi")} m³/ngày</b> thiết kế với thông lượng thực J = <b>${j} LMH</b> (L/m²·h). Tổng diện tích màng cần lắp là bao nhiêu?`
          : `An MBR treats net flow Q = <b>${fmt(q, 0, "en")} m³/d</b> at net flux J = <b>${j} LMH</b> (L/m²·h). Calculate required membrane surface area.`,
        unit: "m²", answer: ans, dec: 0,
        hint: vi ? `Đổi Q sang L/h trước: (${q} × 1.000) / 24 = ${fmt(qLh, 0, "vi")} L/h.` : `Convert Q to L/h: (${q} × 1,000) / 24 = ${fmt(qLh, 0, "en")} L/h.`,
        steps: [
          `Q_Lh = (${fmt(q, 0, lang)} × 1,000) / 24 = ${fmt(qLh, 1, lang)} L/h.`,
          `A = ${fmt(qLh, 1, lang)} / ${j} = ${fmt(ans, 0, lang)} m².`,
        ],
      };
    },
    P20: (lang) => {
      const vi = lang === "vi";
      const tds = pick([800, 1000, 1200, 1500]);
      const rec = pick([75, 80, 85]);
      const cf = 1 / (1 - rec / 100);
      const ans = tds * cf;
      return {
        q: vi
          ? `Hệ thống màng RO cấp nước TDS = <b>${fmt(tds, 0, "vi")} mg/L</b> chạy ở tỷ lệ thu hồi <b>${rec}%</b> (giả sử giữ muối ~100%). Nồng độ TDS trong dòng thải đậm đặc (Brine) xấp xỉ bao nhiêu?`
          : `RO feed TDS = <b>${fmt(tds, 0, "en")} mg/L</b> runs at <b>${rec}%</b> recovery (~100% salt rejection). Estimate Brine TDS.`,
        unit: "mg/L", answer: ans, dec: 0,
        hint: vi ? `Hệ số cô đặc CF = 1 / (1 − ${rec / 100}) = ${r2(cf)}×.` : `Concentration Factor CF = 1 / (1 − ${rec / 100}) = ${r2(cf)}×.`,
        steps: [
          `CF = 1 / (1 − ${rec / 100}) = ${fmt(cf, 2, lang)}×.`,
          `TDS_brine ≈ ${fmt(tds, 0, lang)} × ${fmt(cf, 2, lang)} = ${fmt(ans, 0, lang)} mg/L.`,
        ],
      };
    },
    P11: (lang) => {
      const vi = lang === "vi";
      const evap = pick([80, 100, 120, 160, 200]);
      const sio2 = pick([25, 30, 37.5, 50]);
      const coc = 150 / sio2;
      const ans = evap / (coc - 1);
      return {
        q: vi
          ? `Tháp giải nhiệt bay hơi E = <b>${evap} m³/ng</b>, nước cấp chứa Silica SiO₂ = <b>${fmt(sio2, 1, "vi")} mg/L</b> (trần chống cáu cặn Silica = <b>150 mg/L</b>). Tính lưu lượng xả đáy (Blowdown) tối thiểu?`
          : `Cooling tower evaporation E = <b>${evap} m³/d</b>, makeup SiO₂ = <b>${sio2} mg/L</b> (scaling ceiling = <b>150 mg/L</b>). Calculate minimum blowdown.`,
        unit: vi ? "m³/ngày" : "m³/d", answer: ans, dec: 1,
        hint: vi ? `CoC_max = 150 / ${sio2} = ${r1(coc)} chu kỳ → Blowdown = E / (CoC − 1).` : `CoC_max = 150 / ${sio2} = ${r1(coc)} → Blowdown = E / (CoC − 1).`,
        steps: [
          `CoC_max = 150 / ${fmt(sio2, 1, lang)} = ${fmt(coc, 1, lang)}.`,
          `Blowdown = ${evap} / (${fmt(coc, 1, lang)} − 1) = ${fmt(ans, 1, lang)} m³/d.`,
        ],
      };
    },
    P41: (lang) => {
      const vi = lang === "vi";
      const a = pick([12, 15, 18, 24, 30]);
      const vbw = pick([30, 36, 42]);
      const tMin = pick([6, 8, 10]);
      const ans = a * (vbw / 60) * tMin;
      return {
        q: vi
          ? `Ô lọc cát nhanh diện tích A = <b>${a} m²</b> rửa ngược ở vận tốc <b>${vbw} m/h</b> trong <b>${tMin} phút</b>. Tổng thể tích nước rửa ngược mỗi chu kỳ là bao nhiêu?`
          : `Rapid sand filter cell A = <b>${a} m²</b> backwashes at <b>${vbw} m/h</b> for <b>${tMin} min</b>. Find total backwash water volume per cycle.`,
        unit: "m³", answer: ans, dec: 1,
        hint: vi ? `Lưu lượng rửa Q_bw = ${a} × ${vbw} = ${a * vbw} m³/h → nhân (${tMin}/60) giờ.` : `Q_bw = ${a} × ${vbw} = ${a * vbw} m³/h × (${tMin}/60) h.`,
        steps: [
          `Q_bw = ${a} × ${vbw} = ${a * vbw} m³/h (${fmt((a * vbw) / 60, 1, lang)} m³/min).`,
          `V_bw = ${fmt((a * vbw) / 60, 1, lang)} × ${tMin} = ${fmt(ans, 1, lang)} m³.`,
        ],
      };
    },
    P42: (lang) => {
      const vi = lang === "vi";
      const j = pick([14, 16, 18, 21, 24]);
      const tmp = pick([0.20, 0.25, 0.30, 0.35, 0.40]);
      const ans = j / tmp;
      return {
        q: vi
          ? `Màng MBR vận hành ở 20 °C với thông lượng J = <b>${j} LMH</b> và áp suất xuyên màng TMP = <b>${fmt(tmp, 2, "vi")} bar</b>. Tính độ thấm màng (Permeability K)?`
          : `MBR runs at 20 °C with flux J = <b>${j} LMH</b> and TMP = <b>${tmp.toFixed(2)} bar</b>. Calculate membrane permeability K.`,
        unit: "LMH/bar", answer: ans, dec: 1,
        hint: vi ? `Độ thấm màng K = J / TMP.` : `Permeability K = J / TMP.`,
        steps: [
          `K = ${j} / ${fmt(tmp, 2, lang)} = ${fmt(ans, 1, lang)} LMH/bar.`,
        ],
      };
    },

    // ── CHAPTER 8: Disinfection (Chlorine, Ozone & UV) ──
    P03: (lang, unitSys) => {
      const vi = lang === "vi";
      if (unitSys === "us") {
        const mgd = pick([1.5, 2.0, 2.5, 3.0, 4.0, 5.0]);
        const dose = pick([3.0, 4.0, 5.0, 6.0]);
        const pureLbs = mgd * dose * 8.34;
        const clPerGal = 8.34 * 1.20 * 0.125; // 1.251 lbs Cl2/gal for 12.5% NaOCl (SG 1.20)
        const ans = pureLbs / clPerGal;
        return {
          q: `Effluent flow <b>${mgd.toFixed(1)} MGD</b> requires <b>${dose.toFixed(1)} mg/L</b> pure Cl₂ using <b>12.5% NaOCl</b> (SG = 1.20, ~1.25 lbs Cl₂/gal). How many gallons/day of bleach are required?`,
          unit: "gal/day", answer: ans, dec: 1,
          hint: `Pure Cl₂ = ${mgd} × ${dose} × 8.34 = ${pureLbs.toFixed(1)} lbs/day → divide by 1.251 lbs Cl₂/gal.`,
          steps: [
            `Pure Cl₂ = ${mgd.toFixed(1)} × ${dose.toFixed(1)} × 8.34 = ${pureLbs.toFixed(2)} lbs/day.`,
            `Bleach volume = ${pureLbs.toFixed(2)} / (8.34 × 1.20 × 0.125) = ${ans.toFixed(1)} gal/day.`,
          ],
        };
      }
      const q = pick([1200, 1800, 2400, 3000]);
      const dose = pick([6, 8, 10]);
      const conc = pick([10, 12.5]); // % NaOCl ~ g/100mL -> 100 or 125 g/L
      const gPerL = conc * 10;
      const ans = (q * dose) / (24 * gPerL);
      return {
        q: vi
          ? `Trạm Q = <b>${fmt(q, 0, "vi")} m³/ng</b> khử trùng liều Clo hoạt tính <b>${dose} mg/L</b> bằng dung dịch Javen NaOCl <b>${fmt(conc, 1, "vi")}%</b> (${gPerL} g Cl₂/L), bơm chạy liên tục 24h. Lưu lượng bơm định lượng là bao nhiêu?`
          : `Plant Q = <b>${fmt(q, 0, lang)} m³/d</b> doses <b>${dose} mg/L</b> active Cl₂ using <b>${conc}% NaOCl</b> (${gPerL} g/L) continuously 24 h/d. Find dosing pump flow (SI).`,
        unit: "L/h", answer: ans, dec: 2,
        hint: vi ? `Clo hoạt tính cần/ngày = ${q}×${dose}/1.000 = ${r1((q * dose) / 1000)} kg/ng → chia cho ${gPerL} g/L và 24 h.` : `Active Cl₂ = ${(q * dose / 1000).toFixed(1)} kg/d → divide by ${gPerL} g/L and 24 h.`,
        steps: [
          `M_Cl₂ = (${fmt(q, 0, lang)} × ${dose}) / 1,000 = ${fmt((q * dose) / 1000, 2, lang)} kg/d.`,
          `Q_pump = (${fmt(q * dose, 0, lang)} g/d) / (${gPerL} g/L × 24 h) = ${fmt(ans, 2, lang)} L/h.`,
        ],
      };
    },
    P18: (lang) => {
      const vi = lang === "vi";
      const c = pick([1.5, 2.0, 2.5, 3.0]);
      const hrt = pick([30, 40, 45, 50]);
      const bf = pick([0.3, 0.5, 0.7]);
      const t10 = hrt * bf;
      const ans = c * t10;
      return {
        q: vi
          ? `Bể tiếp xúc Clo có HRT lý thuyết = <b>${hrt} phút</b>, hệ số vách ngăn BF = <b>${fmt(bf, 1, "vi")}</b>, nồng độ Clo dư đầu ra C = <b>${fmt(c, 1, "vi")} mg/L</b>. Tính giá trị CT thực tế?`
          : `Chlorine contact basin has theoretical HRT = <b>${hrt} min</b>, baffle factor BF = <b>${bf.toFixed(1)}</b>, effluent residual C = <b>${c.toFixed(1)} mg/L</b>. Calculate actual CT.`,
        unit: vi ? "mg·phút/L" : "mg·min/L", answer: ans, dec: 1,
        hint: vi ? `Phải tính T₁₀ = HRT × BF = ${hrt} × ${bf} = ${r1(t10)} phút trước khi nhân C!` : `Compute T₁₀ = HRT × BF = ${r1(t10)} min first!`,
        steps: [
          `T₁₀ = ${hrt} × ${fmt(bf, 1, lang)} = ${fmt(t10, 1, lang)} min.`,
          `CT = ${fmt(c, 1, lang)} × ${fmt(t10, 1, lang)} = ${fmt(ans, 1, lang)} mg·min/L.`,
        ],
      };
    },
    P43: (lang) => {
      const vi = lang === "vi";
      const q = pick([1500, 2000, 2500, 3000, 4000]);
      const nh4 = pick([2.5, 3.5, 4.0, 5.0, 6.0]);
      const res = pick([0.8, 1.0, 1.2]);
      const dose = nh4 * 8.0 + res;
      const ans = (q * dose) / 1000;
      return {
        q: vi
          ? `Nước đầu ra Q = <b>${fmt(q, 0, "vi")} m³/ng</b> còn dư NH₄⁺-N = <b>${fmt(nh4, 1, "vi")} mg/L</b> (tỷ lệ điểm gãy thực tế <b>8,0 mg Cl₂/mg N</b>), cần Clo tự do dư <b>${fmt(res, 1, "vi")} mg/L</b>. Tính tổng lượng Clo cần mỗi ngày?`
          : `Effluent Q = <b>${fmt(q, 0, "en")} m³/d</b> has residual NH₄⁺-N = <b>${nh4.toFixed(1)} mg/L</b> (practical breakpoint ratio <b>8.0 mg Cl₂/mg N</b>) + target free Cl₂ = <b>${res.toFixed(1)} mg/L</b>. Find daily Cl₂ mass.`,
        unit: vi ? "kg Cl₂/ngày" : "kg Cl₂/d", answer: ans, dec: 1,
        hint: vi ? `Tổng liều Clo = ${nh4} × 8,0 + ${res} = ${fmt(dose, 1, "vi")} mg/L.` : `Total Cl₂ dose = ${nh4} × 8.0 + ${res} = ${dose.toFixed(1)} mg/L.`,
        steps: [
          `Dose = (${fmt(nh4, 1, lang)} × 8.0) + ${fmt(res, 1, lang)} = ${fmt(dose, 1, lang)} mg/L.`,
          `M_Cl₂ = (${fmt(q, 0, lang)} × ${fmt(dose, 1, lang)}) / 1,000 = ${fmt(ans, 1, lang)} kg/d.`,
        ],
      };
    },
    P44: (lang) => {
      const vi = lang === "vi";
      const q = pick([3000, 4500, 6000, 8000]);
      const cl = pick([1.5, 2.0, 2.5, 3.0]);
      const ans = (q * cl * 1.6) / 1000;
      return {
        q: vi
          ? `Khử Clo dư <b>${fmt(cl, 1, "vi")} mg/L</b> cho dòng xả Q = <b>${fmt(q, 0, "vi")} m³/ng</b> bằng Natri Bisulfit NaHSO₃ (tỷ lệ thực tế <b>1,60 mg NaHSO₃/mg Cl₂</b>). Cần bao nhiêu kg NaHSO₃ khô mỗi ngày?`
          : `Dechlorinate <b>${cl.toFixed(1)} mg/L</b> Cl₂ in Q = <b>${fmt(q, 0, "en")} m³/d</b> using NaHSO₃ (<b>1.60 mg/mg Cl₂</b>). Calculate daily dry NaHSO₃ mass.`,
        unit: vi ? "kg/ngày" : "kg/d", answer: ans, dec: 1,
        hint: vi ? `Liều NaHSO₃ = ${cl} × 1,60 = ${r2(cl * 1.6)} mg/L.` : `NaHSO₃ dose = ${cl} × 1.60 = ${r2(cl * 1.6)} mg/L.`,
        steps: [
          `Dose = ${fmt(cl, 1, lang)} × 1.60 = ${fmt(cl * 1.6, 2, lang)} mg/L.`,
          `M = (${fmt(q, 0, lang)} × ${fmt(cl * 1.6, 2, lang)}) / 1,000 = ${fmt(ans, 1, lang)} kg/d.`,
        ],
      };
    },
    P45: (lang) => {
      const vi = lang === "vi";
      const intensity = pick([4.5, 5.5, 6.5, 7.5, 8.5]);
      const t = pick([5.0, 6.0, 7.0, 8.0]);
      const ans = intensity * t;
      return {
        q: vi
          ? `Máng đèn UV có cường độ chiếu xạ hiệu dụng trung bình I = <b>${fmt(intensity, 1, "vi")} mW/cm²</b>, thời gian tiếp xúc t = <b>${fmt(t, 1, "vi")} giây</b>. Tính liều chiếu xạ UV (Dose)?`
          : `UV channel effective intensity I = <b>${intensity.toFixed(1)} mW/cm²</b>, hydraulic contact time t = <b>${t.toFixed(1)} s</b>. Calculate UV Dose.`,
        unit: "mJ/cm²", answer: ans, dec: 1,
        hint: vi ? `Dose = I × t (1 mW·s/cm² = 1 mJ/cm²). Đạt chuẩn xả thải thường cần ≥ 40 mJ/cm².` : `Dose = I × t (1 mW·s/cm² = 1 mJ/cm²).`,
        steps: [
          `Dose = ${fmt(intensity, 1, lang)} × ${fmt(t, 1, lang)} = ${fmt(ans, 1, lang)} mJ/cm².`,
        ],
      };
    },

    // ── CHAPTER 9: Hydraulics, Pumps & Energy ──
    P16: (lang, unitSys) => {
      const vi = lang === "vi";
      if (unitSys === "us") {
        const psi = pick([35, 45, 55, 65, 75, 85]);
        const ans = psi * 2.31;
        return {
          q: `Pump discharge gauge reads <b>${psi} PSI</b> (1 PSI = 2.31 ft H₂O). Convert to feet of vertical water head.`,
          unit: "ft H₂O", answer: ans, dec: 1,
          hint: `H (ft) = P (PSI) × 2.31 ft/PSI.`,
          steps: [
            `H = ${psi} × 2.31 = ${ans.toFixed(1)} ft H₂O (≈ ${(ans * 0.3048).toFixed(1)} m).`,
          ],
        };
      }
      const bar = pick([2.5, 3.2, 4.0, 4.8, 5.5, 6.0]);
      const ans = bar * 10.2;
      return {
        q: vi
          ? `Đồng hồ áp suất đầu đẩy bơm chỉ <b>${fmt(bar, 1, "vi")} bar</b> (1 bar = 10,2 m cột nước). Quy đổi sang cột áp nước H?`
          : `Pump discharge gauge reads <b>${bar.toFixed(1)} bar</b> (1 bar = 10.2 m H₂O). Convert to meters of water head (SI).`,
        unit: "m H₂O", answer: ans, dec: 1,
        hint: vi ? `H = P (bar) × 10,2.` : `H = P (bar) × 10.2.`,
        steps: [
          `H = ${fmt(bar, 1, lang)} × 10.2 = ${fmt(ans, 1, lang)} m H₂O.`,
        ],
      };
    },
    P10: (lang) => {
      const vi = lang === "vi";
      const p1 = pick([45, 55, 75, 90, 110]);
      const pct = pick([70, 75, 80, 85]);
      const ans = p1 * Math.pow(pct / 100, 3);
      return {
        q: vi
          ? `Máy thổi khí ly tâm công suất <b>${p1} kW</b> ở 100% tốc độ. Giảm biến tần VFD xuống <b>${pct}%</b> tốc độ, công suất tiêu thụ mới theo định luật đồng dạng (P ∝ N³) là bao nhiêu?`
          : `A <b>${p1} kW</b> centrifugal blower slows via VFD to <b>${pct}%</b> speed. Using the affinity cube law (P ∝ N³), calculate new power draw.`,
        unit: "kW", answer: ans, dec: 1,
        hint: vi ? `P₂ = ${p1} × (${pct / 100})³ — nhớ lũy thừa bậc 3!` : `P₂ = ${p1} × (${pct / 100})³.`,
        steps: [
          `(${pct / 100})³ = ${fmt(Math.pow(pct / 100, 3), 4, lang)}.`,
          `P₂ = ${p1} × ${fmt(Math.pow(pct / 100, 3), 4, lang)} = ${fmt(ans, 1, lang)} kW.`,
        ],
      };
    },
    P17: (lang) => {
      const vi = lang === "vi";
      const hs = pick([2.5, 3.0, 3.5, 4.0]);
      const hf = pick([0.6, 0.8, 1.0, 1.2]);
      const hv = pick([0.43, 0.58, 0.75]); // vapor head 30-40°C
      const ans = 10.33 - hs - hf - hv;
      return {
        q: vi
          ? `Bơm hút khô đặt cao hơn mực nước h_s = <b>${fmt(hs, 1, "vi")} m</b>, tổn thất ống hút h_f = <b>${fmt(hf, 1, "vi")} m</b>, áp suất hơi nước ấm h_v = <b>${fmt(hv, 2, "vi")} m</b> (P_atm = 10,33 m). Tính NPSHa?`
          : `Dry-pit pump has suction lift h_s = <b>${hs.toFixed(1)} m</b>, suction headloss h_f = <b>${hf.toFixed(1)} m</b>, vapor head h_v = <b>${hv.toFixed(2)} m</b> (P_atm = 10.33 m). Calculate NPSHa.`,
        unit: "m", answer: ans, dec: 2,
        hint: vi ? `NPSHa = P_atm − h_s − h_f − h_v = 10,33 − ${hs} − ${hf} − ${hv}.` : `NPSHa = 10.33 − h_s − h_f − h_v.`,
        steps: [
          `NPSHa = 10.33 − ${fmt(hs, 1, lang)} − ${fmt(hf, 1, lang)} − ${fmt(hv, 2, lang)} = ${fmt(ans, 2, lang)} m.`,
        ],
      };
    },
    P46: (lang) => {
      const vi = lang === "vi";
      const qh = pick([90, 120, 180, 240, 360]);
      const tdh = pick([12, 15, 18, 22]);
      const ep = pick([0.65, 0.70, 0.75]);
      const em = pick([0.88, 0.90, 0.92]);
      const qs = qh / 3600;
      const phyd = 9.81 * qs * tdh;
      const ans = phyd / (ep * em);
      return {
        q: vi
          ? `Bơm nước thải Q = <b>${qh} m³/h</b>, cột áp TDH = <b>${tdh} m</b>, hiệu suất bơm η_p = <b>${Math.round(ep * 100)}%</b>, hiệu suất động cơ η_m = <b>${Math.round(em * 100)}%</b> (g = 9,81 m/s²). Tính công suất điện tiêu thụ?`
          : `Sewage pump Q = <b>${qh} m³/h</b>, TDH = <b>${tdh} m</b>, pump η_p = <b>${Math.round(ep * 100)}%</b>, motor η_m = <b>${Math.round(em * 100)}%</b>. Calculate electrical input power.`,
        unit: "kW", answer: ans, dec: 2,
        hint: vi ? `Đổi Q sang m³/s (${qh}/3.600 = ${r4(qs)}) → P_thủy lực = 9,81 × Q_s × TDH, rồi CHIA cho (η_p × η_m).` : `Q_s = ${qh}/3,600 → P_elec = (9.81 × Q_s × TDH) / (η_p × η_m).`,
        steps: [
          `Q_s = ${qh} / 3,600 = ${fmt(qs, 4, lang)} m³/s → P_hyd = 9.81 × ${fmt(qs, 4, lang)} × ${tdh} = ${fmt(phyd, 2, lang)} kW.`,
          `P_elec = ${fmt(phyd, 2, lang)} / (${fmt(ep, 2, lang)} × ${fmt(em, 2, lang)}) = ${fmt(ans, 2, lang)} kW.`,
        ],
      };
    },
    P47: (lang) => {
      const vi = lang === "vi";
      const qs = pick([0.035, 0.050, 0.065, 0.080, 0.110]);
      const d = pick([0.20, 0.25, 0.30]);
      const area = 0.7854 * d * d;
      const ans = qs / area;
      return {
        q: vi
          ? `Tuyến ống đẩy nước thải đường kính trong D = <b>${Math.round(d * 1000)} mm</b> (${fmt(d, 2, "vi")} m) dẫn lưu lượng Q = <b>${fmt(qs, 3, "vi")} m³/s</b>. Tính vận tốc dòng chảy (kiểm tra tự làm sạch ≥ 0,75 m/s)?`
          : `Sewage force main ID = <b>${Math.round(d * 1000)} mm</b> (${d.toFixed(2)} m) carries Q = <b>${qs.toFixed(3)} m³/s</b>. Calculate flow velocity (check ≥ 0.75 m/s).`,
        unit: "m/s", answer: ans, dec: 2,
        hint: vi ? `Tiết diện A = 0,7854 × ${d}² = ${area.toFixed(4)} m², sau đó v = Q / A.` : `Area A = 0.7854 × ${d}² = ${area.toFixed(4)} m², then v = Q / A.`,
        steps: [
          `A = 0.7854 × ${fmt(d, 2, lang)}² = ${fmt(area, 4, lang)} m².`,
          `v = ${fmt(qs, 3, lang)} / ${fmt(area, 4, lang)} = ${fmt(ans, 2, lang)} m/s.`,
        ],
      };
    },

    // ── CHAPTER 10: Structural, Safety & Standards ──
    P25: (lang) => {
      const vi = lang === "vi";
      const nh4In = pick([32, 36, 40, 45, 50]);
      const limit = 4.0;
      const ans = ((nh4In - limit) / nh4In) * 100;
      return {
        q: vi
          ? `Nước thải sinh hoạt đầu vào có NH₄⁺-N = <b>${nh4In} mg/L</b>. Để đạt ngưỡng mới Cột A <b>QCVN 14:2025/BTNMT (NH₄⁺-N ≤ 4,0 mg/L)</b>, hệ thống cần hiệu suất khử Amoni tối thiểu bao nhiêu %?`
          : `Raw domestic influent has NH₄⁺-N = <b>${nh4In} mg/L</b>. To meet a strict effluent permit of <b>NH₄⁺-N ≤ 4.0 mg/L</b>, what minimum % removal efficiency is required?`,
        unit: "%", answer: ans, dec: 1,
        hint: vi ? `Hiệu suất = (C_vào − C_ra) / C_vào × 100%.` : `Removal % = (C_in − C_out) / C_in × 100%.`,
        steps: [
          `η = ((${nh4In} − 4.0) / ${nh4In}) × 100% = ${fmt(ans, 1, lang)}%.`,
        ],
      };
    },
    P48: (lang) => {
      const vi = lang === "vi";
      const vTot = pick([2000, 3000, 4000, 5000]);
      const q1 = pick([800, 1000, 1200]);
      const q2 = pick([1600, 2000, 2400]);
      const q3 = pick([800, 1000, 1200]);
      const qTot = q1 + q2 + q3;
      const ans = vTot * (q2 / qTot);
      return {
        q: vi
          ? `Lấy mẫu tổ hợp theo lưu lượng tổng <b>${fmt(vTot, 0, "vi")} mL</b> qua 3 ca: Ca sáng <b>${fmt(q1, 0, "vi")} m³</b>, Ca chiều <b>${fmt(q2, 0, "vi")} m³</b>, Ca đêm <b>${fmt(q3, 0, "vi")} m³</b>. Thể tích mẫu cần lấy ở Ca chiều là bao nhiêu?`
          : `Collect a <b>${fmt(vTot, 0, "en")} mL</b> flow-proportional composite across 3 shifts: Morning <b>${fmt(q1, 0, "en")} m³</b>, Afternoon <b>${fmt(q2, 0, "en")} m³</b>, Night <b>${fmt(q3, 0, "en")} m³</b>. Find Afternoon sub-sample volume.`,
        unit: "mL", answer: ans, dec: 0,
        hint: vi ? `Tổng lưu lượng 3 ca = ${fmt(qTot, 0, "vi")} m³ → Tỷ lệ ca chiều = ${q2} / ${qTot}.` : `Total flow = ${fmt(qTot, 0, "en")} m³ → Afternoon fraction = ${q2} / ${qTot}.`,
        steps: [
          `Q_tổng = ${fmt(q1, 0, lang)} + ${fmt(q2, 0, lang)} + ${fmt(q3, 0, lang)} = ${fmt(qTot, 0, lang)} m³.`,
          `V_chiều = ${fmt(vTot, 0, lang)} × (${fmt(q2, 0, lang)} / ${fmt(qTot, 0, lang)}) = ${fmt(ans, 0, lang)} mL.`,
        ],
      };
    },
    P49: (lang) => {
      const vi = lang === "vi";
      const ppm = pick([15, 20, 25, 30, 40, 50]);
      const ans = (ppm * 34.08) / 24.45;
      return {
        q: vi
          ? `Máy đo khí hầm bơm báo H₂S = <b>${ppm} ppm</b> (ở 25 °C, 1 atm; M = 34,08 g/mol; thể tích mol = 24,45 L/mol). Quy đổi sang nồng độ khối lượng mg/m³?`
          : `Wet-well gas detector reads H₂S = <b>${ppm} ppm</b> (25 °C, 1 atm; MW = 34.08 g/mol; V_m = 24.45 L/mol). Convert to mg/m³.`,
        unit: "mg/m³", answer: ans, dec: 2,
        hint: vi ? `C (mg/m³) = ppm × 34,08 / 24,45.` : `C (mg/m³) = ppm × 34.08 / 24.45.`,
        steps: [
          `C = (${ppm} × 34.08) / 24.45 = ${fmt(ans, 2, lang)} mg/m³.`,
        ],
      };
    },
    P50: (lang) => {
      const vi = lang === "vi";
      const bodIn = pick([220, 260, 300, 350, 400]);
      const bodOut = pick([11, 14, 18, 22, 26]);
      const ans = ((bodIn - bodOut) / bodIn) * 100;
      return {
        q: vi
          ? `Trạm XLNT có BOD₅ đầu vào <b>${bodIn} mg/L</b>, đầu ra <b>${bodOut} mg/L</b>. Tính hiệu suất xử lý BOD₅ tổng thể?`
          : `WWTP influent BOD₅ = <b>${bodIn} mg/L</b>, effluent BOD₅ = <b>${bodOut} mg/L</b>. Calculate overall BOD₅ removal efficiency.`,
        unit: "%", answer: ans, dec: 1,
        hint: vi ? `η = ((BOD_vào − BOD_ra) / BOD_vào) × 100%.` : `η = ((BOD_in − BOD_out) / BOD_in) × 100%.`,
        steps: [
          `η = ((${bodIn} − ${bodOut}) / ${bodIn}) × 100% = ${fmt(ans, 1, lang)}%.`,
        ],
      };
    },
    P12: (lang) => {
      const vi = lang === "vi";
      const l = pick([10, 12, 15]);
      const w = pick([8, 10]);
      const hWater = pick([3.5, 4.0, 4.5, 5.0]);
      const uplift = l * w * hWater * 10; // kN (γ_w = 10 kN/m³)
      const factor = pick([1.05, 1.15, 1.25, 1.35]);
      const wDown = Math.round(uplift * factor);
      const ans = wDown / uplift;
      return {
        q: vi
          ? `Bể ngầm BTCT diện tích đáy <b>${l} m × ${w} m</b> hút cạn bảo trì khi mực nước ngầm ngập <b>${fmt(hWater, 1, "vi")} m</b> trên đáy (γ_nước = 10 kN/m³). Tổng trọng lượng bản thân bể + đất đắp W = <b>${fmt(wDown, 0, "vi")} kN</b>. Tính hệ số an toàn chống đẩy nổi FS?`
          : `Empty underground tank (<b>${l} m × ${w} m</b>) sits under <b>${hWater.toFixed(1)} m</b> groundwater (γ_w = 10 kN/m³). Total dead weight W = <b>${fmt(wDown, 0, "en")} kN</b>. Calculate buoyancy Safety Factor FS.`,
        unit: "(FS)", answer: ans, dec: 2,
        hint: vi ? `Lực đẩy nổi F_u = ${l} × ${w} × ${hWater} × 10 = ${fmt(uplift, 0, "vi")} kN → FS = W / F_u (đạt chuẩn khi ≥ 1,20).` : `Uplift F_u = ${fmt(uplift, 0, "en")} kN → FS = W / F_u (target ≥ 1.20).`,
        steps: [
          `F_uplift = ${l} × ${w} × ${fmt(hWater, 1, lang)} × 10 = ${fmt(uplift, 0, lang)} kN.`,
          `FS = ${fmt(wDown, 0, lang)} / ${fmt(uplift, 0, lang)} = ${fmt(ans, 2, lang)} (${ans >= 1.2 ? "≥ 1.20 ✓" : "< 1.20 ⚠️"}).`,
        ],
      };
    },
  };

  function r4(n) { return Math.round(n * 10000) / 10000; }

  function resolveUnitSys(lang, explicitUnit) {
    if (explicitUnit === "si" || explicitUnit === "us") return explicitUnit;
    try {
      if (window.WaterTechUnits && typeof window.WaterTechUnits.getSystem === "function") {
        return window.WaterTechUnits.getSystem(lang);
      }
    } catch (_) {}
    return lang === "en" ? "us" : "si";
  }

  function generateVariant(probId, lang, unitSys) {
    const fn = GENERATORS[probId];
    if (!fn) return null;
    const effLang = lang === "vi" ? "vi" : "en";
    const effUnit = resolveUnitSys(lang, unitSys);
    return fn(effLang, effUnit);
  }

  function mountVariantBox(hostEl, probId, lang, unitSys) {
    if (!hostEl || !GENERATORS[probId]) return;
    const u = getUi(lang);
    hostEl.dataset.varProbId = probId;
    hostEl.dataset.varLang = lang;

    function renderFresh(overrideUnit) {
      const activeUnit = resolveUnitSys(lang, overrideUnit || unitSys);
      const v = generateVariant(probId, lang, activeUnit);
      if (!v) return;
      const ansDisplay = `${fmt(v.answer, v.dec, lang)} ${v.unit}`;

      hostEl.innerHTML = `
        <div class="wt-var-box">
          <div class="wt-var-head">
            <span class="wt-var-title">${esc(u.title)}</span>
            <div style="display:inline-flex;gap:6px;align-items:center;">
              <button type="button" class="wt-var-mini-btn" data-var-new="1">${esc(u.newBtn)}</button>
              <button type="button" class="wt-var-close" data-var-close="1" aria-label="Close">${esc(u.closeBtn)}</button>
            </div>
          </div>
          <div class="wt-var-q">${v.q}</div>
          <form class="wt-var-form" data-var-form="1">
            <input type="text" inputmode="decimal" class="wt-var-input" placeholder="${esc(u.placeholder)}" autocomplete="off" />
            <span class="wt-var-unit">${esc(v.unit)}</span>
            <button type="submit" class="btn btn-primary" style="padding:7px 12px;font-size:12.5px;">${esc(u.checkBtn)}</button>
          </form>
          <div class="wt-var-acts">
            <button type="button" class="wt-var-mini-btn" data-var-hint="1">${esc(u.hintBtn)}</button>
            <button type="button" class="wt-var-mini-btn" data-var-sol="1">${esc(u.solBtn)}</button>
          </div>
          <div class="wt-var-feedback" data-var-fb="1" style="display:none;"></div>
          <div class="wt-var-hint" data-var-hint-out="1" style="display:none;"></div>
          <div class="wt-var-sol" data-var-sol-out="1" style="display:none;"></div>
        </div>
      `;

      const form = hostEl.querySelector("[data-var-form]");
      const inp = hostEl.querySelector(".wt-var-input");
      const fb = hostEl.querySelector("[data-var-fb]");
      const hintOut = hostEl.querySelector("[data-var-hint-out]");
      const solOut = hostEl.querySelector("[data-var-sol-out]");
      let credited = false;

      hostEl.querySelector("[data-var-new]").addEventListener("click", () => renderFresh());
      hostEl.querySelector("[data-var-close]").addEventListener("click", () => {
        hostEl.style.display = "none";
      });
      hostEl.querySelector("[data-var-hint]").addEventListener("click", () => {
        hintOut.style.display = "block";
        hintOut.textContent = u.hintPrefix + v.hint;
      });
      hostEl.querySelector("[data-var-sol]").addEventListener("click", () => {
        solOut.style.display = "block";
        solOut.innerHTML = `<strong>${esc(u.solTitle)}</strong><ol class="wt-var-steps">${v.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const got = parseUserNumber(inp.value, v.answer);
        fb.style.display = "block";
        if (!Number.isFinite(got)) {
          fb.className = "wt-var-feedback warn";
          fb.textContent = u.invalidNum;
          return;
        }
        const tol = Math.max(Math.abs(v.answer) * 0.025, v.dec >= 3 ? 0.002 : (v.dec === 2 ? 0.03 : 0.15));
        const diff = Math.abs(got - v.answer);
        if (diff <= tol) {
          fb.className = "wt-var-feedback ok";
          fb.textContent = u.correct(ansDisplay);
          if (!credited) {
            credited = true;
            recordSolved(probId);
          }
          solOut.style.display = "block";
          solOut.innerHTML = `<strong>${esc(u.solTitle)}</strong><ol class="wt-var-steps">${v.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
        } else if (diff <= tol * 3.5) {
          fb.className = "wt-var-feedback warn";
          fb.textContent = u.wrongClose(fmt(got, v.dec, lang), v.unit);
        } else {
          fb.className = "wt-var-feedback err";
          fb.textContent = u.wrong(fmt(got, v.dec, lang), v.unit);
        }
      });
    }

    hostEl.__wtRerenderUnit = (nextUnit) => {
      if (hostEl.style.display !== "none") renderFresh(nextUnit);
    };
    renderFresh();
  }

  window.addEventListener("watertech:unitchange", (ev) => {
    const sys = ev && ev.detail && ev.detail.system;
    document.querySelectorAll("[data-prob-var-slot]").forEach((slot) => {
      if (typeof slot.__wtRerenderUnit === "function") {
        slot.__wtRerenderUnit(sys);
      }
    });
  });

  window.WaterTechVariantEngine = {
    hasGenerator: (id) => Boolean(GENERATORS[id]),
    count: () => Object.keys(GENERATORS).length,
    generate: generateVariant,
    mount: mountVariantBox,
    getUi,
    getSolvedCount,
    getTotalSolvedProblems,
    parseUserNumber,
  };
})();
