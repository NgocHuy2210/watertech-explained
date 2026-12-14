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

  const SUPPORTED = ["en", "vi", "es", "ja", "zh"];
  const LANG_META = {
    en: { code: "EN", name: "English", flag: "🇺🇸" },
    vi: { code: "VI", name: "Tiếng Việt", flag: "🇻🇳" },
    es: { code: "ES", name: "Español", flag: "🇪🇸" },
    ja: { code: "JA", name: "日本語", flag: "🇯🇵" },
    zh: { code: "ZH", name: "中文", flag: "🇨🇳" },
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

  // ── 1. Homepage (index.html) UI Dictionary ──
  const UI_TEXT = {
    en: {
      labsCount: "20 Labs",
      searchPlaceholder: "Search labs, formulas (8.34, SVI, MBBR, SiO₂, H₂S)...",
      askAiTutor: "Ask AI Tutor",
      heroTitle: "See How Water Infrastructure Actually Works",
      heroSub:
        "Interactive 60fps process simulations built by practicing environmental engineers. Drag real operating controls, trigger plant failures, or ask the AI Tutor on the right for design formulas & standard criteria.",
      startHere: "Start Here — Choose Your Track",
      pathExamTitle: "Operator & FE Exam Prep",
      pathExamCount: "4 Labs →",
      pathExamDesc: "8.34 Davidson Pie, 7.14 Alkalinity pH crash, SVI/F:M bulking, and Anoxic vs. Anaerobic redox.",
      pathReuseTitle: "Industrial & Data Center Reuse",
      pathReuseCount: "5 Labs →",
      pathReuseDesc: "Cooling tower SiO₂ ceilings, Split-Stream RO, Singapore NEWater, MBR TMP fouling, DAF & UASB.",
      pathDesignTitle: "Plant Design & Civil CAD",
      pathDesignCount: "5 Labs →",
      pathDesignDesc: "500 m³/d Underground MBBR (2D + 3D), Plant Hydraulic Profile HGL, Tank Buoyancy & Sewers.",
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
      resetBtn: "Show All 20 Labs",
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
      labsCount: "20 bài lab",
      searchPlaceholder: "Tìm bài mô phỏng, công thức (8,34, SVI, MBBR, SiO₂, H₂S)...",
      askAiTutor: "Hỏi trợ lý AI",
      heroTitle: "Hiểu bản chất công trình xử lý nước qua mô phỏng 60fps",
      heroSub:
        "20 mô phỏng kỹ thuật tương tác do kỹ sư môi trường thực chiến xây dựng. Trực tiếp điều chỉnh thông số vận hành, tái hiện sự cố công trình hoặc trao đổi với Trợ lý AI bên phải theo TCVN/QCVN.",
      startHere: "Chọn nhanh theo mục tiêu học tập",
      pathExamTitle: "Ôn thi vận hành & công thức cốt lõi",
      pathExamCount: "4 bài lab →",
      pathExamDesc: "Hiểu bản chất hệ số 8,34, sự cố tụt pH do thiếu độ kiềm (7,14), trương nở bùn (SVI, F/M) và phân biệt Hiếu khí – Thiếu khí – Kỵ khí.",
      pathReuseTitle: "Tái sử dụng nước & công nghệ màng",
      pathReuseCount: "5 bài lab →",
      pathReuseDesc: "Xử lý nước cấp tháp giải nhiệt Data Center (giới hạn SiO₂ 150 mg/L), RO tách dòng, NEWater, màng MBR, tuyển nổi DAF và bể kỵ khí UASB.",
      pathDesignTitle: "Thiết kế trạm & bản vẽ CAD / thủy lực",
      pathDesignCount: "5 bài lab →",
      pathDesignDesc: "Trạm MBBR hợp khối ngầm 500 m³/ngày (2D & 3D), trắc dọc thủy lực HGL, tính toán chống đẩy nổi bể ngầm và thủy lực cống.",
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
      resetBtn: "Xem đủ 20 bài mô phỏng",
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
      labsCount: "20 Labs",
      searchPlaceholder: "Buscar labs, fórmulas (8.34, SVI, MBBR, SiO₂, H₂S)...",
      askAiTutor: "Tutor IA",
      heroTitle: "Descubre Cómo Funciona la Infraestructura del Agua",
      heroSub:
        "Simulaciones interactivas de 60fps creadas por ingenieros ambientales. Ajusta controles reales de operación, provoca fallas de planta o pregunta al Tutor IA a la derecha.",
      startHere: "Empieza Aquí — Elige Tu Ruta",
      pathExamTitle: "Examen de Operador y Fórmulas",
      pathExamCount: "4 Labs →",
      pathExamDesc: "Fórmula 8.34, alcalinidad 7.14, esponjamiento SVI/F:M y zonas Anóxica vs. Anaerobia.",
      pathReuseTitle: "Reúso Industrial y Membranas",
      pathReuseCount: "5 Labs →",
      pathReuseDesc: "Torres de enfriamiento (SiO₂), RO dividida, NEWater, ensuciamiento MBR, DAF y UASB.",
      pathDesignTitle: "Diseño de Plantas y CAD Civil",
      pathDesignCount: "5 Labs →",
      pathDesignDesc: "Planta MBBR subterránea 500 m³/d (2D + 3D), Perfil Hidráulico HGL y Flotación de Tanques.",
      tabAll: "Todos",
      tabHydraulics: "Pretratamiento e Hidráulica",
      tabBiology: "Biología y Aireación",
      tabReuse: "Reúso y Membranas",
      tabPlant: "Lodos, Civil y Planta",
      tabExam: "Matemática de Examen",
      showingMeta: (n, total) => `Mostrando ${n} de ${total} laboratorios interactivos`,
      flagship: "★ Destacado",
      openLab: "Abrir Lab →",
      askAi: "Preguntar IA",
      emptyMsg: "No hay simulaciones que coincidan. Prueba con 8.34, MBBR, SVI o pregunta al Tutor IA.",
      resetBtn: "Mostrar los 20 Labs",
      footerCopy: "© WaterTech Explained · Laboratorios Interactivos Abiertos",
      footerYt: "Canal de YouTube",
      footerPrivacy: "Privacidad",
      backWebLab: "← LABS · ",
      chatFab: "Preguntar IA",
      chatTitle: "Tutor de Ingeniería WaterTech",
      chatSub: "Base de Conocimiento · @WaterTechExplained",
      chatWelcome:
        "¡Hola! Soy el **Tutor de Ingeniería WaterTech**. Pregúntame sobre fórmulas (8.34, 7.14, F/M, SVI), procesos unitarios o cualquier laboratorio de esta página.",
      chatPlaceholder: "Pregunta sobre SVI, 8.34, MBBR, DAF, UASB...",
      chatSend: "Enviar",
      chatThinking: "Pensando...",
      chatFootOnline: "IA + RAG En línea · Arrastra el borde izquierdo",
      chatStarters: [
        "¿Por qué se usa 8.34 en cálculos de aguas residuales?",
        "¿Por qué los desarenadores giran a 0.3 m/s?",
        "Diferencia entre zona Anóxica y Anaerobia",
      ],
    },
    ja: {
      labsCount: "20 ラボ",
      searchPlaceholder: "ラボ・公式を検索 (8.34, SVI, MBBR, SiO₂, H₂S)...",
      askAiTutor: "AIチューター",
      heroTitle: "水インフラの仕組みを60fpsシミュレーションで体感",
      heroSub:
        "環境エンジニアが設計したインタラクティブな排水処理・水再生シミュレーター。運転パラメータを動かし、異常現象を再現し、右側のAIチューターに質問できます。",
      startHere: "スタートガイド — 学習コースを選択",
      pathExamTitle: "運転管理・試験公式マスター",
      pathExamCount: "4 ラボ →",
      pathExamDesc: "8.34公式、硝化アルカリ度7.14、SVIバルキング、無酸素と嫌気の違い。",
      pathReuseTitle: "産業・データセンター水再生",
      pathReuseCount: "5 ラボ →",
      pathReuseDesc: "冷却塔シリカ上限(150 mg/L)、分割RO、NEWater、MBR膜ファウリング、DAF・UASB。",
      pathDesignTitle: "プラント設計・土木CAD",
      pathDesignCount: "5 ラボ →",
      pathDesignDesc: "地下MBBRプラント(2D/3D)、水理縦断図(HGL)、地下槽の浮力対策と下水管水理。",
      tabAll: "すべて",
      tabHydraulics: "前処理・水理",
      tabBiology: "生物処理・曝気",
      tabReuse: "水再生・膜処理",
      tabPlant: "汚泥・土木・全体",
      tabExam: "試験計算",
      showingMeta: (n, total) => `${total}件中 ${n}件のラボを表示中`,
      flagship: "★ 注目",
      openLab: "ラボを開く →",
      askAi: "AIに質問",
      emptyMsg: "一致するラボが見つかりません。8.34、MBBR、SVIなどで検索するかAIに質問してください。",
      resetBtn: "全20ラボを表示",
      footerCopy: "© WaterTech Explained · オープン水処理シミュレーター",
      footerYt: "YouTubeチャンネル",
      footerPrivacy: "プライバシー",
      backWebLab: "← ラボ一覧 · ",
      chatFab: "AIに質問",
      chatTitle: "WaterTech AI チューター",
      chatSub: "水処理エンジニアリング知識ベース",
      chatWelcome:
        "こんにちは！**WaterTech AI チューター**です。排水処理の公式（8.34、7.14、F/M、SVI）や各単位操作、シミュレーションについて何でも質問してください。",
      chatPlaceholder: "SVI, 8.34, MBBR, DAF, UASB について質問...",
      chatSend: "送信",
      chatThinking: "回答を作成中...",
      chatFootOnline: "AI + RAG オンライン · 左端をドラッグで幅変更",
      chatStarters: [
        "曝気沈砂池の旋回流速が0.3 m/sの理由は？",
        "硝化でアルカリ度7.14 mg CaCO3が消費される仕組み",
        "無酸素槽(Anoxic)と嫌気槽(Anaerobic)の違い",
      ],
    },
    zh: {
      labsCount: "20 个实验室",
      searchPlaceholder: "搜索实验室、公式 (8.34, SVI, MBBR, SiO₂, H₂S)...",
      askAiTutor: "AI 工程导师",
      heroTitle: "用 60fps 交互仿真看懂水处理工程原理",
      heroSub:
        "由一线环境工程师打造的污水处理与再生水交互实验室。拖动真实运行参数、触发工艺故障，或在右侧随时向 AI 导师提问并查阅标准规范与设计公式。",
      startHere: "快速开始 — 选择学习路径",
      pathExamTitle: "运行考试与核心公式",
      pathExamCount: "4 个实验室 →",
      pathExamDesc: "8.34 负荷公式、硝化 7.14 碱度消耗、SVI/F:M 污泥膨胀、缺氧与厌氧对比。",
      pathReuseTitle: "工业与数据中心再生水",
      pathReuseCount: "5 个实验室 →",
      pathReuseDesc: "冷却塔硅垢上限(150 mg/L)、分流 RO、新加坡 NEWater、MBR 膜污染、DAF 与 UASB。",
      pathDesignTitle: "水厂设计与土建 CAD",
      pathDesignCount: "5 个实验室 →",
      pathDesignDesc: "500 m³/d 地下一体化 MBBR (2D/3D)、水厂水力高程图(HGL)、水池抗浮与管网水力。",
      tabAll: "全部",
      tabHydraulics: "预处理与水力",
      tabBiology: "生化与曝气",
      tabReuse: "再生水与膜工艺",
      tabPlant: "污泥、土建与全厂",
      tabExam: "考试计算",
      showingMeta: (n, total) => `正在显示 ${n} / ${total} 个交互实验室`,
      flagship: "★ 旗舰",
      openLab: "打开实验室 →",
      askAi: "问 AI",
      emptyMsg: "未找到匹配的实验室。请尝试搜索 8.34、MBBR、SVI、SiO₂ 或直接向右侧 AI 提问。",
      resetBtn: "显示全部 20 个实验室",
      footerCopy: "© WaterTech Explained · 水处理交互仿真实验室",
      footerYt: "YouTube 频道",
      footerPrivacy: "隐私政策",
      backWebLab: "← 返回主页 · ",
      chatFab: "问 WaterTech AI",
      chatTitle: "WaterTech AI 工程导师",
      chatSub: "水处理知识库 · @WaterTechExplained",
      chatWelcome:
        "你好！我是 **WaterTech AI 工程导师**。欢迎提问污水处理公式（8.34、7.14、F/M、SVI）、工艺设计或页面上的任何仿真实验。",
      chatPlaceholder: "提问 SVI, 8.34, MBBR, DAF, UASB...",
      chatSend: "发送",
      chatThinking: "思考中...",
      chatFootOnline: "AI + RAG 在线 · 拖动左边缘调整宽度",
      chatStarters: [
        "为什么曝气沉砂池旋流速度要控制在 0.3 m/s？",
        "为什么硝化反应消耗 7.14 mg CaCO3 碱度会导致 pH 骤降？",
        "缺氧(Anoxic)与厌氧(Anaerobic)的核心区别是什么？",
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
        title: "Ecosistema de Lodos Activados y Clarificador Secundario",
        desc: "Simula OD, SRT y choques de DBO₅ para provocar esponjamiento filamentoso vs. lodo flotante (N₂), inspecciona el cilindro SVI de 30 min o juega el reto de rescate de 60s.",
        ask: "Explica el esponjamiento filamentoso vs. lodo ascendente por desnitrificación y cómo diagnosticarlos con SVI y F/M.",
      },
      ja: {
        title: "活性汚泥エコシステム＆最終沈殿池シミュレーター",
        desc: "DO・SRT・BOD負荷ショックを操作し、糸状性バルキングと脱窒浮上汚泥を再現。30分SVIシリンダーやF/M曲線、60秒レスキュー挑戦付き。",
        ask: "糸状性バルキングと脱窒による汚泥浮上の違いと、SVI・F/M比での診断方法を教えて。",
      },
      zh: {
        title: "活性污泥生态系统与二沉池仿真",
        desc: "调节溶解氧(DO)、泥龄(SRT)与 BOD₅ 冲击，直观触发丝状菌膨胀与反硝化浮泥，查看 30 分钟 SVI 沉降柱和 F/M 曲线，并体验 60 秒夜班抢险挑战。",
        ask: "请解释丝状菌污泥膨胀与反硝化浮泥的区别，以及如何用 SVI 和 F/M 比诊断。",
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
        title: "Planta MBBR Monolítica Subterránea 500 m³/día (CAD 2D)",
        desc: "Vista en Planta + Sección A–A sincronizadas a 60fps. Inspecciona ranuras sumergidas a -3.0m, rejillas D10 para medio MBBR, deflectores y tolvas de lodo a 30°.",
        ask: "¿Por qué una planta MBBR subterránea usa ranuras sumergidas a -3.0m y tolvas de concreto a 30 grados?",
      },
      ja: {
        title: "500 m³/日 地下一体型MBBR処理場（2D CAD）",
        desc: "平面図とA-A断面図を60fps同期表示。-3.0m水中開口、D10担体スクリーン、迂流バッフル、30°汚泥ホッパーをクリック解説。",
        ask: "地下一体型MBBR処理場で-3.0m水中開口と30度コンクリートホッパーを使う理由は？",
      },
      zh: {
        title: "500 m³/日 地下一体化 MBBR 污水厂 (2D 动态 CAD)",
        desc: "60fps 同步联动平面图与 A-A 剖面图。点击各池室查看 -3.0m 淹没过水孔、D10 填料拦截网、折流板及 30° 混凝土泥斗。",
        ask: "为什么 500 m³/d 地下一体化 MBBR 污水厂采用 -3.0m 淹没过水孔和 30 度混凝土泥斗？",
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
        title: "Reúso en Torres de Enfriamiento de Data Centers (Clase A vs. UF + RO)",
        desc: "Comprueba por qué el agua Clase A (<2 NTU) incrusta chillers al superar 150 mg/L de SiO₂ en 5 ciclos — compara UF, ablandamiento/NF y RO dividida.",
        ask: "¿Por qué el agua Clase A (<2 NTU) aún incrusta torres de enfriamiento al pasar 150 mg/L de SiO2?",
      },
      ja: {
        title: "データセンター冷却塔水再生ラボ（Class A vs UF + 分割RO）",
        desc: "濁度2 NTU未満の再生水でも濃縮5倍でSiO₂上限150 mg/Lを超えスケール化する理由を検証。UF単独・軟化/NF・分割ROを比較。",
        ask: "濁度2 NTU未満のClass A再生水でもデータセンター冷却塔でシリカ(150 mg/L)スケールが起きる理由は？",
      },
      zh: {
        title: "数据中心冷却塔再生水实验室 (Class A vs. UF + 分流 RO)",
        desc: "验证为什么清澈的 Class A 再生水(<2 NTU)在 5 倍浓缩后仍会突破 150 mg/L SiO₂ 结垢红线，对比超滤、软化/纳滤与分流反渗透方案。",
        ask: "为什么清澈的 Class A 再生水(<2 NTU)在数据中心冷却塔中仍会因超过 150 mg/L SiO2 而结垢？",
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
        title: "Laboratorio Visual de Matemáticas de Examen (8.34 · 7.48 · 2.31)",
        desc: "Deja de memorizar fórmulas: observa cómo MGD cancela mg/L en la rueda 8.34 Davidson Pie, prueba la trampa del cloro al 12.5% y equilibra la relación F/M.",
        ask: "¿Por qué se usa 8.34 en las fórmulas de carga y cómo se relacionan 7.48 gal/ft3 y 2.31 ft/PSI?",
      },
      ja: {
        title: "水処理試験計算ビジュアル直感ラボ（8.34・7.48・2.31）",
        desc: "公式丸暗記を卒業：8.34デビッドソンパイの単位消去、次亜塩素酸12.5%の罠、7.48 gal/ft³・2.31 ft/PSI、F/M比シーソーを可視化。",
        ask: "排水計算の8.34公式と、7.48 gal/ft3・2.31 ft/PSIの直感的な意味を教えて。",
      },
      zh: {
        title: "水处理考试公式可视化直觉实验室 (8.34 · 7.48 · 2.31)",
        desc: "告别死记硬背：直观演示 8.34 负荷公式的单位抵消、12.5% 次氯酸钠浓度陷阱、7.48 gal/ft³、2.31 ft/PSI 扬程换算以及 F/M 比跷跷板。",
        ask: "请解释污水负荷公式中 8.34 的物理意义，以及 7.48 gal/ft3 和 2.31 ft/PSI 怎么换算。",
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
        title: "Planta MBBR Subterránea 500 m³/día (Corte 3D WebGL)",
        desc: "Orbita 360° en 3D. Levanta la caseta de control, activa muros en rayos X, inspecciona tolvas de 30° y tuberías de aire D114.",
        ask: "¿Cómo aprovecha el espacio y controla olores una planta MBBR subterránea monolítica?",
      },
      ja: {
        title: "500 m³/日 地下MBBRプラント 3Dカットモデル（WebGL）",
        desc: "360°回転操作。建屋リフト、コンクリートX線透過、30°ホッパー、D114散気配管と水流粒子を3Dで観察。",
        ask: "地下MBBRプラントの省スペース設計と脱臭対策のポイントは？",
      },
      zh: {
        title: "500 m³/日 地下一体化 MBBR 污水厂 3D 剖面模型",
        desc: "360° WebGL 交互旋转。抬起地面控制室、开启混凝土 X 光透视、查看 30° 泥斗、D114 曝气管和三维水流净化过程。",
        ask: "地下一体化 MBBR 污水厂如何节省占地并控制恶臭？",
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
        title: "La Regla de 7.14 de Alcalinidad y Caída de pH en Nitrificación",
        desc: "Ajusta la alcalinidad CaCO₃ frente a 40 mg/L de amonio y observa cómo los iones H⁺ desploman el pH por debajo de 6.5 deteniendo la nitrificación.",
        ask: "¿Por qué la nitrificación consume 7.14 mg CaCO3 por mg NH4-N y hace caer el pH?",
      },
      ja: {
        title: "硝化アルカリ度7.14ルール＆pH低下ラボ",
        desc: "アンモニア40 mg/Lに対するCaCO₃アルカリ度を調整し、H⁺放出によりpH 6.5未満へ急落して硝化が停止する現象を再現。",
        ask: "硝化でNH4-N 1 mgあたり7.14 mg CaCO3のアルカリ度が消費される理由は？",
      },
      zh: {
        title: "7.14 碱度法则与硝化反应 pH 骤降实验室",
        desc: "调节进水 CaCO₃ 碱度以应对 40 mg/L 氨氮负荷，观察 H⁺ 产酸如何将曝气池 pH 拉低至 6.5 以下并导致硝化停滞。",
        ask: "为什么硝化反应每氧化 1 mg NH4-N 会消耗 7.14 mg CaCO3 碱度并导致 pH 崩溃？",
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
        title: "Aerobio vs. Anóxico vs. Anaerobio — La Regla de 1 Segundo",
        desc: "Compara aireación con O₂ libre, desnitrificación NO₃⁻ → N₂ con oxígeno ligado y digestión anaerobia de biogás CH₄ en la escalera redox.",
        ask: "¿Cuál es la diferencia exacta entre zonas Aerobia, Anóxica y Anaerobia?",
      },
      ja: {
        title: "好気・無酸素(Anoxic)・嫌気(Anaerobic)の1秒判別ラボ",
        desc: "溶存酸素O₂、結合酸素NO₃⁻→N₂脱窒、メタン発酵CH₄を酸化還元ラダー上で並列比較。",
        ask: "好気・無酸素・嫌気槽の正確な違いを酸化還元電位とともに教えて。",
      },
      zh: {
        title: "好氧 vs. 缺氧 (Anoxic) vs. 厌氧 (Anaerobic) 一秒区分",
        desc: "在生物氧化还原阶梯上并排对比游离氧 O₂ 曝气、硝酸盐结合氧反硝化 (NO₃⁻ → N₂) 以及严格厌氧产甲烷 (CH₄)。",
        ask: "好氧、缺氧(Anoxic)和厌氧(Anaerobic)在氧化还原阶梯上的本质区别是什么？",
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
        title: "Perfil Hidráulico de PTAR (Flujo Estrictamente por Gravedad)",
        desc: "Lleva el caudal de tormenta a 2.5× para trazar la Línea de Gradiente Hidráulico de 6 etapas y ver cómo un error de 15 cm causa inundación.",
        ask: "¿Por qué el perfil hidráulico de una PTAR debe fluir por gravedad sin bombeo intermedio tras la aireación?",
      },
      ja: {
        title: "下水処理場の水理縦断図（HGL）自然流下ラボ",
        desc: "ピーク流量2.5倍で6段階の水位勾配線(HGL)を追跡。15 cmの誤差による背水氾濫や中間ポンプによるフロック破壊を確認。",
        ask: "下水処理場の水理縦断図を自然流下で設計し、生物処理後の中間ポンプを避ける理由は？",
      },
      zh: {
        title: "污水厂水力高程图 (HGL) 重力自流实验室",
        desc: "将暴雨峰值流量推至 2.5 倍，追踪从进水(+4.0m)到受纳水体(+1.2m)的六级水力坡降线，演示 15 cm 误差引发的壅水与中间提升泵打碎菌胶团。",
        ask: "为什么污水厂水力高程图(HGL)必须坚持重力自流，且避免在生化池后设置中间提升泵？",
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
        title: "Flotación de Tanques Subterráneos y Diseño Anti-Flotación",
        desc: "Vacía un tanque de 480 t con nivel freático alto para ver 1,041 t de empuje de Arquímedes, y prueba losas extendidas, pilotes de tensión y válvulas PRV.",
        ask: "¿Cómo evitan los ingenieros que un tanque subterráneo vacío flote con nivel freático alto?",
      },
      ja: {
        title: "地下コンクリート水槽の浮力＆浮き上がり対策ラボ",
        desc: "地下水位が高い状態で480tの空水槽に1,041tの浮力が働く現象を再現し、張り出し底版・引張杭・圧力解放弁を検証。",
        ask: "地下水位が高い場所での空水槽の浮力対策（張り出し底版・アンカー杭・PRV）を教えて。",
      },
      zh: {
        title: "地下混凝土水池浮力与抗浮设计实验室",
        desc: "在高地下水位下排空 480 吨地下混凝土水池，直观观察 1,041 吨阿基米德浮托力顶起水池，测试挑檐底板、抗拔桩与底板泄压阀。",
        ask: "高地下水位工况下，地下混凝土污水池有哪些抗浮措施？",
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
        title: "Purificación Multi-Barrera NEWater de Singapur",
        desc: "Activa MF/UF (0.04 μm), Ósmosis Inversa (0.0001 μm) y UV-AOP de 254 nm para ver qué contaminantes pasan y por qué usa 3× menos energía que la desalación.",
        ask: "¿Cómo combina NEWater MF/UF, RO y UV-AOP y por qué consume 3 veces menos energía que desalar agua de mar?",
      },
      ja: {
        title: "シンガポールNEWater 多重バリア水再生ラボ",
        desc: "MF/UF膜(0.04 μm)・RO膜(0.0001 μm)・254 nm UV-AOPを切替え、海水淡水化の約1/3の電力で再生水を造る仕組みを検証。",
        ask: "シンガポールNEWaterの3段階バリア(MF/UF・RO・UV-AOP)と省エネ性の理由は？",
      },
      zh: {
        title: "新加坡 NEWater 多重屏障再生水实验室",
        desc: "实时切换微滤/超滤 (0.04 μm)、反渗透 RO (0.0001 μm) 与 254 nm UV-AOP，看懂污染物拦截机制及能耗仅为海水淡化 1/3 的原因。",
        ask: "新加坡 NEWater 如何结合 MF/UF、RO 和 UV-AOP，为什么比海水淡化省电约 3 倍？",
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
        title: "Membranas MBR de Fibra Hueca y Ensuciamiento (TMP)",
        desc: "Ajusta el flujo (10–40 LMH) y aire de lavado en 10,000 mg/L MLSS — provoca saltos de TMP por flujo crítico y compara CAS vs. MBBR vs. MBR.",
        ask: "¿Qué es el flujo crítico en MBR, por qué se dispara la TMP y cómo ayuda el aire de lavado?",
      },
      ja: {
        title: "MBR中空糸膜＆膜ファウリング（TMP）ラボ",
        desc: "MLSS 10,000 mg/L内でフラックス(10–40 LMH)と散気洗浄を操作し、限界フラックス超過によるTMP急上昇やCAS/MBBR/MBR比較を体験。",
        ask: "MBRの限界フラックス(Critical Flux)とTMP急上昇、洗浄エアの役割を教えて。",
      },
      zh: {
        title: "MBR 中空纤维膜与跨膜压差 (TMP) 污染实验室",
        desc: "在 10,000 mg/L MLSS 污泥中调节膜通量 (10–40 LMH) 与粗泡擦洗气量，触发临界通量 TMP 飙升与毛发缠绕，对比 CAS、MBBR 与 MBR。",
        ask: "什么是 MBR 临界通量 (Critical Flux)？为什么超通量会导致 TMP 指数级飙升？",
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
        title: "Reactor Anaerobio UASB de Biogás y Separador Trifásico GLS",
        desc: "Ajusta DQO industrial (1,500–14,000 mg/L) y velocidad ascensional (0.4–2.5 m/h) para producir biogás CH₄ con 85% menos lodo o provocar lavado y acidificación VFA.",
        ask: "¿Cómo retiene lodo granular el separador trifásico GLS de un UASB y qué causa la acidificación por AGV?",
      },
      ja: {
        title: "UASB嫌気性バイオガス反応槽＆三相分離器(GLS)ラボ",
        desc: "産業CODと上昇流速を操作し、グラニュール汚泥によるCH₄発電・余剰汚泥85%削減や、ウォッシュアウト・VFA酸性化を再現。",
        ask: "UASBの三相分離器(GLS)の仕組みと、グラニュール流出・VFA酸性化の原因は？",
      },
      zh: {
        title: "UASB 厌氧沼气反应器与三相分离器 (GLS) 实验室",
        desc: "调节工业 COD (1,500–14,000 mg/L) 与上升流速 (0.4–2.5 m/h)，观察颗粒污泥产甲烷发电且减泥 85%，或触发污泥流失与 VFA 酸化崩溃。",
        ask: "UASB 三相分离器如何截留颗粒污泥？上升流速过高或 VFA 酸化会引发什么后果？",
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
        title: "El Impuesto del 10% de Oxígeno y Soplador Roots con VFD",
        desc: "Recorre la carga diurna de 3 AM a 7 PM con un soplador Roots trilobular (P ∝ N), comparando difusores EPDM, válvulas manuales y control VFD.",
        ask: "¿Por qué los difusores de burbuja fina solo transfieren ~10% del oxígeno y cuánto ahorra un VFD en sopladores Roots?",
      },
      ja: {
        title: "酸素移動効率10%の壁＆ルーツブロワVFD省エネラボ",
        desc: "深夜3時〜19時の負荷変動でルーツブロワ(P∝N)を運転し、微細気泡EPDM散気管・手動弁・VFDインバータ制御を比較。",
        ask: "微細気泡散気装置の現場酸素移動効率が約10%に落ちる理由とVFD省エネ効果は？",
      },
      zh: {
        title: "10% 氧转移效率税与三叶罗茨风机变频 (VFD) 实验室",
        desc: "模拟凌晨 3 点到晚 7 点昼夜负荷波动，对比微孔 EPDM 曝气盘、手动阀门节流与罗茨风机 VFD 变频节能效果。",
        ask: "为什么微孔曝气在实际污水中氧转移效率只有约 10%？罗茨风机加装 VFD 如何节能？",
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
        title: "Flotación por Aire Disuelto (DAF) y Microburbujas a 5 Bar",
        desc: "Ajusta la presión del saturador (1.5–6.5 bar) y recirculación (10–50% Q) para generar microburbujas de 40 μm que remueven 95% de grasas y algas.",
        ask: "¿Por qué un saturador DAF opera a 4–6 bar y presuriza el agua clarificada reciclada en lugar del afluente crudo?",
      },
      ja: {
        title: "加圧浮上分離（DAF）＆5 bar マイクロバブルラボ",
        desc: "ヘンリーの法則に基づく飽和圧力(1.5–6.5 bar)と返送率(10–50% Q)を操作し、40 μm微細気泡で油分・藻類95%を浮上分離。",
        ask: "DAFの加圧タンクが4〜6 barで運転され、原水ではなく処理水返送を加圧する理由は？",
      },
      zh: {
        title: "溶气气浮 (DAF) 与 5 Bar 微气泡实验室",
        desc: "调节亨利定律溶气罐压力 (1.5–6.5 bar) 与回流比 (10–50% Q)，释放 40 μm 微气泡高效去除 95% 油脂与藻类，对比平流沉淀池与 API 隔油池。",
        ask: "为什么 DAF 溶气罐压力通常控制在 4–6 bar，且要对回流清水加压而不是直接加压原水？",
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
        title: "La Paradoja del Lodo 99% → 80% y Filtro Prensa de Banda",
        desc: "Ajusta sequedad (1–35% MS) y polímero catiónico (0–12 kg/t) para ver cómo 100 m³ se reducen 20× a 5 m³, provocando taponamiento o deslizamiento.",
        ask: "Explica matemáticamente por qué deshidratar lodo del 99% al 80% de agua reduce el volumen un 95% (20×).",
      },
      ja: {
        title: "汚泥含水率99%→80%の逆説＆ベルトプレス脱水ラボ",
        desc: "ケーキ含水率とカチオン高分子凝集剤(0–12 kg/t)を操作し、100 m³が20分の1の5 m³へ激減する数学と目詰まりを体感。",
        ask: "汚泥含水率を99%から80%に下げると体積が95%（20分の1）減る計算式を教えて。",
      },
      zh: {
        title: "污泥 99% → 80% 含水率悖论与带式压滤机实验室",
        desc: "调节泥饼含固率 (1–35% DS) 与阳离子 PAM 投加量 (0–12 kg/t)，直观看到 100 m³ 液态污泥骤减 20 倍至 5 m³ 泥饼，并演示滤布堵塞与过量打滑。",
        ask: "请用公式解释为什么污泥含水率从 99% 降到 80% 能减少 95%（20倍）的运输体积？",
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
        title: "Simulador de Velocidad Helicoidal 0.30 m/s en Desarenador Aireado",
        desc: "Varía la velocidad de 0.15 a 0.45 m/s para ver por qué 0.30 m/s decanta la arena abrasiva manteniendo en suspensión los flóculos orgánicos.",
        ask: "¿Por qué los desarenadores aireados apuntan exactamente a 0.30 m/s de velocidad helicoidal?",
      },
      ja: {
        title: "曝気沈砂池 0.30 m/s 旋回流シミュレーター",
        desc: "旋回流速を0.15〜0.45 m/sで動かし、砂粒を沈降させつつ有機物を浮遊させる0.30 m/sの最適設計窓を体感。",
        ask: "曝気沈砂池の旋回流速を0.30 m/sに保つ理由は？",
      },
      zh: {
        title: "曝气沉砂池 0.30 m/s 旋流速度仿真器",
        desc: "在 0.15–0.45 m/s 间调节旋流速度，直观理解为什么 0.30 m/s 能精准沉降石英砂同时保持轻质有机物悬浮。",
        ask: "为什么曝气沉砂池必须将旋流速度控制在 0.30 m/s？",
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
        title: "Alcantarilla Ovoide y Simulador de Flujo Parcial",
        desc: "Recorre el llenado del 15% al 93% de capacidad máxima y 100% lleno para ver por qué la sección ovoide mantiene autolimpieza >0.70 m/s.",
        ask: "¿Por qué un conducto circular transporta más caudal al 93% lleno que al 100%, y por qué usar sección ovoide?",
      },
      ja: {
        title: "卵形下水管＆部分満水フロー水理シミュレーター",
        desc: "水深比15%〜93%最大流量・100%満水を比較し、卵形管が低流量時でも0.70 m/s以上の掃流流速を保つ仕組みを可視化。",
        ask: "円形管が100%満水より93%水深で最大流量になる理由と卵形管の利点は？",
      },
      zh: {
        title: "蛋形市政污水管与非满流特征水力仿真",
        desc: "扫描 15% 凌晨低流量到 93% 最大过流与 100% 满管工况，看懂蛋形管如何在旱季低水位维持 ≥ 0.70 m/s 自清流速。",
        ask: "为什么圆形管道 93% 充满度比 100% 满管流量更大？蛋形管有什么水力优势？",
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
        title: "Corrosión de Corona de Alcantarilla por H₂S y Protección",
        desc: "Reduce la velocidad bajo 0.60 m/s para ver cómo el gas H₂S forma ácido sulfúrico pH 1.5 en la corona, y prueba revestimiento HDPE y nitrato de calcio.",
        ask: "¿Por qué las alcantarillas de concreto se corroen desde la corona superior por H2S y Thiobacillus?",
      },
      ja: {
        title: "硫化水素(H₂S)による下水道管頂腐食＆防食ラボ",
        desc: "流速0.60 m/s未満で発生するH₂SがpH 1.5の硫酸となり管頂を腐食する過程と、HDPEライナー・硝酸カルシウム対策を再現。",
        ask: "コンクリート下水管が底面ではなく管頂からH2S硫酸腐食するメカニズムは？",
      },
      zh: {
        title: "污水管顶 H₂S 硫酸腐蚀与防护实验室",
        desc: "将流速降至 0.60 m/s 以下，观察厌氧 H₂S 气体在管顶转化为 pH 1.5 硫酸侵蚀混凝土，并测试蛋形管、HDPE 内衬与硝酸钙投加。",
        ask: "为什么混凝土污水管总是从管顶而不是管底开始发生 H2S 生物硫酸腐蚀？",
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
        title: "Por Qué las Fosas Sépticas Usan Ranuras Sumergidas (-3.0m)",
        desc: "Compara un vertedero superior defectuoso frente a ranuras sumergidas de 500×400 mm a -3.0 m que bloquean grasas flotantes y lodos sin electricidad.",
        ask: "¿Por qué los tanques sépticos y con mamparas usan ranuras sumergidas en lugar de vertederos superiores?",
      },
      ja: {
        title: "地下浄化槽が越流堰ではなく-3.0m水中開口を使う理由",
        desc: "上部越流堰の失敗例と-3.0m水中スリット(500×400 mm)を比較し、無動力で浮上油脂と沈殿汚泥を遮断する水理を解説。",
        ask: "地下槽の仕切り壁で上部越流ではなく水中開口を使う水理的理由は？",
      },
      zh: {
        title: "为什么地下化粪池绝不从隔墙顶部溢流 (-3.0m 淹没孔)",
        desc: "对比错误顶部溢流堰与 -3.0 m 处 500×400 mm 淹没过水孔，零电耗阻隔上浮油脂浮渣与池底沉泥。",
        ask: "为什么地下化粪池和隔油池要采用淹没过水孔而不是隔墙顶部溢流？",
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
        title: "Constructor Paramétrico de Plantas (IA + PDF Concept BOD)",
        desc: "Describe cualquier planta residual para generar un PFD animado a 60fps, calcular volúmenes, potencia de sopladores, trampas de alcalinidad 7.14 y exportar un PDF BOD de 1 página.",
        ask: "¿Cómo elegir entre MBBR, MBR, SBR y UASB+A/O al dimensionar una planta nueva?",
      },
      ja: {
        title: "パラメトリック処理フロー生成 (AI概略設計 + BOD PDF出力)",
        desc: "排水条件を入力すると60fpsのPFDフローシートを自動生成し、槽容量・ブロワ電力・7.14アルカリ度・SiO₂リスクを計算して1ページPDF出力します。",
        ask: "新規排水処理プラントでMBBR・MBR・SBR・UASB+A/Oをどう選定すべきですか？",
      },
      zh: {
        title: "参数化水厂工艺流程生成器 (AI 计算 + 1页 BOD PDF 导出)",
        desc: "用中文或英文输入进水条件，自动生成 60fps 工艺流程图(PFD)，实时校核池容、鼓风机功率、7.14 碱度与 SiO₂ 结垢陷阱，并一键导出 1 页概念设计 PDF。",
        ask: "新建污水处理厂时，如何在 MBBR、MBR、SBR 与 UASB+A/O 之间做出正确选型？",
      },
    },
  };

  // ── 3. Lazy-Loaded Engineering Phrase Packs (assets/i18n/{vi,es,ja,zh}.json) ──
  const PACK_VER = "15";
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
      padding-top: 54px !important;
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
      gap: 8px 12px;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      box-sizing: border-box;
      transition: right 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      container-type: inline-size;
      container-name: simbar;
    }
    @container simbar (max-width: 900px) {
      .wt-sim-yt-btn,
      .wt-audio-vol {
        display: none !important;
      }
    }
    @container simbar (max-width: 720px) {
      .wt-sim-brand,
      .wt-audio-name {
        display: none !important;
      }
    }
    @media (min-width: 960px) {
      body.wt-chat-open #wt-sim-topbar {
        right: var(--wt-chat-w, 400px);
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
    /* Offset fixed overlay HUDs (e.g., Three.js 3D cutaway) cleanly below the 48px unified topbar */
    body.wt-has-sim-topbar:not(.capture-mode) > .hud-top {
      top: 60px;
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
        if (p.closest("#wt-chat-drawer") || p.closest(".wt-lang-bar") || p.closest("#wt-sim-topbar")) {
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

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    currentLang = lang;
    localStorage.setItem("wt_lang", lang);
    document.documentElement.lang = lang;
    ensureLangFont(lang);
    loadGlossaryPack(lang);

    syncAllSwitchers();

    const isSim = location.pathname.includes("/simulations/");
    if (isSim) {
      translateSimPage(lang);
    } else {
      translateIndexPage(lang);
    }

    window.dispatchEvent(new CustomEvent("watertech:langchange", { detail: { lang, ui: UI_TEXT[lang] || UI_TEXT.en } }));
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

    if (!window.WaterTechAudio && !document.querySelector('script[src*="focus_audio.js"]')) {
      const s = document.createElement("script");
      s.src = "../assets/focus_audio.js?v=3";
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

    proto.fillText = function (text, x, y, maxWidth) {
      normalizeLangFont(this);
      const t = tx(String(text));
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
        ts.src = "../assets/theme.js?v=7";
        document.head.appendChild(ts);
      }
      installCanvasTranslator();
      if (!isEmbed) {
        mountSimTopbar();
      }
    } else {
      const mount = document.getElementById("lang-switcher-mount");
      if (mount) {
        mount.appendChild(createSwitcherWidget(""));
      }
    }

    setLang(currentLang);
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
