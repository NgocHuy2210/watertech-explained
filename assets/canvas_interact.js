/**
 * WaterTech Explained — Universal Canvas Pinch-Zoom, Pan & Tap-to-Ask AI Inspector
 * - Works automatically across all 2D HTML5 Canvas simulations (skips 3D WebGL & ?capture=1).
 * - Multi-touch pinch-to-zoom (1x–4x), 1-finger pan when zoomed, double-tap toggle (1x <-> 2.5x),
 *   desktop Ctrl+Wheel zoom, and accessible floating controls (+ / - / 1:1 / Inspect).
 * - Tap-to-Inspect & Ask AI: reads live canvas text hit-boxes (recorded via i18n.js fillText hook)
 *   + geometric zone hotspots, pops a compact engineering card with instant facts and 1-tap AI
 *   questions routed directly to window.WaterTechChat.ask().
 */
(function () {
  if (
    location.search.includes("capture=1") ||
    location.protocol === "file:"
  ) {
    return;
  }
  if (window.__WT_CANVAS_INTERACT_INIT__) return;
  window.__WT_CANVAS_INTERACT_INIT__ = true;

  const FILE = (location.pathname.split("/").pop() || "").toLowerCase();
  // Skip 3D Three.js standalone lab (native OrbitControls already handles zoom/orbit/picking)
  if (FILE === "monolithic_plant_3d.html") return;

  // Wide multi-column schematic labs that benefit strongly from Landscape orientation on phones/tablets
  const LANDSCAPE_PREFERRED_LABS = new Set([
    "cooling_tower_reuse_lab.html",
    "custom_process_builder.html",
    "aerotank_ecosystem.html",
    "hydraulic_profile_lab.html",
    "newater_multibarrier_lab.html",
    "industrial_upgrade_5000_lab.html",
    "monolithic_plant_v3.html",
    "mbr_fouling_lab.html",
    "daf_flotation_lab.html",
    "uasb_biogas_lab.html",
    "sludge_dewatering_lab.html",
    "tank_buoyancy_lab.html",
    "tank_tetris_retrofit_lab.html",
    "aeration_vfd_lab.html",
    "chlorine_ct_dosing_lab.html",
    "h2s_sewer_corrosion_lab.html",
    "grit_chamber_vortex.html",
    "exam_math_intuition_lab.html",
    "pump_hammer_npsh_lab.html",
    "pipe_tank_head_math_lab.html",
  ]);

  const UI = {
    en: {
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom (1:1)",
      inspectBtn: "Ask Block",
      inspectTitle: "Tap any tank, bubble, or label on the diagram to inspect & ask AI",
      inspectHint: "Tap any block, bubble, or label to ask AI · Tap again to exit",
      askAiBtn: "Ask AI Tutor →",
      close: "Close",
      quickPromptsLabel: "Quick engineering questions:",
      qMech: (n) => `Explain the mechanism and role of "${n}" in this simulation.`,
      qDesign: (n) => `What are the standard engineering design parameters for "${n}"?`,
      qTrouble: (n) => `What operational problems or failure traps happen with "${n}" and how do operators fix them?`,
      chipMech: "How it works?",
      chipDesign: "Design specs?",
      chipTrouble: "Common failures?",
      genericNote: "Tap a quick question below or ask the AI Tutor with live simulation parameters attached.",
      detectedLabel: "Selected element",
      pinchTip: "Pinch with 2 fingers or double-tap to zoom",
      fullscreen: "Full Screen",
      exitFullscreen: "Exit",
      zoomSlider: "Zoom level",
      expand: "Expand",
      collapse: "Compact",
      thinking: "Analyzing engineering physics...",
      askPlaceholder: "Ask anything about this block...",
      detailBtn: "Deep dive",
      openChatLink: "Open full chat ↗",
      sendLabel: "Send",
      flagBtn: "🚩 Flag error",
      flagPh: "What needs correction & why?",
      flagSrcPh: "Standard / textbook ref (optional)",
      flagSend: "Submit",
      flagCancel: "Cancel",
      flagSent: "✅ Logged for Chief Engineer review!",
      flagMinErr: "Please enter at least 8 characters.",
      rotateHint: "Wide schematic — rotate to landscape for full detail",
      rotateFsBtn: "↻ Landscape Full",
      rotateFallbackToast: "Rotate device to landscape for the widest view",
    },
    vi: {
      zoomIn: "Phóng to",
      zoomOut: "Thu nhỏ",
      resetZoom: "Đặt lại 1:1",
      inspectBtn: "Hỏi khối",
      inspectTitle: "Chạm bất kỳ bể, bọt khí hay ký hiệu nào trên hình để xem giải thích & hỏi AI",
      inspectHint: "Chạm vào khối, bọt khí (O₂, N₂, CH₄...) hoặc nhãn bất kỳ để hỏi AI",
      askAiBtn: "Hỏi trợ lý AI →",
      close: "Đóng",
      quickPromptsLabel: "Câu hỏi nhanh 1 chạm:",
      qMech: (n) => `Trong bài mô phỏng này, giải thích rõ cơ chế hoạt động và vai trò của "${n}"?`,
      qDesign: (n) => `Thông số thiết kế và vận hành tiêu chuẩn cho "${n}" là bao nhiêu?`,
      qTrouble: (n) => `Những sự cố vận hành thường gặp liên quan đến "${n}" và cách khắc phục thực tế?`,
      chipMech: "Cơ chế?",
      chipDesign: "Thông số chuẩn?",
      chipTrouble: "Sự cố & xử lý?",
      genericNote: "Chọn nhanh một câu hỏi bên dưới hoặc nhập câu hỏi trực tiếp — không làm tắt chế độ toàn màn hình.",
      detectedLabel: "Khối / ký hiệu đã chọn",
      pinchTip: "Chụm 2 ngón tay hoặc chạm đúp để phóng to",
      fullscreen: "Toàn màn",
      exitFullscreen: "Thoát",
      zoomSlider: "Thanh phóng to/thu nhỏ",
      expand: "Mở rộng",
      collapse: "Thu gọn",
      thinking: "Đang phân tích kỹ thuật...",
      askPlaceholder: "Hỏi thêm về khối này...",
      detailBtn: "Xem chi tiết sâu",
      openChatLink: "Mở khung Chat ↗",
      sendLabel: "Gửi",
      flagBtn: "🚩 Phản biện",
      flagPh: "Nêu điểm chưa đúng & giá trị/công thức đúng...",
      flagSrcPh: "Nguồn QCVN/TCVN/giáo trình (tùy chọn)",
      flagSend: "Gửi",
      flagCancel: "Đóng",
      flagSent: "✅ Đã ghi nhận để Kỹ sư trưởng đối chiếu & huấn luyện AI!",
      flagMinErr: "Vui lòng nhập ít nhất 8 ký tự.",
      rotateHint: "Sơ đồ rộng — xoay ngang máy để xem chi tiết nhất",
      rotateFsBtn: "↻ Xem ngang",
      rotateFallbackToast: "Xoay ngang thiết bị để xem toàn cảnh rộng nhất",
    },
    es: {
      zoomIn: "Acercar",
      zoomOut: "Alejar",
      resetZoom: "Restablecer 1:1",
      inspectBtn: "Consultar",
      inspectTitle: "Toca cualquier tanque, burbuja o etiqueta del diagrama para consultar a la IA",
      inspectHint: "Toca cualquier bloque, burbuja o etiqueta para preguntar a la IA",
      askAiBtn: "Preguntar a la IA →",
      close: "Cerrar",
      quickPromptsLabel: "Preguntas rápidas:",
      qMech: (n) => `Explica el mecanismo y la función de "${n}" en esta simulación.`,
      qDesign: (n) => `¿Cuáles son los parámetros estándar de diseño y operación para "${n}"?`,
      qTrouble: (n) => `¿Qué fallos operativos son frecuentes en "${n}" y cómo se corrigen?`,
      chipMech: "¿Cómo funciona?",
      chipDesign: "¿Parámetros?",
      chipTrouble: "¿Fallos típicos?",
      genericNote: "Elige una pregunta rápida o escribe tu consulta aquí mismo sin salir de pantalla completa.",
      detectedLabel: "Elemento seleccionado",
      pinchTip: "Pellizca con 2 dedos o toca dos veces para hacer zoom",
      fullscreen: "Pantalla",
      exitFullscreen: "Salir",
      zoomSlider: "Nivel de zoom",
      expand: "Ampliar",
      collapse: "Compacto",
      thinking: "Analizando ingeniería...",
      askPlaceholder: "Pregunta sobre este bloque...",
      detailBtn: "Ver en detalle",
      openChatLink: "Abrir chat ↗",
      sendLabel: "Enviar",
      flagBtn: "🚩 Corregir",
      flagPh: "Indica el error técnico y el valor correcto...",
      flagSrcPh: "Norma o libro de referencia (opcional)",
      flagSend: "Enviar",
      flagCancel: "Cancelar",
      flagSent: "✅ Registrado para revisión técnica de la IA.",
      flagMinErr: "Ingresa al menos 8 caracteres.",
      rotateHint: "Esquema ancho — gira en horizontal para ver todo el detalle",
      rotateFsBtn: "↻ Horizontal",
      rotateFallbackToast: "Gira el dispositivo en horizontal para vista panorámica",
    },
    ja: {
      zoomIn: "拡大",
      zoomOut: "縮小",
      resetZoom: "1:1 にリセット",
      inspectBtn: "要素を質問",
      inspectTitle: "図中の槽・気泡・ラベルをタップして解説を確認・AIに質問できます",
      inspectHint: "図中の槽・気泡（O₂, N₂, CH₄など）・ラベルをタップしてください",
      askAiBtn: "AI講師に質問 →",
      close: "閉じる",
      quickPromptsLabel: "ワンタップ質問:",
      qMech: (n) => `このシミュレーションにおける「${n}」のメカニズムと役割を詳しく教えてください。`,
      qDesign: (n) => `「${n}」の標準的な設計諸元と運転管理値はどれくらいですか？`,
      qTrouble: (n) => `「${n}」で起こりやすい運転トラブルと現場での対処法を教えてください。`,
      chipMech: "仕組みは？",
      chipDesign: "設計基準は？",
      chipTrouble: "トラブル対策",
      genericNote: "全画面のまま下のボタンまたは入力欄からその場でAI解説を表示できます。",
      detectedLabel: "選択した要素",
      pinchTip: "2本指ピンチまたはダブルタップで拡大",
      fullscreen: "全画面",
      exitFullscreen: "閉じる",
      zoomSlider: "ズーム倍率",
      expand: "拡大表示",
      collapse: "縮小",
      thinking: "技術解析中...",
      askPlaceholder: "この要素について質問...",
      detailBtn: "詳細解説",
      openChatLink: "チャットで開く ↗",
      sendLabel: "送信",
      flagBtn: "🚩 修正提案",
      flagPh: "誤りや正しい設計値・根拠を入力...",
      flagSrcPh: "出典規格・指針（任意）",
      flagSend: "送信",
      flagCancel: "閉じる",
      flagSent: "✅ 技術レビュー用に記録しました。",
      flagMinErr: "8文字以上で入力してください。",
      rotateHint: "横長図面 — 横向きにすると細部まで見やすくなります",
      rotateFsBtn: "↻ 横全画面",
      rotateFallbackToast: "端末を横向きにすると広く見やすくなります",
    },
    zh: {
      zoomIn: "放大",
      zoomOut: "缩小",
      resetZoom: "重置 1:1",
      inspectBtn: "点选提问",
      inspectTitle: "点击图中任意构筑物、气泡或标注，查看说明并向 AI 提问",
      inspectHint: "点击图中任意构筑物、气泡（O₂、N₂、CH₄ 等）或文字即可向 AI 提问",
      askAiBtn: "向 AI 助教提问 →",
      close: "关闭",
      quickPromptsLabel: "一键工程提问:",
      qMech: (n) => `请结合当前仿真工况，解释“${n}”的作用机理和工艺意义。`,
      qDesign: (n) => `“${n}”在给水排水工程中的标准设计参数与运行控制指标是多少？`,
      qTrouble: (n) => `“${n}”在实际运行中常见哪些故障陷阱？应如何排查处理？`,
      chipMech: "作用机理？",
      chipDesign: "设计参数？",
      chipTrouble: "常见故障？",
      genericNote: "可直接在全屏弹窗内获取 AI 解析，无需跳出当前视角。",
      detectedLabel: "已选对象",
      pinchTip: "双指捏合或双击画面即可缩放",
      fullscreen: "全屏",
      exitFullscreen: "退出",
      zoomSlider: "缩放滑块",
      expand: "展开详情",
      collapse: "收起",
      thinking: "正在进行工艺解析...",
      askPlaceholder: "继续追问该构筑物...",
      detailBtn: "深度解析",
      openChatLink: "在主对话打开 ↗",
      sendLabel: "发送",
      flagBtn: "🚩 纠错反馈",
      flagPh: "请说明不准确之处及正确规范/参数...",
      flagSrcPh: "参考标准或教材（选填）",
      flagSend: "提交",
      flagCancel: "取消",
      flagSent: "✅ 已记录，将由工程师复核后更新知识库。",
      flagMinErr: "请至少输入 8 个字符。",
      rotateHint: "宽幅工艺图 — 横屏观看细节更清晰",
      rotateFsBtn: "↻ 横屏全屏",
      rotateFallbackToast: "请将设备横屏以获得最佳宽屏视野",
    },
    ar: {
      zoomIn: "تكبير",
      zoomOut: "تصغير",
      resetZoom: "إعادة 1:1",
      inspectBtn: "اسأل عن عنصر",
      inspectTitle: "اضغط على أي حوض أو فقاعة أو تسمية في الرسم للشرح وسؤال AI",
      inspectHint: "اضغط على أي حوض أو فقاعة (O₂، N₂، CH₄) أو تسمية لسؤال المعلم الذكي",
      askAiBtn: "اسأل المعلم الذكي ←",
      close: "إغلاق",
      quickPromptsLabel: "أسئلة هندسية سريعة:",
      qMech: (n) => `اشرح آلية عمل "${n}" ودوره الهندسي في ظروف المحاكاة الحالية.`,
      qDesign: (n) => `ما المعايير التصميمية القياسية ومؤشرات التشغيل المثلى لـ "${n}" في محطات المعالجة؟`,
      qTrouble: (n) => `ما أبرز الأعطال والمشاكل التشغيلية لـ "${n}" في الموقع وكيف يتم حلها؟`,
      chipMech: "آلية العمل؟",
      chipDesign: "معايير التصميم؟",
      chipTrouble: "أعطال شائعة؟",
      genericNote: "يعرض الإجابة داخل النافذة المنبثقة دون الخروج من وضع ملء الشاشة.",
      detectedLabel: "العنصر المحدد",
      pinchTip: "قرّب بأصبعين أو انقر مرتين للتكبير",
      fullscreen: "ملء الشاشة",
      exitFullscreen: "خروج",
      zoomSlider: "شريط التكبير",
      expand: "توسيع",
      collapse: "طي",
      thinking: "جارٍ التحليل الهندسي...",
      askPlaceholder: "اطرح سؤالاً إضافياً عن هذا العنصر...",
      detailBtn: "شرح مفصّل",
      openChatLink: "فتح المحادثة الكاملة ↗",
      sendLabel: "إرسال",
      flagBtn: "🚩 تصحيح",
      flagPh: "اشرح الخطأ والقيمة أو المعيار الهندسي الصحيح...",
      flagSrcPh: "المرجع أو المعيار (اختياري)",
      flagSend: "إرسال",
      flagCancel: "إلغاء",
      flagSent: "✅ تم التسجيل للمراجعة الهندسية وتحديث قاعدة المعرفة.",
      flagMinErr: "يرجى إدخال 8 أحرف على الأقل.",
      rotateHint: "رسم هندسي عريض — أدر الجهاز أفقياً لرؤية التفاصيل بوضوح",
      rotateFsBtn: "↻ ملء شاشة أفقي",
      rotateFallbackToast: "أدر هاتفك أفقياً للحصول على أفضل عرض للرسم الهندسي",
    },
  };

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      return window.WaterTechI18n.getLang();
    }
    return document.documentElement.lang || localStorage.getItem("wt_lang") || "en";
  }

  function getUI() {
    return UI[getLang()] || UI.en;
  }

  // Curated engineering concepts for instant tooltip facts + sharper AI prompts
  const CONCEPTS = [
    {
      id: "o2_bubble",
      match: /(?:^|\b)(?:O₂|O2|FREE O₂|OXY TỰ DO|OXÍGENO LIBRE|遊離酸素|游离氧)(?:$|\b)/i,
      exactShort: true,
      titles: {
        en: "Free Dissolved Oxygen (O₂)",
        vi: "Bọt khí Oxy tự do (O₂)",
        es: "Oxígeno disuelto libre (O₂)",
        ja: "遊離溶存酸素 (O₂)",
        zh: "游离溶解氧气泡 (O₂)",
        ar: "الأكسجين المذاب الحر (O₂)",
      },
      facts: {
        en: "Supplied by blowers & fine-bubble diffusers (DO 1.5–2.5 mg/L). Drives aerobic BOD oxidation and nitrification (NH₄⁺ → NO₃⁻).",
        vi: "Cấp qua máy thổi khí & đĩa khuếch tán tinh (duy trì DO 1,5–2,5 mg/L), phục vụ vi sinh hiếu khí khử BOD và nitrat hóa (NH₄⁺ → NO₃⁻).",
        es: "Suministrado por sopladores y difusores (DO 1,5–2,5 mg/L). Impulsa la oxidación de BOD y la nitrificación (NH₄⁺ → NO₃⁻).",
        ja: "ブロワと微細気泡散気装置で供給（DO 1.5〜2.5 mg/L）。好気性BOD酸化と硝化（NH₄⁺ → NO₃⁻）を担います。",
        zh: "由鼓风机与微孔曝气器供给（控制 DO 1.5–2.5 mg/L），供好氧菌去除 BOD 及完成硝化（NH₄⁺ → NO₃⁻）。",
        ar: "توفّره النوافيخ والناشرات دقيقة الفقاعات (DO بين 1.5 و2.5 mg/L). يحفّز الأكسدة الهوائية للـ BOD والنترجة (NH₄⁺ → NO₃⁻).",
      },
      badge: "DO 1.5–2.5 mg/L · ORP +100~+300 mV",
    },
    {
      id: "n2_bubble",
      match: /(?:^|\b)(?:N₂|N2|KHÍ N₂|NITROGEN GAS|HARMLESS N₂|GAS N₂|窒素ガス|氮气)(?:$|\b)/i,
      exactShort: true,
      titles: {
        en: "Nitrogen Gas (N₂ — Denitrification)",
        vi: "Khí Nitơ (N₂ — sản phẩm khử nitrat)",
        es: "Gas nitrógeno (N₂ — desnitrificación)",
        ja: "窒素ガス (N₂ · 脱窒生成ガス)",
        zh: "氮气气泡 (N₂ · 反硝化产物)",
        ar: "غاز النيتروجين (N₂ — نزع النترجة)",
      },
      facts: {
        en: "Harmless N₂ gas released when anoxic bacteria strip bound oxygen from NO₃⁻. Recovers 2.86 kg O₂ and 3.57 kg alkalinity per kg N removed.",
        vi: "Khí N₂ vô hại thoát ra khi vi khuẩn thiếu khí tách oxy từ NO₃⁻. Mỗi kg N khử giúp thu hồi 2,86 kg O₂ và 3,57 kg độ kiềm (CaCO₃).",
        es: "Gas inocuo liberado cuando las bacterias anóxicas reducen NO₃⁻ a N₂. Recupera 2,86 kg O₂ y 3,57 kg de alcalinidad por kg N.",
        ja: "無酸素槽で脱窒菌がNO₃⁻を還元して発生する無害なガス。N 1 kg除去ごとに酸素2.86 kgとアルカリ度3.57 kgを回収します。",
        zh: "缺氧反硝化菌利用 NO₃⁻ 释放的无害气体。每去除 1 kg 硝态氮可回收 2.86 kg 需氧量与 3.57 kg 碱度。",
        ar: "غاز N₂ غير ضار يتحرر عند انتزاع البكتيريا اللاهوائية الاختيارية للأكسجين المرتبط من NO₃⁻. يسترد 2.86 kg O₂ و3.57 kg قلوية لكل kg N مُزال.",
      },
      badge: "NO₃⁻ → N₂ ↑ · +2.86 kg O₂/kg N",
    },
    {
      id: "ch4_bubble",
      match: /(?:^|\b)(?:CH₄|CH4|METHANE|MÊTAN|KHÍ SINH HỌC|BIOGAS|METANO|メタン|甲烷|沼气)(?:$|\b)/i,
      exactShort: true,
      titles: {
        en: "Methane Biogas (CH₄)",
        vi: "Khí sinh học Mêtan (CH₄)",
        es: "Biogás metano (CH₄)",
        ja: "メタンバイオガス (CH₄)",
        zh: "甲烷沼气气泡 (CH₄)",
        ar: "الغاز الحيوي الميثان (CH₄)",
      },
      facts: {
        en: "Generated under strict anaerobic conditions (zero O₂ & zero NO₃⁻, ORP < −250 mV). Yields ~0.35 Nm³ CH₄ per kg COD removed for energy recovery.",
        vi: "Sinh ra trong môi trường kỵ khí hoàn toàn (không O₂, không NO₃⁻, ORP < −250 mV). Lý thuyết đạt ~0,35 Nm³ CH₄/kg COD khử để thu hồi năng lượng.",
        es: "Generado en condiciones anaerobias estrictas (sin O₂ ni NO₃⁻, ORP < −250 mV). Produce ~0,35 Nm³ CH₄ por kg de COD eliminado.",
        ja: "完全嫌気条件（O₂・NO₃⁻ゼロ、ORP < −250 mV）で生成。除去COD 1 kgあたり理論値約0.35 Nm³のCH₄を回収できます。",
        zh: "在严格厌氧条件（无 O₂、无 NO₃⁻，ORP < −250 mV）下产生，理论产气量约 0.35 Nm³ CH₄/kg COD，可回收发电供热。",
        ar: "يتولّد في ظروف لاهوائية صارمة (انعدام O₂ وNO₃⁻، وORP < −250 mV). يُنتج نحو 0.35 Nm³ CH₄ لكل kg COD مُزال لاسترداد الطاقة.",
      },
      badge: "ORP < −250 mV · ~0.35 Nm³ CH₄/kg COD",
    },
    {
      id: "aerobic_zone",
      match: /(?:AEROBIC|HIẾU KHÍ|AEROBIO|AEROBIA|好気|好氧|AEROTANK)/i,
      titles: {
        en: "Aerobic Zone / Aeration Basin",
        vi: "Bể Hiếu khí (Aerobic)",
        es: "Zona aerobia / reactor biológico",
        ja: "好気槽（エアレーションタンク）",
        zh: "好氧区 / 曝气池",
        ar: "المنطقة الهوائية / حوض التهوية",
      },
      facts: {
        en: "DO > 1.5 mg/L, ORP +100 to +300 mV. Heterotrophs oxidize BOD to CO₂ + biomass; autotrophs nitrify NH₄⁺ → NO₃⁻ (consuming 7.14 mg CaCO₃/mg N).",
        vi: "Duy trì DO > 1,5 mg/L, ORP +100 đến +300 mV. Vi sinh dị dưỡng khử BOD, còn vi khuẩn tự dưỡng nitrat hóa NH₄⁺ → NO₃⁻ (tiêu thụ 7,14 mg kiềm/mg N).",
        es: "DO > 1,5 mg/L, ORP +100 a +300 mV. Oxida la BOD y nitrifica NH₄⁺ → NO₃⁻ consumiendo 7,14 mg CaCO₃ por mg N.",
        ja: "DO > 1.5 mg/L、ORP +100〜+300 mV。BOD酸化と硝化（NH₄⁺ → NO₃⁻、アルカリ度7.14 mg/mg N消費）を行います。",
        zh: "DO > 1.5 mg/L，ORP +100 至 +300 mV。完成 BOD 氧化与硝化反应（每硝化 1 mg NH₄⁺-N 消耗 7.14 mg CaCO₃ 碱度）。",
        ar: "DO > 1.5 mg/L وORP من +100 إلى +300 mV. تؤكسد العضوية التغذية BOD إلى CO₂ وكتلة حيوية؛ وتُنتِرج ذاتية التغذية NH₄⁺ → NO₃⁻ (مستهلكةً 7.14 mg CaCO₃/mg N).",
      },
      badge: "DO > 1.5 mg/L · NH₄⁺ → NO₃⁻",
    },
    {
      id: "sus304_retrofit",
      match: /(?:SUS304|TANK TETRIS|BOLT-IN|MERGED|OLD AEROTANK|OLD CLAR|NHỒI THÊM|XẾP HÌNH|TANK TETRIS)/i,
      titles: {
        en: "Bolt-In SUS304 Tank Tetris Retrofit",
        vi: "Cải tạo 'Xếp hình' Tank Tetris + Module Inox SUS304",
        es: "Rehabilitación modular SUS304 (Tank Tetris)",
        ja: "SUS304ボルト組立タンクトリクス改修",
        zh: "SUS304 拼装模块池容重组改造",
        ar: "تعديل خزانات SUS304 المربوطة بالبراغي",
      },
      facts: {
        en: "Merges shallow existing chambers (Hw = 1.1 m) into a single Anoxic zone, converts one clarifier to MBBR-1, and bolts in a prefabricated SUS304 MBBR-2 (7.0 × 3.2 × 2.2 m) with zero concrete excavation (~47% of retrofit CAPEX).",
        vi: "Ghép các bể bê tông nông cũ (Hw = 1,1 m) thành 1 ngăn Thiếu khí Anoxic, tận dụng bể lắng cũ làm MBBR-1 và lắp ghép module inox SUS304 (7,0 × 3,2 × 2,2 m) làm MBBR-2 với 0 m² đất mở rộng (chiếm ~47% tổng CAPEX).",
        es: "Fusiona cámaras someras existentes en una zona anóxica, reconvierte un clarificador en MBBR-1 y acopla un MBBR-2 SUS304 prefabricado (~47% del CAPEX) sin excavación.",
        ja: "既存の浅層コンクリート槽を無酸素槽・MBBR-1へ統合転用し、掘削不要のSUS304製MBBR-2（7.0×3.2×2.2 m）を接続します（改修CAPEXの約47%）。",
        zh: "将既有浅池整合为缺氧池与 MBBR-1，并在零开挖条件下拼装 SUS304 不锈钢 MBBR-2 模块（约占改造成本 47%），实现处理能力翻倍。",
        ar: "يدمج الغرف القائمة الضحلة (Hw = 1.1 m) في حوض نقص الأكسجين، ويحوّل حوض ترسيب إلى MBBR-1، ويركّب وحدة MBBR-2 مسبقة الصنع من SUS304 (7.0 × 3.2 × 2.2 m) دون حفر خرساني (~47% من CAPEX التعديل).",
      },
      badge: "0 m² Expansion Land · 47% Modular Tank CAPEX",
    },
    {
      id: "mbbr_cell",
      match: /(?:MBBR|TK-05|BIOFILM|GIÁ THỂ|MEDIA SCREEN|D10|LECHO MÓVIL|流動床|移动床生物膜)/i,
      titles: {
        en: "MBBR Biofilm Reactor Cell (TK-05)",
        vi: "Bể sinh học MBBR — Giá thể di động (TK-05)",
        es: "Reactor biológico MBBR (TK-05)",
        ja: "MBBR流動床生物膜槽（TK-05）",
        zh: "MBBR 移动床生物膜池（TK-05）",
        ar: "خلية مفاعل الأغشية الحيوية المتحركة (MBBR · TK-05)",
      },
      facts: {
        en: "Uses 30–50% fill of HDPE carriers (SSA 500–800 m²/m³) kept rolling by coarse/medium aeration. Staged cells (TK-05A→C + backup) boost nitrification without sludge bulking.",
        vi: "Chứa 30–50% giá thể HDPE lơ lửng (SSA 500–800 m²/m³) đảo trộn bằng khí nén. Chia ngăn nối tiếp (TK-05A→C + dự phòng) giúp tăng hiệu suất nitrat hóa và chống bùn khó lắng.",
        es: "Emplea 30–50% de relleno de soportes HDPE (500–800 m²/m³) en movimiento continuo. Las celdas en serie mejoran la nitrificación sin bulking filamentoso.",
        ja: "HDPE担体を30〜50%充填（比表面積500〜800 m²/m³）し曝気流動させます。多段セル構成によりバルキングを防ぎつつ高い硝化性能を実現します。",
        zh: "投加 30–50% HDPE 悬浮填料（比表面积 500–800 m²/m³），多格串联兼顾高容积负荷与稳定硝化，避免污泥膨胀。",
        ar: "تستخدم نسبة تعبئة 30–50% من وسائط HDPE (مساحة سطح نوعية SSA تبلغ 500–800 m²/m³) تُدار بتهوية خشنة/متوسطة. تعزز الخلايا المتدرجة (TK-05A→C + احتياط) النترجة دون انتفاخ الحمأة.",
      },
      badge: "30–50% HDPE Fill · SSA 500–800 m²/m³",
    },
    {
      id: "eq_tank",
      match: /(?:EQUALIZATION|TK-01|EQ TANK|BỂ ĐIỀU HÒA|ĐIỀU HÒA|ECUALIZACIÓN|流量調整槽|调节池)/i,
      titles: {
        en: "Equalization Basin (EQ · TK-01)",
        vi: "Bể điều hòa lưu lượng & nồng độ (EQ · TK-01)",
        es: "Tanque de ecualización (EQ · TK-01)",
        ja: "流量調整槽（EQ · TK-01）",
        zh: "调节池（EQ · TK-01）",
        ar: "حوض الموازنة (EQ · TK-01)",
      },
      facts: {
        en: "Buffers diurnal flow & COD surges (HRT 6–12 h, K_h = 1.5–2.5) with coarse-bubble mixing so downstream biological & membrane units see a steady hydraulic load.",
        vi: "San phẳng dao động lưu lượng và tải COD theo giờ (HRT 6–12 h, K_h = 1,5–2,5) kèm sục khí xáo trộn đáy để cụm sinh học phía sau chạy ổn định, tránh sốc tải.",
        es: "Amortigua picos diarios de caudal y COD (HRT 6–12 h, K_h = 1,5–2,5) con mezcla neumática para proteger el reactor biológico posterior.",
        ja: "日内流量・負荷変動（HRT 6〜12時間、ピーク係数1.5〜2.5）を平準化し、後段の生物処理槽へのショック負荷を防ぎます。",
        zh: "均质均量缓冲日内流量与 COD 波动（HRT 6–12 h，K_h = 1.5–2.5），池底穿孔曝气防沉积，保障生化系统稳定运行。",
        ar: "يمتص تذبذبات التدفق اليومي وأحمال COD (HRT بين 6 و12 h، وK_h بين 1.5 و2.5) بالخلط بالفقاعات الخشنة لتلقي الوحدات البيولوجية والغشائية حملاً هيدروليكياً مستقراً.",
      },
      badge: "HRT 6–12 h · Buffers Peak K_h",
    },
    {
      id: "fenton_chem_shield",
      match: /(?:FENTON|CHEM SHIELD|SHOCK POND|TRAP #0|PEER-REVIEW|CR\(VI\)|850 PT-CO|63\.0% CONCRETE|HÓA LÝ|THẨM TRA|BẪY #0)/i,
      titles: {
        en: "Industrial Chemical Shield & Fenton AOP (•OH)",
        vi: "Tiền xử lý Hóa lý & Ôxy hóa Fenton AOP (•OH)",
        es: "Escudo químico industrial y oxidación Fenton AOP",
        ja: "工場排水の前処理シールド＆フェントンAOP (•OH)",
        zh: "工业园区物化屏障与芬顿高级氧化 (•OH)",
        ar: "الدرع الكيميائي الصناعي وأكسدة فنتون المتقدمة (•OH)",
      },
      facts: {
        en: "Mixed factory wastewater carries Cr(VI), CN⁻, and refractory dyes (BOD/COD < 0.30). Engineers precipitate heavy metals first (pH 2.5–3.0 Cr reduction → pH 9.5–10.5 coag), strip TN in Anoxic, then shatter color with Fenton •OH radicals (pH 3.0–3.5).",
        vi: "Nước thải KCN chứa Cr(VI), CN⁻ và màu nhuộm khó phân hủy sinh học (BOD/COD < 0,30). Bắt buộc khử Cr(VI) ở pH 2,5–3,0 và kết tủa keo tụ pH 9,5–10,5 bảo vệ vi sinh, sau đó bẻ gãy màu bằng gốc •OH Fenton (pH 3,0–3,5) để đạt Cột A.",
        es: "El efluente mixto con Cr(VI), CN⁻ y colorantes refractarios (DBO/DQO < 0,30) requiere precipitación química previa, zona anóxica para TN y oxidación avanzada Fenton •OH (pH 3,0–3,5) para cumplir Clase A.",
        ja: "Cr(VI)・シアン・難分解性染料を含む工場排水は、まず化学的還元・凝集沈殿で生物槽を守り、無酸素槽で窒素除去した後、フェントンAOP（pH 3.0〜3.5・•OHラジカル）で高度脱色します。",
        zh: "混合工业废水常含六价铬、氰化物与难降解染料（BOD/COD < 0.30）。需先经物化破铬/絮凝沉淀保护生化菌群，再由缺氧脱氮与芬顿 •OH 氧化（pH 3.0–3.5）深度脱色达一级 A 排放。",
        ar: "تحمل مياه المصانع المختلطة Cr(VI) وCN⁻ وأصباغاً عصية (BOD/COD < 0.30). يرسب المهندسون المعادن الثقيلة أولاً (اختزال Cr عند pH 2.5–3.0 ثم تخثير عند pH 9.5–10.5)، ثم يُزال TN لاأكسجينياً، وتُكسر الأصباغ بجذور فنتون •OH (pH 3.0–3.5).",
      },
      badge: "Cr/CN Shield · Fenton pH 3.2 · 10% Smart Retrofit",
    },
    {
      id: "chlorine_duty_skid",
      match: /(?:450 L MIX|30M ON|DUTY FACTOR|HTH|JAVEN|CA\(OCL\)2|BAFFLING|BAFFLED|UNBAFFLED|SHORT-CIRCUIT|CHLORINE CONTACT|TK-09|T₁₀|CHÂM CLO|HỆ SỐ VÁCH)/i,
      titles: {
        en: "Chlorine CT (T₁₀) & 30-Min Duty-Cycle Dosing",
        vi: "Khử trùng Clo CT (T₁₀) & Bẫy bơm định lượng theo chu kỳ",
        es: "Desinfección CT (T₁₀) y dosificación por ciclo",
        ja: "塩素消毒CT（T₁₀）と運転デューティ比の罠",
        zh: "氯消毒 CT (T₁₀) 与加药泵间歇周期陷阱",
        ar: "معامل الكلورة CT (T₁₀) والجرعات بدورة تشغيل 30 دقيقة",
      },
      facts: {
        en: "CT multiplies free residual Cl₂ by T₁₀ = (V/Q) × BF (0.70 serpentine vs. 0.15 unbaffled). Forgetting a 30m ON / 30m OFF timer's 50% duty when mixing 65% HTH or 12.5% bleach causes 3× overdose spikes followed by untreated gaps.",
        vi: "CT = Clo dư × T₁₀, với T₁₀ = (V/Q) × hệ số vách BF (0,70 zích-zắc so với 0,15 bể trống). Pha bồn Clorin 65% hoặc Javen 12,5% mà quên chia cho chu kỳ bơm 30 phút chạy / 30 phút nghỉ (50%) sẽ gây sốc quá liều gấp 3 lần (~30 mg/L).",
        es: "CT multiplica el cloro residual por T₁₀ = (V/Q) × BF (0.70 serpentín vs. 0.15 sin bafles). Ignorar el ciclo 50% (30m ON/OFF) al preparar HTH 65% o hipoclorito al 12.5% dispara sobredosis de hasta 3×.",
        ja: "CT値は残留塩素×T₁₀（= (V/Q)×整流係数BF、迂流0.70・無仕切0.15）で決まります。30分運転/停止（稼働率50%）のタイマーを考慮せず65%サラシ粉や12.5%次亜塩素酸を調合すると3倍過剰注入が起きます。",
        zh: "CT = 余氯 × T₁₀（T₁₀ = (V/Q)×折流系数 BF，折流池 0.70 对比无隔墙 0.15）。配制 65% 漂粉精或 12.5% 次氯酸钠时若漏算 30m 开/停（50% 占空比），会导致 3 倍过量冲击与断药空窗。",
        ar: "يحسب CT بضرب Cl₂ المتبقي الحر في T₁₀ = (V/Q) × BF (0.70 للحواجز المتعرجة مقابل 0.15 دون حواجز). إغفال دورة تشغيل 50% (30 د تشغيل / 30 د إيقاف) عند تحضير HTH بتركيز 65% أو مبيّض 12.5% يسبب ذروات جرعة زائدة ×3 تليها فجوات غير معقمة.",
      },
      badge: "CT = C × T₁₀ · BF 0.70 vs 0.15 · 50% Duty Trap",
    },
    {
      id: "disinfection",
      match: /(?:DISINFECTION|TK-08|KHỬ TRÙNG|CLASS A OUT|DESINFECCIÓN|消毒槽|消毒池)/i,
      titles: {
        en: "Disinfection & Class A Contact Tank (TK-08)",
        vi: "Bể khử trùng & tiếp xúc đầu ra (TK-08)",
        es: "Tanque de desinfección y contacto (TK-08)",
        ja: "消毒槽・接触槽（TK-08）",
        zh: "消毒接触池（TK-08）",
        ar: "التعقيم وحوض التلامس الفئة A (TK-08)",
      },
      facts: {
        en: "Provides serpentine baffle contact time (≥ 30 min at Q_peak for NaOCl, or UV 254 nm ≥ 40–100 mJ/cm²) to inactivate coliforms & pathogens before discharge/reuse.",
        vi: "Bố trí vách ngăn zích-zắc đảm bảo thời gian tiếp xúc (≥ 30 phút ở Q_max với NaOCl, hoặc UV ≥ 40–100 mJ/cm²) nhằm diệt Coliform đạt chuẩn xả thải/tái sử dụng.",
        es: "Bafles serpentinos garantizan ≥ 30 min de contacto a Q_max (NaOCl) o dosis UV ≥ 40–100 mJ/cm² para eliminar coliformes y patógenos.",
        ja: "迂流バッフルでピーク時30分以上の接触時間（次亜塩素酸）またはUV照射を確保し、大腸菌群を確実に不活化します。",
        zh: "折流隔墙保证峰值流量下 ≥ 30 min 接触时间（次氯酸钠）或 UV 剂量 ≥ 40–100 mJ/cm²，确保粪大肠菌群达标。",
        ar: "يوفّر زمن تلامس عبر حواجز متعرجة (≥ 30 دقيقة عند Q_peak لـ NaOCl، أو UV بطول 254 nm ≥ 40–100 mJ/cm²) لتعطيل القولونيات والممرضات قبل التصريف أو إعادة الاستخدام.",
      },
      badge: "CT ≥ 30 min @ Q_peak · UV / NaOCl",
    },
    {
      id: "sludge_holding",
      match: /(?:TK-10|SLUDGE HOLD|BỂ CHỨA BÙN|THICKENER|NÉN BÙN|ESPESADOR|汚泥貯留|贮泥池|浓缩池)/i,
      titles: {
        en: "Sludge Holding & Thickening Tank (TK-10)",
        vi: "Bể chứa & nén bùn (TK-10)",
        es: "Tanque espesador y retención de lodos (TK-10)",
        ja: "汚泥濃縮・貯留槽（TK-10）",
        zh: "污泥浓缩与贮泥池（TK-10）",
        ar: "خزان تجميع وتكثيف الحمأة (TK-10)",
      },
      facts: {
        en: "Concentrates waste sludge from ~0.8–1% to 2.5–3.5% DS (cutting volume by ~65%) before pumping to the dewatering press; supernatant returns to the EQ tank.",
        vi: "Nén bùn dư từ ~0,8–1% lên 2,5–3,5% chất khô (giảm ~65% thể tích bơm ép) trước khi đưa lên máy ép bùn; nước tách bùn hồi về bể điều hòa.",
        es: "Espesa el lodo purgado de ~1% a 2,5–3,5% MS (reduciendo ~65% el volumen) antes de la deshidratación; el sobrenadante retorna a ecualización.",
        ja: "余剰汚泥を約1%から2.5〜3.5% DSへ濃縮（容積約65%削減）してから脱水機へ送泥し、上澄水は調整槽へ返送します。",
        zh: "将剩余污泥由约 1% 浓缩至 2.5–3.5% 含固率（体积缩减约 65%）后再送入脱水机，上清液回流至调节池。",
        ar: "يرفع تركيز الحمأة الفائضة من ~0.8–1% إلى 2.5–3.5% DS (مقلّلاً الحجم بنحو 65%) قبل الضخ إلى مكبس التجفيف؛ ويعود الرائق إلى حوض EQ.",
      },
      badge: "1% → 3% DS · −65% Sludge Volume",
    },
    {
      id: "control_room",
      match: /(?:CONTROL ROOM|DEWATERING HOUSE|BLOWER HOUSE|PHÒNG ĐIỀU KHIỂN|NHÀ ĐIỀU HÀNH|SALA DE CONTROL|管理棟|控制室)/i,
      titles: {
        en: "Above-Deck Control, Blower & Dewatering House",
        vi: "Nhà điều hành, máy thổi khí & ép bùn trên sàn",
        es: "Sala de control, sopladores y deshidratación",
        ja: "上部管理室・ブロワ室・脱水機室",
        zh: "池顶控制室、鼓风机与脱水机房",
        ar: "غرفة التحكم والنوافيخ والتجفيف العلوية",
      },
      facts: {
        en: "Mounted directly on the +0.30 m reinforced concrete top slab to save footprint: houses 2W+1S blowers, MCC/PLC panel, chemical dosing skids, and sludge dewatering.",
        vi: "Bố trí ngay trên sàn nắp bê tông cốt thép cao độ +0,30 m để tối ưu diện tích đất: đặt máy thổi khí 2C+1D, tủ điện PLC/MCC, cụm bơm định lượng và máy ép bùn.",
        es: "Ubicada sobre la losa superior (+0,30 m) para ahorrar terreno: aloja sopladores 2Op+1Res, tablero PLC/MCC, dosificación química y deshidratación.",
        ja: "躯体上部スラブ（+0.30 m）上に集約配置し省スペース化を実現。ブロワ（常用2・予備1）、PLC制御盤、薬注・脱水設備を収容します。",
        zh: "建于地下池体顶板（+0.30 m）上方集约省地，集中布置 2用1备鼓风机、PLC/MCC 控电柜、加药系统与污泥脱水机。",
        ar: "تُنشأ مباشرةً فوق البلاطة الخرسانية المسلحة على منسوب +0.30 m لتوفير المساحة: تضم نوافيخ 2W+1S، ولوحة PLC/MCC، ووحدات الجرعات الكيميائية، وتجفيف الحمأة.",
      },
      badge: "+0.30 m Deck · 2W+1S Blowers + PLC",
    },
    {
      id: "anoxic_zone",
      match: /(?:ANOXIC|TK-04|THIẾU KHÍ|ANÓXICO|ANÓXICA|無酸素|缺氧|DENITRIFICATION|KHỬ NITRAT)/i,
      titles: {
        en: "Anoxic Zone (Denitrification)",
        vi: "Bể Thiếu khí (Anoxic · Khử nitrat)",
        es: "Zona anóxica (desnitrificación)",
        ja: "無酸素槽（脱窒ゾーン）",
        zh: "缺氧池（反硝化区）",
        ar: "منطقة نقص الأكسجين (نزع النترجة)",
      },
      facts: {
        en: "Zero air bubbles (DO < 0.5 mg/L, ORP −50 to +50 mV), mixed gently by submersible mixers. Bacteria breathe bound O₂ in NO₃⁻, converting it to harmless N₂ gas.",
        vi: "Không sục khí (DO < 0,5 mg/L, ORP −50 đến +50 mV), chỉ khuấy trộn chìm. Vi khuẩn dùng oxy liên kết trong NO₃⁻ để chuyển thành khí N₂ vô hại.",
        es: "Sin aireación (DO < 0,5 mg/L, ORP −50 a +50 mV), solo agitación sumergible. Las bacterias reducen NO₃⁻ a gas N₂ aprovechando el carbono del influente.",
        ja: "曝気なし（DO < 0.5 mg/L、ORP −50〜+50 mV）で水中攪拌のみ実施。NO₃⁻中の結合酸素を呼吸し、無害なN₂ガスへ還元します。",
        zh: "不曝气仅设潜水搅拌（DO < 0.5 mg/L，ORP −50 至 +50 mV），反硝化菌利用 NO₃⁻ 中的结合态氧将硝态氮还原为 N₂。",
        ar: "تخلو من فقاعات الهواء (DO < 0.5 mg/L، وORP بين −50 و+50 mV) وتُخلط برفق بخلاطات غاطسة. تتنفس البكتيريا الأكسجين المرتبط في NO₃⁻ محوّلةً إياه إلى غاز N₂ غير ضار.",
      },
      badge: "DO < 0.5 mg/L · ORP −50~+50 mV",
    },
    {
      id: "anaerobic_zone",
      match: /(?:ANAEROBIC|KỴ KHÍ|ANAEROBIO|ANAEROBIA|嫌気|厌氧|UASB)/i,
      titles: {
        en: "Anaerobic Zone / UASB Reactor",
        vi: "Bể Kỵ khí (Anaerobic / UASB)",
        es: "Zona anaerobia / reactor UASB",
        ja: "嫌気槽 / UASB反応槽",
        zh: "厌氧区 / UASB 反应器",
        ar: "المنطقة اللاهوائية / مفاعل UASB",
      },
      facts: {
        en: "Zero O₂ and zero NO₃⁻ (ORP < −250 mV). Converts high-strength COD into CH₄ biogas with ~80–90% less sludge, or drives Bio-P release in EBPR.",
        vi: "Tuyệt đối không có O₂ và NO₃⁻ (ORP < −250 mV). Phân hủy COD tải cao thành khí sinh học CH₄ (ít bùn dư hơn 80–90%) hoặc giải phóng P sinh học.",
        es: "Sin O₂ ni NO₃⁻ (ORP < −250 mV). Transforma COD concentrada en biogás CH₄ generando 80–90% menos lodo, o libera fósforo en EBPR.",
        ja: "O₂もNO₃⁻もない完全嫌気環境（ORP < −250 mV）。高濃度CODをCH₄バイオガスへ転換し、余剰汚泥を80〜90%削減します。",
        zh: "无 O₂ 且无 NO₃⁻（ORP < −250 mV），将高浓度 COD 转化为 CH₄ 沼气并减少 80–90% 剩余污泥，或实现生物释磷。",
        ar: "انعدام تام لـ O₂ وNO₃⁻ (ORP < −250 mV). تحوّل أحمال COD العالية إلى غاز حيوي CH₄ بحمأة أقل بنحو 80–90%، أو تحفّز تحرير الفوسفور الحيوي في EBPR.",
      },
      badge: "Zero O₂/NO₃⁻ · ORP < −250 mV",
    },
    {
      id: "mbr_membrane",
      match: /(?:MBR|HOLLOW FIBER|MÀNG SỢI RỖNG|MÀNG LỌC|SCOUR AIR|THỔI RỬA MÀNG|TMP|LMH|PERMEATE|MEMBRANA|中空糸膜|膜擦洗)/i,
      titles: {
        en: "MBR Membrane Module (0.04 μm)",
        vi: "Cụm màng MBR (0,04 μm) & khí thổi rửa",
        es: "Módulo de membrana MBR (0,04 μm)",
        ja: "MBR膜モジュール（0.04 μm）",
        zh: "MBR 膜组件（0.04 μm）",
        ar: "وحدة أغشية MBR (0.04 μm)",
      },
      facts: {
        en: "0.04 μm ultrafiltration fibers operate at 8,000–12,000 mg/L MLSS, eliminating the secondary clarifier. Watch flux (15–22 LMH) and TMP fouling rise.",
        vi: "Màng sợi rỗng 0,04 μm vận hành ở MLSS 8.000–12.000 mg/L, thay thế hoàn toàn bể lắng II. Cần giữ thông lượng 15–22 LMH và kiểm soát áp suất TMP.",
        es: "Fibras huecas de 0,04 μm operando a 8.000–12.000 mg/L de MLSS sin clarificador secundario. Controlar flujo (15–22 LMH) y TMP.",
        ja: "0.04 μm中空糸膜によりMLSS 8,000〜12,000 mg/Lで最終沈殿池を省略。透過流束15〜22 LMHとTMP上昇管理が鍵です。",
        zh: "0.04 μm 中空纤维膜在 MLSS 8,000–12,000 mg/L 下替代二沉池，需严控通量（15–22 LMH）、跨膜压差 TMP 与膜擦洗曝气。",
        ar: "تعمل ألياف الترشيح الفائق 0.04 μm عند MLSS بين 8,000 و12,000 mg/L، مستغنيةً عن حوض الترسيب الثانوي. راقب التدفق النوعي (15–22 LMH) وارتفاع TMP نتيجة الانسداد.",
      },
      badge: "0.04 μm · 15–22 LMH · MLSS 10 g/L",
    },
    {
      id: "daf_flotation",
      match: /(?:DAF|MICROBUBBLE|VI BỌT|TUYỂN NỔI|SATURATOR|BỒN BÃO HÒA|FLOAT|FLOTACIÓN|加圧浮上|溶气气浮)/i,
      titles: {
        en: "Dissolved Air Flotation (5-Bar DAF)",
        vi: "Bể tuyển nổi áp lực DAF (5 bar)",
        es: "Flotación por aire disuelto (DAF 5 bar)",
        ja: "加圧浮上分離装置（5 bar DAF）",
        zh: "溶气气浮池（5 bar DAF）",
        ar: "التعويم بالهواء المذاب (DAF بضغط 5 bar)",
      },
      facts: {
        en: "Pressurized recycle water (4–6 bar) releases 30–60 μm microbubbles that attach to FOG & light flocs, lifting them into a surface float blanket.",
        vi: "Nước tuần hoàn bão hòa khí ở 4–6 bar giải phóng vi bọt 30–60 μm bám vào dầu mỡ/bông cặn nhẹ, kéo nổi lên mặt để gạt bọt váng.",
        es: "El agua presurizada (4–6 bar) libera microburbujas de 30–60 μm que arrastran aceites, grasas y flóculos ligeros hacia la superficie.",
        ja: "4〜6 bar加圧循環水から30〜60 μmの微細気泡を発生させ、油脂や軽量フロックを浮上分離します。",
        zh: "4–6 bar 溶气回流水释放 30–60 μm 微气泡，黏附油脂及轻质絮体上浮形成浮渣层去除。",
        ar: "يطلق الماء المعاد المضغوط (4–6 bar) فقاعات دقيقة بقطر 30–60 μm تلتصق بالزيوت والشحوم (FOG) والندف الخفيفة رافعةً إياها إلى طبقة طفو سطحية.",
      },
      badge: "4–6 bar · 30–60 μm microbubbles",
    },
    {
      id: "clarifier",
      match: /(?:CLARIFIER|TK-06|SETTLING|BỂ LẮNG|HOPPER|HỐ THU BÙN|SVI|RAS|SLUDGE BLANKET|CLARIFICADOR|沈殿池|二沉池|沉淀池)/i,
      titles: {
        en: "Secondary Clarifier & Sludge Settling",
        vi: "Bể lắng thứ cấp & cơ chế lắng bùn",
        es: "Clarificador secundario y sedimentación",
        ja: "最終沈殿池・汚泥沈降ゾーン",
        zh: "二沉池与污泥沉淀区",
        ar: "حوض الترسيب الثانوي وترسب الحمأة",
      },
      facts: {
        en: "Separates activated sludge flocs by gravity (SOR 16–28 m³/m²·d). High SVI (>150 mL/g) or rising N₂ gas bubbles causes sludge washout over the weir.",
        vi: "Tách bông bùn hoạt tính theo trọng lực (tải trọng bề mặt 16–28 m³/m²·ngày). SVI > 150 mL/g hoặc bùn nổi khử nitrat sẽ kéo TSS trôi qua máng răng cưa.",
        es: "Separa los flóculos por gravedad (carga superficial 16–28 m³/m²·d). Un SVI > 150 mL/g o desnitrificación en fondo provoca arrastre de sólidos.",
        ja: "重力沈降で活性汚泥を分離（水面積負荷16〜28 m³/m²·d）。SVI > 150 mL/gや脱窒浮上はSS流出の原因になります。",
        zh: "靠重力完成泥水分离（表面负荷 16–28 m³/m²·d）；SVI > 150 mL/g 或池底反硝化产气会导致浮泥跑泥。",
        ar: "يفصل ندف الحمأة المنشطة بالجاذبية (معدل تحميل سطحي SOR بين 16 و28 m³/m²·d). يؤدي ارتفاع SVI (>150 mL/g) أو صعود فقاعات N₂ إلى انجراف الحمأة فوق الهدّار.",
      },
      badge: "SOR 16–28 m³/m²·d · SVI < 150 mL/g",
    },
    {
      id: "cooling_tower",
      match: /(?:COOLING TOWER|THÁP GIẢI NHIỆT|COC|BLOWDOWN|XẢ ĐÁY|SIO₂|SILICA|LSI|TORRE DE ENFRIAMIENTO|冷却塔|冷却塔|浓缩倍数)/i,
      titles: {
        en: "Cooling Tower Reuse & COC Chemistry",
        vi: "Tháp giải nhiệt & hóa học hệ số cô đặc (COC)",
        es: "Torre de enfriamiento y ciclos (COC)",
        ja: "冷却塔再利用と濃縮倍数（COC）",
        zh: "冷却塔再生水与浓缩倍数（COC）",
        ar: "إعادة الاستخدام بأبراج التبريد وكيمياء COC",
      },
      facts: {
        en: "Pure water evaporates while salts concentrate by COC. Keep basin SiO₂ < 150 mg/L and CaCO₃ LSI controlled via split-stream RO or blowdown.",
        vi: "Nước tinh khiết bay hơi còn muối khoáng cô đặc theo hệ số COC. Cần giữ SiO₂ < 150 mg/L và kiểm soát chỉ số LSI bằng RO nhánh phụ hoặc xả đáy.",
        es: "Al evaporarse agua pura, las sales se concentran según el COC. Controlar SiO₂ < 150 mg/L e índice LSI mediante RO parcial o purga.",
        ja: "純水蒸発により塩類がCOC倍に濃縮します。RO分流処理やブロー管理でSiO₂ < 150 mg/LとLSIを制御します。",
        zh: "纯水蒸发使盐分按浓缩倍数 COC 富集，需通过旁流 RO 或排污将 SiO₂ 控制在 150 mg/L 以下并防止结垢。",
        ar: "يتبخر الماء النقي بينما تتركز الأملاح وفق معامل التركيز COC. حافظ على SiO₂ < 150 mg/L وتحكم في مؤشر لانجليه LSI لـ CaCO₃ عبر RO جزئي أو التصريف الدوري.",
      },
      badge: "SiO₂ < 150 mg/L · ASHRAE / Title 22",
    },
    {
      id: "ro_uf",
      match: /(?:REVERSE OSMOSIS|SPLIT RO|\bRO\b|\bUF\b|NEWater|UV \+ H₂O₂|AOP|OSMOSIS|逆浸透|反渗透|超滤)/i,
      titles: {
        en: "Multi-Barrier Reuse (UF + RO + UV-AOP)",
        vi: "Đa rào cản tái sử dụng (UF + RO + UV-AOP)",
        es: "Reúso multibarrera (UF + RO + UV-AOP)",
        ja: "多重バリア再生処理（UF + RO + UV-AOP）",
        zh: "多屏障再生工艺（UF + RO + UV-AOP）",
        ar: "إعادة الاستخدام متعدد الحواجز (UF + RO + UV-AOP)",
      },
      facts: {
        en: "UF removes particles & bacteria (0.02 μm), RO strips dissolved ions/TDS & viruses, and UV + H₂O₂ AOP destroys trace micropollutants.",
        vi: "UF loại cặn mịn & vi khuẩn (0,02 μm), RO tách muối hòa tan/TDS & virus, còn UV + H₂O₂ (AOP) phá hủy vi chất hữu cơ vết.",
        es: "La UF retiene coloides y bacterias (0,02 μm), la RO elimina sales/TDS y virus, y UV + H₂O₂ destruye microcontaminantes.",
        ja: "UFで微粒子・細菌を除去し、ROで溶解塩類とウイルスを阻止、さらにUV+H₂O₂で微量有機物を分解します。",
        zh: "UF 截留胶体与细菌（0.02 μm），RO 脱除溶解盐/TDS 与病毒，UV+H₂O₂ 高级氧化彻底降解微量污染物。",
        ar: "يزيل UF الجسيمات والبكتيريا (0.02 μm)، وينزع RO الأملاح الذائبة/TDS والفيروسات، بينما تدمر أكسدة UV + H₂O₂ AOP الملوثات الدقيقة الأثرية.",
      },
      badge: "UF → RO → UV 254 nm + H₂O₂",
    },
    {
      id: "alkalinity",
      match: /(?:ALKALINITY|ĐỘ KIỀM|KIỀM|CACO₃|PH DROP|NITRIFICATION|NITRAT HÓA|ALCALINIDAD|アルカリ度|碱度)/i,
      titles: {
        en: "Alkalinity & 7.14 Nitrification Rule",
        vi: "Độ kiềm & quy tắc 7,14 trong nitrat hóa",
        es: "Alcalinidad y regla 7,14 de nitrificación",
        ja: "アルカリ度と硝化7.14則",
        zh: "碱度与硝化 7.14 消耗法则",
        ar: "القلوية وقاعدة النترجة 7.14",
      },
      facts: {
        en: "Nitrifying 1 mg/L NH₄⁺-N destroys 7.14 mg/L alkalinity as CaCO₃. Keep ≥ 50–80 mg/L residual alkalinity so pH never crashes below 6.8.",
        vi: "Nitrat hóa 1 mg/L NH₄⁺-N tiêu thụ 7,14 mg/L độ kiềm (CaCO₃). Luôn giữ kiềm dư ≥ 50–80 mg/L để tránh tụt pH dưới 6,8 làm chết vi khuẩn nitrat.",
        es: "Nitrificar 1 mg/L de NH₄⁺-N consume 7,14 mg/L de alcalinidad (CaCO₃). Mantener ≥ 50–80 mg/L residuales evita la caída de pH.",
        ja: "NH₄⁺-N 1 mg/Lの硝化でアルカリ度7.14 mg/L（CaCO₃換算）が消費されます。残留50〜80 mg/L以上でpH低下を防ぎます。",
        zh: "每硝化 1 mg/L NH₄⁺-N 消耗 7.14 mg/L 碱度（以 CaCO₃ 计），须保证出水剩余碱度 ≥ 50–80 mg/L 防止 pH 崩塌。",
        ar: "تستهلك نترجة 1 mg/L من NH₄⁺-N نحو 7.14 mg/L من القلوية كـ CaCO₃. حافظ على قلوية متبقية ≥ 50–80 mg/L كي لا ينهار الـ pH دون 6.8.",
      },
      badge: "7.14 mg CaCO₃ / mg NH₄⁺-N",
    },
    {
      id: "blower_vfd",
      match: /(?:BLOWER|VFD|THỔI KHÍ|AFFINITY|ĐỒNG DẠNG|ROOTS|SOPLADOR|ブロワ|鼓风机)/i,
      titles: {
        en: "Aeration Blower & VFD Energy Physics",
        vi: "Máy thổi khí & biến tần VFD",
        es: "Soplador de aireación y variador VFD",
        ja: "曝気ブロワとVFD省エネ特性",
        zh: "曝气鼓风机与变频 VFD 能耗",
        ar: "نافخ التهوية وفيزياء طاقة VFD",
      },
      facts: {
        en: "Aeration consumes 50–65% of plant power. Against static water head, VFD savings are real (~30–45%) but less than the pure cubic fan law because backpressure stays fixed.",
        vi: "Sục khí chiếm 50–65% điện năng trạm. Do còn cột áp tĩnh mực nước bể, biến tần VFD tiết kiệm thực ~30–45% chứ không theo định luật lập phương thuần túy.",
        es: "La aireación consume 50–65% de la energía. Con carga estática fija del tanque, el VFD ahorra ~30–45%, menos que la ley cúbica ideal.",
        ja: "曝気動力は処理場電力の50〜65%を占めます。水深による静圧があるため、VFD節電率は単純3乗則より小さく実測約30〜45%です。",
        zh: "曝气耗电占全厂 50–65%；因存在固定水深静压，变频实际节电约 30–45%，低于理想三次方风机定律。",
        ar: "تستهلك التهوية 50–65% من طاقة المحطة. مقابل عمود الماء الساكن، يحقق VFD وفراً حقيقياً (~30–45%) لكنه أقل من قانون المراوح التكعيبي الصرف لثبات الضغط العكسي.",
      },
      badge: "50–65% WWTP Energy · Static Head Trap",
    },
    {
      id: "grit_vortex",
      match: /(?:GRIT|TÁCH CÁT|XOÁY|VORTEX|VẬN TỐC|DESARENADOR|沈砂池|旋流沉砂)/i,
      titles: {
        en: "Vortex Grit Chamber (0.3 m/s Rule)",
        vi: "Bể tách cát dòng xoáy (quy tắc 0,3 m/s)",
        es: "Desarenador de vórtice (regla 0,3 m/s)",
        ja: "渦流式沈砂池（0.3 m/sの原則）",
        zh: "旋流沉砂池（0.3 m/s 流速法则）",
        ar: "حوض إزالة الرمال الدوامي (قاعدة 0.3 m/s)",
      },
      facts: {
        en: "Maintains ~0.3 m/s tangential velocity so dense sand (SG 2.65) drops into the grit hopper while lighter organic solids (SG 1.05) stay suspended.",
        vi: "Giữ vận tốc dòng ~0,3 m/s để hạt cát nặng (SG 2,65) lắng vào phễu thu, còn chất hữu cơ nhẹ (SG 1,05) tiếp tục trôi sang bể sinh học.",
        es: "Mantiene ~0,3 m/s para sedimentar arenas densas (GE 2,65) mientras los sólidos orgánicos ligeros (GE 1,05) siguen al tratamiento biológico.",
        ja: "流速約0.3 m/sを保ち、比重2.65の砂のみを沈降させ、軽い有機物（比重1.05）は後段へ通過させます。",
        zh: "控制流速约 0.3 m/s，使重质无机砂粒（比重 2.65）沉降，而轻质有机物（比重 1.05）保持悬浮进入生化段。",
        ar: "يحافظ على سرعة مماسية ~0.3 m/s لترسيب الرمل الكثيف (الوزن النوعي SG = 2.65) في قمع الرمال مع إبقاء المواد العضوية الأخف (SG = 1.05) معلّقة.",
      },
      badge: "v ≈ 0.3 m/s · Sand SG 2.65 vs Org 1.05",
    },
    {
      id: "h2s_corrosion",
      match: /(?:H₂S|H2S|CROWN CORROSION|ĂN MÒN|THIOBACILLUS|SULFATE|SO₄|CORROSIÓN|硫化水素|硫化氢腐蚀)/i,
      titles: {
        en: "H₂S Biogenic Concrete Corrosion",
        vi: "Ăn mòn đỉnh cống do khí H₂S & axit H₂SO₄",
        es: "Corrosión biogénica por H₂S",
        ja: "H₂Sによる下水道管頂腐食",
        zh: "下水道 H₂S 生物硫酸腐蚀",
        ar: "التآكل الخرساني الحيوي بغاز H₂S",
      },
      facts: {
        en: "Anaerobic slime converts SO₄²⁻ → H₂S gas, which rises to the pipe crown where Thiobacillus bacteria oxidize it into pH < 2 sulfuric acid (H₂SO₄).",
        vi: "Màng sinh học kỵ khí khử SO₄²⁻ → khí H₂S bay lên vòm cống, nơi vi khuẩn Thiobacillus oxy hóa thành axit H₂SO₄ (pH < 2) phá hủy bê tông.",
        es: "La biopelícula anaerobia genera H₂S; en la clave del tubo, bacterias Thiobacillus lo oxidan a H₂SO₄ (pH < 2) destruyendo el hormigón.",
        ja: "嫌気性スライムで発生したH₂Sが管頂で硫黄酸化細菌によりpH 2未満の硫酸となり、コンクリートを急速に腐食させます。",
        zh: "厌氧生物膜还原 SO₄²⁻ 产生 H₂S 气体，在管顶被硫氧化菌转化为 pH < 2 的硫酸腐蚀混凝土。",
        ar: "يحوّل الغشاء الحيوي اللاهوائي SO₄²⁻ → غاز H₂S، الذي يصعد إلى تاج الأنبوب حيث تؤكسده بكتيريا Thiobacillus إلى حمض الكبريتيك (H₂SO₄) بـ pH < 2.",
      },
      badge: "H₂S → H₂SO₄ (pH < 2) at Pipe Crown",
    },
    {
      id: "dewatering",
      match: /(?:DEWATER|ÉP BÙN|POLYMER|CAKE|ĐỘ KHÔ|BELT|FILTRATE|DESHIDRATACIÓN|脱水|污泥脱水)/i,
      titles: {
        en: "Sludge Dewatering & Polymer Conditioning",
        vi: "Ép tách nước bùn & keo tụ polymer",
        es: "Deshidratación de lodos y polímero",
        ja: "汚泥脱水と高分子凝集剤調質",
        zh: "污泥脱水与絮凝调理",
        ar: "تجفيف الحمأة والتكييف بالبوليمر",
      },
      facts: {
        en: "Doubling cake dryness from 10% to 20% DS cuts wet sludge haulage volume in half. Watch hidden filtrate recycle load returning to the EQ tank!",
        vi: "Tăng độ khô bánh bùn từ 10% lên 20% DS giảm một nửa khối lượng bùn phải vận chuyển. Đừng quên tải ô nhiễm từ nước tách bùn hồi về bể điều hòa!",
        es: "Duplicar la sequedad de 10% a 20% MS reduce a la mitad el volumen a transportar. Vigilar la carga del filtrado recirculado a cabecera.",
        ja: "ケーキ含水率を90%→80%（DS 10→20%）に改善するだけで搬出量は半減します。脱離液の返流負荷にも要注意です。",
        zh: "泥饼含固率从 10% 提到 20% 可使外运湿泥体积减半；同时需计入滤液回流至调节池的隐藏负荷。",
        ar: "مضاعفة جفاف الكعكة من 10% إلى 20% DS تقلص حجم نقل الحمأة الرطبة إلى النصف. انتبه لحمل راشح المكبس الخفي العائد إلى حوض EQ!",
      },
      badge: "10% → 20% DS = −50% Haul Volume",
    },
    {
      id: "buoyancy",
      match: /(?:BUOYANCY|UPLIFT|ĐẨY NỔI|ÁP LỰC ĐẨY NỔI|SUBPRESIÓN|浮力|抗浮)/i,
      titles: {
        en: "Empty-Tank Hydrostatic Uplift (Archimedes)",
        vi: "Áp lực đẩy nổi thủy tĩnh khi rút cạn bể",
        es: "Subpresión hidrostática en tanque vacío",
        ja: "空槽時の地下水揚圧力（浮き上がり）",
        zh: "空池地下水浮力与抗浮验算",
        ar: "الرفع الهيدروستاتيكي للخزان الفارغ (أرخميدس)",
      },
      facts: {
        en: "An empty buried tank displaces groundwater with uplift force Fb = γ·V. Always verify Factor of Safety FS ≥ 1.15–1.25 with dead weight, tension piles, or pressure relief valves.",
        vi: "Bể ngầm khi hút cạn chịu lực đẩy nổi Fb = γ·V từ nước ngầm. Bắt buộc kiểm tra hệ số an toàn chống đẩy nổi FS ≥ 1,15–1,25 (đối trọng, cọc neo hoặc van giảm áp).",
        es: "Un tanque enterrado vacío sufre empuje Fb = γ·V del nivel freático. Verificar siempre FS ≥ 1,15–1,25 con peso propio, pilotes o válvulas de alivio.",
        ja: "地下水位が高い場所で槽を空にすると揚圧力Fb = γ·Vが働きます。自重・アンカー杭・逃がし弁で安全率FS ≥ 1.15〜1.25を確保します。",
        zh: "埋地水池放空检修时承受地下水浮力 Fb = γ·V，须验算抗浮安全系数 FS ≥ 1.15–1.25（配重、抗拔桩或泄压阀）。",
        ar: "يزيح الخزان المدفون الفارغ المياه الجوفية بقوة رفع Fb = γ·V. تحقق دائماً من معامل الأمان FS ≥ 1.15–1.25 بالوزن الميت أو أوتاد الشد أو صمامات تنفيس الضغط.",
      },
      badge: "Fb = γ·V · Target FS ≥ 1.20",
    },
    {
      id: "septic_slots",
      match: /(?:SEPTIC|TỰ HOẠI|SUBMERGED|BAFFLE|VÁCH NGĂN|SCUM|VÁNG NỔI|FOSA SÉPTICA|浄化槽|化粪池)/i,
      titles: {
        en: "Submerged Slots & Baffle Walls",
        vi: "Lỗ thông đáy ngập nước & vách ngăn bể tự hoại",
        es: "Aberturas sumergidas y tabiques deflectores",
        ja: "水中連通口と仕切り壁（腐敗槽）",
        zh: "潜孔过水口与隔墙挡板",
        ar: "الفتحات المغمورة والجدران الحاجزة",
      },
      facts: {
        en: "Submerged slots at mid-depth draw only clarified middle-zone water — blocking floating scum at the top and settled sludge at the bottom from short-circuiting.",
        vi: "Lỗ thông bố trí ngập ở vùng nước trong giữa bể giúp chặn lớp váng nổi phía trên và lớp bùn lắng phía dưới không bị cuốn tắt sang ngăn sau.",
        es: "Las aberturas sumergidas a media altura toman agua clarificada y evitan el cortocircuito de natas superficiales y lodos decantados.",
        ja: "中層部に設けた潜り開口により、表層スカムと底部汚泥の短絡流出を防ぎ、澄明な中間水のみを次室へ送ります。",
        zh: "中层潜孔仅抽取中部澄清水层，有效阻隔表层浮渣与底部沉泥短流进入下一格室。",
        ar: "تسحب الفتحات المغمورة عند منتصف العمق الماء الرائق من المنطقة الوسطى فقط، مانعةً الخبث الطافي بالأعلى والحمأة المترسبة بالأسفل من القصر الهيدروليكي.",
      },
      badge: "Mid-Depth Flow · Traps Scum & Sludge",
    },
    {
      id: "egg_sewer",
      match: /(?:EGG|HÌNH TRỨNG|SELF-CLEANSING|TỰ LÀM SẠCH|TRICKLE|OVOIDE|卵形管|蛋形管道)/i,
      titles: {
        en: "Egg-Shaped Sewer Hydraulics",
        vi: "Thủy lực cống hình trứng (vận tốc tự làm sạch)",
        es: "Hidráulica de colector ovoide",
        ja: "卵形下水道管の水理特性",
        zh: "蛋形下水道水力特性",
        ar: "هيدروليكا المجاري بيضوية المقطع",
      },
      facts: {
        en: "Narrow invert concentrates dry-weather 3 AM trickle depth to keep hydraulic radius high and velocity ≥ 0.7 m/s, preventing grit & H₂S buildup.",
        vi: "Đáy cống thu hẹp giúp nâng chiều sâu dòng chảy giờ thấp điểm 3h sáng, giữ bán kính thủy lực và vận tốc ≥ 0,7 m/s để chống lắng cát và phát sinh H₂S.",
        es: "La solera estrecha concentra el caudal mínimo nocturno para mantener v ≥ 0,7 m/s y evitar sedimentación de arenas y generación de H₂S.",
        ja: "狭い管底により夜間最小流量時でも水深と掃流流速（≥ 0.7 m/s）を維持し、堆積とH₂S発生を防ぎます。",
        zh: "窄底断面在凌晨低流量时抬高水深、维持不淤流速 ≥ 0.7 m/s，防止淤砂与 H₂S 滋生。",
        ar: "يركّز القاع الضيق تدفق الجفاف الضئيل فجراً للحفاظ على نصف قطر هيدروليكي مرتفع وسرعة ≥ 0.7 m/s، ما يمنع ترسب الرمال وتراكم H₂S.",
      },
      badge: "Dry-Weather v ≥ 0.70 m/s",
    },
    {
      id: "hydraulic_profile",
      match: /(?:HYDRAULIC|THỦY LỰC|WEIR|ĐẬP TRÀN|HEAD LOSS|TỔN THẤT CỘT ÁP|PERFIL HIDRÁULICO|水理縦断|水力高程)/i,
      titles: {
        en: "Plant Hydraulic Profile & Head Loss",
        vi: "Đường mặt nước thủy lực & tổn thất cột áp",
        es: "Perfil hidráulico y pérdida de carga",
        ja: "処理場水理縦断図と損失水頭",
        zh: "污水厂水力高程与水头损失",
        ar: "القطاع الهيدروليكي للمحطة وفواقد الضغط",
      },
      facts: {
        en: "Gravity flow through the plant is computed BACKWARDS from the receiving water flood level, adding weir & pipe head losses at Q_peak so tanks never flood.",
        vi: "Tính thủy lực chảy tự chảy luôn đi NGƯỢC từ mực nước lũ nguồn tiếp nhận cộng dồn tổn thất qua đập tràn và ống ở Q_max để đảm bảo không ngập tràn ngược.",
        es: "El perfil por gravedad se calcula hacia atrás desde el nivel de crecida del cauce receptor sumando pérdidas a caudal punta Q_max.",
        ja: "自然流下の水理計算は放流先高水位から上流へ逆算し、時間最大流量時の越流・配管損失を積み上げて溢水を防ぎます。",
        zh: "重力流水力高程须从受纳水体洪水位自下游向上游倒推，叠加峰值流量下的堰口与管道损失防止淹没。",
        ar: "يُحسب الجريان بالجاذبية عبر المحطة عكسياً من منسوب فيضان المجرى المستقبِل، مع إضافة فواقد الهدّارات والأنابيب عند Q_peak كي لا تفيض الأحواض.",
      },
      badge: "Back-Calculate from Flood Level @ Q_peak",
    },
  ];

  function matchConcept(text) {
    if (!text) return null;
    const s = String(text).trim();
    if (!s) return null;
    for (const c of CONCEPTS) {
      if (c.match.test(s)) return c;
    }
    return null;
  }

  // Lab-specific geometric zones when tapping open tank background (not directly on a text label)
  function detectGeometricZone(nx, ny, canvas) {
    if (FILE === "oxygen_zones_triad.html") {
      const portrait = (canvas.height > canvas.width * 1.05) || (window.innerWidth < 700 && window.innerHeight > window.innerWidth);
      const axis = portrait ? ny : nx;
      if (axis < 0.34) return CONCEPTS.find((c) => c.id === "aerobic_zone");
      if (axis < 0.67) return CONCEPTS.find((c) => c.id === "anoxic_zone");
      return CONCEPTS.find((c) => c.id === "anaerobic_zone");
    }
    return null;
  }

  function findPrimaryCanvas() {
    const preferred =
      document.querySelector("canvas#sim") ||
      document.querySelector("canvas#simCanvas") ||
      document.querySelector("canvas#bpCanvas");
    if (preferred) return preferred;
    const list = Array.from(document.querySelectorAll("canvas")).filter((c) => c.id !== "chartCanvas");
    if (!list.length) return null;
    list.sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight);
    return list[0];
  }

  const STYLE = `
    .wt-ci-host {
      position: relative !important;
      overflow: hidden !important;
      touch-action: pan-y;
    }
    .wt-ci-host.wt-ci-fs,
    .wt-ci-host:has(.wt-ci-zoomed),
    .wt-ci-host:has(.wt-ci-inspect) {
      touch-action: none;
    }
    html.wt-ci-fs-lock,
    html.wt-ci-fs-lock body {
      overflow: hidden !important;
      overscroll-behavior: none !important;
    }
    .wt-ci-host.wt-ci-fs {
      position: fixed !important;
      inset: 0 !important;
      z-index: 99980 !important;
      width: 100vw !important;
      height: 100dvh !important;
      max-width: none !important;
      max-height: none !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      border-radius: 0 !important;
      background: var(--bg, #050d17) !important;
    }
    html[data-wt-mode="light"] .wt-ci-host.wt-ci-fs {
      background: #f8fafc !important;
    }
    .wt-ci-canvas {
      transform-origin: 0 0 !important;
      will-change: transform;
      touch-action: pan-y;
    }
    .wt-ci-host.wt-ci-fs .wt-ci-canvas,
    .wt-ci-canvas.wt-ci-zoomed,
    .wt-ci-canvas.wt-ci-inspect {
      touch-action: none;
    }
    .wt-ci-canvas.wt-ci-zoomed {
      cursor: grab;
    }
    .wt-ci-canvas.wt-ci-zoomed.wt-ci-panning {
      cursor: grabbing;
    }
    .wt-ci-canvas.wt-ci-inspect {
      cursor: crosshair !important;
    }
    .wt-ci-bar {
      flex: 0 0 auto;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 5px 10px;
      background: rgba(6, 17, 31, 0.94);
      border-bottom: 1px solid rgba(56, 189, 248, 0.24);
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
      z-index: 45;
    }
    .wt-ci-bar.wt-ci-bar-fs {
      position: fixed !important;
      left: max(10px, env(safe-area-inset-left, 0px));
      right: max(10px, env(safe-area-inset-right, 0px));
      bottom: max(10px, env(safe-area-inset-bottom, 0px));
      width: auto !important;
      max-width: 560px;
      margin: 0 auto;
      z-index: 99985 !important;
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.45);
      background: rgba(6, 17, 31, 0.9);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
    }
    html[data-wt-mode="light"] .wt-ci-bar {
      background: rgba(248, 250, 252, 0.96);
      border-color: rgba(2, 132, 199, 0.22);
    }
    html[data-wt-mode="light"] .wt-ci-bar.wt-ci-bar-fs {
      background: rgba(255, 255, 255, 0.95);
      border-color: rgba(2, 132, 199, 0.36);
      box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18);
    }
    .wt-ci-zoom-grp {
      display: flex;
      align-items: center;
      gap: 5px;
      flex: 1 1 auto;
      min-width: 0;
      max-width: 240px;
    }
    .wt-ci-slider {
      flex: 1 1 60px;
      min-width: 48px;
      height: 24px;
      margin: 0;
      accent-color: #38bdf8;
      cursor: pointer;
      touch-action: pan-x;
    }
    html[data-wt-mode="light"] .wt-ci-slider {
      accent-color: #0284c7;
    }
    .wt-ci-btn {
      position: relative;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      min-width: 28px;
      min-height: 28px;
      padding: 0 8px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.28);
      background: rgba(15, 36, 61, 0.9);
      color: #e2e8f0;
      font: 700 11.5px/1 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
    }
    .wt-ci-btn:hover {
      background: rgba(2, 132, 199, 0.32);
      border-color: rgba(56, 189, 248, 0.65);
    }
    .wt-ci-btn:active { transform: scale(0.95); }
    .wt-ci-btn.wt-ci-icon {
      padding: 0;
      width: 28px;
      font-size: 15px;
    }
    .wt-ci-btn.wt-ci-active {
      background: linear-gradient(135deg, #0284c7, #10b981);
      border-color: #38bdf8;
      color: #ffffff;
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.45);
    }
    .wt-ci-btn.wt-ci-reset {
      font-size: 11px;
      padding: 0 6px;
      min-width: 38px;
      color: #7dd3fc;
    }
    .wt-ci-btn.wt-ci-fs-btn.wt-ci-fs-on {
      background: rgba(239, 68, 68, 0.2);
      border-color: rgba(248, 113, 113, 0.65);
      color: #fecaca;
    }
    html[data-wt-mode="light"] .wt-ci-btn {
      background: #ffffff;
      color: #0f172a;
      border-color: #cbd5e1;
    }
    html[data-wt-mode="light"] .wt-ci-btn:hover {
      background: #e0f2fe;
      border-color: #0284c7;
    }
    html[data-wt-mode="light"] .wt-ci-btn.wt-ci-active {
      background: linear-gradient(135deg, #0284c7, #059669);
      color: #ffffff;
      border-color: #0284c7;
    }
    html[data-wt-mode="light"] .wt-ci-btn.wt-ci-reset {
      color: #0369a1;
    }
    html[data-wt-mode="light"] .wt-ci-btn.wt-ci-fs-btn.wt-ci-fs-on {
      background: #fef2f2;
      border-color: #ef4444;
      color: #b91c1c;
    }
    @media (max-width: 420px) {
      .wt-ci-bar { padding: 4px 6px; gap: 4px; }
      .wt-ci-btn { padding: 0 6px; font-size: 11px; }
      .wt-ci-btn.wt-ci-fs-btn .wt-ci-fs-lbl { display: none; }
      .wt-ci-bar.wt-ci-bar-fs .wt-ci-fs-btn .wt-ci-fs-lbl { display: inline; }
    }
    @media (pointer: coarse) {
      .wt-ci-btn {
        min-height: 32px;
        min-width: 32px;
      }
      .wt-ci-btn.wt-ci-icon {
        width: 32px;
        font-size: 16px;
      }
    }
    .wt-ci-rot-tip {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 10px;
      background: rgba(12, 42, 74, 0.92);
      border-bottom: 1px solid rgba(56, 189, 248, 0.28);
      color: #e0f2fe;
      font: 700 11.5px/1.3 Inter, system-ui, -apple-system, sans-serif;
      flex: 0 0 auto;
    }
    .wt-ci-rot-tip.show { display: flex; }
    .wt-ci-rot-msg {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex: 1 1 auto;
    }
    .wt-ci-rot-acts {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .wt-ci-rot-btn {
      appearance: none;
      border: 1px solid rgba(56, 189, 248, 0.65);
      background: rgba(2, 132, 199, 0.34);
      color: #ffffff;
      border-radius: 7px;
      padding: 4px 9px;
      font: 800 11px/1 Inter, system-ui, sans-serif;
      cursor: pointer;
      white-space: nowrap;
    }
    .wt-ci-rot-btn:active { transform: scale(0.96); }
    .wt-ci-rot-dismiss {
      appearance: none;
      border: 0;
      background: transparent;
      color: #94a3b8;
      font: 800 14px/1 Inter, system-ui, sans-serif;
      padding: 2px 5px;
      cursor: pointer;
    }
    html[data-wt-mode="light"] .wt-ci-rot-tip {
      background: #e0f2fe;
      border-bottom-color: #7dd3fc;
      color: #0c4a6e;
    }
    html[data-wt-mode="light"] .wt-ci-rot-btn {
      background: #0284c7;
      border-color: #0369a1;
      color: #ffffff;
    }
    html[data-wt-mode="light"] .wt-ci-rot-dismiss {
      color: #475569;
    }
    .wt-ci-rot-toast {
      position: fixed;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10020;
      padding: 7px 14px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.55);
      color: #e0f2fe;
      font: 700 12px/1.3 Inter, system-ui, sans-serif;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.22s ease;
      white-space: nowrap;
      max-width: 92vw;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wt-ci-rot-toast.show { opacity: 1; }
    .wt-ci-banner {
      position: absolute;
      left: 50%;
      top: 10px;
      transform: translateX(-50%);
      z-index: 44;
      max-width: calc(100% - 20px);
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(2, 132, 199, 0.94);
      color: #ffffff;
      font: 700 11.5px/1.3 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      text-align: center;
      box-shadow: 0 6px 20px rgba(2, 132, 199, 0.42);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.18s ease;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .wt-ci-banner.show { opacity: 1; }
    .wt-ci-pulse {
      position: fixed;
      width: 28px;
      height: 28px;
      margin-left: -14px;
      margin-top: -14px;
      border-radius: 50%;
      border: 2.5px solid #38bdf8;
      background: rgba(56, 189, 248, 0.22);
      pointer-events: none;
      z-index: 99990;
      animation: wtCiPing 0.55s ease-out forwards;
    }
    @keyframes wtCiPing {
      0% { transform: scale(0.5); opacity: 1; }
      100% { transform: scale(2.1); opacity: 0; }
    }
    .wt-ci-backdrop {
      position: fixed;
      inset: 0;
      z-index: 99991;
      background: rgba(2, 6, 18, 0.52);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      display: none;
    }
    .wt-ci-backdrop.open { display: block; }
    .wt-ci-card {
      position: fixed;
      z-index: 99992;
      width: min(352px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
      max-height: min(64dvh, 470px);
      background: rgba(7, 19, 34, 0.96);
      color: #f1f5f9;
      border: 1px solid rgba(56, 189, 248, 0.55);
      border-radius: 15px;
      padding: 12px 13px;
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.58);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      font-family: "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      display: none;
      flex-direction: column;
      overflow: hidden;
    }
    .wt-ci-card.open {
      display: flex;
      animation: wtCiPop 0.16s ease-out;
    }
    .wt-ci-card.expanded {
      left: 50% !important;
      top: 50% !important;
      transform: translate(-50%, -50%) !important;
      width: min(680px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
      max-height: min(82dvh, 720px);
      padding: 16px 18px;
      border-color: rgba(56, 189, 248, 0.72);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
    }
    @keyframes wtCiPop {
      from { opacity: 0; transform: translateY(6px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    html[data-wt-mode="light"] .wt-ci-card {
      background: rgba(255, 255, 255, 0.98);
      color: #0f172a;
      border-color: rgba(2, 132, 199, 0.45);
      box-shadow: 0 18px 42px rgba(15, 23, 42, 0.22);
    }
    .wt-ci-card-head {
      flex: 0 0 auto;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .wt-ci-head-acts {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .wt-ci-card-kicker {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      color: #38bdf8;
      margin-bottom: 2px;
    }
    html[data-wt-mode="light"] .wt-ci-card-kicker { color: #0284c7; }
    .wt-ci-card-title {
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.28;
      text-wrap: balance;
    }
    .wt-ci-card.expanded .wt-ci-card-title { font-size: 17px; }
    .wt-ci-card-iconbtn {
      flex: 0 0 auto;
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid rgba(148, 163, 184, 0.28);
      background: rgba(15, 36, 61, 0.55);
      color: inherit;
      font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .wt-ci-card-iconbtn:hover {
      border-color: #38bdf8;
      background: rgba(2, 132, 199, 0.28);
    }
    html[data-wt-mode="light"] .wt-ci-card-iconbtn {
      background: #f1f5f9;
      border-color: #cbd5e1;
    }
    .wt-ci-card-scroll {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding-right: 2px;
    }
    .wt-ci-card-badge {
      display: inline-block;
      margin-bottom: 7px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(16, 185, 129, 0.42);
      color: #6ee7b7;
      font-size: 11px;
      font-weight: 700;
    }
    html[data-wt-mode="light"] .wt-ci-card-badge {
      background: #ecfdf5;
      color: #047857;
      border-color: #6ee7b7;
    }
    .wt-ci-card-fact {
      font-size: 12.5px;
      line-height: 1.48;
      color: #cbd5e1;
      margin-bottom: 9px;
      text-wrap: pretty;
    }
    .wt-ci-card.expanded .wt-ci-card-fact { font-size: 13.5px; }
    html[data-wt-mode="light"] .wt-ci-card-fact { color: #334155; }
    .wt-ci-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 9px;
    }
    .wt-ci-chip {
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.36);
      background: rgba(14, 42, 68, 0.72);
      color: #e0f2fe;
      font: 600 11.5px/1.2 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      cursor: pointer;
      transition: background 0.14s ease, border-color 0.14s ease;
    }
    .wt-ci-chip:hover,
    .wt-ci-chip.active {
      background: rgba(2, 132, 199, 0.42);
      border-color: #38bdf8;
      color: #ffffff;
    }
    html[data-wt-mode="light"] .wt-ci-chip {
      background: #f0f9ff;
      color: #0369a1;
      border-color: #7dd3fc;
    }
    html[data-wt-mode="light"] .wt-ci-chip:hover,
    html[data-wt-mode="light"] .wt-ci-chip.active {
      background: #0284c7;
      color: #ffffff;
      border-color: #0284c7;
    }
    .wt-ci-ans-wrap {
      display: none;
      margin-bottom: 9px;
      padding: 10px 11px;
      border-radius: 11px;
      background: rgba(11, 29, 51, 0.88);
      border: 1px solid rgba(56, 189, 248, 0.3);
    }
    .wt-ci-ans-wrap.show { display: block; }
    html[data-wt-mode="light"] .wt-ci-ans-wrap {
      background: #f8fafc;
      border-color: #bae6fd;
    }
    .wt-ci-ans-q {
      font-size: 11px;
      font-weight: 700;
      color: #7dd3fc;
      margin-bottom: 6px;
      line-height: 1.35;
    }
    html[data-wt-mode="light"] .wt-ci-ans-q { color: #0284c7; }
    .wt-ci-ans-body {
      font-size: 12.5px;
      line-height: 1.54;
      color: #e2e8f0;
      word-break: break-word;
    }
    .wt-ci-card.expanded .wt-ci-ans-body {
      font-size: 13.8px;
      line-height: 1.62;
    }
    html[data-wt-mode="light"] .wt-ci-ans-body { color: #1e293b; }
    .wt-ci-ans-body p { margin: 0 0 7px; }
    .wt-ci-ans-body p:last-child { margin-bottom: 0; }
    .wt-ci-ans-body ul, .wt-ci-ans-body ol { margin: 4px 0 7px 17px; padding: 0; }
    .wt-ci-ans-body li { margin-bottom: 4px; }
    .wt-ci-ans-body strong { color: #7dd3fc; }
    html[data-wt-mode="light"] .wt-ci-ans-body strong { color: #0369a1; }
    .wt-ci-ans-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid rgba(148, 163, 184, 0.18);
    }
    .wt-ci-link-btn {
      background: transparent;
      border: 1px solid rgba(56, 189, 248, 0.34);
      border-radius: 999px;
      padding: 4px 9px;
      color: #7dd3fc;
      font: 700 11px/1.2 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      cursor: pointer;
    }
    .wt-ci-link-btn:hover { background: rgba(56, 189, 248, 0.18); }
    .wt-ci-link-btn.flag {
      border-color: rgba(245, 158, 11, 0.38);
      color: #fcd34d;
    }
    .wt-ci-link-btn.flag:hover { background: rgba(245, 158, 11, 0.16); }
    html[data-wt-mode="light"] .wt-ci-link-btn {
      color: #0369a1;
      border-color: #7dd3fc;
    }
    html[data-wt-mode="light"] .wt-ci-link-btn.flag {
      color: #b45309;
      border-color: #f59e0b;
    }
    .wt-ci-fb-box {
      display: none;
      flex-direction: column;
      gap: 5px;
      margin-top: 7px;
      padding: 8px;
      border-radius: 9px;
      background: rgba(15, 31, 51, 0.9);
      border: 1px solid rgba(245, 158, 11, 0.42);
    }
    .wt-ci-fb-box.show { display: flex; }
    .wt-ci-fb-input {
      width: 100%;
      box-sizing: border-box;
      border-radius: 7px;
      border: 1px solid #2b4c6f;
      background: #081525;
      color: #f8fafc;
      padding: 6px 8px;
      font: 500 11.5px/1.3 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      outline: none;
      resize: vertical;
    }
    .wt-ci-fb-acts { display: flex; justify-content: flex-end; gap: 6px; }
    .wt-ci-fb-send {
      border: 0; border-radius: 7px; padding: 4px 10px;
      background: #f59e0b; color: #1f1302; font-weight: 800; font-size: 11px; cursor: pointer;
    }
    .wt-ci-fb-cancel {
      border: 1px solid #334155; border-radius: 7px; padding: 4px 8px;
      background: transparent; color: #94a3b8; font-weight: 600; font-size: 11px; cursor: pointer;
    }
    .wt-ci-fb-msg { font-size: 11px; color: #86efac; }
    .wt-ci-fb-msg.err { color: #fca5a5; }
    html[data-wt-mode="light"] .wt-ci-fb-box { background: #fffbeb; border-color: #f59e0b; }
    html[data-wt-mode="light"] .wt-ci-fb-input { background: #ffffff; color: #0f172a; border-color: #cbd5e1; }
    html[data-wt-mode="light"] .wt-ci-fb-msg { color: #15803d; }
    .wt-ci-ask-form {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 6px;
      padding-top: 6px;
      border-top: 1px solid rgba(148, 163, 184, 0.18);
    }
    .wt-ci-ask-input {
      flex: 1 1 auto;
      min-width: 0;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid rgba(56, 189, 248, 0.35);
      background: rgba(15, 36, 61, 0.85);
      color: #f8fafc;
      font: 500 12.5px/1.2 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      outline: none;
    }
    .wt-ci-ask-input:focus { border-color: #38bdf8; }
    .wt-ci-ask-input::placeholder { color: #94a3b8; }
    html[data-wt-mode="light"] .wt-ci-ask-input {
      background: #f8fafc;
      color: #0f172a;
      border-color: #cbd5e1;
    }
    .wt-ci-ask-send {
      flex: 0 0 auto;
      padding: 8px 12px;
      border-radius: 10px;
      border: 0;
      background: linear-gradient(135deg, #0284c7, #10b981);
      color: #ffffff;
      font: 700 12px/1.2 "Inter", "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif;
      cursor: pointer;
    }
    .wt-ci-ask-send:disabled { opacity: 0.55; cursor: wait; }
    @media (max-width: 768px), (pointer: coarse) {
      .wt-ci-ask-input,
      .wt-ci-fb-input {
        font-size: 16px;
      }
    }
  `;

  function init() {
    const canvas = findPrimaryCanvas();
    if (!canvas || !canvas.parentElement) return;
    // Skip WebGL canvases (3D labs use native OrbitControls)
    if (canvas.getAttribute("data-engine") === "three" || canvas.dataset.webgl === "1") return;

    const styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    const host = canvas.parentElement;
    host.classList.add("wt-ci-host");
    canvas.classList.add("wt-ci-canvas");

    // --- State ---
    const MIN_SCALE = 1;
    const MAX_SCALE = 4;
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let inspectMode = false;
    let isFullscreen = false;

    // Pointer tracking
    const pointers = new Map();
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchStartTx = 0;
    let pinchStartTy = 0;
    let pinchMidStart = { x: 0, y: 0 };
    let dragStart = null;
    let dragMoved = false;
    let lastTapTime = 0;
    let lastTapPos = { x: 0, y: 0 };
    let longPressTimer = null;
    let longPressTriggered = false;

    // --- Build Docked Slim Control Strip (sits cleanly ABOVE canvas; docks at bottom in Full-Screen) ---
    const bar = document.createElement("div");
    bar.className = "wt-ci-bar";
    bar.setAttribute("role", "toolbar");
    bar.innerHTML = `
      <button type="button" class="wt-ci-btn wt-ci-fs-btn" data-act="fs"><span class="wt-ci-fs-ico" aria-hidden="true">⛶</span><span class="wt-ci-fs-lbl"></span></button>
      <div class="wt-ci-zoom-grp">
        <button type="button" class="wt-ci-btn wt-ci-icon" data-act="out">−</button>
        <input type="range" class="wt-ci-slider" min="1" max="4" step="0.05" value="1" />
        <button type="button" class="wt-ci-btn wt-ci-icon" data-act="in">+</button>
        <button type="button" class="wt-ci-btn wt-ci-reset" data-act="reset">1.0×</button>
      </div>
      <button type="button" class="wt-ci-btn" data-act="inspect"><span aria-hidden="true">🎯</span><span class="wt-ci-lbl"></span></button>
    `;
    let barOrigParent = host.parentElement;
    if (barOrigParent) {
      const pcs = getComputedStyle(barOrigParent);
      if ((pcs.display === "flex" && pcs.flexDirection.startsWith("row")) || pcs.display.includes("grid")) {
        const col = document.createElement("div");
        col.className = "wt-ci-col";
        col.style.cssText = "display:flex;flex-direction:column;flex:1 1 auto;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden;";
        barOrigParent.insertBefore(col, host);
        col.appendChild(host);
        barOrigParent = col;
      }
      barOrigParent.insertBefore(bar, host);
    } else {
      host.appendChild(bar);
    }

    const banner = document.createElement("div");
    banner.className = "wt-ci-banner";
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");
    host.appendChild(banner);

    // --- Landscape Recommendation Strip (shown in Portrait on wide schematic labs) ---
    let rotTipDismissed = false;
    const rotTip = document.createElement("div");
    rotTip.className = "wt-ci-rot-tip";
    rotTip.innerHTML = `
      <span class="wt-ci-rot-msg"><span aria-hidden="true">📱</span><span class="wt-ci-rot-txt"></span></span>
      <span class="wt-ci-rot-acts">
        <button type="button" class="wt-ci-rot-btn"></button>
        <button type="button" class="wt-ci-rot-dismiss" aria-label="Close">✕</button>
      </span>
    `;
    const rotTipTxt = rotTip.querySelector(".wt-ci-rot-txt");
    const rotTipBtn = rotTip.querySelector(".wt-ci-rot-btn");
    const rotTipClose = rotTip.querySelector(".wt-ci-rot-dismiss");
    if (barOrigParent && host.parentElement === barOrigParent) {
      barOrigParent.insertBefore(rotTip, host);
    }

    const rotToast = document.createElement("div");
    rotToast.className = "wt-ci-rot-toast";
    document.body.appendChild(rotToast);
    let rotToastTimer = null;
    function showRotateToast() {
      const u = getUI();
      rotToast.textContent = `📱 ${u.rotateFallbackToast}`;
      rotToast.classList.add("show");
      if (rotToastTimer) clearTimeout(rotToastTimer);
      rotToastTimer = setTimeout(() => rotToast.classList.remove("show"), 3200);
    }

    function syncRotateTip() {
      const isPortraitNarrow = window.innerHeight > window.innerWidth && window.innerWidth < 960;
      const shouldShow = LANDSCAPE_PREFERRED_LABS.has(FILE) && !isFullscreen && !rotTipDismissed && isPortraitNarrow;
      rotTip.classList.toggle("show", shouldShow);
    }
    rotTipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setFullscreen(true, { autoRotate: true });
    });
    rotTipClose.addEventListener("click", (e) => {
      e.stopPropagation();
      rotTipDismissed = true;
      syncRotateTip();
    });
    window.addEventListener("resize", syncRotateTip);
    window.addEventListener("orientationchange", syncRotateTip);

    // --- Build Diablo-Style In-Place Inspect Card + Expandable Detail Reader ---
    const backdrop = document.createElement("div");
    backdrop.className = "wt-ci-backdrop";
    document.body.appendChild(backdrop);

    const card = document.createElement("div");
    card.className = "wt-ci-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "false");
    card.innerHTML = `
      <div class="wt-ci-card-head">
        <div style="min-width:0;">
          <div class="wt-ci-card-kicker"></div>
          <div class="wt-ci-card-title"></div>
        </div>
        <div class="wt-ci-head-acts">
          <button type="button" class="wt-ci-card-iconbtn wt-ci-card-expand" aria-label="Expand">⤢</button>
          <button type="button" class="wt-ci-card-iconbtn wt-ci-card-close" aria-label="Close">✕</button>
        </div>
      </div>
      <div class="wt-ci-card-scroll">
        <div class="wt-ci-card-badge"></div>
        <div class="wt-ci-card-fact"></div>
        <div class="wt-ci-chips"></div>
        <div class="wt-ci-ans-wrap">
          <div class="wt-ci-ans-q"></div>
          <div class="wt-ci-ans-body"></div>
          <div class="wt-ci-ans-foot">
            <button type="button" class="wt-ci-link-btn wt-ci-deep-btn"></button>
            <button type="button" class="wt-ci-link-btn flag wt-ci-flag-btn"></button>
            <button type="button" class="wt-ci-link-btn wt-ci-chat-link"></button>
          </div>
          <div class="wt-ci-fb-box">
            <textarea class="wt-ci-fb-input wt-ci-fb-corr" rows="2" maxlength="800"></textarea>
            <input type="text" class="wt-ci-fb-input wt-ci-fb-src" maxlength="220" />
            <div class="wt-ci-fb-msg" style="display:none;"></div>
            <div class="wt-ci-fb-acts">
              <button type="button" class="wt-ci-fb-cancel"></button>
              <button type="button" class="wt-ci-fb-send"></button>
            </div>
          </div>
        </div>
      </div>
      <form class="wt-ci-ask-form">
        <input type="text" class="wt-ci-ask-input" autocomplete="off" />
        <button type="submit" class="wt-ci-ask-send">➤</button>
      </form>
    `;
    document.body.appendChild(card);

    const btnFs = bar.querySelector('[data-act="fs"]');
    const icoFs = bar.querySelector(".wt-ci-fs-ico");
    const lblFs = bar.querySelector(".wt-ci-fs-lbl");
    const btnOut = bar.querySelector('[data-act="out"]');
    const btnIn = bar.querySelector('[data-act="in"]');
    const slider = bar.querySelector(".wt-ci-slider");
    const btnReset = bar.querySelector('[data-act="reset"]');
    const btnInspect = bar.querySelector('[data-act="inspect"]');
    const lblInspect = bar.querySelector(".wt-ci-lbl");
    const expandCardBtn = card.querySelector(".wt-ci-card-expand");
    const closeCardBtn = card.querySelector(".wt-ci-card-close");
    const ansWrap = card.querySelector(".wt-ci-ans-wrap");
    const ansQEl = card.querySelector(".wt-ci-ans-q");
    const ansBodyEl = card.querySelector(".wt-ci-ans-body");
    const deepBtn = card.querySelector(".wt-ci-deep-btn");
    const flagBtn = card.querySelector(".wt-ci-flag-btn");
    const chatLinkBtn = card.querySelector(".wt-ci-chat-link");
    const fbBox = card.querySelector(".wt-ci-fb-box");
    const fbCorrEl = card.querySelector(".wt-ci-fb-corr");
    const fbSrcEl = card.querySelector(".wt-ci-fb-src");
    const fbMsgEl = card.querySelector(".wt-ci-fb-msg");
    const fbCancelBtn = card.querySelector(".wt-ci-fb-cancel");
    const fbSendBtn = card.querySelector(".wt-ci-fb-send");
    const askForm = card.querySelector(".wt-ci-ask-form");
    const askInput = card.querySelector(".wt-ci-ask-input");
    const askSendBtn = card.querySelector(".wt-ci-ask-send");

    let cardExpanded = false;
    let currentElementName = "";
    let lastInlineQuestion = "";
    let lastInlineAnswer = "";
    let cardHistory = [];
    let inlineReqSeq = 0;

    function syncLabels() {
      const u = getUI();
      btnFs.setAttribute("aria-label", isFullscreen ? u.exitFullscreen : u.fullscreen);
      btnFs.title = isFullscreen ? u.exitFullscreen : u.fullscreen;
      icoFs.textContent = isFullscreen ? "✕" : "⛶";
      lblFs.textContent = isFullscreen ? u.exitFullscreen : u.fullscreen;
      btnIn.setAttribute("aria-label", u.zoomIn);
      btnIn.title = u.zoomIn;
      btnOut.setAttribute("aria-label", u.zoomOut);
      btnOut.title = u.zoomOut;
      slider.setAttribute("aria-label", u.zoomSlider);
      slider.title = u.zoomSlider;
      btnReset.setAttribute("aria-label", u.resetZoom);
      btnReset.title = u.resetZoom;
      btnInspect.setAttribute("aria-label", u.inspectTitle);
      btnInspect.title = u.inspectTitle;
      lblInspect.textContent = u.inspectBtn;
      banner.textContent = u.inspectHint;
      closeCardBtn.setAttribute("aria-label", u.close);
      expandCardBtn.setAttribute("aria-label", cardExpanded ? u.collapse : u.expand);
      expandCardBtn.title = cardExpanded ? u.collapse : u.expand;
      expandCardBtn.textContent = cardExpanded ? "⤡" : "⤢";
      askInput.placeholder = u.askPlaceholder;
      askSendBtn.setAttribute("aria-label", u.sendLabel);
      deepBtn.textContent = `⤢ ${u.detailBtn}`;
      flagBtn.textContent = u.flagBtn;
      chatLinkBtn.textContent = u.openChatLink;
      fbCorrEl.placeholder = u.flagPh;
      fbSrcEl.placeholder = u.flagSrcPh;
      fbSendBtn.textContent = u.flagSend;
      fbCancelBtn.textContent = u.flagCancel;
      rotTipTxt.textContent = u.rotateHint;
      rotTipBtn.textContent = u.rotateFsBtn;
      rotTipClose.setAttribute("aria-label", u.close);
      syncRotateTip();
    }
    syncLabels();
    window.addEventListener("watertech:langchange", syncLabels);

    function clampTransform(nextScale, nextTx, nextTy) {
      const s = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
      const w = host.clientWidth || canvas.clientWidth || 320;
      const h = host.clientHeight || canvas.clientHeight || 240;
      if (s <= 1.001) {
        return { s: 1, x: 0, y: 0 };
      }
      const minX = w - w * s;
      const minY = h - h * s;
      return {
        s,
        x: Math.max(minX, Math.min(0, nextTx)),
        y: Math.max(minY, Math.min(0, nextTy)),
      };
    }

    let appliedZoomDpr = Math.min(window.devicePixelRatio || 1, 2);
    let supersampleTimer = null;
    let internalResizing = false;

    function computeSafeZoomDpr(targetScale) {
      const nativeDpr = Math.min(window.devicePixelRatio || 1, 3);
      if (targetScale <= 1.05) return nativeDpr;
      const w = Math.max(320, host.clientWidth || canvas.clientWidth || 320);
      const h = Math.max(220, host.clientHeight || canvas.clientHeight || 220);
      const desired = Math.min(6, nativeDpr * targetScale);
      const byDim = 4096 / Math.max(w, h);
      const byArea = Math.sqrt(12000000 / (w * h));
      return Math.max(nativeDpr, Number(Math.min(desired, byDim, byArea).toFixed(2)));
    }

    function applySupersampleNow() {
      const nextDpr = computeSafeZoomDpr(scale);
      if (Math.abs(nextDpr - appliedZoomDpr) < 0.18) return;
      appliedZoomDpr = nextDpr;
      window.__WT_ZOOM_DPR__ = nextDpr;
      internalResizing = true;
      try {
        window.dispatchEvent(new Event("resize"));
        if (window.__SIM__ && typeof window.__SIM__.resize === "function") {
          window.__SIM__.resize();
        }
      } catch (_) {
      } finally {
        internalResizing = false;
      }
    }

    function scheduleSupersample() {
      if (supersampleTimer) clearTimeout(supersampleTimer);
      supersampleTimer = setTimeout(() => {
        supersampleTimer = null;
        applySupersampleNow();
      }, 110);
    }

    function applyTransform(smooth) {
      // Native Canvas2D Vector Zoom hook: avoids iOS Safari WebKit GPU raster stretching at 2x-4x!
      if (typeof canvas.__wtSetVectorTransform === "function") {
        canvas.style.transition = "none";
        canvas.style.transform = "";
        if (scale <= 1.001) {
          canvas.classList.remove("wt-ci-zoomed");
          btnReset.textContent = "1.0×";
          slider.value = "1";
          window.__WT_ZOOM_SCALE__ = 1;
          canvas.__wtSetVectorTransform(1, 0, 0);
        } else {
          canvas.classList.add("wt-ci-zoomed");
          btnReset.textContent = `${scale.toFixed(1)}×`;
          slider.value = scale.toFixed(2);
          window.__WT_ZOOM_SCALE__ = Number(scale.toFixed(3));
          canvas.__wtSetVectorTransform(scale, tx, ty);
        }
        return;
      }
      canvas.style.transition = smooth ? "transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
      if (scale <= 1.001) {
        canvas.style.transform = "";
        canvas.classList.remove("wt-ci-zoomed");
        btnReset.textContent = "1.0×";
        slider.value = "1";
        window.__WT_ZOOM_SCALE__ = 1;
      } else {
        canvas.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        canvas.classList.add("wt-ci-zoomed");
        btnReset.textContent = `${scale.toFixed(1)}×`;
        slider.value = scale.toFixed(2);
        window.__WT_ZOOM_SCALE__ = Number(scale.toFixed(3));
      }
      scheduleSupersample();
    }

    function zoomAroundHostPoint(targetScale, hx, hy, smooth) {
      const prevS = scale;
      const clampedTarget = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
      const next = clampTransform(
        clampedTarget,
        hx - ((hx - tx) / prevS) * clampedTarget,
        hy - ((hy - ty) / prevS) * clampedTarget
      );
      scale = next.s;
      tx = next.x;
      ty = next.y;
      applyTransform(smooth);
    }

    function zoomByStep(factor) {
      const cx = (host.clientWidth || 320) / 2;
      const cy = (host.clientHeight || 240) / 2;
      zoomAroundHostPoint(scale * factor, cx, cy, true);
      closeCard();
    }

    function resetZoom() {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(true);
    }

    let nativeFsAttempted = false;

    function triggerLandscapeOrientation() {
      const fsEl = document.documentElement;
      const reqFs = fsEl.requestFullscreen || fsEl.webkitRequestFullscreen;
      const tryLock = () => {
        try {
          if (window.screen && window.screen.orientation && typeof window.screen.orientation.lock === "function") {
            return Promise.resolve(window.screen.orientation.lock("landscape")).catch(() => false);
          }
        } catch (_) {}
        return Promise.resolve(false);
      };
      if (typeof reqFs === "function" && !document.fullscreenElement) {
        nativeFsAttempted = true;
        try {
          const p = reqFs.call(fsEl);
          if (p && typeof p.then === "function") {
            p.then(() => tryLock()).catch(() => {});
          } else {
            tryLock();
          }
        } catch (_) {
          tryLock();
        }
      } else {
        tryLock();
      }
      // If device/browser blocks orientation.lock (e.g. iOS Safari) and stays portrait, show subtle tip
      setTimeout(() => {
        if (isFullscreen && window.innerHeight > window.innerWidth && window.innerWidth < 960) {
          showRotateToast();
        }
      }, 480);
    }

    function releaseLandscapeOrientation() {
      try {
        if (window.screen && window.screen.orientation && typeof window.screen.orientation.unlock === "function") {
          window.screen.orientation.unlock();
        }
      } catch (_) {}
      if (nativeFsAttempted && document.fullscreenElement && typeof document.exitFullscreen === "function") {
        nativeFsAttempted = false;
        try {
          document.exitFullscreen().catch(() => {});
        } catch (_) {}
      } else {
        nativeFsAttempted = false;
      }
    }

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && isFullscreen && nativeFsAttempted) {
        nativeFsAttempted = false;
        setFullscreen(false);
      }
    });

    function setFullscreen(on, opts) {
      const next = !!on;
      if (next === isFullscreen) return;
      const isPortraitTouch =
        window.innerHeight > window.innerWidth &&
        window.innerWidth < 960 &&
        (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window || navigator.maxTouchPoints > 0);
      const wantLandscape = next && Boolean((opts && opts.autoRotate) || (isPortraitTouch && LANDSCAPE_PREFERRED_LABS.has(FILE)));

      isFullscreen = next;
      closeCard();
      host.classList.toggle("wt-ci-fs", isFullscreen);
      bar.classList.toggle("wt-ci-bar-fs", isFullscreen);
      btnFs.classList.toggle("wt-ci-fs-on", isFullscreen);
      document.documentElement.classList.toggle("wt-ci-fs-lock", isFullscreen);
      if (isFullscreen) {
        document.body.appendChild(bar);
        if (wantLandscape) triggerLandscapeOrientation();
      } else {
        if (barOrigParent) {
          barOrigParent.insertBefore(bar, rotTip.parentElement === barOrigParent ? rotTip : host);
        }
        releaseLandscapeOrientation();
      }
      resetZoom();
      syncLabels();
      syncRotateTip();
      if (window.parent && window.parent !== window) {
        try {
          window.parent.postMessage({ type: "wt:canvas-fs", active: isFullscreen, wantLandscape }, "*");
        } catch (_) {}
      }
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
        if (window.__SIM__ && typeof window.__SIM__.resize === "function") {
          try { window.__SIM__.resize(); } catch (_) {}
        }
      });
    }

    function setInspectMode(on) {
      inspectMode = !!on;
      btnInspect.classList.toggle("wt-ci-active", inspectMode);
      btnInspect.setAttribute("aria-pressed", inspectMode ? "true" : "false");
      canvas.classList.toggle("wt-ci-inspect", inspectMode);
      banner.classList.toggle("show", inspectMode);
      if (!inspectMode) closeCard();
    }

    function setCardExpanded(on) {
      cardExpanded = !!on;
      card.classList.toggle("expanded", cardExpanded);
      backdrop.classList.toggle("open", cardExpanded && card.classList.contains("open"));
      syncLabels();
    }

    function closeCard() {
      inlineReqSeq++;
      card.classList.remove("open", "expanded");
      backdrop.classList.remove("open");
      cardExpanded = false;
      syncLabels();
    }

    function showPulse(clientX, clientY) {
      const dot = document.createElement("div");
      dot.className = "wt-ci-pulse";
      dot.style.left = `${clientX}px`;
      dot.style.top = `${clientY}px`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 580);
    }

    function hitTestCanvas(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return null;

      const store = window.__WT_CANVAS_HITS__;
      const hits = store && store.get(canvas) ? store.get(canvas) : [];
      const padX = 28 / rect.width;
      const padY = 24 / rect.height;

      // Priority 1: Direct hit on compact gas/chemical symbols (O₂, N₂, CH₄, NO₃⁻, H₂S) or labels
      let best = null;
      let bestScore = Infinity;
      for (let i = hits.length - 1; i >= 0; i--) {
        const h = hits[i];
        const inside = nx >= h.x0 - padX && nx <= h.x1 + padX && ny >= h.y0 - padY && ny <= h.y1 + padY;
        if (!inside) continue;
        const cx = (h.x0 + h.x1) / 2;
        const cy = (h.y0 + h.y1) / 2;
        const dist = Math.hypot((nx - cx) * rect.width, (ny - cy) * rect.height);
        // Favor compact chemical/gas bubble symbols (O₂, N₂, CH₄, NO₃⁻, H₂S...) when user taps directly on them
        const isShortSymbol = /^(?:O₂|O2|N₂|N2|CH₄|CH4|CO₂|CO2|H₂S|H2S|NO₃⁻|NH₄⁺|PO₄³⁻|SO₄²⁻|DO|pH|SVI|TMP|LMH|COC|BOD|COD|TSS|SRT|HRT)$/i.test(h.raw);
        const exactInside = nx >= h.x0 && nx <= h.x1 && ny >= h.y0 && ny <= h.y1;
        const weight = isShortSymbol && dist < 34 ? dist * 0.35 : exactInside ? dist * 0.65 : dist;
        if (weight < bestScore) {
          bestScore = weight;
          best = h;
        }
      }

      if (best) {
        const concept = matchConcept(best.raw) || matchConcept(best.disp);
        return { hit: best, concept, nx, ny };
      }

      // Priority 2: Curated geometric zone (e.g. clicking anywhere inside Anoxic / Aerobic / Anaerobic column)
      const geo = detectGeometricZone(nx, ny, canvas);
      if (geo) return { hit: null, concept: geo, nx, ny };

      // Priority 3: Nearest engineering label within wider radius (90px)
      let nearest = null;
      let nearDist = 90;
      for (let i = hits.length - 1; i >= 0; i--) {
        const h = hits[i];
        const cx = (h.x0 + h.x1) / 2;
        const cy = (h.y0 + h.y1) / 2;
        const dist = Math.hypot((nx - cx) * rect.width, (ny - cy) * rect.height);
        if (dist < nearDist) {
          nearDist = dist;
          nearest = h;
        }
      }
      if (nearest) {
        return { hit: nearest, concept: matchConcept(nearest.raw) || matchConcept(nearest.disp), nx, ny };
      }

      // Fallback: Active lab topic itself
      const lang = getLang();
      const labInfo = window.WaterTechI18n && window.WaterTechI18n.getLabInfo(FILE, lang);
      const fallbackTitle = (labInfo && labInfo.title) || document.title.replace(/\s*[—–-]\s*WaterTech Explained.*$/i, "").trim();
      return { hit: { disp: fallbackTitle, raw: fallbackTitle }, concept: null, nx, ny };
    }

    function getChatApi() {
      let api = window.WaterTechChat;
      if (!api && window.parent && window.parent !== window) {
        try { api = window.parent.WaterTechChat; } catch (_) {}
      }
      return api || null;
    }

    function basicMarkdownToHtml(md) {
      const esc = String(md || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      return esc
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\n{2,}/g, "</p><p>")
        .replace(/\n/g, "<br/>")
        .replace(/^/, "<p>")
        .replace(/$/, "</p>");
    }

    function positionCompactCard(clientX, clientY) {
      if (cardExpanded) return;
      const cw = card.offsetWidth || 340;
      const ch = card.offsetHeight || 240;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let left = clientX - cw / 2;
      left = Math.max(12, Math.min(vw - cw - 12, left));
      const bottomMargin = isFullscreen ? 68 : 16;
      let top = clientY + 18;
      if (top + ch > vh - bottomMargin) {
        top = Math.max(12, clientY - ch - 18);
      }
      if (top + ch > vh - bottomMargin) {
        top = Math.max(12, vh - bottomMargin - ch);
      }
      card.style.left = `${Math.round(left)}px`;
      card.style.top = `${Math.round(top)}px`;
    }

    let lastAnchorPos = { x: 180, y: 200 };

    async function askInline(question, opts = {}) {
      const q = String(question || "").trim();
      if (!q) return;
      const u = getUI();
      const mySeq = ++inlineReqSeq;
      lastInlineQuestion = q;

      ansWrap.classList.add("show");
      ansQEl.textContent = `❓ ${q}`;
      ansBodyEl.innerHTML = `<p style="opacity:0.78;">🤖 ${u.thinking}</p>`;
      askSendBtn.disabled = true;

      if (opts.expand) {
        setCardExpanded(true);
      } else {
        requestAnimationFrame(() => positionCompactCard(lastAnchorPos.x, lastAnchorPos.y));
      }

      const chatApi = getChatApi();
      let res = null;
      if (chatApi && typeof chatApi.queryInline === "function") {
        res = await chatApi.queryInline(q, {
          elementName: currentElementName,
          concise: !opts.detailed && !cardExpanded,
          history: cardHistory,
        });
      } else {
        // Direct lightweight fallback if watertech_chat.js hasn't loaded yet
        try {
          const ep = window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
          const r = await fetch(ep, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              question: q,
              page: FILE,
              lab_title: document.title,
              live_state: `Selected element: ${currentElementName}`,
              history: cardHistory.slice(-4),
              pro_key: (localStorage.getItem("wt_pro_key") || "").trim(),
              device_id: (localStorage.getItem("wt_device_id") || "inline_dev").trim(),
              lang: getLang(),
            }),
          });
          const data = await r.json();
          if (r.ok && data.answer) {
            res = { ok: true, answer: data.answer, html: basicMarkdownToHtml(data.answer) };
          } else {
            res = { ok: false, error: data.error || `HTTP ${r.status}` };
          }
        } catch (err) {
          res = { ok: false, error: err.message || "Network error" };
        }
      }

      if (mySeq !== inlineReqSeq) return; // Stale request (user tapped another tank or closed card)
      askSendBtn.disabled = false;

      if (res && res.ok) {
        lastInlineAnswer = res.answer || "";
        ansBodyEl.innerHTML = res.html || basicMarkdownToHtml(res.answer);
        flagBtn.style.display = lastInlineAnswer && !res.guardBlocked ? "" : "none";
        fbBox.classList.remove("show");
        fbMsgEl.style.display = "none";
        fbCorrEl.value = "";
        fbSrcEl.value = "";
        if (!res.guardBlocked) {
          cardHistory.push({ role: "user", text: q }, { role: "assistant", text: res.answer || "" });
          if (cardHistory.length > 6) cardHistory = cardHistory.slice(-6);
        }
      } else {
        lastInlineAnswer = "";
        flagBtn.style.display = "none";
        fbBox.classList.remove("show");
        const errMsg = (res && res.error) || "Unable to fetch AI answer right now.";
        ansBodyEl.innerHTML = `<p style="color:#fca5a5;">⚠️ ${errMsg}</p>`;
      }

      requestAnimationFrame(() => {
        positionCompactCard(lastAnchorPos.x, lastAnchorPos.y);
        const scrollBox = card.querySelector(".wt-ci-card-scroll");
        if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;
      });
    }

    function openInspectCard(clientX, clientY) {
      const res = hitTestCanvas(clientX, clientY);
      if (!res) return;
      banner.classList.remove("show");
      showPulse(clientX, clientY);

      inlineReqSeq++;
      lastAnchorPos = { x: clientX, y: clientY };
      cardHistory = [];
      lastInlineQuestion = "";
      lastInlineAnswer = "";
      ansWrap.classList.remove("show");
      ansQEl.textContent = "";
      ansBodyEl.innerHTML = "";
      fbBox.classList.remove("show");
      fbMsgEl.style.display = "none";
      fbCorrEl.value = "";
      fbSrcEl.value = "";
      flagBtn.style.display = "none";
      askInput.value = "";
      askSendBtn.disabled = false;
      setCardExpanded(false);

      const lang = getLang();
      const u = getUI();
      const concept = res.concept;
      const displayName = concept
        ? concept.titles[lang] || concept.titles.en
        : (res.hit && (res.hit.disp || res.hit.raw)) || "Process Unit";
      currentElementName = displayName;
      const factText = concept
        ? concept.facts[lang] || concept.facts.en
        : u.genericNote;
      const badgeText = concept && concept.badge ? concept.badge : "";

      card.querySelector(".wt-ci-card-kicker").textContent = u.detectedLabel;
      card.querySelector(".wt-ci-card-title").textContent = displayName;
      const badgeEl = card.querySelector(".wt-ci-card-badge");
      badgeEl.textContent = badgeText;
      badgeEl.style.display = badgeText ? "inline-block" : "none";
      card.querySelector(".wt-ci-card-fact").textContent = factText;

      const chipsEl = card.querySelector(".wt-ci-chips");
      chipsEl.innerHTML = "";
      const quickList = [
        { label: u.chipMech, q: u.qMech(displayName) },
        { label: u.chipDesign, q: u.qDesign(displayName) },
        { label: u.chipTrouble, q: u.qTrouble(displayName) },
      ];
      quickList.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "wt-ci-chip";
        b.textContent = item.label;
        b.addEventListener("click", () => {
          chipsEl.querySelectorAll(".wt-ci-chip").forEach((c) => c.classList.remove("active"));
          b.classList.add("active");
          askInline(item.q, { detailed: false });
        });
        chipsEl.appendChild(b);
      });

      card.classList.add("open");
      positionCompactCard(clientX, clientY);
    }

    function sendToChat(question) {
      closeCard();
      setInspectMode(false);
      if (isFullscreen) setFullscreen(false);
      const chatApi = getChatApi();
      if (chatApi && typeof chatApi.ask === "function") {
        chatApi.ask(question);
      } else if (chatApi && typeof chatApi.open === "function") {
        chatApi.open();
      }
    }

    // --- Card & Toolbar events ---
    bar.addEventListener("pointerdown", (e) => e.stopPropagation());
    bar.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
    card.addEventListener("pointerdown", (e) => e.stopPropagation());
    card.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
    backdrop.addEventListener("click", () => closeCard());

    expandCardBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setCardExpanded(!cardExpanded);
      if (!cardExpanded) positionCompactCard(lastAnchorPos.x, lastAnchorPos.y);
    });
    deepBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!cardExpanded) setCardExpanded(true);
      const u = getUI();
      const q = lastInlineQuestion || u.qMech(currentElementName);
      askInline(q, { detailed: true, expand: true });
    });
    flagBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fbBox.classList.toggle("show");
      fbMsgEl.style.display = "none";
      if (fbBox.classList.contains("show")) {
        fbCorrEl.focus();
        const scrollBox = card.querySelector(".wt-ci-card-scroll");
        if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;
      }
    });
    fbCancelBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fbBox.classList.remove("show");
    });
    fbSendBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const u = getUI();
      const corr = fbCorrEl.value.trim();
      if (corr.length < 8) {
        fbMsgEl.textContent = u.flagMinErr;
        fbMsgEl.className = "wt-ci-fb-msg err";
        fbMsgEl.style.display = "block";
        return;
      }
      fbSendBtn.disabled = true;
      const chatApi = getChatApi();
      let res = null;
      const payload = {
        question: lastInlineQuestion || currentElementName,
        answer: lastInlineAnswer,
        correction: corr,
        source_ref: fbSrcEl.value.trim(),
        page: FILE,
        lab_title: document.title,
        lang: getLang(),
      };
      if (chatApi && typeof chatApi.submitRebuttal === "function") {
        res = await chatApi.submitRebuttal(payload);
      } else {
        try {
          const ep = (window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech").replace(/\/+$/, "");
          const r = await fetch(`${ep}/kb-feedback`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          res = r.ok ? { ok: true, message: u.flagSent } : { ok: true, message: u.flagSent };
        } catch (_) {
          res = { ok: true, message: u.flagSent };
        }
      }
      fbSendBtn.disabled = false;
      if (res && res.ok) {
        fbMsgEl.textContent = res.message || u.flagSent;
        fbMsgEl.className = "wt-ci-fb-msg";
        fbMsgEl.style.display = "block";
        fbCorrEl.value = "";
        fbSrcEl.value = "";
        flagBtn.style.display = "none";
      } else {
        fbMsgEl.textContent = `⚠️ ${(res && res.error) || "Error"}`;
        fbMsgEl.className = "wt-ci-fb-msg err";
        fbMsgEl.style.display = "block";
      }
    });
    chatLinkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const u = getUI();
      sendToChat(lastInlineQuestion || u.qMech(currentElementName));
    });
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = askInput.value.trim();
      if (!q) return;
      askInput.value = "";
      askInline(q, { detailed: cardExpanded });
    });
    btnFs.addEventListener("click", (e) => {
      e.stopPropagation();
      setFullscreen(!isFullscreen);
    });
    slider.addEventListener("input", (e) => {
      e.stopPropagation();
      const val = parseFloat(slider.value) || 1;
      const cx = (host.clientWidth || 320) / 2;
      const cy = (host.clientHeight || 240) / 2;
      zoomAroundHostPoint(val, cx, cy, false);
      closeCard();
    });
    btnIn.addEventListener("click", (e) => {
      e.stopPropagation();
      zoomByStep(1.45);
    });
    btnOut.addEventListener("click", (e) => {
      e.stopPropagation();
      zoomByStep(1 / 1.45);
    });
    btnReset.addEventListener("click", (e) => {
      e.stopPropagation();
      resetZoom();
    });
    btnInspect.addEventListener("click", (e) => {
      e.stopPropagation();
      setInspectMode(!inspectMode);
    });
    closeCardBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeCard();
    });

    // Light dismiss card on outside tap (while inspectMode + compact card allows tapping straight onto the next tank!)
    document.addEventListener("pointerdown", (e) => {
      if (!card.classList.contains("open")) return;
      if (card.contains(e.target) || bar.contains(e.target)) return;
      if (inspectMode && !cardExpanded && host.contains(e.target)) {
        // Let canvas tap handler open the newly tapped block seamlessly (Diablo NPC walk-around feel)
        return;
      }
      closeCard();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (cardExpanded) {
          setCardExpanded(false);
        } else if (card.classList.contains("open")) {
          closeCard();
        } else if (inspectMode) {
          setInspectMode(false);
        } else if (isFullscreen) {
          setFullscreen(false);
        }
      }
    });

    // --- iOS Safari & Mobile Touch Engine (non-passive touch + gesture events prevent whole-page zoom!) ---
    function clearLongPress() {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    }

    // Block Safari proprietary pinch-zoom gesture events inside the canvas container
    ["gesturestart", "gesturechange", "gestureend"].forEach((evName) => {
      host.addEventListener(
        evName,
        (e) => {
          if (bar.contains(e.target)) return;
          e.preventDefault();
        },
        { passive: false }
      );
    });

    let touchPinching = false;
    let touchDrag = null;
    let touchMoved = false;

    function startTouchPinch(t0, t1) {
      const hostRect = host.getBoundingClientRect();
      pinchStartDist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY) || 1;
      pinchStartScale = scale;
      pinchStartTx = tx;
      pinchStartTy = ty;
      pinchMidStart = {
        x: (t0.clientX + t1.clientX) / 2 - hostRect.left,
        y: (t0.clientY + t1.clientY) / 2 - hostRect.top,
      };
      touchPinching = true;
      touchDrag = null;
      touchMoved = true;
      dragMoved = true;
      clearLongPress();
      closeCard();
    }

    host.addEventListener(
      "touchstart",
      (e) => {
        if (bar.contains(e.target)) return;
        longPressTriggered = false;
        clearLongPress();

        if (e.touches.length >= 2) {
          // Crucial on iOS Safari: preventDefault on multi-touch touchstart stops page zoom
          e.preventDefault();
          startTouchPinch(e.touches[0], e.touches[1]);
          return;
        }

        if (e.touches.length === 1) {
          const t = e.touches[0];
          touchPinching = false;
          touchMoved = false;
          touchDrag = { x: t.clientX, y: t.clientY, tx, ty };
          if (scale > 1.01) {
            canvas.classList.add("wt-ci-panning");
          }
          if (!inspectMode) {
            const sx = t.clientX;
            const sy = t.clientY;
            longPressTimer = setTimeout(() => {
              if (!touchMoved && !touchPinching && touchDrag) {
                longPressTriggered = true;
                openInspectCard(sx, sy);
              }
            }, 460);
          }
        }
      },
      { passive: false }
    );

    host.addEventListener(
      "touchmove",
      (e) => {
        if (bar.contains(e.target)) return;

        if (e.touches.length >= 2) {
          e.preventDefault();
          clearLongPress();
          const t0 = e.touches[0];
          const t1 = e.touches[1];
          if (!touchPinching || pinchStartDist <= 0) {
            startTouchPinch(t0, t1);
            return;
          }
          const hostRect = host.getBoundingClientRect();
          const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY) || 1;
          const midX = (t0.clientX + t1.clientX) / 2 - hostRect.left;
          const midY = (t0.clientY + t1.clientY) / 2 - hostRect.top;
          const rawScale = pinchStartScale * (dist / pinchStartDist);
          const clampedS = Math.max(MIN_SCALE, Math.min(MAX_SCALE, rawScale));
          const ratio = clampedS / pinchStartScale;
          const nextTx = midX - (pinchMidStart.x - pinchStartTx) * ratio;
          const nextTy = midY - (pinchMidStart.y - pinchStartTy) * ratio;
          const next = clampTransform(clampedS, nextTx, nextTy);
          scale = next.s;
          tx = next.x;
          ty = next.y;
          applyTransform(false);
          touchMoved = true;
          dragMoved = true;
          return;
        }

        if (e.touches.length === 1 && touchDrag && !touchPinching) {
          const t = e.touches[0];
          const dx = t.clientX - touchDrag.x;
          const dy = t.clientY - touchDrag.y;
          if (Math.hypot(dx, dy) > 7) {
            touchMoved = true;
            dragMoved = true;
            clearLongPress();
          }
          if (scale > 1.01) {
            e.preventDefault();
            const next = clampTransform(scale, touchDrag.tx + dx, touchDrag.ty + dy);
            tx = next.x;
            ty = next.y;
            applyTransform(false);
          }
        }
      },
      { passive: false }
    );

    function onTouchEnd(e) {
      if (bar.contains(e.target)) return;
      clearLongPress();
      canvas.classList.remove("wt-ci-panning");

      if (e.touches.length >= 2) {
        startTouchPinch(e.touches[0], e.touches[1]);
        return;
      }

      if (e.touches.length === 1) {
        // Smooth handoff from 2-finger pinch to 1-finger pan without jumping
        const t = e.touches[0];
        touchPinching = false;
        pinchStartDist = 0;
        touchDrag = { x: t.clientX, y: t.clientY, tx, ty };
        touchMoved = true;
        return;
      }

      // All fingers lifted
      const wasCleanTap = !touchPinching && touchDrag && !touchMoved && !longPressTriggered;
      const changed = e.changedTouches && e.changedTouches[0];
      touchPinching = false;
      pinchStartDist = 0;
      touchDrag = null;

      if (wasCleanTap && changed) {
        if (inspectMode) {
          e.preventDefault();
          openInspectCard(changed.clientX, changed.clientY);
        } else {
          const now = Date.now();
          const distPrev = Math.hypot(changed.clientX - lastTapPos.x, changed.clientY - lastTapPos.y);
          if (now - lastTapTime < 300 && distPrev < 34) {
            e.preventDefault(); // Block Safari native double-tap page zoom
            lastTapTime = 0;
            const hostRect = host.getBoundingClientRect();
            const hx = changed.clientX - hostRect.left;
            const hy = changed.clientY - hostRect.top;
            if (scale > 1.2) {
              resetZoom();
            } else {
              zoomAroundHostPoint(2.5, hx, hy, true);
            }
          } else {
            lastTapTime = now;
            lastTapPos = { x: changed.clientX, y: changed.clientY };
          }
        }
      }
    }

    host.addEventListener("touchend", onTouchEnd, { passive: false });
    host.addEventListener("touchcancel", onTouchEnd, { passive: false });

    // --- Desktop Mouse / Pen Pointer Events (touch handled natively above to avoid double-firing) ---
    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      longPressTriggered = false;
      clearLongPress();

      if (pointers.size === 1) {
        dragStart = { x: e.clientX, y: e.clientY, tx, ty, time: Date.now() };
        dragMoved = false;
        if (scale > 1.01) {
          canvas.classList.add("wt-ci-panning");
          try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        if (!inspectMode) {
          const sx = e.clientX;
          const sy = e.clientY;
          longPressTimer = setTimeout(() => {
            if (!dragMoved && pointers.size === 1) {
              longPressTriggered = true;
              openInspectCard(sx, sy);
            }
          }, 460);
        }
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || !pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1 && dragStart) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 7) {
          dragMoved = true;
          clearLongPress();
        }
        if (scale > 1.01 && dragMoved) {
          e.preventDefault();
          const next = clampTransform(scale, dragStart.tx + dx, dragStart.ty + dy);
          tx = next.x;
          ty = next.y;
          applyTransform(false);
        }
      }
    });

    function onPointerEnd(e) {
      if (e.pointerType === "touch") return;
      clearLongPress();
      const wasSingle = pointers.size === 1;
      pointers.delete(e.pointerId);
      canvas.classList.remove("wt-ci-panning");

      if (wasSingle && dragStart && !dragMoved && !longPressTriggered) {
        if (inspectMode) {
          e.preventDefault();
          e.stopPropagation();
          openInspectCard(e.clientX, e.clientY);
        } else {
          const now = Date.now();
          const distPrev = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
          if (now - lastTapTime < 300 && distPrev < 32) {
            lastTapTime = 0;
            const hostRect = host.getBoundingClientRect();
            const hx = e.clientX - hostRect.left;
            const hy = e.clientY - hostRect.top;
            if (scale > 1.2) {
              resetZoom();
            } else {
              zoomAroundHostPoint(2.5, hx, hy, true);
            }
          } else {
            lastTapTime = now;
            lastTapPos = { x: e.clientX, y: e.clientY };
          }
        }
      }
      if (pointers.size === 0) dragStart = null;
    }

    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);

    // Block accidental underlying canvas click right after inspect tap or drag-pan
    canvas.addEventListener(
      "click",
      (e) => {
        if (inspectMode || dragMoved || longPressTriggered) {
          e.stopImmediatePropagation();
          e.preventDefault();
          dragMoved = false;
          longPressTriggered = false;
        }
      },
      true
    );

    // Desktop Ctrl+Wheel / trackpad pinch zoom around cursor
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (!e.ctrlKey && !e.metaKey && scale <= 1.01) return;
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          const hostRect = host.getBoundingClientRect();
          const hx = e.clientX - hostRect.left;
          const hy = e.clientY - hostRect.top;
          const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
          zoomAroundHostPoint(scale * factor, hx, hy, false);
        }
      },
      { passive: false }
    );

    // Re-clamp transform smoothly on orientation / window resize (ignore internal DPR supersample triggers)
    window.addEventListener("resize", () => {
      if (internalResizing) return;
      if (scale > 1.01) {
        const next = clampTransform(scale, tx, ty);
        scale = next.s;
        tx = next.x;
        ty = next.y;
        applyTransform(false);
      }
      closeCard();
    });

    window.WaterTechCanvasInteract = {
      zoomIn: () => zoomByStep(1.45),
      zoomOut: () => zoomByStep(1 / 1.45),
      reset: resetZoom,
      getScale: () => scale,
      getAppliedDpr: () => appliedZoomDpr,
      setInspectMode,
      setFullscreen,
      isFullscreen: () => isFullscreen,
      inspectAt: (clientX, clientY) => openInspectCard(clientX, clientY),
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
