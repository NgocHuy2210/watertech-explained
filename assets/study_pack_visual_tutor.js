/**
 * WaterTech Explained — Visual 10-Chapter Mental-Model SVGs, Inline Lab Modal & Embedded Socratic AI Tutor
 * - Zero external dependencies; 100% offline-ready in Web & Android Hybrid OTA.
 * - Uses existing window.WaterTechChat.queryInline() (Cloud AI + Offline Qwen3 / Local Verified KB fallback).
 */
(function () {
  if (window.WaterTechStudyVisualTutor) return;

  const ROLE_KEY = "wt_tutor_role_v1";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTutorRole() {
    try {
      const saved = localStorage.getItem(ROLE_KEY);
      if (saved === "student" || saved === "ops" || saved === "design") return saved;
      const appRole = localStorage.getItem("wt_active_role_v1");
      if (appRole === "ops") return "ops";
      if (appRole === "design") return "design";
    } catch (_) {}
    return "student";
  }

  function setTutorRole(role) {
    if (role !== "student" && role !== "ops" && role !== "design") return;
    try { localStorage.setItem(ROLE_KEY, role); } catch (_) {}
    window.dispatchEvent(new CustomEvent("watertech:tutorrole", { detail: { role } }));
  }

  const UI = {
    vi: {
      tutorTitle: "🧑‍🏫 Gia sư AI kèm 1-1",
      roles: { student: "🎓 Gia sư Sinh viên", ops: "🔧 Cố vấn Vận hành", design: "📐 Đồng thiết kế" },
      rolePrompt: {
        student: "Vai: Gia sư Sinh viên (dễ hiểu, trực quan)",
        ops: "Vai: Kỹ sư trưởng Vận hành (thực chiến hiện trường)",
        design: "Vai: Kỹ sư Chủ trì Thiết kế (thông số & hệ số an toàn)",
      },
      hintBtn: "💡 Bí quá? Nhờ Gia sư AI gợi ý (không lộ đáp án)",
      hintTitle: "💡 Gợi ý từng bước từ Gia sư AI (chưa lộ đáp án)",
      hintThinking: "⏳ Gia sư đang xem đề và chuẩn bị gợi ý 2 bước...",
      whyWrong: (letter) => `🔍 Vì sao chọn ${letter} lại sai?`,
      explainSimple: "🎓 Giảng lại thật dễ hiểu",
      realPlant: "🏭 Ca sự cố nhà máy",
      openLabChip: "🔬 Xem mô phỏng trực quan",
      chAskIntuition: "💡 Giải thích bản chất bằng ví dụ đời thường",
      chAskTraps: "⚠️ 3 lỗi sinh viên hay sai nhất chương này",
      chAskPractice: "✏️ Ra cho tôi 1 bài tập số nhanh để tự tính",
      probAskSteps: "🪜 Giải thích chậm lại từng bước đổi đơn vị",
      probAskTrap: "⚠️ Vì sao bẫy này ngoài thực tế hay gặp?",
      probAskVariant: "🎲 Đổi số liệu cho tôi tự giải lại 1 bài tương tự",
      inputPlaceholder: "Chưa hiểu chỗ nào? Hỏi Gia sư AI ngay tại đây...",
      sendBtn: "Hỏi →",
      thinking: "⏳ Gia sư AI đang soạn lời giải trực quan...",
      cloudTag: "✨ Gia sư AI Online",
      llmTag: "🧠 Gia sư AI Offline (Qwen3)",
      offlineTag: "⚡ Kho kiến thức Offline",
      retryOnline: "↻ Thử gọi AI Online",
      openChatLink: "Mở khung chat lớn ↗",
      backToStudy: "← Quay lại Study Pack",
      openNewTab: "↗ Mở toàn màn hình",
      tutorBtn: "🧑‍🏫 Gia sư AI",
      playLabOverlay: "▶ Chạy mô phỏng trực quan",
    },
    en: {
      tutorTitle: "🧑‍🏫 1-on-1 AI Tutor",
      roles: { student: "🎓 Student Tutor", ops: "🔧 Plant Ops Coach", design: "📐 Design Mentor" },
      rolePrompt: {
        student: "Role: Student Tutor (intuitive, step-by-step)",
        ops: "Role: Chief Plant Operator (field checks & fixes)",
        design: "Role: Lead Design Engineer (sizing & safety margins)",
      },
      hintBtn: "💡 Stuck? Ask AI Tutor for a Socratic hint (no spoilers)",
      hintTitle: "💡 Socratic Hint from AI Tutor (answer hidden)",
      hintThinking: "⏳ AI Tutor is preparing a 2-step hint...",
      whyWrong: (letter) => `🔍 Why is choice ${letter} wrong?`,
      explainSimple: "🎓 Explain step-by-step intuitively",
      realPlant: "🏭 Plant Incident Drill",
      openLabChip: "🔬 Open interactive visual lab",
      chAskIntuition: "💡 Explain the core intuition with an analogy",
      chAskTraps: "⚠️ Top 3 exam traps in this chapter",
      chAskPractice: "✏️ Give me 1 quick numerical mini-problem",
      probAskSteps: "🪜 Walk through the unit conversions slowly",
      probAskTrap: "⚠️ Why does this trap happen in real plants?",
      probAskVariant: "🎲 Give me a fresh numerical variant to try",
      inputPlaceholder: "Still unsure about a step? Ask your AI Tutor here...",
      sendBtn: "Ask →",
      thinking: "⏳ AI Tutor is crafting a clear visual explanation...",
      cloudTag: "✨ Online AI Tutor",
      llmTag: "🧠 Offline AI Tutor (Qwen3)",
      offlineTag: "⚡ Offline Verified KB",
      retryOnline: "↻ Retry Online AI",
      openChatLink: "Open full chat ↗",
      backToStudy: "← Back to Study Pack",
      openNewTab: "↗ Open full screen",
      tutorBtn: "🧑‍🏫 AI Tutor",
      playLabOverlay: "▶ Launch interactive lab",
    },
    es: {
      tutorTitle: "🧑‍🏫 Tutor IA 1 a 1",
      roles: { student: "🎓 Tutor Estudiante", ops: "🔧 Coach Operación", design: "📐 Mentor Diseño" },
      rolePrompt: {
        student: "Eres un Tutor de Ingeniería de Aguas Residuales. Explica con intuición física, paso a paso y verificación de unidades, sin tono académico seco.",
        ops: "Eres Jefe de Planta PTAR. Enfócate en síntomas de campo, pruebas rápidas (DO/pH/SV30) y acciones correctivas inmediatas.",
        design: "Eres Ingeniero Proyectista Senior PTAR. Enfócate en criterios de diseño, factores de seguridad y caudales pico.",
      },
      hintBtn: "💡 ¿Atascado? Pide una pista al Tutor IA (sin spoiler)",
      hintTitle: "💡 Pista socrática del Tutor IA (sin revelar la respuesta)",
      hintThinking: "⏳ Preparando pista de 2 pasos...",
      whyWrong: (letter) => `🔍 ¿Por qué la opción ${letter} es incorrecta?`,
      explainSimple: "🎓 Explicar paso a paso fácil",
      realPlant: "🏭 Caso de Falla Real",
      openLabChip: "🔬 Abrir simulación visual",
      chAskIntuition: "💡 Explicar la intuición física con un ejemplo",
      chAskTraps: "⚠️ 3 errores más frecuentes en examen",
      chAskPractice: "✏️ Dame 1 ejercicio numérico rápido",
      probAskSteps: "🪜 Explicar despacio las conversiones de unidades",
      probAskTrap: "⚠️ ¿Por qué ocurre esta trampa en planta?",
      probAskVariant: "🎲 Cambia los números para practicar otro igual",
      inputPlaceholder: "¿Dudas en algún paso? Pregunta al Tutor IA...",
      sendBtn: "Enviar →",
      thinking: "⏳ El Tutor IA está preparando la explicación...",
      cloudTag: "✨ Tutor IA Online",
      llmTag: "🧠 Tutor IA Offline (Qwen3)",
      offlineTag: "⚡ Base Offline",
      retryOnline: "↻ Reintentar Online",
      openChatLink: "Abrir chat completo ↗",
      backToStudy: "← Volver al Study Pack",
      openNewTab: "↗ Pantalla completa",
      tutorBtn: "🧑‍🏫 Tutor IA",
      playLabOverlay: "▶ Abrir simulación visual",
    },
    ja: {
      tutorTitle: "🧑‍🏫 AI 個別チューター",
      roles: { student: "🎓 学生向け家庭教師", ops: "🔧 運転管理コーチ", design: "📐 プロセス設計メンター" },
      rolePrompt: {
        student: "あなたは下水処理工学の親切な家庭教師です。物理的直感と単位換算の手順をわかりやすく説明してください。",
        ops: "あなたは下水処理場の熟練運転管理者です。現場の症状、DO/pH/SV30の確認と即応策に焦点を当ててください。",
        design: "あなたは上級プロセス設計技術者です。設計諸元・安全率・時間最大水理チェックを重視してください。",
      },
      hintBtn: "💡 ヒントが欲しい？AIチューターに聞く（答えは隠す）",
      hintTitle: "💡 AIチューターからの段階ヒント（ネタバレなし）",
      hintThinking: "⏳ 2ステップのヒントを作成中...",
      whyWrong: (letter) => `🔍 なぜ選択肢 ${letter} は間違い？`,
      explainSimple: "🎓 初心者向けにステップ解説",
      realPlant: "🏭 現場トラブル演習",
      openLabChip: "🔬 視覚シミュレーションを開く",
      chAskIntuition: "💡 身近なたとえで本質を解説",
      chAskTraps: "⚠️ この章でよくある3つの計算ミス",
      chAskPractice: "✏️ 数値練習問題を1問出して",
      probAskSteps: "🪜 単位換算をゆっくり解説して",
      probAskTrap: "⚠️ 現場でなぜこのミスが起きる？",
      probAskVariant: "🎲 数値を変えた類題を出して",
      inputPlaceholder: "わからない箇所をAIチューターに質問...",
      sendBtn: "質問 →",
      thinking: "⏳ AIチューターが解説を作成中...",
      cloudTag: "✨ オンライン AI チューター",
      llmTag: "🧠 オフライン AI (Qwen3)",
      offlineTag: "⚡ オフラインKB",
      retryOnline: "↻ オンライン再試行",
      openChatLink: "チャット全画面 ↗",
      backToStudy: "← Study Pack に戻る",
      openNewTab: "↗ 別タブで開く",
      tutorBtn: "🧑‍🏫 AIチューター",
      playLabOverlay: "▶ シミュレーション起動",
    },
    zh: {
      tutorTitle: "🧑‍🏫 AI 一对一导师",
      roles: { student: "🎓 学生导师", ops: "🔧 运行教练", design: "📐 设计顾问" },
      rolePrompt: {
        student: "你是一位耐心的污水处理专业导师，用直觉比喻、清晰分步和单位换算讲解核心原理，避免枯燥说教。",
        ops: "你是资深水厂运行厂长，聚焦现场症状、DO/pH/SV30快检与即时调控对策。",
        design: "你是高级水处理工艺设计总工，聚焦设计参数、安全系数与高峰水力校核。",
      },
      hintBtn: "💡 卡壳了？让 AI 导师给提示（不剧透答案）",
      hintTitle: "💡 AI 导师启发提示（暂不公布答案）",
      hintThinking: "⏳ AI 导师正在准备两步提示...",
      whyWrong: (letter) => `🔍 为什么选 ${letter} 不对？`,
      explainSimple: "🎓 用大白话分步再讲一遍",
      realPlant: "🏭 水厂故障实战",
      openLabChip: "🔬 打开可视化仿真实验",
      chAskIntuition: "💡 用生活类比讲清本章本质",
      chAskTraps: "⚠️ 本章考试最容易踩的 3 个坑",
      chAskPractice: "✏️ 出一道快速计算小练习给我",
      probAskSteps: "🪜 放慢讲一下单位换算步骤",
      probAskTrap: "⚠️ 工程现场为什么常遇到这个陷阱？",
      probAskVariant: "🎲 换一组数字让我再练一题",
      inputPlaceholder: "哪一步没看懂？直接问 AI 导师...",
      sendBtn: "提问 →",
      thinking: "⏳ AI 导师正在整理清晰解答...",
      cloudTag: "✨ 在线 AI 导师",
      llmTag: "🧠 离线 AI 导师 (Qwen3)",
      offlineTag: "⚡ 离线知识库",
      retryOnline: "↻ 重试在线 AI",
      openChatLink: "打开完整对话 ↗",
      backToStudy: "← 返回学习宝典",
      openNewTab: "↗ 全屏打开",
      tutorBtn: "🧑‍🏫 AI 导师",
      playLabOverlay: "▶ 启动交互仿真",
    },
    ar: {
      tutorTitle: "🧑‍🏫 معلّم الذكاء الاصطناعي 1-إلى-1",
      roles: { student: "🎓 معلّم للطلاب", ops: "🔧 مدرّب تشغيل", design: "📐 مستشار تصميم" },
      rolePrompt: {
        student: "أنت معلّم هندسة معالجة مياه صرف متعاون للطلاب. اشرح الحدس الفيزيائي وتحويل الوحدات خطوة بخطوة ببساطة.",
        ops: "أنت مشرف تشغيل محطة معالجة. ركّز على أعراض الحوض وفحوصات DO/pH/SV30 والإجراء الفوري.",
        design: "أنت مهندس تصميم عمليات أول. ركّز على معايير التحجيم ومعاملات الأمان وتدفق الذروة.",
      },
      hintBtn: "💡 هل تحتاج تلميحاً؟ اسأل المعلّم (دون كشف الإجابة)",
      hintTitle: "💡 تلميح توجيهي من المعلّم الذكي (الإجابة مخفية)",
      hintThinking: "⏳ جارٍ تجهيز تلميح من خطوتين...",
      whyWrong: (letter) => `🔍 لماذا الخيار ${letter} خاطئ؟`,
      explainSimple: "🎓 اشرحها ببساطة خطوة بخطوة",
      realPlant: "🏭 حالة عطل ميدانية",
      openLabChip: "🔬 فتح المحاكاة التفاعلية",
      chAskIntuition: "💡 اشرح الجوهر بمثال يومي بسيط",
      chAskTraps: "⚠️ أشهر 3 أخطاء في هذا الفصل",
      chAskPractice: "✏️ أعطني تمريناً رقمياً سريعاً",
      probAskSteps: "🪜 اشرح تحويل الوحدات ببطء",
      probAskTrap: "⚠️ لماذا يحدث هذا الفخ في المحطات؟",
      probAskVariant: "🎲 بدّل الأرقام لأحل مسألة مشابهة",
      inputPlaceholder: "اسأل المعلّم الذكي عن أي خطوة غير واضحة...",
      sendBtn: "اسأل ←",
      thinking: "⏳ المعلّم الذكي يجهّز الشرح...",
      cloudTag: "✨ معلّم AI أونلاين",
      llmTag: "🧠 معلّم AI أوفلاين (Qwen3)",
      offlineTag: "⚡ قاعدة المعرفة أوفلاين",
      retryOnline: "↻ إعادة المحاولة أونلاين",
      openChatLink: "فتح المحادثة الكاملة ↗",
      backToStudy: "→ العودة للحزمة الدراسية",
      openNewTab: "↗ ملء الشاشة",
      tutorBtn: "🧑‍🏫 المعلّم الذكي",
      playLabOverlay: "▶ تشغيل المحاكاة التفاعلية",
    },
  };

  function getUi(lang) {
    return UI[lang] || UI.en;
  }

  /* ── 10 Crisp Engineering Vector SVG Mental Models (Zero Text Walls!) ── */
  function renderChapterSvg(chId, lang) {
    const vi = lang === "vi";
    const C = {
      sky: "#0ea5e9",
      ok: "#10b981",
      warn: "#f59e0b",
      err: "#ef4444",
      purp: "#8b5cf6",
      ink: "currentColor",
      mut: "var(--muted, #94a3b8)",
      box: "var(--surface, #0a1829)",
      bdr: "var(--border, rgba(148,163,184,0.3))",
    };
    const svgOpen = `<svg class="ch-svg-diagram" viewBox="0 0 420 112" role="img" aria-label="${esc(chId)} visual diagram" xmlns="http://www.w3.org/2000/svg">`;
    switch (chId) {
      case "ch01":
        return `${svgOpen}
          <rect x="8" y="14" width="112" height="44" rx="9" fill="${C.box}" stroke="${C.sky}" stroke-width="1.6"/>
          <text x="64" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.sky}">Q (m³/d)</text>
          <text x="64" y="48" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Lưu lượng ×24 từ m³/h" : "Flow ×24 from m³/h"}</text>
          <text x="132" y="41" text-anchor="middle" font-size="16" font-weight="900" fill="${C.ink}">×</text>
          <rect x="145" y="14" width="110" height="44" rx="9" fill="${C.box}" stroke="${C.warn}" stroke-width="1.6"/>
          <text x="200" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="${C.warn}">C (mg/L)</text>
          <text x="200" y="48" text-anchor="middle" font-size="9.5" fill="${C.mut}">1 mg/L = 1 g/m³</text>
          <path d="M261 36 L284 36" stroke="${C.ok}" stroke-width="2.2" marker-end="url(#arr01)"/>
          <text x="272" y="29" text-anchor="middle" font-size="9" font-weight="700" fill="${C.mut}">÷1000</text>
          <rect x="290" y="14" width="122" height="44" rx="9" fill="rgba(16,185,129,0.12)" stroke="${C.ok}" stroke-width="1.8"/>
          <text x="351" y="33" text-anchor="middle" font-size="12" font-weight="900" fill="${C.ok}">${vi ? "Tải lượng (kg/ng)" : "Load (kg/day)"}</text>
          <text x="351" y="48" text-anchor="middle" font-size="9.5" fill="${C.mut}">US: MGD × mg/L × 8.34</text>
          <defs><marker id="arr01" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="${C.ok}"/></marker></defs>
          <text x="10" y="80" font-size="10" font-weight="700" fill="${C.mut}">BOD₅/COD:</text>
          <rect x="82" y="71" width="96" height="14" rx="4" fill="rgba(239,68,68,0.22)" stroke="${C.err}" stroke-width="1"/>
          <text x="130" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="${C.err}">&lt; 0.25 ${vi ? "Khó SH" : "Refractory"}</text>
          <rect x="184" y="71" width="108" height="14" rx="4" fill="rgba(245,158,11,0.2)" stroke="${C.warn}" stroke-width="1"/>
          <text x="238" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="${C.warn}">0.25–0.45 ${vi ? "Trung bình" : "Moderate"}</text>
          <rect x="298" y="71" width="114" height="14" rx="4" fill="rgba(16,185,129,0.2)" stroke="${C.ok}" stroke-width="1"/>
          <text x="355" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="${C.ok}">≥ 0.50 ${vi ? "Dễ sinh học" : "Biodegradable"}</text>
          <text x="210" y="103" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Nguyên tắc vàng: COD ≥ BOD₅ · TKN = N hữu cơ + NH₄⁺-N" : "Core law: COD ≥ BOD₅ · TKN = Organic-N + NH₄⁺-N"}</text>
        </svg>`;
      case "ch02":
        return `${svgOpen}
          <rect x="8" y="16" width="84" height="66" rx="9" fill="${C.box}" stroke="${C.sky}" stroke-width="1.5"/>
          <text x="50" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "SCR Tinh" : "Fine Screen"}</text>
          <text x="50" y="54" text-anchor="middle" font-size="9.5" fill="${C.ink}">1–2 mm</text>
          <text x="50" y="68" text-anchor="middle" font-size="8.5" fill="${C.mut}">${vi ? "Lỗ tròn MBR" : "Punch-hole"}</text>
          <path d="M94 49 L114 49" stroke="${C.sky}" stroke-width="2"/>
          <rect x="116" y="16" width="156" height="66" rx="9" fill="rgba(14,165,233,0.08)" stroke="${C.sky}" stroke-width="1.8"/>
          <text x="194" y="32" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "Bể Lắng Cát v = 0,3 m/s" : "Grit Tank v = 0.3 m/s"}</text>
          <circle cx="148" cy="48" r="5" fill="${C.ok}"/><text x="158" y="51" font-size="9" font-weight="700" fill="${C.ok}">${vi ? "Hữu cơ SG 1,05 → trôi" : "Organics SG 1.05 → float"}</text>
          <circle cx="148" cy="67" r="5" fill="${C.warn}"/><text x="158" y="70" font-size="9" font-weight="700" fill="${C.warn}">${vi ? "Cát SG 2,65 ↓ lắng đáy" : "Sand SG 2.65 ↓ sinks"}</text>
          <path d="M274 49 L294 49" stroke="${C.sky}" stroke-width="2"/>
          <rect x="296" y="16" width="116" height="66" rx="9" fill="${C.box}" stroke="${C.ok}" stroke-width="1.5"/>
          <text x="354" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ok}">${vi ? "Lắng Sơ Cấp" : "Primary Clarifier"}</text>
          <text x="354" y="53" text-anchor="middle" font-size="9.5" fill="${C.ink}">−50–70% TSS</text>
          <text x="354" y="68" text-anchor="middle" font-size="9" fill="${C.mut}">−25–40% BOD₅</text>
          <text x="210" y="102" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Lamella nghiêng 55–60° tự trượt bùn · SOR lắng I: 30–50 m³/m²·ng" : "Lamella 55–60° self-cleaning · Primary SOR: 30–50 m³/m²·d"}</text>
        </svg>`;
      case "ch03":
        return `${svgOpen}
          <rect x="8" y="16" width="114" height="64" rx="9" fill="rgba(239,68,68,0.08)" stroke="${C.err}" stroke-width="1.5"/>
          <text x="65" y="35" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.err}">${vi ? "1. Khuấy Nhanh" : "1. Rapid Mix"}</text>
          <text x="65" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}">G = 600–1000 s⁻¹</text>
          <text x="65" y="66" text-anchor="middle" font-size="9" fill="${C.mut}">t = 15–45 s · PAC / Alum</text>
          <path d="M124 48 L142 48" stroke="${C.mut}" stroke-width="2"/>
          <rect x="144" y="16" width="118" height="64" rx="9" fill="rgba(245,158,11,0.09)" stroke="${C.warn}" stroke-width="1.5"/>
          <text x="203" y="35" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.warn}">${vi ? "2. Tạo Bông Chậm" : "2. Flocculation"}</text>
          <text x="203" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="${C.ink}">G = 20–70 s⁻¹</text>
          <text x="203" y="66" text-anchor="middle" font-size="9" fill="${C.mut}">t = 15–30 min · Gt ≤ 10⁵</text>
          <path d="M264 48 L282 48" stroke="${C.mut}" stroke-width="2"/>
          <rect x="284" y="16" width="128" height="64" rx="9" fill="rgba(14,165,233,0.1)" stroke="${C.sky}" stroke-width="1.8"/>
          <text x="348" y="35" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "3. Tuyển Nổi DAF" : "3. DAF 4–6 bar"}</text>
          <text x="348" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.ink}">${vi ? "Bọt mịn 30–60 μm ↑" : "30–60 μm bubbles ↑"}</text>
          <text x="348" y="66" text-anchor="middle" font-size="9" fill="${C.mut}">R = 15–30% · A/S 0.01–0.04</text>
          <text x="210" y="101" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Fenton tối ưu pH 2,8–3,5 · GAC EBCT 10–20 phút · FeCl₃ khử P: Fe:P = 1,5–2,5" : "Fenton pH 2.8–3.5 · GAC EBCT 10–20 min · Chemical P Fe:P = 1.5–2.5"}</text>
        </svg>`;
      case "ch04":
        return `${svgOpen}
          <rect x="12" y="12" width="170" height="46" rx="9" fill="rgba(14,165,233,0.1)" stroke="${C.sky}" stroke-width="1.8"/>
          <text x="97" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="${C.sky}">${vi ? "Bể Hiếu Khí (Aerotank)" : "Aeration Basin (CAS)"}</text>
          <text x="97" y="46" text-anchor="middle" font-size="9.2" fill="${C.ink}">F/M 0.2–0.4 · DO 2 mg/L · SRT</text>
          <path d="M184 35 L222 35" stroke="${C.sky}" stroke-width="2"/>
          <rect x="224" y="12" width="182" height="46" rx="9" fill="rgba(16,185,129,0.1)" stroke="${C.ok}" stroke-width="1.8"/>
          <text x="315" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="${C.ok}">${vi ? "Bể Lắng Đợt II" : "Secondary Clarifier"}</text>
          <text x="315" y="46" text-anchor="middle" font-size="9.2" fill="${C.ink}">SOR 16–28 · WOR ≤ 185 m³/m·d</text>
          <path d="M268 58 L268 69 L96 69 L96 60" fill="none" stroke="${C.warn}" stroke-width="1.7" stroke-dasharray="4 2"/>
          <text x="182" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="${C.warn}">↺ RAS (50–100% Q)</text>
          <text x="355" y="69" text-anchor="middle" font-size="9" font-weight="800" fill="${C.err}">↓ WAS (${vi ? "Điều khiển SRT" : "Controls SRT"})</text>
          <text x="12" y="96" font-size="10" font-weight="800" fill="${C.mut}">SVI:</text>
          <rect x="46" y="85" width="96" height="16" rx="4" fill="rgba(245,158,11,0.18)" stroke="${C.warn}" stroke-width="1"/>
          <text x="94" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="${C.warn}">&lt;80 ${vi ? "Bùn già/vụn" : "Pin-floc"}</text>
          <rect x="148" y="85" width="128" height="16" rx="4" fill="rgba(16,185,129,0.2)" stroke="${C.ok}" stroke-width="1.2"/>
          <text x="212" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="${C.ok}">80–150 mL/g (${vi ? "Lắng chuẩn" : "Optimal"})</text>
          <rect x="282" y="85" width="126" height="16" rx="4" fill="rgba(239,68,68,0.2)" stroke="${C.err}" stroke-width="1"/>
          <text x="345" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="${C.err}">&gt;150 ${vi ? "Bùn sợi Bulking" : "Bulking"}</text>
        </svg>`;
      case "ch05":
        return `${svgOpen}
          <rect x="8" y="16" width="116" height="58" rx="9" fill="rgba(139,92,246,0.12)" stroke="${C.purp}" stroke-width="1.6"/>
          <text x="66" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.purp}">${vi ? "1. Kỵ Khí (Bio-P)" : "1. Anaerobic"}</text>
          <text x="66" y="49" text-anchor="middle" font-size="9" fill="${C.ink}">ORP &lt; −200 mV</text>
          <text x="66" y="63" text-anchor="middle" font-size="8.8" fill="${C.mut}">${vi ? "Không O₂, không NO₃⁻" : "No O₂, no NO₃⁻"}</text>
          <path d="M126 45 L142 45" stroke="${C.mut}" stroke-width="2"/>
          <rect x="144" y="16" width="126" height="58" rx="9" fill="rgba(16,185,129,0.11)" stroke="${C.ok}" stroke-width="1.6"/>
          <text x="207" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ok}">${vi ? "2. Thiếu Khí (Anoxic)" : "2. Anoxic (Denit)"}</text>
          <text x="207" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}">NO₃⁻ → N₂↑ (+3.57 Alk)</text>
          <text x="207" y="63" text-anchor="middle" font-size="8.8" fill="${C.mut}">DO &lt; 0.3 · ORP ±50 mV</text>
          <path d="M272 45 L288 45" stroke="${C.mut}" stroke-width="2"/>
          <rect x="290" y="16" width="122" height="58" rx="9" fill="rgba(14,165,233,0.12)" stroke="${C.sky}" stroke-width="1.8"/>
          <text x="351" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "3. Hiếu Khí (Nitrat)" : "3. Aerobic (Nit)"}</text>
          <text x="351" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}">NH₄⁺ → NO₃⁻ (−7.14 Alk)</text>
          <text x="351" y="63" text-anchor="middle" font-size="8.8" fill="${C.mut}">DO ≥ 2.0 · 4.57 O₂/N</text>
          <path d="M350 74 L350 90 L206 90 L206 76" fill="none" stroke="${C.warn}" stroke-width="1.8" stroke-dasharray="4 2"/>
          <text x="278" y="103" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.warn}">${vi ? "↺ Tuần hoàn nội bộ IR = 200–400% Q · MBBR điền đầy ≤ 60% · SBR 5 pha" : "↺ Internal Recycle IR = 200–400% Q · MBBR fill ≤ 60% · SBR 5 phases"}</text>
        </svg>`;
      case "ch06":
        return `${svgOpen}
          <rect x="10" y="12" width="194" height="86" rx="10" fill="rgba(139,92,246,0.09)" stroke="${C.purp}" stroke-width="1.7"/>
          <text x="107" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="${C.purp}">${vi ? "UASB 3 Pha (GLS)" : "UASB 3-Phase GLS"}</text>
          <text x="107" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="${C.ok}">↑ Biogas (~65% CH₄ · 0.35 Nm³/kg COD)</text>
          <text x="107" y="63" text-anchor="middle" font-size="9.5" fill="${C.ink}">${vi ? "Vận tốc dâng v_up ≤ 1,5 m/h" : "Upflow v_up ≤ 1.5 m/h"}</text>
          <text x="107" y="80" text-anchor="middle" font-size="9" fill="${C.mut}">OLR 5–15 kg COD/m³·d · VA/Alk &lt; 0.3</text>
          <rect x="218" y="12" width="192" height="86" rx="10" fill="rgba(245,158,11,0.09)" stroke="${C.warn}" stroke-width="1.7"/>
          <text x="314" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="${C.warn}">${vi ? "Ép Bùn: Quy Tắc Giảm 20×" : "Dewatering: 20× Cut"}</text>
          <rect x="232" y="42" width="94" height="24" rx="5" fill="rgba(14,165,233,0.28)" stroke="${C.sky}" stroke-width="1.2"/>
          <text x="279" y="57" text-anchor="middle" font-size="9.2" font-weight="800" fill="${C.ink}">1% DS (100% V)</text>
          <text x="340" y="58" text-anchor="middle" font-size="13" font-weight="900" fill="${C.ok}">→</text>
          <rect x="352" y="42" width="44" height="24" rx="5" fill="rgba(16,185,129,0.28)" stroke="${C.ok}" stroke-width="1.4"/>
          <text x="374" y="57" text-anchor="middle" font-size="9" font-weight="800" fill="${C.ok}">20%</text>
          <text x="314" y="83" text-anchor="middle" font-size="9.2" font-weight="700" fill="${C.ok}">${vi ? "Giảm 95% thể tích · Van Kleeck VSR ≥ 38%" : "−95% wet volume · Van Kleeck VSR ≥ 38%"}</text>
        </svg>`;
      case "ch07":
        return `${svgOpen}
          <rect x="8" y="18" width="90" height="58" rx="9" fill="rgba(14,165,233,0.1)" stroke="${C.sky}" stroke-width="1.6"/>
          <text x="53" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">MBR</text>
          <text x="53" y="52" text-anchor="middle" font-size="9" fill="${C.ink}">15–25 LMH</text>
          <text x="53" y="65" text-anchor="middle" font-size="8.5" fill="${C.mut}">MLSS 8–12 g/L</text>
          <path d="M100 47 L114 47" stroke="${C.mut}" stroke-width="2"/>
          <rect x="116" y="18" width="76" height="58" rx="9" fill="${C.box}" stroke="${C.ok}" stroke-width="1.5"/>
          <text x="154" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ok}">UF</text>
          <text x="154" y="52" text-anchor="middle" font-size="9" fill="${C.ink}">0.02 μm</text>
          <text x="154" y="65" text-anchor="middle" font-size="8.5" fill="${C.mut}">SDI₁₅ ≤ 3</text>
          <path d="M194 47 L208 47" stroke="${C.mut}" stroke-width="2"/>
          <rect x="210" y="18" width="94" height="58" rx="9" fill="rgba(139,92,246,0.12)" stroke="${C.purp}" stroke-width="1.6"/>
          <text x="257" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.purp}">RO (TFC)</text>
          <text x="257" y="52" text-anchor="middle" font-size="9" fill="${C.ink}">CF = 1/(1−R)</text>
          <text x="257" y="65" text-anchor="middle" font-size="8.5" fill="${C.err}">Cl₂ &lt; 0.05!</text>
          <path d="M306 47 L320 47" stroke="${C.mut}" stroke-width="2"/>
          <rect x="322" y="18" width="90" height="58" rx="9" fill="rgba(16,185,129,0.12)" stroke="${C.ok}" stroke-width="1.8"/>
          <text x="367" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="${C.ok}">${vi ? "Tháp Giải Nhiệt" : "Cooling Tower"}</text>
          <text x="367" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}">SiO₂ ≤ 150</text>
          <text x="367" y="65" text-anchor="middle" font-size="8.5" fill="${C.mut}">BD = E/(CoC−1)</text>
          <text x="210" y="99" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Tăng thu hồi RO 75% → 90% làm CF tăng vọt 4× → 10× (đóng cáu SiO₂)" : "Raising RO recovery 75% → 90% spikes CF 4× → 10× (silica scaling risk)"}</text>
        </svg>`;
      case "ch08":
        return `${svgOpen}
          <rect x="10" y="14" width="224" height="68" rx="9" fill="rgba(14,165,233,0.08)" stroke="${C.sky}" stroke-width="1.7"/>
          <text x="122" y="29" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "Bể Tiếp Xúc Clo Zíc-Zắc (L:B ≥ 40:1)" : "Baffled Cl₂ Contact Tank (L:W ≥ 40:1)"}</text>
          <path d="M24 44 L216 44 M216 44 L216 58 L24 58 L24 72 L218 72" fill="none" stroke="${C.ok}" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="65" y1="36" x2="65" y2="52" stroke="${C.bdr}" stroke-width="2.5"/>
          <line x1="125" y1="50" x2="125" y2="66" stroke="${C.bdr}" stroke-width="2.5"/>
          <line x1="185" y1="36" x2="185" y2="52" stroke="${C.bdr}" stroke-width="2.5"/>
          <rect x="248" y="14" width="162" height="68" rx="9" fill="rgba(139,92,246,0.1)" stroke="${C.purp}" stroke-width="1.6"/>
          <text x="329" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.purp}">CT = C × T₁₀  |  UV-C</text>
          <text x="329" y="51" text-anchor="middle" font-size="9.2" fill="${C.ink}">${vi ? "Clo bột 65% · Javen 12,5%" : "HTH 65% · NaOCl 12.5%"}</text>
          <text x="329" y="67" text-anchor="middle" font-size="9" fill="${C.warn}">UV 254 nm · UVT = 10^(−A₂₅₄)</text>
          <text x="210" y="101" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Bẫy bơm định lượng: 30' ON / 30' OFF = chỉ chạy 12h/ng (cần bơm gấp 2×!)" : "Dosing trap: 30m ON / 30m OFF = 12 active h/d (requires 2× pump rate)"}</text>
        </svg>`;
      case "ch09":
        return `${svgOpen}
          <rect x="10" y="12" width="214" height="84" rx="9" fill="${C.box}" stroke="${C.sky}" stroke-width="1.6"/>
          <text x="117" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.sky}">${vi ? "Trắc Dọc HGL (Tính Ngược ←)" : "Plant HGL (Compute Upstream ←)"}</text>
          <polyline points="24,42 74,42 78,52 126,52 130,63 176,63 180,74 214,74" fill="none" stroke="${C.ok}" stroke-width="2.5"/>
          <text x="48" y="38" text-anchor="middle" font-size="8.5" fill="${C.ink}">${vi ? "Hiếu khí" : "Aeration"}</text>
          <text x="102" y="48" text-anchor="middle" font-size="8.5" fill="${C.ink}">${vi ? "Lắng II" : "Clarifier"}</text>
          <text x="152" y="59" text-anchor="middle" font-size="8.5" fill="${C.ink}">${vi ? "Khử trùng" : "Disinf."}</text>
          <text x="196" y="88" text-anchor="middle" font-size="8.5" font-weight="800" fill="${C.warn}">${vi ? "Mực lũ←" : "Flood←"}</text>
          <rect x="236" y="12" width="174" height="84" rx="9" fill="rgba(245,158,11,0.09)" stroke="${C.warn}" stroke-width="1.6"/>
          <text x="323" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.warn}">VFD: P ∝ N³  &amp;  NPSH</text>
          <path d="M254 78 Q304 75 384 36" fill="none" stroke="${C.warn}" stroke-width="2.4"/>
          <circle cx="352" cy="51" r="4" fill="${C.ok}"/>
          <text x="323" y="68" text-anchor="middle" font-size="9.2" font-weight="700" fill="${C.ok}">80% N → 51.2% P (−49% kW)</text>
          <text x="323" y="87" text-anchor="middle" font-size="8.8" fill="${C.mut}">NPSHa &gt; NPSHr · 1 bar = 10.2 m</text>
        </svg>`;
      case "ch10":
      default:
        return `${svgOpen}
          <rect x="14" y="20" width="184" height="68" rx="9" fill="rgba(14,165,233,0.08)" stroke="${C.sky}" stroke-width="1.6"/>
          <line x1="22" y1="36" x2="190" y2="36" stroke="${C.sky}" stroke-width="1.4" stroke-dasharray="4 3"/>
          <rect x="52" y="28" width="108" height="44" rx="4" fill="${C.box}" stroke="${C.ink}" stroke-width="2"/>
          <text x="106" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="${C.ok}">↓ W (${vi ? "Bể RỖNG" : "EMPTY Tank"})</text>
          <text x="106" y="64" text-anchor="middle" font-size="9" fill="${C.mut}">FS = W / F_b ≥ 1.20</text>
          <text x="106" y="83" text-anchor="middle" font-size="9.5" font-weight="800" fill="${C.err}">↑↑ F_b = V_ngập × γ_w</text>
          <rect x="212" y="20" width="198" height="68" rx="9" fill="rgba(16,185,129,0.09)" stroke="${C.ok}" stroke-width="1.6"/>
          <text x="311" y="38" text-anchor="middle" font-size="10.5" font-weight="800" fill="${C.ok}">${vi ? "An Toàn & Quy Chuẩn 2025" : "Safety & Compliance"}</text>
          <text x="311" y="55" text-anchor="middle" font-size="9.2" fill="${C.ink}">O₂: 19.5–23.5% · LEL &lt; 10% · H₂S</text>
          <text x="311" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="${C.warn}">${vi ? "QCVN 14 & 40:2025 (Bỏ hệ số K)" : "US EPA · Title 22 · OSHA 1910.146"}</text>
          <text x="210" y="103" text-anchor="middle" font-size="9.5" fill="${C.mut}">${vi ? "Kiểm tra khí theo đúng thứ tự: 1. O₂ → 2. %LEL cháy nổ → 3. Khí độc H₂S/CO" : "Confined space test order: 1. O₂ → 2. %LEL Combustibles → 3. Toxic H₂S/CO"}</text>
        </svg>`;
    }
  }

  /* ── Inline Fullscreen Interactive Lab Modal (keeps student right inside Study Pack!) ── */
  function openInlineLab(simFile, title, lang) {
    const clean = String(simFile || "").replace(/^\.\.\//, "").replace(/^simulations\//, "");
    if (!clean) return;
    const t = getUi(lang);
    let modal = document.getElementById("sp-lab-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "sp-lab-modal";
      modal.className = "sp-lab-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `
        <div class="sp-lab-bar">
          <button type="button" class="btn" id="sp-lab-close" style="padding:6px 12px;font-size:12.5px;"></button>
          <strong id="sp-lab-title" style="font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></strong>
          <a id="sp-lab-ext" class="btn btn-primary" target="_blank" rel="noopener" style="padding:6px 11px;font-size:12px;"></a>
        </div>
        <iframe id="sp-lab-iframe" title="Interactive WaterTech Lab" allow="fullscreen"></iframe>
      `;
      document.body.appendChild(modal);
      modal.querySelector("#sp-lab-close").addEventListener("click", closeInlineLab);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeInlineLab();
      });
    }
    const url = `simulations/${clean}?embed=1&lang=${encodeURIComponent(lang || "vi")}`;
    modal.querySelector("#sp-lab-close").textContent = t.backToStudy;
    modal.querySelector("#sp-lab-title").textContent = title || clean;
    const ext = modal.querySelector("#sp-lab-ext");
    ext.textContent = t.openNewTab;
    ext.href = `simulations/${clean}`;
    modal.querySelector("#sp-lab-iframe").src = url;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeInlineLab() {
    const modal = document.getElementById("sp-lab-modal");
    if (!modal) return;
    modal.classList.remove("open");
    const ifr = modal.querySelector("#sp-lab-iframe");
    if (ifr) ifr.src = "about:blank";
    document.body.style.overflow = "";
  }

  /* ── Embedded Socratic AI Tutor Companion (Multi-Turn Inline Coaching) ── */
  function getChatBridge() {
    const wins = [window];
    try { if (window.parent && window.parent !== window) wins.push(window.parent); } catch (_) {}
    try { if (window.top && window.top !== window && window.top !== window.parent) wins.push(window.top); } catch (_) {}
    for (let i = 0; i < wins.length; i++) {
      try {
        const w = wins[i];
        if (w && w.WaterTechChat && typeof w.WaterTechChat.queryInline === "function") {
          return w.WaterTechChat;
        }
      } catch (_) {}
    }
    return null;
  }

  function formatTutorParagraphs(md) {
    let s = String(md || "").trim();
    // Break inline numbered emoji sections (e.g. "1) 🚨 ... 2) 🔧 ... 3) 🎯 ...") onto crisp separate paragraphs
    s = s.replace(/\s+(?=(?:[2-5]\)|[2-5]\.)\s*(?:🚨|🔧|🎯|💡|🪜|❌|✅|⚠️))/g, "\n\n");
    return s;
  }

  function renderTutorBody(res) {
    const formatted = formatTutorParagraphs((res && res.answer) || "");
    if (!formatted) return (res && res.html) || "";
    const bridge = getChatBridge();
    if (bridge && typeof bridge.renderRichText === "function") {
      try {
        return bridge.renderRichText(formatted).replace(/\n{2,}/g, "<br><br>").replace(/\n/g, "<br>");
      } catch (_) {}
    }
    return renderSimpleMarkdown(formatted);
  }

  function renderSimpleMarkdown(md) {
    let h = esc(md || "");
    h = h.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    const lines = h.split(/\n+/);
    return lines.map((ln) => `<p>${ln}</p>`).join("");
  }

  async function askTutor(prompt, history, elementName, lang, extraOpts) {
    // 1. Prefer unified WaterTechChat bridge on current window or parent/top (Android App #lab-iframe!)
    let bridge = getChatBridge();
    if (!bridge) {
      // Brief wait if deferred watertech_chat.js is finishing initial boot
      for (let i = 0; i < 6 && !bridge; i++) {
        await new Promise((r) => setTimeout(r, 150));
        bridge = getChatBridge();
      }
    }
    const curRole = getTutorRole();
    const isStudyTier = curRole !== "design";
    if (bridge) {
      return bridge.queryInline(prompt, Object.assign({
        history: history || [],
        elementName: elementName || "Study Pack Tutor",
        concise: false,
        studyTutor: isStudyTier,
        tutorRole: curRole,
      }, extraOpts || {}));
    }

    // 2. Direct API fallback (also seamlessly routed through Rust wt_api_fetch on Android App!)
    const endpoint = window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
    try {
      const proKey = (localStorage.getItem("wt_pro_key") || "").trim();
      const deviceId = (localStorage.getItem("wt_device_id") || "wt_sp_tutor").trim();
      const uiLang = lang || (localStorage.getItem("wt_lang") || "vi");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: prompt,
          page: "study_pack.html",
          lab_title: elementName || "Study Pack Tutor",
          history: Array.isArray(history) ? history.slice(-4) : [],
          pro_key: proKey,
          device_id: deviceId,
          lang: uiLang,
          study_tutor: isStudyTier,
          tutor_role: curRole,
        }),
      });
      const data = await res.json();
      if (res.status === 429 && data && data.kb_answer) {
        return {
          ok: true,
          answer: data.kb_answer,
          html: renderSimpleMarkdown(data.kb_answer),
          source: "offline_kb",
          fromLocalKB: true,
          rateLimited: true,
          limitNote: data.error || "",
          fallbackReason: "limit",
        };
      }
      if (!res.ok) {
        return { ok: false, error: (data && data.error) || `HTTP ${res.status}` };
      }
      const ans = (data && data.answer) || "";
      return {
        ok: true,
        answer: ans,
        html: renderSimpleMarkdown(ans),
        source: "cloud",
        aiTier: (data && data.ai_tier) || "",
        remaining: data && typeof data.remaining === "number" ? data.remaining : undefined,
        limit: data && typeof data.limit === "number" ? data.limit : undefined,
      };
    } catch (err) {
      return { ok: false, error: (err && err.message) || "Offline — cannot reach AI Tutor." };
    }
  }

  function formatFallbackHint(reason, lang) {
    const vi = lang === "vi";
    if (!reason) return "";
    if (reason === "limit") return vi ? "Hết lượt Online · Sổ tay KB (Không giới hạn)" : "Daily quota reached · Unlimited KB";
    if (reason === "offline") return vi ? "Đang không có mạng" : "Device offline";
    if (reason === "timeout") return vi ? "Mạng/VPN phản hồi chậm" : "Network/VPN timeout";
    if (reason === "network") return vi ? "Không nối được máy chủ AI (kiểm tra mạng/VPN)" : "Cannot reach AI API (check network/VPN)";
    return String(reason).slice(0, 40);
  }

  function buildSourceBadgeRow(res, t, lang, allowRetry) {
    const isLlm = Boolean(res && res.fromOfflineLlm);
    const isKb = Boolean(res && res.fromLocalKB);
    const vi = lang === "vi";
    if (!isLlm && !isKb) {
      const tier = res && res.aiTier;
      const rem = res && typeof res.remaining === "number" ? res.remaining : null;
      const lim = res && typeof res.limit === "number" ? res.limit : null;
      let badgeTxt = t.cloudTag || "✨ Online AI";
      let hintTxt = "";
      if (tier === "study_cache") {
        badgeTxt = vi ? "⚡ Gia sư Ôn thi (Tức thì)" : "⚡ Study Tutor (Instant)";
        hintTxt = vi ? "0 lượt · 50 câu/ngày" : "0 quota · 50/day free";
      } else if (tier === "study_free") {
        badgeTxt = vi ? "🎓 Gia sư Ôn thi Free" : "🎓 Free Study Tutor";
        if (rem !== null && lim) hintTxt = vi ? `còn ${rem}/${lim} lượt hôm nay` : `${rem}/${lim} left today`;
      }
      return `<div class="sp-tutor-badge-row"><span class="sp-tutor-badge cloud">${esc(badgeTxt)}</span>${hintTxt ? `<span class="sp-tutor-hint">${esc(hintTxt)}</span>` : ""}</div>`;
    }
    const cls = isLlm ? "llm" : "kb";
    const lbl = isLlm ? (t.llmTag || "🧠 Offline AI (Qwen3)") : (t.offlineTag || "⚡ Offline KB");
    const hint = formatFallbackHint(res.fallbackReason, lang);
    const showRetry = allowRetry && res.fallbackReason !== "limit";
    return `<div class="sp-tutor-badge-row">` +
      `<span class="sp-tutor-badge ${cls}">${esc(lbl)}</span>` +
      (hint ? `<span class="sp-tutor-hint">${esc(hint)}</span>` : "") +
      (showRetry ? `<button type="button" class="sp-tutor-retry" data-tutor-retry="1">${esc(t.retryOnline || "↻ Retry Online")}</button>` : "") +
    `</div>`;
  }

  function buildRoleInstruction(lang) {
    const t = getUi(lang);
    const r = getTutorRole();
    return (t.rolePrompt && t.rolePrompt[r]) || UI.en.rolePrompt.student;
  }

  function renderRolePillsHtml(lang) {
    const t = getUi(lang);
    const cur = getTutorRole();
    return `<div class="sp-tutor-roles" role="group" aria-label="AI Tutor Persona">` +
      ["student", "ops", "design"].map((rk) =>
        `<button type="button" class="sp-role-chip" data-tutor-role="${rk}" aria-pressed="${cur === rk ? "true" : "false"}">${esc(t.roles[rk])}</button>`
      ).join("") +
    `</div>`;
  }

  /* 1. Pre-Answer Socratic Hint Button (never reveals the final answer!) */
  function mountQuizHint(hostEl, ctx) {
    if (!hostEl) return;
    const lang = ctx.lang || "vi";
    const t = getUi(lang);
    hostEl.innerHTML = `
      <div class="sp-hint-wrap">
        <button type="button" class="btn sp-hint-btn" data-req-hint="1">${esc(t.hintBtn)}</button>
        <div class="sp-tutor-reply" data-hint-out="1" style="display:none;"></div>
      </div>
    `;
    const btn = hostEl.querySelector("[data-req-hint]");
    const out = hostEl.querySelector("[data-hint-out]");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      out.style.display = "block";
      out.innerHTML = `<div class="sp-tutor-loading">${esc(t.hintThinking)}</div>`;
      const qShort = String(ctx.question || "").slice(0, 170);
      const socraticPrompt = lang === "vi"
        ? `[GỢI Ý SOCRATIC · CẤM LỘ ĐÁP ÁN A/B/C/D · KHÔNG CHÀO · ≤90 TỪ] ${buildRoleInstruction("vi")}. Đề: "${qShort}". Chỉ gợi ý 2 bước ngắn: 1) Quy luật/công thức lõi cần dùng; 2) Bẫy đơn vị/điều kiện cần chú ý để tự suy ra đáp án.`
        : `[SOCRATIC HINT · NEVER REVEAL ANSWER · NO GREETING · <=90 WORDS] ${buildRoleInstruction(lang)}. Q: "${qShort}". Give ONLY 2 brief nudges: 1) Core equation/principle; 2) Unit trap to watch.`;
      const res = await askTutor(socraticPrompt, [], `${ctx.chapterTitle} — Hint`, lang, {
        referenceExplanation: ctx.question || "",
        forceOnline: true,
      });
      if (res && res.ok) {
        out.innerHTML = `
          <div class="sp-tutor-head"><strong>${esc(t.hintTitle)}</strong></div>
          ${buildSourceBadgeRow(res, t, lang, false)}
          <div class="sp-tutor-md">${res.html || esc(res.answer)}</div>
        `;
      } else {
        out.innerHTML = `<div style="color:var(--warn);font-weight:700;">⚠️ ${esc((res && res.error) || "Unavailable")}</div>`;
        btn.disabled = false;
      }
    });
  }

  /* 2. Post-Answer / Chapter / Problem Inline Multi-Turn AI Tutor */
  function mountInlineTutor(hostEl, ctx) {
    if (!hostEl) return;
    const lang = ctx.lang || "vi";
    const t = getUi(lang);
    const thread = [];

    const qS = String(ctx.question || "").slice(0, 130);
    const ansS = String(ctx.correctText || ctx.answer || "").slice(0, 95);
    const pickS = String(ctx.pickedText || "").slice(0, 75);
    const chS = String(ctx.chapterTitle || "").slice(0, 70);

    const chips = [];
    if (ctx.kind === "quiz") {
      if (ctx.isWrong && ctx.pickedLetter) {
        chips.push({
          id: "why_wrong",
          cls: "btn-gold",
          label: t.whyWrong(ctx.pickedLetter),
          prompt: lang === "vi"
            ? `[SỬA LỖI SAI · KHÔNG CHÀO · KHÔNG GHI NGUỒN · ≤110 TỪ] Đề: "${qS}". Chọn nhầm ${ctx.pickedLetter}: "${pickS}". Đúng ${ctx.correctLetter}: "${ansS}". Chỉ viết: 1) ❌ Bẫy tư duy của ${ctx.pickedLetter}; 2) ✅ Mẹo kiểm tra 5 giây chọn ngay ${ctx.correctLetter}.`
            : `[DIAGNOSE MISTAKE · NO GREETING · <=110 WORDS] Q: "${qS}". Wrong ${ctx.pickedLetter}: "${pickS}". Right ${ctx.correctLetter}: "${ansS}". Reply strictly with: 1) ❌ Why ${ctx.pickedLetter} traps learners; 2) ✅ 5-sec check confirming ${ctx.correctLetter}.`,
        });
      }
      chips.push({
        id: "simple",
        cls: "btn-primary",
        label: t.explainSimple,
        prompt: lang === "vi"
          ? `[GIẢNG DỄ HIỂU · KHÔNG CHÀO · KHÔNG GHI NGUỒN · ≤130 TỪ] ${buildRoleInstruction("vi")}. Đề: "${qS}" | Đúng: "${ansS}". Chỉ viết đúng 2 mục ngắn: 1) 💡 Ví dụ đời thường (2–3 câu dễ hình dung); 2) 🪜 3 gạch đầu dòng chốt con số & mẹo nhớ nhanh.`
          : `[INTUITIVE EXPLAIN · NO GREETING · <=130 WORDS] ${buildRoleInstruction(lang)}. Q: "${qS}" | Right: "${ansS}". Write strictly 2 short parts: 1) 💡 Everyday analogy (2–3 lines); 2) 🪜 3 bullet takeaways with key numbers/units.`,
      });
      chips.push({
        id: "plant",
        cls: "",
        label: t.realPlant,
        prompt: lang === "vi"
          ? `[CA SỰ CỐ TRẠM THẬT · KHÔNG CHÀO · KHÔNG NHẮC LÝ THUYẾT · ≤130 TỪ] Chủ đề: "${qS}" (Chuẩn: "${ansS}"). Viết đúng 3 mục, đúng bản chất vật lý: 1) 🚨 Ca trực 02:00: Q trạm + 1 lỗi vận hành + 2 chỉ số đo lệch chuẩn; 2) 🔧 3 thao tác xử lý trong 15 phút; 3) 🎯 1 câu hỏi phản xạ ngắn để tôi gõ trả lời.`
          : `[REAL PLANT INCIDENT · NO GREETING · NO THEORY RECAP · <=130 WORDS] Topic: "${qS}" (Rule: "${ansS}"). Write strictly 3 physically consistent blocks: 1) 🚨 02:00 AM Shift Log (Q + 1 operator error + 2 readings); 2) 🔧 3 immediate 15-min fixes; 3) 🎯 1 short decision question for me to answer below.`,
      });
    } else if (ctx.kind === "chapter") {
      chips.push({
        id: "intuition",
        cls: "btn-primary",
        label: t.chAskIntuition,
        prompt: lang === "vi"
          ? `[KHÔNG CHÀO · ≤130 TỪ] ${buildRoleInstruction("vi")}. Tóm tắt bản chất "${chS}" bằng 1 ví dụ đời thường + 4 gạch đầu dòng siêu gọn.`
          : `[NO GREETING · <=130 WORDS] ${buildRoleInstruction(lang)}. Summarize "${chS}" with 1 everyday analogy + 4 crisp bullets.`,
      });
      chips.push({
        id: "traps",
        cls: "btn-gold",
        label: t.chAskTraps,
        prompt: lang === "vi"
          ? `[KHÔNG CHÀO · ≤130 TỪ] Liệt kê đúng 3 lỗi tính toán/vận hành hay sai nhất trong "${chS}" và mẹo tránh bẫy 1 dòng cho mỗi lỗi.`
          : `[NO GREETING · <=130 WORDS] List the top 3 calculation/ops traps in "${chS}" with a 1-line check for each.`,
      });
      chips.push({
        id: "practice",
        cls: "",
        label: t.chAskPractice,
        prompt: lang === "vi"
          ? `[KHÔNG CHÀO · CHƯA LỘ ĐÁP SỐ · ≤90 TỪ] Ra 1 bài tính nhanh thực tế (2 dòng đề) thuộc "${chS}" + gợi ý công thức để tôi tự giải.`
          : `[NO GREETING · HIDE ANSWER · <=90 WORDS] Give 1 short numerical drill (2 lines) for "${chS}" + formula hint only.`,
      });
    } else if (ctx.kind === "problem") {
      chips.push({
        id: "steps",
        cls: "btn-primary",
        label: t.probAskSteps,
        prompt: lang === "vi"
          ? `[KHÔNG CHÀO · ≤140 TỪ] Giải thích từng bước đổi đơn vị cho "${String(ctx.title || "").slice(0, 70)}": "${qS}" (Đáp án: "${ansS}").`
          : `[NO GREETING · <=140 WORDS] Walk through every unit conversion step for "${String(ctx.title || "").slice(0, 70)}": "${qS}" (Ans: "${ansS}").`,
      });
      chips.push({
        id: "trap",
        cls: "btn-gold",
        label: t.probAskTrap,
        prompt: lang === "vi"
          ? `[CA SỰ CỐ · KHÔNG CHÀO · ≤120 TỪ] Mô tả 1 sự cố nhà máy do dính bẫy "${String(ctx.trap || "").slice(0, 120)}" trong "${String(ctx.title || "").slice(0, 60)}" + 3 bước phòng tránh.`
          : `[PLANT INCIDENT · NO GREETING · <=120 WORDS] Describe 1 real plant failure caused by "${String(ctx.trap || "").slice(0, 120)}" in "${String(ctx.title || "").slice(0, 60)}" + 3 checks.`,
      });
      chips.push({
        id: "variant",
        cls: "",
        label: t.probAskVariant,
        prompt: lang === "vi"
          ? `[KHÔNG CHÀO · CHƯA LỘ ĐÁP SỐ · ≤90 TỪ] Đổi số liệu tạo 1 bài biến thể dựa trên "${String(ctx.title || "").slice(0, 70)}" để tôi tự giải.`
          : `[NO GREETING · HIDE ANSWER · <=90 WORDS] Create 1 fresh numerical variant of "${String(ctx.title || "").slice(0, 70)}" for me to solve.`,
      });
    }

    const animUi = window.WaterTechAnimEngine && typeof window.WaterTechAnimEngine.getUi === "function"
      ? window.WaterTechAnimEngine.getUi(lang)
      : null;
    const canAnimate = Boolean((ctx.kind === "quiz" || ctx.kind === "problem") && window.WaterTechAnimEngine);

    hostEl.innerHTML = `
      <div class="sp-tutor-box">
        <div class="sp-tutor-bar">
          <span class="sp-tutor-title">${esc(t.tutorTitle)}</span>
          <div style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
            ${renderRolePillsHtml(lang)}
            <button type="button" class="sp-tutor-collapse-btn" data-tutor-collapse="1" aria-expanded="true" title="${lang === "vi" ? "Thu gọn / Mở rộng" : "Collapse / Expand"}">▴</button>
          </div>
        </div>
        <div class="sp-tutor-chips">
          ${canAnimate ? `<button type="button" class="btn btn-anim" data-tutor-anim="1" style="padding:6px 11px;font-size:12px;">${esc(animUi ? animUi.btn : "🎬 AI Animation")}</button>` : ""}
          ${chips.map((c) => `<button type="button" class="btn ${c.cls}" data-tutor-chip="${c.id}" style="padding:6px 10px;font-size:12px;">${esc(c.label)}</button>`).join("")}
          ${ctx.labFile ? `<button type="button" class="btn btn-ok" data-tutor-lab="1" style="padding:6px 10px;font-size:12px;">${esc(t.openLabChip)}</button>` : ""}
        </div>
        <div class="wt-anim-slot" data-tutor-anim-slot="1" style="display:none;"></div>
        <div class="sp-tutor-thread" data-tutor-thread="1"></div>
        <form class="sp-tutor-form" data-tutor-form="1">
          <input type="text" class="sp-tutor-input" placeholder="${esc(t.inputPlaceholder)}" autocomplete="off" />
          <button type="submit" class="btn btn-primary" style="padding:7px 13px;font-size:12.5px;">${esc(t.sendBtn)}</button>
        </form>
      </div>
    `;

    const tutorBox = hostEl.querySelector(".sp-tutor-box");
    const collapseBtn = hostEl.querySelector("[data-tutor-collapse]");
    if (collapseBtn && tutorBox) {
      collapseBtn.addEventListener("click", () => {
        const nextCollapsed = !tutorBox.classList.contains("is-collapsed");
        tutorBox.classList.toggle("is-collapsed", nextCollapsed);
        collapseBtn.textContent = nextCollapsed ? "▾" : "▴";
        collapseBtn.setAttribute("aria-expanded", nextCollapsed ? "false" : "true");
        const stickyTgl = document.getElementById("toggle-tutor-btn");
        if (stickyTgl) {
          stickyTgl.setAttribute("aria-expanded", nextCollapsed ? "false" : "true");
          stickyTgl.textContent = nextCollapsed
            ? (lang === "vi" ? "▾ Mở Gia sư AI" : "▾ Expand AI")
            : (lang === "vi" ? "▴ Thu gọn AI" : "▴ Fold AI");
        }
      });
    }

    const animBtn = hostEl.querySelector("[data-tutor-anim]");
    const animSlot = hostEl.querySelector("[data-tutor-anim-slot]");
    if (animBtn && animSlot && window.WaterTechAnimEngine) {
      animBtn.addEventListener("click", () => {
        window.WaterTechAnimEngine.launch(animSlot, ctx);
      });
    }

    const threadEl = hostEl.querySelector("[data-tutor-thread]");
    const formEl = hostEl.querySelector("[data-tutor-form]");
    const inputEl = hostEl.querySelector(".sp-tutor-input");

    hostEl.querySelectorAll("[data-tutor-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTutorRole(btn.getAttribute("data-tutor-role"));
        hostEl.querySelectorAll("[data-tutor-role]").forEach((b) => {
          b.setAttribute("aria-pressed", b.getAttribute("data-tutor-role") === getTutorRole() ? "true" : "false");
        });
      });
    });

    const labBtn = hostEl.querySelector("[data-tutor-lab]");
    if (labBtn && ctx.labFile) {
      labBtn.addEventListener("click", () => openInlineLab(ctx.labFile, ctx.labTitle || ctx.chapterTitle, lang));
    }

    let queryBusy = false;
    async function runTutorQuery(displayLabel, fullPrompt, existingBubble) {
      if (queryBusy && !existingBubble) return;
      queryBusy = true;
      const chipBtns = Array.from(hostEl.querySelectorAll("[data-tutor-chip]"));
      chipBtns.forEach((b) => { b.disabled = true; });
      let bubbleAi = existingBubble;
      if (!bubbleAi) {
        const bubbleUser = document.createElement("div");
        bubbleUser.className = "sp-tutor-msg user";
        bubbleUser.textContent = displayLabel;
        threadEl.appendChild(bubbleUser);

        bubbleAi = document.createElement("div");
        bubbleAi.className = "sp-tutor-msg ai";
        threadEl.appendChild(bubbleAi);
      }
      bubbleAi.innerHTML = `<div class="sp-tutor-loading">${esc(t.thinking)}</div>`;
      threadEl.scrollTop = threadEl.scrollHeight;

      const topicTag = (ctx.question || ctx.chapterTitle || "").slice(0, 140);
      const refExp = [ctx.question, ctx.correctText || ctx.answer, ctx.explanation].filter(Boolean).join(" | ").slice(0, 520);
      let res = null;
      try {
        res = await askTutor(fullPrompt, thread.slice(-4), topicTag, lang, {
          referenceExplanation: refExp,
          forceOnline: true,
          onStream: (partial) => {
            bubbleAi.innerHTML = `<div class="sp-tutor-badge-row"><span class="sp-tutor-badge llm">${esc(t.llmTag || "🧠 Offline AI (Qwen3)")}</span></div><div class="sp-tutor-md">${renderSimpleMarkdown(formatTutorParagraphs(partial))}</div>`;
            threadEl.scrollTop = threadEl.scrollHeight;
          },
        });
      } finally {
        queryBusy = false;
        chipBtns.forEach((b) => { b.disabled = false; });
      }
      if (res && res.ok) {
        if (!existingBubble) {
          thread.push({ role: "user", text: displayLabel });
          thread.push({ role: "assistant", text: String(res.answer || "").slice(0, 650) });
        }
        const limitFooter = res.rateLimited && res.limitNote
          ? `<div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.35);font-size:11.5px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">` +
              `<span>ℹ️ ${esc(res.limitNote)}</span>` +
              `<button type="button" class="btn btn-gold" data-tutor-vip="1" style="padding:4px 9px;font-size:11px;">⚡ VIP Pro</button>` +
            `</div>`
          : "";
        bubbleAi.innerHTML = `
          ${buildSourceBadgeRow(res, t, lang, true)}
          <div class="sp-tutor-md">${renderTutorBody(res)}</div>
          ${limitFooter}
        `;
        const vipBtn = bubbleAi.querySelector("[data-tutor-vip]");
        if (vipBtn) {
          vipBtn.addEventListener("click", () => {
            if (window.WaterTechVIP && typeof window.WaterTechVIP.openModal === "function") {
              window.WaterTechVIP.openModal("vip");
            }
          });
        }
        const retryBtn = bubbleAi.querySelector("[data-tutor-retry]");
        if (retryBtn) {
          retryBtn.addEventListener("click", () => runTutorQuery(displayLabel, fullPrompt, bubbleAi));
        }
        threadEl.scrollTop = threadEl.scrollHeight;
      } else {
        bubbleAi.innerHTML = `<div style="color:var(--warn);font-weight:700;">⚠️ ${esc((res && res.error) || "Unavailable")}</div>`;
      }
    }

    chips.forEach((c) => {
      const btn = hostEl.querySelector(`[data-tutor-chip="${c.id}"]`);
      if (btn) btn.addEventListener("click", () => runTutorQuery(c.label, c.prompt));
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (inputEl.value || "").trim();
      if (!q) return;
      inputEl.value = "";
      const ctxTitle = String(ctx.title || ctx.chapterTitle || "").slice(0, 80);
      const ctxAns = String(ctx.correctText || ctx.answer || "").slice(0, 70);
      const ctxBrief = ctxAns ? `${ctxTitle} (${ctxAns})` : ctxTitle;
      const fullPrompt = `${q}\n[${lang === "vi" ? "Ngữ cảnh" : "Context"}: ${ctxBrief} · ${buildRoleInstruction(lang).slice(0, 120)}]`;
      runTutorQuery(q, fullPrompt);
    });
  }

  window.WaterTechStudyVisualTutor = {
    renderChapterSvg,
    openInlineLab,
    closeInlineLab,
    mountQuizHint,
    mountInlineTutor,
    getTutorRole,
    setTutorRole,
    getUi,
  };
})();
