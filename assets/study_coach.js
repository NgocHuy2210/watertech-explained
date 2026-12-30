/**
 * WaterTech Explained — Adaptive Self-Study Coach (AI Roadmap + 3-Type Active-Recall Cards + SM-2 SRS + Follow-Up Reminders)
 * - Auto-disabled during ?capture=1 video renders.
 * - Mounts inside #coach-root in study_pack.html (works identically on Web & Mobile App via Hybrid OTA).
 * - Uses existing theme CSS variables (--card, --card-2, --fg, --muted, --border, --accent, --gold, --ok, --err)
 *   for 100% Ocean Dark & Blossom Soft Light contrast parity.
 */
(function () {
  if (location.search.indexOf("capture=1") !== -1 || window.__WT_STUDY_COACH__) return;
  window.__WT_STUDY_COACH__ = true;

  const API_ENDPOINT = window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
  const STORAGE_KEY = "wt_study_coach_v1";
  const EMAIL_SESSION_KEY = "wt_study_email_v1";
  const DAY_MS = 86400000;

  const PRESETS = {
    vi: [
      { label: "🧬 XLNT sinh hoạt (PP sinh học)", topic: "Xử lý nước thải sinh hoạt bằng phương pháp sinh học (Aerotank, A/O, A2/O, MBBR)", goal: "foundation", days: 7 },
      { label: "🔧 Sự cố bùn hoạt tính & SVI", topic: "Vận hành và xử lý sự cố bể bùn hoạt tính (bùn nổi, SVI cao, tụt pH nitrat hóa, bọt nâu)", goal: "ops", days: 5 },
      { label: "📐 Thiết kế nâng tải MBR / MBBR", topic: "Thiết kế và cải tạo tăng tải trạm XLNT bằng màng MBR và giá thể di động MBBR", goal: "design", days: 7 },
      { label: "🎯 Bẫy đơn vị & Thủy lực HGL", topic: "Toán tính tải lượng, độ kiềm 7.14, thời gian lưu SRT/HRT và trắc dọc thủy lực HGL", goal: "exam", days: 5 },
      { label: "♻️ Tái sử dụng & QCVN 14:2025", topic: "Tái sử dụng nước thải giải nhiệt, kiểm soát SiO2 và đáp ứng QCVN 14:2025/BTNMT", goal: "design", days: 6 },
    ],
    en: [
      { label: "🧬 Biological Domestic WWTP", topic: "Biological domestic wastewater treatment (Activated sludge, A/O, A2/O, MBBR)", goal: "foundation", days: 7 },
      { label: "🔧 Activated Sludge Troubleshooting", topic: "Activated sludge troubleshooting (high SVI bulking, rising sludge, nitrification pH drop)", goal: "ops", days: 5 },
      { label: "📐 MBR & MBBR Capacity Upgrade", topic: "MBR membrane flux/TMP control and MBBR/IFAS compact retrofit design", goal: "design", days: 7 },
      { label: "🎯 Operator/FE Exam Math & HGL", topic: "8.34 loading pie, 7.14 alkalinity rule, SRT/HRT detention traps, and HGL hydraulics", goal: "exam", days: 5 },
      { label: "♻️ Cooling Tower Reuse & Silica", topic: "Industrial water reuse, UF-RO-UV multi-barrier, and cooling tower SiO2 cycles", goal: "design", days: 6 },
    ],
    ar: [
      { label: "🧬 معالجة الصرف الصحي البيولوجية", topic: "معالجة مياه الصرف الصحي البيولوجية (الحمأة المنشطة، A/O، A2/O، MBBR)", goal: "foundation", days: 7 },
      { label: "🔧 أعطال الحمأة المنشطة و SVI", topic: "تشخيص أعطال الحمأة المنشطة (انتفاخ الحمأة SVI، طفو الحمأة، هبوط pH النترتة)", goal: "ops", days: 5 },
      { label: "📐 تصميم وترقية MBR / MBBR", topic: "تصميم وترقية محطات المعالجة باستخدام أغشية MBR والوسط الحامل MBBR", goal: "design", days: 7 },
      { label: "🎯 معادلات التشغيل والهيدروليكا HGL", topic: "معادلة 8.34، قاعدة القلوية 7.14، زمن المكوث SRT/HRT وخط الانحدار HGL", goal: "exam", days: 5 },
      { label: "♻️ إعادة الاستخدام وأبراج التبريد SiO2", topic: "إعادة استخدام المياه الصناعية، التناضح العكسي RO، وسقف السيليكا SiO2 في أبراج التبريد", goal: "design", days: 6 },
    ],
    es: [
      { label: "🧬 PTAR Biológica Doméstica", topic: "Tratamiento biológico de aguas residuales domésticas (Lodos activados, A/O, A2/O, MBBR)", goal: "foundation", days: 7 },
      { label: "🔧 Fallas de Lodos Activados y SVI", topic: "Diagnóstico de bulking filamentoso (SVI alto), lodo flotante y caída de pH por nitrificación", goal: "ops", days: 5 },
      { label: "📐 Ampliación MBR / MBBR", topic: "Control de flujo/TMP en MBR y rehabilitación compacta con MBBR/IFAS", goal: "design", days: 7 },
      { label: "🎯 Matemáticas de Examen y HGL", topic: "Regla 8.34, alcalinidad 7.14, SRT/HRT y perfil hidráulico HGL", goal: "exam", days: 5 },
      { label: "♻️ Reúso en Torres y Sílice SiO2", topic: "Reúso industrial UF-RO-UV y límites de sílice SiO2 en torres de enfriamiento", goal: "design", days: 6 },
    ],
    ja: [
      { label: "🧬 下水生物処理の基礎", topic: "下水生物処理（標準活性汚泥・A/O・A2/O・MBBR）", goal: "foundation", days: 7 },
      { label: "🔧 活性汚泥トラブルとSVI", topic: "糸状性バルキング・脱窒浮上・硝化によるpH低下の診断と対策", goal: "ops", days: 5 },
      { label: "📐 MBR / MBBR 能力増強設計", topic: "MBR膜フラックス・TMP管理およびMBBRコンパクト改修設計", goal: "design", days: 7 },
      { label: "🎯 運転計算・水理HGL対策", topic: "負荷計算・7.14アルカリ度・SRT/HRTおよび水理縦断HGL", goal: "exam", days: 5 },
      { label: "♻️ 冷却塔再生水とシリカ管理", topic: "工場排水再利用（UF-RO-UV）と冷却塔SiO2濃縮上限管理", goal: "design", days: 6 },
    ],
    zh: [
      { label: "🧬 市政污水生物处理基础", topic: "市政污水生物处理工艺（活性污泥、A/O、A2/O、MBBR）", goal: "foundation", days: 7 },
      { label: "🔧 活性污泥故障与 SVI 诊断", topic: "丝状菌膨胀、反硝化浮泥及硝化耗碱 pH 骤降排查", goal: "ops", days: 5 },
      { label: "📐 MBR / MBBR 提标扩容设计", topic: "MBR 膜通量与 TMP 控制及 MBBR 紧凑改造设计", goal: "design", days: 7 },
      { label: "🎯 核心计算与水力高程 HGL", topic: "负荷换算、7.14 硝化碱度、SRT/HRT 及水力高程 HGL", goal: "exam", days: 5 },
      { label: "♻️ 冷却塔回用与硅垢 SiO2", topic: "工业中水回用 UF-RO-UV 及冷却塔 SiO2 浓缩上限", goal: "design", days: 6 },
    ],
  };

  const I18N = {
    vi: {
      streakLbl: "Chuỗi tự học",
      daysUnit: "ngày",
      dueLbl: "Đến hạn hôm nay",
      cardsUnit: "thẻ",
      decksLbl: "Bộ Card của bạn",
      cloudReady: "☁️ Đồng bộ 3 máy (VIP)",
      cloudFree: "⚠️ Chỉ lưu tạm trên máy",
      cloudSynced: "☁️ Đã lưu trên Cloud",
      cloudEmailBtn: "☁️ Đăng nhập Email (Miễn phí)",
      cloudLinkEmail: "🔗 Liên kết Email",
      cloudSignOut: "Đăng xuất",
      localWarnText: "Lịch sử học đang lưu tạm trên trình duyệt này — nếu xóa bộ nhớ web hoặc đổi máy/điện thoại sẽ bị mất. Đăng nhập bằng Email (miễn phí, không cần mật khẩu) để lưu trên Cloud & học tiếp mọi nơi.",
      remindLbl: "Nhắc học mỗi ngày",
      icsBtn: "📅 Tải lịch nhắc (.ics)",
      dueBanner: (n) => `⏰ Bạn còn ${n} thẻ đến hạn ôn hôm nay — dành 3–5 phút để giữ vững chuỗi tự học!`,
      reviewNowBtn: (n) => `▶ Ôn ngay (${n} thẻ)`,
      newPlanTab: "✨ Tạo lộ trình mới",
      myDecksTab: (n) => `📚 Bộ Card của tôi (${n})`,
      builderTitle: "AI Lập Lộ Trình Tự Học & Bộ Card Theo Nhu Cầu Riêng",
      builderSub: "Nhập đúng chủ đề bạn muốn học → AI đề xuất kế hoạch theo từng chặng → Bạn duyệt & chỉnh sửa → Tạo bộ Card lặp lại ngắt quãng (SRS) để tự học và tự kiểm tra mỗi ngày.",
      topicLabel: "Bạn muốn tự học chủ đề nào?",
      topicPlaceholder: "Ví dụ: Xử lý nước thải sinh hoạt bằng phương pháp sinh học, A2/O, tính F/M và xử lý bùn nổi...",
      goalLabel: "Định hướng học",
      goals: { foundation: "📘 Nền tảng", design: "📐 Thiết kế", ops: "🔧 Vận hành", exam: "🎯 Ôn thi" },
      daysLabel: "Số chặng (ngày)",
      paceLabel: "Nhịp tự học / ngày",
      genPlanBtn: "✨ Lập kế hoạch học tập →",
      genPlanBusy: "⏳ Đang dựng kế hoạch học tập theo chủ đề của bạn...",
      planHeader: "📋 Kế hoạch học tập đề xuất — Xem & chỉnh trước khi tạo Card",
      planHint: "Bạn có thể sửa tiêu đề/trọng tâm, bỏ chặng đã biết hoặc thêm chặng riêng. Khi thấy ổn hãy bấm chốt để sinh bộ Card kiểm tra.",
      addDayBtn: "➕ Thêm chặng tự chọn",
      approvePlanBtn: "✅ Chốt lộ trình & Tạo bộ Card tự học",
      approveBusy: "⏳ Đang tạo bộ Card bản chất + bẫy tính + tình huống...",
      backEditBtn: "← Đổi đề bài",
      skipDay: "Bỏ qua",
      keepDay: "Đã bỏ (Bấm khôi phục)",
      labTag: "🔬 Lab minh họa:",
      openLab: "🔬 Mở Lab minh họa",
      backToStudyBtn: "← Quay lại lộ trình / Card đang học",
      openFullTabBtn: "↗ Mở toàn trang",
      filterDue: (n) => `⏰ Đến hạn (${n})`,
      filterWeak: (n) => `🔴 Hay nhầm (${n})`,
      filterAll: (n) => `📚 Tất cả (${n})`,
      loadOfflineDeckBtn: "⚡ Mở ngay 60 Thẻ SRS Cốt Lõi (100% Offline)",
      masteryQuizBtn: "🎯 Kiểm tra chốt chặng",
      addCardBtn: "➕ Thêm thẻ thủ công",
      listToggleBtn: "📋 Danh sách thẻ",
      deleteDeckBtn: "🗑️ Xóa bộ này",
      allDoneTitle: "🎉 Xuất sắc! Bạn đã hoàn thành hết thẻ đến hạn hôm nay!",
      allDoneSub: "Hệ thống Spaced Repetition đã tự hẹn lịch ôn lần tới đúng thời điểm não sắp quên. Bạn có thể làm Bài kiểm tra chốt chặng hoặc ôn lại toàn bộ thẻ.",
      reviewAllBtn: "🔁 Ôn lại toàn bộ bộ thẻ",
      typeLabels: { concept: "📘 Thẻ Bản chất", trap: "⚠️ Thẻ Bẫy & Tính nhanh", case: "🔧 Tình huống hiện trường" },
      revealBtn: "👁️ Tự nhẩm xong — Lật xem đáp án",
      formulaLbl: "Công thức / Thông số chuẩn",
      sourceLbl: "Tài liệu đối chiếu:",
      noteLbl: "✏️ Ghi chú thực chiến của riêng bạn:",
      notePlaceholder: "Ghi nhanh kinh nghiệm công trình của bạn cho thẻ này...",
      saveNoteBtn: "Lưu ghi chú",
      noteSaved: "✓ Đã lưu",
      ratePrompt: "Bạn nhớ thẻ này ở mức nào? (Hệ thống tự lên lịch nhắc lại)",
      rateAgain: "🔴 Quên · Ôn lại ngay",
      rateHard: "🟡 Phân vân · 2 ngày",
      rateGood: (d) => `🟢 Nhớ chắc · ${d} ngày`,
      correctMsg: "✅ Chính xác! Bạn đã nắm chắc điểm cốt lõi này.",
      wrongMsg: "❌ Chưa đúng — xem kỹ lời giải & điểm bẫy bên dưới nhé!",
      freeCapNote: "🎓 Miễn phí 100% cho sinh viên: lưu nhiều bộ lộ trình học, in PDF A4 & đăng nhập Email để đồng bộ Cloud miễn phí!",
      unlockVipBtn: "⚡ Mở khóa VIP →",
      manualTitle: "➕ Tự tạo thẻ ghi nhớ / kinh nghiệm công trình",
      manualFront: "Mặt trước (Câu hỏi / Tình huống cần tự nhớ)",
      manualBack: "Mặt sau (Đáp án / Giải thích chuẩn)",
      manualFormula: "Công thức / Giới hạn (tùy chọn)",
      manualSave: "💾 Lưu thẻ vào bộ này",
      manualCancel: "Hủy",
      quizTitle: "🎯 Kiểm tra chốt năng lực bộ thẻ",
      quizPass: (p) => `🏆 ĐẠT CHUẨN CHỦ ĐỀ (${p}%) — Bạn đã làm chủ bộ kiến thức này!`,
      quizRetry: (p) => `📘 Đạt ${p}% (cần ≥ 80%) — Hãy ôn thêm các thẻ hay nhầm rồi thi lại nhé!`,
      quizSelfOk: "✅ Tôi nhớ chính xác",
      quizSelfNo: "❌ Tôi bị quên / nhầm",
      quizBack: "← Quay lại học Card",
      icsDownloaded: "✅ Đã tải file lịch nhắc (.ics) — mở file để thêm nhắc học hàng ngày vào Google/Apple Calendar!",
      emptyDecks: "Bạn chưa có bộ Card tự học nào. Hãy chọn 1 chủ đề gợi ý hoặc nhập mục tiêu riêng ở tab 'Tạo lộ trình mới'!",
      bestScore: (p) => `Chốt chặng cao nhất: ${p}%`,
      confirmDelDeck: "Xóa bộ Card này khỏi danh sách học?",
      freeDeckLimitErr: "Bản Miễn phí lưu tối đa 1 bộ Card. Hãy xóa bộ cũ hoặc mở khóa VIP để học nhiều chủ đề song song!",
    },
    en: {
      streakLbl: "Study Streak",
      daysUnit: "days",
      dueLbl: "Due Today",
      cardsUnit: "cards",
      decksLbl: "Your Decks",
      cloudReady: "☁️ 3-Device Sync (VIP)",
      cloudFree: "⚠️ Stored Locally Only",
      cloudSynced: "☁️ Cloud Synced",
      cloudEmailBtn: "☁️ Sign in with Email (Free)",
      cloudLinkEmail: "🔗 Link Email",
      cloudSignOut: "Sign out",
      localWarnText: "Your study history is only stored in this browser — clearing browser data or switching devices will erase it. Sign in with Email (free, passwordless) to sync to the Cloud.",
      remindLbl: "Daily Reminder",
      icsBtn: "📅 Calendar Reminder (.ics)",
      dueBanner: (n) => `⏰ You have ${n} card(s) due for review today — 3–5 minutes keeps your streak alive!`,
      reviewNowBtn: (n) => `▶ Review Now (${n})`,
      newPlanTab: "✨ New Study Plan",
      myDecksTab: (n) => `📚 My Card Decks (${n})`,
      builderTitle: "AI Custom Study Roadmap & Active-Recall Card Deck",
      builderSub: "Tell us what you want to master → AI drafts a step-by-step study plan → Review & tweak → Generate Spaced-Repetition flashcards for daily self-study.",
      topicLabel: "What wastewater / water topic do you want to master?",
      topicPlaceholder: "e.g., Biological domestic wastewater treatment (A/O, A2/O, MBBR), nitrification & SVI control...",
      goalLabel: "Learning Focus",
      goals: { foundation: "📘 Fundamentals", design: "📐 Process Design", ops: "🔧 Plant Ops", exam: "🎯 Exam Prep" },
      daysLabel: "Plan Length",
      paceLabel: "Daily Pace",
      genPlanBtn: "✨ Draft Study Roadmap →",
      genPlanBusy: "⏳ Drafting your personalized study roadmap...",
      planHeader: "📋 Proposed Study Roadmap — Review & Edit Before Generating Cards",
      planHint: "Edit titles/focus, skip days you already know, or add your own step. Approve when ready to generate your active-recall card deck.",
      addDayBtn: "➕ Add Custom Day",
      approvePlanBtn: "✅ Approve Plan & Build Card Deck",
      approveBusy: "⏳ Building concept, trap & troubleshooting cards...",
      backEditBtn: "← Edit Topic",
      skipDay: "Skip",
      keepDay: "Skipped (Restore)",
      labTag: "🔬 Related Lab:",
      openLab: "🔬 Open Interactive Lab",
      backToStudyBtn: "← Back to Study Roadmap / Card",
      openFullTabBtn: "↗ Open Full Page",
      filterDue: (n) => `⏰ Due Today (${n})`,
      filterWeak: (n) => `🔴 Weak (${n})`,
      filterAll: (n) => `📚 All Cards (${n})`,
      loadOfflineDeckBtn: "⚡ Load Built-in 60-Card Core SRS Deck (Offline)",
      masteryQuizBtn: "🎯 Mastery Check Quiz",
      addCardBtn: "➕ Add Custom Card",
      listToggleBtn: "📋 Card List",
      deleteDeckBtn: "🗑️ Delete Deck",
      allDoneTitle: "🎉 Awesome! All due cards reviewed for today!",
      allDoneSub: "Spaced Repetition scheduled your next reviews right before forgetting sets in. Take the Mastery Check Quiz or browse all cards.",
      reviewAllBtn: "🔁 Practice All Cards",
      typeLabels: { concept: "📘 Concept Recall", trap: "⚠️ Quick Calc / Trap", case: "🔧 Field Case" },
      revealBtn: "👁️ Reveal Answer & Compare",
      formulaLbl: "Verified Formula / Limit",
      sourceLbl: "Reference:",
      noteLbl: "✏️ Your Personal Field Note:",
      notePlaceholder: "Jot down your own plant experience or mnemonic for this card...",
      saveNoteBtn: "Save Note",
      noteSaved: "✓ Saved",
      ratePrompt: "How well did you recall this card? (Auto-schedules next review)",
      rateAgain: "🔴 Forgot · Repeat Now",
      rateHard: "🟡 Shaky · 2 Days",
      rateGood: (d) => `🟢 Solid · ${d} Days`,
      correctMsg: "✅ Spot on! You nailed this engineering point.",
      wrongMsg: "❌ Not quite — review the verified explanation & trap below.",
      freeCapNote: "🎓 100% Free for students: save multiple study decks, print A4 PDF & sign in with Email for free cloud sync!",
      unlockVipBtn: "⚡ Unlock VIP →",
      manualTitle: "➕ Create Your Own Flashcard / Field Note Card",
      manualFront: "Front (Question or field symptom to recall)",
      manualBack: "Back (Verified answer / action)",
      manualFormula: "Formula / Limit (optional)",
      manualSave: "💾 Add Card to Deck",
      manualCancel: "Cancel",
      quizTitle: "🎯 Deck Mastery Check Quiz",
      quizPass: (p) => `🏆 TOPIC MASTERED (${p}%) — Ready for the field & exam!`,
      quizRetry: (p) => `📘 Scored ${p}% (target ≥ 80%) — Review missed cards and retry!`,
      quizSelfOk: "✅ I recalled it accurately",
      quizSelfNo: "❌ I missed / forgot it",
      quizBack: "← Back to Card Study",
      icsDownloaded: "✅ Downloaded daily reminder (.ics) — open it to add to Google or Apple Calendar!",
      emptyDecks: "No custom study decks yet. Pick a preset or enter your goal under 'New Study Plan'!",
      bestScore: (p) => `Best Mastery Check: ${p}%`,
      confirmDelDeck: "Delete this study deck?",
      freeDeckLimitErr: "Free tier supports 1 saved deck. Delete the existing deck or unlock VIP for unlimited decks!",
    },
    ar: {
      streakLbl: "سلسلة الدراسة",
      daysUnit: "أيام",
      dueLbl: "المستحق اليوم",
      cardsUnit: "بطاقات",
      decksLbl: "مجموعاتك",
      cloudReady: "☁️ مزامنة 3 أجهزة (VIP)",
      cloudFree: "⚠️ محفوظ محلياً فقط",
      cloudSynced: "☁️ مزامن سحابياً",
      cloudEmailBtn: "☁️ دخول بالبريد (مجاني)",
      cloudLinkEmail: "🔗 ربط البريد الإلكتروني",
      cloudSignOut: "تسجيل الخروج",
      localWarnText: "تقدمك محفوظ مؤقتاً على هذا الجهاز فقط — مسح البيانات أو تغيير الجهاز سيحذفه. سجّل الدخول ببريدك الإلكتروني (مجاناً بدون كلمة مرور) للمزامنة السحابية.",
      remindLbl: "التذكير اليومي",
      icsBtn: "📅 تذكير التقويم (.ics)",
      dueBanner: (n) => `⏰ لديك ${n} بطاقة مستحقة للمراجعة اليوم — 3 إلى 5 دقائق تحافظ على سلسلتك!`,
      reviewNowBtn: (n) => `▶ راجع الآن (${n})`,
      newPlanTab: "✨ خطة دراسة جديدة",
      myDecksTab: (n) => `📚 مجموعات البطاقات (${n})`,
      builderTitle: "خطة دراسة ذكية بالذكاء الاصطناعي وبطاقات استرجاع نشط",
      builderSub: "أخبرنا بالموضوع الذي تريد إتقانه ← يصمم الذكاء الاصطناعي خطة مرحلية ← راجعها وعدّلها ← أنشئ بطاقات التكرار المتباعد (SRS) للمراجعة اليومية.",
      topicLabel: "ما موضوع معالجة المياه الذي تريد إتقانه؟",
      topicPlaceholder: "مثال: معالجة الصرف الصحي البيولوجية (A/O، A2/O، MBBR)، النترتة وضبط SVI...",
      goalLabel: "التركيز التعليمي",
      goals: { foundation: "📘 الأساسيات", design: "📐 تصميم العمليات", ops: "🔧 تشغيل المحطات", exam: "🎯 تحضير الاختبارات" },
      daysLabel: "مدة الخطة",
      paceLabel: "الوتيرة اليومية",
      genPlanBtn: "✨ صياغة خطة الدراسة ←",
      genPlanBusy: "⏳ جارٍ إعداد خطة الدراسة المخصصة...",
      planHeader: "📋 خطة الدراسة المقترحة — راجعها وعدّلها قبل إنشاء البطاقات",
      planHint: "يمكنك تعديل العناوين أو تخطي الأيام المعروفة أو إضافة مرحلة خاصة، ثم اضغط اعتماد لتوليد البطاقات.",
      addDayBtn: "➕ إضافة مرحلة مخصصة",
      approvePlanBtn: "✅ اعتماد الخطة وإنشاء البطاقات",
      approveBusy: "⏳ جارٍ بناء بطاقات المفاهيم والأخطاء والحالات الميدانية...",
      backEditBtn: "→ تعديل الموضوع",
      skipDay: "تخطي",
      keepDay: "تم التخطي (استعادة)",
      labTag: "🔬 المختبر المرتبط:",
      openLab: "🔬 فتح المختبر التفاعلي",
      backToStudyBtn: "→ العودة لخطة الدراسة / البطاقة",
      openFullTabBtn: "↗ فتح بصفحة كاملة",
      filterDue: (n) => `⏰ المستحق اليوم (${n})`,
      filterWeak: (n) => `🔴 صعبة (${n})`,
      filterAll: (n) => `📚 كل البطاقات (${n})`,
      loadOfflineDeckBtn: "⚡ تحميل 60 بطاقة SRS أساسية (100% أوفلاين)",
      masteryQuizBtn: "🎯 اختبار إتقان المجموعة",
      addCardBtn: "➕ إضافة بطاقة يدوية",
      listToggleBtn: "📋 قائمة البطاقات",
      deleteDeckBtn: "🗑️ حذف المجموعة",
      allDoneTitle: "🎉 ممتاز! أكملت جميع البطاقات المستحقة لليوم!",
      allDoneSub: "جدول نظام التكرار المتباعد مراجعتك القادمة تلقائياً. يمكنك خوض اختبار الإتقان أو تصفح كل البطاقات.",
      reviewAllBtn: "🔁 مراجعة كل البطاقات",
      typeLabels: { concept: "📘 استرجاع مفهوم", trap: "⚠️ حساب سريع / فخ", case: "🔧 حالة ميدانية" },
      revealBtn: "👁️ إظهار الإجابة والمقارنة",
      formulaLbl: "المعادلة / الحد المعتمد",
      sourceLbl: "المرجع:",
      noteLbl: "✏️ ملاحظتك الميدانية الخاصة:",
      notePlaceholder: "دوّن خبرتك العملية أو ملاحظة تذكير لهذه البطاقة...",
      saveNoteBtn: "حفظ الملاحظة",
      noteSaved: "✓ تم الحفظ",
      ratePrompt: "ما مدى تذكرك لهذه البطاقة؟ (يجدول المراجعة القادمة تلقائياً)",
      rateAgain: "🔴 نسيت · كرر الآن",
      rateHard: "🟡 متردد · يومان",
      rateGood: (d) => `🟢 متقن · ${d} أيام`,
      correctMsg: "✅ إجابة دقيقة! أتقنت هذه النقطة الهندسية.",
      wrongMsg: "❌ ليست دقيقة — راجع الشرح المعتمد والفخ الهندسي أدناه.",
      freeCapNote: "🎓 مجاني 100% للطلاب: احفظ عدة خطط ومجموعات، اطبع PDF A4 وسجّل بالبريد للمزامنة السحابية مجاناً!",
      unlockVipBtn: "⚡ تفعيل VIP ←",
      manualTitle: "➕ أنشئ بطاقة استرجاع أو ملاحظة ميدانية",
      manualFront: "الوجه الأمامي (السؤال أو العَرض الميداني)",
      manualBack: "الوجه الخلفي (الإجابة المعتمدة / الإجراء)",
      manualFormula: "المعادلة / الحد (اختياري)",
      manualSave: "💾 حفظ البطاقة",
      manualCancel: "إلغاء",
      quizTitle: "🎯 اختبار إتقان المجموعة",
      quizPass: (p) => `🏆 تم إتقان الموضوع (${p}%) — جاهز للميدان والاختبار!`,
      quizRetry: (p) => `📘 النتيجة ${p}% (المطلوب ≥ 80%) — راجع البطاقات وأعد المحاولة!`,
      quizSelfOk: "✅ تذكرتها بدقة",
      quizSelfNo: "❌ نسيتها / أخطأت",
      quizBack: "→ العودة للبطاقات",
      icsDownloaded: "✅ تم تحميل ملف التذكير (.ics) — افتحه لإضافته لتقويم Google أو Apple!",
      emptyDecks: "لا توجد مجموعات بعد. اختر موضوعاً جاهزاً أو أدخل هدفك في تبويب 'خطة دراسة جديدة'!",
      bestScore: (p) => `أفضل نتيجة إتقان: ${p}%`,
      confirmDelDeck: "هل تريد حذف مجموعة البطاقات هذه؟",
      freeDeckLimitErr: "النسخة المجانية تدعم مجموعة واحدة محفوظة. احذفها أو فعّل VIP لمجموعات غير محدودة!",
    },
    es: {
      streakLbl: "Racha de estudio",
      daysUnit: "días",
      dueLbl: "Pendientes hoy",
      cardsUnit: "tarjetas",
      decksLbl: "Tus mazos",
      cloudReady: "☁️ Sincronización 3 dispositivos (VIP)",
      cloudFree: "⚠️ Solo guardado local",
      cloudSynced: "☁️ Sincronizado en la nube",
      cloudEmailBtn: "☁️ Entrar con Email (Gratis)",
      cloudLinkEmail: "🔗 Vincular Email",
      cloudSignOut: "Cerrar sesión",
      localWarnText: "Tu historial se guarda solo en este navegador. Inicia sesión con Email (gratis, sin contraseña) para sincronizar en la nube.",
      remindLbl: "Recordatorio diario",
      icsBtn: "📅 Recordatorio (.ics)",
      dueBanner: (n) => `⏰ Tienes ${n} tarjeta(s) pendientes hoy — ¡3 a 5 minutos mantienen tu racha!`,
      reviewNowBtn: (n) => `▶ Repasar ahora (${n})`,
      newPlanTab: "✨ Nuevo plan de estudio",
      myDecksTab: (n) => `📚 Mis mazos (${n})`,
      builderTitle: "Plan de Estudio IA y Tarjetas de Repaso Activo",
      builderSub: "Indica qué tema deseas dominar → la IA crea un plan paso a paso → edítalo → genera tarjetas SRS para practicar a diario.",
      topicLabel: "¿Qué tema de agua o aguas residuales quieres dominar?",
      topicPlaceholder: "Ej.: Tratamiento biológico (A/O, A2/O, MBBR), nitrificación y control de SVI...",
      goalLabel: "Enfoque",
      goals: { foundation: "📘 Fundamentos", design: "📐 Diseño", ops: "🔧 Operación", exam: "🎯 Examen" },
      daysLabel: "Duración",
      paceLabel: "Ritmo diario",
      genPlanBtn: "✨ Crear plan de estudio →",
      genPlanBusy: "⏳ Generando tu plan de estudio personalizado...",
      planHeader: "📋 Plan propuesto — Revisa y edita antes de crear tarjetas",
      planHint: "Edita temas, omite días que ya dominas o añade pasos propios antes de aprobar.",
      addDayBtn: "➕ Añadir día",
      approvePlanBtn: "✅ Aprobar plan y generar tarjetas",
      approveBusy: "⏳ Generando tarjetas de conceptos, trampas y casos...",
      backEditBtn: "← Editar tema",
      skipDay: "Omitir",
      keepDay: "Omitido (Restaurar)",
      labTag: "🔬 Lab relacionado:",
      openLab: "🔬 Abrir Lab interactivo",
      backToStudyBtn: "← Volver al plan / tarjeta",
      openFullTabBtn: "↗ Abrir página completa",
      filterDue: (n) => `⏰ Hoy (${n})`,
      filterWeak: (n) => `🔴 Difíciles (${n})`,
      filterAll: (n) => `📚 Todas (${n})`,
      loadOfflineDeckBtn: "⚡ Cargar Mazo SRS de 60 Tarjetas Clave (Offline)",
      masteryQuizBtn: "🎯 Prueba de dominio",
      addCardBtn: "➕ Tarjeta manual",
      listToggleBtn: "📋 Lista",
      deleteDeckBtn: "🗑️ Eliminar mazo",
      allDoneTitle: "🎉 ¡Excelente! Completaste todas las tarjetas de hoy.",
      allDoneSub: "El sistema SRS programó tu próximo repaso automáticamente.",
      reviewAllBtn: "🔁 Repasar todas",
      typeLabels: { concept: "📘 Concepto", trap: "⚠️ Cálculo / Trampa", case: "🔧 Caso de campo" },
      revealBtn: "👁️ Ver respuesta y comparar",
      formulaLbl: "Fórmula / Límite verificado",
      sourceLbl: "Referencia:",
      noteLbl: "✏️ Tu nota personal de planta:",
      notePlaceholder: "Anota tu experiencia práctica para esta tarjeta...",
      saveNoteBtn: "Guardar nota",
      noteSaved: "✓ Guardado",
      ratePrompt: "¿Qué tan bien recordaste esta tarjeta?",
      rateAgain: "🔴 Olvidé · Repetir ahora",
      rateHard: "🟡 Dudoso · 2 días",
      rateGood: (d) => `🟢 Dominado · ${d} días`,
      correctMsg: "✅ ¡Exacto! Dominas este punto técnico.",
      wrongMsg: "❌ Casi — revisa la explicación verificada abajo.",
      freeCapNote: "🎓 100% Gratis para estudiantes: guarda múltiples planes y mazos, imprime PDF A4 y sincroniza gratis con tu correo.",
      unlockVipBtn: "⚡ Activar VIP →",
      manualTitle: "➕ Crear tu propia tarjeta técnica",
      manualFront: "Frente (Pregunta o síntoma en planta)",
      manualBack: "Reverso (Respuesta o acción verificada)",
      manualFormula: "Fórmula / Límite (opcional)",
      manualSave: "💾 Guardar tarjeta",
      manualCancel: "Cancelar",
      quizTitle: "🎯 Prueba de dominio del mazo",
      quizPass: (p) => `🏆 TEMA DOMINADO (${p}%) — ¡Listo para planta y examen!`,
      quizRetry: (p) => `📘 Puntaje ${p}% (meta ≥ 80%) — ¡Repasa y vuelve a intentar!`,
      quizSelfOk: "✅ Lo recordé bien",
      quizSelfNo: "❌ Lo olvidé / fallé",
      quizBack: "← Volver a tarjetas",
      icsDownloaded: "✅ Recordatorio (.ics) descargado — ábrelo para añadirlo a tu calendario.",
      emptyDecks: "Aún no tienes mazos. Crea uno en la pestaña 'Nuevo plan de estudio'.",
      bestScore: (p) => `Mejor puntaje: ${p}%`,
      confirmDelDeck: "¿Eliminar este mazo de estudio?",
      freeDeckLimitErr: "El plan gratuito guarda 1 mazo. Elimínalo o activa VIP para mazos ilimitados.",
    },
    ja: {
      streakLbl: "連続学習",
      daysUnit: "日",
      dueLbl: "本日の復習",
      cardsUnit: "枚",
      decksLbl: "マイデッキ",
      cloudReady: "☁️ 3台同期 (VIP)",
      cloudFree: "⚠️ ローカル保存のみ",
      cloudSynced: "☁️ クラウド同期済み",
      cloudEmailBtn: "☁️ メールログイン (無料)",
      cloudLinkEmail: "🔗 メール連携",
      cloudSignOut: "ログアウト",
      localWarnText: "学習履歴はこの端末のみに保存されています。無料メールログインでクラウド同期できます。",
      remindLbl: "毎日のリマインダー",
      icsBtn: "📅 カレンダー登録 (.ics)",
      dueBanner: (n) => `⏰ 本日の復習カードが ${n} 枚あります — 3〜5分で継続記録をキープ！`,
      reviewNowBtn: (n) => `▶ 今すぐ復習 (${n})`,
      newPlanTab: "✨ 新規学習プラン",
      myDecksTab: (n) => `📚 マイデッキ (${n})`,
      builderTitle: "AI 学習ロードマップ＆アクティブ・リコールカード",
      builderSub: "学びたいテーマを入力 → AIが段階的プランを作成 → 編集して間隔反復(SRS)カードを自動生成します。",
      topicLabel: "習得したい水処理・排水工学テーマを入力してください",
      topicPlaceholder: "例：生物学的下水処理（A/O・A2/O・MBBR）、硝化とSVI制御...",
      goalLabel: "学習目的",
      goals: { foundation: "📘 基礎理解", design: "📐 プロセス設計", ops: "🔧 運転管理", exam: "🎯 試験対策" },
      daysLabel: "期間",
      paceLabel: "1日の目安",
      genPlanBtn: "✨ 学習プランを作成 →",
      genPlanBusy: "⏳ 学習ロードマップを作成中...",
      planHeader: "📋 学習プラン案 — カード生成前に確認・編集できます",
      planHint: "既知のステップをスキップしたり、独自の日程を追加してから確定できます。",
      addDayBtn: "➕ ステップ追加",
      approvePlanBtn: "✅ プラン確定＆カード生成",
      approveBusy: "⏳ 概念・計算の罠・現場ケースカードを生成中...",
      backEditBtn: "← テーマを編集",
      skipDay: "スキップ",
      keepDay: "スキップ中（戻す）",
      labTag: "🔬 関連ラボ:",
      openLab: "🔬 対話ラボを開く",
      backToStudyBtn: "← 学習プランへ戻る",
      openFullTabBtn: "↗ 全画面で開く",
      filterDue: (n) => `⏰ 本日分 (${n})`,
      filterWeak: (n) => `🔴 要復習 (${n})`,
      filterAll: (n) => `📚 すべて (${n})`,
      loadOfflineDeckBtn: "⚡ 厳選60枚コアSRSデッキを開く（オフライン）",
      masteryQuizBtn: "🎯 定着チェックテスト",
      addCardBtn: "➕ カード追加",
      listToggleBtn: "📋 一覧",
      deleteDeckBtn: "🗑️ デッキ削除",
      allDoneTitle: "🎉 お疲れさまです！本日の復習を完了しました。",
      allDoneSub: "間隔反復システムが次回の最適復習日を自動予約しました。",
      reviewAllBtn: "🔁 全カードを復習",
      typeLabels: { concept: "📘 概念確認", trap: "⚠️ 計算・注意点", case: "🔧 現場ケース" },
      revealBtn: "👁️ 解答を表示して確認",
      formulaLbl: "公式・設計基準",
      sourceLbl: "参照:",
      noteLbl: "✏️ あなたの現場メモ:",
      notePlaceholder: "現場での気づきや覚え方をメモ...",
      saveNoteBtn: "メモ保存",
      noteSaved: "✓ 保存済み",
      ratePrompt: "このカードの理解度は？",
      rateAgain: "🔴 忘れた · 今すぐ再復習",
      rateHard: "🟡 あいまい · 2日後",
      rateGood: (d) => `🟢 定着 · ${d}日後`,
      correctMsg: "✅ 正解です！要点をつかめています。",
      wrongMsg: "❌ 惜しい — 下の解説と注意点を確認しましょう。",
      freeCapNote: "🎓 学生完全無料：複数の学習デッキ保存・A4 PDF印刷・メールログインで無料クラウド同期に対応！",
      unlockVipBtn: "⚡ VIPを解放 →",
      manualTitle: "➕ オリジナルカード作成",
      manualFront: "表面（質問・現場症状）",
      manualBack: "裏面（正確な解答・対策）",
      manualFormula: "公式・基準値（任意）",
      manualSave: "💾 カードを保存",
      manualCancel: "キャンセル",
      quizTitle: "🎯 デッキ定着テスト",
      quizPass: (p) => `🏆 テーマ習得 (${p}%) — 現場・試験準備完了！`,
      quizRetry: (p) => `📘 スコア ${p}%（目標 80%以上）— 復習して再挑戦！`,
      quizSelfOk: "✅ 正確に思い出せた",
      quizSelfNo: "❌ 忘れた・誤答",
      quizBack: "← カード学習へ戻る",
      icsDownloaded: "✅ リマインダー(.ics)を保存しました。",
      emptyDecks: "まだデッキがありません。「新規学習プラン」から作成してください。",
      bestScore: (p) => `最高スコア: ${p}%`,
      confirmDelDeck: "この学習デッキを削除しますか？",
      freeDeckLimitErr: "無料版は1デッキまで保存可能です。VIPで無制限に保存できます。",
    },
    zh: {
      streakLbl: "连续打卡",
      daysUnit: "天",
      dueLbl: "今日待复习",
      cardsUnit: "张",
      decksLbl: "我的卡组",
      cloudReady: "☁️ 3台设备同步 (VIP)",
      cloudFree: "⚠️ 仅本机保存",
      cloudSynced: "☁️ 云端已同步",
      cloudEmailBtn: "☁️ 邮箱登录 (免费)",
      cloudLinkEmail: "🔗 绑定邮箱",
      cloudSignOut: "退出登录",
      localWarnText: "当前学习记录仅保存在本机。免费邮箱免密登录即可同步云端，跨设备不丢失。",
      remindLbl: "每日学习提醒",
      icsBtn: "📅 日历提醒 (.ics)",
      dueBanner: (n) => `⏰ 今日有 ${n} 张卡片到期 — 只需 3–5 分钟即可保持连续学习！`,
      reviewNowBtn: (n) => `▶ 立即复习 (${n})`,
      newPlanTab: "✨ 新建学习计划",
      myDecksTab: (n) => `📚 我的卡组 (${n})`,
      builderTitle: "AI 定制学习路线与主动回忆记忆卡片",
      builderSub: "输入想攻克的水处理主题 → AI 生成分阶段计划 → 自由调整 → 自动生成间隔重复 (SRS) 卡片每日巩固。",
      topicLabel: "你想系统掌握哪个水处理/环保主题？",
      topicPlaceholder: "例如：市政污水生物处理（A/O、A2/O、MBBR）、硝化与 SVI 膨胀控制...",
      goalLabel: "学习侧重",
      goals: { foundation: "📘 基础原理", design: "📐 工艺设计", ops: "🔧 运行调试", exam: "🎯 备考冲刺" },
      daysLabel: "计划天数",
      paceLabel: "每日节奏",
      genPlanBtn: "✨ 生成学习路线 →",
      genPlanBusy: "⏳ 正在生成专属学习路线...",
      planHeader: "📋 推荐学习路线 — 生成卡片前可自由微调",
      planHint: "可编辑各阶段重点、跳过已掌握内容或新增节点，确认后一键生成卡片。",
      addDayBtn: "➕ 新增阶段",
      approvePlanBtn: "✅ 确认路线并生成卡片",
      approveBusy: "⏳ 正在生成概念、避坑与现场案例卡片...",
      backEditBtn: "← 修改主题",
      skipDay: "跳过",
      keepDay: "已跳过（恢复）",
      labTag: "🔬 配套仿真:",
      openLab: "🔬 打开配套仿真",
      backToStudyBtn: "← 返回学习路线",
      openFullTabBtn: "↗ 新窗口打开",
      filterDue: (n) => `⏰ 今日到期 (${n})`,
      filterWeak: (n) => `🔴 易错 (${n})`,
      filterAll: (n) => `📚 全部卡片 (${n})`,
      loadOfflineDeckBtn: "⚡ 打开内置 60 张核心 SRS 闪卡（100% 离线）",
      masteryQuizBtn: "🎯 掌握度测验",
      addCardBtn: "➕ 手动加卡",
      listToggleBtn: "📋 卡片列表",
      deleteDeckBtn: "🗑️ 删除卡组",
      allDoneTitle: "🎉 太棒了！今日到期卡片已全部复习完成！",
      allDoneSub: "间隔重复算法已自动安排下次最佳复习时间。",
      reviewAllBtn: "🔁 复习全部卡片",
      typeLabels: { concept: "📘 原理回忆", trap: "⚠️ 计算与避坑", case: "🔧 现场案例" },
      revealBtn: "👁️ 查看标准答案",
      formulaLbl: "标准公式 / 限值",
      sourceLbl: "参考来源:",
      noteLbl: "✏️ 你的工程实战笔记:",
      notePlaceholder: "记录你自己的现场经验或记忆口诀...",
      saveNoteBtn: "保存笔记",
      noteSaved: "✓ 已保存",
      ratePrompt: "这张卡片掌握得如何？（系统自动安排下次复习）",
      rateAgain: "🔴 忘了 · 立即重练",
      rateHard: "🟡 模糊 · 2天后",
      rateGood: (d) => `🟢 牢固 · ${d}天后`,
      correctMsg: "✅ 回答正确！核心要点已掌握。",
      wrongMsg: "❌ 还差一点 — 查看下方标准解析与避坑提示。",
      freeCapNote: "🎓 面向学生 100% 免费：支持保存多套学习卡组、A4 PDF 打印及邮箱免费云同步！",
      unlockVipBtn: "⚡ 解锁 VIP →",
      manualTitle: "➕ 创建自定义工程卡片",
      manualFront: "正面（问题或现场故障现象）",
      manualBack: "背面（标准答案 / 处置步骤）",
      manualFormula: "公式 / 限值（选填）",
      manualSave: "💾 保存卡片",
      manualCancel: "取消",
      quizTitle: "🎯 卡组掌握度测验",
      quizPass: (p) => `🏆 已熟练掌握 (${p}%) — 具备实战与应试水平！`,
      quizRetry: (p) => `📘 得分 ${p}%（目标 ≥ 80%）— 巩固错题后再测一次！`,
      quizSelfOk: "✅ 准确回忆",
      quizSelfNo: "❌ 记错 / 遗忘",
      quizBack: "← 返回卡片复习",
      icsDownloaded: "✅ 已下载每日提醒日历 (.ics)！",
      emptyDecks: "还没有自定义卡组，请在“新建学习计划”中快速创建！",
      bestScore: (p) => `最高测验得分: ${p}%`,
      confirmDelDeck: "确定删除该学习卡组？",
      freeDeckLimitErr: "免费版限存 1 个卡组，请删除旧卡组或解锁 VIP 享无限卡组！",
    },
  };

  const CSS = `
    .sc-shell { display: flex; flex-direction: column; gap: 16px; }
    .sc-topbar {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;
      background: var(--surface, var(--card, #0a1829)); border: 1px solid var(--border); border-radius: 16px; padding: 14px;
    }
    .sc-stat {
      background: var(--surface-2, var(--card2, #0f2238)); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px;
      display: flex; flex-direction: column; gap: 2px;
    }
    .sc-stat-val { font-size: 1.25rem; font-weight: 800; color: var(--accent, var(--primary)); line-height: 1.2; }
    .sc-stat-val.gold { color: var(--gold, #b45309); }
    .sc-stat-val.ok { color: var(--ok, #047857); }
    .sc-stat-lbl { font-size: 11.5px; color: var(--muted); font-weight: 600; }
    .sc-remind-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
      background: var(--surface, var(--card, #0a1829)); border: 1px solid var(--border); border-radius: 14px; padding: 10px 14px;
      font-size: 12.5px; color: var(--muted);
    }
    .sc-remind-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .sc-time-inp {
      background: var(--surface-2, var(--card2, #0f2238)); color: var(--ink, var(--fg)); border: 1px solid var(--border); border-radius: 8px;
      padding: 5px 8px; font-weight: 700; font-family: inherit; font-size: 12.5px;
    }
    .sc-due-banner {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(56,189,248,0.12));
      border: 1px solid rgba(245,158,11,0.45); border-radius: 14px; padding: 12px 16px;
      color: var(--ink, var(--fg)); font-size: 13.5px; font-weight: 600;
    }
    .sc-local-warn {
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      background: rgba(245,158,11,0.12);
      border: 1px solid rgba(245,158,11,0.45); border-radius: 14px; padding: 11px 15px;
      color: var(--ink, var(--fg)); font-size: 12.8px; line-height: 1.48;
    }
    html[data-wt-mode="light"] .sc-local-warn,
    html[data-theme="light"] .sc-local-warn {
      background: #fffbeb; border-color: #f59e0b; color: #78350f;
    }
    .sc-local-warn-text { flex: 1 1 320px; }
    .sc-cloud-email {
      font-size: 11.5px; color: var(--muted); word-break: break-all; font-weight: 600;
    }
    .sc-cloud-actions {
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 2px;
    }
    .sc-link-btn {
      border: 0; background: transparent; padding: 0; font-family: inherit; font-size: 11.5px;
      font-weight: 700; color: var(--accent, #38bdf8); cursor: pointer; text-decoration: underline;
    }
    html[data-wt-mode="light"] .sc-link-btn,
    html[data-theme="light"] .sc-link-btn {
      color: #0369a1;
    }
    .sc-subnav { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .sc-subbtn {
      padding: 8px 14px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--surface, var(--card, #0a1829)); color: var(--muted); font-weight: 700; font-size: 13px; cursor: pointer;
    }
    .sc-subbtn.active {
      background: rgba(2,132,199,0.14); color: var(--accent, var(--primary)); border-color: var(--accent, var(--primary));
    }
    .sc-card {
      background: var(--surface, var(--card, #0a1829)); border: 1px solid var(--border); border-radius: 16px; padding: 18px;
    }
    .sc-presets { display: flex; gap: 7px; flex-wrap: wrap; margin: 10px 0 14px; }
    .sc-preset {
      padding: 6px 11px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--surface-2, var(--card2, #0f2238)); color: var(--ink, var(--fg)); font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .sc-preset:hover { border-color: var(--accent, var(--primary)); color: var(--accent, var(--primary)); }
    .sc-input, .sc-textarea, .sc-select {
      width: 100%; background: var(--surface-2, var(--card2, #0f2238)); color: var(--ink, var(--fg)); border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 12px; font-size: 13.5px; font-family: inherit;
    }
    .sc-textarea { min-height: 70px; resize: vertical; }
    .sc-form-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 12px;
    }
    .sc-field label { display: block; font-size: 12px; font-weight: 700; color: var(--muted); margin-bottom: 5px; }
    .sc-goal-pills { display: flex; gap: 6px; flex-wrap: wrap; }
    .sc-goal-pill {
      padding: 6px 11px; border-radius: 9px; border: 1px solid var(--border);
      background: var(--surface-2, var(--card2, #0f2238)); color: var(--muted); font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .sc-goal-pill.active { background: rgba(2,132,199,0.14); color: var(--accent, var(--primary)); border-color: var(--accent, var(--primary)); }
    .sc-plan-list { display: flex; flex-direction: column; gap: 10px; margin: 14px 0; }
    .sc-plan-day {
      background: var(--surface-2, var(--card2, #0f2238)); border: 1px solid var(--border); border-radius: 12px; padding: 12px;
      display: flex; flex-direction: column; gap: 8px;
    }
    .sc-plan-day.skipped { opacity: 0.48; border-style: dashed; }
    .sc-plan-day-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .sc-day-badge {
      font-size: 11px; font-weight: 800; padding: 3px 9px; border-radius: 999px;
      background: rgba(2,132,199,0.14); color: var(--accent, var(--primary)); border: 1px solid rgba(2,132,199,0.38);
    }
    .sc-lab-pill {
      display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700;
      padding: 4px 10px; border-radius: 999px; background: var(--ok-soft, rgba(16,185,129,0.12)); color: var(--ok, #047857);
      border: 1px solid rgba(16,185,129,0.42); text-decoration: none; cursor: pointer; font-family: inherit;
    }
    .sc-lab-pill:hover { filter: brightness(0.96); border-color: var(--ok, #047857); }
    #sc-lab-modal {
      position: fixed; inset: 0; z-index: 9990; display: none; flex-direction: column;
      background: var(--bg, #050d17);
    }
    #sc-lab-modal.open { display: flex; }
    .sc-lab-modal-bar {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 9px 14px; background: var(--surface, var(--card, #0a1829));
      border-bottom: 1px solid var(--border); color: var(--ink, var(--fg)); flex-shrink: 0;
    }
    .sc-lab-modal-title {
      font-size: 13.5px; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      flex: 1; text-align: center;
    }
    .sc-lab-modal-frame { flex: 1 1 auto; width: 100%; height: 100%; border: 0; background: var(--bg, #050d17); }
    .sc-deck-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 12px; }
    .sc-deck-item {
      background: var(--surface, var(--card, #0a1829)); border: 1px solid var(--border); border-radius: 14px; padding: 14px;
      display: flex; flex-direction: column; gap: 8px; cursor: pointer; transition: border-color .15s;
    }
    .sc-deck-item:hover, .sc-deck-item.active { border-color: var(--accent, var(--primary)); }
    .sc-prog-bar { height: 7px; border-radius: 999px; background: var(--surface-2, var(--card2, #0f2238)); overflow: hidden; border: 1px solid var(--border); }
    .sc-prog-fill { height: 100%; background: linear-gradient(90deg, var(--accent, var(--primary)), var(--ok, #047857)); border-radius: 999px; transition: width .25s; }
    .sc-flashcard {
      background: var(--surface, var(--card, #0a1829)); border: 1.5px solid var(--border); border-radius: 18px; padding: 20px;
      display: flex; flex-direction: column; gap: 14px; box-shadow: 0 8px 28px rgba(0,0,0,0.10);
    }
    .sc-fc-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .sc-fc-type {
      font-size: 11.5px; font-weight: 800; padding: 3px 10px; border-radius: 999px;
      background: rgba(2,132,199,0.14); color: var(--accent, var(--primary)); border: 1px solid rgba(2,132,199,0.35);
    }
    .sc-fc-type.trap { background: var(--gold-soft, rgba(245,158,11,0.15)); color: var(--gold, #b45309); border-color: rgba(245,158,11,0.45); }
    .sc-fc-type.case { background: var(--ok-soft, rgba(16,185,129,0.15)); color: var(--ok, #047857); border-color: rgba(16,185,129,0.42); }
    .sc-fc-front { font-size: 1.12rem; font-weight: 700; line-height: 1.52; color: var(--ink, var(--fg)); }
    .sc-mcq-list { display: flex; flex-direction: column; gap: 8px; }
    .sc-mcq-opt {
      text-align: left; padding: 11px 13px; border-radius: 11px; border: 1px solid var(--border);
      background: var(--surface-2, var(--card2, #0f2238)); color: var(--ink, var(--fg)); font-size: 13.5px; font-weight: 600; cursor: pointer;
      line-height: 1.45;
    }
    .sc-mcq-opt:hover:not(:disabled) { border-color: var(--accent, var(--primary)); }
    .sc-mcq-opt.correct { background: var(--ok-soft, rgba(16,185,129,0.16)); border-color: var(--ok, #047857); color: var(--ink, var(--fg)); }
    .sc-mcq-opt.wrong { background: var(--err-soft, rgba(239,68,68,0.16)); border-color: var(--err, #b91c1c); color: var(--ink, var(--fg)); }
    .sc-fc-back {
      border-top: 1px dashed var(--border); padding-top: 14px; display: flex; flex-direction: column; gap: 11px;
    }
    .sc-fc-ans { font-size: 14px; line-height: 1.62; color: var(--ink, var(--fg)); }
    .sc-fc-formula {
      font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--accent, var(--primary));
      background: var(--surface-2, var(--card2, #0f2238)); border-left: 3px solid var(--accent, var(--primary)); padding: 9px 12px; border-radius: 8px;
      overflow-x: auto;
    }
    .sc-note-box {
      background: var(--surface-2, var(--card2, #0f2238)); border: 1px solid var(--border); border-radius: 10px; padding: 10px;
      display: flex; flex-direction: column; gap: 6px;
    }
    .sc-rate-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .sc-rate-btn {
      padding: 10px 8px; border-radius: 11px; font-weight: 800; font-size: 12.5px; cursor: pointer;
      border: 1px solid var(--border); background: var(--surface-2, var(--card2, #0f2238)); color: var(--ink, var(--fg)); text-align: center;
    }
    .sc-rate-btn.again { border-color: rgba(239,68,68,0.5); background: var(--err-soft, rgba(239,68,68,0.12)); color: var(--err, #b91c1c); }
    .sc-rate-btn.hard { border-color: rgba(245,158,11,0.55); background: var(--gold-soft, rgba(245,158,11,0.14)); color: var(--gold, #b45309); }
    .sc-rate-btn.good { border-color: rgba(16,185,129,0.5); background: var(--ok-soft, rgba(16,185,129,0.14)); color: var(--ok, #047857); }
    .sc-msg { font-size: 12.5px; font-weight: 700; padding: 8px 11px; border-radius: 9px; margin-top: 8px; }
    .sc-msg.ok { background: var(--ok-soft, rgba(16,185,129,0.14)); color: var(--ok, #047857); border: 1px solid rgba(16,185,129,0.38); }
    .sc-msg.err { background: var(--err-soft, rgba(239,68,68,0.14)); color: var(--err, #b91c1c); border: 1px solid rgba(239,68,68,0.38); }
    .sc-msg.info { background: rgba(2,132,199,0.12); color: var(--accent, var(--primary)); border: 1px solid rgba(2,132,199,0.35); }
    @media (max-width: 600px) {
      .sc-rate-row { grid-template-columns: 1fr; }
      .sc-flashcard { padding: 15px; }
      .sc-lab-modal-title { display: none; }
    }
  `;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const COACH_LOC_EXTRA = {
    vi: {
      quizShort: "🎯 Trắc nghiệm",
      minDay: "phút/ngày",
      dayPrefix: (n) => `Chặng ${n}`,
      repsLbl: (r) => `Ôn: ${r}`,
      translating: "🌐 Đang dịch sang Tiếng Việt...",
      translateBtn: "🌐 Dịch sang Tiếng Việt",
      savedLangTag: (l) => `Lưu: ${l.toUpperCase()}`,
    },
    en: {
      quizShort: "🎯 Quiz",
      minDay: "min/day",
      dayPrefix: (n) => `Day ${n}`,
      repsLbl: (r) => `Reps: ${r}`,
      translating: "🌐 Translating to English...",
      translateBtn: "🌐 Translate to EN",
      savedLangTag: (l) => `Saved: ${l.toUpperCase()}`,
    },
    es: {
      quizShort: "🎯 Quiz",
      minDay: "min/día",
      dayPrefix: (n) => `Día ${n}`,
      repsLbl: (r) => `Rep: ${r}`,
      translating: "🌐 Traduciendo al español...",
      translateBtn: "🌐 Traducir a ES",
      savedLangTag: (l) => `Guardado: ${l.toUpperCase()}`,
    },
    ja: {
      quizShort: "🎯 クイズ",
      minDay: "分/日",
      dayPrefix: (n) => `第${n}日`,
      repsLbl: (r) => `復習: ${r}回`,
      translating: "🌐 日本語に自動翻訳中...",
      translateBtn: "🌐 日本語に翻訳",
      savedLangTag: (l) => `保存言語: ${l.toUpperCase()}`,
    },
    zh: {
      quizShort: "🎯 测验",
      minDay: "分钟/天",
      dayPrefix: (n) => `第${n}天`,
      repsLbl: (r) => `复习: ${r}次`,
      translating: "🌐 正在自动翻译为中文...",
      translateBtn: "🌐 翻译为中文",
      savedLangTag: (l) => `原语言: ${l.toUpperCase()}`,
    },
    ar: {
      quizShort: "🎯 اختبار",
      minDay: "دقيقة/يوم",
      dayPrefix: (n) => `اليوم ${n}`,
      repsLbl: (r) => `مراجعة: ${r}`,
      translating: "🌐 جارٍ الترجمة للعربية...",
      translateBtn: "🌐 ترجمة للعربية",
      savedLangTag: (l) => `اللغة: ${l.toUpperCase()}`,
    },
  };

  function getExtraLoc(lang) {
    return COACH_LOC_EXTRA[lang] || COACH_LOC_EXTRA.en;
  }

  function detectTextLang(sample) {
    const t = String(sample || "");
    if (!t.trim()) return "";
    if (/[\u3040-\u30ff]/.test(t)) return "ja";
    if (/[\u0600-\u06ff]/.test(t)) return "ar";
    if (/[\u4e00-\u9fff]/.test(t)) return "zh";
    if (/[ăâđêôơưĂÂĐÊÔƠƯàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/.test(t)) return "vi";
    if (/[ñÑ¿¡]|\b(?:lodos|tratamiento|aguas|residuales|alcalinidad|nitrificación|diseño)\b/i.test(t)) return "es";
    return "en";
  }

  function getDeckNativeLang(deck) {
    if (!deck) return "en";
    const sample = `${deck.title || ""} ${deck.cards?.[0]?.front || ""}`;
    const guessed = detectTextLang(sample);
    if (guessed) return guessed;
    return I18N[deck.lang] ? deck.lang : "en";
  }

  function getDeckDisplayTitle(deck, lang) {
    if (!deck) return "";
    const tr = deck.i18n && deck.i18n[lang];
    if (tr && tr.title) return tr.title;
    return deck.title || "";
  }

  function getDeckDisplayTopic(deck, lang) {
    if (!deck) return "";
    const tr = deck.i18n && deck.i18n[lang];
    if (tr && tr.topic) return tr.topic;
    return deck.topic || deck.title || "";
  }

  function getCardLocalized(deck, card, lang) {
    if (!card) return card;
    const trMap = deck && deck.i18n && deck.i18n[lang] && deck.i18n[lang].cards;
    const tr = trMap && card.id ? trMap[card.id] : null;
    if (!tr) return card;
    return {
      ...card,
      domain: tr.domain || card.domain,
      front: tr.front || card.front,
      back: tr.back || card.back,
      source: tr.source || card.source,
      ...(Array.isArray(tr.options) && tr.options.length === (card.options || []).length
        ? { options: tr.options }
        : {}),
    };
  }

  function buildReminderTimeOptions(currentTime) {
    const cur = /^\d{2}:\d{2}$/.test(String(currentTime || "")) ? String(currentTime) : "20:30";
    const slots = [];
    for (let h = 5; h <= 23; h++) {
      for (const m of [0, 30]) {
        slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
      }
    }
    if (!slots.includes(cur)) {
      slots.push(cur);
      slots.sort();
    }
    return slots
      .map((val) => `<option value="${val}" ${val === cur ? "selected" : ""}>🕒 ${val}</option>`)
      .join("");
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function yesterdayStr() {
    const d = new Date(Date.now() - DAY_MS);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getLang() {
    const cur = (window.WaterTechI18n && window.WaterTechI18n.getLang && window.WaterTechI18n.getLang())
      || document.documentElement.lang
      || localStorage.getItem("wt_lang")
      || "en";
    return I18N[cur] ? cur : "en";
  }

  function isVip() {
    return Boolean(window.WaterTechVIP && typeof window.WaterTechVIP.isVerifiedPro === "function" && window.WaterTechVIP.isVerifiedPro());
  }

  function getProKey() {
    return (window.WaterTechVIP && typeof window.WaterTechVIP.getProKey === "function"
      ? window.WaterTechVIP.getProKey()
      : localStorage.getItem("wt_pro_key") || "").trim();
  }

  function getDeviceId() {
    return (localStorage.getItem("wt_device_id") || "").trim();
  }

  function getEmailSession() {
    try {
      const raw = localStorage.getItem(EMAIL_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email && parsed.token) {
        if (parsed.expiresAt && Number(parsed.expiresAt) < Date.now()) {
          localStorage.removeItem(EMAIL_SESSION_KEY);
          return null;
        }
        return {
          email: String(parsed.email).trim().toLowerCase(),
          token: String(parsed.token).trim(),
          expiresAt: Number(parsed.expiresAt) || 0,
        };
      }
    } catch (_) {}
    return null;
  }

  function saveEmailSession(sess) {
    try {
      if (sess && sess.email && sess.token) {
        localStorage.setItem(EMAIL_SESSION_KEY, JSON.stringify({
          email: String(sess.email).trim().toLowerCase(),
          token: String(sess.token).trim(),
          expiresAt: Number(sess.expiresAt) || 0,
        }));
      }
    } catch (_) {}
  }

  function clearEmailSession() {
    try { localStorage.removeItem(EMAIL_SESSION_KEY); } catch (_) {}
  }

  function hasCloudIdentity() {
    return Boolean(getEmailSession() || isVip());
  }

  function openVip(tab) {
    if (window.WaterTechVIP && typeof window.WaterTechVIP.openModal === "function") {
      window.WaterTechVIP.openModal(tab || "vip");
    } else {
      location.href = `index.html?vip=${tab || "vip"}`;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.decks)) {
          return {
            decks: parsed.decks,
            deletedDeckIds: parsed.deletedDeckIds && typeof parsed.deletedDeckIds === "object" ? parsed.deletedDeckIds : {},
            streak: parsed.streak || { count: 0, best: 0, lastStudyDate: "", reviewedToday: 0 },
            reminder: parsed.reminder || { time: "20:30", enabled: true },
            updatedAt: Number(parsed.updatedAt) || 0,
          };
        }
      }
    } catch (_) {}
    return {
      decks: [],
      deletedDeckIds: {},
      streak: { count: 0, best: 0, lastStudyDate: "", reviewedToday: 0 },
      reminder: { time: "20:30", enabled: true },
      updatedAt: 0,
    };
  }

  function saveStateLocal(st) {
    st.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function mergeCardsClient(a, b) {
    const revA = Number(a.lastReviewedAt) || 0;
    const revB = Number(b.lastReviewedAt) || 0;
    const repsA = Number(a.reps) || 0;
    const repsB = Number(b.reps) || 0;
    const winner =
      revB > revA ||
      (revB === revA && repsB > repsA) ||
      (revB === revA && repsB === repsA && (Number(b.dueAt) || 0) > (Number(a.dueAt) || 0))
        ? b
        : a;
    const other = winner === b ? a : b;
    const note = String(winner.note || "").trim() ? winner.note : (other.note || "");
    return { ...other, ...winner, note };
  }

  function mergeStudyStatesClient(localSt, remoteSt) {
    if (!remoteSt || !Array.isArray(remoteSt.decks)) return localSt;
    const a = localSt || loadState();
    const b = remoteSt;

    const deletedDeckIds = { ...(a.deletedDeckIds || {}) };
    if (b.deletedDeckIds && typeof b.deletedDeckIds === "object") {
      Object.keys(b.deletedDeckIds).forEach((id) => {
        deletedDeckIds[id] = Math.max(Number(deletedDeckIds[id]) || 0, Number(b.deletedDeckIds[id]) || 0);
      });
    }

    const deckMap = new Map();
    (a.decks || []).forEach((d) => { if (d && d.id) deckMap.set(d.id, d); });
    (b.decks || []).forEach((d) => {
      if (!d || !d.id) return;
      if (!deckMap.has(d.id)) {
        deckMap.set(d.id, d);
      } else {
        const prev = deckMap.get(d.id);
        const newer = (Number(d.updatedAt) || 0) >= (Number(prev.updatedAt) || 0) ? d : prev;
        const older = newer === d ? prev : d;
        const cardMap = new Map();
        (older.cards || []).forEach((c) => cardMap.set(c.id || c.front, c));
        (newer.cards || []).forEach((c) => {
          const key = c.id || c.front;
          cardMap.set(key, cardMap.has(key) ? mergeCardsClient(cardMap.get(key), c) : c);
        });
        const mergedI18n = { ...(older.i18n || {}), ...(newer.i18n || {}) };
        deckMap.set(d.id, {
          ...older,
          ...newer,
          ...(Object.keys(mergedI18n).length ? { i18n: mergedI18n } : {}),
          cards: Array.from(cardMap.values()).slice(0, 40),
          masteryBest: Math.max(Number(prev.masteryBest) || 0, Number(d.masteryBest) || 0),
          createdAt: Math.min(Number(prev.createdAt) || Date.now(), Number(d.createdAt) || Date.now()),
          updatedAt: Math.max(Number(prev.updatedAt) || 0, Number(d.updatedAt) || 0),
        });
      }
    });

    const mergedDecks = Array.from(deckMap.values())
      .filter((d) => {
        const delTs = Number(deletedDeckIds[d.id]) || 0;
        return !delTs || delTs < (Number(d.updatedAt) || 0);
      })
      .sort((x, y) => (Number(y.updatedAt) || 0) - (Number(x.updatedAt) || 0))
      .slice(0, 12);

    const sa = a.streak || { count: 0, best: 0, lastStudyDate: "", reviewedToday: 0 };
    const sb = b.streak || { count: 0, best: 0, lastStudyDate: "", reviewedToday: 0 };
    const mergedStreak = {
      count: sb.lastStudyDate > sa.lastStudyDate ? (sb.count || 0) : (sa.lastStudyDate > sb.lastStudyDate ? (sa.count || 0) : Math.max(sa.count || 0, sb.count || 0)),
      best: Math.max(sa.best || 0, sb.best || 0, sa.count || 0, sb.count || 0),
      lastStudyDate: (sb.lastStudyDate || "") >= (sa.lastStudyDate || "") ? (sb.lastStudyDate || "") : (sa.lastStudyDate || ""),
      reviewedToday: (sb.lastStudyDate || "") === (sa.lastStudyDate || "")
        ? Math.max(sa.reviewedToday || 0, sb.reviewedToday || 0)
        : ((sb.lastStudyDate || "") > (sa.lastStudyDate || "") ? (sb.reviewedToday || 0) : (sa.reviewedToday || 0)),
    };

    return {
      decks: mergedDecks,
      deletedDeckIds,
      streak: mergedStreak,
      reminder: (Number(b.updatedAt) || 0) >= (Number(a.updatedAt) || 0) ? (b.reminder || a.reminder) : (a.reminder || b.reminder),
      updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0, Date.now()),
    };
  }

  // SM-2 Spaced Repetition calculation
  function computeNextGoodDays(card) {
    const reps = Number(card.reps) || 0;
    const prevInt = Number(card.intervalDays) || 0;
    const ease = Math.max(1.3, Number(card.ease) || 2.5);
    if (reps === 0) return 4;
    if (reps === 1) return 7;
    return Math.min(45, Math.max(4, Math.round(prevInt * ease)));
  }

  function applySm2Rating(card, rating) {
    const now = Date.now();
    const ease = Math.max(1.3, Number(card.ease) || 2.5);
    card.lastReviewedAt = now;
    if (rating === "again") {
      card.reps = 0;
      card.lapses = (Number(card.lapses) || 0) + 1;
      card.intervalDays = 0;
      card.ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
      card.dueAt = now + 10 * 60 * 1000; // Re-show soon in same session or 10m
    } else if (rating === "hard") {
      card.reps = Math.max(1, (Number(card.reps) || 0) + 1);
      card.intervalDays = 2;
      card.ease = Math.max(1.3, +(ease - 0.08).toFixed(2));
      card.dueAt = now + 2 * DAY_MS;
    } else {
      const nextDays = computeNextGoodDays(card);
      card.reps = (Number(card.reps) || 0) + 1;
      card.intervalDays = nextDays;
      card.ease = Math.min(2.8, +(ease + 0.08).toFixed(2));
      card.dueAt = now + nextDays * DAY_MS;
    }
  }

  function bumpStreak(st) {
    const t = todayStr();
    const y = yesterdayStr();
    if (st.streak.lastStudyDate === t) {
      st.streak.reviewedToday = (Number(st.streak.reviewedToday) || 0) + 1;
    } else if (st.streak.lastStudyDate === y) {
      st.streak.count = (Number(st.streak.count) || 0) + 1;
      st.streak.lastStudyDate = t;
      st.streak.reviewedToday = 1;
    } else {
      st.streak.count = 1;
      st.streak.lastStudyDate = t;
      st.streak.reviewedToday = 1;
    }
    if (st.streak.count > (Number(st.streak.best) || 0)) {
      st.streak.best = st.streak.count;
    }
  }

  function countDueCards(decks) {
    const now = Date.now();
    let total = 0;
    for (const d of decks) {
      for (const c of d.cards || []) {
        if (!c.dueAt || c.dueAt <= now) total++;
      }
    }
    return total;
  }

  // Offline/local fallback plan & card generator using window.WT_STUDY_PACK_DATA if Worker is unreachable
  function buildLocalFallbackPlan(topic, goal, days, mins, lang) {
    const vi = lang === "vi";
    const modsSrc = (window.WT_STUDY_PACK_DATA && window.WT_STUDY_PACK_DATA.handbook) || [];
    const n = Math.max(3, Math.min(10, Number(days) || 7));
    const modules = [];
    for (let i = 0; i < n; i++) {
      const src = modsSrc[i % Math.max(1, modsSrc.length)];
      const isLast = i === n - 1;
      modules.push({
        day: i + 1,
        title: isLast
          ? (vi ? "Tổng ôn & Kiểm tra chốt chủ đề" : "Capstone Review & Mastery Check")
          : src
            ? (src[lang]?.title || src.en?.title || `Chặng ${i + 1}`)
            : (vi ? `Chặng ${i + 1}: Nền tảng ${topic.slice(0, 36)}` : `Day ${i + 1}: ${topic.slice(0, 36)}`),
        focus: isLast
          ? (vi ? "Rà soát toàn bộ công thức, điểm bẫy và đạt ≥ 80% bài kiểm tra chốt chặng." : "Review core formulas, traps, and pass ≥ 80% mastery check.")
          : src
            ? String((src[lang]?.trap || src[lang]?.notes || "")).slice(0, 160)
            : (vi ? "Nắm vững thông số thiết kế, phản ứng cốt lõi và lỗi hay gặp." : "Master design constants, core mechanisms, and field traps."),
        target_cards: 2,
        lab_file: i % 2 === 0 ? "aerotank_ecosystem.html" : "alkalinity_nitrification_lab.html",
        lab_title: i % 2 === 0
          ? (vi ? "Hệ sinh thái Aerotank & F/M" : "Aerotank Ecosystem & F/M")
          : (vi ? "Nitrat hóa & Độ kiềm 7.14" : "Nitrification & 7.14 Alkalinity"),
        skipped: false,
      });
    }
    return {
      title: vi ? `Lộ trình tự học: ${topic}` : `Self-Study Plan: ${topic}`,
      summary: vi
        ? `Kế hoạch ${n} ngày (${mins} phút/ngày) dựng từ kho công thức chuẩn WaterTech (chế độ dự phòng offline).`
        : `${n}-day active-recall plan (${mins} min/day) built from verified WaterTech formulas (offline fallback).`,
      goal,
      days: n,
      mins_per_day: mins,
      modules,
    };
  }

  function buildLocalFallbackCards(plan, lang, cap) {
    const vi = lang === "vi";
    const srcQuiz = (window.WT_STUDY_PACK_DATA && window.WT_STUDY_PACK_DATA.quiz) || [];
    const srcHand = (window.WT_STUDY_PACK_DATA && window.WT_STUDY_PACK_DATA.handbook) || [];
    const mods = (plan.modules || []).filter((m) => !m.skipped);
    const out = [];
    for (let i = 0; i < Math.min(cap, Math.max(4, mods.length * 2)); i++) {
      const mod = mods[i % Math.max(1, mods.length)] || { day: 1, title: plan.title, lab_file: "aerotank_ecosystem.html", lab_title: "Aerotank" };
      if (i % 2 === 1 && srcQuiz.length) {
        const q = srcQuiz[i % srcQuiz.length];
        const qd = q[lang] || q.en;
        out.push({
          id: `lc_${Date.now().toString(36)}_${i}`,
          day: mod.day || 1,
          type: i % 4 === 3 ? "case" : "trap",
          domain: mod.title.slice(0, 36),
          front: qd.q,
          options: qd.opts.slice(0, 4),
          correct_idx: Number(qd.ans) || 0,
          back: qd.exp,
          formula: "",
          source: "WaterTech Verified Study Pack",
          lab_file: mod.lab_file || "exam_math_intuition_lab.html",
          lab_title: mod.lab_title || (vi ? "Trực giác Toán Thi XLNT" : "Exam Math Intuition"),
          note: "",
          dueAt: 0,
          intervalDays: 0,
          ease: 2.5,
          reps: 0,
          lapses: 0,
        });
      } else {
        const h = srcHand[i % Math.max(1, srcHand.length)];
        const hd = h ? (h[lang] || h.en) : null;
        out.push({
          id: `lc_${Date.now().toString(36)}_${i}`,
          day: mod.day || 1,
          type: "concept",
          domain: mod.title.slice(0, 36),
          front: vi
            ? `[Chặng ${mod.day}] Hãy tự nhớ lại công thức cốt lõi & điểm bẫy của: ${hd ? hd.title : mod.title}`
            : `[Day ${mod.day}] Recall the core formula and engineering trap for: ${hd ? hd.title : mod.title}`,
          back: hd ? `${hd.notes || ""} ${hd.trap || ""}`.trim() : (mod.focus || plan.summary),
          formula: hd ? (hd.formula || "") : "",
          source: "WaterTech Verified Handbook",
          lab_file: mod.lab_file || "aerotank_ecosystem.html",
          lab_title: mod.lab_title || (vi ? "Hệ sinh thái Aerotank & F/M" : "Aerotank Ecosystem & F/M"),
          note: "",
          dueAt: 0,
          intervalDays: 0,
          ease: 2.5,
          reps: 0,
          lapses: 0,
        });
      }
    }
    return out;
  }

  function downloadIcsReminder(timeStr, topicTitle, lang) {
    const parts = String(timeStr || "20:30").split(":");
    const hh = String(Math.max(0, Math.min(23, parseInt(parts[0], 10) || 20))).padStart(2, "0");
    const mm = String(Math.max(0, Math.min(59, parseInt(parts[1], 10) || 30))).padStart(2, "0");
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const summary = lang === "vi"
      ? `WaterTech: Ôn Card tự học (${topicTitle || "XLNT"})`
      : `WaterTech: Daily Self-Study Card Review (${topicTitle || "WWTP"})`;
    const desc = lang === "vi"
      ? "Dành 5-10 phút lật thẻ SRS & giữ chuỗi tự học tại https://ngochuy2210.github.io/watertech-explained/study_pack.html"
      : "Spend 5-10 min reviewing your due WaterTech SRS flashcards at https://ngochuy2210.github.io/watertech-explained/study_pack.html";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//WaterTech Explained//Study Coach//EN",
      "BEGIN:VEVENT",
      `UID:wt-study-${Date.now()}@watertechexplained.tech`,
      `DTSTAMP:${ymd}T${hh}${mm}00Z`,
      `DTSTART:${ymd}T${hh}${mm}00`,
      "DURATION:PT10M",
      "RRULE:FREQ=DAILY;COUNT=30",
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT0M",
      "ACTION:DISPLAY",
      `DESCRIPTION:${summary}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "WaterTech_Study_Reminder.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 800);
  }

  function getNativeNotify() {
    try {
      if (window.WaterTechNotify && typeof window.WaterTechNotify.scheduleDaily === "function") {
        return window.WaterTechNotify;
      }
      if (window.parent && window.parent !== window && window.parent.WaterTechNotify && typeof window.parent.WaterTechNotify.scheduleDaily === "function") {
        return window.parent.WaterTechNotify;
      }
    } catch (_) {}
    return null;
  }

  function parseTimeHM(timeStr) {
    const parts = String(timeStr || "20:30").split(":");
    return {
      hour: Math.max(0, Math.min(23, parseInt(parts[0], 10) || 20)),
      minute: Math.max(0, Math.min(59, parseInt(parts[1], 10) || 30)),
    };
  }

  function buildReminderCopy(st, lang) {
    const streak = Number(st?.streak?.count) || 0;
    const due = countDueCards(st?.decks || []);
    const deckTitle = st?.decks?.[0] ? getDeckDisplayTopic(st.decks[0], lang) : "";
    const shortTopic = deckTitle ? deckTitle.slice(0, 48) : (lang === "vi" ? "XLNT" : "Wastewater");
    if (lang === "vi") {
      const title = streak > 0
        ? `🔥 Chuỗi ${streak} ngày — Đến giờ ôn Card WaterTech!`
        : "🔔 WaterTech: Đến giờ tự học 5 phút hôm nay!";
      const body = due > 0
        ? `Còn ${due} thẻ "${shortTopic}" đang chờ bạn lật ôn (~3–5 phút). Bấm để ôn ngay!`
        : `Giữ nhịp tự học "${shortTopic}" — mở app xem thẻ mới hoặc làm nhanh Quiz chốt chặng!`;
      return { title, body };
    }
    const title = streak > 0
      ? `🔥 ${streak}-day streak — WaterTech Study Time!`
      : "🔔 WaterTech: Time for your 5-min card review!";
    const body = due > 0
      ? `${due} card(s) in "${shortTopic}" are due today (~3–5 min). Tap to review now!`
      : `Keep momentum on "${shortTopic}" — open your deck or take a quick Mastery Quiz!`;
    return { title, body };
  }

  const NO_DEDICATED_LAB_RE = /ao hồ|hồ ổn định|hồ sinh học|hồ tùy tiện|stabilization pond|lagoon|wetland|đất ngập nước|\bsbr\b|theo mẻ|sequencing batch|lọc sinh học nhỏ giọt|trickling filter|\brbc\b|đĩa sinh học|mương oxy hóa|oxidation ditch/i;

  function cleanSourceText(raw, lang) {
    let s = String(raw || "").trim()
      .replace(/^\[?[A-Z]{2,6}-\d{1,4}\]?\s*\|?\s*/gi, "")
      .replace(/\b(KB|Deep RAG KB|WaterTech Deep RAG|WaterTech Deep RAG KB)\b/gi, "")
      .replace(/^\s*[\|\-–—:]+\s*|\s*[\|\-–—:]+\s*$/g, "")
      .trim();
    if (!s || s.length < 4) {
      return lang === "vi" ? "Metcalf & Eddy 5th Ed. · TCVN 7957 / QCVN 14:2025" : "Metcalf & Eddy 5th Ed. · WEF MOP 8";
    }
    return s;
  }

  function hasRelevantLab(labFile, text) {
    if (!labFile || !String(labFile).trim()) return false;
    if (NO_DEDICATED_LAB_RE.test(String(text || ""))) return false;
    return true;
  }

  function init() {
    const root = document.getElementById("coach-root");
    if (!root) return;

    const styleEl = document.createElement("style");
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    // Mount In-Place Embedded Lab Preview Modal so users return to the EXACT card/plan without losing state!
    let labModal = document.getElementById("sc-lab-modal");
    if (!labModal) {
      labModal = document.createElement("div");
      labModal.id = "sc-lab-modal";
      labModal.setAttribute("role", "dialog");
      labModal.setAttribute("aria-modal", "true");
      labModal.innerHTML = `
        <div class="sc-lab-modal-bar">
          <button type="button" class="btn btn-gold" id="sc-lab-back-btn">← Quay lại lộ trình / Card</button>
          <div class="sc-lab-modal-title" id="sc-lab-modal-title"></div>
          <a class="btn" id="sc-lab-ext-link" href="#" target="_blank" rel="noopener">↗ Mở toàn trang</a>
        </div>
        <iframe class="sc-lab-modal-frame" id="sc-lab-iframe" title="Interactive WaterTech Lab" allowfullscreen></iframe>
      `;
      document.body.appendChild(labModal);
    }

    function openInPlaceLab(labFile, labTitle) {
      const cleanFile = String(labFile || "").split("/").pop().split("?")[0].trim();
      if (!cleanFile) return;
      const lang = getLang();
      const s = I18N[lang];
      const backBtn = labModal.querySelector("#sc-lab-back-btn");
      const titleEl = labModal.querySelector("#sc-lab-modal-title");
      const extLink = labModal.querySelector("#sc-lab-ext-link");
      const ifr = labModal.querySelector("#sc-lab-iframe");
      if (backBtn) backBtn.textContent = s.backToStudyBtn;
      if (titleEl) titleEl.textContent = labTitle || cleanFile;
      if (extLink) {
        extLink.textContent = s.openFullTabBtn;
        extLink.href = `simulations/${cleanFile}?lang=${lang}`;
      }
      if (ifr) {
        ifr.src = `simulations/${cleanFile}?embed=1&lang=${lang}`;
      }
      labModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeInPlaceLab() {
      const ifr = labModal.querySelector("#sc-lab-iframe");
      labModal.classList.remove("open");
      document.body.style.overflow = "";
      if (ifr) ifr.src = "about:blank";
    }

    const backLabBtn = labModal.querySelector("#sc-lab-back-btn");
    if (backLabBtn) backLabBtn.addEventListener("click", closeInPlaceLab);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && labModal.classList.contains("open")) closeInPlaceLab();
    });

    let state = loadState();
    let view = state.decks.length ? "decks" : "builder"; // "builder" | "review_plan" | "decks" | "study" | "quiz"
    let activeDeckId = state.decks[0]?.id || "";
    let studyFilter = "due"; // "due" | "all"
    let showList = false;
    let showManualForm = false;

    // Builder draft state
    let draftTopic = "";
    let draftGoal = "foundation";
    let draftDays = 7;
    let draftMins = 10;
    let pendingPlan = null;
    let busyMsg = "";
    let statusBanner = { type: "", text: "" };

    // Card player ephemeral state
    let currentCardIdx = 0;
    let cardRevealed = false;
    let selectedMcqIdx = -1;

    // Mastery quiz state
    let quizCards = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;
    let quizDone = false;

    let cloudSyncNote = "";
    let cloudSyncTimer = null;
    let notifyToast = "";
    const translatingDeckIds = new Set();
    const autoTrAttempted = new Set();

    function deckNeedsTranslation(deck, lang) {
      if (!deck || isBuiltInOfflineDeck(deck)) return false;
      if (getDeckNativeLang(deck) === lang) return false;
      const tr = deck.i18n && deck.i18n[lang];
      return !(tr && tr.title);
    }

    async function translateCustomDeckToLang(deck, targetLang, isAuto = false) {
      if (!deck || !deck.id || isBuiltInOfflineDeck(deck)) return false;
      if (!deckNeedsTranslation(deck, targetLang)) return true;
      const key = `${deck.id}:${targetLang}`;
      if (translatingDeckIds.has(key)) return false;
      if (isAuto && autoTrAttempted.has(key)) return false;
      if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
      autoTrAttempted.add(key);
      translatingDeckIds.add(key);
      render();
      try {
        const payloadCards = (deck.cards || []).slice(0, 24).map((c, idx) => ({
          id: c.id || `c_${idx}`,
          domain: c.domain || "",
          front: c.front || "",
          ...(Array.isArray(c.options) && c.options.length >= 2 ? { options: c.options } : {}),
          back: c.back || "",
          source: c.source || "",
        }));
        const r = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "study_deck_translate",
            target_lang: targetLang,
            title: deck.title || "",
            topic: deck.topic || deck.title || "",
            cards: payloadCards,
            pro_key: isVip() ? getProKey() : "",
            device_id: getDeviceId(),
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && d.ok && d.translation && d.translation.title) {
          deck.i18n = deck.i18n && typeof deck.i18n === "object" ? deck.i18n : {};
          deck.i18n[targetLang] = d.translation;
          deck.updatedAt = Date.now();
          scheduleCloudSave();
          return true;
        }
      } catch (_) {}
      finally {
        translatingDeckIds.delete(key);
        render();
      }
      return false;
    }

    function maybeAutoTranslateCustomDecks(targetLang) {
      if (typeof navigator !== "undefined" && navigator.onLine === false) return;
      const candidates = (state.decks || []).filter(
        (d) => d && (d.cards || []).length <= 24 && deckNeedsTranslation(d, targetLang)
      );
      candidates.slice(0, 2).forEach((d) => {
        translateCustomDeckToLang(d, targetLang, true);
      });
    }

    function hydrateNativeReminderStatus() {
      const nn = getNativeNotify();
      if (!nn || typeof nn.getStatus !== "function") return;
      try {
        const st = JSON.parse(nn.getStatus() || "{}");
        if (st && typeof st.enabled === "boolean") {
          const hh = String(st.hour ?? 20).padStart(2, "0");
          const mm = String(st.minute ?? 30).padStart(2, "0");
          state.reminder = { time: `${hh}:${mm}`, enabled: Boolean(st.enabled) };
        }
      } catch (_) {}
    }

    function syncNativeReminder(explicitAction) {
      const nn = getNativeNotify();
      if (!nn) return null;
      const lang = getLang();
      try {
        if (!state.reminder || !state.reminder.enabled) {
          if (explicitAction) {
            return JSON.parse(nn.cancelDaily() || '{"ok":true}');
          }
          return null;
        }
        const hm = parseTimeHM(state.reminder.time);
        const copy = buildReminderCopy(state, lang);
        return JSON.parse(nn.scheduleDaily(hm.hour, hm.minute, copy.title, copy.body) || '{"ok":true}');
      } catch (_) {
        return null;
      }
    }

    hydrateNativeReminderStatus();

    async function pullCloudSync(pushMergedBack) {
      const emailSess = getEmailSession();
      const vip = isVip();
      if (!emailSess && !vip) return false;
      try {
        const r = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "study_sync_get",
            email_token: emailSess ? emailSess.token : "",
            pro_key: vip ? getProKey() : "",
            device_id: getDeviceId(),
          }),
        });
        if (r.status === 401 && emailSess && !vip) {
          clearEmailSession();
          cloudSyncNote = "";
          render();
          return false;
        }
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && d.ok) {
          const hadLocalDecks = state.decks.length > 0;
          if (d.state && Array.isArray(d.state.decks)) {
            state = mergeStudyStatesClient(state, d.state);
            saveStateLocal(state);
            if (!activeDeckId && state.decks.length) activeDeckId = state.decks[0].id;
            syncNativeReminder(false);
          }
          cloudSyncNote = I18N[getLang()].cloudSynced;
          syncOfflineStarterDeckToLang(getLang(), false);
          render();
          maybeAutoTranslateCustomDecks(getLang());
          if (pushMergedBack && hadLocalDecks) {
            scheduleCloudSave(true);
          }
          return true;
        }
      } catch (_) {}
      return false;
    }

    function scheduleCloudSave(immediate) {
      saveStateLocal(state);
      // Silently keep Android daily reminder copy synced with latest streak & due cards
      if (state.reminder && state.reminder.enabled) {
        syncNativeReminder(false);
      }
      const emailSess = getEmailSession();
      const vip = isVip();
      if (!emailSess && !vip) return;
      if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(async () => {
        try {
          const curEmailSess = getEmailSession();
          const curVip = isVip();
          if (!curEmailSess && !curVip) return;
          const r = await fetch(API_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "study_sync_save",
              email_token: curEmailSess ? curEmailSess.token : "",
              pro_key: curVip ? getProKey() : "",
              device_id: getDeviceId(),
              state,
            }),
          });
          if (r.status === 401 && curEmailSess && !curVip) {
            clearEmailSession();
            cloudSyncNote = "";
            render();
            return;
          }
          const d = await r.json().catch(() => ({}));
          if (r.ok && d && d.ok) {
            if (d.state && Array.isArray(d.state.decks)) {
              state = mergeStudyStatesClient(state, d.state);
              saveStateLocal(state);
            }
            cloudSyncNote = I18N[getLang()].cloudSynced;
            const badge = root.querySelector("#sc-cloud-badge");
            if (badge) badge.textContent = cloudSyncNote;
          }
        } catch (_) {}
      }, immediate ? 80 : 900);
    }

    function signOutEmailAccount() {
      const lang = getLang();
      const sess = getEmailSession();
      if (!sess) return;
      const msg = lang === "vi"
        ? `Đăng xuất tài khoản Cloud (${sess.email}) khỏi trình duyệt này?\n\nDữ liệu trên Cloud vẫn được giữ nguyên an toàn. Bấm OK để đăng xuất.`
        : `Sign out of Cloud account (${sess.email}) on this browser?\n\nYour study history stays safely saved in the Cloud.`;
      if (!window.confirm(msg)) return;
      clearEmailSession();
      cloudSyncNote = "";
      notifyToast = lang === "vi"
        ? `Đã đăng xuất ${sess.email}. Bạn có thể đăng nhập lại bất cứ lúc nào để kéo lại bộ thẻ từ Cloud.`
        : `Signed out of ${sess.email}. Sign back in anytime to restore your Cloud decks.`;
      render();
    }

    function openEmailAuthModal() {
      const existing = document.getElementById("wt-email-auth-bd");
      if (existing) existing.remove();

      const lang = getLang();
      const vi = lang === "vi";
      let step = "email"; // "email" | "otp"
      let targetEmail = "";
      let cooldownLeft = 0;
      let cdTimer = null;

      const bd = document.createElement("div");
      bd.id = "wt-email-auth-bd";
      bd.style.cssText = "position:fixed;inset:0;z-index:9985;background:rgba(2,8,18,0.72);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(bd);

      const close = () => {
        if (cdTimer) clearInterval(cdTimer);
        bd.remove();
      };
      bd.addEventListener("click", (e) => { if (e.target === bd) close(); });

      function startCooldown(sec) {
        cooldownLeft = sec;
        if (cdTimer) clearInterval(cdTimer);
        cdTimer = setInterval(() => {
          cooldownLeft = Math.max(0, cooldownLeft - 1);
          const btn = bd.querySelector("#wt-ea-resend");
          if (btn) {
            btn.disabled = cooldownLeft > 0;
            btn.textContent = cooldownLeft > 0
              ? (vi ? `Gửi lại mã (${cooldownLeft}s)` : `Resend code (${cooldownLeft}s)`)
              : (vi ? "Gửi lại mã mới" : "Resend code");
          }
          if (cooldownLeft <= 0) clearInterval(cdTimer);
        }, 1000);
      }

      function renderModal(errMsg, infoMsg, busy) {
        const errHtml = errMsg
          ? `<div style="background:rgba(248,113,113,0.14);border:1px solid rgba(248,113,113,0.45);color:var(--err,#dc2626);border-radius:10px;padding:8px 11px;font-size:12.5px;font-weight:700;margin-bottom:10px;">${esc(errMsg)}</div>`
          : "";
        const infoHtml = infoMsg
          ? `<div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);color:var(--ok,#059669);border-radius:10px;padding:8px 11px;font-size:12.5px;font-weight:700;margin-bottom:10px;">${esc(infoMsg)}</div>`
          : "";

        bd.innerHTML = `
          <div role="dialog" aria-modal="true" style="width:100%;max-width:440px;background:var(--surface, var(--card, #0a1829));color:var(--ink, var(--fg, #eaf4fc));border:1px solid var(--border);border-radius:16px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,0.45);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <h3 style="margin:0;font-size:16px;font-weight:800;">☁️ ${vi ? "Lưu lịch sử học trên Cloud bằng Email" : "Sync Study History to Cloud via Email"}</h3>
              <button type="button" id="wt-ea-close" style="border:0;background:transparent;color:var(--muted);font-size:18px;font-weight:800;cursor:pointer;padding:2px 6px;">✕</button>
            </div>
            <p style="font-size:12.8px;color:var(--muted);line-height:1.5;margin:0 0 12px;">
              ${
                step === "email"
                  ? (vi
                      ? "Miễn phí & không cần mật khẩu. Hệ thống gửi mã xác nhận 6 số về email để lưu toàn bộ lộ trình, thẻ ôn SRS và ghi chú thực chiến của bạn lên Cloud — mở trên máy tính hay điện thoại đều học tiếp ngay."
                      : "Free & passwordless. We email a one-time 6-digit code to sync your study plans, SRS progress, and personal field notes across laptop, tablet & phone.")
                  : (vi
                      ? `Nhập mã 6 số đã gửi tới <b>${esc(targetEmail)}</b> (kiểm tra thêm hộp thư Quảng cáo / Spam nếu chưa thấy sau 15 giây):`
                      : `Enter the 6-digit code sent to <b>${esc(targetEmail)}</b> (check Spam/Promotions if not in Inbox):`)
              }
            </p>
            ${errHtml}${infoHtml}
            ${
              step === "email"
                ? `<form id="wt-ea-form-email" style="display:flex;flex-direction:column;gap:10px;">
                    <input type="email" id="wt-ea-email" required autocomplete="email" placeholder="ten.ban@gmail.com" value="${esc(targetEmail)}"
                      style="width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2, var(--card2, #0f2238));color:var(--ink, var(--fg));font-size:14px;font-family:inherit;" />
                    <button type="submit" class="btn btn-gold" id="wt-ea-send" ${busy ? "disabled" : ""} style="justify-content:center;padding:10px 14px;font-size:13.5px;font-weight:800;">
                      ${busy ? (vi ? "⏳ Đang gửi mã 6 số..." : "⏳ Sending 6-digit code...") : (vi ? "📩 Gửi mã 6 số về Email →" : "📩 Email Me a 6-Digit Code →")}
                    </button>
                  </form>`
                : `<form id="wt-ea-form-otp" style="display:flex;flex-direction:column;gap:10px;">
                    <input type="text" id="wt-ea-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"
                      style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1.5px solid var(--accent, #38bdf8);background:var(--surface-2, var(--card2, #0f2238));color:var(--ink, var(--fg));font-size:22px;font-weight:900;letter-spacing:0.28em;text-align:center;font-family:var(--mono, monospace);" />
                    <button type="submit" class="btn btn-ok" id="wt-ea-verify" ${busy ? "disabled" : ""} style="justify-content:center;padding:10px 14px;font-size:13.5px;font-weight:800;">
                      ${busy ? (vi ? "⏳ Đang xác nhận & đồng bộ..." : "⏳ Verifying & syncing...") : (vi ? "✅ Xác nhận & Đồng bộ Cloud ngay" : "✅ Verify & Sync to Cloud")}
                    </button>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:2px;">
                      <button type="button" class="sc-link-btn" id="wt-ea-back">← ${vi ? "Đổi email khác" : "Change email"}</button>
                      <button type="button" class="sc-link-btn" id="wt-ea-resend" ${cooldownLeft > 0 ? "disabled" : ""}>
                        ${cooldownLeft > 0 ? (vi ? `Gửi lại mã (${cooldownLeft}s)` : `Resend code (${cooldownLeft}s)`) : (vi ? "Gửi lại mã mới" : "Resend code")}
                      </button>
                    </div>
                  </form>`
            }
          </div>
        `;

        bd.querySelector("#wt-ea-close").addEventListener("click", close);

        const formEmail = bd.querySelector("#wt-ea-form-email");
        if (formEmail) {
          const inp = bd.querySelector("#wt-ea-email");
          setTimeout(() => { if (inp) inp.focus(); }, 30);
          formEmail.addEventListener("submit", async (ev) => {
            ev.preventDefault();
            const em = (inp?.value || "").trim().toLowerCase();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) {
              renderModal(vi ? "Vui lòng nhập đúng định dạng email." : "Please enter a valid email address.", "", false);
              return;
            }
            targetEmail = em;
            renderModal("", "", true);
            try {
              const r = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "study_email_request_otp", email: em, lang }),
              });
              const d = await r.json().catch(() => ({}));
              if (r.ok && d && d.ok) {
                step = "otp";
                startCooldown(45);
                renderModal("", vi ? "Đã gửi mã 6 số thành công! Hạn dùng 10 phút." : "6-digit code sent! Valid for 10 minutes.", false);
              } else {
                renderModal(d.error || (vi ? "Không gửi được mã lúc này. Thử lại sau nhé!" : "Could not send code right now."), "", false);
              }
            } catch (_) {
              renderModal(vi ? "Lỗi kết nối mạng tới máy chủ Cloud." : "Network error contacting Cloud server.", "", false);
            }
          });
        }

        const formOtp = bd.querySelector("#wt-ea-form-otp");
        if (formOtp) {
          const otpInp = bd.querySelector("#wt-ea-otp");
          setTimeout(() => { if (otpInp) otpInp.focus(); }, 30);
          bd.querySelector("#wt-ea-back")?.addEventListener("click", () => {
            step = "email";
            renderModal("", "", false);
          });
          bd.querySelector("#wt-ea-resend")?.addEventListener("click", async () => {
            if (cooldownLeft > 0) return;
            renderModal("", "", true);
            try {
              const r = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "study_email_request_otp", email: targetEmail, lang }),
              });
              const d = await r.json().catch(() => ({}));
              if (r.ok && d && d.ok) {
                startCooldown(45);
                renderModal("", vi ? "Đã gửi lại mã 6 số mới!" : "Fresh 6-digit code sent!", false);
              } else {
                renderModal(d.error || (vi ? "Không gửi lại được mã lúc này." : "Could not resend code right now."), "", false);
              }
            } catch (_) {
              renderModal(vi ? "Lỗi kết nối mạng." : "Network error.", "", false);
            }
          });
          formOtp.addEventListener("submit", async (ev) => {
            ev.preventDefault();
            const code = (otpInp?.value || "").replace(/\D/g, "").slice(0, 6);
            if (code.length !== 6) {
              renderModal(vi ? "Vui lòng nhập đủ 6 chữ số." : "Please enter all 6 digits.", "", false);
              return;
            }
            renderModal("", "", true);
            try {
              const r = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "study_email_verify_otp", email: targetEmail, code, lang }),
              });
              const d = await r.json().catch(() => ({}));
              if (r.ok && d && d.ok && d.session_token) {
                saveEmailSession({ email: d.email || targetEmail, token: d.session_token, expiresAt: d.expires_at || 0 });
                close();
                notifyToast = vi
                  ? `✅ Đã kích hoạt tài khoản Cloud (${d.email || targetEmail}) — đang đồng bộ dữ liệu...`
                  : `✅ Cloud account active (${d.email || targetEmail}) — syncing decks...`;
                render();
                await pullCloudSync(true);
                notifyToast = vi
                  ? `✅ Đã đồng bộ Cloud xong cho ${d.email || targetEmail} (${state.decks.length} bộ thẻ)!`
                  : `✅ Cloud sync complete for ${d.email || targetEmail} (${state.decks.length} deck(s))!`;
                render();
              } else {
                renderModal(d.error || (vi ? "Mã xác nhận không đúng hoặc đã hết hạn." : "Invalid or expired code."), "", false);
              }
            } catch (_) {
              renderModal(vi ? "Lỗi kết nối mạng tới máy chủ." : "Network error.", "", false);
            }
          });
        }
      }

      renderModal("", "", false);
    }

    function getActiveDeck() {
      return state.decks.find((d) => d.id === activeDeckId) || state.decks[0] || null;
    }

    function getStudyQueue(deck) {
      if (!deck) return [];
      const now = Date.now();
      const cards = deck.cards || [];
      if (studyFilter === "all") return cards;
      if (studyFilter === "weak") {
        return cards.filter((c) => (Number(c.lapses) || 0) > 0 || (Number(c.ease) || 2.5) < 2.35);
      }
      return cards.filter((c) => !c.dueAt || c.dueAt <= now);
    }

    const OFFLINE_DECK_COPY = {
      vi: {
        frontMod: (t) => `Hãy tự nhớ lại công thức chuẩn & bẫy thiết kế của chuyên đề: ${t}`,
        srcMod: "Sổ tay 12 Chuyên đề WaterTech · Metcalf & Eddy",
        srcQuiz: "Ngân hàng 200 Câu WaterTech (Offline)",
        tiers: ["Cấp 1 · Nền tảng", "Cấp 2 · Bậc 1–2", "Cấp 3 · Bậc 3–4", "Cấp 4 · Thiết kế"],
        title: "⚡ Bộ 60 Thẻ SRS Cốt Lõi: Công Thức & Bẫy Thi 4 Cấp (Offline)",
        topic: "Trọn bộ 12 công thức chuẩn & 48 bẫy thi 4 cấp độ (chạy 100% offline)",
        labFallback: "Mở Lab minh họa",
      },
      en: {
        frontMod: (t) => `Recall the core formula, design range & classic exam trap for: ${t}`,
        srcMod: "WaterTech 12-Module Handbook · Metcalf & Eddy",
        srcQuiz: "WaterTech 200Q Exam Bank (Offline)",
        tiers: ["Tier 1 · Core", "Tier 2 · Grade 1–2", "Tier 3 · Grade 3–4", "Tier 4 · FE/PE Design"],
        title: "⚡ Built-in 60-Card Core Formulas & 4-Tier Exam Traps (Offline)",
        topic: "12 core formulas & 48 4-tier exam traps (100% offline)",
        labFallback: "Interactive Lab",
      },
      es: {
        frontMod: (t) => `Recuerda la fórmula clave, rango de diseño y trampa clásica de: ${t}`,
        srcMod: "Manual WaterTech 12 Módulos · Metcalf & Eddy",
        srcQuiz: "Banco WaterTech 200 Preguntas (Offline)",
        tiers: ["N1 · Base", "N2 · Grado 1–2", "N3 · Grado 3–4", "N4 · Diseño FE/PE"],
        title: "⚡ Mazo SRS de 60 Tarjetas: Fórmulas Clave y Trampas (Offline)",
        topic: "12 fórmulas clave y 48 trampas de examen en 4 niveles (100% offline)",
        labFallback: "Abrir Lab",
      },
      ja: {
        frontMod: (t) => `次の章の重要公式・設計基準・定番の落とし穴を思い出してください：${t}`,
        srcMod: "WaterTech 12章ハンドブック · Metcalf & Eddy",
        srcQuiz: "WaterTech 200問模試バンク（オフライン）",
        tiers: ["L1 · 基礎", "L2 · 1–2級", "L3 · 3–4級", "L4 · FE/PE設計"],
        title: "⚡ 厳選60枚SRSデッキ：必須公式＆4段階模試トラップ（オフライン）",
        topic: "12の必須公式と4段階48問の重要ポイント（完全オフライン）",
        labFallback: "ラボを開く",
      },
      zh: {
        frontMod: (t) => `请回忆本章节的核心公式、设计参数范围与常见避坑要点：${t}`,
        srcMod: "WaterTech 12章手册 · Metcalf & Eddy",
        srcQuiz: "WaterTech 200题4级题库（离线）",
        tiers: ["1级 · 基础", "2级 · 运行1–2", "3级 · 运行3–4", "4级 · 工程设计"],
        title: "⚡ 内置 60 张核心 SRS 闪卡：必背公式与 4 级避坑题（离线）",
        topic: "12 章核心公式与 48 道 4 级高频考题（100% 离线运行）",
        labFallback: "打开仿真",
      },
      ar: {
        frontMod: (t) => `استرجع المعادلة الأساسية ونطاق التصميم والفخ الهندسي الشائع لوحدة: ${t}`,
        srcMod: "دليل WaterTech من 12 وحدة · Metcalf & Eddy",
        srcQuiz: "بنك WaterTech من 200 سؤال (أوفلاين)",
        tiers: ["م1 · الأساسيات", "م2 · درجة 1–2", "م3 · درجة 3–4", "م4 · تصميم FE/PE"],
        title: "⚡ مجموعة 60 بطاقة SRS أساسية: المعادلات وأفخاخ الاختبار (أوفلاين)",
        topic: "12 معادلة أساسية و48 سؤال فخ في 4 مستويات (100% دون إنترنت)",
        labFallback: "فتح المختبر",
      },
    };

    function resolveSpLoc(kind, item, lang) {
      if (!item) return {};
      if (lang === "vi") return item.vi || item.en || {};
      if (lang !== "en") {
        const pack = window.WT_SP_I18N_CACHE && window.WT_SP_I18N_CACHE[lang];
        const tr = pack && pack[kind] && pack[kind][item.id];
        if (tr) return tr;
      }
      return item.en || {};
    }

    function buildOfflineStarterDeck(lang) {
      const code = OFFLINE_DECK_COPY[lang] ? lang : "en";
      const copy = OFFLINE_DECK_COPY[code];
      const sp = window.WT_STUDY_PACK_DATA || {};
      const hand = Array.isArray(sp.handbook) ? sp.handbook : [];
      const quiz = Array.isArray(sp.quiz) ? sp.quiz : [];
      const cards = [];
      // 12 core formula & design-trap concept cards from the 12 handbook modules
      hand.forEach((m, i) => {
        const loc = resolveSpLoc("handbook", m, code);
        const labFile = String(m.lab || "").split("/").pop().split("?")[0];
        cards.push({
          id: `off_m_${m.id || i}`,
          day: (i % 6) + 1,
          type: "concept",
          domain: loc.title ? loc.title.slice(0, 40) : `Module ${i + 1}`,
          front: copy.frontMod(loc.title || ""),
          back: `${loc.ranges || ""}\n\n${loc.trap || ""}`.trim(),
          formula: loc.formula || "",
          source: copy.srcMod,
          lab_file: labFile || "exam_math_intuition_lab.html",
          lab_title: loc.labLabel || copy.labFallback,
          note: "",
          dueAt: 0,
          intervalDays: 0,
          ease: 2.5,
          reps: 0,
          lapses: 0,
        });
      });
      // 48 stratified high-yield MCQ trap/case cards (12 per tier t1..t4: 6 core + 6 Wave-2 new labs/topics)
      ["t1", "t2", "t3", "t4"].forEach((tk, ti) => {
        const allTier = quiz.filter((q) => (q.tier || "t2") === tk);
        const sub = allTier.length > 12 ? allTier.slice(0, 6).concat(allTier.slice(-6)) : allTier.slice(0, 12);
        sub.forEach((q, qi) => {
          const loc = resolveSpLoc("quiz", q, code);
          cards.push({
            id: `off_q_${q.id || (ti * 12 + qi)}`,
            day: ti + 3,
            type: qi % 2 === 0 ? "trap" : "case",
            domain: copy.tiers[ti],
            front: loc.q || "",
            options: Array.isArray(loc.opts) ? loc.opts.slice(0, 4) : [],
            correct_idx: Number(loc.ans) || 0,
            back: loc.exp || "",
            formula: "",
            source: copy.srcQuiz,
            lab_file: "",
            lab_title: "",
            note: "",
            dueAt: 0,
            intervalDays: 0,
            ease: 2.5,
            reps: 0,
            lapses: 0,
          });
        });
      });
      return {
        id: `deck_offline_core_${code}`,
        title: copy.title,
        topic: copy.topic,
        goal: "exam",
        lang: code,
        days: 6,
        mins_per_day: 10,
        modules: [],
        cards,
        masteryBest: 0,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
    }

    async function ensurePackForLang(code) {
      if (!["es", "ja", "zh", "ar"].includes(code)) return true;
      if (window.WT_SP_I18N_CACHE && window.WT_SP_I18N_CACHE[code]) return true;
      try {
        const r = await fetch(`assets/i18n/study_pack_${code}.json?v=5`);
        if (r.ok) {
          const d = await r.json();
          if (d && d.handbook && d.quiz) {
            window.WT_SP_I18N_CACHE = window.WT_SP_I18N_CACHE || {};
            window.WT_SP_I18N_CACHE[code] = d;
            return true;
          }
        }
      } catch (_) {}
      return false;
    }

    function isBuiltInOfflineDeck(d) {
      return Boolean(d && typeof d.id === "string" && /^deck_offline_core(?:_[a-z]{2})?$/.test(d.id));
    }

    function syncOfflineStarterDeckToLang(targetLang, saveIfChanged = true) {
      const code = OFFLINE_DECK_COPY[targetLang] ? targetLang : "en";
      // Wait for extra language pack before localizing es/ja/zh/ar cards so we never overwrite with EN fallback
      if (["es", "ja", "zh", "ar"].includes(code) && !(window.WT_SP_I18N_CACHE && window.WT_SP_I18N_CACHE[code])) {
        ensurePackForLang(code).then((ok) => {
          if (ok && getLang() === code) {
            syncOfflineStarterDeckToLang(code, true);
            render();
          }
        });
      }
      const starterIndices = [];
      state.decks.forEach((d, idx) => {
        if (isBuiltInOfflineDeck(d)) starterIndices.push(idx);
      });
      if (!starterIndices.length) return false;

      // Merge SRS progress from any existing built-in offline starter deck(s) by card.id
      const progressById = new Map();
      let bestScore = 0;
      let wasActive = false;
      starterIndices.forEach((idx) => {
        const d = state.decks[idx];
        if (d.id === activeDeckId) wasActive = true;
        if ((Number(d.masteryBest) || 0) > bestScore) bestScore = Number(d.masteryBest) || 0;
        (d.cards || []).forEach((c) => {
          if (!c || !c.id) return;
          const prev = progressById.get(c.id);
          if (!prev || (Number(c.reps) || 0) > (Number(prev.reps) || 0) || (Number(c.dueAt) || 0) > (Number(prev.dueAt) || 0)) {
            progressById.set(c.id, {
              dueAt: c.dueAt || 0,
              intervalDays: c.intervalDays || 0,
              ease: c.ease || 2.5,
              reps: c.reps || 0,
              lapses: c.lapses || 0,
              note: c.note || "",
            });
          }
        });
      });

      const primary = state.decks[starterIndices[0]];
      const alreadyCurrent =
        starterIndices.length === 1 &&
        primary.id === `deck_offline_core_${code}` &&
        primary.lang === code &&
        (primary.cards || []).length >= 60 &&
        primary.title === OFFLINE_DECK_COPY[code].title &&
        (!["es", "ja", "zh", "ar"].includes(code) || primary.__spPackSynced === code);
      if (alreadyCurrent) return false;

      const fresh = buildOfflineStarterDeck(code);
      fresh.masteryBest = bestScore;
      fresh.createdAt = primary.createdAt || Date.now();
      fresh.cards = fresh.cards.map((c) => {
        const saved = progressById.get(c.id);
        return saved ? Object.assign({}, c, saved) : c;
      });
      if (["es", "ja", "zh", "ar"].includes(code) && window.WT_SP_I18N_CACHE && window.WT_SP_I18N_CACHE[code]) {
        fresh.__spPackSynced = code;
      }

      // Deduplicate multiple language copies of the built-in starter deck into one synced deck
      const nextDecks = [];
      let inserted = false;
      state.decks.forEach((d) => {
        if (isBuiltInOfflineDeck(d)) {
          if (!inserted) {
            nextDecks.push(fresh);
            inserted = true;
          }
        } else {
          nextDecks.push(d);
        }
      });
      state.decks = nextDecks;
      if (wasActive) activeDeckId = fresh.id;
      if (saveIfChanged) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
      }
      return true;
    }

    async function openOfflineStarterDeck() {
      const lang = getLang();
      const code = OFFLINE_DECK_COPY[lang] ? lang : "en";
      await ensurePackForLang(code);
      if (state.decks.some(isBuiltInOfflineDeck)) {
        syncOfflineStarterDeckToLang(code, true);
      } else {
        const fresh = buildOfflineStarterDeck(code);
        if (["es", "ja", "zh", "ar"].includes(code) && window.WT_SP_I18N_CACHE && window.WT_SP_I18N_CACHE[code]) {
          fresh.__spPackSynced = code;
        }
        state.decks.unshift(fresh);
        scheduleCloudSave();
      }
      const target = state.decks.find(isBuiltInOfflineDeck);
      if (target) openDeckForStudy(target.id, "due");
    }

    function openDeckForStudy(deckId, filterMode) {
      activeDeckId = deckId;
      studyFilter = filterMode || "due";
      currentCardIdx = 0;
      cardRevealed = false;
      selectedMcqIdx = -1;
      showList = false;
      showManualForm = false;
      view = "study";
      render();
    }

    function startMasteryQuiz(deck) {
      if (!deck || !deck.cards || !deck.cards.length) return;
      const shuffled = deck.cards.slice().sort(() => Math.random() - 0.5).slice(0, 10);
      quizCards = shuffled;
      quizIdx = 0;
      quizScore = 0;
      quizAnswered = false;
      quizDone = false;
      view = "quiz";
      render();
    }

    async function handleGeneratePlan() {
      const lang = getLang();
      const s = I18N[lang];
      const topic = draftTopic.trim();
      if (!topic || topic.length < 3) {
        statusBanner = { type: "err", text: lang === "vi" ? "Vui lòng nhập chủ đề bạn muốn tự học trước." : "Please enter a study topic first." };
        render();
        return;
      }
      busyMsg = s.genPlanBusy;
      statusBanner = { type: "", text: "" };
      render();

      try {
        const r = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "study_plan",
            topic,
            goal: draftGoal,
            days: draftDays,
            mins_per_day: draftMins,
            lang,
            pro_key: isVip() ? getProKey() : "",
            device_id: getDeviceId(),
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && d.ok && d.plan && Array.isArray(d.plan.modules)) {
          pendingPlan = {
            ...d.plan,
            topic,
            modules: d.plan.modules.map((m) => ({ ...m, skipped: false })),
          };
          view = "review_plan";
        } else if (d && d.guard_blocked) {
          statusBanner = { type: "err", text: d.error || "Off-topic request." };
        } else if (r.status === 429) {
          statusBanner = { type: "err", text: d.error || "Rate limit reached." };
        } else {
          // Graceful offline/pre-deploy fallback
          pendingPlan = buildLocalFallbackPlan(topic, draftGoal, draftDays, draftMins, lang);
          pendingPlan.topic = topic;
          view = "review_plan";
        }
      } catch (_) {
        pendingPlan = buildLocalFallbackPlan(topic, draftGoal, draftDays, draftMins, lang);
        pendingPlan.topic = topic;
        view = "review_plan";
      }

      busyMsg = "";
      render();
    }

    async function handleApprovePlanAndBuildDeck() {
      const lang = getLang();
      const s = I18N[lang];
      if (!pendingPlan) return;
      const activeMods = (pendingPlan.modules || []).filter((m) => !m.skipped);
      if (!activeMods.length) {
        statusBanner = { type: "err", text: lang === "vi" ? "Cần giữ lại ít nhất 1 chặng để tạo bộ Card." : "Keep at least 1 day to build a card deck." };
        render();
        return;
      }

      busyMsg = s.approveBusy;
      statusBanner = { type: "", text: "" };
      render();

      const approvedPlan = { ...pendingPlan, modules: activeMods.map((m, idx) => ({ ...m, day: idx + 1 })) };
      let cards = [];
      try {
        const r = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "study_deck",
            topic: pendingPlan.topic || pendingPlan.title,
            goal: pendingPlan.goal || draftGoal,
            plan: approvedPlan,
            lang,
            pro_key: isVip() ? getProKey() : "",
            device_id: getDeviceId(),
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && d.ok && Array.isArray(d.cards) && d.cards.length) {
          cards = d.cards.map((c) => ({
            ...c,
            note: "",
            dueAt: 0,
            intervalDays: 0,
            ease: 2.5,
            reps: 0,
            lapses: 0,
          }));
        } else if (r.status === 429) {
          busyMsg = "";
          statusBanner = { type: "err", text: d.error || "Rate limit reached." };
          render();
          return;
        } else {
          cards = buildLocalFallbackCards(approvedPlan, lang, 12);
        }
      } catch (_) {
        cards = buildLocalFallbackCards(approvedPlan, lang, 12);
      }

      const newDeck = {
        id: `deck_${Date.now().toString(36)}`,
        title: approvedPlan.title,
        topic: pendingPlan.topic || approvedPlan.title,
        goal: approvedPlan.goal || draftGoal,
        lang,
        days: approvedPlan.modules.length,
        mins_per_day: approvedPlan.mins_per_day || draftMins,
        modules: approvedPlan.modules,
        cards,
        masteryBest: 0,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      state.decks.unshift(newDeck);
      scheduleCloudSave();
      pendingPlan = null;
      busyMsg = "";
      openDeckForStudy(newDeck.id, "due");
    }

    function render() {
      const lang = getLang();
      const s = I18N[lang];
      const ex = getExtraLoc(lang);
      const vip = isVip();
      const dueTotal = countDueCards(state.decks);
      const activeDeck = getActiveDeck();

      const dueBannerHtml =
        dueTotal > 0 && view !== "study" && view !== "quiz"
          ? `<div class="sc-due-banner">
              <span>${esc(s.dueBanner(dueTotal))}</span>
              <button type="button" class="btn btn-gold" id="sc-review-due-now">${esc(s.reviewNowBtn(dueTotal))}</button>
            </div>`
          : "";

      let mainHtml = "";

      if (view === "builder") {
        const presets = PRESETS[lang] || PRESETS.vi;
        mainHtml = `
          <div class="sc-card mod-card">
            <h2 class="mod-title" style="margin-bottom:6px;">${esc(s.builderTitle)}</h2>
            <p style="font-size:13px;color:var(--muted);margin-bottom:10px;">${esc(s.builderSub)}</p>
            <div class="sc-presets">
              ${presets.map((p, i) => `<button type="button" class="sc-preset" data-preset="${i}">${esc(p.label)}</button>`).join("")}
            </div>
            <div class="sc-field">
              <label for="sc-topic-input">${esc(s.topicLabel)}</label>
              <textarea id="sc-topic-input" class="sc-textarea" placeholder="${esc(s.topicPlaceholder)}">${esc(draftTopic)}</textarea>
            </div>
            <div class="sc-form-grid">
              <div class="sc-field">
                <label>${esc(s.goalLabel)}</label>
                <div class="sc-goal-pills">
                  ${Object.keys(s.goals).map((gk) => `<button type="button" class="sc-goal-pill ${draftGoal === gk ? "active" : ""}" data-goal="${gk}">${esc(s.goals[gk])}</button>`).join("")}
                </div>
              </div>
              <div class="sc-field">
                <label for="sc-days-sel">${esc(s.daysLabel)}</label>
                <select id="sc-days-sel" class="sc-select">
                  ${[5, 7, 10, 14].map((n) => `<option value="${n}" ${draftDays === n ? "selected" : ""}>${n} ${s.daysUnit}</option>`).join("")}
                </select>
              </div>
              <div class="sc-field">
                <label for="sc-mins-sel">${esc(s.paceLabel)}</label>
                <select id="sc-mins-sel" class="sc-select">
                  ${[5, 10, 15, 20].map((n) => `<option value="${n}" ${draftMins === n ? "selected" : ""}>${n} ${esc(ex.minDay)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:14px;">
              <button type="button" class="btn btn-gold" id="sc-gen-plan-btn" ${busyMsg ? "disabled" : ""}>${esc(busyMsg || s.genPlanBtn)}</button>
              <button type="button" class="btn btn-ok" id="sc-load-offline-deck">${esc(s.loadOfflineDeckBtn || I18N.en.loadOfflineDeckBtn)}</button>
              ${!vip ? `<span style="font-size:12px;color:var(--muted);">${esc(s.freeCapNote)}</span>` : ""}
            </div>
            ${statusBanner.text ? `<div class="sc-msg ${statusBanner.type}">${esc(statusBanner.text)}</div>` : ""}
          </div>
        `;
      } else if (view === "review_plan" && pendingPlan) {
        mainHtml = `
          <div class="sc-card mod-card">
            <h2 class="mod-title" style="margin-bottom:4px;">${esc(s.planHeader)}</h2>
            <p style="font-size:13px;color:var(--muted);margin-bottom:8px;">${esc(pendingPlan.summary || s.planHint)}</p>
            <div class="sc-plan-list">
              ${(pendingPlan.modules || []).map((m, idx) => `
                <div class="sc-plan-day ${m.skipped ? "skipped" : ""}">
                  <div class="sc-plan-day-head">
                    <span class="sc-day-badge">${esc(ex.dayPrefix(idx + 1))}</span>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      ${hasRelevantLab(m.lab_file, `${m.title} ${m.focus}`) ? `<button type="button" class="sc-lab-pill" data-open-lab="${esc(m.lab_file)}" data-lab-title="${esc(m.lab_title || m.lab_file)}">${esc(s.labTag)} ${esc(m.lab_title || m.lab_file)}</button>` : ""}
                      <button type="button" class="btn" data-toggle-day="${idx}" style="padding:4px 9px;font-size:11.5px;">${esc(m.skipped ? s.keepDay : s.skipDay)}</button>
                    </div>
                  </div>
                  <input type="text" class="sc-input" data-edit-title="${idx}" value="${esc(m.title)}" />
                  <input type="text" class="sc-input" data-edit-focus="${idx}" value="${esc(m.focus)}" style="font-size:12.5px;color:var(--muted);" />
                </div>
              `).join("")}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-gold" id="sc-approve-plan-btn" ${busyMsg ? "disabled" : ""}>${esc(busyMsg || s.approvePlanBtn)}</button>
              <button type="button" class="btn" id="sc-add-day-btn">${esc(s.addDayBtn)}</button>
              <button type="button" class="btn" id="sc-back-builder-btn">${esc(s.backEditBtn)}</button>
            </div>
            ${statusBanner.text ? `<div class="sc-msg ${statusBanner.type}">${esc(statusBanner.text)}</div>` : ""}
          </div>
        `;
      } else if (view === "decks") {
        if (!state.decks.length) {
          mainHtml = `
            <div class="sc-card mod-card" style="text-align:center;padding:28px;">
              <p style="color:var(--muted);margin-bottom:12px;">${esc(s.emptyDecks)}</p>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-ok" id="sc-load-offline-deck">${esc(s.loadOfflineDeckBtn || I18N.en.loadOfflineDeckBtn)}</button>
                <button type="button" class="btn btn-gold" id="sc-goto-builder">${esc(s.newPlanTab)}</button>
              </div>
            </div>
          `;
        } else {
          const now = Date.now();
          mainHtml = `
            <div class="sc-deck-grid">
              ${state.decks.map((d) => {
                const total = (d.cards || []).length;
                const due = (d.cards || []).filter((c) => !c.dueAt || c.dueAt <= now).length;
                const mastered = (d.cards || []).filter((c) => (Number(c.reps) || 0) >= 2).length;
                const pct = total ? Math.round((mastered / total) * 100) : 0;
                const dispTitle = getDeckDisplayTitle(d, lang);
                const needsTr = deckNeedsTranslation(d, lang);
                const isTrNow = translatingDeckIds.has(`${d.id}:${lang}`);
                const natLang = getDeckNativeLang(d);
                return `
                  <div class="sc-deck-item mod-card ${d.id === activeDeckId ? "active" : ""}" data-open-deck="${esc(d.id)}">
                    <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
                      <h3 class="mod-title" style="font-size:14.5px;margin:0;">${esc(dispTitle)}</h3>
                      ${due > 0 ? `<span class="sc-day-badge" style="background:rgba(245,158,11,0.16);color:var(--gold);border-color:rgba(245,158,11,0.45);">${due} ${s.cardsUnit}</span>` : `<span class="sc-lab-pill">✓ OK</span>`}
                    </div>
                    <div style="font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <span>${total} ${s.cardsUnit} · ${d.days || 7} ${s.daysUnit} · ${d.masteryBest ? esc(s.bestScore(d.masteryBest)) : `${pct}% SRS`}</span>
                      ${isTrNow ? `<span class="sc-day-badge" style="font-size:10.5px;padding:1px 7px;">${esc(ex.translating)}</span>` : (needsTr ? `<span class="sc-day-badge" style="font-size:10.5px;padding:1px 7px;opacity:.85;">${esc(ex.savedLangTag(natLang))}</span>` : "")}
                    </div>
                    <div class="sc-prog-bar"><div class="sc-prog-fill" style="width:${Math.max(6, pct)}%;"></div></div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                      <button type="button" class="btn btn-gold" data-study-deck="${esc(d.id)}" style="flex:1;justify-content:center;padding:6px 10px;font-size:12px;">${due > 0 ? esc(s.reviewNowBtn(due)) : esc(s.reviewAllBtn)}</button>
                      <button type="button" class="btn" data-quiz-deck="${esc(d.id)}" style="padding:6px 10px;font-size:12px;">${esc(ex.quizShort)}</button>
                      ${needsTr && !isTrNow ? `<button type="button" class="btn" data-translate-deck="${esc(d.id)}" style="padding:6px 10px;font-size:11.5px;width:100%;justify-content:center;">${esc(ex.translateBtn)}</button>` : ""}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        }
      } else if (view === "study" && activeDeck) {
        const now = Date.now();
        const dueCount = (activeDeck.cards || []).filter((c) => !c.dueAt || c.dueAt <= now).length;
        const weakCount = (activeDeck.cards || []).filter((c) => (Number(c.lapses) || 0) > 0 || (Number(c.ease) || 2.5) < 2.35).length;
        const queue = getStudyQueue(activeDeck);
        if (currentCardIdx >= queue.length) currentCardIdx = 0;
        const rawCard = queue[currentCardIdx] || null;
        const card = rawCard ? getCardLocalized(activeDeck, rawCard, lang) : null;

        const manualBox = showManualForm
          ? `<div class="sc-card" style="border-color:var(--accent);">
              <h3 style="margin:0 0 10px;font-size:14.5px;color:var(--fg);">${esc(s.manualTitle)}</h3>
              <div class="sc-field" style="margin-bottom:8px;">
                <label>${esc(s.manualFront)}</label>
                <textarea id="sc-man-front" class="sc-textarea"></textarea>
              </div>
              <div class="sc-field" style="margin-bottom:8px;">
                <label>${esc(s.manualBack)}</label>
                <textarea id="sc-man-back" class="sc-textarea"></textarea>
              </div>
              <div class="sc-field" style="margin-bottom:10px;">
                <label>${esc(s.manualFormula)}</label>
                <input id="sc-man-formula" type="text" class="sc-input" />
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold" id="sc-man-save">${esc(s.manualSave)}</button>
                <button type="button" class="btn" id="sc-man-cancel">${esc(s.manualCancel)}</button>
              </div>
            </div>`
          : "";

        let playerHtml = "";
        if (showList) {
          playerHtml = `
            <div class="sc-card">
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${(activeDeck.cards || []).map((rawC, idx) => {
                  const c = getCardLocalized(activeDeck, rawC, lang);
                  return `
                  <div class="sc-plan-day" style="cursor:pointer;" data-jump-card="${idx}">
                    <div class="sc-plan-day-head">
                      <span class="sc-fc-type ${c.type}">${esc(s.typeLabels[c.type] || s.typeLabels.concept)}</span>
                      <span style="font-size:11.5px;color:var(--muted);">${esc(ex.dayPrefix(c.day || 1))} · ${esc(ex.repsLbl(c.reps || 0))}</span>
                    </div>
                    <div style="font-size:13.5px;font-weight:700;color:var(--fg);">${esc(c.front)}</div>
                    ${c.note ? `<div style="font-size:12px;color:var(--gold);">✏️ ${esc(c.note)}</div>` : ""}
                  </div>
                `;
                }).join("")}
              </div>
            </div>
          `;
        } else if (!card) {
          playerHtml = `
            <div class="sc-card" style="text-align:center;padding:28px;">
              <h3 style="margin:0 0 8px;color:var(--ok);">${esc(s.allDoneTitle)}</h3>
              <p style="font-size:13.5px;color:var(--muted);max-width:560px;margin:0 auto 14px;">${esc(s.allDoneSub)}</p>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold" id="sc-start-quiz-btn">${esc(s.masteryQuizBtn)}</button>
                <button type="button" class="btn" id="sc-switch-all-btn">${esc(s.reviewAllBtn)}</button>
              </div>
            </div>
          `;
        } else {
          const isMcq = card.type !== "concept" && Array.isArray(card.options) && card.options.length >= 2;
          const nextGoodDays = computeNextGoodDays(card);
          playerHtml = `
            <div class="sc-flashcard">
              <div class="sc-fc-meta">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <span class="sc-fc-type ${card.type}">${esc(s.typeLabels[card.type] || s.typeLabels.concept)}</span>
                  <span class="sc-day-badge">${({ vi: `Chặng ${card.day || 1}`, es: `Día ${card.day || 1}`, ja: `第${card.day || 1}日`, zh: `第${card.day || 1}天`, ar: `اليوم ${card.day || 1}` }[lang] || `Day ${card.day || 1}`)}</span>
                  ${card.domain ? `<span style="font-size:11.5px;color:var(--muted);font-weight:600;">${esc(card.domain)}</span>` : ""}
                </div>
                <span style="font-size:12px;font-weight:700;color:var(--muted);">${currentCardIdx + 1} / ${queue.length}</span>
              </div>
              <div class="sc-fc-front">${esc(card.front)}</div>
              ${
                isMcq
                  ? `<div class="sc-mcq-list">
                      ${card.options.map((opt, oi) => {
                        let cls = "sc-mcq-opt";
                        if (cardRevealed) {
                          if (oi === card.correct_idx) cls += " correct";
                          else if (oi === selectedMcqIdx) cls += " wrong";
                        }
                        return `<button type="button" class="${cls}" data-mcq-opt="${oi}" ${cardRevealed ? "disabled" : ""}>${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                      }).join("")}
                    </div>`
                  : (!cardRevealed ? `<button type="button" class="btn btn-gold" id="sc-reveal-btn" style="align-self:flex-start;">${esc(s.revealBtn)}</button>` : "")
              }
              ${
                cardRevealed
                  ? `<div class="sc-fc-back">
                      ${
                        isMcq && selectedMcqIdx !== -1
                          ? `<div class="sc-msg ${selectedMcqIdx === card.correct_idx ? "ok" : "err"}" style="margin-top:0;">${esc(selectedMcqIdx === card.correct_idx ? s.correctMsg : s.wrongMsg)}</div>`
                          : ""
                      }
                      <div class="sc-fc-ans">${esc(card.back)}</div>
                      ${card.formula ? `<div class="sc-fc-formula">${esc(s.formulaLbl)}: ${esc(card.formula)}</div>` : ""}
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:11.5px;color:var(--muted);">📚 ${esc(s.sourceLbl)} ${esc(cleanSourceText(card.source, lang))}</span>
                        ${hasRelevantLab(card.lab_file, `${card.front} ${card.back} ${card.domain || ""}`) ? `<button type="button" class="sc-lab-pill" data-open-lab="${esc(card.lab_file)}" data-lab-title="${esc(card.lab_title || card.lab_file)}">${esc(s.openLab)} (${esc(card.lab_title || card.lab_file)})</button>` : ""}
                      </div>
                      <div class="sc-note-box">
                        <label style="font-size:11.5px;font-weight:700;color:var(--muted);">${esc(s.noteLbl)}</label>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                          <input type="text" id="sc-note-inp" class="sc-input" style="flex:1;min-width:180px;padding:7px 10px;font-size:12.5px;" value="${esc(card.note || "")}" placeholder="${esc(s.notePlaceholder)}" />
                          <button type="button" class="btn" id="sc-note-save" style="padding:6px 11px;font-size:12px;">${esc(s.saveNoteBtn)}</button>
                        </div>
                      </div>
                      <div style="font-size:12px;font-weight:700;color:var(--muted);">${esc(s.ratePrompt)}</div>
                      <div class="sc-rate-row">
                        <button type="button" class="sc-rate-btn again" data-rate="again">${esc(s.rateAgain)}</button>
                        <button type="button" class="sc-rate-btn hard" data-rate="hard">${esc(s.rateHard)}</button>
                        <button type="button" class="sc-rate-btn good" data-rate="good">${esc(s.rateGood(nextGoodDays))}</button>
                      </div>
                    </div>`
                  : ""
              }
            </div>
          `;
        }

        const activeNeedsTr = deckNeedsTranslation(activeDeck, lang);
        const activeTrNow = translatingDeckIds.has(`${activeDeck.id}:${lang}`);
        mainHtml = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <h2 class="mod-title" style="margin:0;font-size:1.05rem;">${esc(getDeckDisplayTitle(activeDeck, lang))}</h2>
              <span style="font-size:12px;color:var(--muted);">${activeDeck.masteryBest ? esc(s.bestScore(activeDeck.masteryBest)) : `${activeDeck.cards.length} ${s.cardsUnit}`}${activeTrNow ? ` · ${esc(ex.translating)}` : ""}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${activeNeedsTr && !activeTrNow ? `<button type="button" class="btn" data-translate-deck="${esc(activeDeck.id)}" style="padding:6px 10px;font-size:12px;">${esc(ex.translateBtn)}</button>` : ""}
              <button type="button" class="sc-subbtn ${studyFilter === "due" && !showList ? "active" : ""}" id="sc-filt-due">${esc(s.filterDue(dueCount))}</button>
              ${weakCount > 0 ? `<button type="button" class="sc-subbtn ${studyFilter === "weak" && !showList ? "active" : ""}" id="sc-filt-weak" style="color:var(--err);">${esc((s.filterWeak || I18N.en.filterWeak)(weakCount))}</button>` : ""}
              <button type="button" class="sc-subbtn ${studyFilter === "all" && !showList ? "active" : ""}" id="sc-filt-all">${esc(s.filterAll(activeDeck.cards.length))}</button>
              <button type="button" class="btn" id="sc-toggle-list" style="padding:6px 10px;font-size:12px;">${esc(s.listToggleBtn)}</button>
              <button type="button" class="btn" id="sc-open-manual" style="padding:6px 10px;font-size:12px;">${esc(s.addCardBtn)}</button>
              <button type="button" class="btn btn-gold" id="sc-run-quiz" style="padding:6px 10px;font-size:12px;">${esc(s.masteryQuizBtn)}</button>
              <button type="button" class="btn" id="sc-del-deck" style="padding:6px 10px;font-size:12px;color:var(--err);">${esc(s.deleteDeckBtn)}</button>
            </div>
          </div>
          ${manualBox}
          ${playerHtml}
        `;
      } else if (view === "quiz" && activeDeck) {
        if (quizDone) {
          const pct = quizCards.length ? Math.round((quizScore / quizCards.length) * 100) : 0;
          mainHtml = `
            <div class="sc-card" style="text-align:center;padding:24px;">
              <h2 style="margin:0 0 8px;color:${pct >= 80 ? "var(--ok)" : "var(--gold)"};">${esc(pct >= 80 ? s.quizPass(pct) : s.quizRetry(pct))}</h2>
              <p style="color:var(--muted);font-size:13.5px;margin-bottom:14px;">${quizScore} / ${quizCards.length}</p>
              <button type="button" class="btn btn-gold" id="sc-quiz-back">${esc(s.quizBack)}</button>
            </div>
          `;
        } else {
          const qc = getCardLocalized(activeDeck, quizCards[quizIdx], lang);
          const isMcq = qc && qc.type !== "concept" && Array.isArray(qc.options) && qc.options.length >= 2;
          mainHtml = `
            <div class="sc-flashcard">
              <div class="sc-fc-meta">
                <span class="sc-fc-type">${esc(s.quizTitle)}</span>
                <span style="font-size:12.5px;font-weight:800;color:var(--accent);">${quizIdx + 1} / ${quizCards.length} · ${quizScore} ✓</span>
              </div>
              <div class="sc-fc-front">${esc(qc.front)}</div>
              ${
                isMcq
                  ? `<div class="sc-mcq-list">
                      ${qc.options.map((opt, oi) => {
                        let cls = "sc-mcq-opt";
                        if (quizAnswered) {
                          if (oi === qc.correct_idx) cls += " correct";
                          else if (oi === selectedMcqIdx) cls += " wrong";
                        }
                        return `<button type="button" class="${cls}" data-q-opt="${oi}" ${quizAnswered ? "disabled" : ""}>${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                      }).join("")}
                    </div>`
                  : (!quizAnswered ? `<button type="button" class="btn btn-gold" id="sc-q-reveal" style="align-self:flex-start;">${esc(s.revealBtn)}</button>` : "")
              }
              ${
                quizAnswered
                  ? `<div class="sc-fc-back">
                      <div class="sc-fc-ans">${esc(qc.back)}</div>
                      ${qc.formula ? `<div class="sc-fc-formula">${esc(qc.formula)}</div>` : ""}
                      ${
                        !isMcq
                          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                              <button type="button" class="btn btn-ok" id="sc-q-self-ok">${esc(s.quizSelfOk)}</button>
                              <button type="button" class="btn" id="sc-q-self-no" style="color:var(--err);">${esc(s.quizSelfNo)}</button>
                            </div>`
                          : `<button type="button" class="btn btn-gold" id="sc-q-next" style="align-self:flex-start;">${({ vi: "Câu tiếp theo →", es: "Siguiente →", ja: "次へ →", zh: "下一题 →", ar: "التالي →" }[lang] || "Next →")}</button>`
                      }
                    </div>`
                  : ""
              }
            </div>
          `;
        }
      }

      const emailSess = getEmailSession();
      const cloudValText = emailSess
        ? (cloudSyncNote || s.cloudSynced)
        : (vip ? (cloudSyncNote || s.cloudReady) : s.cloudFree);
      const cloudSubHtml = emailSess
        ? `<span class="sc-cloud-email">${esc(emailSess.email)}</span>
           <div class="sc-cloud-actions">
             <button type="button" class="sc-link-btn" id="sc-email-signout-btn">${esc(s.cloudSignOut)}</button>
           </div>`
        : vip
          ? `<div class="sc-cloud-actions">
               <span>VIP Cloud</span>
               <button type="button" class="sc-link-btn" id="sc-email-login-btn">${esc(s.cloudLinkEmail)}</button>
             </div>`
          : `<div class="sc-cloud-actions">
               <button type="button" class="sc-link-btn" id="sc-email-login-btn">${esc(s.cloudEmailBtn)}</button>
             </div>`;
      const localWarnHtml = !emailSess && !vip
        ? `<div class="sc-local-warn" id="sc-local-warn">
            <span class="sc-local-warn-text">⚠️ ${esc(s.localWarnText)}</span>
            <button type="button" class="btn btn-gold" id="sc-local-warn-btn" style="padding:7px 12px;font-size:12.5px;font-weight:800;">${esc(s.cloudEmailBtn)}</button>
          </div>`
        : "";

      root.innerHTML = `
        <div class="sc-shell">
          <div class="sc-topbar">
            <div class="sc-stat">
              <span class="sc-stat-val gold">🔥 ${state.streak.count || 0} ${s.daysUnit}</span>
              <span class="sc-stat-lbl">${esc(s.streakLbl)}</span>
            </div>
            <div class="sc-stat">
              <span class="sc-stat-val ${dueTotal === 0 ? "ok" : ""}">📬 ${dueTotal} ${s.cardsUnit}</span>
              <span class="sc-stat-lbl">${esc(s.dueLbl)}</span>
            </div>
            <div class="sc-stat">
              <span class="sc-stat-val">📚 ${state.decks.length}</span>
              <span class="sc-stat-lbl">${esc(s.decksLbl)}</span>
            </div>
            <div class="sc-stat">
              <span class="sc-stat-val ${emailSess || vip ? "ok" : ""}" id="sc-cloud-badge" style="font-size:13px;line-height:1.45;">${esc(cloudValText)}</span>
              <span class="sc-stat-lbl">${cloudSubHtml}</span>
            </div>
          </div>

          <div class="sc-remind-row">
            <span>🔔 <b>${esc(s.remindLbl)}:</b></span>
            <div class="sc-remind-controls">
              <select id="sc-remind-time" class="sc-time-inp" aria-label="${esc(s.remindLbl)}">
                ${buildReminderTimeOptions(state.reminder.time || "20:30")}
              </select>
              ${
                getNativeNotify()
                  ? `<button type="button" class="btn ${state.reminder.enabled ? "btn-ok" : "btn-gold"}" id="sc-native-toggle" style="padding:5px 11px;font-size:12px;">${
                      state.reminder.enabled
                        ? ({
                            vi: `✅ Đang nhắc ${esc(state.reminder.time || "20:30")} (Tắt)`,
                            es: `✅ Activo ${esc(state.reminder.time || "20:30")} (Apagar)`,
                            ja: `✅ 毎日 ${esc(state.reminder.time || "20:30")} 通知中 (オフ)`,
                            zh: `✅ 每日 ${esc(state.reminder.time || "20:30")} 提醒中 (关)`,
                            ar: `✅ مفعّل عند ${esc(state.reminder.time || "20:30")} (إيقاف)`
                          }[lang] || `✅ On at ${esc(state.reminder.time || "20:30")} (Off)`)
                        : ({
                            vi: "🔔 Bật nhắc trên máy",
                            es: "🔔 Activar Recordatorio",
                            ja: "🔔 アプリ通知をオン",
                            zh: "🔔 开启本机提醒",
                            ar: "🔔 تفعيل تذكير التطبيق"
                          }[lang] || "🔔 Enable App Reminder")
                    }</button>
                    <button type="button" class="btn" id="sc-native-test" style="padding:5px 10px;font-size:12px;">${({
                      vi: "⚡ Thử thông báo",
                      es: "⚡ Probar Alerta",
                      ja: "⚡ テスト通知",
                      zh: "⚡ 测试提醒",
                      ar: "⚡ اختبار التنبيه"
                    }[lang] || "⚡ Test Alert")}</button>`
                  : `<button type="button" class="btn" id="sc-ics-btn" style="padding:5px 10px;font-size:12px;">${esc(s.icsBtn)}</button>`
              }
            </div>
            ${notifyToast ? `<div class="sc-ics-toast" style="flex:1 1 100%;color:var(--ok);font-weight:700;font-size:12px;">${esc(notifyToast)}</div>` : ""}
          </div>

          ${localWarnHtml}
          ${dueBannerHtml}

          <div class="sc-subnav">
            <button type="button" class="sc-subbtn ${view === "builder" || view === "review_plan" ? "active" : ""}" id="sc-nav-builder">${esc(s.newPlanTab)}</button>
            <button type="button" class="sc-subbtn ${view === "decks" || view === "study" || view === "quiz" ? "active" : ""}" id="sc-nav-decks">${esc(s.myDecksTab(state.decks.length))}</button>
          </div>

          ${mainHtml}
        </div>
      `;

      bindEvents();
    }

    function bindEvents() {
      const lang = getLang();
      const s = I18N[lang];
      const activeDeck = getActiveDeck();

      root.querySelectorAll("[data-open-lab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          openInPlaceLab(btn.dataset.openLab || "", btn.dataset.labTitle || "");
        });
      });

      const vipLink = root.querySelector("#sc-vip-link");
      if (vipLink) vipLink.addEventListener("click", (e) => { e.preventDefault(); openVip("vip"); });
      const emailLoginBtn = root.querySelector("#sc-email-login-btn");
      if (emailLoginBtn) emailLoginBtn.addEventListener("click", openEmailAuthModal);
      const localWarnBtn = root.querySelector("#sc-local-warn-btn");
      if (localWarnBtn) localWarnBtn.addEventListener("click", openEmailAuthModal);
      const emailSignoutBtn = root.querySelector("#sc-email-signout-btn");
      if (emailSignoutBtn) emailSignoutBtn.addEventListener("click", signOutEmailAccount);

      const remTime = root.querySelector("#sc-remind-time");
      if (remTime) {
        remTime.addEventListener("change", () => {
          const val = remTime.value || "20:30";
          const hadEnabled = Boolean(state.reminder && state.reminder.enabled);
          state.reminder = { time: val, enabled: getNativeNotify() ? true : hadEnabled };
          if (getNativeNotify()) {
            const res = syncNativeReminder(true);
            notifyToast = res && res.ok
              ? (lang === "vi" ? `✅ Đã hẹn nhắc tự học lúc ${val} mỗi ngày (chạy offline 100%).` : `✅ Daily offline reminder scheduled for ${val}.`)
              : "";
          }
          scheduleCloudSave();
          render();
        });
      }

      const nativeToggle = root.querySelector("#sc-native-toggle");
      if (nativeToggle) {
        nativeToggle.addEventListener("click", () => {
          const nextOn = !(state.reminder && state.reminder.enabled);
          const curTime = (root.querySelector("#sc-remind-time")?.value || state.reminder?.time || "20:30");
          state.reminder = { time: curTime, enabled: nextOn };
          const res = syncNativeReminder(true);
          if (nextOn) {
            notifyToast = res && res.permissionGranted === false
              ? (lang === "vi" ? `🔔 Hãy bấm "Cho phép thông báo" trên máy để nhận nhắc học lúc ${curTime} hàng ngày!` : `🔔 Allow notifications when prompted to receive daily ${curTime} alerts!`)
              : (lang === "vi" ? `✅ Đã bật nhắc tự học mỗi ngày lúc ${curTime} (hoạt động cả khi offline & khởi động lại máy).` : `✅ Daily offline reminder enabled for ${curTime}.`);
          } else {
            notifyToast = lang === "vi" ? "🔕 Đã tắt thông báo nhắc học hàng ngày." : "🔕 Daily study reminders paused.";
          }
          scheduleCloudSave();
          render();
        });
      }

      const nativeTest = root.querySelector("#sc-native-test");
      if (nativeTest) {
        nativeTest.addEventListener("click", () => {
          const nn = getNativeNotify();
          if (!nn || typeof nn.sendTest !== "function") return;
          const copy = buildReminderCopy(state, lang);
          try {
            const res = JSON.parse(nn.sendTest(copy.title, copy.body) || "{}");
            notifyToast = res.pendingPermission
              ? (lang === "vi" ? "🔔 Hãy bấm 'Cho phép' thông báo — thông báo thử sẽ hiện ngay!" : "🔔 Tap 'Allow' on the prompt — test alert will fire immediately!")
              : (lang === "vi" ? "✅ Đã gửi thông báo thử! Kéo thanh trạng thái Android xuống và bấm thử vào thông báo." : "✅ Test notification sent! Pull down the notification shade to tap it.");
          } catch (_) {}
          render();
        });
      }

      const icsBtn = root.querySelector("#sc-ics-btn");
      if (icsBtn) {
        icsBtn.addEventListener("click", () => {
          downloadIcsReminder(state.reminder.time || "20:30", activeDeck ? activeDeck.topic : "", lang);
          notifyToast = s.icsDownloaded;
          render();
        });
      }

      const revDueBtn = root.querySelector("#sc-review-due-now");
      if (revDueBtn) {
        revDueBtn.addEventListener("click", () => {
          const now = Date.now();
          const deckWithDue = state.decks.find((d) => (d.cards || []).some((c) => !c.dueAt || c.dueAt <= now)) || state.decks[0];
          if (deckWithDue) openDeckForStudy(deckWithDue.id, "due");
        });
      }

      const navBuilder = root.querySelector("#sc-nav-builder");
      if (navBuilder) navBuilder.addEventListener("click", () => { view = pendingPlan ? "review_plan" : "builder"; statusBanner = { type: "", text: "" }; render(); });
      const navDecks = root.querySelector("#sc-nav-decks");
      if (navDecks) navDecks.addEventListener("click", () => { view = "decks"; statusBanner = { type: "", text: "" }; render(); });
      const gotoBuilder = root.querySelector("#sc-goto-builder");
      if (gotoBuilder) gotoBuilder.addEventListener("click", () => { view = "builder"; render(); });

      // Builder events
      const topicEl = root.querySelector("#sc-topic-input");
      if (topicEl) topicEl.addEventListener("input", () => { draftTopic = topicEl.value; });
      root.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = (PRESETS[lang] || PRESETS.vi)[Number(btn.dataset.preset)];
          if (!p) return;
          draftTopic = p.topic;
          draftGoal = p.goal;
          draftDays = p.days;
          render();
        });
      });
      root.querySelectorAll("[data-goal]").forEach((btn) => {
        btn.addEventListener("click", () => { draftGoal = btn.dataset.goal; render(); });
      });
      const daysSel = root.querySelector("#sc-days-sel");
      if (daysSel) daysSel.addEventListener("change", () => { draftDays = Number(daysSel.value) || 7; });
      const minsSel = root.querySelector("#sc-mins-sel");
      if (minsSel) minsSel.addEventListener("change", () => { draftMins = Number(minsSel.value) || 10; });
      const genBtn = root.querySelector("#sc-gen-plan-btn");
      if (genBtn) genBtn.addEventListener("click", handleGeneratePlan);
      const offDeckBtn = root.querySelector("#sc-load-offline-deck");
      if (offDeckBtn) offDeckBtn.addEventListener("click", openOfflineStarterDeck);
      const filtWeak = root.querySelector("#sc-filt-weak");
      if (filtWeak) filtWeak.addEventListener("click", () => { studyFilter = "weak"; showList = false; currentCardIdx = 0; cardRevealed = false; selectedMcqIdx = -1; render(); });

      // Review plan events
      root.querySelectorAll("[data-toggle-day]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.toggleDay);
          if (pendingPlan && pendingPlan.modules[idx]) {
            pendingPlan.modules[idx].skipped = !pendingPlan.modules[idx].skipped;
            render();
          }
        });
      });
      root.querySelectorAll("[data-edit-title]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const idx = Number(inp.dataset.editTitle);
          if (pendingPlan && pendingPlan.modules[idx]) pendingPlan.modules[idx].title = inp.value;
        });
      });
      root.querySelectorAll("[data-edit-focus]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const idx = Number(inp.dataset.editFocus);
          if (pendingPlan && pendingPlan.modules[idx]) pendingPlan.modules[idx].focus = inp.value;
        });
      });
      const addDayBtn = root.querySelector("#sc-add-day-btn");
      if (addDayBtn) {
        addDayBtn.addEventListener("click", () => {
          if (!pendingPlan) return;
          pendingPlan.modules.push({
            day: pendingPlan.modules.length + 1,
            title: lang === "vi" ? "Chặng bổ sung theo nhu cầu thực tế" : "Custom Extra Focus Day",
            focus: lang === "vi" ? "Tập trung giải quyết điểm yếu hoặc câu hỏi công trình của riêng bạn." : "Target your specific plant or exam weak spot.",
            target_cards: 2,
            lab_file: "custom_process_builder.html",
            lab_title: lang === "vi" ? "Bộ dựng sơ đồ & 3D Studio" : "Process Builder & 3D Studio",
            skipped: false,
          });
          render();
        });
      }
      const approveBtn = root.querySelector("#sc-approve-plan-btn");
      if (approveBtn) approveBtn.addEventListener("click", handleApprovePlanAndBuildDeck);
      const backEdit = root.querySelector("#sc-back-builder-btn");
      if (backEdit) backEdit.addEventListener("click", () => { view = "builder"; render(); });

      // Decks list events
      root.querySelectorAll("[data-study-deck]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const did = btn.dataset.studyDeck;
          const dk = state.decks.find((x) => x.id === did);
          const now = Date.now();
          const hasDue = dk && (dk.cards || []).some((c) => !c.dueAt || c.dueAt <= now);
          openDeckForStudy(did, hasDue ? "due" : "all");
        });
      });
      root.querySelectorAll("[data-quiz-deck]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const dk = state.decks.find((x) => x.id === btn.dataset.quizDeck);
          if (dk) { activeDeckId = dk.id; startMasteryQuiz(dk); }
        });
      });
      root.querySelectorAll("[data-translate-deck]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const dk = state.decks.find((x) => x.id === btn.dataset.translateDeck);
          if (dk) translateCustomDeckToLang(dk, lang, false);
        });
      });
      root.querySelectorAll("[data-open-deck]").forEach((el) => {
        el.addEventListener("click", () => {
          const did = el.dataset.openDeck;
          const dk = state.decks.find((x) => x.id === did);
          const now = Date.now();
          const hasDue = dk && (dk.cards || []).some((c) => !c.dueAt || c.dueAt <= now);
          openDeckForStudy(did, hasDue ? "due" : "all");
        });
      });

      // Study player events
      const filtDue = root.querySelector("#sc-filt-due");
      if (filtDue) filtDue.addEventListener("click", () => { studyFilter = "due"; showList = false; currentCardIdx = 0; cardRevealed = false; selectedMcqIdx = -1; render(); });
      const filtAll = root.querySelector("#sc-filt-all");
      if (filtAll) filtAll.addEventListener("click", () => { studyFilter = "all"; showList = false; currentCardIdx = 0; cardRevealed = false; selectedMcqIdx = -1; render(); });
      const swAll = root.querySelector("#sc-switch-all-btn");
      if (swAll) swAll.addEventListener("click", () => { studyFilter = "all"; currentCardIdx = 0; cardRevealed = false; selectedMcqIdx = -1; render(); });
      const togList = root.querySelector("#sc-toggle-list");
      if (togList) togList.addEventListener("click", () => { showList = !showList; render(); });
      const openMan = root.querySelector("#sc-open-manual");
      if (openMan) openMan.addEventListener("click", () => { showManualForm = !showManualForm; render(); });
      const manCancel = root.querySelector("#sc-man-cancel");
      if (manCancel) manCancel.addEventListener("click", () => { showManualForm = false; render(); });
      const manSave = root.querySelector("#sc-man-save");
      if (manSave && activeDeck) {
        manSave.addEventListener("click", () => {
          const fr = (root.querySelector("#sc-man-front")?.value || "").trim();
          const bk = (root.querySelector("#sc-man-back")?.value || "").trim();
          const fm = (root.querySelector("#sc-man-formula")?.value || "").trim();
          if (!fr || !bk) return;
          activeDeck.cards.unshift({
            id: `man_${Date.now().toString(36)}`,
            day: 1,
            type: "concept",
            domain: lang === "vi" ? "Thẻ tự tạo" : "Custom Card",
            front: fr.slice(0, 320),
            back: bk.slice(0, 520),
            formula: fm.slice(0, 160),
            source: lang === "vi" ? "Kinh nghiệm cá nhân" : "Personal Field Note",
            lab_file: "",
            lab_title: "",
            note: "",
            dueAt: 0,
            intervalDays: 0,
            ease: 2.5,
            reps: 0,
            lapses: 0,
          });
          activeDeck.updatedAt = Date.now();
          showManualForm = false;
          currentCardIdx = 0;
          cardRevealed = false;
          scheduleCloudSave();
          render();
        });
      }
      const runQuiz = root.querySelector("#sc-run-quiz") || root.querySelector("#sc-start-quiz-btn");
      if (runQuiz && activeDeck) runQuiz.addEventListener("click", () => startMasteryQuiz(activeDeck));
      const delDeck = root.querySelector("#sc-del-deck");
      if (delDeck && activeDeck) {
        delDeck.addEventListener("click", () => {
          if (!window.confirm(s.confirmDelDeck)) return;
          state.deletedDeckIds = state.deletedDeckIds || {};
          state.deletedDeckIds[activeDeck.id] = Date.now();
          state.decks = state.decks.filter((x) => x.id !== activeDeck.id);
          activeDeckId = state.decks[0]?.id || "";
          view = state.decks.length ? "decks" : "builder";
          scheduleCloudSave(true);
          render();
        });
      }
      root.querySelectorAll("[data-jump-card]").forEach((el) => {
        el.addEventListener("click", () => {
          studyFilter = "all";
          showList = false;
          currentCardIdx = Number(el.dataset.jumpCard) || 0;
          cardRevealed = false;
          selectedMcqIdx = -1;
          render();
        });
      });

      const revealBtn = root.querySelector("#sc-reveal-btn");
      if (revealBtn) revealBtn.addEventListener("click", () => { cardRevealed = true; render(); });
      root.querySelectorAll("[data-mcq-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedMcqIdx = Number(btn.dataset.mcqOpt);
          cardRevealed = true;
          render();
        });
      });
      const noteSave = root.querySelector("#sc-note-save");
      if (noteSave && activeDeck) {
        noteSave.addEventListener("click", () => {
          const queue = getStudyQueue(activeDeck);
          const card = queue[currentCardIdx];
          const val = (root.querySelector("#sc-note-inp")?.value || "").trim();
          if (card) {
            card.note = val.slice(0, 320);
            activeDeck.updatedAt = Date.now();
            scheduleCloudSave();
            noteSave.textContent = s.noteSaved;
            setTimeout(() => { noteSave.textContent = s.saveNoteBtn; }, 1400);
          }
        });
      }
      root.querySelectorAll("[data-rate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!activeDeck) return;
          const queue = getStudyQueue(activeDeck);
          const card = queue[currentCardIdx];
          if (!card) return;
          applySm2Rating(card, btn.dataset.rate);
          bumpStreak(state);
          activeDeck.updatedAt = Date.now();
          scheduleCloudSave();
          cardRevealed = false;
          selectedMcqIdx = -1;
          if (studyFilter === "all") {
            currentCardIdx = (currentCardIdx + 1) % Math.max(1, queue.length);
          } else {
            currentCardIdx = 0;
          }
          render();
        });
      });

      // Mastery quiz events
      const qReveal = root.querySelector("#sc-q-reveal");
      if (qReveal) qReveal.addEventListener("click", () => { quizAnswered = true; render(); });
      root.querySelectorAll("[data-q-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.dataset.qOpt);
          selectedMcqIdx = oi;
          quizAnswered = true;
          if (quizCards[quizIdx] && oi === quizCards[quizIdx].correct_idx) quizScore++;
          render();
        });
      });
      const advanceQuiz = (addPoint) => {
        if (addPoint) quizScore++;
        quizIdx++;
        quizAnswered = false;
        selectedMcqIdx = -1;
        if (quizIdx >= quizCards.length) {
          quizDone = true;
          const pct = quizCards.length ? Math.round((quizScore / quizCards.length) * 100) : 0;
          if (activeDeck && pct > (Number(activeDeck.masteryBest) || 0)) {
            activeDeck.masteryBest = pct;
            activeDeck.updatedAt = Date.now();
            scheduleCloudSave();
          }
        }
        render();
      };
      const qNext = root.querySelector("#sc-q-next");
      if (qNext) qNext.addEventListener("click", () => advanceQuiz(false));
      const qSelfOk = root.querySelector("#sc-q-self-ok");
      if (qSelfOk) qSelfOk.addEventListener("click", () => advanceQuiz(true));
      const qSelfNo = root.querySelector("#sc-q-self-no");
      if (qSelfNo) qSelfNo.addEventListener("click", () => advanceQuiz(false));
      const qBack = root.querySelector("#sc-quiz-back");
      if (qBack) qBack.addEventListener("click", () => { view = "study"; render(); });
    }

    /* ── Publication-Grade A4 Print Sheet & 3-Mode Print Picker Modal ── */
    let printSheet = document.getElementById("wt-print-sheet");
    if (!printSheet) {
      printSheet = document.createElement("section");
      printSheet.id = "wt-print-sheet";
      printSheet.setAttribute("aria-hidden", "true");
      document.body.appendChild(printSheet);
    }

    function buildDeckPrintHtml(deck, withAnswers) {
      const lang = getLang();
      const s = I18N[lang];
      const vi = lang === "vi";
      const dateStr = new Date().toLocaleDateString(vi ? "vi-VN" : "en-US");
      const goalLbl = (s.goals && s.goals[deck.goal]) || (vi ? "Tự học chuyên sâu" : "Self-Study");
      const cards = (Array.isArray(deck.cards) ? deck.cards : []).map((c) => getCardLocalized(deck, c, lang));
      const mods = Array.isArray(deck.modules) ? deck.modules : [];

      const syllabusHtml = mods.length
        ? `<div class="wtp-sec-title">${vi ? "1. Bảng Kế Hoạch Tự Học (Tự Đánh Dấu Tiến Độ)" : "1. Self-Study Roadmap Checklist"}</div>
           <table class="wtp-table">
             <thead>
               <tr>
                 <th style="width:12%;">${vi ? "Chặng" : "Day"}</th>
                 <th style="width:34%;">${vi ? "Chủ đề trọng tâm" : "Topic"}</th>
                 <th style="width:42%;">${vi ? "Mục tiêu nắm vững" : "Learning Focus"}</th>
                 <th style="width:12%;text-align:center;">${vi ? "Hoàn thành" : "Done"}</th>
               </tr>
             </thead>
             <tbody>
               ${mods.map((m, i) => `
                 <tr>
                   <td><b>${vi ? `Ngày ${m.day || i + 1}` : `Day ${m.day || i + 1}`}</b></td>
                   <td><b>${esc(m.title)}</b></td>
                   <td>${esc(m.focus || "")}</td>
                   <td style="text-align:center;font-size:12pt;">☐</td>
                 </tr>
               `).join("")}
             </tbody>
           </table>`
        : "";

      const renderCardBlock = (c, idx, showAnsHere) => {
        const num = String(idx + 1).padStart(2, "0");
        const typeLbl = (s.typeLabels && s.typeLabels[c.type]) || (vi ? "Thẻ Bản chất" : "Concept");
        const isMcq = c.type !== "concept" && Array.isArray(c.options) && c.options.length >= 2;
        const optsHtml = isMcq
          ? `<div class="wtp-opts">
              ${c.options.map((o, oi) => {
                const isAns = showAnsHere && oi === c.correct_idx;
                return `<div class="wtp-opt ${isAns ? "ans" : ""}">${isAns ? "✓ " : ""}${String.fromCharCode(65 + oi)}. ${esc(o)}</div>`;
              }).join("")}
            </div>`
          : (!showAnsHere
              ? `<div class="wtp-write-line"></div><div class="wtp-write-line"></div>`
              : "");
        const ansHtml = showAnsHere
          ? `<div class="wtp-ans-box"><b>${vi ? "Đáp án & Giải thích:" : "Answer & Explanation:"}</b> ${esc(c.back)}</div>
             ${c.formula ? `<div class="wtp-formula">${vi ? "Công thức / Giới hạn:" : "Formula / Limit:"} ${esc(c.formula)}</div>` : ""}
             ${c.note ? `<div class="wtp-note"><b>${vi ? "Ghi chú thực chiến của tôi:" : "Personal Field Note:"}</b> ${esc(c.note)}</div>` : ""}
             <div class="wtp-src">${vi ? "Tài liệu đối chiếu:" : "Reference:"} ${esc(cleanSourceText(c.source, lang))}</div>`
          : "";
        return `
          <article class="wtp-card">
            <div class="wtp-card-head">
              <span><b>#${num}</b> · ${esc(typeLbl)} · ${vi ? `Chặng ${c.day || 1}` : `Day ${c.day || 1}`}</span>
              <span>${esc(c.domain || "")}</span>
            </div>
            <div class="wtp-card-q">${esc(c.front)}</div>
            ${optsHtml}
            ${ansHtml}
          </article>
        `;
      };

      const cardsSectionTitle = withAnswers
        ? (vi ? `2. Sổ Tay Thẻ Ôn Tập & Công Thức Chuẩn (${cards.length} thẻ)` : `2. Active-Recall Study Cards & Verified Formulas (${cards.length} cards)`)
        : (vi ? `2. Phiếu Đề Tự Kiểm Tra Ra Giấy (${cards.length} câu — Đáp án ở trang cuối)` : `2. Self-Test Worksheet (${cards.length} items — Answer Key on Final Page)`);

      const answerKeyPage = !withAnswers
        ? `<div class="wtp-page-break">
             <div class="wtp-sec-title">${vi ? "3. Đáp Án, Công Thức & Lời Giải Chi Tiết (Để Tự Chấm Điểm)" : "3. Verified Answer Key & Engineering Explanations"}</div>
             ${cards.map((c, idx) => {
               const num = String(idx + 1).padStart(2, "0");
               const isMcq = c.type !== "concept" && Array.isArray(c.options) && c.options.length >= 2;
               const ansLetter = isMcq && Number.isInteger(c.correct_idx) && c.options[c.correct_idx]
                 ? `<b>${String.fromCharCode(65 + c.correct_idx)}. ${esc(c.options[c.correct_idx])}</b> — `
                 : "";
               return `
                 <div class="wtp-card">
                   <div class="wtp-card-head">
                     <span><b>#${num}</b> · ${vi ? `Chặng ${c.day || 1}` : `Day ${c.day || 1}`}</span>
                     <span>${esc(cleanSourceText(c.source, lang))}</span>
                   </div>
                   <div class="wtp-ans-box" style="margin-top:2px;">${ansLetter}${esc(c.back)}</div>
                   ${c.formula ? `<div class="wtp-formula">${esc(c.formula)}</div>` : ""}
                   ${c.note ? `<div class="wtp-note"><b>${vi ? "Ghi chú thực chiến:" : "Field Note:"}</b> ${esc(c.note)}</div>` : ""}
                 </div>
               `;
             }).join("")}
           </div>`
        : "";

      return `
        <header class="wtp-head">
          <div>
            <div class="wtp-kicker">${vi ? "WATERTECH EXPLAINED · ẤN PHẨM TỰ HỌC A4" : "WATERTECH EXPLAINED · A4 SELF-STUDY MONOGRAPH"}</div>
            <div class="wtp-title">${esc(getDeckDisplayTitle(deck, lang) || (vi ? "Bộ Card Tự Học XLNT" : "Wastewater Study Deck"))}</div>
            <div class="wtp-meta">${esc(goalLbl)} · ${mods.length || deck.days || 1} ${vi ? "chặng" : "days"} · ${cards.length} ${vi ? "thẻ ôn tập" : "cards"} · ${vi ? "Ngày in:" : "Printed:"} ${esc(dateStr)}</div>
          </div>
          <div style="text-align:right;font-size:8.2pt;color:#475569;">
            <b>watertechexplained.tech</b><br/>
            ${withAnswers ? (vi ? "Bản kèm lời giải" : "Study Guide Edition") : (vi ? "Bản đề tự kiểm tra" : "Self-Test Worksheet")}
          </div>
        </header>
        ${syllabusHtml}
        <div class="wtp-sec-title">${esc(cardsSectionTitle)}</div>
        ${cards.map((c, idx) => renderCardBlock(c, idx, withAnswers)).join("")}
        ${answerKeyPage}
      `;
    }

    let explicitHandbookPrint = false;
    let temporarilyUnhidden = [];

    function prepareHandbookPanelsForPrint() {
      temporarilyUnhidden = [];
      ["panel-handbook", "panel-problems"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.hasAttribute("hidden")) {
          temporarilyUnhidden.push({ el, val: el.getAttribute("hidden") });
          el.removeAttribute("hidden");
        }
      });
      document.querySelectorAll('#prob-list details[data-locked="0"]').forEach((d) => { d.open = true; });
    }

    function restoreHiddenPanelsAfterPrint() {
      temporarilyUnhidden.forEach((item) => {
        try { item.el.setAttribute("hidden", item.val || "until-found"); } catch (_) {}
      });
      temporarilyUnhidden = [];
    }

    function triggerDeckPrint(withAnswers) {
      const deck = getActiveDeck();
      if (!deck || !deck.cards || !deck.cards.length) {
        triggerHandbookPrint();
        return;
      }
      explicitHandbookPrint = false;
      printSheet.innerHTML = buildDeckPrintHtml(deck, withAnswers);
      document.body.classList.add("wt-print-deck");
      setTimeout(() => window.print(), 60);
    }

    function triggerHandbookPrint() {
      explicitHandbookPrint = true;
      document.body.classList.remove("wt-print-deck");
      prepareHandbookPanelsForPrint();
      setTimeout(() => window.print(), 60);
    }

    // Even if user presses Ctrl+P directly, auto-format cleanly instead of dumping raw web buttons!
    window.addEventListener("beforeprint", () => {
      if (explicitHandbookPrint || document.body.classList.contains("wt-print-deck")) return;
      const coachTab = document.getElementById("tab-coach");
      const onCoach = coachTab && coachTab.getAttribute("aria-selected") === "true";
      const deck = getActiveDeck();
      if (onCoach && deck && deck.cards && deck.cards.length) {
        printSheet.innerHTML = buildDeckPrintHtml(deck, true);
        document.body.classList.add("wt-print-deck");
      } else {
        prepareHandbookPanelsForPrint();
      }
    });
    window.addEventListener("afterprint", () => {
      explicitHandbookPrint = false;
      document.body.classList.remove("wt-print-deck");
      restoreHiddenPanelsAfterPrint();
    });

    function openPrintPicker() {
      const existing = document.getElementById("wt-print-modal-bd");
      if (existing) existing.remove();

      const lang = getLang();
      const vi = lang === "vi";
      const deck = getActiveDeck();
      const hasDeck = Boolean(deck && deck.cards && deck.cards.length);

      const bd = document.createElement("div");
      bd.id = "wt-print-modal-bd";
      bd.style.cssText = "position:fixed;inset:0;z-index:9980;background:rgba(2,8,18,0.68);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;";
      bd.innerHTML = `
        <div role="dialog" aria-modal="true" style="width:100%;max-width:480px;background:var(--surface, var(--card, #0a1829));color:var(--ink, var(--fg, #eaf4fc));border:1px solid var(--border);border-radius:16px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,0.4);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">🖨️ ${vi ? "Chọn mẫu ấn phẩm A4 để In / Lưu PDF" : "Choose A4 Publication Layout to Print / Save PDF"}</h3>
            <button type="button" id="wt-pm-close" style="border:0;background:transparent;color:var(--muted);font-size:18px;font-weight:800;cursor:pointer;padding:2px 6px;">✕</button>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px;">
            ${vi
              ? "Tự động dàn trang giấy trắng A4 chuẩn mực (ẩn toàn bộ nút bấm web, không bị cắt đôi thẻ giữa trang)."
              : "Auto-formats clean white A4 publication sheets (strips all web UI chrome & prevents mid-card page splits)."}
          </p>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <button type="button" class="btn btn-gold" id="wt-pm-deck-ans" ${hasDeck ? "" : "disabled"} style="justify-content:flex-start;text-align:left;padding:11px 13px;flex-direction:column;align-items:flex-start;gap:2px;${hasDeck ? "" : "opacity:0.5;cursor:not-allowed;"}">
              <span style="font-size:13px;font-weight:900;">📑 ${vi ? "1. Sổ tay Lộ trình & Toàn bộ Card (Kèm đáp án + công thức)" : "1. Full Study Guide & Card Deck (With Answers & Formulas)"}</span>
              <span style="font-size:11.5px;font-weight:600;opacity:0.85;">${hasDeck ? esc(`${deck.title} (${deck.cards.length} ${vi ? "thẻ" : "cards"})`) : (vi ? "Hãy tạo 1 bộ Card trước để dùng mẫu in này" : "Create a card deck first to print it")}</span>
            </button>
            <button type="button" class="btn" id="wt-pm-deck-test" ${hasDeck ? "" : "disabled"} style="justify-content:flex-start;text-align:left;padding:11px 13px;flex-direction:column;align-items:flex-start;gap:2px;${hasDeck ? "" : "opacity:0.5;cursor:not-allowed;"}">
              <span style="font-size:13px;font-weight:800;">📝 ${vi ? "2. Phiếu đề tự kiểm tra ra giấy (Đáp án gom sang trang cuối)" : "2. Blank Self-Test Worksheet (Answer Key on Final Page)"}</span>
              <span style="font-size:11.5px;color:var(--muted);font-weight:500;">${vi ? "In ra làm bài bằng bút không bị lộ đáp án, xong lật trang cuối tự chấm điểm" : "Print to solve with pen & paper, then flip to the final page to grade yourself"}</span>
            </button>
            <button type="button" class="btn" id="wt-pm-handbook" style="justify-content:flex-start;text-align:left;padding:11px 13px;flex-direction:column;align-items:flex-start;gap:2px;">
              <span style="font-size:13px;font-weight:800;">📘 ${vi ? "3. Sổ tay Công thức (12 Chuyên đề & 25 Bài giải bẫy)" : "3. Formula Reference Handbook & 25 Worked Exam Traps"}</span>
              <span style="font-size:11.5px;color:var(--muted);font-weight:500;">${vi ? "Dàn 2 cột A4 gọn gàng trọn bộ 12 chuyên đề & 25 lời giải bẫy thi (Miễn phí PDF)" : "Clean 2-column A4 reference of all 12 modules & 25 step-by-step solutions (Free PDF)"}</span>
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(bd);

      const close = () => bd.remove();
      bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
      bd.querySelector("#wt-pm-close").addEventListener("click", close);
      const b1 = bd.querySelector("#wt-pm-deck-ans");
      if (b1 && hasDeck) b1.addEventListener("click", () => { close(); triggerDeckPrint(true); });
      const b2 = bd.querySelector("#wt-pm-deck-test");
      if (b2 && hasDeck) b2.addEventListener("click", () => { close(); triggerDeckPrint(false); });
      const b3 = bd.querySelector("#wt-pm-handbook");
      if (b3) b3.addEventListener("click", () => { close(); triggerHandbookPrint(); });
    }

    window.addEventListener("watertech:vipchange", () => {
      if (hasCloudIdentity()) pullCloudSync();
      render();
    });
    window.addEventListener("watertech:langchange", () => {
      const cur = getLang();
      syncOfflineStarterDeckToLang(cur, true);
      render();
      maybeAutoTranslateCustomDecks(cur);
    });
    window.addEventListener("watertech:sp-i18n-loaded", () => {
      syncOfflineStarterDeckToLang(getLang(), true);
      render();
    });
    window.addEventListener("watertech:notifyperm", (ev) => {
      const granted = Boolean(ev && ev.detail && ev.detail.granted);
      const lang = getLang();
      notifyToast = granted
        ? (lang === "vi"
            ? `✅ Đã cấp quyền thông báo! Lịch nhắc học lúc ${state.reminder.time || "20:30"} đã sẵn sàng.`
            : `✅ Notifications enabled! Daily reminder set for ${state.reminder.time || "20:30"}.`)
        : (lang === "vi"
            ? "⚠️ Chưa cấp quyền thông báo — bạn có thể bật lại trong Cài đặt ứng dụng Android."
            : "⚠️ Notification permission denied — you can enable it in Android App Settings.");
      render();
    });
    const lSel = document.getElementById("sp-lang-select");
    if (lSel) lSel.addEventListener("change", () => setTimeout(() => {
      const cur = getLang();
      syncOfflineStarterDeckToLang(cur, true);
      render();
      maybeAutoTranslateCustomDecks(cur);
    }, 20));

    window.WaterTechStudyCoach = {
      render,
      getState: () => state,
      pullCloudSync,
      openPrintPicker,
      buildDeckPrintHtml,
      openEmailAuthModal,
      getEmailSession,
    };

    syncOfflineStarterDeckToLang(getLang(), true);
    render();
    maybeAutoTranslateCustomDecks(getLang());
    if (hasCloudIdentity()) pullCloudSync();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
