/**
 * WaterTech Explained — 90-Second Active-Recall Pre-Test & 3-Door Guided Hub
 * Cognitive-science onboarding: Guess Before You See -> Emotional Surprise -> 1 Mental Hook -> 60fps Lab Proof.
 * - 100% client-side, 6 languages (EN / VI / ES / JA / ZH / AR RTL).
 * - Strict QCVN/TCVN = Vietnam-only isolation (0 references in non-VI locales).
 * - Auto-disabled during ?capture=1 and file:// renders.
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") return;

  const STORAGE_KEY = "wt_traps_mastered_v1";

  const UI = {
    en: {
      kicker: "🎯 90-SECOND ACTIVE RECALL · GUESS BEFORE YOU SEE",
      mastered: "{n}/{tot} traps mastered",
      pickPrompt: "Pick your gut answer — 1 wrong guess sticks 10× longer than reading a manual:",
      cycle: ["① Guess", "② Surprise", "③ 1 Hook", "④ 60fps Proof"],
      pills: ["1 · PAC Zeta", "2 · 20× Sludge", "3 · Cl₂ 7.6:1", "4 · Alk 7.14", "5 · 0.785 D²", "6 · SBR 2.5×"],
      rightTag: "✓ SPOT ON!",
      wrongTag: "⚡ CLASSIC FIELD TRAP!",
      hookLbl: "Mental Hook:",
      btnSim: "▶ Prove It Live in 60fps Lab →",
      btnNext: "Next Trap ↻",
      btnSrs: "📘 Keep 60 SRS Cards →",
      doorsLbl: "Choose Your Goal — Zero Clutter",
      d1Badge: "3 MIN / DAY · FREE",
      d1Title: "🎓 Study & Pass Operator / FE Exams",
      d1Desc: "200 tiered exam questions, 60 spaced-repetition SRS cards & 6 visual math labs.",
      d1A: "📘 Open Study Pack →",
      d1B: "🎯 Filter 6 Exam Labs",
      d2Badge: "FIELD TROUBLESHOOTING",
      d2Title: "🔧 Rescue a Plant & Run Calculations",
      d2Desc: "Score any WWTP in 60 seconds, follow 5-step playbooks & verify 30 formulas.",
      d2A: "🩺 60s Plant Audit →",
      d2B: "📘 29 Playbooks",
      d2C: "🧮 30 Calculators",
      d3Badge: "DESIGN & VIP STUDIO",
      d3Title: "⚡ Size a Plant, CAD & Master BOQ",
      d3Desc: "Compare MBBR/MBR/SBR/CAS A/B/C, export 8-sheet CAD PDF, .DXF & Excel BOQ.",
      d3A: "⚡ Launch Process Builder →",
      d3B: "⚡ VIP Benefits",
      guidesHref: "guides/index.html",
      toolsHref: "tools/index.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=en",
      studyHref: "study_pack.html?lang=en"
    },
    vi: {
      kicker: "🎯 ĐOÁN NHANH 90 GIÂY · ĐOÁN TRƯỚC KHI XEM ĐỂ NHỚ LÂU GẤP 10×",
      mastered: "Đã nắm {n}/{tot} bẫy",
      pickPrompt: "Chọn nhanh theo trực giác — 1 lần đoán bất ngờ nhớ lâu hơn đọc tài liệu 10 lần:",
      cycle: ["① Đoán trước", "② Bất ngờ", "③ 1 Câu neo", "④ Tự kéo 60fps"],
      pills: ["1 · PAC Zeta", "2 · Bùn 20×", "3 · Clo 7,6:1", "4 · Kiềm 7,14", "5 · 0,785 D²", "6 · SBR 2,5×"],
      rightTag: "✓ CHUẨN KỸ SƯ!",
      wrongTag: "⚡ DÍNH BẪY KINH ĐIỂN!",
      hookLbl: "Câu neo nhớ đời:",
      btnSim: "▶ Tự tay kiểm chứng trên Mô phỏng 60fps →",
      btnNext: "Câu bẫy khác ↻",
      btnSrs: "📘 Luyện tiếp 60 thẻ nhớ SRS →",
      doorsLbl: "Chọn Đúng 1 Lối Đi Bạn Cần Ngay Lúc Này",
      d1Badge: "3 PHÚT/NGÀY · MIỄN PHÍ",
      d1Title: "🎓 Học Hiểu Bản Chất & Ôn Thi",
      d1Desc: "200 câu thi 4 cấp độ, 60 thẻ lặp lại ngắt quãng SRS & 6 bài mô phỏng công thức gốc.",
      d1A: "📘 Mở Study Pack →",
      d1B: "🎯 Lọc 6 bài ôn thi",
      d2Badge: "VẬN HÀNH & QCVN 2025",
      d2Title: "🔧 Cứu Trạm Sự Cố & Tra Cứu QCVN 2025",
      d2Desc: "Kiểm toán sức khỏe trạm 60 giây, 30 cẩm nang 5 bước & 31 công cụ tính (bỏ Kq/Kf).",
      d2A: "🩺 Kiểm toán trạm 60s →",
      d2B: "📘 30 Cẩm nang",
      d2C: "📋 Tra QCVN 2025",
      d3Badge: "THIẾT KẾ & BẢN VẼ CAD",
      d3Title: "⚡ Dựng Sơ Đồ, Bản Vẽ CAD & Dự Toán BOQ",
      d3Desc: "So sánh MBBR/MBR/SBR/CAS, xuất 8 bản vẽ PDF TCVN, AutoCAD .DXF & Excel 12-sheet.",
      d3A: "⚡ Mở Bộ Dựng Sơ Đồ →",
      d3B: "⚡ Quyền lợi VIP",
      guidesHref: "guides/vi/index.html",
      toolsHref: "tools/vi/qcvn-14-40-2025-lookup.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=vi",
      studyHref: "study_pack.html?lang=vi"
    },
    es: {
      kicker: "🎯 RETO 90 SEGUNDOS · ADIVINA ANTES DE VER",
      mastered: "{n}/{tot} trampas dominadas",
      pickPrompt: "Elige por intuición — 1 sorpresa visual fija la fórmula 10× mejor que leer:",
      cycle: ["① Adivina", "② Sorpresa", "③ 1 Regla", "④ Prueba 60fps"],
      pills: ["1 · Zeta PAC", "2 · Lodo 20×", "3 · Cl₂ 7.6:1", "4 · Alc 7.14", "5 · 0.785 D²", "6 · SBR 2.5×"],
      rightTag: "✓ ¡EXACTO!",
      wrongTag: "⚡ ¡TRAMPA CLÁSICA DE PLANTA!",
      hookLbl: "Regla mental:",
      btnSim: "▶ Compruébalo en el Lab 60fps →",
      btnNext: "Otra trampa ↻",
      btnSrs: "📘 60 tarjetas SRS →",
      doorsLbl: "Elige Tu Objetivo Directo",
      d1Badge: "3 MIN/DÍA · GRATIS",
      d1Title: "🎓 Estudiar y Aprobar Exámenes",
      d1Desc: "200 preguntas por nivel, 60 tarjetas SRS offline y 6 laboratorios de fórmulas.",
      d1A: "📘 Abrir Study Pack →",
      d1B: "🎯 Ver 6 Labs de examen",
      d2Badge: "OPERACIÓN EN CAMPO",
      d2Title: "🔧 Auditar PTAR y Calcular",
      d2Desc: "Auditoría PTAR en 60 segundos, guías paso a paso y 30 calculadoras.",
      d2A: "🩺 Auditoría 60s →",
      d2B: "📘 Guías ES",
      d2C: "🧮 Calculadoras ES",
      d3Badge: "DISEÑO Y VIP",
      d3Title: "⚡ Diseñar Planta, CAD y BOQ",
      d3Desc: "Compara MBBR/MBR/SBR/CAS, exporta 8 planos PDF, .DXF y presupuesto Excel.",
      d3A: "⚡ Constructor PFD →",
      d3B: "⚡ Ver VIP",
      guidesHref: "guides/es/index.html",
      toolsHref: "tools/es/index.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=es",
      studyHref: "study_pack.html?lang=es"
    },
    ja: {
      kicker: "🎯 90秒アクティブ学習 · まず直感で予想する",
      mastered: "{n}/{tot} 問マスター",
      pickPrompt: "先に答えを予想してみてください — 1回の驚きは10回の暗記に勝ります：",
      cycle: ["① 直感予想", "② 驚き", "③ 記憶フック", "④ 60fps検証"],
      pills: ["1 · PACゼータ", "2 · 汚泥20×", "3 · 塩素7.6:1", "4 · アルカリ7.14", "5 · 0.785 D²", "6 · SBR 2.5×"],
      rightTag: "✓ 正解！",
      wrongTag: "⚡ 現場でよくある落とし穴！",
      hookLbl: "記憶フック：",
      btnSim: "▶ 60fpsシミュレーションで検証 →",
      btnNext: "次の問題 ↻",
      btnSrs: "📘 60枚SRSカードへ →",
      doorsLbl: "目的に合わせて1クリックで開始",
      d1Badge: "1日3分 · 完全無料",
      d1Title: "🎓 基礎理解＆試験対策",
      d1Desc: "4段階200問試験バンク、60枚SRS暗記カード、核心公式ラボ6種。",
      d1A: "📘 Study Packを開く →",
      d1B: "🎯 試験ラボ6種",
      d2Badge: "運転管理・トラブル対応",
      d2Title: "🔧 処理場60秒診断＆計算",
      d2Desc: "60秒ヘルス診断、5ステップ現場ガイド、30種の設計計算ツール。",
      d2A: "🩺 60秒診断 →",
      d2B: "📘 ガイド一覧",
      d2C: "🧮 計算ツール",
      d3Badge: "概略設計・VIP",
      d3Title: "⚡ プロセス設計・CAD＆見積",
      d3Desc: "MBBR/MBR/SBR/CAS比較、8枚組CAD PDF、.DXF、Excel概算書。",
      d3A: "⚡ 設計ビルダー →",
      d3B: "⚡ VIP特典",
      guidesHref: "guides/ja/index.html",
      toolsHref: "tools/ja/index.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=ja",
      studyHref: "study_pack.html?lang=ja"
    },
    zh: {
      kicker: "🎯 90 秒主动记忆 · 先猜后看，过目不忘",
      mastered: "已掌握 {n}/{tot} 个陷阱",
      pickPrompt: "凭直觉先选一个——猜错一次带来的惊讶，比死背手册牢记 10 倍：",
      cycle: ["① 先猜直觉", "② 反常识惊讶", "③ 1 句锚点", "④ 60fps 亲证"],
      pills: ["1 · PAC 反转", "2 · 污泥 20×", "3 · 折点 7.6:1", "4 · 碱度 7.14", "5 · 0.785 D²", "6 · SBR 2.5×"],
      rightTag: "✓ 回答精准！",
      wrongTag: "⚡ 经典水厂误区！",
      hookLbl: "记忆锚点：",
      btnSim: "▶ 进 60fps 仿真亲手验证 →",
      btnNext: "换一题 ↻",
      btnSrs: "📘 刷 60 张 SRS 闪卡 →",
      doorsLbl: "按目标直达，一步到位",
      d1Badge: "每天 3 分钟 · 免费",
      d1Title: "🎓 吃透原理与考证刷题",
      d1Desc: "200 道分级题库、60 张间隔重复 SRS 卡片与 6 个核心公式实验室。",
      d1A: "📘 打开学习包 →",
      d1B: "🎯 筛选 6 个考试仿真",
      d2Badge: "运维排障与核算",
      d2Title: "🔧 60 秒体检与工艺计算",
      d2Desc: "60 秒污水厂瓶颈体检、5 步排障手册与 30 款在线工程计算器。",
      d2A: "🩺 60 秒体检 →",
      d2B: "📘 排查指南",
      d2C: "🧮 工艺计算器",
      d3Badge: "方案设计与 VIP",
      d3Title: "⚡ 工艺比选、CAD 与概算",
      d3Desc: "一键对比 MBBR/MBR/SBR/CAS，导出 8 张 CAD PDF、.DXF 与 Excel 清单。",
      d3A: "⚡ 启动工艺生成器 →",
      d3B: "⚡ VIP 权益",
      guidesHref: "guides/zh/index.html",
      toolsHref: "tools/zh/index.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=zh",
      studyHref: "study_pack.html?lang=zh"
    },
    ar: {
      kicker: "🎯 تحدّي 90 ثانية · خمّن قبل أن ترى لترسيخ الفهم",
      mastered: "تم إتقان {n}/{tot} فخاً",
      pickPrompt: "اختر بحدسك أولاً — مفاجأة خطأ واحد تثبت المعادلة 10× أكثر من القراءة:",
      cycle: ["① خمّن", "② مفاجأة", "③ قاعدة واحدة", "④ إثبات 60fps"],
      pills: ["1 · زيتا PAC", "2 · حمأة 20×", "3 · كلور 7.6:1", "4 · قلوية 7.14", "5 · 0.785 D²", "6 · SBR 2.5×"],
      rightTag: "✓ إجابة دقيقة!",
      wrongTag: "⚡ فخ تشغيلي كلاسيكي!",
      hookLbl: "قاعدة التثبيت:",
      btnSim: "▶ أثبتها عملياً في محاكاة 60fps ←",
      btnNext: "فخ آخر ↻",
      btnSrs: "📘 60 بطاقة SRS ←",
      doorsLbl: "اختر مسارك المباشر دون تشتيت",
      d1Badge: "3 دقائق/يوم · مجاني",
      d1Title: "🎓 الدراسة واجتياز الاختبارات",
      d1Desc: "بنك 200 سؤال متدرج، 60 بطاقة تكرار متباعد SRS و6 مختبرات معادلات.",
      d1A: "📘 افتح حزمة الدراسة ←",
      d1B: "🎯 6 مختبرات للاختبار",
      d2Badge: "التشغيل وحل الأعطال",
      d2Title: "🔧 فحص المحطة والحسابات",
      d2Desc: "فحص صحة المحطة في 60 ثانية، أدلة 5 خطوات و30 حاسبة هندسية.",
      d2A: "🩺 فحص 60 ثانية ←",
      d2B: "📘 الأدلة",
      d2C: "🧮 الحاسبات",
      d3Badge: "التصميم و VIP",
      d3Title: "⚡ تصميم المحطة وCAD وBOQ",
      d3Desc: "قارن MBBR/MBR/SBR/CAS وصدّر 8 لوحات PDF و.DXF وجداول Excel.",
      d3A: "⚡ مصمم المحطات ←",
      d3B: "⚡ مزايا VIP",
      guidesHref: "guides/ar/index.html",
      toolsHref: "tools/ar/index.html",
      auditHref: "tools/wwtp-health-audit-retrofit.html?lang=ar",
      studyHref: "study_pack.html?lang=ar"
    }
  };

  // 6 iconic counter-intuitive engineering traps (strictly 0 QCVN/TCVN in non-VI!)
  const TRAPS = [
    {
      id: "pac_zeta",
      lab: "simulations/coagulation_lamella_lab.html",
      ans: 1,
      en: {
        q: "Your clarifier effluent is slightly cloudy. You double the PAC coagulant dose from 80 to 180 mg/L. What happens?",
        a: "A. Flocs grow bigger and water turns crystal clear",
        b: "B. Flocs break apart and water turns EVEN CLOUDIER",
        exp: "Overdosing PAC pushes colloid Zeta Potential past 0 mV into +20 mV (Charge Reversal) so particles repel each other again!",
        hook: "PAC sweet spot = 0 mV Zeta. Going past zero re-disperses turbidity — always Jar Test first."
      },
      vi: {
        q: "Nước bể lắng hóa lý đang hơi đục. Bạn tăng gấp đôi liều PAC từ 80 lên 180 mg/L. Chuyện gì xảy ra?",
        a: "A. Bông cặn to hơn và nước trong vắt hơn",
        b: "B. Bông cặn tan ra và nước ĐỤC NGẦU TRỞ LẠI",
        exp: "Quá liều PAC đẩy điện thế Zeta vượt qua 0 mV lên dương (+20 mV — đảo điện tích), làm các hạt keo lại đẩy nhau bung bông!",
        hook: "Điểm vàng keo tụ nằm đúng Zeta ≈ 0 mV. Châm quá tay làm nước đục ngược lại — luôn thử Jar Test!"
      },
      es: {
        q: "El clarificador sale algo turbio y duplicas la dosis de PAC de 80 a 180 mg/L. ¿Qué ocurre?",
        a: "A. Los flóculos crecen y el agua sale cristalina",
        b: "B. Los flóculos se rompen y el agua sale MÁS TURBIA",
        exp: "La sobredosis de PAC invierte el Potencial Zeta más allá de 0 mV a +20 mV (inversión de carga) y las partículas vuelven a repelerse.",
        hook: "El punto óptimo es Zeta ≈ 0 mV; pasarse re-estabiliza la turbidez."
      },
      ja: {
        q: "沈殿池の処理水がやや濁っています。PAC注入率を80→180 mg/Lへ倍増させるとどうなる？",
        a: "A. フロックが大きくなり透明になる",
        b: "B. フロックが再分散し、さらに濁る",
        exp: "PAC過剰注入でゼータ電位が0 mVを超えて+20 mVへ荷電反転し、微粒子同士が再び反発します。",
        hook: "凝集の最適点はゼータ電位 ≈ 0 mV。入れすぎは逆効果（必ずジャーテスト）。"
      },
      zh: {
        q: "沉淀池出水略微发浑，你把 PAC 投加量从 80 直接翻倍到 180 mg/L，会发生什么？",
        a: "A. 矾花更大，出水更清澈",
        b: "B. 胶体脱稳反转，出水反而更浑浊",
        exp: "过量投加 PAC 会把胶体 Zeta 电位推过 0 mV 变成 +20 mV（电荷反转），颗粒重新互相排斥！",
        hook: "PAC 黄金点是 Zeta ≈ 0 mV，宁可先做烧杯实验，绝不盲目翻倍。"
      },
      ar: {
        q: "مياه المروّق عكرة قليلاً، فضاعفت جرعة PAC من 80 إلى 180 ملغ/لتر. ماذا يحدث؟",
        a: "أ. تكبر الندف وتصبح المياه صافية تماماً",
        b: "ب. تتفكك الندف وتزداد المياه عكارة!",
        exp: "الجرعة الزائدة تدفع جهد زيتا لتجاوز 0 mV إلى +20 mV (انقلاب الشحنة) فتتنافر الجسيمات مجدداً!",
        hook: "النقطة الذهبية هي Zeta ≈ 0 mV — الزيادة المفرطة تعكس الترويب."
      }
    },
    {
      id: "sludge_20x",
      lab: "simulations/sludge_dewatering_lab.html",
      ans: 1,
      en: {
        q: "Dewatering waste sludge drops its moisture from 99% water to 80% water. How much smaller is the hauling volume?",
        a: "A. About 19% smaller (~1.2× less)",
        b: "B. Exactly 20 TIMES smaller (20 trucks → 1 truck!)",
        exp: "99% water = 1% dry solids; 80% water = 20% dry solids. Same dry mass at 20× concentration means 1/20th the wet volume!",
        hook: "99% → 80% moisture = 1% → 20% solids = 20 tanker trucks compressed into 1 dump truck."
      },
      vi: {
        q: "Ép bùn giảm độ ẩm từ 99% nước xuống còn 80% nước. Thể tích bùn phải thuê xe chở giảm đi bao nhiêu?",
        a: "A. Giảm khoảng 19% (~1,2 lần)",
        b: "B. Giảm ĐÚNG 20 LẦN (từ 20 xe bồn xuống còn 1 xe!)",
        exp: "Độ ẩm 99% là 1% chất khô; độ ẩm 80% là 20% chất khô. Cùng lượng bùn khô mà đặc lên 20 lần nên thể tích ướt giảm đúng 20 lần!",
        hook: "Đừng nhìn độ ẩm — hãy nhìn % chất khô (1% → 20% = 20 xe ép gọn còn 1 xe tải)."
      },
      es: {
        q: "Al deshidratar lodo de 99% de humedad a 80% de humedad, ¿cuánto se reduce el volumen a transportar?",
        a: "A. Un 19% menos (~1.2×)",
        b: "B. Exactamente 20 VECES menos (20 camiones → 1)",
        exp: "99% agua = 1% sólidos secos; 80% agua = 20% sólidos secos → volumen 20× menor.",
        hook: "Mira los sólidos secos (1% → 20%), no la humedad: 20 camiones pasan a 1."
      },
      ja: {
        q: "汚泥の含水率を99%から80%へ脱水すると、搬出体積はどれくらい減る？",
        a: "A. 約19%減（約1.2分の1）",
        b: "B. ちょうど20分の1（タンク車20台 → 1台！）",
        exp: "含水率99%＝固形分1%、含水率80%＝固形分20%。固形分濃度が20倍になるので体積は1/20になります！",
        hook: "含水率ではなく固形分％を見る（1%→20%＝体積1/20）。"
      },
      zh: {
        q: "污泥脱水使含水率从 99% 降到 80%，外运污泥体积缩小了多少？",
        a: "A. 大约缩小 19%（约 1.2 倍）",
        b: "B. 整整缩小 20 倍（20 车泥压成 1 车！）",
        exp: "99% 含水 = 1% 干固；80% 含水 = 20% 干固。干泥总量不变，浓度提高 20 倍，湿泥体积直接缩为 1/20！",
        hook: "别看含水率，看含固率（1%→20% = 20 车变 1 车）。"
      },
      ar: {
        q: "عند تجفيف الحمأة من رطوبة 99% إلى 80%، بكم ينخفض حجم النقل؟",
        a: "أ. ينخفض نحو 19% فقط",
        b: "ب. ينخفض 20 ضعفاً بالضبط (20 شاحنة → شاحنة واحدة!)",
        exp: "رطوبة 99% تعني 1% مواد صلبة، و80% تعني 20% مواد صلبة؛ أي تركيز 20 ضعفاً وحجم 1/20!",
        hook: "انظر لنسبة المواد الصلبة (1% → 20%) = 20 شاحنة تصبح شاحنة واحدة."
      }
    },
    {
      id: "cl2_breakpoint",
      lab: "simulations/breakpoint_chlorine_ph_lab.html",
      ans: 1,
      en: {
        q: "Effluent contains 2 mg/L Ammonia. You raise chlorine dose from 10 to 14 mg/L (Zone 3: 5:1–7.6:1). Residual chlorine will:",
        a: "A. Climb higher proportionally",
        b: "B. DROP DOWN toward zero!",
        exp: "Between 5:1 and 7.6:1 Cl₂:NH₃-N, extra chlorine destroys existing chloramines into N₂ gas — residual plunges until you cross the 7.6:1 breakpoint!",
        hook: "The 7.6:1 Valley: adding more chlorine inside Zone 3 makes your meter fall before free Cl₂ rises."
      },
      vi: {
        q: "Nước sau lắng còn 2 mg/L Amoni. Bạn tăng liều Clo từ 10 lên 14 mg/L (vùng 5:1–7,6:1). Clo dư đo được sẽ:",
        a: "A. Tăng lên tương ứng theo liều châm",
        b: "B. TỤT NGƯỢC VỀ GẦN 0!",
        exp: "Trong vùng 5:1 đến 7,6:1, Clo mới châm vào quay sang phá hủy Chloramine thành khí N₂ — nên càng châm Clo dư càng tụt trước khi vượt điểm gãy 7,6:1!",
        hook: "Thung lũng Điểm Gãy 7,6:1: châm lỡ cỡ ở giữa làm Clo dư rơi tụt về 0."
      },
      es: {
        q: "Con 2 mg/L de NH₃-N, subes la dosis de cloro de 10 a 14 mg/L (relación 5:1–7.6:1). El cloro residual:",
        a: "A. Sube proporcionalmente",
        b: "B. CAE hacia cero!",
        exp: "En la Zona 3 (5:1 a 7.6:1), el cloro extra destruye las cloraminas hasta cruzar el punto de quiebre 7.6:1.",
        hook: "Valle 7.6:1: más cloro en Zona 3 hace bajar el medidor antes de subir el cloro libre."
      },
      ja: {
        q: "アンモニア2 mg/L含有水で塩素注入を10→14 mg/L（比5:1〜7.6:1）に増やすと残留塩素は？",
        a: "A. 比例して上昇する",
        b: "B. ゼロ付近まで急降下する！",
        exp: "5:1〜7.6:1の領域では追加塩素がクロラミンを分解するため、不連続点7.6:1を超えるまで残留塩素が下がります。",
        hook: "不連続点7.6:1の谷：途中で塩素を増やすと逆に残留値が落ちる。"
      },
      zh: {
        q: "出水中含 2 mg/L 氨氮，你将加氯量从 10 提高到 14 mg/L（5:1～7.6:1 区间），余氯读数会：",
        a: "A. 随之线性升高",
        b: "B. 反而一路掉向零！",
        exp: "在 5:1～7.6:1 的第 3 区，新投加的氯会先把氯胺氧化分解成氮气，跨过 7.6:1 折点后游离余氯才上升！",
        hook: "7.6:1 折点低谷：加氯加到半山腰，余氯越加越低。"
      },
      ar: {
        q: "بوجود 2 ملغ/لتر أمونيا، رفعت جرعة الكلور من 10 إلى 14 ملغ/لتر (نسبة 5:1–7.6:1). الكلور المتبقي:",
        a: "أ. يرتفع طردياً مع الجرعة",
        b: "ب. يهبط نحو الصفر!",
        exp: "في المنطقة 3 (5:1–7.6:1) يدمّر الكلور الإضافي الكلورامينات حتى تتجاوز نقطة الكسر 7.6:1.",
        hook: "وادي 7.6:1: إضافة الكلور في المنتصف تُسقط القراءة قبل صعود الكلور الحر."
      }
    },
    {
      id: "alk_714",
      lab: "simulations/alkalinity_nitrification_lab.html",
      ans: 1,
      en: {
        q: "Soft municipal wastewater (Alkalinity 160 mg/L) oxidizes 35 mg/L NH₄⁺-N with NO anoxic zone. What happens to aeration pH?",
        a: "A. Stays steady near pH 7.2 because DO is high",
        b: "B. Crashes below pH 6.0 and stalls nitrification!",
        exp: "Nitrification destroys 7.14 mg CaCO₃ per mg NH₄-N: 35 × 7.14 = 250 mg/L consumed > 160 mg/L available! With zero buffer left, pH plunges.",
        hook: "Rule 7.14 & 3.57: Nitrification eats 7.14× alkalinity; Pre-Anoxic gives back 3.57× for FREE."
      },
      vi: {
        q: "Nước thải độ kiềm 160 mg/L đem Nitrat hóa 35 mg/L Amoni mà KHÔNG có bể Anoxic. pH bể Aerotank sẽ:",
        a: "A. Ổn định quanh pH 7,2 miễn là sục đủ khí DO",
        b: "B. TỤT THẢM DƯỚI pH 6,0 làm tê liệt vi sinh Nitrat!",
        exp: "Mỗi mg NH₄⁺-N bị oxy hóa ăn mất 7,14 mg kiềm: 35 × 7,14 = 250 mg/L > 160 mg/L đầu vào! Cạn đệm kiềm là pH rơi tự do ngay.",
        hook: "Quy tắc 7,14 & 3,57: Hiếu khí ăn 7,14× kiềm; có ngăn Anoxic được hoàn miễn phí 3,57×."
      },
      es: {
        q: "Agua blanda (Alcalinidad 160 mg/L) nitrifica 35 mg/L NH₄-N SIN zona anóxica. ¿Qué pasa con el pH?",
        a: "A. Queda estable en 7.2 si el OD es alto",
        b: "B. Cae bajo pH 6.0 y detiene la nitrificación!",
        exp: "35 × 7.14 = 250 mg/L CaCO₃ consumidos > 160 mg/L disponibles; sin amortiguador el pH se desploma.",
        hook: "Regla 7.14 / 3.57: Nitrificar consume 7.14×; desnitrificar devuelve 3.57× gratis."
      },
      ja: {
        q: "アルカリ度160 mg/Lの水で無酸素槽なしにNH₄-Nを35 mg/L硝化すると曝気槽のpHは？",
        a: "A. DOが十分ならpH 7.2付近で安定",
        b: "B. pH 6.0未満へ急落し硝化が停止する！",
        exp: "硝化は7.14倍のアルカリ度を消費（35×7.14＝250 > 160 mg/L）。緩衝能が尽きてpHが急落します。",
        hook: "7.14消費・3.57回収の法則：無酸素槽があれば半分タダで回収できる。"
      },
      zh: {
        q: "进水碱度 160 mg/L，无缺氧区直接硝化 35 mg/L 氨氮，好氧池 pH 会怎样？",
        a: "A. 只要 DO 充足，pH 稳定在 7.2 左右",
        b: "B. 暴跌至 pH 6.0 以下导致硝化瘫痪！",
        exp: "每硝化 1 mg 氨氮消耗 7.14 mg 碱度：35 × 7.14 = 250 > 160 mg/L，缓冲耗尽 pH 直接雪崩！",
        hook: "7.14 与 3.57 铁律：硝化吃 7.14 倍碱度，反硝化免费还 3.57 倍。"
      },
      ar: {
        q: "مياه بقلوية 160 ملغ/لتر تؤكسد 35 ملغ/لتر أمونيا بدون حوض لا هوائي (Anoxic). ماذا يحدث لـ pH؟",
        a: "أ. يبقى ثابتاً عند 7.2 طالما الأكسجين مرتفع",
        b: "ب. ينهار تحت pH 6.0 وتتوقف النترتة!",
        exp: "35 × 7.14 = 250 ملغ/لتر قلوية مستهلكة أكبر من 160 المتاحة فينهار الـ pH فوراً.",
        hook: "قاعدة 7.14 و3.57: النترتة تستهلك 7.14× وإزالة النترات تستعيد 3.57× مجاناً."
      }
    },
    {
      id: "radius_0785",
      lab: "simulations/pipe_tank_head_math_lab.html",
      ans: 1,
      en: {
        q: "On an exam, you plug Radius (r) instead of Diameter (D) into Circular Area = 0.785 × D². Your answer is off by:",
        a: "A. 2× too small (half)",
        b: "B. 4× too small (only 25% of true area!)",
        exp: "Because D is squared, (D/2)² = D²/4! That single slip makes every clarifier SOR & tank volume wrong by 400%.",
        hook: "A circle fills 78.5% of its bounding square D × D — always use DIAMETER with 0.785."
      },
      vi: {
        q: "Trong công thức diện tích bể tròn A = 0,785 × D², nếu bấm nhầm Bán kính (R) thay cho Đường kính (D), diện tích bị hụt:",
        a: "A. Hụt đi 2 lần (còn một nửa)",
        b: "B. Hụt đi ĐÚNG 4 LẦN (chỉ còn 25% bể thật!)",
        exp: "Vì bình phương (D/2)² = D²/4! Một lỗi nhỏ bấm nhầm R thay D làm sai luôn SOR và thể tích bể gấp 400%.",
        hook: "Hình tròn luôn chiếm 78,5% hình vuông D × D bao quanh nó — nhớ 0,785 luôn đi với ĐƯỜNG KÍNH D."
      },
      es: {
        q: "Si introduces el Radio (r) en lugar del Diámetro (D) en Área = 0.785 × D², tu error es de:",
        a: "A. 2× menor (la mitad)",
        b: "B. 4× menor (solo 25% del área real!)",
        exp: "Al estar al cuadrado, (D/2)² = D²/4 — subestimas el área y el volumen por un factor de 4.",
        hook: "Un círculo ocupa el 78.5% del cuadrado D × D: 0.785 siempre usa DIÁMETRO."
      },
      ja: {
        q: "円面積 A = 0.785 × D² に直径Dではなく半径rを誤入力すると、面積はどれだけ狂う？",
        a: "A. 2分の1（半分）",
        b: "B. 4分の1（真の面積の25%だけ！）",
        exp: "2乗されるため (D/2)² = D²/4 となり、沈殿池SORも槽容量も4倍ずれてしまいます。",
        hook: "円は外接正方形 D×D の78.5%：0.785は必ず直径Dとセット。"
      },
      zh: {
        q: "在圆面积公式 A = 0.785 × D² 中，如果不小心把半径 R 当成直径 D 代入，结果会偏小多少？",
        a: "A. 偏小 2 倍（一半）",
        b: "B. 整整偏小 4 倍（只有真实面积的 25%！）",
        exp: "因为是平方项 (D/2)² = D²/4，一次看错半径就会让二沉池表面负荷和池容全错 4 倍！",
        hook: "圆占外切正方形 D×D 的 78.5%——0.785 永远配直径 D。"
      },
      ar: {
        q: "إذا أدخلت نصف القطر r بدل القطر D في مساحة الدائرة 0.785 × D²، بكم ينقص الناتج؟",
        a: "أ. النصف (2× أصغر)",
        b: "ب. الربع بالضبط (4× أصغر — 25% فقط!)",
        exp: "بسبب التربيع (D/2)² = D²/4؛ خطأ واحد يغيّر المساحة والحمل السطحي 4 أضعاف!",
        hook: "الدائرة تملأ 78.5% من المربع D×D — الرقم 0.785 يرتبط دائماً بالقطر D."
      }
    },
    {
      id: "sbr_decant",
      lab: "simulations/sbr_cycle_lab.html",
      ans: 1,
      en: {
        q: "A 2-basin SBR decants each 6-hour batch in 45 minutes. What peak flow hits the downstream UV / chlorine channel?",
        a: "A. Equal to average daily flow Q_avg",
        b: "B. 2.5× to 4.0× higher than Q_avg!",
        exp: "Squeezing 3 hours of inflow out through a decanter in 45 min creates a massive hydraulic surge that washes out undersized UV/Cl₂ basins!",
        hook: "SBR Decant Trap: Never size downstream UV or Chlorine tanks for Q_avg — always check Q_decant!"
      },
      vi: {
        q: "Hệ 2 bể SBR gom nước suốt chu kỳ rồi xả gạn (Decant) gọn trong 45 phút. Bể khử trùng UV/Clo phía sau phải gánh lưu lượng:",
        a: "A. Bằng đúng lưu lượng trung bình Q_tb",
        b: "B. Gấp 2,5 đến 4,0 LẦN Q_tb!",
        exp: "Dồn hàng giờ nước thải xả vọt qua Decanter trong 45 phút tạo sóng đỉnh cực lớn, làm trượt Coliform ở bể khử trùng nếu tính theo Q_tb!",
        hook: "Bẫy xả gạn SBR: Luôn tính bể khử trùng phía sau theo đỉnh Q_decant (hoặc thêm bể đệm)."
      },
      es: {
        q: "Un SBR descarga cada lote de 6 h en solo 45 min. ¿Qué caudal pico golpea al canal UV / cloro aguas abajo?",
        a: "A. Igual al caudal medio Q_prom",
        b: "B. De 2.5× a 4.0× superior a Q_prom!",
        exp: "Vaciar varias horas de afluente en 45 minutos crea un pico hidráulico que desborda la desinfección si no se dimensiona para Q_decant.",
        hook: "Trampa SBR: Dimensiona UV/Cloro para el caudal pico de decantación, no para Q_prom."
      },
      ja: {
        q: "SBR（回分式）が6時間分の処理水を45分で一気に放流すると、後段UV・塩素槽へのピーク流量は？",
        a: "A. 日平均流量 Q_avg と同じ",
        b: "B. Q_avg の2.5〜4.0倍のサージ流量！",
        exp: "短時間デカントによる瞬間ピーク流量を見落とすと、消毒槽の滞留時間不足で放流基準を超過します。",
        hook: "SBRの罠：後段消毒設備は必ずデカント瞬間ピーク流量で設計する。"
      },
      zh: {
        q: "双池 SBR 把 6 小时周期的出水集中在 45 分钟内滗水排出，下游 UV/消毒池承受的瞬时流量是：",
        a: "A. 等于平均流量 Q_avg",
        b: "B. 高达 Q_avg 的 2.5～4.0 倍！",
        exp: "短时间集中滗水会产生剧烈水力冲击，按平均流量设计的紫外或接触池会直接失效！",
        hook: "SBR 滗水陷阱：下游消毒必按瞬时滗水峰值流量校核。"
      },
      ar: {
        q: "حوض SBR يصرّف دفعة 6 ساعات خلال 45 دقيقة فقط. ما التدفق الذروي الذي يضرب حوض التعقيم UV/الكلور؟",
        a: "أ. مساوٍ للمتوسط اليومي Q_avg",
        b: "ب. أعلى بـ 2.5 إلى 4.0 أضعاف Q_avg!",
        exp: "التصريف السريع يولّد موجة ذروة هيدروليكية تُفشل التعقيم ما لم يُصمّم على ذروة Decant.",
        hook: "فخ SBR: صمّم التعقيم اللاحق دائماً على تدفق الذروة Q_decant."
      }
    }
  ];

  let curIdx = 0;
  let picked = null;
  let mastered = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) saved.forEach((id) => mastered.add(id));
  } catch (_) {}

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      const l = window.WaterTechI18n.getLang();
      if (UI[l]) return l;
    }
    const u = new URLSearchParams(location.search).get("lang");
    if (u && UI[u]) return u;
    const s = localStorage.getItem("wt_lang") || "en";
    return UI[s] ? s : "en";
  }

  function saveMastered() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(mastered))); } catch (_) {}
  }

  function render() {
    const host = document.getElementById("wt-guided-stage");
    if (!host) return;
    const lang = getLang();
    const u = UI[lang] || UI.en;
    host.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    const trap = TRAPS[curIdx];
    const t = trap[lang] || trap.en;
    const pct = u.mastered.replace("{n}", String(mastered.size)).replace("{tot}", String(TRAPS.length));

    const optClass = (i) => {
      if (picked === null) return "gt-opt";
      if (i === trap.ans) return "gt-opt correct";
      if (i === picked && picked !== trap.ans) return "gt-opt wrong";
      return "gt-opt dim";
    };

    const pillsHtml = `<div class="gt-pills" role="tablist" aria-label="Switch engineering trap">${TRAPS.map((tr, idx) => {
      const done = mastered.has(tr.id);
      const label = (u.pills && u.pills[idx]) || String(idx + 1);
      return `<button type="button" class="gt-pill${idx === curIdx ? " active" : ""}${done ? " done" : ""}" data-trap-idx="${idx}">${done ? "✓ " : ""}${label}</button>`;
    }).join("")}</div>`;

    const cycleHtml = `<div class="gt-cycle">${(u.cycle || []).map((s) => `<span class="gt-step">${s}</span>`).join('<span class="gt-arr">→</span>')}</div>`;

    const revealHtml = picked === null
      ? `<div class="gt-pre-foot">${cycleHtml}<div class="gt-hint">${u.pickPrompt}</div></div>`
      : `<div class="gt-reveal ${picked === trap.ans ? "ok" : "trap"}">
          <div class="gt-rev-tag">${picked === trap.ans ? u.rightTag : u.wrongTag}</div>
          <p class="gt-rev-exp">${t.exp}</p>
          <div class="gt-hook"><strong>💡 ${u.hookLbl}</strong> ${t.hook}</div>
          <div class="gt-rev-actions">
            <button type="button" class="gt-btn-sim" id="gt-open-sim" data-lab="${trap.lab}">${u.btnSim}</button>
            <button type="button" class="gt-btn-sec" id="gt-next-trap">${u.btnNext}</button>
            <a class="gt-link-srs" href="${u.studyHref}">${u.btnSrs}</a>
          </div>
        </div>`;

    host.innerHTML = `
      <div class="gt-card" aria-label="90-Second Active Recall Challenge">
        <div class="gt-head">
          <span class="gt-kicker">${u.kicker}</span>
          <span class="gt-progress">${pct}</span>
        </div>
        ${pillsHtml}
        <div class="gt-q">${t.q}</div>
        <div class="gt-opts" role="group" aria-label="Answer choices">
          <button type="button" class="${optClass(0)}" data-guess="0">${t.a}</button>
          <button type="button" class="${optClass(1)}" data-guess="1">${t.b}</button>
        </div>
        ${revealHtml}
      </div>

      <div class="gd-col" aria-label="${u.doorsLbl}">
        <div class="gd-lbl">${u.doorsLbl}</div>
        <div class="gd-stack">
          <div class="gd-door">
            <span class="gd-badge ok">${u.d1Badge}</span>
            <div class="gd-title">${u.d1Title}</div>
            <div class="gd-desc">${u.d1Desc}</div>
            <div class="gd-actions">
              <a class="gd-cta primary" href="${u.studyHref}">${u.d1A}</a>
              <button type="button" class="gd-cta" id="gd-filter-exam">${u.d1B}</button>
            </div>
          </div>
          <div class="gd-door">
            <span class="gd-badge cyan">${u.d2Badge}</span>
            <div class="gd-title">${u.d2Title}</div>
            <div class="gd-desc">${u.d2Desc}</div>
            <div class="gd-actions">
              <a class="gd-cta primary" href="${u.auditHref}">${u.d2A}</a>
              <a class="gd-cta" href="${u.guidesHref}">${u.d2B}</a>
              <a class="gd-cta" href="${u.toolsHref}">${u.d2C}</a>
            </div>
          </div>
          <div class="gd-door">
            <span class="gd-badge gold">${u.d3Badge}</span>
            <div class="gd-title">${u.d3Title}</div>
            <div class="gd-desc">${u.d3Desc}</div>
            <div class="gd-actions">
              <button type="button" class="gd-cta gold" id="gd-open-builder">${u.d3A}</button>
              <button type="button" class="gd-cta" id="gd-open-vip">${u.d3B}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll("[data-trap-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        curIdx = Number(btn.getAttribute("data-trap-idx")) || 0;
        picked = null;
        render();
      });
    });

    host.querySelectorAll("[data-guess]").forEach((btn) => {
      btn.addEventListener("click", () => {
        picked = Number(btn.getAttribute("data-guess"));
        mastered.add(trap.id);
        saveMastered();
        render();
      });
    });

    const simBtn = host.querySelector("#gt-open-sim");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        const href = simBtn.getAttribute("data-lab");
        if (window.WaterTechOpenLab) window.WaterTechOpenLab(href);
        else location.href = href;
      });
    }

    const nextBtn = host.querySelector("#gt-next-trap");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        curIdx = (curIdx + 1) % TRAPS.length;
        picked = null;
        render();
      });
    }

    const examBtn = host.querySelector("#gd-filter-exam");
    if (examBtn) {
      examBtn.addEventListener("click", () => {
        const pBtn = document.querySelector('.path-card[data-path="exam"]');
        if (pBtn) pBtn.click();
        const sec = document.getElementById("labs-section");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const bBtn = host.querySelector("#gd-open-builder");
    if (bBtn) {
      bBtn.addEventListener("click", () => {
        if (window.WaterTechOpenLab) window.WaterTechOpenLab("simulations/custom_process_builder.html");
        else location.href = "simulations/custom_process_builder.html";
      });
    }

    const vBtn = host.querySelector("#gd-open-vip");
    if (vBtn) {
      vBtn.addEventListener("click", () => {
        if (window.WaterTechVIP && typeof window.WaterTechVIP.openModal === "function") {
          window.WaterTechVIP.openModal("vip");
        } else {
          const tb = document.getElementById("topbar-vip-btn");
          if (tb) tb.click();
        }
      });
    }
  }

  window.addEventListener("watertech:langchange", render);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
