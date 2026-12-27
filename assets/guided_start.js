/**
 * WaterTech Explained — Direction C Focused Learning Stage (Light-First Porcelain + 60fps Mini-Lab)
 * 3-Beat App Homepage: (1) 1 live interactive physics proof -> (2) 6 featured 3D labs -> (3) 3 core tools.
 * - Clean daylight porcelain palette by default, auto-adapts cleanly when user toggles Dark Mode.
 * - Native <input type="range"> with Modern Web Guidance slider CSS + RTL + prefers-reduced-motion.
 * - 6 languages (EN / VI / ES / JA / ZH / AR RTL), 0 QCVN/TCVN outside VI.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") return;

  const I18N = {
    en: {
      tabs: ["PAC Coagulation", "20× Sludge Trap", "Cl₂ Breakpoint 7.6:1"],
      pac: {
        label: "PAC Coagulant Dose",
        unit: "mg/L",
        m1: "Zeta Potential",
        m2: "Turbidity",
        low: "Drag PAC toward 85 mg/L to clarify the water — then push past 130 mg/L to trigger the classic overdose trap.",
        opt: "Sweet spot (Zeta ≈ 0 mV): colloids neutralize, form heavy flocs, and settle crystal clear.",
        over: "Charge reversal trap! Overdosing PAC flips Zeta to +20 mV — flocs shatter and water turns cloudy again.",
        cta: "Open Jar Test & Lamella Lab →",
        tankLow: "Colloids repel (−mV)",
        tankOpt: "Flocs clump & settle",
        tankOver: "Charge reversal (+mV)!"
      },
      sludge: {
        label: "Sludge Moisture",
        unit: "% water",
        m1: "Dry Solids",
        m2: "Trucks",
        high: "At 99% water (1% dry solids), you haul 20 full tankers of mostly water. Drag left to dewater.",
        mid: "Dry solids stay constant while wet hauling volume drops steeply with every few percent removed.",
        low: "20× volume cut! Dropping 99% → 80% moisture raises solids 1% → 20%, shrinking 20 tankers into 1 truck.",
        cta: "Open Sludge Dewatering Lab →",
        waterLbl: "Water",
        solidsLbl: "Dry solids (constant)",
        trucksUnit: "trucks"
      },
      cl2: {
        label: "Chlorine Dose (2 mg/L NH₃-N)",
        unit: "mg/L Cl₂",
        m1: "Residual",
        m2: "Zone",
        z1: "Zone 1–2: Chlorine combines with ammonia into chloramines. Keep dragging past 10 mg/L.",
        z3: "The 7.6:1 plunge! Adding MORE chlorine between 5:1 and 7.6:1 destroys chloramines — residual drops toward zero!",
        z4: "Past the 7.6:1 breakpoint: ammonia is oxidized and potent free chlorine (HOCl) rises linearly.",
        cta: "Open Breakpoint Chlorination Lab →",
        z1Short: "Combined Cl₂",
        z3Short: "Plunge Valley!",
        z4Short: "Free HOCl",
        axisX: "Chlorine dose (mg/L)",
        axisY: "Residual"
      }
    },
    vi: {
      tabs: ["Keo tụ PAC", "Bẫy ép bùn 20×", "Điểm gãy Clo 7,6:1"],
      pac: {
        label: "Liều hóa chất PAC",
        unit: "mg/L",
        m1: "Điện thế Zeta",
        m2: "Độ đục",
        low: "Kéo thanh PAC lên khoảng 85 mg/L để làm trong nước — rồi thử kéo quá tay lên 160 mg/L xem chuyện gì xảy ra.",
        opt: "Điểm vàng keo tụ (Zeta ≈ 0 mV): hạt keo trung hòa điện tích, kết bông nặng và lắng trong vắt.",
        over: "Bẫy đảo điện tích! Quá liều PAC đẩy Zeta lên dương (+20 mV), bông cặn bung vỡ làm nước đục ngược trở lại.",
        cta: "Mở bài mô phỏng Jar Test & Lamella →",
        tankLow: "Hạt keo đẩy nhau (−mV)",
        tankOpt: "Kết bông & lắng trong",
        tankOver: "Đảo điện tích (+mV)!"
      },
      sludge: {
        label: "Độ ẩm bùn sau ép",
        unit: "% nước",
        m1: "Chất khô",
        m2: "Xe chở bùn",
        high: "Ở độ ẩm 99% (chỉ 1% chất khô), bạn đang thuê tới 20 xe bồn chỉ để chở toàn nước. Kéo sang trái để ép bùn.",
        mid: "Lượng chất khô giữ nguyên trong khi thể tích bùn ướt sụt giảm mạnh theo từng vài phần trăm độ ẩm.",
        low: "Giảm đúng 20 lần thể tích! Từ 99% xuống 80% ẩm (1% → 20% chất khô), 20 xe bồn ép gọn còn đúng 1 xe.",
        cta: "Mở bài mô phỏng Máy Ép Bùn →",
        waterLbl: "Nước",
        solidsLbl: "Chất khô (không đổi)",
        trucksUnit: "xe"
      },
      cl2: {
        label: "Liều Clo (có 2 mg/L NH₃-N)",
        unit: "mg/L Cl₂",
        m1: "Clo dư",
        m2: "Vùng phản ứng",
        z1: "Vùng 1–2: Clo kết hợp Amoni tạo Chloramine làm Clo dư tăng lên. Hãy kéo tiếp vượt qua 10 mg/L.",
        z3: "Thung lũng 7,6:1! Trong vùng 5:1 đến 7,6:1, càng châm thêm Clo thì Clo dư lại càng tụt ngược về gần 0!",
        z4: "Vượt điểm gãy 7,6:1: Amoni bị phá hủy hết, Clo tự do (HOCl) diệt khuẩn mạnh bắt đầu tăng đều.",
        cta: "Mở bài mô phỏng Điểm Gãy Clo →",
        z1Short: "Clo kết hợp",
        z3Short: "Vùng tụt Clo!",
        z4Short: "Clo tự do HOCl",
        axisX: "Liều Clo (mg/L)",
        axisY: "Clo dư"
      }
    },
    es: {
      tabs: ["Coagulación PAC", "Lodo 20×", "Punto quiebre Cl₂"],
      pac: {
        label: "Dosis de PAC",
        unit: "mg/L",
        m1: "Potencial Zeta",
        m2: "Turbidez",
        low: "Arrastra el PAC a 85 mg/L para clarificar el agua — luego sube a 160 mg/L para ver la trampa de sobredosis.",
        opt: "Punto óptimo (Zeta ≈ 0 mV): los coloides se neutralizan y sedimentan cristalinos.",
        over: "¡Inversión de carga! El exceso de PAC lleva Zeta a +20 mV y el agua vuelve a enturbiarse.",
        cta: "Abrir laboratorio Jar Test →",
        tankLow: "Coloides se repelen (−mV)",
        tankOpt: "Flóculos sedimentan",
        tankOver: "¡Inversión de carga (+mV)!"
      },
      sludge: {
        label: "Humedad del lodo",
        unit: "% agua",
        m1: "Sólidos",
        m2: "Camiones",
        high: "Con 99% de agua (1% sólidos), transportas 20 cisternas de agua. Arrastra para deshidratar.",
        mid: "Los sólidos secos no cambian mientras el volumen húmedo colapsa rápidamente.",
        low: "¡Reducción 20×! De 99% a 80% humedad (1% → 20% sólidos) comprime 20 cisternas en 1 camión.",
        cta: "Abrir laboratorio de deshidratación →",
        waterLbl: "Agua",
        solidsLbl: "Sólidos (constante)",
        trucksUnit: "cam."
      },
      cl2: {
        label: "Dosis de cloro (2 mg/L NH₃-N)",
        unit: "mg/L Cl₂",
        m1: "Residual",
        m2: "Zona",
        z1: "Zona 1–2: El cloro forma cloraminas con el amoniaco. Sigue arrastrando por encima de 10 mg/L.",
        z3: "¡Valle 7.6:1! Entre 5:1 y 7.6:1, añadir más cloro destruye cloraminas y el residual cae a cero.",
        z4: "Tras cruzar 7.6:1, el cloro libre (HOCl) sube linealmente.",
        cta: "Abrir laboratorio de cloración →",
        z1Short: "Cloraminas",
        z3Short: "¡Caída residual!",
        z4Short: "Cloro libre",
        axisX: "Dosis de cloro (mg/L)",
        axisY: "Residual"
      }
    },
    ja: {
      tabs: ["PAC凝集", "汚泥20倍の罠", "塩素不連続点"],
      pac: {
        label: "PAC注入率",
        unit: "mg/L",
        m1: "ゼータ電位",
        m2: "濁度",
        low: "PACを85 mg/Lへ動かし澄む様子を見た後、160 mg/Lまで過剰注入してみてください。",
        opt: "最適点（ゼータ ≈ 0 mV）：重いフロックが沈降し透明になります。",
        over: "荷電反転！過剰注入で+20 mVとなりフロックが再分散して再び濁ります。",
        cta: "ジャーテスト・ラボを開く →",
        tankLow: "粒子が反発 (−mV)",
        tankOpt: "フロック沈降・清澄",
        tankOver: "荷電反転 (+mV)！"
      },
      sludge: {
        label: "汚泥含水率",
        unit: "% 水分",
        m1: "固形分",
        m2: "トラック",
        high: "含水率99%（固形分1%）では20台分の大半が水です。左へ動かして脱水してください。",
        mid: "固形分量は一定のままで体積が急激に減ります。",
        low: "体積1/20！99%→80%脱水で20台分がトラック1台に圧縮されます。",
        cta: "汚泥脱水ラボを開く →",
        waterLbl: "水分",
        solidsLbl: "固形分（一定）",
        trucksUnit: "台"
      },
      cl2: {
        label: "塩素注入率（NH₃-N 2 mg/L）",
        unit: "mg/L Cl₂",
        m1: "残留塩素",
        m2: "反応領域",
        z1: "領域1–2：結合塩素が生成されます。10 mg/Lを超えて動かしてください。",
        z3: "7.6:1の谷！塩素を増やすほど残留塩素がゼロへ急降下します。",
        z4: "不連続点を超えると遊離残留塩素（HOCl）が直線上昇します。",
        cta: "不連続点塩素ラボを開く →",
        z1Short: "結合塩素",
        z3Short: "急降下ゾーン！",
        z4Short: "遊離HOCl",
        axisX: "塩素注入率 (mg/L)",
        axisY: "残留塩素"
      }
    },
    zh: {
      tabs: ["PAC 混凝反转", "污泥 20 倍", "加氯折点 7.6:1"],
      pac: {
        label: "PAC 投加量",
        unit: "mg/L",
        m1: "Zeta 电位",
        m2: "浊度",
        low: "将 PAC 拖到 85 mg/L 看水体变清，再推到 160 mg/L 体验经典过量陷阱。",
        opt: "最佳点（Zeta ≈ 0 mV）：胶体聚集成大矾花并快速沉底，出水清澈。",
        over: "电荷反转！过量 PAC 将 Zeta 推至 +20 mV，矾花重新分散使水变浑。",
        cta: "打开烧杯与斜管实验室 →",
        tankLow: "胶体相互排斥 (−mV)",
        tankOpt: "矾花沉降出水清澈",
        tankOver: "电荷反转 (+mV)！"
      },
      sludge: {
        label: "污泥含水率",
        unit: "% 水分",
        m1: "含固率",
        m2: "槽车数",
        high: "99% 含水（1% 干固）需外运 20 辆槽车，几乎全在拉水。向左拖动脱水。",
        mid: "干泥总量不变，湿泥体积随含水率下降急剧收缩。",
        low: "体积缩小 20 倍！含水率 99%→80% 将 20 辆槽车压成 1 车。",
        cta: "打开污泥脱水实验室 →",
        waterLbl: "水分",
        solidsLbl: "干固（恒定）",
        trucksUnit: "车"
      },
      cl2: {
        label: "加氯量（含 2 mg/L 氨氮）",
        unit: "mg/L Cl₂",
        m1: "余氯",
        m2: "区间",
        z1: "第 1–2 区：生成氯胺，余氯上升。继续拖动超过 10 mg/L。",
        z3: "7.6:1 折点低谷！越加氯反而分解氯胺，余氯掉向零！",
        z4: "跨过 7.6:1 后，高效游离余氯（HOCl）呈线性上升。",
        cta: "打开折点加氯实验室 →",
        z1Short: "化合氯",
        z3Short: "余氯骤降！",
        z4Short: "游离 HOCl",
        axisX: "加氯量 (mg/L)",
        axisY: "余氯"
      }
    },
    ar: {
      tabs: ["الترويب PAC", "الحمأة 20×", "نقطة الكسر"],
      pac: {
        label: "جرعة المروّب PAC",
        unit: "mg/L",
        m1: "جهد زيتا",
        m2: "العكارة",
        low: "اسحب جرعة PAC نحو 85 mg/L لتصفية المياه، ثم ادفعها فوق 140 mg/L لترى الفخ.",
        opt: "النقطة الذهبية (Zeta ≈ 0 mV): تتجمع الندف وتترسب بصفاء عالٍ.",
        over: "انقلاب الشحنة! الجرعة الزائدة تدفع زيتا إلى +20 mV فتعود العكارة!",
        cta: "افتح مختبر Jar Test ←",
        tankLow: "تنافر الجسيمات (−mV)",
        tankOpt: "تجمع وترسيب صافٍ",
        tankOver: "انقلاب الشحنة (+mV)!"
      },
      sludge: {
        label: "رطوبة الحمأة",
        unit: "% ماء",
        m1: "صلبة",
        m2: "الشاحنات",
        high: "عند 99% ماء (1% صلبة) تنقل 20 صهريجاً معظمها ماء. اسحب للتجفيف.",
        mid: "تبقى الكتلة الصلبة ثابتة بينما يتقلص الحجم الرطب بشدة.",
        low: "انخفاض 20 ضعفاً! من 99% إلى 80% يضغط 20 شاحنة في شاحنة واحدة.",
        cta: "افتح مختبر تجفيف الحمأة ←",
        waterLbl: "الماء",
        solidsLbl: "صلبة (ثابتة)",
        trucksUnit: "شاحنة"
      },
      cl2: {
        label: "جرعة الكلور (2 mg/L NH₃-N)",
        unit: "mg/L Cl₂",
        m1: "المتبقي",
        m2: "المنطقة",
        z1: "المنطقة 1–2: تتكون الكلورامينات. واصل السحب فوق 10 mg/L.",
        z3: "وادي 7.6:1! إضافة المزيد من الكلور تُسقط المتبقي نحو الصفر!",
        z4: "بعد 7.6:1 يرتفع الكلور الحر (HOCl) بشكل خطي.",
        cta: "افتح مختبر نقطة الكسر ←",
        z1Short: "كلور متحد",
        z3Short: "هبوط المتبقي!",
        z4Short: "كلور حر",
        axisX: "جرعة الكلور (mg/L)",
        axisY: "المتبقي"
      }
    }
  };

  const LAB_HREFS = [
    "simulations/coagulation_lamella_lab.html",
    "simulations/sludge_dewatering_lab.html",
    "simulations/breakpoint_chlorine_ph_lab.html"
  ];

  let activeExp = 0;
  let pacDose = 35;
  let sludgeMoist = 99;
  let cl2Dose = 9.5;
  let rafId = null;
  let canvasEl = null;
  let ctx = null;
  let particles = [];
  let tSec = 0;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (let i = 0; i < 92; i++) {
    particles.push({
      x: Math.random(),
      y: 0.14 + Math.random() * 0.72,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.10,
      r: 2.2 + Math.random() * 2.3,
      phase: Math.random() * Math.PI * 2,
      cluster: i % 16
    });
  }

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      const l = window.WaterTechI18n.getLang();
      if (I18N[l]) return l;
    }
    const u = new URLSearchParams(location.search).get("lang");
    if (u && I18N[u]) return u;
    const s = localStorage.getItem("wt_lang") || "en";
    return I18N[s] ? s : "en";
  }

  function isLightMode() {
    return document.documentElement.getAttribute("data-wt-mode") !== "dark";
  }

  function calcPac(dose) {
    const zeta = dose <= 85 ? -28 + (dose / 85) * 28 : ((dose - 85) / 115) * 25;
    const clarity = Math.exp(-Math.pow((dose - 85) / 34, 2));
    const ntu = 1.3 + (1 - clarity) * 41.5;
    const state = dose < 58 ? "low" : (dose <= 118 ? "opt" : "over");
    return { zeta, clarity, ntu, state };
  }

  function calcSludge(moist) {
    const solids = Math.max(1, 100 - moist);
    const ratio = 1 / solids;
    const trucks = Math.max(0.8, 20 * ratio);
    const state = moist >= 96 ? "high" : (moist > 83 ? "mid" : "low");
    return { solids, ratio, trucks, state };
  }

  function calcCl2(dose) {
    let res = 0, zone = "z1";
    if (dose <= 2.0) { res = dose * 0.15; }
    else if (dose <= 10.0) { res = 0.3 + ((dose - 2.0) / 8.0) * 6.9; }
    else if (dose <= 15.2) {
      const f = (dose - 10.0) / 5.2;
      res = 7.2 * (1 - Math.pow(f, 0.92)) + 0.55 * f;
      zone = "z3";
    } else {
      res = 0.55 + (dose - 15.2) * 0.96;
      zone = "z4";
    }
    return { res, zone };
  }

  function syncSliderCSS(slider) {
    if (!slider) return;
    slider.style.setProperty("--attr-min", slider.min || "0");
    slider.style.setProperty("--attr-max", slider.max || "100");
    slider.style.setProperty("--control-value", slider.value);
  }

  function updateReadoutDOM() {
    const host = document.getElementById("wt-guided-stage");
    if (!host) return;
    const L = I18N[getLang()] || I18N.en;
    const slider = host.querySelector("#hs-slider");
    const valEl = host.querySelector("#hs-val");
    const m1El = host.querySelector("#hs-m1-v");
    const m2El = host.querySelector("#hs-m2-v");
    const noteEl = host.querySelector("#hs-note");

    if (activeExp === 0) {
      const p = calcPac(pacDose);
      if (valEl) valEl.textContent = `${Math.round(pacDose)} ${L.pac.unit}`;
      if (slider) slider.setAttribute("aria-valuetext", `${Math.round(pacDose)} ${L.pac.unit}`);
      if (m1El) { m1El.textContent = `${p.zeta >= 0 ? "+" : ""}${p.zeta.toFixed(1)} mV`; m1El.dataset.tone = p.state === "opt" ? "ok" : (p.state === "over" ? "warn" : "muted"); }
      if (m2El) { m2El.textContent = `${p.ntu.toFixed(1)} NTU`; m2El.dataset.tone = p.state === "opt" ? "ok" : (p.state === "over" ? "warn" : "muted"); }
      if (noteEl) { noteEl.textContent = L.pac[p.state]; noteEl.dataset.tone = p.state === "opt" ? "ok" : (p.state === "over" ? "warn" : "neutral"); }
    } else if (activeExp === 1) {
      const s = calcSludge(sludgeMoist);
      if (valEl) valEl.textContent = `${Math.round(sludgeMoist)}%`;
      if (slider) slider.setAttribute("aria-valuetext", `${Math.round(sludgeMoist)} ${L.sludge.unit}`);
      if (m1El) { m1El.textContent = `${s.solids.toFixed(0)}% DS`; m1El.dataset.tone = s.state === "low" ? "ok" : "muted"; }
      if (m2El) { const tr = s.trucks < 1.5 ? s.trucks.toFixed(1) : Math.round(s.trucks).toString(); m2El.textContent = `${tr} ${L.sludge.trucksUnit}`; m2El.dataset.tone = s.state === "low" ? "ok" : (s.state === "high" ? "warn" : "muted"); }
      if (noteEl) { noteEl.textContent = L.sludge[s.state]; noteEl.dataset.tone = s.state === "low" ? "ok" : "neutral"; }
    } else {
      const c = calcCl2(cl2Dose);
      if (valEl) valEl.textContent = `${cl2Dose.toFixed(1)} ${L.cl2.unit}`;
      if (slider) slider.setAttribute("aria-valuetext", `${cl2Dose.toFixed(1)} ${L.cl2.unit}`);
      if (m1El) { m1El.textContent = `${c.res.toFixed(2)} mg/L`; m1El.dataset.tone = c.zone === "z3" ? "warn" : (c.zone === "z4" ? "ok" : "muted"); }
      if (m2El) { m2El.textContent = L.cl2[c.zone + "Short"]; m2El.dataset.tone = c.zone === "z3" ? "warn" : (c.zone === "z4" ? "ok" : "muted"); }
      if (noteEl) { noteEl.textContent = L.cl2[c.zone]; noteEl.dataset.tone = c.zone === "z3" ? "warn" : (c.zone === "z4" ? "ok" : "neutral"); }
    }
    syncSliderCSS(slider);
  }

  function resizeCanvas() {
    if (!canvasEl) return;
    const rect = canvasEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nw = Math.max(300, Math.round(rect.width * dpr));
    const nh = Math.max(165, Math.round(rect.height * dpr));
    if (canvasEl.width !== nw || canvasEl.height !== nh) {
      canvasEl.width = nw;
      canvasEl.height = nh;
    }
  }

  function drawPacScene(w, h, light, L) {
    const p = calcPac(pacDose);
    const narrow = w < 620;
    const padX = w * (narrow ? 0.045 : 0.055);
    const padY = h * 0.08;
    const tankW = w * (narrow ? 0.49 : 0.59);
    const tankH = h - padY * 2;
    const tankX = padX, tankY = padY;

    ctx.fillStyle = light ? "#eef4fa" : "#0b1626";
    ctx.fillRect(0, 0, w, h);

    const clearAmt = p.clarity;
    const rTop = Math.round(light ? (212 * (1 - clearAmt) + 184 * clearAmt) : (74 * (1 - clearAmt) + 14 * clearAmt));
    const gTop = Math.round(light ? (184 * (1 - clearAmt) + 234 * clearAmt) : (56 * (1 - clearAmt) + 84 * clearAmt));
    const bTop = Math.round(light ? (134 * (1 - clearAmt) + 252 * clearAmt) : (32 * (1 - clearAmt) + 130 * clearAmt));
    const rBot = Math.round(light ? (178 * (1 - clearAmt) + 122 * clearAmt) : (48 * (1 - clearAmt) + 9 * clearAmt));
    const gBot = Math.round(light ? (145 * (1 - clearAmt) + 210 * clearAmt) : (36 * (1 - clearAmt) + 52 * clearAmt));
    const bBot = Math.round(light ? (94 * (1 - clearAmt) + 244 * clearAmt) : (20 * (1 - clearAmt) + 92 * clearAmt));

    const waterTop = tankY + tankH * 0.10;
    const waterH = tankH * 0.90;
    const wg = ctx.createLinearGradient(0, waterTop, 0, tankY + tankH);
    wg.addColorStop(0, `rgb(${rTop},${gTop},${bTop})`);
    wg.addColorStop(1, `rgb(${rBot},${gBot},${bBot})`);
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.roundRect(tankX, waterTop, tankW, waterH, [0, 0, 12, 12]);
    ctx.fill();

    ctx.strokeStyle = light ? "rgba(2,132,199,0.6)" : "rgba(125,211,252,0.65)";
    ctx.lineWidth = Math.max(1.8, w * 0.0022);
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const fx = i / 40;
      const wx = tankX + fx * tankW;
      const wy = waterTop + Math.sin(fx * 10 + tSec * 2.4) * (h * 0.009);
      if (i === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
    }
    ctx.stroke();

    const blanketH = waterH * (0.04 + 0.19 * clearAmt);
    const bg = ctx.createLinearGradient(0, tankY + tankH - blanketH, 0, tankY + tankH);
    bg.addColorStop(0, light ? "rgba(120,76,26,0.45)" : "rgba(146,96,38,0.62)");
    bg.addColorStop(1, light ? "rgba(82,48,14,0.82)" : "rgba(74,44,14,0.92)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(tankX + 2, tankY + tankH - blanketH, tankW - 4, blanketH - 2, [8, 8, 10, 10]);
    ctx.fill();

    const dt = reducedMotion ? 0 : 0.016;
    particles.forEach((pt, idx) => {
      if (!reducedMotion) {
        if (clearAmt > 0.55) {
          const cx = (pt.cluster + 0.5) / 16;
          pt.x += (cx - pt.x) * 0.018 + Math.sin(tSec * 1.2 + pt.phase) * 0.0008;
          pt.y += (0.88 - pt.y) * (0.012 + clearAmt * 0.025);
          if (pt.y > 0.87 && idx % 5 === 0) pt.y = 0.14 + Math.random() * 0.15;
        } else {
          const speed = p.state === "over" ? 0.24 : 0.15;
          pt.x += pt.vx * dt * speed * 1.4;
          pt.y += pt.vy * dt * speed * 1.4;
          if (pt.y > 0.82) pt.y -= 0.018;
          if (pt.x < 0.03) { pt.x = 0.03; pt.vx = Math.abs(pt.vx); }
          if (pt.x > 0.97) { pt.x = 0.97; pt.vx = -Math.abs(pt.vx); }
          if (pt.y < 0.12) { pt.y = 0.12; pt.vy = Math.abs(pt.vy); }
          if (pt.y > 0.86) { pt.y = 0.86; pt.vy = -Math.abs(pt.vy); }
        }
      }
      const px = tankX + 10 + pt.x * (tankW - 20);
      const py = waterTop + 8 + pt.y * (waterH - 16);
      const rad = Math.max(2, (pt.r * (0.85 + clearAmt * 1.15)) * (w / 920));
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fillStyle = clearAmt > 0.55
        ? (light ? "rgba(124,74,20,0.85)" : "rgba(251,191,36,0.88)")
        : (p.state === "over" ? (light ? "rgba(180,83,9,0.75)" : "rgba(251,146,60,0.78)") : (light ? "rgba(133,77,14,0.72)" : "rgba(217,170,104,0.72)"));
      ctx.fill();
    });

    ctx.strokeStyle = light ? "#94a3b8" : "rgba(148,163,184,0.5)";
    ctx.lineWidth = Math.max(2, w * 0.0024);
    ctx.beginPath();
    ctx.moveTo(tankX, tankY);
    ctx.lineTo(tankX, tankY + tankH - 12);
    ctx.quadraticCurveTo(tankX, tankY + tankH, tankX + 12, tankY + tankH);
    ctx.lineTo(tankX + tankW - 12, tankY + tankH);
    ctx.quadraticCurveTo(tankX + tankW, tankY + tankH, tankX + tankW, tankY + tankH - 12);
    ctx.lineTo(tankX + tankW, tankY);
    ctx.stroke();

    const gx = tankX + tankW + w * (narrow ? 0.045 : 0.055);
    const gw = w - gx - padX;
    const midY = h * 0.50;
    const fsBig = Math.round(Math.max(17, Math.min(34, gw * 0.165)));
    const fsSm = Math.round(Math.max(11, Math.min(14, gw * 0.072)));

    ctx.textAlign = "left";
    ctx.font = `700 ${fsSm}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = p.state === "opt" ? (light ? "#047857" : "#34d399") : (p.state === "over" ? (light ? "#b45309" : "#fbbf24") : (light ? "#475569" : "#94a3b8"));
    ctx.fillText(p.state === "opt" ? L.pac.tankOpt : (p.state === "over" ? L.pac.tankOver : L.pac.tankLow), gx, padY + fsSm + 4, gw);

    ctx.font = `800 ${fsBig}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = light ? "#0f172a" : "#f8fafc";
    ctx.fillText(`${p.ntu.toFixed(1)} NTU`, gx, padY + fsSm + fsBig + 16, gw);

    const barY = midY + h * 0.08;
    const barH = Math.max(9, h * 0.044);
    const barGrad = ctx.createLinearGradient(gx, 0, gx + gw, 0);
    barGrad.addColorStop(0, "#d97706");
    barGrad.addColorStop(0.52, "#10b981");
    barGrad.addColorStop(1, "#ef4444");
    ctx.fillStyle = barGrad;
    ctx.beginPath();
    ctx.roundRect(gx, barY, gw, barH, 999);
    ctx.fill();

    const zeroX = gx + gw * (28 / 53);
    ctx.strokeStyle = light ? "#0f172a" : "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(zeroX, barY - 6);
    ctx.lineTo(zeroX, barY + barH + 6);
    ctx.stroke();

    const zNorm = Math.max(0, Math.min(1, (p.zeta + 28) / 53));
    const dotX = gx + zNorm * gw;
    ctx.beginPath();
    ctx.arc(dotX, barY + barH / 2, barH * 0.74, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = `600 ${fsSm}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = light ? "#475569" : "#94a3b8";
    ctx.fillText(narrow ? "−28" : "−28 mV", gx, barY + barH + fsSm + 10);
    ctx.textAlign = "center";
    ctx.fillStyle = light ? "#047857" : "#34d399";
    ctx.fillText("0 mV", zeroX, barY - 9);
    ctx.textAlign = "right";
    ctx.fillStyle = light ? "#b91c1c" : "#f87171";
    ctx.fillText(narrow ? "+25" : "+25 mV", gx + gw, barY + barH + fsSm + 10);
    ctx.textAlign = "left";
  }

  function drawSludgeScene(w, h, light, L) {
    const s = calcSludge(sludgeMoist);
    ctx.fillStyle = light ? "#eef4fa" : "#0b1626";
    ctx.fillRect(0, 0, w, h);

    const padX = w * 0.06, padY = h * 0.10, cylW = w * 0.24, cylH = h - padY * 2;
    ctx.fillStyle = light ? "#e2e8f0" : "#112238";
    ctx.beginPath(); ctx.roundRect(padX, padY, cylW, cylH, 12); ctx.fill();

    const volH = Math.max(cylH * 0.09, cylH * s.ratio);
    const solidsH = Math.max(8, cylH * 0.048);
    const waterH = Math.max(0, volH - solidsH);

    if (waterH > 1) {
      const wg = ctx.createLinearGradient(0, padY + cylH - volH, 0, padY + cylH - solidsH);
      wg.addColorStop(0, "#38bdf8"); wg.addColorStop(1, "#0284c7");
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.roundRect(padX + 3, padY + cylH - volH, cylW - 6, waterH, [8, 8, 0, 0]); ctx.fill();
    }
    ctx.fillStyle = light ? "#b45309" : "#f59e0b";
    ctx.beginPath(); ctx.roundRect(padX + 3, padY + cylH - solidsH - 2, cylW - 6, solidsH, [4, 4, 9, 9]); ctx.fill();

    ctx.strokeStyle = light ? "#94a3b8" : "rgba(148,163,184,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(padX, padY, cylW, cylH, 12); ctx.stroke();

    const gx = padX + cylW + w * 0.07, gw = w - gx - padX;
    const cols = 5, rows = 4, cellW = gw / cols, cellH = (cylH * 0.72) / rows, topY = padY + cylH * 0.24;
    const activeCount = Math.max(1, Math.round(s.trucks));
    const fsBig = Math.round(Math.max(18, Math.min(32, w * 0.034)));
    const fsSm = Math.round(Math.max(11, Math.min(14, w * 0.015)));

    ctx.textAlign = "left";
    ctx.font = `800 ${fsBig}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = s.state === "low" ? (light ? "#047857" : "#34d399") : (light ? "#0f172a" : "#f8fafc");
    ctx.fillText(`${s.trucks < 1.5 ? s.trucks.toFixed(1) : Math.round(s.trucks)} ${L.sludge.trucksUnit}`, gx, padY + fsBig, gw);
    ctx.font = `600 ${fsSm}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = light ? "#475569" : "#94a3b8";
    ctx.fillText(`${Math.round(sludgeMoist)}% ${L.sludge.waterLbl} · ${s.solids.toFixed(0)}% ${L.sludge.solidsLbl}`, gx, padY + fsBig + fsSm + 8, gw);

    for (let i = 0; i < 20; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const tx = gx + c * cellW + 4, ty = topY + r * cellH + 4, tw = cellW - 12, th = cellH - 12;
      const on = i < activeCount;
      ctx.globalAlpha = on ? 1 : (light ? 0.16 : 0.12);
      ctx.fillStyle = on ? (s.state === "low" ? "#059669" : "#0284c7") : "#94a3b8";
      ctx.beginPath(); ctx.roundRect(tx, ty + th * 0.16, tw * 0.72, th * 0.56, 6); ctx.fill();
      ctx.beginPath(); ctx.roundRect(tx + tw * 0.74, ty + th * 0.28, tw * 0.24, th * 0.44, 4); ctx.fill();
      ctx.fillStyle = light ? "#1e293b" : "#e2e8f0";
      ctx.beginPath();
      ctx.arc(tx + tw * 0.22, ty + th * 0.78, Math.max(2.5, th * 0.12), 0, Math.PI * 2);
      ctx.arc(tx + tw * 0.80, ty + th * 0.78, Math.max(2.5, th * 0.12), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawCl2Scene(w, h, light, L) {
    const c = calcCl2(cl2Dose);
    ctx.fillStyle = light ? "#eef4fa" : "#0b1626";
    ctx.fillRect(0, 0, w, h);

    const padL = w * 0.09, padR = w * 0.06, padT = h * 0.15, padB = h * 0.18;
    const pw = w - padL - padR, ph = h - padT - padB;
    const mapX = (x) => padL + (x / 20) * pw;
    const mapY = (y) => padT + ph - (y / 9) * ph;

    ctx.fillStyle = "rgba(245,158,11,0.14)";
    ctx.fillRect(mapX(10), padT, mapX(15.2) - mapX(10), ph);

    ctx.strokeStyle = light ? "rgba(15,23,42,0.08)" : "rgba(148,163,184,0.12)";
    ctx.lineWidth = 1;
    for (let y = 0; y <= 8; y += 2) {
      ctx.beginPath(); ctx.moveTo(padL, mapY(y)); ctx.lineTo(padL + pw, mapY(y)); ctx.stroke();
    }
    ctx.strokeStyle = light ? "#64748b" : "#475569";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.lineTo(padL + pw, padT + ph); ctx.stroke();

    ctx.strokeStyle = light ? "#0284c7" : "#38bdf8";
    ctx.lineWidth = Math.max(2.6, w * 0.0034);
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const dx = (i / 100) * 20;
      const dy = calcCl2(dx).res;
      if (i === 0) ctx.moveTo(mapX(dx), mapY(dy)); else ctx.lineTo(mapX(dx), mapY(dy));
    }
    ctx.stroke();

    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = light ? "#d97706" : "#fbbf24";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(mapX(15.2), padT); ctx.lineTo(mapX(15.2), padT + ph); ctx.stroke();
    ctx.setLineDash([]);

    const cx = mapX(cl2Dose), cy = mapY(c.res);
    const dotCol = c.zone === "z3" ? "#d97706" : (c.zone === "z4" ? "#059669" : "#0284c7");
    const pulse = reducedMotion ? 1 : (1 + 0.15 * Math.sin(tSec * 5));
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(10, w * 0.015) * pulse, 0, Math.PI * 2);
    ctx.fillStyle = c.zone === "z3" ? "rgba(245,158,11,0.28)" : (c.zone === "z4" ? "rgba(16,185,129,0.28)" : "rgba(2,132,199,0.26)");
    ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(5.5, w * 0.008), 0, Math.PI * 2);
    ctx.fillStyle = dotCol; ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();

    const fsSm = Math.round(Math.max(11, Math.min(14, w * 0.015)));
    ctx.font = `700 ${fsSm}px Inter, system-ui, sans-serif`;
    ctx.fillStyle = light ? "#b45309" : "#fbbf24";
    ctx.textAlign = "center";
    ctx.fillText("7.6:1", mapX(15.2), padT - 6);
    ctx.fillStyle = light ? "#475569" : "#94a3b8";
    ctx.fillText(L.cl2.axisX, padL + pw * 0.5, h - 8);
    ctx.textAlign = "left";
    ctx.fillText(L.cl2.axisY, padL + 6, padT + fsSm);
  }

  function frame() {
    if (!canvasEl || !ctx) return;
    resizeCanvas();
    const w = canvasEl.width, h = canvasEl.height;
    const light = isLightMode();
    const L = I18N[getLang()] || I18N.en;
    if (!reducedMotion) tSec += 0.016;
    if (activeExp === 0) drawPacScene(w, h, light, L);
    else if (activeExp === 1) drawSludgeScene(w, h, light, L);
    else drawCl2Scene(w, h, light, L);
    if (!reducedMotion) rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    frame();
  }

  function render() {
    const host = document.getElementById("wt-guided-stage");
    if (!host) return;
    const lang = getLang();
    const L = I18N[lang] || I18N.en;
    host.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    const cur = activeExp === 0 ? L.pac : (activeExp === 1 ? L.sludge : L.cl2);
    const max = activeExp === 0 ? 200 : (activeExp === 1 ? 24 : 20);
    const step = activeExp === 0 ? 1 : (activeExp === 1 ? 1 : 0.2);
    const val = activeExp === 0 ? pacDose : (activeExp === 1 ? (99 - sludgeMoist) : cl2Dose);

    host.innerHTML = `
      <div class="hs-stage">
        <div class="hs-seg" role="tablist" aria-label="Interactive experiments">
          ${L.tabs.map((lbl, idx) => `<button type="button" role="tab" aria-selected="${idx === activeExp ? "true" : "false"}" class="hs-tab${idx === activeExp ? " active" : ""}" data-exp="${idx}">${lbl}</button>`).join("")}
        </div>
        <div class="hs-canvas-wrap">
          <canvas id="hs-canvas" class="hs-canvas" aria-label="${cur.label}"></canvas>
        </div>
        <div class="hs-controls">
          <div class="hs-slider-col">
            <div class="hs-slider-head">
              <label for="hs-slider" class="hs-label">${cur.label}</label>
              <output id="hs-val" for="hs-slider" class="hs-val"></output>
            </div>
            <input type="range" id="hs-slider" class="hs-range" min="0" max="${max}" step="${step}" value="${val}" />
          </div>
          <div class="hs-metrics">
            <div class="hs-metric"><span class="hs-m-lbl">${cur.m1}</span><strong class="hs-m-val" id="hs-m1-v"></strong></div>
            <div class="hs-metric"><span class="hs-m-lbl">${cur.m2}</span><strong class="hs-m-val" id="hs-m2-v"></strong></div>
          </div>
        </div>
        <div class="hs-footer">
          <p class="hs-note" id="hs-note"></p>
          <button type="button" class="hs-cta" id="gt-open-sim" data-lab="${LAB_HREFS[activeExp]}">${cur.cta}</button>
        </div>
      </div>
    `;

    canvasEl = host.querySelector("#hs-canvas");
    ctx = canvasEl ? canvasEl.getContext("2d") : null;

    host.querySelectorAll("[data-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExp = Number(btn.getAttribute("data-exp")) || 0;
        render();
      });
    });

    const slider = host.querySelector("#hs-slider");
    if (slider) {
      slider.addEventListener("input", () => {
        const v = Number(slider.value);
        if (activeExp === 0) pacDose = v;
        else if (activeExp === 1) sludgeMoist = 99 - v;
        else cl2Dose = v;
        updateReadoutDOM();
        if (reducedMotion) frame();
      });
    }

    const simBtn = host.querySelector("#gt-open-sim");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        const href = simBtn.getAttribute("data-lab");
        if (window.WaterTechOpenLab) window.WaterTechOpenLab(href);
        else location.href = href;
      });
    }

    updateReadoutDOM();
    startLoop();
  }

  window.addEventListener("watertech:langchange", render);
  new MutationObserver(() => { if (reducedMotion) frame(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-wt-mode"] });
  window.addEventListener("resize", () => { if (reducedMotion) frame(); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
