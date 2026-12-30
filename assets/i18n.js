/**
 * WaterTech Explained — Shared 5-Language i18n Engine (EN · VI · ES · JA · ZH)
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Provides a 1-click EN ⇄ VI sliding switch + quick selector for ES / JA / ZH.
 * - Translates index.html (full Hub + 19 cards), watertech_chat.js UI, and all 19 simulations/*.html DOM chrome.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") {
    return;
  }

  const SUPPORTED = ["en", "vi", "es", "ja", "zh", "ar"];
  const LANG_META = {
    en: { code: "EN", name: "English", flag: "🇺🇸" },
    vi: { code: "VI", name: "Tiếng Việt", flag: "🇻🇳" },
    es: { code: "ES", name: "Español", flag: "🇪🇸" },
    ja: { code: "JA", name: "日本語", flag: "🇯🇵" },
    zh: { code: "ZH", name: "中文", flag: "🇨🇳" },
    ar: { code: "AR", name: "العربية", flag: "🇸🇦" },
  };

  function detectInitialLang() {
    const urlLang = new URLSearchParams(location.search).get("lang");
    if (urlLang && SUPPORTED.includes(urlLang.toLowerCase())) {
      return urlLang.toLowerCase();
    }
    const saved = localStorage.getItem("wt_lang");
    if (saved && SUPPORTED.includes(saved)) {
      return saved;
    }
    return "en";
  }

  let currentLang = detectInitialLang();

  // ── 0. Unified Global Unit System (Auto by Language: EN → US/SI, VI/ES/JA/ZH/AR → SI; User-Overridable) ──
  const UNIT_PREF_KEY = "wt_unit_pref";
  const VALID_UNIT_PREFS = ["auto", "si", "us"];

  function defaultUnitForLang(lang) {
    return (lang || currentLang) === "en" ? "us" : "si";
  }

  function getUnitPref() {
    try {
      const p = String(localStorage.getItem(UNIT_PREF_KEY) || "auto").toLowerCase();
      return VALID_UNIT_PREFS.includes(p) ? p : "auto";
    } catch (_) {
      return "auto";
    }
  }

  function getUnitSystem(overrideLang) {
    const pref = getUnitPref();
    if (pref === "si" || pref === "us") return pref;
    return defaultUnitForLang(overrideLang || currentLang);
  }

  function setUnitPref(pref, opts) {
    const clean = VALID_UNIT_PREFS.includes(String(pref || "").toLowerCase())
      ? String(pref).toLowerCase()
      : "auto";
    try { localStorage.setItem(UNIT_PREF_KEY, clean); } catch (_) {}
    const sys = clean === "auto" ? defaultUnitForLang(currentLang) : clean;
    document.documentElement.setAttribute("data-wt-units", sys);
    const detail = { pref: clean, system: sys, lang: currentLang };
    window.dispatchEvent(new CustomEvent("watertech:unitchange", { detail }));

    // Propagate parent → #lab-iframe
    if (!(opts && opts.fromParent)) {
      try {
        const ifr = document.getElementById("lab-iframe");
        if (ifr && ifr.contentWindow && ifr.contentWindow !== window) {
          if (ifr.contentWindow.WaterTechUnits && typeof ifr.contentWindow.WaterTechUnits.setPref === "function") {
            ifr.contentWindow.WaterTechUnits.setPref(clean, { fromParent: true });
          } else {
            ifr.contentWindow.dispatchEvent(new CustomEvent("watertech:unitchange", { detail }));
          }
        }
      } catch (_) {}
    }
    // Propagate iframe → parent
    if (!(opts && opts.fromParent) && !(opts && opts.fromChild)) {
      try {
        if (window.top && window.top !== window && window.top.WaterTechUnits && typeof window.top.WaterTechUnits.setPref === "function") {
          window.top.WaterTechUnits.setPref(clean, { fromChild: true });
        }
      } catch (_) {}
    }
    return sys;
  }

  document.documentElement.setAttribute("data-wt-units", getUnitSystem(currentLang));

  window.WaterTechUnits = {
    getPref: getUnitPref,
    getSystem: getUnitSystem,
    defaultForLang: defaultUnitForLang,
    setPref: setUnitPref,
    toggle: () => setUnitPref(getUnitSystem() === "si" ? "us" : "si"),
  };

  // ── 1. Homepage (index.html) UI Dictionary ──
  const UI_TEXT = {
    en: {
      labsCount: "30 Labs",
      searchPlaceholder: "Search 30 labs (SVI, 8.34, MBBR, PAC)...",
      askAiTutor: "Ask AI Tutor",
      heroTitle: "Visual engineering tools for water treatment",
      heroSub:
        "30 interactive simulations, 60-second plant audits, troubleshooting playbooks & sizing calculators.",
      startHere: "Start Here — Choose Your Track",
      pathExamTitle: "Operator & FE Exam Prep",
      pathExamCount: "6 Labs →",
      pathExamDesc: "0.785 D² & 2.31 ft/PSI, 8.34 Davidson Pie, Chlorine CT (T₁₀), 7.14 Alkalinity pH crash, SVI/F:M bulking, and Anoxic redox.",
      pathReuseTitle: "Industrial & Data Center Reuse",
      pathReuseCount: "6 Labs →",
      pathReuseDesc: "Cooling tower SiO₂ ceilings, Industrial 700→5,000 m³/d Class A (Fenton AOP), Split RO, NEWater, MBR, DAF & UASB.",
      pathDesignTitle: "Plant Design & Civil CAD",
      pathDesignCount: "9 Labs →",
      pathDesignDesc: "Water Hammer & NPSH, 500 m³/d MBBR (2D + 3D), 5,000 m³/d Peer Audit, Tank Tetris, Chlorine CT, HGL & Buoyancy.",
      tabAll: "All",
      tabHydraulics: "Headworks & Hydraulics",
      tabBiology: "Biology & Aeration",
      tabReuse: "Reuse & Membranes",
      tabPlant: "Solids, Civil & Full Plant",
      tabExam: "Exam Math",
      showingMeta: (n, total) => `Showing ${n} of ${total} interactive labs`,
      flagship: "★ Flagship",
      openLab: "Open Lab →",
      askAi: "Ask AI",
      emptyMsg: "No simulations matched your filter. Try keywords like 8.34, MBBR, SVI, SiO₂, or ask the AI Tutor on the right.",
      resetBtn: "Show All 30 Labs",
      footerCopy: "© WaterTech Explained · Open Interactive Engineering Labs",
      footerYt: "YouTube Channel",
      footerPrivacy: "Privacy",
      backWebLab: "← WEB LAB · ",
      backHome: "← All Labs",
      // Chat widget strings
      chatFab: "Ask WaterTech AI",
      chatTitle: "WaterTech AI Tutor",
      chatSub: "Engineering Knowledge Base · @WaterTechExplained",
      chatWelcome:
        "Hi! I'm the **WaterTech Engineering Tutor**. Ask me about wastewater formulas (8.34, 7.14, F/M, SVI), unit processes, or any simulation lab on this page.",
      chatPlaceholder: "Ask about SVI, 8.34, MBBR, DAF, UASB...",
      chatSend: "Ask",
      chatThinking: "Thinking...",
      chatFootOnline: "AI + RAG Online · Drag left edge to resize",
      chatStarters: [
        "Why is 8.34 used in wastewater math?",
        "Why do grit chambers spin at 0.3 m/s?",
        "Anoxic vs. Anaerobic — what is the difference?",
      ],
    },
    vi: {
      labsCount: "30 bài lab",
      searchPlaceholder: "Tìm 30 mô phỏng (SVI, 7,14, MBBR, PAC)...",
      askAiTutor: "Hỏi trợ lý AI",
      heroTitle: "Công cụ trực quan cho kỹ sư xử lý nước",
      heroSub:
        "30 mô phỏng 60fps, kiểm toán trạm 60 giây, 30 cẩm nang sự cố và 31 công cụ tính QCVN 2025.",
      startHere: "Chọn nhanh theo mục tiêu học tập",
      pathExamTitle: "Ôn thi vận hành & công thức cốt lõi",
      pathExamCount: "6 bài lab →",
      pathExamDesc: "Hình học 0,785 D² & 2,31 ft/PSI, bản chất 8,34, bẫy châm Clo CT, tụt pH thiếu kiềm 7,14, trương nở bùn SVI và Thiếu khí – Kỵ khí.",
      pathReuseTitle: "Tái sử dụng nước & công nghệ màng",
      pathReuseCount: "6 bài lab →",
      pathReuseDesc: "Xử lý nước cấp tháp giải nhiệt Data Center (SiO₂ 150 mg/L), nâng cấp KCN 700→5.000 m³/ngày QCVN 40 (Fenton), RO, NEWater, MBR, DAF & UASB.",
      pathDesignTitle: "Thiết kế trạm & bản vẽ CAD / thủy lực",
      pathDesignCount: "9 bài lab →",
      pathDesignDesc: "Thủy kích & Xâm thực bơm NPSH, Trạm MBBR 500 m³/ngày, Thẩm tra KCN 5.000 m³/ngày, Tank Tetris, trắc dọc HGL & chống đẩy nổi.",
      tabAll: "Tất cả",
      tabHydraulics: "Tiền xử lý & Thủy lực",
      tabBiology: "Sinh học & Sục khí",
      tabReuse: "Tái sử dụng & Màng",
      tabPlant: "Bùn, Kết cấu & Toàn trạm",
      tabExam: "Toán & Công thức",
      showingMeta: (n, total) => `Đang hiển thị ${n} / ${total} mô phỏng tương tác`,
      flagship: "★ Tiêu biểu",
      openLab: "Mở mô phỏng →",
      askAi: "Hỏi AI",
      emptyMsg: "Không tìm thấy bài mô phỏng phù hợp. Hãy thử từ khóa 8.34, MBBR, SVI, SiO₂ hoặc hỏi trực tiếp Trợ lý AI bên phải.",
      resetBtn: "Xem đủ 30 bài mô phỏng",
      footerCopy: "© WaterTech Explained · Thư viện mô phỏng kỹ thuật xử lý nước",
      footerYt: "Kênh YouTube",
      footerPrivacy: "Chính sách bảo mật",
      backWebLab: "← Trang chủ · ",
      backHome: "← Trang chủ",
      chatFab: "Hỏi trợ lý AI",
      chatTitle: "Trợ lý kỹ thuật WaterTech",
      chatSub: "Tra cứu công thức & quy chuẩn · @WaterTechExplained",
      chatWelcome:
        "Chào bạn! Tôi là **Trợ lý kỹ thuật WaterTech**. Bạn có thể hỏi về công thức tính toán (7,14, SVI, F/M, 8,34), thiết kế công trình XLNT hoặc bất kỳ mô phỏng nào trên trang (đối chiếu QCVN/TCVN và tiêu chuẩn quốc tế).",
      chatPlaceholder: "Hỏi về SVI, độ kiềm 7,14, MBBR, DAF, UASB, TCVN...",
      chatSend: "Gửi",
      chatThinking: "Đang tra cứu...",
      chatFootOnline: "AI + RAG sẵn sàng · Kéo mép trái để đổi độ rộng",
      chatStarters: [
        "Vì sao bể lắng cát thổi khí duy trì vận tốc dòng xoắn 0,3 m/s?",
        "Tại sao nitrat hóa tiêu thụ 7,14 mg CaCO3 lại làm tụt pH?",
        "Phân biệt chế độ Thiếu khí (Anoxic) và Kỵ khí (Anaerobic)?",
      ],
    },
    es: {
      labsCount: "30 labs",
      searchPlaceholder: "Buscar 30 labs (SVI, 7.14, MBBR, PAC)...",
      askAiTutor: "Tutor IA",
      heroTitle: "Herramientas visuales de ingeniería del agua",
      heroSub:
        "30 simulaciones interactivas, auditoría PTAR en 60s, guías de campo y 30 calculadoras.",
      startHere: "Elige tu ruta de aprendizaje",
      pathExamTitle: "Examen de operador y fórmulas clave",
      pathExamCount: "6 labs →",
      pathExamDesc: "Geometría 0.785 D² y 2.31 ft/PSI, regla 8.34, desinfección CT (T₁₀), pH 7.14, esponjamiento SVI/F:M y zonas anóxica/anaerobia.",
      pathReuseTitle: "Reúso industrial y tecnología de membranas",
      pathReuseCount: "6 labs →",
      pathReuseDesc: "Torres (SiO₂ 150 mg/L), PTAR industrial 700→5,000 m³/d Clase A (Fenton AOP), RO dividida, NEWater, MBR, DAF y UASB.",
      pathDesignTitle: "Diseño de plantas y CAD hidráulico",
      pathDesignCount: "9 labs →",
      pathDesignDesc: "Golpe de ariete y NPSH, Planta MBBR 500 m³/d, Auditoría 5,000 m³/d, Tank Tetris, perfil HGL y antiflotación.",
      tabAll: "Todos",
      tabHydraulics: "Pretratamiento e hidráulica",
      tabBiology: "Biología y aireación",
      tabReuse: "Reúso y membranas",
      tabPlant: "Lodos, civil y planta",
      tabExam: "Cálculos de examen",
      showingMeta: (n, total) => `Mostrando ${n} de ${total} simulaciones interactivas`,
      flagship: "★ Destacado",
      openLab: "Abrir simulación →",
      askAi: "Preguntar IA",
      emptyMsg: "No hay simulaciones que coincidan. Prueba con 7.14, MBBR, SVI o pregunta al Tutor IA.",
      resetBtn: "Ver las 30 simulaciones",
      footerCopy: "© WaterTech Explained · Simuladores interactivos de ingeniería del agua",
      footerYt: "Canal de YouTube",
      footerPrivacy: "Privacidad",
      backWebLab: "← Inicio · ",
      backHome: "← Inicio",
      chatFab: "Preguntar IA",
      chatTitle: "Tutor de ingeniería WaterTech",
      chatSub: "Fórmulas y normativa técnica · @WaterTechExplained",
      chatWelcome:
        "¡Hola! Soy el **Tutor de ingeniería WaterTech**. Puedes preguntarme sobre fórmulas (8.34, 7.14, F/M, SVI), diseño de procesos unitarios o cualquier simulación de esta página.",
      chatPlaceholder: "Pregunta sobre SVI, 8.34, MBBR, DAF, UASB...",
      chatSend: "Enviar",
      chatThinking: "Consultando...",
      chatFootOnline: "IA + RAG activo · Arrastra el borde izquierdo",
      chatStarters: [
        "¿Por qué se usa 8.34 en cálculos de carga másica?",
        "¿Por qué los desarenadores aireados operan a 0.30 m/s?",
        "Diferencia entre zona anóxica y anaerobia",
      ],
    },
    ja: {
      labsCount: "30 ラボ",
      searchPlaceholder: "30ラボを検索 (SVI, 7.14, MBBR, PAC)...",
      askAiTutor: "AIチューター",
      heroTitle: "水処理エンジニアのための視覚的ワークベンチ",
      heroSub:
        "30種の60fpsシミュレーション、60秒診断、現場対策ガイド、30種の設計計算ツール。",
      startHere: "目的に合わせてコースを選択",
      pathExamTitle: "運転管理・基本計算マスター",
      pathExamCount: "6 ラボ →",
      pathExamDesc: "0.785 D²管体積と2.31揚程、8.34負荷公式、塩素CT値(T₁₀)、硝化アルカリ度7.14、SVI、無酸素と嫌気を学習。",
      pathReuseTitle: "産業用水再生・膜処理プロセス",
      pathReuseCount: "6 ラボ →",
      pathReuseDesc: "冷却塔SiO₂上限、工業団地700→5,000 m³/日 A基準改修 (Fenton AOP)、分割RO、NEWater、MBR、DAF・UASB。",
      pathDesignTitle: "処理場設計・土木CAD・水理",
      pathDesignCount: "9 ラボ →",
      pathDesignDesc: "水撃作用・NPSHキャビテーション、500 m³/日 MBBR、5,000 m³/日 図面照査7大罠、タンクトリクス、HGL、浮力対策。",
      tabAll: "すべて",
      tabHydraulics: "前処理・水理",
      tabBiology: "生物処理・曝気",
      tabReuse: "水再生・膜処理",
      tabPlant: "汚泥・土木・全体",
      tabExam: "設計・試験計算",
      showingMeta: (n, total) => `${total}件中 ${n}件のシミュレーションを表示中`,
      flagship: "★ 注目",
      openLab: "シミュレーションを開く →",
      askAi: "AIに質問",
      emptyMsg: "該当するラボが見つかりません。7.14・MBBR・SVIで検索するか、右側のAIに質問してください。",
      resetBtn: "全30ラボを表示",
      footerCopy: "© WaterTech Explained · 水処理エンジニアリング・シミュレーター",
      footerYt: "YouTubeチャンネル",
      footerPrivacy: "プライバシー",
      backWebLab: "← ラボ一覧 · ",
      backHome: "← ラボ一覧",
      chatFab: "AIに質問",
      chatTitle: "WaterTech AI チューター",
      chatSub: "水処理設計式・技術基準ベース",
      chatWelcome:
        "こんにちは！**WaterTech AI チューター**です。排水処理の計算式（8.34・7.14・F/M・SVI）や単位操作、ページ上の各シミュレーションについてお気軽にご質問ください。",
      chatPlaceholder: "SVI, 7.14, MBBR, DAF, UASB について質問...",
      chatSend: "送信",
      chatThinking: "回答を作成中...",
      chatFootOnline: "AI + RAG オンライン · 左端ドラッグで幅調整",
      chatStarters: [
        "曝気沈砂池の旋回流速を0.30 m/sに保つ理由は？",
        "硝化でアルカリ度7.14 mg CaCO3が消費されpHが低下する仕組み",
        "無酸素槽(Anoxic)と嫌気槽(Anaerobic)の違い",
      ],
    },
    zh: {
      labsCount: "30 个仿真",
      searchPlaceholder: "搜索 30 个仿真 (SVI、7.14、MBBR、PAC)...",
      askAiTutor: "AI 工程导师",
      heroTitle: "面向水处理工程师的可视化工具平台",
      heroSub:
        "30 个 60fps 交互仿真、60 秒水厂体检、排障指南与 30 款工艺计算器。",
      startHere: "按学习目标快速选择路径",
      pathExamTitle: "运行管理与核心公式",
      pathExamCount: "6 个仿真 →",
      pathExamDesc: "直观掌握 0.785 D² 与 2.31 扬程、8.34 负荷、氯消毒 CT (T₁₀)、硝化 7.14 碱度、SVI/F:M 及缺氧与厌氧边界。",
      pathReuseTitle: "工业再生水与膜分离工艺",
      pathReuseCount: "6 个仿真 →",
      pathReuseDesc: "冷却塔硅垢红线、工业园区 700→5,000 m³/d 提标一级A (芬顿AOP)、分流RO、NEWater、MBR、DAF与UASB。",
      pathDesignTitle: "水厂总图与土建水力 CAD",
      pathDesignCount: "9 个仿真 →",
      pathDesignDesc: "水锤与水泵汽蚀 NPSH、500 m³/d MBBR、5,000 m³/d 审图7陷阱、池容重组、HGL与抗浮计算。",
      tabAll: "全部",
      tabHydraulics: "预处理与水力",
      tabBiology: "生化与曝气",
      tabReuse: "再生水与膜工艺",
      tabPlant: "污泥、土建与全厂",
      tabExam: "工艺计算",
      showingMeta: (n, total) => `正在显示 ${n} / ${total} 个交互仿真`,
      flagship: "★ 精选",
      openLab: "进入仿真 →",
      askAi: "问 AI",
      emptyMsg: "未找到匹配的仿真实验。请尝试搜索 8.34、MBBR、SVI、SiO₂，或直接向右侧 AI 提问。",
      resetBtn: "显示全部 30 个仿真",
      footerCopy: "© WaterTech Explained · 水处理工程交互仿真平台",
      footerYt: "YouTube 频道",
      footerPrivacy: "隐私政策",
      backWebLab: "← 返回首页 · ",
      backHome: "← 返回首页",
      chatFab: "问 AI 导师",
      chatTitle: "WaterTech AI 工程导师",
      chatSub: "水处理设计规范与计算库 · @WaterTechExplained",
      chatWelcome:
        "你好！我是 **WaterTech AI 工程导师**。欢迎提问污水处理计算（8.34、7.14、F/M、SVI）、单元工艺设计或页面上的任意仿真实验。",
      chatPlaceholder: "提问 SVI、7.14 碱度、MBBR、DAF、UASB...",
      chatSend: "发送",
      chatThinking: "思考中...",
      chatFootOnline: "AI + RAG 在线 · 拖动左边缘调整宽度",
      chatStarters: [
        "为什么曝气沉砂池旋流速度要控制在 0.30 m/s？",
        "为什么硝化反应消耗 7.14 mg CaCO3 碱度会导致 pH 骤降？",
        "缺氧 (Anoxic) 与厌氧 (Anaerobic) 的本质区别是什么？",
      ],
    },
    ar: {
      labsCount: "30 مختبراً",
      searchPlaceholder: "ابحث في 30 مختبراً (SVI، 8.34، MBBR، PAC)...",
      askAiTutor: "اسأل المعلم الذكي",
      heroTitle: "أدوات هندسية بصرية لمعالجة المياه",
      heroSub:
        "30 محاكاة تفاعلية، فحص المحطة في 60 ثانية، أدلة التشغيل و30 حاسبة هندسية.",
      startHere: "ابدأ من هنا — اختر مسارك",
      pathExamTitle: "تحضير اختبارات التشغيل والمعادلات",
      pathExamCount: "6 مختبرات ←",
      pathExamDesc: "حساب 0.785 D² و2.31 ft/PSI، قاعدة 8.34، تطهير الكلور CT (T₁₀)، انهيار pH 7.14، انتفاخ الحمأة SVI/F:M، والفرق بين Anoxic و Anaerobic.",
      pathReuseTitle: "إعادة استخدام المياه وتقنيات الأغشية",
      pathReuseCount: "6 مختبرات ←",
      pathReuseDesc: "حدود السيليكا SiO₂ في أبراج التبريد، ترقية المحطات الصناعية (Fenton AOP)، التناضح العكسي RO، NEWater، MBR، DAF و UASB.",
      pathDesignTitle: "تصميم المحطات ورسومات CAD والهيدروليكا",
      pathDesignCount: "9 مختبرات ←",
      pathDesignDesc: "المطرقة المائية والتكهف NPSH، محطة MBBR 500 m³/d، تدقيق 5,000 m³/d، إعادة تأهيل Tank Tetris، خط HGL والطفو.",
      tabAll: "الكل",
      tabHydraulics: "المعالجة الأولية والهيدروليكا",
      tabBiology: "المعالجة البيولوجية والتهوية",
      tabReuse: "إعادة الاستخدام والأغشية",
      tabPlant: "الحمأة والإنشاءات والمحطة الكاملة",
      tabExam: "معادلات التشغيل",
      showingMeta: (n, total) => `عرض ${n} من أصل ${total} مختبراً تفاعلياً`,
      flagship: "★ مميز",
      openLab: "افتح المختبر ←",
      askAi: "اسأل AI",
      emptyMsg: "لم تطابق أي محاكاة بحثك. جرّب كلمات مثل 8.34 أو MBBR أو SVI أو SiO₂، أو اسأل المعلم الذكي.",
      resetBtn: "عرض جميع الـ 30 مختبراً",
      footerCopy: "© WaterTech Explained · مختبرات محاكاة هندسة المياه التفاعلية",
      footerYt: "قناة YouTube",
      footerPrivacy: "سياسة الخصوصية",
      backWebLab: "← المختبرات · ",
      backHome: "← كل المختبرات",
      chatFab: "اسأل WaterTech AI",
      chatTitle: "معلم WaterTech الذكي",
      chatSub: "قاعدة المعرفة الهندسية · @WaterTechExplained",
      chatWelcome:
        "مرحباً! أنا **معلم WaterTech الهندسي الذكي**. اسألني عن معادلات معالجة المياه (8.34، 7.14، F/M، SVI)، أو الوحدات التشغيلية، أو أي مختبر محاكاة في هذه الصفحة.",
      chatPlaceholder: "اسأل عن SVI، 7.14 القلوية، MBBR، MBR، RO، UASB...",
      chatSend: "إرسال",
      chatThinking: "جارٍ التفكير...",
      chatFootOnline: "AI + RAG متصل · اسحب الحافة لتغيير العرض",
      chatStarters: [
        "لماذا تُضبط سرعة الدوران في حوض إزالة الرمال عند 0.30 m/s؟",
        "كيف تستهلك النترتة 7.14 mg CaCO₃ قلوية وتسبب هبوط pH؟",
        "ما الفرق الجوهري بين حوض نقص الأكسجين (Anoxic) واللاهوائي (Anaerobic)؟",
      ],
    },
  };

  // ── 2. Per-Lab Localized Titles, Descriptions & Ask-AI Prompts (19 Labs) ──
  const LAB_CARDS = {
    "aerotank_ecosystem.html": {
      vi: {
        badge: "Mô phỏng v2.5 · Thử thách cứu trạm 60s",
        title: "Hệ sinh thái bùn hoạt tính và bể lắng thứ cấp",
        desc: "Thay đổi nồng độ DO, thời gian lưu bùn bể lắng và tải lượng BOD₅ để quan sát bùn trương nở dạng sợi cũng như bùn nổi do khử nitrat (N₂). Đi kèm ống đong SVI 30 phút, đồ thị F/M và chế độ cứu trạm 60 giây.",
        ask: "Phân biệt bùn trương nở dạng sợi (Filamentous Bulking) và bùn nổi do khử nitrat (Rising Sludge), cách chẩn đoán qua chỉ số SVI và tỷ số F/M?",
      },
      es: {
        badge: "Simulador v2.5 · Reto operativo 60s",
        title: "Ecosistema de lodos activados y sedimentador secundario",
        desc: "Ajusta OD, tiempo de retención en el sedimentador y cargas de DBO₅ para observar esponjamiento filamentoso y flotación por desnitrificación (N₂). Incluye probeta SVI de 30 min, curva F/M y reto de rescate de 60 s.",
        ask: "Explica la diferencia entre esponjamiento filamentoso y lodo flotante por desnitrificación, y cómo diagnosticarlos con SVI y F/M.",
      },
      ja: {
        badge: "シミュレーター v2.5 · 60秒復旧チャレンジ",
        title: "活性汚泥エコシステムと最終沈殿池",
        desc: "DO・沈殿池滞留時間・BOD₅負荷を操作し、糸状性バルキングと脱窒による汚泥浮上を再現します。30分SVI沈降筒、F/M曲線、60秒緊急対応モード付き。",
        ask: "糸状性バルキングと脱窒による汚泥浮上の違い、およびSVI・F/M比による診断方法を教えてください。",
      },
      zh: {
        badge: "仿真系统 v2.5 · 60秒抢险挑战",
        title: "活性污泥生态系统与二沉池运行",
        desc: "调节溶解氧 (DO)、二沉池污泥停留时间与 BOD₅ 负荷，直观复现丝状菌膨胀和反硝化浮泥。内置 30 分钟 SVI 沉降柱、F/M 曲线与 60 秒应急处置挑战。",
        ask: "请解释丝状菌污泥膨胀与反硝化浮泥的区别，以及如何用 SVI 和 F/M 比进行诊断。",
      },
      ar: {
        badge: "محاكاة v2.5 · تحدٍ تشغيلي خلال 60 ثانية",
        title: "النظام البيئي للحمأة المنشطة وحوض الترسيب الثانوي",
        desc: "اضبط الأكسجين المذاب DO وزمن المكث في حوض الترسيب الثانوي وأحمال BOD₅ لمراقبة انتفاخ الحمأة الخيطي وطفو الحمأة الناتج عن إزالة النيتروجين (N₂). يتضمن أنبوب قياس مؤشر حجم الحمأة SVI لـ 30 دقيقة ومنحنى F/M وتحدي إنقاذ خلال 60 ثانية.",
        ask: "اشرح الفرق بين انتفاخ الحمأة الخيطي وطفو الحمأة الناتج عن إزالة النيتروجين، وكيفية تشخيصهما باستخدام SVI ونسبة F/M.",
      },
    },
    "monolithic_plant_v3.html": {
      vi: {
        badge: "Bản vẽ CAD 2D tương tác · v3",
        title: "Trạm MBBR hợp khối ngầm 500 m³/ngày (CAD 2D)",
        desc: "Đồng bộ mặt bằng công nghệ và mặt cắt A–A ở 60fps. Bấm vào từng ngăn bể để xem chi tiết khe thông vách ngầm -3,0 m, lưới chắn giá thể D10, vách hướng dòng và hố thu bùn BTCT vát 30°.",
        ask: "Vì sao trạm xử lý MBBR hợp khối ngầm 500 m³/ngày bố trí khe thông vách ở cao độ -3,0 m và hố thu bùn vát 30 độ?",
      },
      es: {
        badge: "Plano CAD 2D interactivo · v3",
        title: "Planta MBBR subterránea monolítica de 500 m³/día (CAD 2D)",
        desc: "Vista en planta y sección A–A sincronizadas a 60fps. Haz clic en cada cámara para inspeccionar ranuras sumergidas a -3.0 m, rejillas D10 de retención de medio, mamparas y tolvas de lodo a 30°.",
        ask: "¿Por qué una planta MBBR subterránea monolítica emplea ranuras sumergidas a -3.0 m y tolvas de concreto a 30 grados?",
      },
      ja: {
        badge: "対話型 2D CAD 設計図 · v3",
        title: "500 m³/日 地下一体型MBBR処理場（2D CAD）",
        desc: "平面図とA–A断面図を60fpsで連動表示します。各槽をクリックすると、-3.0 m水中連通口、D10担体流出防止スクリーン、迂流壁、30°汚泥ホッパーを確認できます。",
        ask: "地下一体型MBBR処理場で-3.0 mの水中連通口と30度傾斜ホッパーを採用する理由は何ですか？",
      },
      zh: {
        badge: "2D 动态交互 CAD · v3",
        title: "500 m³/d 地下一体化 MBBR 污水厂 (2D CAD)",
        desc: "60fps 同步联动工艺平面图与 A–A 剖面图。点击各池体即可查看 -3.0 m 淹没过水孔、D10 填料拦截网、折流隔墙及 30° 混凝土泥斗。",
        ask: "为什么 500 m³/d 地下一体化 MBBR 污水厂采用 -3.0 m 淹没过水孔和 30 度混凝土泥斗？",
      },
      ar: {
        badge: "مخطط CAD 2D تفاعلي · v3",
        title: "محطة MBBR متكاملة تحت الأرض بقدرة 500 m³/d (مخطط CAD 2D)",
        desc: "مسقط أفقي ومقطع A–A متزامنان بسرعة 60fps. انقر على كل حجرة لفحص الفتحات المغمورة على عمق -3.0 m وشبكات احتجاز الوسائط D10 والألواح التوجيهية وأقماع الحمأة بزاوية 30°.",
        ask: "لماذا تعتمد محطة MBBR المتكاملة تحت الأرض على فتحات مغمورة على عمق -3.0 m وأقماع خرسانية بزاوية 30 درجة؟",
      },
    },
    "cooling_tower_reuse_lab.html": {
      vi: {
        badge: "Tái sử dụng công nghiệp · Tháp giải nhiệt Data Center",
        title: "Tái sử dụng nước cấp tháp giải nhiệt Data Center",
        desc: "Nước sau xử lý đạt độ đục dưới 2 NTU vẫn có thể đóng cáu dàn ngưng khi cô đặc 5 lần (SiO₂ vượt 150 mg/L). So sánh các phương án lọc UF, làm mềm/NF, RO tách dòng và bài toán xả dòng cô đặc.",
        ask: "Vì sao nước tái sử dụng đạt < 2 NTU vẫn gây đóng cáu SiO2 ở tháp giải nhiệt Data Center khi tăng hệ số cô đặc COC, và khi nào cần RO tách dòng?",
      },
      es: {
        badge: "Reúso industrial · Torres de Data Center",
        title: "Agua regenerada para torres de enfriamiento de Data Centers",
        desc: "Incluso un efluente Clase A (< 2 NTU) puede incrustar condensadores al superar 150 mg/L de SiO₂ a 5 ciclos de concentración. Compara UF directa, ablandamiento/NF, RO dividida y la gestión de salmuera.",
        ask: "¿Por qué un efluente Clase A (< 2 NTU) sigue generando incrustaciones de SiO2 en torres de enfriamiento y cuándo conviene RO dividida?",
      },
      ja: {
        badge: "産業用水再生 · データセンター冷却塔",
        title: "データセンター冷却塔向け再生水プロセス比較",
        desc: "濁度2 NTU未満の再生水でも、濃縮倍数5倍ではSiO₂が上限150 mg/Lを超えて熱交換器にスケール障害を起こします。UF単独・軟化/NF・分割ROと濃縮排水の制約を比較できます。",
        ask: "濁度2 NTU未満のClass A再生水でもデータセンター冷却塔でシリカ(150 mg/L)スケールが生じる理由は何ですか？",
      },
      zh: {
        badge: "工业再生水 · 数据中心冷却塔",
        title: "数据中心冷却塔再生水补水工艺对比",
        desc: "即使清澈的 Class A 再生水 (< 2 NTU)，在 5 倍浓缩后也会突破 150 mg/L SiO₂ 结垢红线。本仿真对比单级超滤、软化/纳滤、分流 RO 方案及浓水排放瓶颈。",
        ask: "为什么浊度 < 2 NTU 的再生水在数据中心冷却塔高浓缩倍数下仍会结硅垢？何时需要采用分流 RO？",
      },
      ar: {
        badge: "إعادة الاستخدام الصناعي · أبراج تبريد مراكز البيانات",
        title: "المياه المعالجة لإعادة الاستخدام في أبراج تبريد مراكز البيانات",
        desc: "حتى المياه المعالجة من الفئة Class A (< 2 NTU) قد تسبب تكلساً في المكثفات عند تجاوز 150 mg/L من SiO₂ عند 5 دورات تركيز. قارن بين الترشيح الفائق UF المباشر، والتيسير/الترشيح النانوي NF، والتناضح العكسي RO الجزئي، وإدارة المحلول الملحي.",
        ask: "لماذا تستمر المياه من الفئة Class A (< 2 NTU) في التسبب بتكلسات SiO₂ في أبراج التبريد، ومتى يكون التناضح العكسي RO الجزئي هو الخيار الأمثل؟",
      },
    },
    "exam_math_intuition_lab.html": {
      vi: {
        badge: "Công thức cốt lõi · 8,34 · 7,48 · 2,31",
        title: "Trực quan hóa công thức tải lượng và thủy lực",
        desc: "Hiểu bản chất thay vì học thuộc 30 công thức tính toán. Mô phỏng cách triệt tiêu đơn vị trên vòng tròn Davidson (8,34), lưu ý pha Javen 12,5%, quy đổi 7,48 gal/ft³, 2,31 ft/PSI và cân bằng F/M.",
        ask: "Giải thích bản chất hệ số 8,34 trong công thức tải lượng nước thải và cách quy đổi sang hệ mét kg/ngày?",
      },
      es: {
        badge: "Fórmulas clave · 8.34 · 7.48 · 2.31",
        title: "Intuición visual de fórmulas de carga másica e hidráulica",
        desc: "Comprende la física en lugar de memorizar 30 ecuaciones. Visualiza la cancelación de unidades en la rueda de Davidson (8.34), el ajuste por hipoclorito al 12.5%, 7.48 gal/ft³, 2.31 ft/PSI y la relación F/M.",
        ask: "¿Cuál es el origen físico del factor 8.34 en cálculos de carga másica y su equivalente en sistema métrico?",
      },
      ja: {
        badge: "基本計算 · 8.34 · 7.48 · 2.31",
        title: "水処理の負荷・水理公式ビジュアル解説",
        desc: "30の公式丸暗記から脱却。8.34デビッドソンパイの単位消去、次亜塩素酸12.5%の濃度換算、7.48 gal/ft³・2.31 ft/PSI、F/M比のバランスを直感的に理解できます。",
        ask: "排水計算における係数8.34の物理的な意味と、SI単位系(kg/日)への換算方法を教えてください。",
      },
      zh: {
        badge: "核心计算 · 8.34 · 7.48 · 2.31",
        title: "水处理负荷与水力公式可视化直觉实验室",
        desc: "告别死记硬背 30 个公式。直观演示 8.34 负荷公式的单位抵消原理、12.5% 次氯酸钠有效氯换算、7.48 gal/ft³、2.31 ft/PSI 扬程及 F/M 负荷平衡。",
        ask: "请解释污水负荷公式中 8.34 的物理来源，以及公制单位 kg/d 为什么更直观。",
      },
      ar: {
        badge: "المعادلات الأساسية · 8.34 · 7.48 · 2.31",
        title: "الفهم الفيزيائي لمعادلات الأحمال الكتلية والهيدروليكية",
        desc: "افهم الفيزياء وراء القوانين بدلاً من حفظ 30 معادلة. تصوّر اختصار الوحدات في عجلة ديفيدسون (8.34)، ومعايرة هيبوكلوريت الصوديوم 12.5%، ومعاملات 7.48 gal/ft³ و2.31 ft/PSI ونسبة F/M.",
        ask: "ما هو الأصل الفيزيائي للمعامل 8.34 في حسابات الحمل الكتلي وما يعادله في النظام المتري؟",
      },
    },
    "monolithic_plant_3d.html": {
      vi: {
        badge: "Mô hình 3D tương tác · WebGL",
        title: "Mặt cắt 3D trạm MBBR hợp khối ngầm 500 m³/ngày",
        desc: "Xoay quan sát 360° toàn bộ công trình ngầm. Có thể nâng mái nhà điều hành, bật chế độ xuyên thấu thành bê tông để xem hố thu bùn 30°, tuyến ống khí D114 và dòng chảy qua 15 ngăn bể.",
        ask: "Trạm xử lý nước thải MBBR hợp khối ngầm 500 m³/ngày bố trí nhà điều hành và hệ thống thu gom xử lý mùi như thế nào?",
      },
      es: {
        badge: "Modelo 3D interactivo · WebGL",
        title: "Corte 3D de planta MBBR subterránea de 500 m³/día",
        desc: "Orbita 360° sobre toda la estructura enterrada. Eleva la caseta superior, activa muros translúcidos para ver tolvas de 30°, colectores de aire D114 y el recorrido del flujo por las 15 cámaras.",
        ask: "¿Cómo organiza el espacio y controla olores una planta MBBR subterránea monolítica de 500 m3/día?",
      },
      ja: {
        badge: "3D インタラクティブモデル · WebGL",
        title: "500 m³/日 地下一体型MBBR処理場 3Dカットモデル",
        desc: "地下構造全体を360°自在に回転観察できます。上部管理棟のリフトアップや躯体X線透過により、30°ホッパー、D114散気配管、15槽の水流を立体的に確認可能です。",
        ask: "地下一体型MBBR処理場の省スペース配置と臭気対策のポイントを教えてください。",
      },
      zh: {
        badge: "3D 交互剖面 · WebGL",
        title: "500 m³/d 地下一体化 MBBR 污水厂 3D 剖面模型",
        desc: "支持 360° 自由旋转观察地下合建构筑物。可掀开池顶设备间、开启混凝土墙体透视，查看 30° 泥斗、D114 曝气干管以及水流贯穿 15 座池室的全过程。",
        ask: "地下一体化 MBBR 污水厂如何布置池顶机房并做好除臭控制？",
      },
      ar: {
        badge: "نموذج 3D تفاعلي · WebGL",
        title: "مقطع 3D لمحطة MBBR تحت الأرض بقدرة 500 m³/d",
        desc: "تنقل بزاوية 360° حول كامل المنشأة المدفونة. ارفع غرفة التشغيل العلوية، وفعّل الجدران الشفافة لرؤية أقماع الـ 30° ومجمعات الهواء D114 ومسار التدفق عبر الحجرات الـ 15.",
        ask: "كيف تنظّم محطة MBBR المتكاملة تحت الأرض بقدرة 500 m³/d المساحة وتتحكم في الروائح؟",
      },
    },
    "alkalinity_nitrification_lab.html": {
      vi: {
        badge: "Hóa sinh học · Hệ số độ kiềm 7,14",
        title: "Quy tắc 7,14 độ kiềm và sự cố tụt pH khi nitrat hóa",
        desc: "Điều chỉnh độ kiềm CaCO₃ đầu vào ứng với tải 40 mg/L NH₄⁺-N. Quan sát ion H⁺ sinh ra làm pH bể Aerotank giảm dưới 6,5 khiến quá trình nitrat hóa đình trệ dù vẫn sục khí đầy đủ.",
        ask: "Vì sao quá trình nitrat hóa tiêu thụ 7,14 mg CaCO3 cho mỗi mg NH4-N và gây tụt pH bể Aerotank?",
      },
      es: {
        badge: "Química biológica · Regla 7.14",
        title: "Consumo de alcalinidad (7.14) y colapso de pH en nitrificación",
        desc: "Ajusta la alcalinidad CaCO₃ frente a 40 mg/L de NH₄⁺-N. Observa cómo la liberación de H⁺ desploma el pH por debajo de 6.5 y detiene la nitrificación aunque los sopladores sigan operando.",
        ask: "¿Por qué la nitrificación consume 7.14 mg CaCO3 por mg NH4-N y provoca caídas bruscas de pH?",
      },
      ja: {
        badge: "生物化学 · アルカリ度係数 7.14",
        title: "硝化アルカリ度7.14の法則とpH低下トラブル",
        desc: "アンモニア性窒素40 mg/Lに対する流入アルカリ度(CaCO₃)を調整します。H⁺生成によりpHが6.5未満へ急落し、十分な曝気下でも硝化が停止する現象を確認できます。",
        ask: "硝化反応でNH4-N 1 mgあたり7.14 mg CaCO3のアルカリ度が消費される理由は何ですか？",
      },
      zh: {
        badge: "生化水质 · 7.14 碱度系数",
        title: "硝化 7.14 碱度消耗法则与 pH 骤降故障",
        desc: "针对 40 mg/L 氨氮负荷调节进水 CaCO₃ 碱度，直观观察产酸 H⁺ 如何将曝气池 pH 拉低至 6.5 以下，导致风机全开状态下硝化反应依然停滞。",
        ask: "为什么硝化反应每氧化 1 mg NH4-N 会消耗 7.14 mg CaCO3 碱度并引发 pH 崩溃？",
      },
      ar: {
        badge: "الكيمياء الحيوية · قاعدة 7.14",
        title: "استهلاك القلوية (7.14) وانهيار قيمة pH أثناء النترتة",
        desc: "اضبط القلوية بدلالة CaCO₃ مقابل 40 mg/L من NH₄⁺-N. راقب كيف يؤدي تحرر أيونات H⁺ إلى هبوط pH دون 6.5 وتوقف النترتة رغم استمرار عمل نافخات الهواء.",
        ask: "لماذا تستهلك عملية النترتة 7.14 mg CaCO₃ لكل mg NH₄⁺-N وتؤدي إلى هبوط حاد في قيمة pH؟",
      },
    },
    "oxygen_zones_triad.html": {
      vi: {
        badge: "Sinh học · Bậc thang oxy hóa khử",
        title: "Phân biệt Hiếu khí, Thiếu khí (Anoxic) và Kỵ khí (Anaerobic)",
        desc: "Đặt cạnh nhau ba môi trường phản ứng trên bậc thang oxy hóa – khử: dùng oxy tự do O₂, dùng oxy liên kết trong nitrat (NO₃⁻ → N₂) và phân hủy kỵ khí sinh khí mêtan CH₄.",
        ask: "Phân biệt chính xác Hiếu khí (Aerobic), Thiếu khí (Anoxic) và Kỵ khí (Anaerobic) theo DO và thế oxy hóa khử ORP?",
      },
      es: {
        badge: "Biología · Escalera redox",
        title: "Zonas aerobia, anóxica y anaerobia en la escalera redox",
        desc: "Compara en paralelo los tres ambientes biológicos según DO y ORP: respiración con O₂ libre, desnitrificación con nitrato (NO₃⁻ → N₂) y digestión anaerobia productora de metano (CH₄).",
        ask: "¿Cuál es la diferencia práctica entre zonas aerobia, anóxica y anaerobia según DO y ORP?",
      },
      ja: {
        badge: "生物処理 · 酸化還元電位(ORP)",
        title: "好気・無酸素(Anoxic)・嫌気(Anaerobic)の明確な違い",
        desc: "酸化還元ラダー上で3つの反応環境を並列比較します。溶存酸素O₂呼吸、硝酸塩の結合酸素による脱窒(NO₃⁻→N₂)、酸素不在でのメタン発酵(CH₄)が一目で分かります。",
        ask: "好気槽・無酸素槽・嫌気槽の違いをDOとORPの目安とともに教えてください。",
      },
      zh: {
        badge: "生物反应 · 氧化还原阶梯",
        title: "好氧、缺氧 (Anoxic) 与厌氧 (Anaerobic) 核心区分",
        desc: "在生物氧化还原阶梯上并排对比三类反应环境：游离氧 O₂ 呼吸、利用硝酸盐结合氧反硝化 (NO₃⁻ → N₂) 以及严格无氧产甲烷 (CH₄)。",
        ask: "请结合 DO 与 ORP 范围，说明好氧、缺氧 (Anoxic) 和厌氧 (Anaerobic) 的本质区别。",
      },
      ar: {
        badge: "الأحياء الدقيقة · سلم الأكسدة والاختزال",
        title: "المناطق الهوائية واللاأكسجينية واللاهوائية في سلم الأكسدة والاختزال",
        desc: "قارن جنباً إلى جنب بين البيئات الحيوية الثلاث وفقاً لقيم DO وجهد الأكسدة والاختزال ORP: التنفس بالأكسجين الحر O₂، وإزالة النيتروجين عبر اختزال النترات (NO₃⁻ → N₂)، والهضم اللاهوائي المنتج للميثان (CH₄).",
        ask: "ما الفرق العملي بين المناطق الهوائية واللاأكسجينية واللاهوائية وفقاً لقيم DO وORP؟",
      },
    },
    "hydraulic_profile_lab.html": {
      vi: {
        badge: "Thủy lực & Xây dựng · Trắc dọc HGL",
        title: "Trắc dọc thủy lực toàn trạm XLNT (nguyên tắc tự chảy)",
        desc: "Tăng hệ số không điều hòa lên 2,5× để theo dõi mực nước qua 6 công trình từ đầu vào (+4,0 m) ra nguồn tiếp nhận (+1,2 m). Thấy rõ hậu quả của sai số 15 cm gây dềnh nước và lỗi đặt bơm trung gian.",
        ask: "Vì sao trắc dọc thủy lực trạm XLNT phải ưu tiên tự chảy liên tục và tránh đặt bơm trung gian sau bể sinh học?",
      },
      es: {
        badge: "Hidráulica y obra civil · Perfil HGL",
        title: "Perfil hidráulico de PTAR y diseño estricto por gravedad",
        desc: "Eleva el factor pico a 2.5× para seguir la línea piezométrica (HGL) a través de 6 unidades desde +4.0 m hasta +1.2 m. Comprueba cómo un error de 15 cm causa remanso y el rebombeo destruye el flóculo.",
        ask: "¿Por qué el perfil hidráulico de una PTAR debe fluir por gravedad y evitar bombas intermedias antes del sedimentador?",
      },
      ja: {
        badge: "水理・土木設計 · 水理縦断図(HGL)",
        title: "下水処理場の水理縦断図（自然流下設計）",
        desc: "ピーク流量を2.5倍へ引き上げ、流入(+4.0 m)から放流(+1.2 m)まで6段階の動水勾配線(HGL)を追跡します。15 cmの高程誤差によるせき上げや中間ポンプによるフロック破壊を確認できます。",
        ask: "下水処理場の水理縦断図を自然流下とし、反応槽後に中間ポンプを避ける理由は何ですか？",
      },
      zh: {
        badge: "水力与土建 · 全厂水力高程 HGL",
        title: "污水厂水力高程图 (HGL) 与重力自流原则",
        desc: "将峰值系数推至 2.5 倍，追踪从进水 (+4.0 m) 到受纳水体 (+1.2 m) 的六级水力坡降线。直观呈现 15 cm 高程误差引发的壅水以及二沉池前增设中间提升泵打碎絮体的危害。",
        ask: "为什么污水厂水力高程图 (HGL) 必须坚持一次提升重力自流，并避免在生化池后设置中间提升泵？",
      },
      ar: {
        badge: "الهيدروليكا والأعمال المدنية · خط HGL",
        title: "المقطع الهيدروليكي لمحطة المعالجة والتصميم الصارم بالجاذبية",
        desc: "ارفع معامل الذروة إلى 2.5× لتتبع خط الانحدار الهيدروليكي HGL عبر 6 وحدات من منسوب +4.0 m إلى +1.2 m. اكتشف كيف يسبب خطأ بمقدار 15 cm ارتداداً مائياً، وكيف يدمر الضخ البيني الندف الحيوية.",
        ask: "لماذا يجب أن يعتمد خط الانحدار الهيدروليكي HGL في محطة معالجة مياه الصرف على الجاذبية وتجنب المضخات البينية قبل حوض الترسيب الثانوي؟",
      },
    },
    "tank_buoyancy_lab.html": {
      vi: {
        badge: "Kết cấu công trình · ACI 350.4R",
        title: "Tính toán chống đẩy nổi cho bể BTCT ngầm",
        desc: "Mô phỏng sự cố đẩy nổi khi rút cạn bể BTCT ngầm 480 tấn trong khu vực mực nước ngầm cao (lực đẩy nổi tới 1.041 tấn). So sánh hiệu quả của bản đáy mở rộng, cọc neo chịu kéo và van giảm áp đáy bể.",
        ask: "Làm sao tính toán hệ số ổn định và chọn giải pháp chống đẩy nổi cho bể bê tông xử lý nước thải chôn ngầm?",
      },
      es: {
        badge: "Estructuras hidráulicas · ACI 350.4R",
        title: "Subpresión hidráulica y diseño antiflotación en tanques enterrados",
        desc: "Vacía un tanque de concreto de 480 t con nivel freático alto para visualizar 1,041 t de empuje ascendente. Evalúa losas con pestaña perimetral, pilotes a tensión y válvulas de alivio de fondo.",
        ask: "¿Cómo se calcula el factor de seguridad contra flotación y qué medidas antiflotación exige ACI 350.4R?",
      },
      ja: {
        badge: "土木構造設計 · ACI 350.4R",
        title: "地下コンクリート水槽の浮力計算と浮き上がり対策",
        desc: "地下水位が高い条件で480tの空水槽に1,041tの揚圧力が働く現象を再現します。張り出し底版、引張アンカー杭、底版圧力解放弁(PRV)の安全率改善を比較できます。",
        ask: "地下水位が高い場所で空水槽の浮き上がりを防ぐ設計手法（張り出し底版・引張杭・PRV）を教えてください。",
      },
      zh: {
        badge: "结构抗浮 · ACI 350.4R",
        title: "地下混凝土水池浮托力与抗浮设计",
        desc: "模拟高地下水位工况下排空 480 吨地下混凝土水池时承受 1,041 吨阿基米德浮托力的险情，并对比挑檐底板、抗拔桩与底板泄压阀三种抗浮方案。",
        ask: "高地下水位条件下，地下钢筋混凝土水池如何校核抗浮安全系数并选择抗浮措施？",
      },
      ar: {
        badge: "المنشآت الهيدروليكية · ACI 350.4R",
        title: "الضغط الهيدروستاتيكي الصاعد وتصميم مقاومة الطفو للأحواض المدفونة",
        desc: "أفرغ خزاناً خرسانياً بوزن 480 طناً مع ارتفاع منسوب المياه الجوفية لمشاهدة قوة دفع صاعدة قدرها 1,041 طناً. قيّم البلاطات ذات الشفة المحيطية، وأوتاد الشد، وصمامات تخفيف الضغط السفلية.",
        ask: "كيف يُحسب معامل الأمان ضد الطفو وما إجراءات مقاومة الطفو التي يشترطها معيار ACI 350.4R؟",
      },
    },
    "newater_multibarrier_lab.html": {
      vi: {
        badge: "Tái sử dụng nước · 3 rào chắn NEWater",
        title: "Quy trình 3 rào chắn tái sử dụng nước NEWater Singapore",
        desc: "Bật tắt từng bậc màng vi lọc/siêu lọc MF/UF (0,04 μm), thẩm thấu ngược RO (0,0001 μm) và UV-AOP 254 nm để kiểm tra thành phần bị giữ lại. Lý giải vì sao quy trình này tiết kiệm điện gấp 3 lần khử mặn nước biển.",
        ask: "Quy trình NEWater Singapore kết hợp MF/UF, RO và UV-AOP như thế nào và vì sao tiết kiệm điện gấp 3 lần khử mặn nước biển?",
      },
      es: {
        badge: "Reúso avanzado · 3 barreras NEWater",
        title: "Purificación multibarrera NEWater de Singapur",
        desc: "Activa o desactiva MF/UF (0.04 μm), ósmosis inversa (0.0001 μm) y UV-AOP de 254 nm para comprobar qué contaminantes se retienen. Descubre por qué consume tres veces menos energía que desalar agua de mar.",
        ask: "¿Cómo operan en serie MF/UF, RO y UV-AOP en NEWater y por qué requiere 3 veces menos energía que la desalación marina?",
      },
      ja: {
        badge: "高度水再生 · NEWater 3段階バリア",
        title: "シンガポールNEWater 多重バリア水再生プロセス",
        desc: "MF/UF膜(0.04 μm)・逆浸透RO膜(0.0001 μm)・254 nm UV-AOPを個別に切替え、各種物質の阻止性能を検証します。海水淡水化の約1/3の電力で超純再生水を造る理由も明確になります。",
        ask: "シンガポールNEWaterの3段階バリア(MF/UF・RO・UV-AOP)の役割と省エネ性の理由を教えてください。",
      },
      zh: {
        badge: "深度再生水 · NEWater 三重屏障",
        title: "新加坡 NEWater 多重屏障再生水工艺",
        desc: "自由启停微滤/超滤 (0.04 μm)、反渗透 RO (0.0001 μm) 与 254 nm UV-AOP 三道屏障，观察各类污染物的截留机理，并直观理解其能耗仅为海水淡化三分之一的原因。",
        ask: "新加坡 NEWater 如何串联 MF/UF、RO 与 UV-AOP，为什么比海水淡化节能约 3 倍？",
      },
      ar: {
        badge: "إعادة الاستخدام المتقدمة · حواجز NEWater الثلاثة",
        title: "نظام تنقية المياه متعدد الحواجز NEWater في سنغافورة",
        desc: "فعّل أو عطّل الترشيح الدقيق/الفائق MF/UF (0.04 μm) والتناضح العكسي RO (0.0001 μm) والأكسدة المتقدمة بالأشعة فوق البنفسجية UV-AOP بطول موجي 254 nm للتحقق من الملوثات المحتجزة، واكتشف لماذا يستهلك طاقة أقل بثلاث مرات من تحلية مياه البحر.",
        ask: "كيف تعمل مراحل MF/UF وRO وUV-AOP بالتتابع في نظام NEWater ولماذا يستهلك طاقة أقل بـ 3 مرات من تحلية مياه البحر؟",
      },
    },
    "mbr_fouling_lab.html": {
      vi: {
        badge: "Công nghệ màng · MBR 0,04 μm PVDF",
        title: "Màng sợi rỗng MBR và hiện tượng tăng áp suất xuyên màng TMP",
        desc: "Điều chỉnh thông lượng màng (10–40 LMH) và khí thổi rửa trong môi trường MLSS 10.000 mg/L. Quan sát TMP tăng vọt khi vượt thông lượng tới hạn, lỗi bện tóc do thiếu lọc tinh và so sánh CAS, MBBR, MBR.",
        ask: "Thông lượng tới hạn (Critical Flux) trong bể MBR là gì, vì sao TMP tăng vọt và khí thổi rửa màng hoạt động ra sao?",
      },
      es: {
        badge: "Biorreactor de membrana · 0.04 μm PVDF",
        title: "Membranas MBR de fibra hueca y aumento de TMP por ensuciamiento",
        desc: "Regula el flujo de membrana (10–40 LMH) y el aire de barrido con 10,000 mg/L de MLSS. Observa el salto de TMP al superar el flujo crítico, el trenzado por tamizado deficiente y la comparación CAS, MBBR y MBR.",
        ask: "¿Qué es el flujo crítico en MBR, por qué se dispara la TMP y qué función cumple el aire de barrido?",
      },
      ja: {
        badge: "膜分離活性汚泥法 · 0.04 μm PVDF",
        title: "MBR中空糸膜と膜間差圧(TMP)上昇・ファウリング",
        desc: "MLSS 10,000 mg/L下で膜フラックス(10–40 LMH)と膜面洗浄空気を調整します。限界フラックス超過によるTMP急上昇、細目スクリーン不足による毛髪絡み、CAS・MBBR・MBR比較を確認できます。",
        ask: "MBRにおける限界フラックスとTMP急上昇の関係、および膜面洗浄空気の役割を教えてください。",
      },
      zh: {
        badge: "膜生物反应器 · 0.04 μm PVDF",
        title: "MBR 中空纤维膜与跨膜压差 (TMP) 污堵机理",
        desc: "在 10,000 mg/L MLSS 污泥浓度下调节膜通量 (10–40 LMH) 与粗泡擦洗气量，复现超临界通量 TMP 飙升、缺乏细格栅引发的毛发缠绕，并对比 CAS、MBBR 与 MBR。",
        ask: "什么是 MBR 临界通量 (Critical Flux)？为什么超通量会导致 TMP 指数级飙升？",
      },
      ar: {
        badge: "المفاعل الغشائي MBR · ألياف مجوفة 0.04 μm PVDF",
        title: "أغشية المفاعل الغشائي MBR ذات الألياف المجوفة وارتفاع TMP بسبب التلوث الغشائي",
        desc: "اضبط التدفق الغشائي (10–40 LMH) وهواء الكسح عند تركيز 10,000 mg/L من MLSS. راقب قفزة الضغط عبر الغشاء TMP عند تجاوز التدفق الحرج، وتشابك الألياف بسبب ضعف الغربلة، وقارن بين CAS وMBBR وMBR.",
        ask: "ما هو التدفق الحرج في المفاعل الغشائي MBR، ولماذا يرتفع الضغط عبر الغشاء TMP فجأة، وما وظيفة هواء الكسح؟",
      },
    },
    "uasb_biogas_lab.html": {
      vi: {
        badge: "Kỵ khí & Năng lượng · Bộ tách 3 pha GLS",
        title: "Bể kỵ khí UASB thu hồi biogas và bộ tách 3 pha GLS",
        desc: "Thay đổi COD nước thải công nghiệp (1.500–14.000 mg/L) và vận tốc nước đi lên (0,4–2,5 m/h). Theo dõi tầng bùn hạt 1–3 mm sinh khí CH₄, giảm 85% bùn dư cũng như nguy cơ rửa trôi bùn và axit hóa VFA.",
        ask: "Bộ tách 3 pha GLS trong bể UASB làm việc thế nào và nguyên nhân nào gây rửa trôi bùn hạt hoặc axit hóa VFA?",
      },
      es: {
        badge: "Energía anaerobia · Separador GLS",
        title: "Reactor anaerobio UASB, biogás y separador trifásico GLS",
        desc: "Ajusta la DQO industrial (1,500–14,000 mg/L) y la velocidad ascensional (0.4–2.5 m/h). Comprueba cómo el lecho granular genera metano CH₄ con 85% menos lodo, o falla por lavado y acidificación por AGV.",
        ask: "¿Cómo retiene el lodo granular un separador trifásico GLS en UASB y qué provoca la acidificación por AGV?",
      },
      ja: {
        badge: "嫌気性エネルギー回収 · 三相分離器 GLS",
        title: "UASB嫌気性バイオガス反応槽と三相分離器(GLS)",
        desc: "産業排水COD(1,500–14,000 mg/L)と上向流速(0.4–2.5 m/h)を操作します。グラニュール汚泥によるCH₄発電・余剰汚泥85%削減に加え、汚泥流出やVFA酸性化トラブルを再現できます。",
        ask: "UASBの三相分離器(GLS)の構造と、グラニュール流出・VFA酸性化を防ぐ運転条件を教えてください。",
      },
      zh: {
        badge: "厌氧产能 · 三相分离器 GLS",
        title: "UASB 厌氧沼气反应器与三相分离器 (GLS)",
        desc: "调节高浓度工业 COD (1,500–14,000 mg/L) 与上升流速 (0.4–2.5 m/h)，观察 1–3 mm 颗粒污泥产甲烷发电并减泥 85%，或触发跑泥流失与 VFA 酸化崩溃。",
        ask: "UASB 三相分离器如何实现气液固分离并截留颗粒污泥？上升流速过高或 VFA 酸化会造成什么后果？",
      },
      ar: {
        badge: "الطاقة اللاهوائية · فاصل الأطوار الثلاثة GLS",
        title: "المفاعل اللاهوائي UASB والغاز الحيوي وفاصل الأطوار الثلاثة GLS",
        desc: "اضبط حمل COD الصناعي (1,500–14,000 mg/L) والسرعة الصاعدة (0.4–2.5 m/h). اختبر كيف ينتج السرير الحبيبي غاز الميثان CH₄ مع تقليل الحمأة بنسبة 85%، أو كيف يفشل بسبب انجراف الحمأة والتحمض بالأحماض الدهنية المتطايرة VFA.",
        ask: "كيف يحتجز فاصل الأطوار الثلاثة GLS الحمأة الحبيبية في مفاعل UASB وما الذي يسبب التحمض بالأحماض الدهنية المتطايرة VFA؟",
      },
    },
    "aeration_vfd_lab.html": {
      vi: {
        badge: "Công nghệ & Điện năng · Máy thổi khí Roots",
        title: "Hiệu suất hòa tan oxy 10% và tiết kiệm điện bằng biến tần VFD",
        desc: "Mô phỏng phụ tải theo giờ (3h sáng – 19h tối) của cụm máy thổi khí Roots 3 thùy (P ∝ N). So sánh trực tiếp điện năng tiêu thụ giữa đĩa phân phối khí tinh EPDM, xả van tay và biến tần VFD.",
        ask: "Vì sao đĩa phân phối khí tinh chỉ đạt hiệu suất hòa tan oxy thực tế khoảng 10% và biến tần VFD giúp tiết kiệm điện cho máy thổi khí Roots thế nào?",
      },
      es: {
        badge: "Proceso y energía · Soplador Roots VFD",
        title: "Eficiencia de transferencia de oxígeno (~10%) y ahorro con VFD",
        desc: "Simula la variación horaria de carga (3 AM a 7 PM) en un soplador Roots trilobular (P ∝ N). Compara el consumo eléctrico entre difusores de burbuja fina EPDM, venteo manual y variador de frecuencia VFD.",
        ask: "¿Por qué la eficiencia real de transferencia de oxígeno en difusores finos ronda el 10% y cuánto ahorra un VFD en sopladores Roots?",
      },
      ja: {
        badge: "曝気プロセス・電力 · ルーツブロワ VFD",
        title: "現場酸素移動効率10%の壁とルーツブロワVFD省エネ",
        desc: "深夜3時〜19時の負荷変動下における3葉ルーツブロワ(P∝N)の運転を再現します。微細気泡EPDM散気装置、手動放風弁、VFDインバータ制御の消費電力を比較できます。",
        ask: "微細気泡散気装置の現場酸素移動効率が約10%になる理由と、ルーツブロワへのVFD導入効果を教えてください。",
      },
      zh: {
        badge: "工艺与电耗 · 罗茨风机变频 VFD",
        title: "10% 氧转移效率与三叶罗茨风机变频 (VFD) 节能",
        desc: "模拟凌晨 3 点至晚 7 点昼夜负荷波动下的三叶罗茨鼓风机 (P ∝ N) 运行特性，直观对比微孔 EPDM 曝气器、手动放空阀与 VFD 变频控制的电耗差异。",
        ask: "为什么微孔曝气在实际污水中的氧转移效率只有约 10%？罗茨风机加装 VFD 如何实现节能？",
      },
      ar: {
        badge: "العمليات والطاقة · نافخ Roots ومغير التردد VFD",
        title: "كفاءة انتقال الأكسجين (~10%) وتوفير الطاقة باستخدام VFD",
        desc: "حاكِ التغير الساعي للأحمال (من 3 صباحاً إلى 7 مساءً) في نافخ هواء Roots ثلاثي الفصوص (P ∝ N). قارن استهلاك الطاقة الكهربائية بين ناشرات الفقاعات الدقيقة EPDM، والتنفيس اليدوي، ومغير التردد VFD.",
        ask: "لماذا تبلغ الكفاءة الفعلية لانتقال الأكسجين في ناشرات الفقاعات الدقيقة نحو 10%، وكم يوفر مغير التردد VFD في نافخات Roots؟",
      },
    },
    "daf_flotation_lab.html": {
      vi: {
        badge: "Xử lý hóa lý · Tuyển nổi DAF 5 bar",
        title: "Tuyển nổi khí hòa tan (DAF) và vi bọt áp lực 5 bar",
        desc: "Điều chỉnh áp suất bình bão hòa (1,5–6,5 bar) và tỷ lệ tuần hoàn nước trong (10–50% Q) để tạo vi bọt 40 μm tách 95% dầu mỡ (FOG) và tảo. Đối chiếu diện tích bể với lắng trọng lực và tách dầu API.",
        ask: "Vì sao bình bão hòa khí của bể tuyển nổi DAF vận hành ở 4–6 bar và phải tuần hoàn nước sau lắng thay vì bơm áp lực trực tiếp nước thải thô?",
      },
      es: {
        badge: "Fisicoquímico · Flotación DAF 5 bar",
        title: "Flotación por aire disuelto (DAF) y microburbujas a 5 bar",
        desc: "Ajusta la presión del saturador (1.5–6.5 bar) y la recirculación de agua clarificada (10–50% Q) para generar microburbujas de 40 μm que remueven 95% de grasas y algas. Compara la huella frente a sedimentadores convencionales.",
        ask: "¿Por qué un saturador DAF opera a 4–6 bar y presuriza el efluente recirculado en lugar del agua cruda?",
      },
      ja: {
        badge: "物理化学処理 · 5 bar 加圧浮上 DAF",
        title: "加圧浮上分離(DAF)と5 bar微細気泡の原理",
        desc: "ヘンリーの法則に基づく加圧圧力(1.5–6.5 bar)と処理水循環率(10–50% Q)を操作し、40 μm微細気泡で油分・藻類95%を分離します。重力沈殿池やAPI分離槽との設置面積も比較できます。",
        ask: "DAFの加圧タンクが4〜6 barで運転され、原水ではなく処理水循環液を加圧する理由は何ですか？",
      },
      zh: {
        badge: "物化分离 · 5 bar 溶气气浮 DAF",
        title: "溶气气浮 (DAF) 与 5 bar 微气泡分离原理",
        desc: "调节亨利定律溶气压力 (1.5–6.5 bar) 与清水回流比 (10–50% Q)，释放 40 μm 微气泡高效去除 95% 油脂与藻类，并直观对比平流沉淀池与 API 隔油池的占地面积。",
        ask: "为什么 DAF 溶气罐压力通常控制在 4–6 bar，且要对回流清水加压而不是直接加压原水？",
      },
      ar: {
        badge: "المعالجة الفيزيائية الكيميائية · التعويم DAF عند 5 bar",
        title: "التعويم بالهواء المذاب (DAF) والفقاعات الدقيقة عند ضغط 5 bar",
        desc: "اضبط ضغط خزان التشبيع (1.5–6.5 bar) ونسبة تدوير المياه المصفاة (10–50% Q) لتوليد فقاعات دقيقة بقطر 40 μm تزيل 95% من الشحوم والطحالب. قارن المساحة المشغولة مع أحواض الترسيب التقليدية.",
        ask: "لماذا يعمل خزان التشبيع في وحدة DAF عند ضغط 4–6 bar ويضغط المياه المصفاة المعاد تدويرها بدلاً من المياه الخام؟",
      },
    },
    "sludge_dewatering_lab.html": {
      vi: {
        badge: "Xử lý bùn · Giảm 20 lần thể tích bùn",
        title: "Nghịch lý độ ẩm bùn 99% → 80% và máy ép bùn băng tải",
        desc: "Thay đổi độ khô bùn bánh (1–35% DS) và liều polymer cation (0–12 kg/tấn) để thấy 100 m³ bùn lỏng giảm 20 lần còn 5 m³ bùn bánh. Quan sát sự cố bí vải lọc khi thiếu polymer và trượt bùn khi quá liều.",
        ask: "Giải thích theo cân bằng khối lượng vì sao ép bùn giảm độ ẩm từ 99% xuống 80% lại cắt giảm tới 95% thể tích bùn vận chuyển?",
      },
      es: {
        badge: "Línea de lodos · Reducción 20× de volumen",
        title: "La paradoja de humedad del lodo (99% → 80%) y filtro banda",
        desc: "Varía la sequedad de la torta (1–35% MS) y la dosis de polímero catiónico (0–12 kg/t) para comprobar cómo 100 m³ se reducen 20 veces a 5 m³. Visualiza el taponamiento de tela y el deslizamiento por sobredosis.",
        ask: "Explica por balance de masa por qué deshidratar lodo del 99% al 80% de humedad reduce su volumen un 95% (20×).",
      },
      ja: {
        badge: "汚泥処理 · 汚泥体積 20分の1の逆説",
        title: "汚泥含水率99%→80%の逆説とベルトプレス脱水",
        desc: "脱水ケーキ含固率(1–35% DS)とカチオン系凝集剤注入率(0–12 kg/t)を調整し、100 m³の液状汚泥が20分の1の5 m³へ減容する仕組みを確認できます。ろ布目詰まりや過剰注入によるスリップも再現します。",
        ask: "汚泥含水率を99%から80%へ下げると体積が95%（20分の1）減少する質量収支を教えてください。",
      },
      zh: {
        badge: "污泥脱水 · 体积骤减 20 倍悖论",
        title: "污泥 99% → 80% 含水率悖论与带式压滤机",
        desc: "调节泥饼含固率 (1–35% DS) 与阳离子 PAM 投加量 (0–12 kg/t)，直观看到 100 m³ 液态污泥缩减 20 倍至 5 m³ 泥饼，并复现缺药堵布与过量打滑故障。",
        ask: "请用物料衡算解释为什么污泥含水率从 99% 降到 80% 能减少 95%（20倍）的外运体积？",
      },
      ar: {
        badge: "خط الحمأة · خفض الحجم 20×",
        title: "مفارقة رطوبة الحمأة (99% → 80%) ومكبس الحزام الضاغط",
        desc: "غيّر نسبة جفاف الكعكة (1–35% مواد صلبة جافة) وجرعة البوليمر الكاتيوني (0–12 kg/t) لترى كيف ينخفض حجم 100 m³ بمقدار 20 ضعفاً إلى 5 m³. تصوّر انسداد قماش الترشيح وانزلاق الحمأة عند فرط الجرعة.",
        ask: "اشرح باستخدام موازنة الكتلة لماذا يؤدي نزع الماء من الحمأة من رطوبة 99% إلى 80% إلى خفض حجمها بنسبة 95% (20 ضعفاً).",
      },
    },
    "grit_chamber_vortex.html": {
      vi: {
        badge: "Thiết kế cơ sở · Dòng xoắn 0,30 m/s",
        title: "Vận tốc dòng xoắn 0,30 m/s trong bể lắng cát thổi khí",
        desc: "Thay đổi vận tốc dòng xoắn từ 0,15 đến 0,45 m/s để lý giải ngưỡng thiết kế 0,30 m/s: đủ để tách hạt cát vô cơ xuống hố thu cát nhưng vẫn giữ cặn hữu cơ lơ lửng đi tiếp sang bể lắng I.",
        ask: "Vì sao bể lắng cát thổi khí luôn phải duy trì vận tốc dòng xoắn 0,25–0,30 m/s theo TCVN 7957?",
      },
      es: {
        badge: "Diseño básico · Velocidad helicoidal 0.30 m/s",
        title: "Velocidad helicoidal de 0.30 m/s en desarenador aireado",
        desc: "Ajusta la velocidad de giro entre 0.15 y 0.45 m/s para verificar la ventana de diseño de 0.30 m/s: separa la arena mineral en la tolva manteniendo en suspensión los sólidos orgánicos.",
        ask: "¿Por qué los desarenadores aireados se diseñan para mantener una velocidad helicoidal de 0.30 m/s?",
      },
      ja: {
        badge: "基本設計 · 旋回流速 0.30 m/s",
        title: "曝気沈砂池における旋回流速0.30 m/sの設計根拠",
        desc: "旋回流速を0.15〜0.45 m/sで変化させ、無機砂粒を確実に沈降させつつ有機性浮遊物を流出側へ保つ0.30 m/sの最適設計範囲を体感できます。",
        ask: "曝気沈砂池の旋回流速を0.25〜0.30 m/sに保つ設計上の理由は何ですか？",
      },
      zh: {
        badge: "基础设计 · 0.30 m/s 旋流分离",
        title: "曝气沉砂池 0.30 m/s 旋流速度设计机理",
        desc: "在 0.15–0.45 m/s 间调节旋流速度，直观理解 0.30 m/s 黄金设计窗口：既能沉降无机石英砂进入沉砂斗，又能保持轻质有机物悬浮进入初沉池。",
        ask: "为什么曝气沉砂池必须将旋流速度严格控制在 0.25–0.30 m/s？",
      },
      ar: {
        badge: "التصميم الأساسي · سرعة حلزونية 0.30 m/s",
        title: "السرعة الحلزونية 0.30 m/s في حوض إزالة الرمال المهوى",
        desc: "اضبط سرعة الدوران بين 0.15 و0.45 m/s للتحقق من نافذة التصميم البالغة 0.30 m/s: حيث تفصل الرمال المعدنية في القمع مع إبقاء المواد الصلبة العضوية معلقة.",
        ask: "لماذا تُصمم أحواض إزالة الرمال المهواة للحفاظ على سرعة حلزونية تبلغ 0.30 m/s؟",
      },
    },
    "egg_sewer_hydraulics.html": {
      vi: {
        badge: "Thủy lực mạng lưới · Cống hình trứng & cống tròn",
        title: "Thủy lực cống hình trứng và chế độ chảy đầy một phần",
        desc: "Thay đổi độ đầy h/D từ 15% (giờ thấp điểm 3h sáng) tới 93% (lưu lượng cực đại) và 100% chảy đầy. Minh họa cách cống tiết diện hình trứng duy trì vận tốc tự làm sạch ≥ 0,70 m/s.",
        ask: "Vì sao cống tròn ở độ đầy h/D = 93% lại dẫn lưu lượng lớn hơn chảy đầy 100%, và ưu điểm của cống hình trứng là gì?",
      },
      es: {
        badge: "Hidráulica de redes · Sección ovoide",
        title: "Alcantarilla ovoide y flujo parcialmente lleno (h/D)",
        desc: "Recorre el tirante relativo desde 15% en caudal mínimo nocturno hasta 93% de capacidad máxima y 100% a tubo lleno. Observa cómo la sección ovoide conserva velocidad de autolimpieza ≥ 0.70 m/s.",
        ask: "¿Por qué un conducto circular conduce más caudal al 93% de llenado que al 100%, y qué ventaja ofrece la sección ovoide?",
      },
      ja: {
        badge: "管渠水理 · 卵形管と部分満水",
        title: "卵形下水管と部分満水フローの水理特性",
        desc: "水深比h/Dを15%（深夜渇水）から93%（最大流量）・100%満水まで変化させます。卵形断面が低流量時でも掃流流速0.70 m/s以上を保てる理由を可視化します。",
        ask: "円形管が100%満水より水深比93%で最大流量となる理由と、卵形管の利点を教えてください。",
      },
      zh: {
        badge: "管网水力 · 蛋形管与非满流",
        title: "蛋形市政排水管与非满流 (h/D) 水力特征",
        desc: "将充满度 h/D 从凌晨低流量 15% 调至最大过流 93% 和 100% 满管，看懂蛋形管如何在旱季低水位维持 ≥ 0.70 m/s 的不淤流速。",
        ask: "为什么圆形管在 93% 充满度时过流能力大于 100% 满管？蛋形管在排水设计中有什么优势？",
      },
      ar: {
        badge: "هيدروليكا الشبكات · المقطع البيضاوي",
        title: "قناة الصرف البيضاوية والجريان الجزئي (h/D)",
        desc: "تتبع عمق الجريان النسبي من 15% عند التدفق الليلي الأدنى إلى 93% عند السعة القصوى و100% عند الامتلاء الكامل. لاحظ كيف يحافظ المقطع البيضاوي على سرعة التنظيف الذاتي ≥ 0.70 m/s.",
        ask: "لماذا ينقل الأنبوب الدائري تدفقاً أكبر عند امتلاء 93% مقارنة بامتلاء 100%، وما الميزة التي يوفرها المقطع البيضاوي؟",
      },
    },
    "h2s_sewer_corrosion_lab.html": {
      vi: {
        badge: "Vật liệu & Thủy lực · Ăn mòn sinh học H₂S",
        title: "Ăn mòn đỉnh cống bê tông do khí H₂S và giải pháp bảo vệ",
        desc: "Khi vận tốc dòng chảy giảm dưới 0,60 m/s, khí H₂S oxy hóa thành axit sunfuric (pH 1,5) ăn mòn vòm cống bê tông. So sánh các giải pháp: cống hình trứng, lớp lót HDPE T-Lock và châm Canxi Nitrat.",
        ask: "Vì sao cống bê tông thoát nước bị ăn mòn từ vòm cống xuống do khí H2S và vi khuẩn Thiobacillus?",
      },
      es: {
        badge: "Materiales e hidráulica · Corrosión por H₂S",
        title: "Corrosión biogénica de corona por H₂S y protección",
        desc: "Al bajar la velocidad por debajo de 0.60 m/s, el gas H₂S se oxida a ácido sulfúrico (pH 1.5) atacando la clave del colector. Evalúa la sección ovoide, revestimiento HDPE T-Lock y dosificación de nitrato de calcio.",
        ask: "¿Por qué los colectores de concreto se corroen en la corona superior por H2S y bacterias Thiobacillus?",
      },
      ja: {
        badge: "防食・水理 · 硫化水素(H₂S)腐食",
        title: "硫化水素(H₂S)による下水道管頂腐食と防食対策",
        desc: "流速が0.60 m/sを下回ると発生したH₂Sが管頂でpH 1.5の硫酸となりコンクリートを侵食します。卵形管、HDPEライニング、硝酸カルシウム添加の防食効果を比較できます。",
        ask: "コンクリート下水管が管底ではなく管頂からH2S生物硫酸腐食を受けるメカニズムを教えてください。",
      },
      zh: {
        badge: "防腐与水力 · H₂S 生物硫酸腐蚀",
        title: "混凝土污水管顶 H₂S 硫酸腐蚀与防护",
        desc: "当流速低于 0.60 m/s 时，厌氧产生的 H₂S 气体在管顶氧化为 pH 1.5 的硫酸侵蚀混凝土。本仿真对比蛋形管、HDPE 内衬和投加硝酸钙三种防护方案。",
        ask: "为什么混凝土污水管总是从管顶而不是浸水部位开始发生 H2S 生物硫酸腐蚀？",
      },
      ar: {
        badge: "المواد والهيدروليكا · التآكل بغاز H₂S",
        title: "التآكل البيولوجي لتاج الأنابيب بغاز H₂S وسبل الحماية",
        desc: "عند انخفاض السرعة دون 0.60 m/s، يتأكسد غاز H₂S إلى حمض الكبريتيك (pH 1.5) مهاجماً تاج المجمع الخرساني. قيّم المقطع البيضاوي، والتبطين بصفائح HDPE T-Lock، وحقن نترات الكالسيوم.",
        ask: "لماذا تتآكل المجمعات الخرسانية في تاجها العلوي بسبب غاز H₂S وبكتيريا Thiobacillus؟",
      },
    },
    "septic_slots_cutaway.html": {
      vi: {
        badge: "Chi tiết thủy lực · Khe thông vách -3,0 m",
        title: "Cấu tạo khe thông vách ngầm (-3,0 m) trong bể tự hoại hợp khối",
        desc: "So sánh máng tràn đỉnh vách (dễ cuốn trôi dầu mỡ) với khe thông vách chìm 500×400 mm ở cao độ -3,0 m. Tách giữ hiệu quả lớp váng mỡ nổi và bùn lắng đáy hoàn toàn tự chảy, không tốn điện năng.",
        ask: "Vì sao bể tự hoại và bể tách mỡ hợp khối ngầm dùng khe thông vách chìm thay vì cho nước tràn qua đỉnh tường ngăn?",
      },
      es: {
        badge: "Detalle hidráulico · Ranuras a -3.0 m",
        title: "Ranuras sumergidas (-3.0 m) en cámaras sépticas monolíticas",
        desc: "Compara un vertedero superior (que arrastra grasas) frente a aberturas sumergidas de 500×400 mm a -3.0 m. Retiene natas flotantes y lodos decantados de forma 100% pasiva y sin consumo eléctrico.",
        ask: "¿Por qué las fosas sépticas y trampas de grasa usan ranuras sumergidas en lugar de vertederos superiores?",
      },
      ja: {
        badge: "水理ディテール · -3.0 m 水中連通口",
        title: "地下一体型腐敗槽が-3.0 m水中連通口を使う理由",
        desc: "油分が流出しやすい頂部越流堰と、-3.0 mに設けた500×400 mmの水中連通口を比較します。無動力で浮上スカムと沈殿汚泥を確実に遮断する水理構造を確認できます。",
        ask: "地下槽の仕切り壁で上部越流ではなく水中連通口を採用する水理上の理由は何ですか？",
      },
      zh: {
        badge: "水力细部 · -3.0 m 淹没过水孔",
        title: "地下一体化化粪池 -3.0 m 淹没过水孔构造",
        desc: "对比容易跑油的隔墙顶部溢流堰与 -3.0 m 处 500×400 mm 淹没过水孔，直观展示如何零电耗稳定截留表层浮渣油脂与池底沉泥。",
        ask: "为什么地下化粪池和隔油池隔墙必须采用淹没过水孔而不是顶部溢流？",
      },
      ar: {
        badge: "تفاصيل هيدروليكية · فتحات على عمق -3.0 m",
        title: "الفتحات المغمورة (-3.0 m) في الحجرات التحليلية المتكاملة",
        desc: "قارن بين الهدار العلوي (الذي يجرف الزيوت والشحوم) والفتحات المغمورة بأبعاد 500×400 mm على عمق -3.0 m. تحتجز الطفو والخبث والحمأة المترسبة بشكل سلبي 100% ودون استهلاك كهربائي.",
        ask: "لماذا تستخدم خزانات التحليل ومصائد الشحوم فتحات مغمورة بدلاً من الهدارات العلوية؟",
      },
    },
    "pump_hammer_npsh_lab.html": {
      vi: {
        badge: "Thủy lực bơm · Búa nước & Xâm thực NPSH",
        title: "Thủy kích búa nước (Joukowsky), Xâm thực bơm (NPSH) & Đường đặc tính VFD",
        desc: "Đóng nhanh van đẩy gây sóng xung kích Joukowsky 1.050 m/s vượt chuẩn ống PN16, hạ mực nước hố hút thấy bọt xâm thực phá cánh bơm (NPSHa < NPSHr), lắp bình tích áp dập xung và theo dõi tiết kiệm điện VFD theo P ∝ N³.",
        ask: "Giải thích phương trình thủy kích Joukowsky (ΔP = ρ·a·Δv), điều kiện chống xâm thực bơm NPSHa > NPSHr và cách biến tần VFD (P ∝ N³) tiết kiệm điện hơn van tiết lưu.",
      },
      es: {
        badge: "Hidráulica de bombeo · Ariete y NPSH",
        title: "Golpe de ariete (Joukowsky), cavitación (NPSH) y curva de bomba VFD",
        desc: "Cierra bruscamente la válvula para disparar la onda de Joukowsky sobre PN16, baja la succión hasta cavitar el impulsor (NPSHa < NPSHr), amortigua con calderín hidroneumático y verifica el ahorro VFD P ∝ N³.",
        ask: "¿Cómo protegen la tubería el cálculo de golpe de ariete Joukowsky, el margen NPSHa > NPSHr y las leyes de afinidad VFD (P ∝ N³)?",
      },
      ja: {
        badge: "ポンプ水理 · 水撃作用 & NPSH",
        title: "水撃作用（ジュコーフスキー）、ポンプキャビテーション（NPSH）＆ VFD曲線",
        desc: "吐出弁の急閉による1,050 m/s水撃波のPN16超過を再現し、吸込揚程低下による羽根車キャビテーション（NPSHa < NPSHr）、サージタンクによる衝撃低減、VFDのP ∝ N³省エネ効果を体験できます。",
        ask: "ジュコーフスキーの水撃圧式、ポンプのNPSH余裕、およびVFDの相似則（P ∝ N³）による省エネ原理を解説してください。",
      },
      zh: {
        badge: "水泵水力 · 水锤与汽蚀 NPSH",
        title: "水锤冲击（茹科夫斯基）、水泵汽蚀（NPSH）与变频特性曲线",
        desc: "模拟快关阀门触发 1,050 m/s 茹科夫斯基水锤超压击穿 PN16 管道、吸程过大引发叶轮汽蚀（NPSHa < NPSHr）、气压罐消能防护以及变频器 P ∝ N³ 节能规律。",
        ask: "请解释茹科夫斯基水锤公式（ΔP = ρ·a·Δv）、水泵防汽蚀条件 NPSHa > NPSHr 及变频调速 P ∝ N³ 节能原理。",
      },
      ar: {
        badge: "هيدروليكا المضخات · المطرقة المائية و NPSH",
        title: "المطرقة المائية (جوكوفسكي)، التكهف (NPSH) ومنحنى المضخة VFD",
        desc: "أغلق الصمام بسرعة لإثارة موجة صدمة جوكوفسكي تتجاوز PN16، واخفض مستوى السحب حتى يتكهف الدافع (NPSHa < NPSHr)، وامتص الصدمة بخزان التمدد وتابع توفير الطاقة P ∝ N³.",
        ask: "اشرح معادلة المطرقة المائية لجوكوفسكي (ΔP = ρ·a·Δv)، وشرط منع التكهف NPSHa > NPSHr، وتوفير الطاقة عبر مغير السرعة VFD (P ∝ N³).",
      },
    },
    "pipe_tank_head_math_lab.html": {
      vi: {
        badge: "Toán trực quan · 0,785 D² & 2,31 ft/PSI",
        title: "Hình học ống/bể (0,785 D²), Cột áp (2,31 ft/PSI) & Công suất bơm",
        desc: "Nhìn trực quan vì sao hình tròn chiếm đúng 78,5% hình vuông D×D (và bẫy nhập bán kính R làm sai lệch 4 lần!), đổi nhanh ft³ sang gallon (×7,48), cột áp sang PSI/bar và tính chuỗi WHP → BHP → kW điện lưới.",
        ask: "Giải thích bản chất trực quan của công thức 0,785 D², quy đổi 7,48 gal/ft³ và 2,31 ft/PSI, cùng cách tính công suất thủy lực WHP, trục BHP và công suất điện kW.",
      },
      es: {
        badge: "Cálculo visual · 0.785 D² y 2.31 ft/PSI",
        title: "Geometría de tuberías y tanques (0.785 D²), carga (2.31 ft/PSI) y potencia",
        desc: "Comprueba visualmente por qué el círculo ocupa el 78,5% del cuadrado D×D (y el error de 4× al usar radio), convierte ft³ a galones (×7,48) y carga a PSI/bar, y calcula WHP → BHP → kW.",
        ask: "Explica visualmente la fórmula 0.785 D², las constantes 7.48 gal/ft³ y 2.31 ft/PSI, y la cadena de potencia WHP, BHP y kW.",
      },
      ja: {
        badge: "試験計算の直感 · 0.785 D² & 2.31 ft/PSI",
        title: "管路・円形槽体積（0.785 D²）、圧力水頭（2.31 ft/PSI）＆ポンプ動力",
        desc: "円が外接正方形D×Dの78.5%を占める理由と半径誤入力の4倍ミスを可視化し、7.48 gal/ft³・2.31 ft/PSI換算からWHP→BHP→消費電力kWまで日米両単位で段階検証します。",
        ask: "円形断面0.785 D²の視覚的意味、7.48 gal/ft³と2.31 ft/PSIの換算、および水動力WHP・軸動力BHP・電動機kWの計算を教えてください。",
      },
      zh: {
        badge: "直观计算 · 0.785 D² 与 2.31 ft/PSI",
        title: "管道与圆形池容积（0.785 D²）、压头（2.31 ft/PSI）与水泵功率",
        desc: "直观呈现圆面积占 D×D 正方形 78.5% 的原理（以及误代半径造成 4 倍误差的陷阱），同步换算英制/公制体积、压力水头并逐步拆解 WHP → BHP → 电机千瓦。",
        ask: "请直观解释 0.785 D² 圆面积公式、7.48 gal/ft³ 与 2.31 ft/PSI 换算，以及水泵有效功率 WHP、轴功率 BHP 到电功率 kW 的计算。",
      },
      ar: {
        badge: "فهم المعادلات · 0.785 D² و 2.31 ft/PSI",
        title: "هندسة الأنابيب والخزانات (0.785 D²)، الضاغط (2.31 ft/PSI) وقدرة المضخة",
        desc: "شاهد بصرياً لماذا تشغل الدائرة 78.5% من المربع D×D (وخطأ 4× عند إدخال نصف القطر)، وحوّل الحجم إلى غالونات (×7.48) والضاغط إلى PSI/bar واحسب سلسلة القدرة WHP → BHP → kW.",
        ask: "اشرح بصرياً صيغة المساحة 0.785 D² وثوابت 7.48 gal/ft³ و2.31 ft/PSI وحساب قدرة المضخة من WHP إلى BHP ثم kW.",
      },
    },
    "anaerobic_digester_lab.html": {
      vi: {
        badge: "Phân hủy kỵ khí · Van Kleeck & VA/Alk",
        title: "Bể phân hủy kỵ khí bùn (Van Kleeck VSR, Báo động VA/Alk & Biogas CHP)",
        desc: "Chứng minh trực quan vì sao 75% → 58% VS cho hiệu suất phân hủy Van Kleeck 53,9% (không phải 22,7% do tro trơ 25%), theo dõi tỷ lệ VA/Alk cảnh báo sớm trước 3–5 ngày tụt pH và so sánh 35°C vs 55°C.",
        ask: "Giải thích công thức Van Kleeck tính hiệu suất phân hủy chất rắn bay hơi VSR, vì sao tỷ lệ VA/Alk báo động chua bể trước pH 3–5 ngày và cách tránh vùng chết nhiệt độ 42–48°C.",
      },
      es: {
        badge: "Digestor anaerobio · Van Kleeck y VA/Alk",
        title: "Digestor Anaerobio de Lodos (VSR Van Kleeck, Alarma VA/Alk y Biogás CHP)",
        desc: "Demuestra visualmente por qué pasar de 75% a 58% SV equivale a 53,9% VSR de Van Kleeck (no 22,7%), vigila la relación VA/Alk 3–5 días antes de la caída de pH y compara 35°C frente a 55°C.",
        ask: "Explica la ecuación de Van Kleeck para destrucción de sólidos volátiles (VSR), por qué la relación VA/Alk alerta 3–5 días antes del desplome de pH y cómo gestionar un digestor acidificado.",
      },
      ja: {
        badge: "嫌気性消化 · Van Kleeck＆VA/Alk",
        title: "嫌気性汚泥消化槽（Van Kleeck分解率・VA/Alk早期警報＆CHP発電）",
        desc: "強熱減量75%→58%が単純差22.7%ではなくVan Kleeck式で53.9%となる理由、pH急落の3〜5日前に兆候を示すVA/Alk比、および中温35℃と高温55℃の違いを体感します。",
        ask: "嫌気性消化におけるVan Kleeck式の有機物分解率(VSR)、pH低下より3〜5日早く異常を示すVA/Alk比、および42〜48℃の停滞温度帯を避ける理由を解説してください。",
      },
      zh: {
        badge: "厌氧消化 · Van Kleeck 与 VA/Alk",
        title: "污泥厌氧消化池（Van Kleeck 降解率、VA/Alk 酸化预警与沼气热电联产）",
        desc: "直观验证为何挥发性固体从 75% 降至 58% 对应 53.9% 的 Van Kleeck 降解率（而非 22.7%），追踪提前 3–5 天预警酸化的 VA/Alk 比值，并对比 35°C 中温与 55°C 高温消化。",
        ask: "请解释厌氧消化 Van Kleeck 挥发性固体降解率公式、为何 VA/Alk 比值比 pH 提前 3–5 天预警酸化，以及中温 35°C 与高温 55°C 消化的差异。",
      },
      ar: {
        badge: "الهضم اللاهوائي · Van Kleeck و VA/Alk",
        title: "هاضم الحمأة اللاهوائي (معادلة Van Kleeck، إنذار VA/Alk والغاز الحيوي CHP)",
        desc: "شاهد بصرياً لماذا يعني انخفاض VS من 75% إلى 58% تدميراً حقيقياً 53.9% وفق Van Kleeck (وليس 22.7%)، وراقب نسبة VA/Alk قبل هبوط pH بـ 3–5 أيام وقارن 35°C مع 55°C.",
        ask: "اشرح معادلة Van Kleeck لحساب تدمير المواد الصلبة المتطايرة VSR، ولماذا تنبه نسبة VA/Alk لتحمض الهاضم قبل هبوط pH بـ 3–5 أيام.",
      },
    },
    "sbr_cycle_lab.html": {
      vi: {
        badge: "Bể mẻ SBR · 5 pha & Bẫy Decanter",
        title: "Bể xử lý theo mẻ SBR (5 pha Fill–React–Settle–Decant–Idle & Bẫy hút bùn)",
        desc: "Theo dõi toàn bộ 5 pha trong một bể duy nhất (TWL 5,0 m / BWL 3,25 m), kích hoạt sự cố SVI tăng cao hoặc lắng quá ngắn khiến máng thu nước Decanter hút nhầm tầng bùn, và tối ưu khử Nitơ thiếu khí.",
        ask: "Giải thích chu kỳ 5 pha của bể SBR, cách tính khoảng an toàn ΔH giữa mực BWL của decanter và mặt tầng bùn lắng, cùng cách thiết lập pha Fill thiếu khí để khử Nitơ và giảm SVI.",
      },
      es: {
        badge: "Reactor SBR · 5 fases y Decantador",
        title: "Reactor Biológico Secuencial SBR (Ciclo 5 Fases, Arrastre del Decantador y BNR)",
        desc: "Controla las 5 fases en un solo tanque (TWL 5,0 m / BWL 3,25 m), provoca el arrastre de lodos por el decantador flotante cuando sube el IVL o falta sedimentación, y optimiza el llenado anóxico BNR.",
        ask: "Explica las 5 fases de un reactor SBR, el margen de seguridad entre el nivel BWL del decantador y el manto de lodos, y cómo el llenado anóxico mejora la eliminación de nitrógeno y controla el IVL.",
      },
      ja: {
        badge: "回分式SBR · 5工程＆デカンタ流出",
        title: "回分式活性汚泥法 SBR（5工程サイクル・デカンタ汚泥流出＆窒素除去）",
        desc: "単一槽での流入・反応・沈殿・放流・休止の5工程と水位変動（TWL/BWL）を可視化し、SVI上昇や沈殿不足によるデカンタ汚泥巻き込みと嫌気・無酸素流入の脱窒効果を検証します。",
        ask: "SBRの5工程サイクル設計、デカンタ下限水位(BWL)と汚泥界面の安全余裕ΔH、および無酸素流入による脱窒・バルキング抑制メカニズムを解説してください。",
      },
      zh: {
        badge: "SBR 序批式 · 五阶段与滗水器跑泥",
        title: "SBR 序批式活性污泥反应器（五阶段周期、滗水器跑泥陷阱与脱氮）",
        desc: "在同一反应池内动态模拟进水、反应、沉淀、滗水与闲置五阶段（TWL/BWL 水位变化），复现高 SVI 或沉淀不足引发的滗水器吸泥事故，并演示缺氧进水生物脱氮。",
        ask: "请解释 SBR 五阶段运行周期、滗水器最低水位 BWL 与泥面之间的安全余量 ΔH，以及缺氧进水如何实现脱氮并抑制丝状菌膨胀。",
      },
      ar: {
        badge: "مفاعل SBR · 5 مراحل وهروب الحمأة",
        title: "المفاعل البيولوجي المتتابع SBR (دورة 5 مراحل، انجراف الديكانتر وإزالة النيتروجين)",
        desc: "تتبع المراحل الخمس داخل حوض واحد مع تغير المنسوب TWL/BWL، وشاهد كيف يؤدي ارتفاع SVI أو قصر الترسيب إلى سحب طبقة الحمأة عبر الديكانتر، واضبط الملء اللاأكسجيني لخفض النيتروجين.",
        ask: "اشرح دورة المراحل الخمس في مفاعل SBR، وهامش الأمان بين منسوب الديكانتر BWL وطبقة الحمأة، ودور الملء اللاأكسجيني في إزالة النيتروجين وتقليل SVI.",
      },
    },
    "ro_membrane_scaling_lab.html": {
      vi: {
        badge: "Màng RO · Bẫy thu hồi 88% & Rửa CIP",
        title: "Hệ màng thẩm thấu ngược RO (Nghịch lý thu hồi, Phân cực nồng độ & Rửa CIP)",
        desc: "Quan sát hệ số cô đặc CF = 1/(1−R) tăng vọt theo hàm mũ từ 4,0× (75%) lên 10,0× (90%) làm đóng cặn CaCO₃/SiO₂ trên phần tử màng cuối, châm chất chống cáu cặn Antiscalant và rửa CIP Acid/Kiềm.",
        ask: "Giải thích nghịch lý tỷ lệ thu hồi màng RO qua hệ số cô đặc CF = 1/(1-R), hiện tượng phân cực nồng độ tại phần tử cuối, vai trò của Antiscalant với SiO₂ và nguyên tắc rửa CIP acid pH 2,5 so với kiềm pH 11,5.",
      },
      es: {
        badge: "Membrana RO · Recuperación y CIP",
        title: "Ósmosis Inversa RO (Paradoja de Recuperación, Polarización y Limpieza CIP)",
        desc: "Comprueba cómo el factor de concentración CF = 1/(1−R) salta de 4,0× (75%) a 10,0× (90%) incrustando CaCO₃ y SiO₂ en el elemento de cola, dosifica antiincrustante y ejecuta CIP ácido/alcalino.",
        ask: "Explica la paradoja de recuperación en ósmosis inversa con CF = 1/(1-R), la polarización por concentración en el elemento final, el control de sílice con antiincrustante y el orden de limpieza CIP ácida y alcalina.",
      },
      ja: {
        badge: "RO膜 · 回収率の罠＆CIP薬品洗浄",
        title: "逆浸透膜 RO（回収率パラドックス・濃度分極＆酸/アルカリCIP洗浄）",
        desc: "回収率を75%から90%へ上げると濃縮係数CF=1/(1-R)が4倍から10倍へ急増し末端エレメントにCaCO₃・シリカが析出する現象、スケール防止剤の効果、酸/アルカリCIPを可視化します。",
        ask: "RO膜における濃縮係数CF=1/(1-R)と濃度分極による末端エレメントのスケーリング機構、シリカ限界とスケール防止剤、および酸(pH 2.5)/アルカリ(pH 11.5) CIP洗浄の使い分けを教えてください。",
      },
      zh: {
        badge: "反渗透 RO · 回收率陷阱与 CIP 清洗",
        title: "反渗透膜 RO（回收率浓缩悖论、浓差极化结垢与酸碱 CIP 清洗）",
        desc: "直观看见回收率从 75% 提至 90% 时浓缩倍数 CF=1/(1−R) 从 4 倍飙升至 10 倍导致末端膜元件结垢（CaCO₃/SiO₂），测试阻垢剂对硅限值的提升与酸/碱双步 CIP 清洗。",
        ask: "请解释反渗透 RO 的浓缩倍数 CF=1/(1-R) 与浓差极化为何先导致末端膜元件结垢、阻垢剂如何提高二氧化硅结垢极限，以及酸洗(pH 2.5)与碱洗(pH 11.5) CIP 的区别。",
      },
      ar: {
        badge: "أغشية RO · الاسترداد وتنظيف CIP",
        title: "التناضح العكسي RO (مفارقة نسبة الاسترداد، استقطاب التركيز وتنظيف CIP)",
        desc: "شاهد كيف يقفز معامل التركيز CF=1/(1−R) من 4× (75%) إلى 10× (90%) مسبباً ترسب CaCO₃ والسيليكا في العنصر الأخير، واختبر مانع الترسب وتنظيف CIP الحمضي والقلوي.",
        ask: "اشرح مفارقة نسبة الاسترداد في التناضح العكسي عبر معامل التركيز CF=1/(1-R)، واستقطاب التركيز عند العنصر الأخير، ودور مانع الترسب مع السيليكا، والفرق بين التنظيف الحمضي والقلوي CIP.",
      },
    },
    "coagulation_lamella_lab.html": {
      vi: {
        badge: "Jar Test · Zeta & Lamella 60°",
        title: "Thí nghiệm Jar Test (PAC & Điện thế Zeta) & Bể lắng tấm nghiêng Lamella 60°",
        desc: "Chạy Jar Test 6 cốc trực tiếp để trung hòa điện thế Zeta hạt keo (−30 → 0 mV), tránh bẫy đảo điện tích do quá liều PAC, giảm 75% diện tích bể lắng nhờ tấm nghiêng Lamella 60° và chắn kim loại nặng trước bậc sinh học.",
        ask: "Giải thích cách thí nghiệm Jar Test xác định liều PAC tối ưu tại điện thế Zeta ~0 mV, vì sao quá liều PAC gây đảo điện tích làm đục trở lại và định luật Hazen cho bể lắng Lamella 60°.",
      },
      es: {
        badge: "Jar Test · Zeta y Lamella 60°",
        title: "Laboratorio Jar Test (PAC y Potencial Zeta) y Decantador Lamelar 60°",
        desc: "Ejecuta un Jar Test de 6 vasos en vivo para neutralizar el potencial Zeta (−30 → 0 mV), evitar la inversión de carga por exceso de PAC, reducir un 75% la huella con placas lamelares a 60° y proteger la biología.",
        ask: "Explica cómo el Jar Test optimiza la dosis de PAC cerca de 0 mV de potencial Zeta, la inversión de carga por sobredosis y el área proyectada de un decantador lamelar a 60°.",
      },
      ja: {
        badge: "ジャーテスト・ゼータ・60°ラメラ",
        title: "凝集ジャーテスト（PAC・ゼータ電位）＆60°ラメラ沈殿池ラボ",
        desc: "6連ジャーテストでコロイドのゼータ電位（−30→0 mV）を中和し、PAC過剰による電荷逆転を回避。60°ラメラ板で沈殿池面積を75%削減し、重金属から生物槽を守ります。",
        ask: "ジャーテストによるPAC最適注入率とゼータ電位0 mVの関係、過剰注入による再分散、および60°傾斜板ラメラ沈殿池の有効沈殿面積について解説してください。",
      },
      zh: {
        badge: "烧杯试验 · Zeta 与 60° 斜板",
        title: "混凝烧杯试验（PAC 与 Zeta 电位）及 60° 斜板沉淀池实验室",
        desc: "实时运行 6 联烧杯试验，将胶体 Zeta 电位中和至 0 mV，避开 PAC 过量电荷反转陷阱，利用 60° 斜板节省 75% 占地并在生化前拦截重金属。",
        ask: "请解释混凝烧杯试验如何通过 Zeta 电位确定 PAC 最佳投加量、过量加药导致再稳的原因，以及 60° 斜板沉淀池的哈真浅池原理。",
      },
      ar: {
        badge: "اختبار الجرة · زيتا ولاميلا 60°",
        title: "مختبر اختبار الجرة (PAC وجهد زيتا) ومرسب لاميلا المائل 60°",
        desc: "شغّل اختبار الجرة الحي لمعادلة جهد زيتا (−30 → 0 mV)، وتجنب انعكاس الشحنة بزيادة PAC، وخفّض مساحة المرسب 75% بألواح لاميلا 60° لحماية المعالجة البيولوجية.",
        ask: "اشرح كيف يحدد اختبار الجرة الجرعة المثلى من PAC عند جهد زيتا 0 mV، وظاهرة إعادة الاستقرار عند الجرعة الزائدة، وحساب المساحة الفعالة لمرسب لاميلا المائل 60°.",
      },
    },
    "breakpoint_chlorine_ph_lab.html": {
      vi: {
        badge: "Điểm gãy Clo 7,6:1 · pH & Độ cứng",
        title: "Điểm gãy Clo (Bẫy tụt dư 7,6:1) & Hóa học pH · Độ kiềm · Độ cứng",
        desc: "Khám phá vì sao châm THÊM Clo trong vùng 5:1 → 7,6:1 lại khiến Clo dư tụt về 0, theo dõi pH quyết định tỷ lệ HOCl mạnh so với OCl⁻ yếu (pKa = 7,5) và phân biệt rõ pH, đệm Độ kiềm và Độ cứng.",
        ask: "Giải thích đường cong khử trùng Clo vượt điểm gãy (tỷ lệ 7,6:1), ảnh hưởng của pH đến cân bằng HOCl/OCl⁻ (pKa = 7,5) và sự khác nhau giữa pH, độ kiềm và độ cứng.",
      },
      es: {
        badge: "Punto quiebre 7,6:1 · pH y Dureza",
        title: "Cloración al Punto de Quiebre (7,6:1) y Química de pH · Alcalinidad · Dureza",
        desc: "Descubre por qué añadir MÁS cloro entre 5:1 y 7,6:1 desploma el residual a cero, observa cómo el pH controla el HOCl frente al OCl⁻ débil (pKa = 7,5) y distingue pH, alcalinidad y dureza.",
        ask: "Explica la curva de cloración al punto de quiebre (relación 7.6:1), el equilibrio HOCl/OCl⁻ según el pH (pKa = 7.5) y la diferencia entre pH, alcalinidad y dureza.",
      },
      ja: {
        badge: "不連続点 7.6:1・pHと硬度",
        title: "塩素不連続点（7.6:1急落の罠）＆pH・アルカリ度・硬度ラボ",
        desc: "5:1〜7.6:1で塩素を増やすほど残留塩素がゼロ近くへ落ちる理由、pHによる強殺菌HOClと弱OCl⁻の比率（pKa=7.5）、そしてpH・アルカリ度・硬度の違いを直感的に理解します。",
        ask: "不連続点塩素処理（7.6:1比）で残留塩素が急落する理由、pHによるHOClとOCl⁻の解離バランス（pKa=7.5）、およびpH・アルカリ度・硬度の違いを解説してください。",
      },
      zh: {
        badge: "7.6:1 折点加氯 · pH 与硬度",
        title: "折点加氯（7.6:1 余氯骤降陷阱）与 pH · 碱度 · 硬度化学实验室",
        desc: "直观理解为何在 5:1–7.6:1 区间多加氯反而让余氯归零，观察 pH 如何决定强效 HOCl 与弱效 OCl⁻（pKa=7.5），并彻底厘清 pH、碱度缓冲与硬度的区别。",
        ask: "请解释折点加氯曲线（7.6:1 质量比）中余氯先升后降的机理、pH 对 HOCl/OCl⁻ 比例（pKa=7.5）的影响，以及 pH、碱度与硬度的区别。",
      },
      ar: {
        badge: "نقطة الكسر 7.6:1 · pH والعسر",
        title: "الكلورة عند نقطة الكسر (7.6:1) ومختبر pH والقلوية والعسر",
        desc: "اكتشف لماذا يؤدي زيادة الكلور بين 5:1 و7.6:1 إلى هبوط المتبقي للصفر، وشاهد تحكم pH في HOCl القوي مقابل OCl⁻ الضعيف (pKa=7.5)، وميّز بين pH والقلوية والعسر.",
        ask: "اشرح منحنى الكلورة عند نقطة الكسر (نسبة 7.6:1)، وتأثير pH على توازن HOCl مقابل OCl⁻ (pKa=7.5)، والفرق بين pH والقلوية والعسر.",
      },
    },
    "industrial_upgrade_5000_lab.html": {
      vi: {
        badge: "Khu công nghiệp · 700 → 5.000 m³/ngày",
        title: "Nâng cấp trạm KCN 700 → 5.000 m³/ngày & Chuẩn B → A",
        desc: "Kiểm thử sốc màu & kim loại nặng (COD 1.370 · 850 Pt-Co), kết hợp Hóa lý Shield + Thiếu khí + Fenton AOP đạt Cột A QCVN 40 với chỉ 10% vốn xây mới (so với 63% chi phí bê tông), đồng thời bóc tách 7 lỗi thẩm tra bản vẽ thực tế.",
        ask: "Làm sao nâng cấp trạm XLNT khu công nghiệp 700 lên 5.000 m³/ngày đạt Cột A QCVN 40:2025 khi có nước thải dệt nhuộm/kim loại nặng, và 7 lỗi thẩm tra bản vẽ nào hay gặp nhất?",
      },
      es: {
        badge: "Parque industrial · 700 → 5.000 m³/d",
        title: "Ampliación industrial 700 → 5.000 m³/d y salto de Clase B a Clase A",
        desc: "Simula picos de Cr(VI) y tinte textil (DQO 1.370 · 850 Pt-Co), combina escudo químico + zona anóxica + Fenton AOP (•OH) con solo 10% del CAPEX de obra nueva (63% hormigón) e inspecciona 7 fallos reales de auditoría.",
        ask: "¿Cómo ampliar una PTAR industrial de 700 a 5.000 m³/d de Clase B a Clase A frente a tintes y metales pesados, y cuáles son los 7 fallos típicos de revisión de planos?",
      },
      ja: {
        badge: "工業団地 · 700 → 5,000 m³/日",
        title: "工業団地排水 700→5,000 m³/日 増強＆A基準高度化",
        desc: "六価クロム・染料高濃度ショック (COD 1,370 · 850 Pt-Co) に対し、化学前処理＋無酸素槽＋フェントンAOP (•OH) で新設投資（土木コンクリート63%）の約10%でA基準を達成し、図面照査の7大ミスも検証します。",
        ask: "染料や重金属ショックを含む工業団地排水を700から5,000 m³/日へ増強しA基準を達成する方法と、設計図書照査で見つかる7大ミスを教えてください。",
      },
      zh: {
        badge: "工业园区 · 700 → 5,000 m³/d",
        title: "工业园区 700 → 5,000 m³/d 扩容及 B → A 级提标改造",
        desc: "模拟电镀重金属与印染高色度冲击 (COD 1,370 · 850 Pt-Co)，结合物化屏障 + 缺氧脱氮 + 芬顿 AOP 仅用新建投资（土建占比 63%）的 10% 达标一级 A，并直击 7 大真实审图陷阱。",
        ask: "面对印染与重金属冲击，如何将 700 m³/d 工业园区污水厂扩容改造至 5,000 m³/d 一级 A？工程审图最常抓出哪 7 个致命错误？",
      },
      ar: {
        badge: "منطقة صناعية · 700 → 5,000 m³/d",
        title: "توسعة محطة صناعية من 700 إلى 5,000 m³/d والارتقاء من الفئة B إلى الفئة A",
        desc: "حاكِ ذروات الكروم سداسي التكافؤ Cr(VI) والأصباغ النسيجية (COD 1,370 · 850 Pt-Co)، واجمع بين الدرع الكيميائي والمنطقة اللاأكسجينية وأكسدة فنتون المتقدمة Fenton AOP (•OH) بتكلفة رأسمالية لا تتجاوز 10% من إنشاء محطة جديدة (63% خرسانة)، وافحص 7 أخطاء تدقيق حقيقية.",
        ask: "كيف يمكن توسعة محطة معالجة صناعية من 700 إلى 5,000 m³/d والانتقال من الفئة B إلى الفئة A في ظل وجود الأصباغ والمعادن الثقيلة، وما هي الأخطاء السبعة الشائعة في مراجعة المخططات؟",
      },
    },
    "chlorine_ct_dosing_lab.html": {
      vi: {
        badge: "Khử trùng & Toán thi · CT (T₁₀) + Chu kỳ",
        title: "Khử trùng Clo CT (T₁₀) & Bẫy châm Javen / Clorin theo chu kỳ",
        desc: "Theo dõi hệ số vách hướng dòng T₁₀ (0,70 zích-zắc so với 0,15 bể trống gây dòng tắt), bóc tách bẫy pha Clorin 65% kết hợp bơm 30 phút chạy/nghỉ (sốc quá liều gấp 3 lần!) và lỗi tính bể tiếp xúc SBR theo lưu lượng trung bình.",
        ask: "Vì sao hệ số vách hướng dòng T10/HRT quyết định hiệu quả khử trùng Clo CT, và làm sao tránh bẫy quá liều gấp 3 lần khi chạy bơm định lượng 30 phút chạy / 30 phút nghỉ?",
      },
      es: {
        badge: "Desinfección y Examen · CT (T₁₀) + Ciclo",
        title: "Desinfección con Cloro CT (T₁₀) y dosificación cíclica HTH / Javen",
        desc: "Visualiza el tiempo hidráulico T₁₀ con bafles serpentinos frente al cortocircuito (BF 0,70 vs. 0,15), el error de sobredosis 3× por temporizador de 30 min ON/OFF, la descarga pico en decantación SBR y el cálculo con hipoclorito al 12,5%.",
        ask: "¿Por qué el factor de bafles T10/HRT controla el CT de desinfección y cómo evitar el error de sobredosis 3x en temporizadores de 30 min ON / 30 min OFF?",
      },
      ja: {
        badge: "塩素消毒・試験計算 · CT (T₁₀) + 間欠運転",
        title: "塩素接触CT (T₁₀) と次亜塩素酸・サラシ粉の間欠注入の罠",
        desc: "迂流バッフルによるT₁₀向上（BF 0.70対0.15の短絡流）を可視化し、65%サラシ粉＋30分運転/停止タイマーによる3倍過剰注入ミスやSBR急排流出リスク、12.5%次亜塩素酸ソーダの注入量換算を体験できます。",
        ask: "塩素消毒CTで整流係数T10/HRTが重要となる理由と、30分ON/30分OFFタイマー運転で3倍過剰注入を防ぐ計算方法を教えてください。",
      },
      zh: {
        badge: "氯消毒与工艺计算 · CT (T₁₀) + 周期",
        title: "氯消毒接触 CT (T₁₀) 与次氯酸钠/漂粉精间歇加药陷阱",
        desc: "对比折流接触池 (BF 0.70) 与无隔墙短流死角 (BF 0.15) 的真实 T₁₀ 滞留时间，揭秘 65% 漂粉精叠加 30 分钟开/停泵造成的 3 倍过量投加陷阱、SBR 滗水峰值冲击与 12.5% 药液换算。",
        ask: "为什么折流系数 T10/HRT 决定氯消毒 CT 值，如何避免 30 分钟开/停泵导致 3 倍过量投加？",
      },
      ar: {
        badge: "التطهير والاختبار · قيمة CT (T₁₀) والجرعات الدورية",
        title: "التطهير بالكلور CT (T₁₀) والجرعات الدورية بهيبوكلوريت الكالسيوم HTH / الصوديوم",
        desc: "تصوّر زمن المكث الهيدروليكي T₁₀ مع الألواح التوجيهية المتعرجة مقابل قصر الدائرة الهيدروليكية (معامل الحواجز 0.70 مقابل 0.15)، وخطأ الجرعة الزائدة 3× الناتج عن مؤقت التشغيل/الإيقاف 30 دقيقة، وتفريغ الذروة عند التصريف في SBR، وحسابات هيبوكلوريت الصوديوم 12.5%.",
        ask: "لماذا يتحكم معامل الحواجز T₁₀/HRT في قيمة CT للتطهير، وكيف يمكن تجنب خطأ الجرعة الزائدة 3× في مؤقتات التشغيل 30 دقيقة / الإيقاف 30 دقيقة؟",
      },
    },
    "tank_tetris_retrofit_lab.html": {
      vi: {
        badge: "Hồ sơ cải tạo thực tế · 0 m² đất mở rộng",
        title: "\"Tank Tetris\": Cải tạo trạm ngầm 60 → 100 m³/ngày (0 m² đất)",
        desc: "Ghép Aerotank cũ 9,6 m³ và bể lắng 4 m³ thành ngăn Thiếu khí 13,6 m³, rồi lắp ghép thêm module MBBR inox SUS304 24 m³ để nâng gấp đôi công suất khách sạn & tiệc cưới 1.500 khách mà không cần đào đất — kèm cơ cấu 47% CAPEX bồn inox.",
        ask: "Làm sao nâng gấp đôi công suất trạm ngầm chật hẹp từ 60 lên 100 m³/ngày bằng cách xếp hình bể cũ (Tank Tetris) + lắp module inox SUS304 MBBR khi không còn đất mở rộng?",
      },
      es: {
        badge: "Caso real de rehabilitación · 0 m² terreno",
        title: "\"Tank Tetris\": Ampliación subterránea 60 → 100 m³/d sin terreno",
        desc: "Fusiona un reactor antiguo de 9,6 m³ y un clarificador de 4 m³ en 13,6 m³ anóxicos, y acopla un MBBR modular SUS304 de 24 m³ para duplicar la capacidad sin excavación — incluye el desglose del 47% en tanque modular y la alternativa MBR.",
        ask: "¿Cómo duplicar una PTAR subterránea de 60 a 100 m³/d mediante reasignación de tanques existentes y MBBR modular SUS304 con cero terreno extra?",
      },
      ja: {
        badge: "実案件レトロフィット · 増設用地 0 m²",
        title: "「タンクトリクス」60→100 m³/日 地下処理場の用地ゼロ改修",
        desc: "既存の9.6 m³曝気槽と4 m³沈殿池を13.6 m³無酸素槽へ統合し、掘削不要の24 m³SUS304製MBBRモジュールを連結してホテル宴会排水の倍増に対応。改修CAPEXの47%内訳とMBR案も比較できます。",
        ask: "拡張用地ゼロの狭小地下処理場（60→100 m³/日）を既設槽の統合転用とボルト組立SUS304 MBBRで倍増させる設計ポイントを教えてください。",
      },
      zh: {
        badge: "真实工程改造 · 零扩建用地",
        title: "“池容拼图重组”：60 → 100 m³/d 地下污水站零扩建改造",
        desc: "将原 9.6 m³ 曝气池与 4 m³ 沉淀池合并为 13.6 m³ 缺氧区，并拼装 24 m³ SUS304 不锈钢 MBBR 模块，无需开挖即可使酒店宴会污水处理能力翻倍——同步解析 47% 模块池体 CAPEX 占比与 MBR 备选方案。",
        ask: "在零扩建用地的地下室内，如何通过利旧池容重组（Tank Tetris）与拼装 SUS304 MBBR 将 60 m³/d 污水站翻倍改造至 100 m³/d？",
      },
      ar: {
        badge: "دراسة حالة لإعادة التأهيل · 0 m² مساحة إضافية",
        title: "«تتريس الأحواض» (Tank Tetris): توسعة محطة تحت الأرض من 60 إلى 100 m³/d دون أرض إضافية",
        desc: "ادمج مفاعلاً قديماً بحجم 9.6 m³ وحوض ترسيب بحجم 4 m³ في حوض لاأكسجيني بحجم 13.6 m³، وأضف وحدة MBBR معيارية من الفولاذ المقاوم للصدأ SUS304 بحجم 24 m³ لمضاعفة السعة دون حفر — مع تفصيل نسبة 47% لتكلفة الخزان المعياري وبديل المفاعل الغشائي MBR.",
        ask: "كيف يمكن مضاعفة سعة محطة تحت الأرض من 60 إلى 100 m³/d عبر إعادة تخصيص الأحواض القائمة وإضافة MBBR معياري من SUS304 دون الحاجة إلى مساحة أرض إضافية؟",
      },
    },
    "custom_process_builder.html": {
      vi: {
        badge: "Công cụ thiết kế VIP · AI dựng sơ đồ công nghệ",
        title: "Bộ dựng sơ đồ công nghệ tự động (tính bể và xuất BOD PDF)",
        desc: "Nhập thông số nước thải bằng tiếng Việt hoặc tiếng Anh để AI dựng sơ đồ PFD và bản vẽ CAD 2D/3D tương tác. Tự động tính thể tích bể, công suất thổi khí, kiểm tra bẫy kiềm 7,14, SiO₂ và xuất hồ sơ BOD 1 trang.",
        ask: "Khi thiết kế mới trạm xử lý nước thải, làm sao chọn đúng công nghệ MBBR, MBR, SBR hay UASB kết hợp A/O?",
      },
      es: {
        badge: "Herramienta VIP · Flujo de proceso con IA",
        title: "Constructor paramétrico de plantas (cálculo y PDF BOD)",
        desc: "Describe los parámetros del agua residual para generar un diagrama PFD y planos CAD 2D/3D interactivos. Calcula volúmenes, potencia de sopladores, trampas de alcalinidad 7.14 o SiO₂ y exporta un BOD en PDF.",
        ask: "¿Cómo seleccionar entre MBBR, MBR, SBR y UASB+A/O al diseñar una planta de tratamiento nueva?",
      },
      ja: {
        badge: "VIP 設計ツール · AI フロー自動生成",
        title: "パラメトリック処理フロー生成（概略設計・BOD PDF出力）",
        desc: "原水条件を入力すると、60fpsのPFDフローと2D/3D CAD図面を自動生成します。槽容量・ブロワ電力・7.14アルカリ度やSiO₂リスクを即時計算し、1ページの設計基礎書(BOD)をPDF出力できます。",
        ask: "新規排水処理プラントでMBBR・MBR・SBR・UASB+A/Oをどのように選定すべきですか？",
      },
      zh: {
        badge: "VIP 设计工具 · AI 自动工艺选型",
        title: "参数化水厂工艺流程生成器（池容计算与 BOD PDF）",
        desc: "输入进水水质与规模，AI 自动生成 60fps 工艺流程图 (PFD) 及 2D/3D 交互 CAD 图纸。实时校核池容、鼓风机功率、7.14 碱度与 SiO₂ 结垢风险，并一键导出 1 页概念设计 PDF。",
        ask: "新建污水处理厂时，如何在 MBBR、MBR、SBR 与 UASB+A/O 之间做出合理选型？",
      },
      ar: {
        badge: "أداة VIP · مخطط العمليات بالذكاء الاصطناعي",
        title: "منشئ المحطات البارامتري (الحسابات التصميمية ووثيقة BOD بصيغة PDF)",
        desc: "أدخل خصائص مياه الصرف الصحي لتوليد مخطط تدفق العمليات PFD ومخططات CAD 2D/3D تفاعلية. يحسب الأحجام، وقدرة نافخات الهواء، وفخاخ القلوية 7.14 أو السيليكا SiO₂، ويصدّر وثيقة أساس التصميم BOD بصيغة PDF.",
        ask: "كيف نختار بين أنظمة MBBR وMBR وSBR وUASB+A/O عند تصميم محطة معالجة جديدة؟",
      },
    },
  };

  // ── 3. Lazy-Loaded Engineering Phrase Packs (assets/i18n/{vi,es,ja,zh,ar}.json) ──
  const PACK_VER = "20261227-30labs-v2";
  const SIM_GLOSSARY = {};
  const PACK_PROMISES = {};
  let clearCanvasTxCache = null;

  function getPackUrl(lang) {
    const base = location.pathname.includes("/simulations/") ? "../assets/i18n/" : "assets/i18n/";
    return `${base}${lang}.json?v=${PACK_VER}`;
  }

  function loadGlossaryPack(lang) {
    if (!lang || lang === "en" || SIM_GLOSSARY[lang] || location.protocol === "file:") {
      return Promise.resolve(SIM_GLOSSARY[lang] || null);
    }
    if (PACK_PROMISES[lang]) return PACK_PROMISES[lang];
    PACK_PROMISES[lang] = fetch(getPackUrl(lang))
      .then((res) => (res.ok ? res.json() : null))
      .then((raw) => {
        if (!Array.isArray(raw)) return null;
        SIM_GLOSSARY[lang] = raw.map(([pat, flags, rep]) => [new RegExp(pat, flags || ""), rep]);
        if (typeof clearCanvasTxCache === "function") clearCanvasTxCache();
        if (currentLang === lang && location.pathname.includes("/simulations/")) {
          translateSimPage(lang);
        }
        return SIM_GLOSSARY[lang];
      })
      .catch(() => null);
    return PACK_PROMISES[lang];
  }

  const SWITCHER_STYLE = `
    .wt-lang-bar {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #071322;
      border: 1px solid #1a3550;
      border-radius: 999px;
      padding: 3px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    }
    .wt-lang-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      border-radius: 999px;
      background: #050d17;
      padding: 2px;
    }
    .wt-lang-opt {
      position: relative;
      z-index: 2;
      border: none;
      background: transparent;
      color: #8fb1cc;
      font-size: 11.5px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      cursor: pointer;
      transition: color 0.16s ease;
      font-family: inherit;
    }
    .wt-lang-opt.active {
      color: #04101d;
    }
    .wt-lang-slider {
      position: absolute;
      z-index: 1;
      top: 2px;
      bottom: 2px;
      left: 2px;
      width: calc(50% - 2px);
      border-radius: 999px;
      background: linear-gradient(135deg, #38bdf8 0%, #10b981 100%);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease;
    }
    .wt-lang-pill[data-pos="vi"] .wt-lang-slider {
      transform: translateX(100%);
    }
    .wt-lang-pill[data-pos="other"] .wt-lang-slider {
      opacity: 0;
    }
    .wt-lang-more {
      background: #0a1829;
      color: #93c5fd;
      border: 1px solid #1e3f5e;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 8px;
      cursor: pointer;
      outline: none;
      font-family: inherit;
    }
    .wt-lang-more:hover,
    .wt-lang-more.active {
      border-color: #38bdf8;
      color: #fff;
    }
    /* Unified edge-to-edge fixed top header bar injected into simulations/*.html (hidden in ?capture=1) */
    body.wt-has-sim-topbar:not(.capture-mode) {
      box-sizing: border-box !important;
      padding-top: var(--wt-topbar-h, 54px) !important;
    }
    #wt-sim-topbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      min-height: 48px;
      z-index: 9990;
      background: rgba(5, 13, 23, 0.95);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid #1a3550;
      padding: 6px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px 10px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      box-sizing: border-box;
      transition: right 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      container-type: inline-size;
      container-name: simbar;
    }
    @container simbar (max-width: 1080px) {
      .wt-sim-yt-btn,
      .wt-audio-vol {
        display: none !important;
      }
    }
    @container simbar (max-width: 820px) {
      .wt-sim-brand,
      .wt-audio-name {
        display: none !important;
      }
    }
    @container simbar (max-width: 680px) {
      .wt-sim-nav-btn-ai {
        display: none !important;
      }
    }
    @media (min-width: 960px) {
      body.wt-chat-open #wt-sim-topbar {
        right: var(--wt-chat-w, 400px);
      }
      body.wt-chat-open #wt-sim-topbar .wt-sim-nav-btn-ai {
        display: none !important;
      }
    }
    body.capture-mode #wt-sim-topbar {
      display: none !important;
    }
    .wt-sim-nav-left {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .wt-sim-back-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 11px;
      border-radius: 8px;
      background: #0a1829;
      border: 1px solid #1f4062;
      color: #7dd3fc;
      font-size: 12.5px;
      font-weight: 800;
      text-decoration: none;
      white-space: nowrap;
      transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
    }
    .wt-sim-back-btn:hover {
      border-color: #38bdf8;
      background: #0f253d;
      color: #fff;
    }
    .wt-sim-brand {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 13px;
      font-weight: 800;
      color: #eaf4fc;
      white-space: nowrap;
    }
    .wt-sim-brand-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 8px #10b981;
    }
    .wt-sim-nav-right {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .wt-sim-nav-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 11px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid #1a3550;
      background: #0a1829;
      color: #eaf4fc;
      font-family: inherit;
      white-space: nowrap;
    }
    .wt-sim-nav-btn:hover {
      border-color: #38bdf8;
    }
    .wt-sim-nav-btn-ai {
      background: rgba(56, 189, 248, 0.15);
      border-color: rgba(56, 189, 248, 0.45);
      color: #7dd3fc;
    }
    .wt-sim-nav-btn-ai:hover {
      background: rgba(56, 189, 248, 0.28);
      color: #fff;
    }
    /* Hide duplicate back-link brand pill inside sim HUD when unified topbar is active */
    body:not(.capture-mode) .hud-top .brand-pill {
      display: none !important;
    }
    /* Offset fixed overlay HUDs (e.g., Three.js 3D cutaway) cleanly below the unified topbar */
    body.wt-has-sim-topbar:not(.capture-mode) > .hud-top {
      top: calc(var(--wt-topbar-h, 54px) + 10px);
    }
    @media (min-width: 960px) {
      body.wt-has-sim-topbar.wt-chat-open:not(.capture-mode) > .hud-top,
      body.wt-has-sim-topbar.wt-chat-open:not(.capture-mode) > .hud-bottom {
        right: calc(var(--wt-chat-w, 400px) + 16px);
      }
    }
    @media (max-width: 680px) {
      .wt-sim-brand,
      .wt-sim-yt-btn {
        display: none;
      }
      #wt-sim-topbar {
        padding: 6px 10px;
      }
    }
    html[lang="vi"],
    html[lang="vi"] body,
    html[lang="vi"] button,
    html[lang="vi"] input,
    html[lang="vi"] select,
    html[lang="vi"] textarea,
    html[lang="es"],
    html[lang="es"] body,
    html[lang="es"] button,
    html[lang="es"] input,
    html[lang="es"] select,
    html[lang="es"] textarea {
      font-family: "Be Vietnam Pro", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
    }
    html[lang="ja"],
    html[lang="ja"] body,
    html[lang="ja"] button,
    html[lang="ja"] input,
    html[lang="ja"] select,
    html[lang="ja"] textarea {
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", sans-serif;
    }
    html[lang="zh"],
    html[lang="zh"] body,
    html[lang="zh"] button,
    html[lang="zh"] input,
    html[lang="zh"] select,
    html[lang="zh"] textarea {
      font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
    }
    html[lang="ar"],
    html[lang="ar"] body,
    html[lang="ar"] button,
    html[lang="ar"] input,
    html[lang="ar"] select,
    html[lang="ar"] textarea {
      font-family: "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif;
    }
    html[lang="ar"] .hero h1,
    html[lang="ar"] .hero-sub,
    html[lang="ar"] .card h3,
    html[lang="ar"] .card p,
    html[lang="ar"] .wt-msg-bubble,
    html[lang="ar"] .wt-chat-msg,
    html[lang="ar"] .wt-diablo-ans,
    html[lang="ar"] .wt-vip-card {
      direction: rtl;
      unicode-bidi: plaintext;
    }
    /* Language switch confirmation modal (when chat session has messages) */
    #wt-lang-confirm-backdrop {
      position: fixed;
      inset: 0;
      z-index: 10200;
      background: rgba(2, 8, 17, 0.72);
      backdrop-filter: blur(5px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    }
    #wt-lang-confirm-card {
      width: min(440px, 100%);
      background: var(--bg-elev, #081526);
      border: 1px solid var(--border-hi, #2b547c);
      border-radius: 15px;
      padding: 18px 20px;
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
      color: var(--fg, #eaf4fc);
    }
    #wt-lang-confirm-card h3 {
      font-size: 16px;
      font-weight: 800;
      color: var(--fg, #eaf4fc);
      margin-bottom: 8px;
    }
    #wt-lang-confirm-card p {
      font-size: 13px;
      line-height: 1.55;
      color: var(--muted, #8fb1cc);
      margin-bottom: 16px;
    }
    .wt-lc-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
    .wt-lc-btn {
      padding: 8px 14px;
      border-radius: 9px;
      font-size: 12.5px;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      border: 1px solid var(--border, #1a3550);
      background: var(--card, #0a1829);
      color: var(--fg, #eaf4fc);
    }
    .wt-lc-btn:hover { border-color: var(--primary, #38bdf8); }
    .wt-lc-btn.primary {
      background: var(--primary, #38bdf8);
      border-color: var(--primary, #38bdf8);
      color: var(--on-primary, #04101d);
    }
  `;

  function createSwitcherWidget(extraClass) {
    const wrap = document.createElement("div");
    wrap.className = `wt-lang-bar ${extraClass || ""}`.trim();
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Language selector");

    const pos = currentLang === "en" ? "en" : currentLang === "vi" ? "vi" : "other";
    const moreLbl = currentLang === "vi" ? "🌐 Thêm" : "🌐 More";
    wrap.innerHTML = `
      <div class="wt-lang-pill" data-pos="${pos}">
        <span class="wt-lang-slider"></span>
        <button type="button" class="wt-lang-opt ${currentLang === "en" ? "active" : ""}" data-lang="en">EN</button>
        <button type="button" class="wt-lang-opt ${currentLang === "vi" ? "active" : ""}" data-lang="vi">VI</button>
      </div>
      <select class="wt-lang-more ${pos === "other" ? "active" : ""}" aria-label="More languages">
        <option value="" ${pos !== "other" ? "selected" : ""}>${moreLbl}</option>
        <option value="es" ${currentLang === "es" ? "selected" : ""}>🇪🇸 ES</option>
        <option value="ja" ${currentLang === "ja" ? "selected" : ""}>🇯🇵 JA</option>
        <option value="zh" ${currentLang === "zh" ? "selected" : ""}>🇨🇳 ZH</option>
        <option value="ar" ${currentLang === "ar" ? "selected" : ""}>🇸🇦 AR</option>
      </select>
    `;

    wrap.querySelectorAll(".wt-lang-opt").forEach((btn) => {
      btn.addEventListener("click", () => requestLangSwitch(btn.dataset.lang));
    });
    const sel = wrap.querySelector(".wt-lang-more");
    sel.addEventListener("change", () => {
      if (sel.value) requestLangSwitch(sel.value);
    });
    return wrap;
  }

  function getActiveChatApi() {
    if (window.WaterTechChat) return window.WaterTechChat;
    try {
      if (window.top && window.top !== window && window.top.WaterTechChat) {
        return window.top.WaterTechChat;
      }
    } catch (_) {}
    return null;
  }

  function requestLangSwitch(nextLang) {
    if (!SUPPORTED.includes(nextLang) || nextLang === currentLang) return;
    const chatApi = getActiveChatApi();
    const hasChat = chatApi && typeof chatApi.hasMessages === "function" && chatApi.hasMessages();
    if (!hasChat) {
      setLang(nextLang);
      return;
    }

    // Revert dropdown/pill visually until user confirms
    syncAllSwitchers();

    const old = document.getElementById("wt-lang-confirm-backdrop");
    if (old) old.remove();

    const isFromVi = currentLang === "vi";
    const isToVi = nextLang === "vi";
    const copy = isFromVi
      ? {
          title: "Đổi ngôn ngữ & Tạo phiên chat mới?",
          body: "Bạn đang có cuộc trò chuyện bằng Tiếng Việt (tham chiếu TCVN / QCVN). Khi chuyển sang ngôn ngữ khác, hệ thống quy chuẩn Việt Nam không còn áp dụng — xác nhận đổi ngôn ngữ và mở phiên chat mới? (Phiên cũ của VIP vẫn được lưu trong Lịch sử 🕘)",
          cancel: "Giữ Tiếng Việt",
          ok: "Đổi & Tạo chat mới",
        }
      : isToVi
      ? {
          title: "Switch to Vietnamese & Start New Chat?",
          body: "Switching to Vietnamese updates the AI Tutor to Vietnam standards (TCVN / QCVN) and starts a new chat session so standards don't mix. Continue? (VIP sessions stay saved in History 🕘)",
          cancel: "Cancel",
          ok: "Switch & New Chat",
        }
      : {
          title: "Switch Language & Start New Chat?",
          body: "Switching languages updates the AI Tutor language & standards context and starts a fresh chat session. Continue? (VIP sessions remain saved in History 🕘)",
          cancel: "Cancel",
          ok: "Switch & New Chat",
        };

    const bd = document.createElement("div");
    bd.id = "wt-lang-confirm-backdrop";
    bd.innerHTML = `
      <div id="wt-lang-confirm-card" role="dialog" aria-modal="true" aria-labelledby="wt-lc-title">
        <h3 id="wt-lc-title">${copy.title}</h3>
        <p>${copy.body}</p>
        <div class="wt-lc-actions">
          <button type="button" class="wt-lc-btn" id="wt-lc-cancel">${copy.cancel}</button>
          <button type="button" class="wt-lc-btn primary" id="wt-lc-ok">${copy.ok}</button>
        </div>
      </div>
    `;

    const closeModal = () => {
      bd.remove();
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onEsc);
    bd.addEventListener("click", (e) => {
      if (e.target === bd) closeModal();
    });
    bd.querySelector("#wt-lc-cancel").addEventListener("click", closeModal);
    bd.querySelector("#wt-lc-ok").addEventListener("click", () => {
      closeModal();
      setLang(nextLang);
      if (chatApi && typeof chatApi.newSession === "function") {
        chatApi.newSession(false);
      }
    });

    document.body.appendChild(bd);
  }

  function syncAllSwitchers() {
    const pos = currentLang === "en" ? "en" : currentLang === "vi" ? "vi" : "other";
    const moreLbl = currentLang === "vi" ? "🌐 Thêm" : "🌐 More";
    document.querySelectorAll(".wt-lang-bar").forEach((bar) => {
      const pill = bar.querySelector(".wt-lang-pill");
      if (pill) pill.setAttribute("data-pos", pos);
      bar.querySelectorAll(".wt-lang-opt").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
      });
      const sel = bar.querySelector(".wt-lang-more");
      if (sel) {
        sel.classList.toggle("active", pos === "other");
        const firstOpt = sel.querySelector('option[value=""]');
        if (firstOpt) firstOpt.textContent = moreLbl;
        sel.value = pos === "other" ? currentLang : "";
      }
    });
  }

  function translateIndexPage(lang) {
    const t = UI_TEXT[lang] || UI_TEXT.en;
    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== undefined) el.textContent = val;
    };

    set(".brand-count", t.labsCount);
    const search = document.getElementById("lab-search");
    if (search) search.placeholder = t.searchPlaceholder;
    set("#topbar-ai-btn", t.askAiTutor);
    set(".hero h1", t.heroTitle);
    set(".hero-sub", t.heroSub);
    set(".paths-label", t.startHere);

    const pathMap = [
      ["exam", t.pathExamTitle, t.pathExamCount, t.pathExamDesc],
      ["reuse", t.pathReuseTitle, t.pathReuseCount, t.pathReuseDesc],
      ["design", t.pathDesignTitle, t.pathDesignCount, t.pathDesignDesc],
    ];
    pathMap.forEach(([key, title, count, desc]) => {
      const card = document.querySelector(`.path-card[data-path="${key}"]`);
      if (!card) return;
      const titleEl = card.querySelector(".path-title");
      const descEl = card.querySelector(".path-desc");
      if (titleEl) titleEl.innerHTML = `${title} <span>${count}</span>`;
      if (descEl) descEl.textContent = desc;
    });

    const tabLabels = {
      all: t.tabAll,
      hydraulics: t.tabHydraulics,
      biology: t.tabBiology,
      reuse: t.tabReuse,
      plant: t.tabPlant,
      exam: t.tabExam,
    };
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const cat = btn.dataset.cat;
      const cnt = btn.querySelector(".tab-count")?.textContent || "";
      if (tabLabels[cat]) {
        btn.innerHTML = `${tabLabels[cat]} <span class="tab-count">${cnt}</span>`;
      }
    });

    // Translate all 20 lab cards (preserving original English in dataset)
    document.querySelectorAll("#lab-grid .card").forEach((card) => {
      const link = card.querySelector("h2 a");
      const desc = card.querySelector("p");
      const launch = card.querySelector(".card-launch");
      const askBtn = card.querySelector(".card-ask");
      const flagPill = card.querySelector(".pill-flagship");
      const topicPill = card.querySelector(".pill:not(.pill-flagship)");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const fname = href.split("/").pop();

      if (!card.dataset.origTitle) {
        card.dataset.origTitle = link.textContent;
        card.dataset.origDesc = desc ? desc.textContent : "";
        card.dataset.origLaunch = launch ? launch.textContent : "";
        card.dataset.origAsk = askBtn ? askBtn.getAttribute("data-ask") || "" : "";
        card.dataset.origBadge = topicPill ? topicPill.textContent : "";
      }

      if (flagPill) flagPill.textContent = t.flagship;
      if (askBtn) askBtn.textContent = t.askAi;

      const loc = LAB_CARDS[fname]?.[lang];
      if (lang === "en" || !loc) {
        link.textContent = card.dataset.origTitle;
        if (desc) desc.textContent = card.dataset.origDesc;
        if (launch) launch.textContent = card.dataset.origLaunch;
        if (askBtn) askBtn.setAttribute("data-ask", card.dataset.origAsk);
        if (topicPill && card.dataset.origBadge) topicPill.textContent = card.dataset.origBadge;
      } else {
        link.textContent = loc.title;
        if (desc) desc.textContent = loc.desc;
        if (launch) launch.textContent = t.openLab;
        if (askBtn) askBtn.setAttribute("data-ask", loc.ask);
        if (topicPill) topicPill.textContent = loc.badge || card.dataset.origBadge;
      }
    });

    const emptyDiv = document.querySelector("#empty-state > div");
    if (emptyDiv) emptyDiv.textContent = t.emptyMsg;
    set("#reset-filters-btn", t.resetBtn);
    set("footer > span", t.footerCopy);
    document.querySelectorAll(".foot-links a").forEach((a) => {
      const h = a.getAttribute("href") || "";
      if (h.includes("youtube.com")) a.textContent = t.footerYt;
      else if (h.includes("privacy.html")) a.textContent = t.footerPrivacy;
    });

    // Refresh result count meta
    const total = document.querySelectorAll("#lab-grid .card").length;
    const shown = document.querySelectorAll("#lab-grid .card:not(.hidden)").length;
    set("#result-meta", t.showingMeta(shown, total));
  }

  function applyGlossaryToText(text, lang) {
    const rules = SIM_GLOSSARY[lang];
    if (!rules) return text;
    let out = text;
    for (const [re, rep] of rules) {
      out = out.replace(re, rep);
    }
    return out;
  }

  function translateSimPage(lang) {
    const fname = location.pathname.split("/").pop();
    const t = UI_TEXT[lang] || UI_TEXT.en;
    const loc = LAB_CARDS[fname]?.[lang];

    if (!document.documentElement.dataset.origTitle) {
      document.documentElement.dataset.origTitle = document.title;
    }
    document.title = lang === "en" || !loc ? document.documentElement.dataset.origTitle : `${loc.title} — WaterTech Explained`;

    const backTxt = document.querySelector(".back-txt");
    if (backTxt) backTxt.textContent = t.backWebLab;

    const simBackBtn = document.getElementById("wt-sim-back-btn");
    if (simBackBtn) simBackBtn.textContent = t.backHome || t.backWebLab.replace(/\s*·\s*$/, "");
    const simAiBtn = document.getElementById("wt-sim-ai-btn");
    if (simAiBtn) simAiBtn.textContent = t.askAiTutor;

    // Translate top <h1> (used by aerotank_ecosystem, monolithic_plant_v3, exam_math_intuition_lab, etc.)
    const h1 = document.querySelector("h1");
    if (h1 && !h1.closest("#wt-chat-drawer")) {
      if (!h1.dataset.origText) h1.dataset.origText = h1.textContent;
      h1.textContent = lang === "en" || !loc ? h1.dataset.origText : loc.title;
    }

    const capPill = document.getElementById("capPill");
    if (capPill) {
      if (!capPill.dataset.origText) capPill.dataset.origText = capPill.textContent;
      capPill.textContent = lang === "en" || !loc ? capPill.dataset.origText : loc.title.toUpperCase();
    }

    // Walk ALL visible text nodes in document.body (skipping scripts, styles, chat drawer, lang bar, and unified topbar)
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        const tag = p.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA") {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest("#wt-chat-drawer") || p.closest(".wt-lang-bar") || p.closest("#wt-sim-topbar") || p.closest("#wt-guided-stage")) {
          return NodeFilter.FILTER_REJECT;
        }
        const txt = node.nodeValue || "";
        if (!txt.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) textNodes.push(cur);

    textNodes.forEach((node) => {
      const raw = node.nodeValue || "";
      if (node._wtOrig === undefined) {
        node._wtOrig = raw;
      } else if (node._wtLast !== undefined && raw !== node._wtLast) {
        // Simulation JS dynamically updated this text node (e.g. live status/analysis) -> capture new English source
        node._wtOrig = raw;
      }
      const next = lang === "en" ? node._wtOrig : applyGlossaryToText(node._wtOrig, lang);
      if (next !== raw) {
        node.nodeValue = next;
      }
      node._wtLast = node.nodeValue;
    });

    // Translate placeholder text on inputs / textareas outside ignored chrome
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      if (el.closest("#wt-chat-drawer") || el.closest(".wt-lang-bar") || el.closest("#wt-sim-topbar")) return;
      if (el.dataset.wtOrigPh === undefined) el.dataset.wtOrigPh = el.getAttribute("placeholder") || "";
      const nextPh = lang === "en" ? el.dataset.wtOrigPh : applyGlossaryToText(el.dataset.wtOrigPh, lang);
      if (nextPh !== el.getAttribute("placeholder")) el.setAttribute("placeholder", nextPh);
    });

    // Show localized summary in #capMain on initial load if non-EN
    const capMain = document.getElementById("capMain");
    if (capMain && loc) {
      if (!capMain.dataset.origInit) capMain.dataset.origInit = capMain.textContent;
      if (lang === "en") {
        capMain.textContent = capMain.dataset.origInit;
      } else if (capMain.textContent === capMain.dataset.origInit || capMain.dataset.wtLocalized === "1") {
        capMain.textContent = loc.desc;
        capMain.dataset.wtLocalized = "1";
      }
    }

    // Observe dynamic DOM updates and translate all descendant text nodes synchronously (0 flicker)
    if (!window.__WT_SIM_OBS_INSTALLED__) {
      window.__WT_SIM_OBS_INSTALLED__ = true;
      const translateSingleNode = (node) => {
        if (!node || node.nodeType !== Node.TEXT_NODE) return;
        const p = node.parentElement;
        if (
          !p ||
          p.tagName === "SCRIPT" ||
          p.tagName === "STYLE" ||
          p.tagName === "NOSCRIPT" ||
          p.tagName === "TEXTAREA" ||
          p.closest("#wt-chat-drawer") ||
          p.closest(".wt-lang-bar") ||
          p.closest("#wt-sim-topbar")
        ) {
          return;
        }
        const raw = node.nodeValue || "";
        if (!raw.trim() || raw === node._wtLast) return;
        node._wtOrig = raw;
        const next = applyGlossaryToText(raw, currentLang);
        if (next !== raw) {
          node.nodeValue = next;
          node._wtLast = next;
        }
      };
      const translateSubtree = (rootEl) => {
        if (!rootEl || rootEl.nodeType !== Node.ELEMENT_NODE) return;
        if (
          rootEl.tagName === "SCRIPT" ||
          rootEl.tagName === "STYLE" ||
          rootEl.tagName === "TEXTAREA" ||
          rootEl.closest("#wt-chat-drawer") ||
          rootEl.closest(".wt-lang-bar") ||
          rootEl.closest("#wt-sim-topbar")
        ) {
          return;
        }
        const w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
        let tNode;
        while ((tNode = w.nextNode())) {
          translateSingleNode(tNode);
        }
      };
      const obs = new MutationObserver((mutations) => {
        if (currentLang === "en") return;
        for (const m of mutations) {
          if (m.type === "characterData") {
            translateSingleNode(m.target);
          } else if (m.type === "childList") {
            m.addedNodes.forEach((n) => {
              if (n.nodeType === Node.TEXT_NODE) translateSingleNode(n);
              else if (n.nodeType === Node.ELEMENT_NODE) translateSubtree(n);
            });
          }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  const LANG_FONT_CFG = {
    vi: {
      id: "wt-font-latin",
      href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap",
      stack: '"Be Vietnam Pro", "Segoe UI", sans-serif',
      marker: "Be Vietnam Pro",
    },
    es: {
      id: "wt-font-latin",
      href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap",
      stack: '"Be Vietnam Pro", "Segoe UI", sans-serif',
      marker: "Be Vietnam Pro",
    },
    ja: {
      id: "wt-font-ja",
      href: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap",
      stack: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", "Meiryo", sans-serif',
      marker: "Noto Sans JP",
    },
    zh: {
      id: "wt-font-zh",
      href: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;900&display=swap",
      stack: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
      marker: "Noto Sans SC",
    },
    ar: {
      id: "wt-font-ar",
      href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap",
      stack: '"Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif',
      marker: "Noto Sans Arabic",
    },
  };

  function ensureLangFont(lang) {
    if (location.protocol === "file:") return;
    const cfg = LANG_FONT_CFG[lang];
    if (!cfg || document.getElementById(cfg.id)) return;
    if (!document.getElementById("wt-font-preconnect")) {
      const pc1 = document.createElement("link");
      pc1.id = "wt-font-preconnect";
      pc1.rel = "preconnect";
      pc1.href = "https://fonts.googleapis.com";
      const pc2 = document.createElement("link");
      pc2.rel = "preconnect";
      pc2.href = "https://fonts.gstatic.com";
      pc2.crossOrigin = "anonymous";
      document.head.appendChild(pc1);
      document.head.appendChild(pc2);
    }
    const fl = document.createElement("link");
    fl.id = cfg.id;
    fl.rel = "stylesheet";
    fl.href = cfg.href;
    document.head.appendChild(fl);
  }

  function setLang(lang, opts) {
    if (!SUPPORTED.includes(lang)) return;
    const prevUnitSys = getUnitSystem(currentLang);
    currentLang = lang;
    localStorage.setItem("wt_lang", lang);
    document.documentElement.lang = lang;
    ensureLangFont(lang);
    loadGlossaryPack(lang);

    syncAllSwitchers();

    const isSim = location.pathname.includes("/simulations/");
    const isStudyPack = location.pathname.includes("study_pack");
    if (isSim) {
      translateSimPage(lang);
    } else if (!isStudyPack) {
      translateIndexPage(lang);
    }

    if (typeof window.__wtApplyNativeArOverlay === "function") {
      window.__wtApplyNativeArOverlay(lang);
    }

    const nextUnitSys = getUnitSystem(lang);
    document.documentElement.setAttribute("data-wt-units", nextUnitSys);

    window.dispatchEvent(new CustomEvent("watertech:langchange", { detail: { lang, ui: UI_TEXT[lang] || UI_TEXT.en } }));
    if (nextUnitSys !== prevUnitSys || getUnitPref() === "auto") {
      window.dispatchEvent(new CustomEvent("watertech:unitchange", { detail: { pref: getUnitPref(), system: nextUnitSys, lang } }));
    }

    // Live propagation: Parent (index.html / Android App Shell) → open #lab-iframe
    if (!(opts && opts.fromParent) && !(opts && opts.fromChild)) {
      try {
        const ifr = document.getElementById("lab-iframe");
        const ov = document.getElementById("lab-stage-overlay");
        const hasOpenFrame = Boolean(
          ifr &&
          ifr.contentWindow &&
          ifr.contentWindow !== window &&
          ((ov && ov.classList.contains("open")) || (ifr.getAttribute("src") && ifr.getAttribute("src") !== "about:blank"))
        );
        if (hasOpenFrame) {
          const cw = ifr.contentWindow;
          if (cw.WaterTechI18n && typeof cw.WaterTechI18n.setLang === "function") {
            cw.WaterTechI18n.setLang(lang, { fromParent: true });
          } else {
            cw.dispatchEvent(new CustomEvent("watertech:langchange", { detail: { lang, ui: UI_TEXT[lang] || UI_TEXT.en } }));
            cw.dispatchEvent(new CustomEvent("watertech:unitchange", { detail: { pref: getUnitPref(), system: nextUnitSys, lang } }));
          }
        }
      } catch (_) {}
    }

    // Live reverse sync: Same-origin iframe (e.g. Study Pack dropdown) → Parent shell
    if (!(opts && opts.fromParent) && !(opts && opts.fromChild)) {
      try {
        if (window.top && window.top !== window && window.top.WaterTechI18n && typeof window.top.WaterTechI18n.setLang === "function") {
          if (window.top.WaterTechI18n.getLang() !== lang) {
            window.top.WaterTechI18n.setLang(lang, { fromChild: true });
          }
        }
      } catch (_) {}
    }
  }

  function mountSimTopbar() {
    if (document.getElementById("wt-sim-topbar")) return;
    const bar = document.createElement("header");
    bar.id = "wt-sim-topbar";
    bar.setAttribute("aria-label", "WaterTech Lab Navigation");
    bar.innerHTML = `
      <div class="wt-sim-nav-left">
        <a class="wt-sim-back-btn" id="wt-sim-back-btn" href="../index.html">← All Labs</a>
        <span class="wt-sim-brand"><span class="wt-sim-brand-dot"></span>WaterTech Explained</span>
      </div>
      <div class="wt-sim-nav-right">
        <div id="wt-sim-theme-slot"></div>
        <div id="wt-sim-audio-slot"></div>
        <div id="wt-sim-lang-slot"></div>
        <a class="wt-sim-nav-btn wt-sim-yt-btn" href="https://www.youtube.com/@WaterTechExplained" target="_blank" rel="noopener">YouTube ↗</a>
        <button class="wt-sim-nav-btn wt-sim-nav-btn-ai" id="wt-sim-ai-btn" type="button">Ask AI Tutor</button>
      </div>
    `;
    bar.querySelector("#wt-sim-lang-slot").appendChild(createSwitcherWidget(""));
    bar.querySelector("#wt-sim-ai-btn").addEventListener("click", () => {
      if (window.WaterTechChat) window.WaterTechChat.toggle();
    });
    document.body.classList.add("wt-has-sim-topbar");
    document.body.insertBefore(bar, document.body.firstChild);

    const syncTopbarH = () => {
      const h = Math.ceil(bar.getBoundingClientRect().height || 52);
      if (h > 0) document.documentElement.style.setProperty("--wt-topbar-h", `${h}px`);
    };
    syncTopbarH();
    requestAnimationFrame(syncTopbarH);
    if (typeof ResizeObserver !== "undefined") {
      let roRaf = 0;
      new ResizeObserver(() => {
        if (roRaf) return;
        roRaf = requestAnimationFrame(() => {
          roRaf = 0;
          syncTopbarH();
        });
      }).observe(bar);
    } else {
      window.addEventListener("resize", syncTopbarH);
    }

    if (!window.WaterTechAudio && !document.querySelector('script[src*="focus_audio.js"]')) {
      const s = document.createElement("script");
      s.src = "../assets/focus_audio.js?v=11";
      s.defer = true;
      document.body.appendChild(s);
    }
  }

  function installCanvasTranslator() {
    if (window.__WT_CANVAS_I18N_INSTALLED__) return;
    window.__WT_CANVAS_I18N_INSTALLED__ = true;
    const proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
    if (!proto) return;

    const origFill = proto.fillText;
    const origStroke = proto.strokeText;
    const origMeasure = proto.measureText;
    const cache = new Map();
    const fontCache = new Map();
    const hitStore = new WeakMap();
    const hitMeta = new WeakMap();
    window.__WT_CANVAS_HITS__ = hitStore;
    clearCanvasTxCache = () => cache.clear();

    function tx(raw) {
      if (currentLang === "en" || typeof raw !== "string" || raw.length < 3) return raw;
      if (!SIM_GLOSSARY[currentLang]) return raw;
      const key = `${currentLang}|${raw}`;
      if (cache.has(key)) return cache.get(key);
      const out = applyGlossaryToText(raw, currentLang);
      if (cache.size > 1500) cache.clear();
      cache.set(key, out);
      return out;
    }

    function normalizeLangFont(ctx) {
      const cfg = LANG_FONT_CFG[currentLang];
      if (!cfg) return;
      const f = ctx.font;
      if (!f || f.includes(cfg.marker)) return;
      const ck = `${currentLang}|${f}`;
      let mapped = fontCache.get(ck);
      if (!mapped) {
        const m = f.match(/^(.*?\b\d+(?:\.\d+)?(?:px|pt|em|rem)\s*(?:\/\s*[\d.]+(?:px|pt|em|rem|%)?)?\s+)(.+)$/i);
        mapped = m ? `${m[1]}${cfg.stack}` : f;
        if (fontCache.size > 400) fontCache.clear();
        fontCache.set(ck, mapped);
      }
      if (mapped !== f) ctx.font = mapped;
    }

    function recordHit(ctx, raw, disp, x, y) {
      const cv = ctx.canvas;
      if (!cv || !cv.width || !cv.height) return;
      const s = disp.trim();
      if (!s || s.length < 2) return;
      const now = performance.now();
      let meta = hitMeta.get(cv);
      if (!meta) {
        meta = { recUntil: 0, nextRec: 0 };
        hitMeta.set(cv, meta);
      }
      let arr = hitStore.get(cv);
      if (!arr || now >= meta.nextRec) {
        arr = [];
        hitStore.set(cv, arr);
        meta.recUntil = now + 26;
        meta.nextRec = now + 180;
      } else if (now > meta.recUntil || arr.length > 220) {
        return;
      }
      if (typeof ctx.getTransform !== "function") return;
      const m = ctx.getTransform();
      const px = m.a * x + m.c * y + m.e;
      const py = m.b * x + m.d * y + m.f;
      const sx = Math.hypot(m.a, m.b) || 1;
      const sy = Math.hypot(m.c, m.d) || 1;
      const fm = (ctx.font || "").match(/(\d+(?:\.\d+)?)px/);
      const fpx = fm ? parseFloat(fm[1]) : 14;
      const w = (origMeasure.call(ctx, disp).width || fpx * s.length * 0.55) * sx;
      const h = fpx * sy;
      let left = px;
      if (ctx.textAlign === "center") left = px - w * 0.5;
      else if (ctx.textAlign === "right" || ctx.textAlign === "end") left = px - w;
      const cw = cv.width;
      const ch = cv.height;
      arr.push({
        raw: raw.trim(),
        disp: s,
        x0: left / cw,
        y0: (py - h * 0.9) / ch,
        x1: (left + w) / cw,
        y1: (py + h * 0.3) / ch,
      });
    }

    proto.fillText = function (text, x, y, maxWidth) {
      normalizeLangFont(this);
      const raw = String(text);
      const t = tx(raw);
      recordHit(this, raw, t, x, y);
      return maxWidth !== undefined ? origFill.call(this, t, x, y, maxWidth) : origFill.call(this, t, x, y);
    };
    proto.strokeText = function (text, x, y, maxWidth) {
      normalizeLangFont(this);
      const t = tx(String(text));
      return maxWidth !== undefined ? origStroke.call(this, t, x, y, maxWidth) : origStroke.call(this, t, x, y);
    };
    proto.measureText = function (text) {
      normalizeLangFont(this);
      return origMeasure.call(this, tx(String(text)));
    };
  }

  function init() {
    ensureLangFont(currentLang);
    loadGlossaryPack(currentLang);

    if (!document.querySelector('link[rel="icon"]')) {
      const ico = document.createElement("link");
      ico.rel = "icon";
      ico.type = "image/svg+xml";
      ico.href = location.pathname.includes("/simulations/") ? "../assets/favicon.svg" : "assets/favicon.svg";
      document.head.appendChild(ico);
    }

    const styleEl = document.createElement("style");
    styleEl.textContent = SWITCHER_STYLE;
    document.head.appendChild(styleEl);

    const isSim = location.pathname.includes("/simulations/");
    const isEmbed = location.search.includes("embed=1");
    if (isSim) {
      if (!window.WaterTechTheme && !document.querySelector('script[src*="theme.js"]')) {
        const ts = document.createElement("script");
        ts.src = "../assets/theme.js?v=15";
        document.head.appendChild(ts);
      }
      installCanvasTranslator();
      if (
        location.protocol !== "file:" &&
        !window.WaterTechCanvasInteract &&
        !document.querySelector('script[src*="canvas_interact.js"]')
      ) {
        const ci = document.createElement("script");
        ci.src = "../assets/canvas_interact.js?v=21";
        ci.defer = true;
        document.body.appendChild(ci);
      }
      if (
        location.protocol !== "file:" &&
        !window.WaterTechTour &&
        !document.querySelector('script[src*="lab_narrator.js"]')
      ) {
        const ln = document.createElement("script");
        ln.src = "../assets/lab_narrator.js?v=14";
        ln.defer = true;
        document.body.appendChild(ln);
      }
      if (!isEmbed) {
        mountSimTopbar();
      }
    } else {
      const mount = document.getElementById("lang-switcher-mount");
      if (mount) {
        mount.appendChild(createSwitcherWidget(""));
      }
    }

    if (
      window.self === window.top &&
      location.protocol !== "file:" &&
      !window.__WT_PRESENCE_ACTIVE__ &&
      !document.querySelector('script[src*="presence_ping.js"]')
    ) {
      const pp = document.createElement("script");
      pp.src = isSim ? "../assets/presence_ping.js?v=2" : "assets/presence_ping.js?v=2";
      pp.defer = true;
      document.body.appendChild(pp);
    }

    setLang(currentLang);

    // Hybrid OTA forward-compatibility: inject 🇸🇦 العربية + translate native APK v2.1.0 overlays
    // (App Settings, Bottom Nav, Role Workspace, Field Engineer Toolkit, 3D Studio Toolbar)
    if (typeof MutationObserver !== "undefined" && document.body) {
      const NATIVE_AR_EXACT = {
        // Bottom Nav & Topbar
        "Labs": "المختبرات",
        "Study": "الدراسة",
        "3D CAD": "3D CAD",
        "Field": "الميدان",
        "AI Tutor": "المعلم AI",
        "Settings": "الإعدادات",
        "RECENTLY OPENED": "المفتوح مؤخراً",
        "Recently Opened": "المفتوح مؤخراً",
        "⏱️ Recently Opened": "⏱️ المفتوح مؤخراً",
        "Clear": "مسح",
        // Role Workspace Pills & Cards
        "🌐 All": "🌐 الكل",
        "All": "الكل",
        "🎓 Student": "🎓 طالب",
        "Student": "طالب",
        "📐 Design Eng": "📐 مهندس تصميم",
        "Design Eng": "مهندس تصميم",
        "👷 Field & Ops": "👷 ميدان وتشغيل",
        "Field & Ops": "ميدان وتشغيل",
        "🔬 MSc / PhD": "🔬 باحث / ماجستير",
        "MSc / PhD": "باحث / ماجستير",
        "Student & Exam Prep Workspace": "مساحة الطالب وتحضير الاختبارات",
        "Process & Civil Design Workspace": "مساحة مهندس التصميم والـ CAD",
        "Field Commissioning & Operations": "مساحة التشغيل والميدان",
        "Research & Postgraduate Workspace": "مساحة البحث والدراسات العليا",
        "1-tap GPS Camera AI Vision, SV30 Timer, Blower Noise dB Meter & Slope Level.": "وصول سريع لكاميرا GPS AI، مؤقت SV30، مقياس الضوضاء dB وميزان الميل.",
        "Focused on BOD sizing, HGL hydraulics, 3D 5-Layer CAD, 7-layer .DXF & BOQ.": "تركيز على تحجيم BOD، الهيدروليكا HGL، تصميم 3D، وتصدير .DXF و BOQ.",
        "Visual intuition for 8.34, 7.14 Alkalinity, SVI, CT & interactive Study Pack cards.": "فهم بصري لمعادلات 8.34 و 7.14 و SVI و CT مع بطاقات الدراسة التفاعلية.",
        "Deep kinetics, membrane TMP fouling, Fenton AOP, UASB & Deep RAG citations.": "حركية العمليات المتقدمة، انسداد أغشية MBR، أكسدة Fenton AOP و Deep RAG.",
        "📸 SV30 Photo AI": "📸 صور SV30 AI",
        "🧪 SV30 Timer": "🧪 مؤقت SV30",
        "🎙️ Noise dB": "🎙️ الضوضاء dB",
        "📐 Slope Level": "📐 ميزان الميل",
        "🏗️ Launch 3D CAD & .DXF": "🏗️ افتح 3D CAD و .DXF",
        "🌊 HGL Hydraulic Profile": "🌊 خط الهيدروليكا HGL",
        "🤖 AI Design Copilot": "🤖 مساعد التصميم AI",
        "📘 Open Study Pack": "📘 افتح حزمة الدراسة",
        "🎯 Exam Math Lab": "🎯 مختبر معادلات الاختبار",
        "🤖 Ask AI Tutor": "🤖 اسأل المعلم الذكي",
        // App Settings Sheet (3 tabs)
        "App Settings": "إعدادات التطبيق",
        "App Settings & Utilities": "إعدادات التطبيق والأدوات",
        "🎨 Display": "🎨 المظهر",
        "🎧 Utilities": "🎧 الأدوات",
        "🛡️ Account": "🛡️ الحساب",
        "APPEARANCE": "المظهر",
        "Appearance": "المظهر",
        "🌙 Dark": "🌙 داكن",
        "☀️ Light": "☀️ فاتح",
        "LANGUAGE (5 EDITIONS)": "اللغة (6 إصدارات)",
        "Language (5 Editions)": "اللغة (6 إصدارات)",
        "Language (6 Editions)": "اللغة (6 إصدارات)",
        "WORKSPACE MODE (BY ROLE)": "وضع مساحة العمل حسب الدور",
        "Workspace Mode (By Role)": "وضع مساحة العمل حسب الدور",
        "FOCUS RADIO & ENV NEWS (88.5 · BACKGROUND)": "راديو التركيز وأخبار البيئة (88.5 · بالخلفية)",
        "Focus Radio & Env News (88.5 · Background)": "راديو التركيز وأخبار البيئة (88.5 · بالخلفية)",
        "▶ Play Focus Radio": "▶ تشغيل راديو التركيز",
        "⏹ Stop Radio": "⏹ إيقاف الراديو",
        "📻 Station Dial (88.5 FM)": "📻 محطات الراديو (88.5 FM)",
        "🎧 Toggle Focus Radio": "🎧 تشغيل/إيقاف الراديو",
        "🧰 FIELD ENGINEER TOOLKIT (CAMERA AI · DB · SLOPE · SV30)": "🧰 أدوات المهندس الميداني (كاميرا AI · dB · ميل · SV30)",
        "🧰 Open Field Engineer Toolkit": "🧰 فتح أدوات المهندس الميداني",
        "🧪 Start SV30 (30m + 120m)": "🧪 بدء مؤقت SV30 (30د + 120د)",
        "⚡ 1m Test": "⚡ تجربة 1د",
        "⏹ Stop SV30": "⏹ إيقاف SV30",
        "Runs with screen off: alerts at 30 min (SV30 reading) & 120 min (Rising N₂ check).": "يعمل والشاشة مغلقة: ينبّه عند 30 دقيقة (قراءة SV30) و120 دقيقة (فحص طفو الحمأة N₂).",
        "🌙 Keep Screen On: OFF": "🌙 إبقاء الشاشة مضاءة: إيقاف",
        "☀️ Keep Screen On: ON": "☀️ إبقاء الشاشة مضاءة: تشغيل",
        "📲 ANDROID HOME SCREEN WIDGETS": "📲 ودجات الشاشة الرئيسية لأندرويد",
        "Pin Flashcard & Streak or 1-tap SV30 / 3D / AI shortcut bar directly onto your Home Screen:": "ثبّت بطاقة المعادلات أو شريط اختصارات SV30 / 3D / AI مباشرة على الشاشة الرئيسية:",
        "📌 Pin Study Card (4×2)": "📌 تثبيت بطاقة الدراسة (4×2)",
        "📌 Pin SV30 & Tools (4×1)": "📌 تثبيت أدوات SV30 (4×1)",
        "VIP MEMBERSHIP": "عضوية VIP",
        "VIP Membership": "عضوية VIP",
        "★ VIP Active on this device": "★ عضوية VIP مفعّلة على هذا الجهاز",
        "⚡ Unlock VIP": "⚡ تفعيل VIP",
        "🔑 Enter / Manage VIP Key": "🔑 إدخال / إدارة مفتاح VIP",
        "🛡️ HARDWARE SECURITY & PRIVACY": "🛡️ أمان العتاد والخصوصية",
        "🔐 Sync Keystore": "🔐 مزامنة Keystore",
        "📜 Privacy Policy": "📜 سياسة الخصوصية",
        "🗑️ Erase Local Data": "🗑️ مسح البيانات المحلية",
        "OFFLINE LAB SYNC (HYBRID OTA)": "تحديث المختبرات دون اتصال (Hybrid OTA)",
        "🔄 Check for New Labs": "🔄 فحص التحديثات الجديدة",
        "⏳ Checking...": "⏳ جارٍ الفحص...",
        "↺ Factory Reset": "↺ استعادة الأصل",
        "✨ Update ready — tap to reload": "✨ تحديث جاهز — اضغط لإعادة التحميل",
        // Field Engineer Toolkit Modal
        "🧰 Field Engineer Toolkit": "🧰 أدوات المهندس الميداني",
        "Field Engineer Toolkit": "أدوات المهندس الميداني",
        "📸 Photo AI": "📸 كاميرا AI",
        "📐 Slope": "📐 الميل",
        "🧪 SV30 & Logs": "🧪 SV30 والسجل",
        "Plant / Site Name": "اسم المحطة / الموقع",
        "Inspection Category": "فئة الفحص الميداني",
        "🧪 SV30 Jar": "🧪 دورق SV30",
        "🫧 Foam / Bulking": "🫧 رغوة / انتفاخ",
        "⚙️ Equipment / MCC": "⚙️ معدات / MCC",
        "🏗️ Site Survey": "🏗️ مسح موقع",
        "Field Notes (color, odor, pressure, flow...)": "ملاحظات ميدانية (اللون، الرائحة، الضغط، التدفق...)",
        "📷 Capture GPS Photo": "📷 التقاط صورة GPS",
        "🖼️ Gallery": "🖼️ المعرض",
        "🤖 AI Vision Diagnose": "🤖 تشخيص الصورة بالـ AI",
        "🤖 Online AI": "🤖 ذكاء اصطناعي أونلاين",
        "🤖 Analyze Deeply with Online AI (Gemini Vision)": "🤖 تحليل عميق بالذكاء الاصطناعي أونلاين (Gemini)",
        "⚡ Offline AI (0 Net)": "⚡ ذكاء اصطناعي دون نت",
        "⚡ SV30 Caliper Offline": "⚡ مسطرة SV30 دون نت",
        "✅ Diagnose SV30 Offline": "✅ تشخيص SV30 دون نت",
        "Hide Caliper": "إخفاء المسطرة",
        "Sludge ⇅": "الحمأة ⇅",
        "📄 Export PDF Report": "📄 تصدير تقرير PDF",
        "📄 Export PDF": "📄 تصدير PDF",
        "💾 Save Log": "💾 حفظ بالسجل",
        "📤 Share Photo": "📤 مشاركة الصورة",
        "📤 Share JPG": "📤 مشاركة JPG",
        "BLOWER ROOM & AMBIENT NOISE METER": "مقياس ضوضاء غرفة النوافخ والمحيط",
        "▶ Start": "▶ بدء",
        "⏹ Stop": "⏹ إيقاف",
        "⏸ Hold": "⏸ تثبيت",
        "📎 Attach to Report": "📎 إرفاق بالتقرير",
        "Clarifier Weir (±0.25°)": "هدار حوض الترسيب (±0.25°)",
        "Gravity Pipe Slope": "ميل أنابيب الجاذبية",
        "🎯 Zero / Tare": "🎯 تصفير",
        // 3D Studio Pro Toolbar (already-installed v2.1.0 APK native_3d_studio.js)
        "🧊 3D Iso": "🧊 منظور 3D",
        "🗺️ Top Plan": "🗺️ مسقط أفقي",
        "✂️ Section": "✂️ مقطع",
        "🚶 Walk": "🚶 تجوّل",
        "📏 Dims: Smart": "📏 أبعاد: ذكية",
        "📏 Dims: Overall": "📏 أبعاد: كلية",
        "📏 Dims: Off": "📏 أبعاد: إخفاء",
        "🔄 Auto-Spin": "🔄 دوران تلقائي",
        "📷 Save 3D PNG": "📷 حفظ صورة 3D",
        "✂️ Slice": "✂️ قطع",
        "↕ Depth H": "↕ العمق H",
        "📐 My Site (m)": "📐 الأرض (م)",
        "⚡ Auto-Fit": "⚡ ملاءمة",
        "LAYERS:": "الطبقات:",
        "Layers:": "الطبقات:",
        "🗺️ Site": "🗺️ الموقع",
        "🧱 Civil": "🧱 مدني",
        "💧 Process": "💧 عمليات",
        "⚙️ M&E": "⚙️ ميكانيك",
        "⚡ Elec/ICA": "⚡ كهرباء/PLC",
        "📑 Drawing Set PDF ★": "📑 رسومات PDF ★",
        "🔒 Drawing Set (VIP)": "🔒 رسومات PDF (VIP)",
        "📐 AutoCAD .DXF ★": "📐 AutoCAD .DXF ★",
        "🔒 AutoCAD .DXF (VIP)": "🔒 AutoCAD .DXF (VIP)",
        "💰 Estimate (PDF/CSV) ★": "💰 جدول الكميات ★",
        "🔒 Estimate PDF/CSV (VIP)": "🔒 جدول الكميات (VIP)",
        "📖 Symbol Legend": "📖 دليل الرموز",
        "Symbol Legend ▾": "دليل الرموز ▾",
      };
      const NATIVE_AR_PLACEHOLDERS = {
        "e.g. Industrial WWTP 1,000 m³/d": "مثال: محطة معالجة صناعية 1,000 m³/d",
        "e.g. SV30 at 30 min = 650 mL/L, clear supernatant, DO = 1.8 mg/L": "مثال: SV30 عند 30 دقيقة = 650 mL/L، ماء رائق، DO = 1.8 mg/L",
        "Search labs, formulas...": "ابحث في المختبرات والمعادلات...",
      };
      const OVERLAY_SEL = "#wt-settings-sheet, #wt-native-bottom-nav, #wt-role-workspace, #wt-recent-bar, #wt-field-toolkit-modal, #wt3dsBar, #wt3dsLegend, #wt3dsHeader, #wt3dsFocus, #wt-dossier-vip-modal";

      let _overlayBusy = false;
      const translateNativeNode = (root, lang) => {
        if (!root) return;
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = w.nextNode())) {
          const raw = tn.nodeValue || "";
          const trimmed = raw.trim();
          if (!trimmed) continue;
          if (lang === "ar") {
            const base = tn.__wtArOrig !== undefined ? tn.__wtArOrig : trimmed;
            let mapped = NATIVE_AR_EXACT[base];
            if (!mapped && base.startsWith("📸 Capture SV30 jar")) {
              mapped = "📸 التقط صورة دورق SV30 أو الرغوة أو لوحة MCC — تُختم تلقائياً بإحداثيات GPS والوقت مع تشخيص AI Vision وتصدير PDF A4!";
            } else if (!mapped && base.includes("Interactive Parametric 3D Cutaway")) {
              mapped = "مقطع 3D تفاعلي بارامتري — اسحب للتدوير 360°، مرّر للتكبير؛ تتغير أبعاد الأحواض تلقائياً مع التدفق.";
            } else if (!mapped && base.startsWith("Free Edition · Unlock")) {
              mapped = "النسخة المجانية · فعّل VIP لفتح 305+ بطاقة RAG وحزمة الدراسة و200 سؤال AI يومياً";
            }
            if (mapped && trimmed !== mapped) {
              if (tn.__wtArOrig === undefined) tn.__wtArOrig = trimmed;
              tn.nodeValue = raw.replace(trimmed, mapped);
            }
          } else if (tn.__wtArOrig !== undefined) {
            tn.nodeValue = raw.replace(trimmed, tn.__wtArOrig);
            delete tn.__wtArOrig;
          }
        }
        root.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((inp) => {
          const ph = inp.getAttribute("placeholder") || "";
          if (lang === "ar") {
            const orig = inp.dataset.wtArPhOrig || ph;
            if (NATIVE_AR_PLACEHOLDERS[orig] && ph !== NATIVE_AR_PLACEHOLDERS[orig]) {
              inp.dataset.wtArPhOrig = orig;
              inp.setAttribute("placeholder", NATIVE_AR_PLACEHOLDERS[orig]);
            }
          } else if (inp.dataset.wtArPhOrig) {
            inp.setAttribute("placeholder", inp.dataset.wtArPhOrig);
            delete inp.dataset.wtArPhOrig;
          }
        });
      };

      const injectNativeArBtn = () => {
        const zhBtn = document.querySelector('#wt-settings-sheet [data-wt-lang="zh"], #wt-settings-sheet button[data-lang="zh"]');
        if (zhBtn && zhBtn.parentElement && !zhBtn.parentElement.querySelector('[data-wt-lang="ar"], [data-lang="ar"]')) {
          const arBtn = zhBtn.cloneNode(true);
          if (arBtn.hasAttribute("data-wt-lang")) arBtn.setAttribute("data-wt-lang", "ar");
          if (arBtn.hasAttribute("data-lang")) arBtn.setAttribute("data-lang", "ar");
          arBtn.textContent = "🇸🇦 العربية";
          arBtn.classList.toggle("active", currentLang === "ar");
          arBtn.addEventListener("click", () => {
            setLang("ar");
            zhBtn.parentElement.querySelectorAll("button").forEach((b) => {
              const c = b.getAttribute("data-wt-lang") || b.getAttribute("data-lang") || "";
              b.classList.toggle("active", c === "ar");
            });
          });
          zhBtn.parentElement.appendChild(arBtn);
        }
      };

      window.__wtApplyNativeArOverlay = (lang) => {
        if (_overlayBusy) return;
        _overlayBusy = true;
        try {
          injectNativeArBtn();
          document.querySelectorAll(OVERLAY_SEL).forEach((el) => translateNativeNode(el, lang || currentLang));
        } finally {
          _overlayBusy = false;
        }
      };

      window.__wtApplyNativeArOverlay(currentLang);
      new MutationObserver(() => {
        if (_overlayBusy) return;
        window.__wtApplyNativeArOverlay(currentLang);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.WaterTechI18n = {
    getLang: () => currentLang,
    setLang,
    getUI: (lang) => UI_TEXT[lang || currentLang] || UI_TEXT.en,
    getLabInfo: (fname, lang) => LAB_CARDS[fname]?.[lang || currentLang] || null,
    langs: LANG_META,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
