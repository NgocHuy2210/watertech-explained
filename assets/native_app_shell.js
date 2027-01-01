/**
 * WaterTech Explained — Native Mobile App Shell Controller (Android & iOS Tauri v2)
 * Adds:
 *   - 5-tab Material 3 / iOS Bottom Navigation Bar (Labs, Study Pack, Builder, AI Tutor, Settings)
 *   - Unified Settings & Utilities Sheet (Theme, 5 Languages, Focus Radio, VIP Key, Offline OTA Sync)
 *   - Recently Opened Labs horizontal strip
 *   - Automatic cleanup of web-only strings & duplicate iframe Back buttons
 *   - Google Play Store Safe Mode (hides external checkout while keeping Enter VIP Key)
 */
(function () {
  if (window.__WT_NATIVE_SHELL_INIT__) return;
  window.__WT_NATIVE_SHELL_INIT__ = true;

  var isIframe = false;
  try {
    isIframe = window.self !== window.top;
  } catch (_) {
    isIframe = true;
  }

  var isPlaySafe = Boolean(window.__WT_PLAY_SAFE__);
  function hasPlayBilling() {
    try {
      return Boolean(window.WaterTechPlayBilling && typeof window.WaterTechPlayBilling.isAvailable === "function" && window.WaterTechPlayBilling.isAvailable());
    } catch (_) {
      return false;
    }
  }
  var RECENT_KEY = "wt_mobile_recent_labs_v1";
  var ROLE_KEY = "wt_user_role_v1";
  var FIELD_MODE_KEY = "wt_field_mode_v1";
  var roleShowAll = false;

  function isFieldMode() {
    try {
      return localStorage.getItem(FIELD_MODE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function applyFieldModeClass(enabled) {
    var on = Boolean(enabled);
    if (document.body) document.body.classList.toggle("wt-field-mode", on);
    if (document.documentElement) {
      document.documentElement.setAttribute("data-wt-field-mode", on ? "on" : "off");
    }
  }

  function broadcastFieldMode(enabled) {
    var on = Boolean(enabled);
    var iframe = document.getElementById("lab-iframe");
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage({ type: "wt:field-mode", enabled: on }, "*");
      } catch (_) {}
    }
    try {
      window.dispatchEvent(new CustomEvent("wt:field-mode", { detail: { enabled: on } }));
    } catch (_) {}
  }

  function setFieldMode(enabled) {
    var on = Boolean(enabled);
    try { localStorage.setItem(FIELD_MODE_KEY, on ? "1" : "0"); } catch (_) {}
    applyFieldModeClass(on);
    broadcastFieldMode(on);
    if (!isIframe) renderRoleWorkspace();
  }

  window.WaterTechFieldMode = {
    isEnabled: isFieldMode,
    setEnabled: setFieldMode
  };

  var ROLE_DEFS = {
    all: {
      vi: { pill: "🌐 Tất cả", title: "", sub: "" },
      en: { pill: "🌐 All", title: "", sub: "" },
      es: { pill: "🌐 Todos", title: "", sub: "" },
      ja: { pill: "🌐 すべて", title: "", sub: "" },
      zh: { pill: "🌐 全部", title: "", sub: "" },
      ar: { pill: "🌐 الكل", title: "", sub: "" },
      labs: [],
      actions: []
    },
    student: {
      vi: {
        pill: "🎓 Sinh viên",
        title: "Không gian Sinh viên & Ôn thi Chứng chỉ",
        sub: "Tập trung bản chất quá trình, công thức SI (Q×C/1000) · 7,14 · SVI và thẻ nhớ SRS."
      },
      en: {
        pill: "🎓 Student",
        title: "Student & Exam Prep Workspace",
        sub: "Focused on process intuition, 8.34 / 7.14 / SVI formulas, and SRS flashcards."
      },
      es: {
        pill: "🎓 Estudiante",
        title: "Espacio de Estudio y Exámenes",
        sub: "Enfocado en intuición de procesos, fórmulas SI (Q×C/1000) · 7.14 · SVI y tarjetas SRS."
      },
      ja: {
        pill: "🎓 学生・受験",
        title: "学習・試験対策ワークスペース",
        sub: "水処理プロセスの直感理解、SI負荷式（Q×C/1000）・7.14・SVIとSRS暗記カードに特化。"
      },
      zh: {
        pill: "🎓 学生备考",
        title: "学生与考证专属空间",
        sub: "专注工艺机理直觉、国际制负荷（Q×C/1000）/ 7.14 / SVI 公式与 SRS 闪卡。"
      },
      ar: {
        pill: "🎓 طالب",
        title: "مساحة الطالب وتحضير الاختبارات",
        sub: "فهم بصري للعمليات، معادلات النظام المتري (Q×C/1000) و7.14 وSVI وبطاقات SRS."
      },
      labs: [
        "simulations/exam_math_intuition_lab.html",
        "simulations/aerotank_ecosystem.html",
        "simulations/alkalinity_nitrification_lab.html",
        "simulations/oxygen_zones_triad.html",
        "simulations/grit_chamber_vortex.html",
        "simulations/chlorine_ct_dosing_lab.html",
        "simulations/egg_sewer_hydraulics.html"
      ],
      actions: [
        {
          vi: "📘 Mở Study Pack & Flashcards",
          en: "📘 Open Study Pack & Flashcards",
          es: "📘 Abrir Study Pack y Tarjetas",
          ja: "📘 Study Pack・暗記カード",
          zh: "📘 打开学习宝典与闪卡",
          ar: "📘 افتح حزمة الدراسة والبطاقات",
          kind: "primary",
          target: "tab:study"
        },
        {
          vi: "🧮 Công thức Tải & Thủy lực",
          en: "🧮 8.34 Exam Math",
          es: "🧮 Cálculos de Carga e Hidráulica",
          ja: "🧮 負荷・水理公式ラボ",
          zh: "🧮 负荷与水力公式实验室",
          ar: "🧮 مختبر معادلات الاختبار",
          kind: "secondary",
          target: "lab:simulations/exam_math_intuition_lab.html"
        },
        {
          vi: "🤖 Hỏi Gia sư AI",
          en: "🤖 Ask AI Tutor",
          es: "🤖 Preguntar al Tutor IA",
          ja: "🤖 AIチューターに質問",
          zh: "🤖 问 AI 导师",
          ar: "🤖 اسأل المعلم الذكي",
          kind: "secondary",
          target: "tab:ai"
        }
      ]
    },
    design: {
      vi: {
        pill: "📐 Kỹ sư Thiết kế",
        title: "Không gian Kỹ sư Thiết kế & Thẩm tra",
        sub: "Ưu tiên tính BOD, trắc dọc HGL, dựng 3D 5-Layer, xuất .DXF 7 layer & dự toán BOQ."
      },
      en: {
        pill: "📐 Design Eng",
        title: "Process & Civil Design Workspace",
        sub: "Focused on BOD sizing, HGL hydraulics, 3D 5-Layer CAD, 7-layer .DXF & BOQ."
      },
      es: {
        pill: "📐 Ing. Diseño",
        title: "Espacio de Diseño de Procesos y Civil",
        sub: "Cálculo BOD, perfil hidráulico HGL, CAD 3D de 5 capas, .DXF de 7 capas y BOQ."
      },
      ja: {
        pill: "📐 設計エンジニア",
        title: "プロセス・土木設計ワークスペース",
        sub: "BOD設計、水理縦断図HGL、5層3D CAD、7層.DXF出力・概算BOQに最適化。"
      },
      zh: {
        pill: "📐 设计工程师",
        title: "工艺与土建设计空间",
        sub: "聚焦 BOD 核算、水力高程 HGL、5层 3D CAD、7图层 .DXF 与概算 BOQ。"
      },
      ar: {
        pill: "📐 مهندس تصميم",
        title: "مساحة مهندس التصميم والـ CAD",
        sub: "تحجيم BOD، خط الهيدروليكا HGL، تصميم 3D من 5 طبقات، وتصدير .DXF وBOQ."
      },
      labs: [
        "simulations/custom_process_builder.html",
        "simulations/industrial_upgrade_5000_lab.html",
        "simulations/tank_tetris_retrofit_lab.html",
        "simulations/hydraulic_profile_lab.html",
        "simulations/tank_buoyancy_lab.html",
        "simulations/monolithic_plant_3d.html",
        "simulations/cooling_tower_reuse_lab.html",
        "simulations/uasb_biogas_lab.html"
      ],
      actions: [
        {
          vi: "🏗️ Dựng 3D CAD & Xuất .DXF",
          en: "🏗️ Launch 3D CAD & .DXF",
          es: "🏗️ Abrir 3D CAD y .DXF",
          ja: "🏗️ 3D CAD・.DXF出力",
          zh: "🏗️ 启动 3D CAD 与 .DXF",
          ar: "🏗️ افتح 3D CAD و.DXF",
          kind: "primary",
          target: "tab:builder"
        },
        {
          vi: "📐 Trắc dọc thủy lực HGL",
          en: "📐 HGL Hydraulic Profile",
          es: "📐 Perfil Hidráulico HGL",
          ja: "📐 水理縦断図 HGL",
          zh: "📐 水力高程图 HGL",
          ar: "📐 خط الهيدروليكا HGL",
          kind: "secondary",
          target: "lab:simulations/hydraulic_profile_lab.html"
        },
        {
          vi: "🤖 Đồng thiết kế AI",
          en: "🤖 AI Design Copilot",
          es: "🤖 Copiloto de Diseño IA",
          ja: "🤖 AI設計アシスタント",
          zh: "🤖 AI 设计副驾",
          ar: "🤖 مساعد التصميم AI",
          kind: "secondary",
          target: "tab:ai"
        }
      ]
    },
    field: {
      vi: {
        pill: "👷 Thi công & Vận hành",
        title: "Không gian Hiện trường & Vận hành Trạm",
        sub: "Mở nhanh Camera GPS + AI Vision, Đồng hồ SV30, Đo ồn phòng máy & Thủy bình độ dốc."
      },
      en: {
        pill: "👷 Field & Ops",
        title: "Field Commissioning & Operations",
        sub: "1-tap GPS Camera AI Vision, SV30 Timer, Blower Noise dB Meter & Slope Level."
      },
      es: {
        pill: "👷 Campo y Oper.",
        title: "Operación en Planta y Puesta en Marcha",
        sub: "Cámara GPS + IA Visión, Temporizador SV30, Sonómetro dB y Nivel de Pendiente."
      },
      ja: {
        pill: "👷 現場・運転管理",
        title: "現場点検・運転管理ワークスペース",
        sub: "GPSカメラAI診断、SV30タイマー、ブロワ騒音計dB、勾配水準器をワンタップ起動。"
      },
      zh: {
        pill: "👷 现场与运维",
        title: "现场调试与水厂运维空间",
        sub: "一键启动 GPS 拍照 AI 诊断、SV30 计时器、鼓风机分贝仪与坡度水平仪。"
      },
      ar: {
        pill: "👷 ميدان وتشغيل",
        title: "مساحة التشغيل والميدان",
        sub: "كاميرا GPS مع AI Vision، مؤقت SV30، مقياس الضوضاء dB وميزان الميل بلمسة واحدة."
      },
      labs: [
        "simulations/aerotank_ecosystem.html",
        "simulations/aeration_vfd_lab.html",
        "simulations/mbr_fouling_lab.html",
        "simulations/sludge_dewatering_lab.html",
        "simulations/daf_flotation_lab.html",
        "simulations/tank_buoyancy_lab.html",
        "simulations/h2s_sewer_corrosion_lab.html",
        "simulations/septic_slots_cutaway.html"
      ],
      actions: [
        {
          vi: "📸 Chụp SV30 + AI Vision",
          en: "📸 SV30 Photo AI",
          es: "📸 Foto SV30 IA",
          ja: "📸 SV30 AI診断",
          zh: "📸 SV30 拍照 AI",
          ar: "📸 صور SV30 AI",
          kind: "gold",
          target: "field:camera"
        },
        {
          vi: "🧪 Đồng hồ SV30",
          en: "🧪 SV30 Timer",
          es: "🧪 Reloj SV30",
          ja: "🧪 SV30計時",
          zh: "🧪 SV30 计时",
          ar: "🧪 مؤقت SV30",
          kind: "primary",
          target: "field:logs"
        },
        {
          vi: "🔊 Đo ồn dB",
          en: "🔊 Noise dB",
          es: "🔊 Ruido dB",
          ja: "🔊 騒音計 dB",
          zh: "🔊 噪音 dB",
          ar: "🔊 الضوضاء dB",
          kind: "secondary",
          target: "field:noise"
        },
        {
          vi: "📐 Độ dốc / Máng",
          en: "📐 Slope Level",
          es: "📐 Pendiente",
          ja: "📐 勾配・水平",
          zh: "📐 坡度水平",
          ar: "📐 ميزان الميل",
          kind: "secondary",
          target: "field:slope"
        }
      ]
    },
    research: {
      vi: {
        pill: "🔬 Học viên Cao học / NCS",
        title: "Không gian Nghiên cứu & Công nghệ Nâng cao",
        sub: "Báo cáo Nghiên cứu Mở (#01–#05: Biogas/UASB PI-AD, Tắc nghẽn màng MBR PI-MBR, Kim loại nặng GeoChem-Tobit, Sốc độc N₂O & PINN-ASM1), UF-RO-AOP & Deep RAG."
      },
      en: {
        pill: "🔬 MSc / PhD",
        title: "Advanced Kinetics & Research Workspace",
        sub: "Open Research Notes (#01–#05: PI-AD Biogas/UASB, PI-MBR Membrane Fouling, GeoChem-Tobit River Metals, Tropical N₂O & PINN-ASM1), UF-RO-AOP & Deep RAG."
      },
      es: {
        pill: "🔬 MSc / PhD",
        title: "Investigación y Cinética Avanzada",
        sub: "Notas de Investigación Abierta (#01–#05: Biogás UASB PI-AD, MBR, Metales GeoChem-Tobit, N₂O y PINN-ASM1), UF-RO-AOP y Deep RAG."
      },
      ja: {
        pill: "🔬 修士・博士研究",
        title: "高度反応動力学・研究ワークスペース",
        sub: "オープン研究ノート（#01–#05：嫌気性UASB PI-AD・MBR膜・重金属・N₂O・PINN-ASM1）、UF-RO-AOPおよびDeep RAGに特化。"
      },
      zh: {
        pill: "🔬 硕博科研",
        title: "高级动力学与科研空间",
        sub: "开放科研报告（#01–#05：厌氧沼气 UASB PI-AD、MBR 膜污染、重金属 GeoChem-Tobit、N₂O 与 PINN-ASM1）、UF-RO-AOP 与 Deep RAG。"
      },
      ar: {
        pill: "🔬 باحث / دراسات عليا",
        title: "مساحة البحث والحركية المتقدمة",
        sub: "تقارير البحث المفتوح (#01–#05: الغاز الحيوي UASB، أغشية MBR، المعادن الثقيلة، N₂O وPINN-ASM1)، UF-RO-AOP وDeep RAG."
      },
      labs: [
        "simulations/cooling_tower_reuse_lab.html",
        "simulations/newater_multibarrier_lab.html",
        "simulations/industrial_upgrade_5000_lab.html",
        "simulations/mbr_fouling_lab.html",
        "simulations/uasb_biogas_lab.html",
        "simulations/alkalinity_nitrification_lab.html",
        "simulations/oxygen_zones_triad.html"
      ],
      actions: [
        {
          vi: "📄 Nghiên cứu Mở (#01–#05)",
          en: "📄 Open Research (#01–#05)",
          es: "📄 Investigación (#01–#05)",
          ja: "📄 研究ノート (#01–#05)",
          zh: "📄 开放科研 (#01–#05)",
          ar: "📄 البحث المفتوح (#01–#05)",
          kind: "primary",
          target: "page:assets/research/index.html?note=05"
        },
        {
          vi: "🤖 Tra cứu Deep RAG",
          en: "🤖 Query Deep RAG",
          es: "🤖 Consultar Deep RAG",
          ja: "🤖 Deep RAG 検索",
          zh: "🤖 检索 Deep RAG",
          ar: "🤖 بحث Deep RAG",
          kind: "secondary",
          target: "tab:ai"
        },
        {
          vi: "💧 UF-RO-AOP",
          en: "💧 UF-RO-AOP",
          es: "💧 UF-RO-AOP",
          ja: "💧 UF-RO-AOP",
          zh: "💧 UF-RO-AOP",
          ar: "💧 UF-RO-AOP",
          kind: "secondary",
          target: "lab:simulations/newater_multibarrier_lab.html"
        },
        {
          vi: "🏗️ Thiết kế 3D",
          en: "🏗️ 3D Studio",
          es: "🏗️ Diseño 3D",
          ja: "🏗️ 3D設計",
          zh: "🏗️ 3D 建模",
          ar: "🏗️ تصميم 3D",
          kind: "secondary",
          target: "tab:builder"
        }
      ]
    }
  };

  /* Extensible Open Research Notes registry surfaced inside MSc / PhD (100% offline via Hybrid OTA) */
  var RESEARCH_NOTES = [
    {
      id: "note05",
      href: "assets/research/index.html?note=05",
      thumb: "assets/research/note05/fig15_120day_biogas_economics.png?v=1",
      searchTags: "research note05 anaerobic biogas uasb vfa fos tac alkalinity souring crash ammonia nh3 fan caustic naoh nahco3 adm1 am2 bernard ky khi chua be khi sinh hoc tinh bot san bia giet mo nghien cuu bao cao 05",
      vi: {
        badge: "🧪 Nghiên cứu Mở · Báo cáo #05 · Mới · Offline",
        title: "Cảm biến mềm Kỵ khí PI-AD (VFA/FOS-TAC), Nghịch lý Châm kiềm NH₃ & Kinh tế Biogas 120 ngày",
        desc: "Ước lượng VFA ẩn (0 máy đo, −90,8% lỗi OOD, cảnh báo sớm +2,32 ngày), phân lập 5 nhóm sự cố 92% (chặn sai lệch pH ±0,35), phơi bày bẫy châm NaOH khi ức chế NH₃ & đứng #1 lợi nhuận 120 ngày (0 sự cố sập bể)."
      },
      en: {
        badge: "🧪 Open Research · Note #05 · Latest · Offline",
        title: "PI-AD Anaerobic VFA/FOS-TAC Soft-Sensing, Free-Ammonia Alkali Paradox & 120-Day Biogas Control",
        desc: "Zero-training VFA/FOS-TAC observer (−90.8% OOD MAE, +2.32 d lead), 92% 5-class fault isolation, Free-Ammonia NaOH crash trap, and #1 120-day net profit (0 crashes) across 3 industrial plants."
      },
      es: {
        badge: "🧪 Investigación Abierta · Nota #05 · Nuevo",
        title: "Sensor Virtual Anaerobio PI-AD (VFA/FOS-TAC), Paradoja de NH₃ y Control de Biogás 120 Días",
        desc: "Estima AGV ocultos sin medidor (−90,8% error OOD, +2,32 d alerta), aísla 5 fallos (92%), expone la trampa de NaOH por NH₃ y logra 0 colapsos con beneficio #1 en 120 días."
      },
      ja: {
        badge: "🧪 オープン研究 · ノート #05 · 最新",
        title: "嫌気性UASB物理ソフトセンサ (PI-AD)、遊離アンモニア苛性ソーダ逆説と120日バイオガス制御",
        desc: "VFA計不要でOOD誤差−90.8%・+2.32日早期警報、5クラス異常分離92%、NH₃阻害下のNaOH暴走を回避し3工場すべてで酸敗0回・純利益1位。"
      },
      zh: {
        badge: "🧪 开放科研 · 报告 #05 · 最新",
        title: "厌氧 UASB 气液电荷平衡软测量 (PI-AD)、游离氨加碱悖论与 120 天沼气经济控制",
        desc: "零 VFA 仪表实现 OOD 误差 −90.8% 与提前 2.32 天预警，92% 五类故障隔离，揭示游离氨盲目加碱致崩陷阱并在 3 类工厂实现 0 次酸化崩溃与净利第 1。"
      },
      ar: {
        badge: "🧪 البحث المفتوح · تقرير #05 · جديد",
        title: "الاستشعار الافتراضي للغاز الحيوي (PI-AD)، مفارقة قلوية الأمونيا NH₃ والتحكم لـ 120 يوماً",
        desc: "تقدير الأحماض الدهنية المتطايرة بدون جهاز (−90.8% خطأ OOD، إنذار قبل 2.32 يوم)، عزل 5 أعطال بدقة 92%، ومنع انهيارات الهضم بتحقيق أعلى ربح صافي خلال 120 يوماً."
      }
    },
    {
      id: "note04",
      href: "assets/research/index.html?note=04",
      thumb: "assets/research/note04/fig12_180day_lifecycle_control.png?v=1",
      searchTags: "research note04 mbr membrane fouling tmp jump nghẹt màng sợi rỗng pvdf air scour ceb cip naocl chlorine aging lifecycle cost eco mbr pi cho fane meng nghien cuu bao cao 04",
      vi: {
        badge: "🧪 Nghiên cứu Mở · Báo cáo #04 · Offline",
        title: "Phân tách Trở lực Lọc màng MBR (PI-MBR), Cảnh báo Tăng vọt TMP & Tối ưu Vòng đời 180 ngày",
        desc: "Phân tách lớp bánh bùn R_c và tắc lỗ màng EPS R_p (0 mẫu phân tích EPS), cảnh báo tăng đột biến TMP sớm +5,4 ngày (−70% RUL MAE), phân tích nghịch lý sục khí cọ rửa & tối ưu Eco-MBR-PI (0 CIP, tuổi thọ PVDF 5,8–7,3 năm)."
      },
      en: {
        badge: "🧪 Open Research · Note #04 · Offline",
        title: "PI-MBR Resistance Decomposition, Sub-Critical TMP-Jump Warning & 180-Day Lifecycle Control",
        desc: "Decomposes hidden cake R_c vs. pore EPS R_p (0 lab assays), warns +5.4 d ahead of EPS TMP jumps (−70% RUL MAE), exposes air-scour breakage, and cuts lifecycle cost with 0 emergency CIPs (5.8–7.3 yr PVDF life)."
      },
      es: {
        badge: "🧪 Investigación Abierta · Nota #04",
        title: "Descomposición PI-MBR, Alerta de Salto TMP y Control de Ciclo de Vida 180 Días",
        desc: "Separa torta R_c vs. poros EPS R_p sin ensayos, alerta +5,4 d antes de saltos TMP y logra 0 CIP de emergencia con vida útil PVDF de 5,8–7,3 años."
      },
      ja: {
        badge: "🧪 オープン研究 · ノート #04",
        title: "PI-MBR 膜抵抗分離・TMP急上昇早期警報・180日ライフサイクル最適制御",
        desc: "分析不要でケーキR_cと細孔EPS R_pを分離、+5.4日前にTMPジャンプを予知し、緊急CIP 0回・PVDF寿命5.8–7.3年を達成。"
      },
      zh: {
        badge: "🧪 开放科研 · 报告 #04",
        title: "中空纤维 MBR 阻力物理分解 (PI-MBR)、跨膜压差跳变预警与 180 天全寿命优化",
        desc: "零化验分离滤饼 R_c 与孔堵 R_p，提前 5.4 天预警 EPS 压差跳变，揭露过曝气碎絮悖论并实现 0 次紧急 CIP（PVDF 寿命 5.8–7.3 年）。"
      },
      ar: {
        badge: "🧪 البحث المفتوح · تقرير #04",
        title: "تفكيك مقاومة أغشية MBR (PI-MBR)، الإنذار المبكر لقفزات TMP والتحكم طوال 180 يوماً",
        desc: "فصل فوري بين الكعكة القابلة للإزالة وانسداد المسام بدون تحاليل مخبرية، إنذار مبكر قبل 5.4 أيام وتقليل تكلفة الدورة الكاملة مع 0 غسيل CIP طارئ."
      }
    },
    {
      id: "note03",
      href: "assets/research/index.html?note=03",
      thumb: "assets/research/note03/fig9_transfer_conformal_screening.png?v=1",
      searchTags: "research note03 heavy metals kim loai nang geochem tobit olsen reml mdl censoring usgs saigon river qcvn 08 conformal icp ms screening transfer fe mn cu pb as zn nghien cuu bao cao 03",
      vi: {
        badge: "🧪 Nghiên cứu Mở · Báo cáo #03 · Offline",
        title: "Cảm biến mềm Kim loại nặng nước mặt (GeoChem-Tobit) & Sàng lọc Conformal ICP-MS",
        desc: "2.738 mẫu quan trắc USGS (2000–2023): Olsen-REML hạ −37% RMSE ở 70% dưới ngưỡng phát hiện &lt;MDL, chuyển giao xuyên 3.000 km đạt 92,8% Fac2 từ 10 mẫu, và sàng lọc Conformal bắt 100% ca vượt Pb ≥ 10 µg/L tiết kiệm 64% chi phí phân tích."
      },
      en: {
        badge: "🧪 Open Research · Note #03 · Offline",
        title: "GeoChem-Tobit River Heavy-Metal Soft-Sensing & Split-Conformal ICP-MS Screening",
        desc: "2,738 real USGS records (2000–2023): Olsen-REML cuts −37% RMSE at 70% &lt;MDL, 3,000-km transfer hits 92.8% Fac2 from 10 grabs, and Conformal screening catches 100% Pb violations saving 64% lab cost."
      },
      es: {
        badge: "🧪 Investigación Abierta · Nota #03",
        title: "GeoChem-Tobit para Metales Pesados en Ríos y Cribado Conformal ICP-MS",
        desc: "2.738 registros reales USGS (2000–2023): −37% RMSE en 70% &lt;MDL, transferencia 3.000 km (92,8% Fac2 con 10 muestras) y cribado Conformal que ahorra 64% de ensayos ICP-MS."
      },
      ja: {
        badge: "🧪 オープン研究 · ノート #03",
        title: "河川重金属ソフトセンサ(GeoChem-Tobit)とConformal ICP-MSスクリーニング",
        desc: "USGS実測2,738件(2000–2023)：70%&lt;MDLでRMSE −37%、10試料で3,000km流域転移92.8% Fac2、Pb超過100%検知しつつICP-MS検査64%削減。"
      },
      zh: {
        badge: "🧪 开放科研 · 报告 #03",
        title: "河流重金属左删失软测量 (GeoChem-Tobit) 与 Conformal ICP-MS 筛查",
        desc: "2,738 条 USGS 实测记录 (2000–2023)：70% &lt;MDL 降误差 37%，10 个当地样本跨 3,000 km 迁移达 92.8% Fac2，Conformal 100% 捕获铅超标并节省 64% 实验室成本。"
      },
      ar: {
        badge: "🧪 البحث المفتوح · تقرير #03",
        title: "الاستشعار الافتراضي للمعادن الثقيلة (GeoChem-Tobit) وفحص Conformal ICP-MS",
        desc: "2,738 سجل USGS حقيقي (2000–2023): تقليل RMSE بنسبة 37% عند 70% &lt;MDL، نقل عبر 3,000 كم بـ 10 عينات، وتوفير 64% من تحاليل ICP-MS مع رصد 100% لتجاوزات الرصاص."
      }
    },
    {
      id: "note02",
      href: "assets/research/index.html?note=02",
      thumb: "assets/research/note02/fig6_carbon_n2o_control.png?v=1",
      searchTags: "research note02 tropical toxic shock inverse pinn mhe fault isolation biofouling alkalinity n2o ghg carbon footprint nghien cuu bao cao 02 soc doc khi nha kinh",
      vi: {
        badge: "🧪 Nghiên cứu Mở · Báo cáo #02 · Offline",
        title: "Nhận dạng sốc độc tố nhiệt đới (+10h), Phân lập sự cố DO & Tự kiểm toán Khí nhà kính N₂O",
        desc: "Bản sao số 160-ODE BSM1-Tropical-GHG (28°C), cảnh báo sốc độc tố sớm +10h (0 cảm biến NH₄), phân lập sự cố 91,7% và tự kiểm toán phát thải dinitơ oxit N₂O trên lưới điện VN/US/EU."
      },
      en: {
        badge: "🧪 Open Research · Note #02 · Offline",
        title: "Tropical Toxic-Shock Early Warning (+10h), Fault Isolation & N₂O Carbon Audit",
        desc: "160-ODE BSM1-Tropical-GHG (28°C), +10h causal shock warning (0 NH₄ meters), 91.7% fault isolation, and honest Note #01 N₂O carbon-swapping audit across EU/US/VN grids."
      },
      es: {
        badge: "🧪 Investigación Abierta · Nota #02",
        title: "Alerta Temprana de Choque Tóxico (+10h), Aislamiento de Fallos y Auditoría N₂O",
        desc: "Gemelo 160-EDO BSM1-Tropical-GHG (28°C), alerta causal +10h, aislamiento 91,7% y frontera de carbono N₂O+electricidad en redes EU/US/VN."
      },
      ja: {
        badge: "🧪 オープン研究 · ノート #02",
        title: "熱帯毒性ショック早期警報(+10h)・異常分離・N₂Oカーボン監査",
        desc: "160-ODE BSM1-Tropical-GHG(28°C)、+10h因果警報、91.7%異常分離、EU/US/VN電力網でのN₂O・電力トレードオフ対話解析。"
      },
      zh: {
        badge: "🧪 开放科研 · 报告 #02",
        title: "热带毒性冲击预警(+10h)、多区故障隔离与 N₂O 碳足迹自审计",
        desc: "160-ODE 热带 BSM1-GHG (28°C)、+10h 因果预警、91.7% 故障隔离及 EU/US/VN 电网 N₂O 污染转移交互式前沿。"
      },
      ar: {
        badge: "🧪 البحث المفتوح · تقرير #02",
        title: "إنذار الصدمة السامة (+10 ساعات)، عزل الأعطال وتدقيق البصمة الكربونية N₂O",
        desc: "نموذج 160-ODE الاستوائي (28°م)، إنذار مبكر +10 ساعات، عزل أعطال 91.7% ومستكشف تفاعلي لانبعاثات N₂O والكهرباء."
      }
    },
    {
      id: "note01",
      href: "assets/research/index.html?note=01",
      thumb: "assets/research/note01/fig3_conformal_aeration_control.png?v=1",
      searchTags: "research pinn asm1 bsm1 conformal aeration drift minimal scada uci nghien cuu bao cao khoa hoc cam bien ao suc khi",
      vi: {
        badge: "📄 Nghiên cứu Mở · Báo cáo #01 · Offline",
        title: "Cảm biến mềm PINN-ASM1, Tự hiệu chuẩn DO & Điều khiển Sục khí Giảm dần Conformal",
        desc: "Bản sao số 145-ODE IWA BSM1 (sai số 7,15×10⁻⁹), kiểm định Minimal SCADA, thích nghi mưa bão không nhãn, đường biên Pareto tương tác & dữ liệu JSON gốc."
      },
      en: {
        badge: "📄 Open Research · Note #01 · Offline",
        title: "PINN-ASM1 Soft-Sensing, DO Drift Calibration & Conformal Aeration Control",
        desc: "Verified 145-ODE IWA BSM1 twin (7.15×10⁻⁹), Minimal-SCADA ablation, unlabeled storm adaptation, interactive Pareto explorer & raw audit JSON."
      },
      es: {
        badge: "📄 Investigación Abierta · Nota #01",
        title: "Sensado Virtual PINN-ASM1, Autocalibración DO y Control Conformal",
        desc: "Gemelo IWA BSM1 de 145 EDO (7,15×10⁻⁹), ablación Minimal SCADA, adaptación a tormentas sin etiquetas y frontera de Pareto interactiva."
      },
      ja: {
        badge: "📄 オープン研究 · ノート #01",
        title: "PINN-ASM1 ソフトセンサ、DOドリフト自己校正・Conformal曝気制御",
        desc: "145-ODE IWA BSM1検証（誤差7.15×10⁻⁹）、Minimal SCADA検証、暴風雨適応および対話型パレート探索・生JSONデータ公開。"
      },
      zh: {
        badge: "📄 开放科研 · 报告 #01",
        title: "PINN-ASM1 软测量、DO 漂移自校准与 Conformal 曝气控制",
        desc: "145-ODE IWA BSM1 基准验证（7.15×10⁻⁹）、极简 SCADA 消融、无标签暴雨自适应、交互式 Pareto 前沿与原始审计 JSON。"
      },
      ar: {
        badge: "📄 البحث المفتوح · تقرير #01",
        title: "الاستشعار الافتراضي PINN-ASM1، معايرة انحراف DO وتحكم التهوية Conformal",
        desc: "نموذج IWA BSM1 بـ145 معادلة تفاضلية (7.15×10⁻⁹)، اختبار Minimal SCADA، التكيف مع العواصف ومستكشف باريتو التفاعلي."
      }
    }
  ];

  function getActiveRole() {
    try {
      var r = String(localStorage.getItem(ROLE_KEY) || "all").toLowerCase();
      return ROLE_DEFS[r] ? r : "all";
    } catch (_) {
      return "all";
    }
  }

  function setActiveRole(roleId) {
    var clean = ROLE_DEFS[roleId] ? roleId : "all";
    roleShowAll = false;
    window.__WT_USER_ROLE__ = clean;
    try { localStorage.setItem(ROLE_KEY, clean); } catch (_) {}
    renderRoleWorkspace();
    applyRoleLabFilter();
  }

  function applyBodyClasses() {
    if (!document.body) return;
    document.body.classList.add("wt-native-app");
    if (isIframe) document.body.classList.add("wt-in-iframe");
    if (isPlaySafe) document.body.classList.add("wt-play-safe");
    if (hasPlayBilling()) document.body.classList.add("wt-play-billing");
    var path = (location.pathname || "").toLowerCase();
    if (path.indexOf("study_pack") !== -1) {
      document.body.classList.add("wt-page-studypack");
    }
    if (path.indexOf("custom_process_builder") !== -1) {
      document.body.classList.add("wt-page-builder");
    }
    if (path.indexOf("research") !== -1) {
      document.body.classList.add("wt-page-research");
    }
    applyFieldModeClass(isFieldMode());
  }

  function getLang() {
    var raw = "vi";
    try {
      if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        raw = window.WaterTechI18n.getLang();
      } else {
        raw = localStorage.getItem("wt_lang") || document.documentElement.lang || "vi";
      }
    } catch (_) {}
    var code = String(raw || "vi").toLowerCase().slice(0, 2);
    return ["vi", "en", "es", "ja", "zh", "ar"].indexOf(code) !== -1 ? code : "en";
  }

  function getUnitPref() {
    try {
      if (window.WaterTechUnits && typeof window.WaterTechUnits.getPref === "function") {
        return window.WaterTechUnits.getPref();
      }
      var p = String(localStorage.getItem("wt_unit_pref") || "auto").toLowerCase();
      return ["auto", "si", "us"].indexOf(p) !== -1 ? p : "auto";
    } catch (_) {
      return "auto";
    }
  }

  function getEffectiveUnitSys() {
    try {
      if (window.WaterTechUnits && typeof window.WaterTechUnits.getSystem === "function") {
        return window.WaterTechUnits.getSystem(getLang());
      }
    } catch (_) {}
    var p = getUnitPref();
    if (p === "si" || p === "us") return p;
    return getLang() === "en" ? "us" : "si";
  }

  function setUnitPref(pref) {
    if (window.WaterTechUnits && typeof window.WaterTechUnits.setPref === "function") {
      window.WaterTechUnits.setPref(pref);
    } else {
      var clean = ["auto", "si", "us"].indexOf(pref) !== -1 ? pref : "auto";
      try { localStorage.setItem("wt_unit_pref", clean); } catch (_) {}
      var sys = clean === "auto" ? (getLang() === "en" ? "us" : "si") : clean;
      window.dispatchEvent(new CustomEvent("watertech:unitchange", { detail: { pref: clean, system: sys, lang: getLang() } }));
    }
  }

  function uiText() {
    var l = getLang();
    var baseEn = {
      labs: "Labs",
      study: "Study",
      builder: "3D CAD",
      field: "Field",
      ai: "AI Tutor",
      settings: "Settings",
      settingsTitle: "App Settings",
      tabDisplay: "🎨 Display",
      tabUtils: "🎧 Utilities",
      tabAccount: "🛡️ Account",
      tabPacks: "📦 Packs",
      packsLbl: "📦 Device Check & Offline Packs",
      packsDeviceLbl: "⚙️ Device capabilities",
      packsChecking: "⏳ Checking RAM / CPU / storage / Android…",
      packsNoCaps: "ℹ️ Device capabilities unavailable (requires newer Android app).",
      packsRefresh: "🔄 Re-check device",
      packsEligible: "✅ Compatible",
      packsNotEligible: "⚠️ Not enough resources",
      packsPlanned: "🔜 Coming soon",
      packsBundled: "📦 Bundled",
      packsInstalled: "✅ Installed",
      packsAvailable: "⬇️ Available",
      packsAiHint: "Download / remove under Account → Offline AI Pro.",
      packsSuggestion: "✨ Suggested packs for this device",
      packsNote: "Installed packs run 100% offline (pump pits, remote plants). Pack catalog updates automatically via OTA.",
      roleLbl: "Workspace Mode (By Role)",
      fieldModeLbl: "Control Size Mode (Balanced / Field Engineer)",
      fieldModeOff: "📐 Standard (Balanced)",
      fieldModeOn: "🧤 Field Mode (Large)",
      fieldModeHint: "Default keeps compact, evenly aligned controls. Turn on Field Mode outdoors or with gloves to enable uniform −/+ steppers and larger tap targets across all 23 labs.",
      themeLbl: "Appearance",
      dark: "🌙 Dark",
      light: "☀️ Light",
      langLbl: "Language (6 Editions)",
      unitLbl: "Engineering Units (Auto / SI / US)",
      unitAuto: "🌐 Auto (By Lang)",
      unitSi: "📏 SI (m³/d · kg · bar)",
      unitUs: "🇺🇸 US (MGD · lbs · PSI)",
      unitHint: function (sys) { return "Active: " + (sys === "us" ? "US Customary (MGD, lbs/d, PSI, ft)" : "SI Metric (m³/d, kg/d, bar, m)") + " · Auto switches SI ↔ US with language."; },
      audioLbl: "Focus Radio & Env News (88.5 · Background)",
      audioOpen: "🎧 Toggle Focus Radio",
      radioPlay: "▶ Play Focus Radio",
      radioStop: "⏹ Stop Radio",
      radioDial: "📻 Station Dial (88.5 FM)",
      fieldLbl: "🧰 Field Engineer Toolkit (Camera AI · dB · Slope · SV30)",
      fieldOpenToolkit: "🧰 Open Field Engineer Toolkit",
      fieldToolkitBtnTip: "Field Engineer Toolkit",
      sv30Start: "🧪 Start SV30 (30m + 120m)",
      sv30Demo: "⚡ 1m Test",
      sv30Stop: "⏹ Stop SV30",
      sv30Idle: "Runs with screen off: alerts at 30 min (SV30 reading) & 120 min (Rising N₂ check).",
      wakeOn: "☀️ Keep Screen On: ON",
      wakeOff: "🌙 Keep Screen On: OFF",
      widgetLbl: "📲 Android Home Screen Widgets",
      widgetDesc: "Pin Flashcard & Streak or 1-tap SV30 / 3D / AI shortcut bar directly onto your Home Screen:",
      widgetPinStudy: "📌 Pin Study Card (4×2)",
      widgetPinField: "📌 Pin SV30 & Tools (4×1)",
      widgetPinned: "✅ Home Screen pin prompt opened!",
      widgetManual: "ℹ️ Long-press your Home Screen → Widgets → choose WaterTech Explained.",
      vipLbl: "WaterTech Open Edition",
      vipActive: "✓ 100% Free Edition · All 30 Labs, 33 Calculators, 3D CAD/DXF/BOQ & Offline AI unlocked (no ads, no paywall).",
      vipFree: "✓ 100% Free Edition · All 30 Labs, 33 Calculators, 3D CAD/DXF/BOQ & Offline AI unlocked (no ads, no paywall).",
      vipManage: "✓ Unlocked",
      vipUnlock: "✓ Unlocked",
      secLbl: "🛡️ Hardware Security & Privacy",
      secSyncBtn: "🔐 Sync Keystore",
      secPrivacyBtn: "📜 Privacy Policy",
      secWipeBtn: "🗑️ Erase Local Data",
      secWipeConfirm: "Erase all saved local preferences, field logs, and study progress from this device?",
      secSyncedMsg: "✅ Credentials encrypted & synced to Hardware Android Keystore (AES-256-GCM)!",
      aiProLbl: "🧠 Offline Engineering AI (6-Lang · Free Local LLM)",
      aiProDownload: "⬇️ Download Offline AI",
      aiProCancel: "⏹ Cancel",
      aiProDelete: "🗑️ Delete Model",
      aiProDeleteConfirm: "Delete the selected offline AI model to free device storage?",
      aiProToggleOn: "🧠 Offline AI: ON",
      aiProToggleOff: "🧠 Offline AI: OFF",
      aiProNotInstalled: "Optional on-device LLM (0 network, grounded in top-2 verified KB cards). Download on Wi-Fi.",
      aiProReady: "✅ Installed & SHA-256 verified · Ready for offline Q&A!",
      aiProLowRam: "⚠️ Below recommended RAM for this tier — choose Standard 1.7B or Instant Offline Router (1 MB).",
      aiProNeedVip: "",
      otaLbl: "Offline Lab Sync (Hybrid OTA)",
      otaCheck: "🔄 Check for New Labs",
      otaChecking: "⏳ Checking...",
      otaReset: "↺ Factory Reset",
      otaUpToDate: "Up to date",
      otaReload: "✨ Update ready — tap to reload",
      recentTitle: "⏱️ Recently Opened",
      recentClear: "Clear",
      clearFilter: "✕ Clear",
      gloveOn: "🧤 Glove: ON",
      gloveOff: "🧤 Glove: OFF",
      showTopLabs: function (n) { return "▲ Show top " + n + " focused labs"; },
      showMoreLabs: function (m, tot) { return "▾ Show " + m + " more labs (All " + tot + ")"; },
      searchPlaceholder: "Search labs, formulas..."
    };
    if (l === "vi") {
      return Object.assign({}, baseEn, {
        labs: "Mô phỏng",
        study: "Ôn thi",
        builder: "3D CAD",
        field: "Hiện trường",
        ai: "Trợ lý AI",
        settings: "Cài đặt",
        settingsTitle: "Cài đặt Hệ thống",
        tabDisplay: "🎨 Giao diện",
        tabUtils: "🎧 Tiện ích",
        tabAccount: "🛡️ Tài khoản",
        tabPacks: "📦 Gói",
        packsLbl: "📦 Kiểm tra cấu hình máy & Gói Offline",
        packsDeviceLbl: "⚙️ Cấu hình thiết bị",
        packsChecking: "⏳ Đang kiểm tra RAM / CPU / bộ nhớ / Android…",
        packsNoCaps: "ℹ️ Chưa đọc được cấu hình máy (cần app Android bản mới).",
        packsRefresh: "🔄 Kiểm tra lại",
        packsEligible: "✅ Phù hợp",
        packsNotEligible: "⚠️ Chưa đủ điều kiện",
        packsPlanned: "🔜 Sắp phát hành",
        packsBundled: "📦 Đã có sẵn",
        packsInstalled: "✅ Đã cài",
        packsAvailable: "⬇️ Có sẵn",
        packsAiHint: "Tải / xóa ở mục Tài khoản → AI Pro Offline.",
        packsSuggestion: "✨ Gói gợi ý cho máy này",
        packsNote: "Các gói đã cài hoạt động 100% không cần mạng (hầm bơm, trạm xa). Danh sách gói tự cập nhật qua OTA.",
        roleLbl: "Chế độ theo vai trò sử dụng",
        fieldModeLbl: "Chế độ thao tác (Cân đối / Kỹ sư Hiện trường)",
        fieldModeOff: "📐 Chuẩn (Cân đối)",
        fieldModeOn: "🧤 Hiện trường (Nút lớn)",
        fieldModeHint: "Mặc định giữ giao diện gọn, đều hàng. Bật Hiện trường khi đeo găng tay hoặc thao tác ngoài trời để hiện nút −/+ và tăng vùng bấm đồng đều trong cả 23 lab.",
        themeLbl: "Giao diện",
        dark: "🌙 Tối",
        light: "☀️ Sáng",
        langLbl: "Ngôn ngữ (6 thứ tiếng)",
        unitLbl: "Hệ đơn vị kỹ thuật (Tự động / SI / US)",
        unitAuto: "🌐 Tự động (Theo NN)",
        unitSi: "📏 Hệ SI (m³/ng · kg · bar)",
        unitUs: "🇺🇸 Hệ Mỹ (MGD · lbs · PSI)",
        unitHint: function (sys) { return "Đang dùng: " + (sys === "us" ? "Hệ Mỹ US (MGD, lbs/day, PSI, ft)" : "Hệ Mét SI (m³/ngày, kg/ngày, bar, m)") + " · Chế độ Tự động đổi theo ngôn ngữ."; },
        audioLbl: "Nhạc tập trung & Tin môi trường (88.5 · Chạy nền)",
        audioOpen: "🎧 Bật / Mở Focus Radio",
        radioPlay: "▶ Bật nhạc tập trung",
        radioStop: "⏹ Tắt nhạc",
        radioDial: "📻 Chọn kênh (88.5 FM)",
        fieldLbl: "🧰 Công cụ Hiện trường (Camera AI · dB · Độ dốc · SV30)",
        fieldOpenToolkit: "🧰 Mở Bộ Công cụ Hiện trường",
        fieldToolkitBtnTip: "Bộ Công cụ Hiện trường",
        sv30Start: "🧪 Bắt đầu SV30 (30p + 120p)",
        sv30Demo: "⚡ Thử 1p",
        sv30Stop: "⏹ Dừng SV30",
        sv30Idle: "Chạy nền kể cả khi khóa máy: báo đọc SV30 lúc 30p & kiểm tra bùn nổi N₂ lúc 120p.",
        wakeOn: "☀️ Giữ sáng màn hình: BẬT",
        wakeOff: "🌙 Giữ sáng màn hình: TẮT",
        widgetLbl: "📲 Widget Màn hình chính (Home Screen)",
        widgetDesc: "Ghim thẻ ôn công thức + chuỗi Streak hoặc bộ đếm SV30 & mở nhanh 3D/AI ngay ngoài màn hình chính:",
        widgetPinStudy: "📌 Ghim Widget Ôn thi (4×2)",
        widgetPinField: "📌 Ghim Widget SV30 (4×1)",
        widgetPinned: "✅ Đã mở hộp thoại ghim Widget ra Màn hình chính!",
        widgetManual: "ℹ️ Nhấn giữ khoảng trống Màn hình chính → Tiện ích (Widgets) → chọn WaterTech Explained.",
        vipLbl: "Phiên bản Miễn phí Mở rộng",
        vipActive: "✓ Miễn phí 100% · Đã mở trọn bộ 30 Lab, 33 Máy tính, 3D CAD/DXF/BOQ & AI Offline (không quảng cáo, không thu phí).",
        vipFree: "✓ Miễn phí 100% · Đã mở trọn bộ 30 Lab, 33 Máy tính, 3D CAD/DXF/BOQ & AI Offline (không quảng cáo, không thu phí).",
        vipManage: "✓ Đã mở khóa",
        vipUnlock: "✓ Đã mở khóa",
        secLbl: "🛡️ Bảo mật Phần cứng & Quyền riêng tư",
        secSyncBtn: "🔐 Đồng bộ Keystore",
        secPrivacyBtn: "📜 Chính sách Bảo mật",
        secWipeBtn: "🗑️ Xóa dữ liệu máy",
        secWipeConfirm: "Xóa toàn bộ thiết lập cục bộ, nhật ký hiện trường và tiến độ ôn tập trên thiết bị này?",
        secSyncedMsg: "✅ Đã mã hóa & đồng bộ thông tin vào Android Keystore AES-256-GCM!",
        aiProLbl: "🧠 AI Kỹ thuật Offline (6 Ngôn ngữ · Miễn phí)",
        aiProDownload: "⬇️ Tải gói AI Offline",
        aiProCancel: "⏹ Hủy tải",
        aiProDelete: "🗑️ Xóa model",
        aiProDeleteConfirm: "Xóa gói model AI Offline đã chọn để giải phóng bộ nhớ máy?",
        aiProToggleOn: "🧠 AI Offline: BẬT",
        aiProToggleOff: "🧠 AI Offline: TẮT",
        aiProNotInstalled: "Chạy thẳng trên máy (0 mạng, tự gắn 2 thẻ KB đã kiểm chứng chống bịa số). Nên tải qua Wi-Fi.",
        aiProReady: "✅ Đã cài & xác thực SHA-256 · Sẵn sàng hỏi đáp khi mất mạng!",
        aiProLowRam: "⚠️ Máy dưới mức RAM khuyến nghị cho gói này — hãy chọn Standard 1.7B hoặc Tra nhanh Offline (1 MB).",
        aiProNeedVip: "",
        otaLbl: "Cập nhật Lab Offline (Hybrid OTA)",
        otaCheck: "🔄 Kiểm tra Lab mới",
        otaChecking: "⏳ Đang kiểm tra...",
        otaReset: "↺ Bản gốc",
        otaUpToDate: "Đã ở bản mới nhất",
        otaReload: "✨ Có bản mới — bấm để tải lại",
        recentTitle: "⏱️ Vừa mở gần đây",
        recentClear: "Xóa",
        clearFilter: "✕ Xóa lọc",
        gloveOn: "🧤 Nút lớn: BẬT",
        gloveOff: "🧤 Nút lớn: TẮT",
        showTopLabs: function (n) { return "▲ Thu gọn về " + n + " Lab trọng tâm"; },
        showMoreLabs: function (m, tot) { return "▾ Xem thêm " + m + " bài mô phỏng khác (Tổng " + tot + ")"; },
        searchPlaceholder: "Tìm mô phỏng, công thức..."
      });
    }
    if (l === "es") {
      return Object.assign({}, baseEn, {
        labs: "Labs",
        study: "Estudio",
        builder: "3D CAD",
        field: "Campo",
        ai: "Tutor IA",
        settings: "Ajustes",
        settingsTitle: "Ajustes del Sistema",
        tabDisplay: "🎨 Pantalla",
        tabUtils: "🎧 Utilidades",
        tabAccount: "🛡️ Cuenta",
        tabPacks: "📦 Paquetes",
        packsLbl: "📦 Revisión del Dispositivo y Paquetes Offline",
        packsRefresh: "🔄 Comprobar de nuevo",
        packsEligible: "✅ Compatible",
        packsInstalled: "✅ Instalado",
        packsAvailable: "⬇️ Disponible",
        roleLbl: "Modo según Rol",
        fieldModeLbl: "Tamaño de Controles (Estándar / Campo)",
        fieldModeOff: "📐 Estándar",
        fieldModeOn: "🧤 Modo Campo (Grande)",
        fieldModeHint: "Activa el Modo Campo con guantes o en exteriores para mostrar botones −/+ y controles amplios.",
        themeLbl: "Apariencia",
        dark: "🌙 Oscuro",
        light: "☀️ Claro",
        langLbl: "Idioma (6 Ediciones)",
        unitLbl: "Sistema de Unidades (Auto / SI / US)",
        unitAuto: "🌐 Auto (Idioma)",
        unitSi: "📏 SI (m³/d · kg · bar)",
        unitUs: "🇺🇸 US (MGD · lbs · PSI)",
        unitHint: function (sys) { return "Activo: " + (sys === "us" ? "US (MGD, lbs/d, PSI, ft)" : "Métrico SI (m³/d, kg/d, bar, m)") + " · Auto cambia según idioma."; },
        audioLbl: "Radio de Enfoque y Noticias (88.5)",
        radioPlay: "▶ Reproducir Radio",
        radioStop: "⏹ Detener Radio",
        radioDial: "📻 Emisoras (88.5 FM)",
        wakeOn: "☀️ Pantalla Activa: SÍ",
        wakeOff: "🌙 Pantalla Activa: NO",
        widgetLbl: "📲 Widgets de Pantalla de Inicio",
        widgetPinStudy: "📌 Fijar Tarjeta Estudio (4×2)",
        widgetPinField: "📌 Fijar SV30 y Herramientas (4×1)",
        vipLbl: "Membresía VIP",
        vipActive: "★ VIP activo en este dispositivo",
        vipManage: "🔑 Ingresar / Gestionar Clave VIP",
        vipUnlock: "⚡ Activar VIP",
        secLbl: "🛡️ Seguridad de Hardware y Privacidad",
        secSyncBtn: "🔐 Sincronizar Keystore",
        secPrivacyBtn: "📜 Privacidad",
        secWipeBtn: "🗑️ Borrar Datos",
        aiProLbl: "🧠 IA Pro Offline (6 Idiomas · Opcional VIP)",
        aiProDownload: "⬇️ Descargar IA Offline",
        aiProDelete: "🗑️ Eliminar Modelo",
        otaLbl: "Sincronización Offline (Hybrid OTA)",
        otaCheck: "🔄 Buscar Nuevos Labs",
        otaChecking: "⏳ Comprobando...",
        otaReset: "↺ Restablecer",
        otaUpToDate: "Actualizado",
        otaReload: "✨ Actualización lista — recargar",
        recentTitle: "⏱️ Abiertos Recientemente",
        recentClear: "Limpiar",
        clearFilter: "✕ Limpiar",
        gloveOn: "🧤 Guantes: SÍ",
        gloveOff: "🧤 Guantes: NO",
        showTopLabs: function (n) { return "▲ Mostrar " + n + " labs principales"; },
        showMoreLabs: function (m, tot) { return "▾ Ver " + m + " labs más (Total " + tot + ")"; },
        searchPlaceholder: "Buscar labs, fórmulas..."
      });
    }
    if (l === "ja") {
      return Object.assign({}, baseEn, {
        labs: "ラボ",
        study: "学習",
        builder: "3D CAD",
        field: "現場",
        ai: "AI質問",
        settings: "設定",
        settingsTitle: "システム設定",
        tabDisplay: "🎨 表示",
        tabUtils: "🎧 ツール",
        tabAccount: "🛡️ アカウント",
        tabPacks: "📦 パック",
        packsLbl: "📦 端末スペック診断＆オフラインパック",
        packsDeviceLbl: "⚙️ 端末スペック",
        packsChecking: "⏳ RAM / CPU / ストレージを確認中…",
        packsRefresh: "🔄 再チェック",
        packsEligible: "✅ 対応",
        packsNotEligible: "⚠️ スペック不足",
        packsPlanned: "🔜 近日公開",
        packsBundled: "📦 同梱済",
        packsInstalled: "✅ 導入済",
        packsAvailable: "⬇️ 利用可能",
        roleLbl: "役割別ワークスペース",
        fieldModeLbl: "操作サイズ（標準 / 現場手袋モード）",
        fieldModeOff: "📐 標準（バランス）",
        fieldModeOn: "🧤 現場モード（大ボタン）",
        fieldModeHint: "屋外や手袋装着時は現場モードをオンにすると、全ラボで−/+ボタンと操作領域が拡大します。",
        themeLbl: "テーマ外観",
        dark: "🌙 ダーク",
        light: "☀️ ライト",
        langLbl: "言語（6言語対応）",
        unitLbl: "単位系（自動 / SI / US）",
        unitAuto: "🌐 自動（言語連動）",
        unitSi: "📏 SI単位 (m³/d・kg・bar)",
        unitUs: "🇺🇸 米国単位 (MGD・lbs・PSI)",
        unitHint: function (sys) { return "現在: " + (sys === "us" ? "米国単位 US (MGD, lbs/d, PSI, ft)" : "国際単位 SI (m³/d, kg/d, bar, m)") + " · 自動は言語切替に連動します。"; },
        audioLbl: "集中ラジオ＆環境ニュース (88.5)",
        radioPlay: "▶ ラジオ再生",
        radioStop: "⏹ ラジオ停止",
        radioDial: "📻 チャンネル選択 (88.5 FM)",
        wakeOn: "☀️ 画面常時点灯: ON",
        wakeOff: "🌙 画面常時点灯: OFF",
        widgetLbl: "📲 ホーム画面ウィジェット",
        widgetDesc: "暗記カードやSV30タイマー・3D/AIショートカットをホーム画面に固定：",
        widgetPinStudy: "📌 学習カード固定 (4×2)",
        widgetPinField: "📌 SV30・現場固定 (4×1)",
        vipLbl: "VIPメンバーシップ",
        vipActive: "★ この端末でVIP有効",
        vipManage: "🔑 VIPキー入力・管理",
        vipUnlock: "⚡ VIPを解放",
        secLbl: "🛡️ ハードウェア保護＆プライバシー",
        secSyncBtn: "🔐 Keystore同期",
        secPrivacyBtn: "📜 プライバシー",
        secWipeBtn: "🗑️ 端末データ消去",
        aiProLbl: "🧠 オフライン AI Pro（6言語・VIP任意）",
        aiProDownload: "⬇️ オフラインAI取得",
        aiProCancel: "⏹ 中止",
        aiProDelete: "🗑️ モデル削除",
        aiProToggleOn: "🧠 オフラインPro: ON",
        aiProToggleOff: "🧠 オフラインPro: OFF",
        otaLbl: "オフラインラボ更新 (Hybrid OTA)",
        otaCheck: "🔄 最新ラボを確認",
        otaChecking: "⏳ 確認中...",
        otaReset: "↺ 初期状態へ",
        otaUpToDate: "最新バージョンです",
        otaReload: "✨ 更新あり — タップで再読込",
        recentTitle: "⏱️ 最近開いたラボ",
        recentClear: "クリア",
        clearFilter: "✕ 解除",
        gloveOn: "🧤 現場大ボタン: ON",
        gloveOff: "🧤 現場大ボタン: OFF",
        showTopLabs: function (n) { return "▲ 厳選 " + n + " ラボに戻す"; },
        showMoreLabs: function (m, tot) { return "▾ 他 " + m + " ラボを表示（全" + tot + "件）"; },
        searchPlaceholder: "ラボ・公式を検索..."
      });
    }
    if (l === "zh") {
      return Object.assign({}, baseEn, {
        labs: "仿真",
        study: "备考",
        builder: "3D CAD",
        field: "现场",
        ai: "AI 导师",
        settings: "设置",
        settingsTitle: "系统设置",
        tabDisplay: "🎨 界面",
        tabUtils: "🎧 工具",
        tabAccount: "🛡️ 账户",
        tabPacks: "📦 离线包",
        packsLbl: "📦 设备检测与离线扩展包",
        packsDeviceLbl: "⚙️ 设备配置",
        packsChecking: "⏳ 正在检测 RAM / CPU / 存储…",
        packsRefresh: "🔄 重新检测",
        packsEligible: "✅ 兼容",
        packsNotEligible: "⚠️ 配置不足",
        packsPlanned: "🔜 即将推出",
        packsBundled: "📦 已内置",
        packsInstalled: "✅ 已安装",
        packsAvailable: "⬇️ 可下载",
        roleLbl: "按角色切换工作区",
        fieldModeLbl: "操控尺寸（标准 / 现场手套模式）",
        fieldModeOff: "📐 标准（均衡）",
        fieldModeOn: "🧤 现场模式（大按钮）",
        fieldModeHint: "在户外或佩戴手套操作时开启现场模式，可在全部仿真中增大触控区并显示 −/+ 微调按钮。",
        themeLbl: "外观主题",
        dark: "🌙 深色",
        light: "☀️ 浅色",
        langLbl: "语言（6种版本）",
        unitLbl: "工程单位制（自动 / SI / US）",
        unitAuto: "🌐 自动（随语言）",
        unitSi: "📏 国际制 SI (m³/d·kg·bar)",
        unitUs: "🇺🇸 美制 US (MGD·lbs·PSI)",
        unitHint: function (sys) { return "当前单位：" + (sys === "us" ? "美制 US (MGD, lbs/d, PSI, ft)" : "国际公制 SI (m³/d, kg/d, bar, m)") + " · 自动模式随语言切换。"; },
        audioLbl: "专注电台与环保资讯 (88.5)",
        radioPlay: "▶ 播放专注电台",
        radioStop: "⏹ 停止电台",
        radioDial: "📻 切换频道 (88.5 FM)",
        wakeOn: "☀️ 保持屏幕常亮：开",
        wakeOff: "🌙 保持屏幕常亮：关",
        widgetLbl: "📲 安卓桌面小组件",
        widgetDesc: "将公式闪卡或 SV30 计时 / 3D / AI 快捷栏直接固定到手机桌面：",
        widgetPinStudy: "📌 添加备考组件 (4×2)",
        widgetPinField: "📌 添加 SV30 组件 (4×1)",
        vipLbl: "VIP 会员账户",
        vipActive: "★ 本机已激活 VIP",
        vipManage: "🔑 输入 / 管理 VIP 密钥",
        vipUnlock: "⚡ 解锁 VIP",
        secLbl: "🛡️ 硬件安全与隐私",
        secSyncBtn: "🔐 同步 Keystore",
        secPrivacyBtn: "📜 隐私政策",
        secWipeBtn: "🗑️ 清除本地数据",
        aiProLbl: "🧠 离线 AI Pro（6语种 · VIP 可选）",
        aiProDownload: "⬇️ 下载离线 AI",
        aiProCancel: "⏹ 取消",
        aiProDelete: "🗑️ 删除模型",
        aiProToggleOn: "🧠 离线 Pro：开",
        aiProToggleOff: "🧠 离线 Pro：关",
        otaLbl: "离线仿真热更新 (Hybrid OTA)",
        otaCheck: "🔄 检查新仿真",
        otaChecking: "⏳ 检查中...",
        otaReset: "↺ 恢复出厂",
        otaUpToDate: "已是最新版本",
        otaReload: "✨ 有新版本 — 点击重载",
        recentTitle: "⏱️ 最近打开",
        recentClear: "清空",
        clearFilter: "✕ 清除",
        gloveOn: "🧤 大按钮：开",
        gloveOff: "🧤 大按钮：关",
        showTopLabs: function (n) { return "▲ 收起至 " + n + " 个精选仿真"; },
        showMoreLabs: function (m, tot) { return "▾ 展开其余 " + m + " 个仿真（共 " + tot + " 个）"; },
        searchPlaceholder: "搜索仿真、公式..."
      });
    }
    if (l === "ar") {
      return Object.assign({}, baseEn, {
        labs: "المختبرات",
        study: "الدراسة",
        builder: "3D CAD",
        field: "الميدان",
        ai: "المعلم AI",
        settings: "الإعدادات",
        settingsTitle: "إعدادات التطبيق",
        tabDisplay: "🎨 المظهر",
        tabUtils: "🎧 الأدوات",
        tabAccount: "🛡️ الحساب",
        tabPacks: "📦 الحزم",
        packsLbl: "📦 فحص الجهاز والحزم دون إنترنت",
        packsRefresh: "🔄 إعادة الفحص",
        packsEligible: "✅ متوافق",
        packsInstalled: "✅ مثبّت",
        packsAvailable: "⬇️ متاح",
        roleLbl: "وضع مساحة العمل حسب الدور",
        fieldModeLbl: "حجم الأزرار (قياسي / ميداني)",
        fieldModeOff: "📐 قياسي",
        fieldModeOn: "🧤 وضع الميدان (كبير)",
        fieldModeHint: "فعّل وضع الميدان أثناء العمل الميداني أو بالقفازات لتكبير الأزرار وإظهار أزرار −/+.",
        themeLbl: "المظهر",
        dark: "🌙 داكن",
        light: "☀️ فاتح",
        langLbl: "اللغة (6 إصدارات)",
        unitLbl: "نظام الوحدات الهندسية (تلقائي / SI / US)",
        unitAuto: "🌐 تلقائي (حسب اللغة)",
        unitSi: "📏 متري SI (m³/d · kg · bar)",
        unitUs: "🇺🇸 أمريكي US (MGD · lbs · PSI)",
        unitHint: function (sys) { return "النشط: " + (sys === "us" ? "النظام الأمريكي US (MGD, lbs/d, PSI, ft)" : "النظام المتري SI (m³/d, kg/d, bar, m)") + " · التلقائي يتبدل مع اللغة."; },
        audioLbl: "راديو التركيز وأخبار البيئة (88.5)",
        radioPlay: "▶ تشغيل راديو التركيز",
        radioStop: "⏹ إيقاف الراديو",
        radioDial: "📻 محطات الراديو (88.5 FM)",
        wakeOn: "☀️ إبقاء الشاشة مضاءة: تشغيل",
        wakeOff: "🌙 إبقاء الشاشة مضاءة: إيقاف",
        widgetLbl: "📲 ودجات الشاشة الرئيسية",
        widgetPinStudy: "📌 تثبيت بطاقة الدراسة (4×2)",
        widgetPinField: "📌 تثبيت أدوات SV30 (4×1)",
        vipLbl: "عضوية VIP",
        vipActive: "★ عضوية VIP مفعّلة على هذا الجهاز",
        vipManage: "🔑 إدخال / إدارة مفتاح VIP",
        vipUnlock: "⚡ تفعيل VIP",
        secLbl: "🛡️ أمان العتاد والخصوصية",
        secSyncBtn: "🔐 مزامنة Keystore",
        secPrivacyBtn: "📜 سياسة الخصوصية",
        secWipeBtn: "🗑️ مسح البيانات",
        aiProLbl: "🧠 الذكاء المحلي AI Pro (6 لغات · VIP)",
        aiProDownload: "⬇️ تنزيل AI المحلي",
        aiProDelete: "🗑️ حذف النموذج",
        otaLbl: "تحديث المختبرات دون اتصال (Hybrid OTA)",
        otaCheck: "🔄 فحص التحديثات",
        otaChecking: "⏳ جارٍ الفحص...",
        otaReset: "↺ استعادة الأصل",
        otaUpToDate: "أحدث إصدار",
        otaReload: "✨ تحديث جاهز — اضغط لإعادة التحميل",
        recentTitle: "⏱️ المفتوحة مؤخراً",
        recentClear: "مسح",
        clearFilter: "✕ مسح",
        gloveOn: "🧤 القفازات: تشغيل",
        gloveOff: "🧤 القفازات: إيقاف",
        showTopLabs: function (n) { return "▲ عرض أهم " + n + " مختبرات"; },
        showMoreLabs: function (m, tot) { return "▾ عرض " + m + " مختبراً إضافياً (الكل " + tot + ")"; },
        searchPlaceholder: "ابحث في المختبرات والمعادلات..."
      });
    }
    return baseEn;
  }

  /* ── Play Store Safe Mode: redirect openModal("vip") to "key" ONLY when Play Billing is unavailable ── */
  function patchPlaySafeVipModal() {
    if (!isPlaySafe || hasPlayBilling()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (window.WaterTechVIP && typeof window.WaterTechVIP.openModal === "function") {
        if (!window.WaterTechVIP.__wtPlayPatched) {
          var origOpen = window.WaterTechVIP.openModal;
          window.WaterTechVIP.openModal = function (tab) {
            return origOpen(tab === "vip" || !tab ? "key" : tab);
          };
          window.WaterTechVIP.__wtPlayPatched = true;
        }
        clearInterval(iv);
      } else if (tries > 40) {
        clearInterval(iv);
      }
    }, 200);
  }

  /* ── Clean web-only strings in AI Chat Drawer ── */
  function polishChatStrings() {
    var foot = document.querySelector("#wt-chat-drawer .wt-foot span");
    if (foot && foot.textContent) {
      foot.textContent = foot.textContent
        .replace(/·\s*Kéo mép trái để đổi độ rộng/gi, "")
        .replace(/·\s*Drag left edge to resize/gi, "")
        .trim();
    }
    var voiceBar = document.querySelector("#wt-chat-drawer .wt-voice-bar");
    if (voiceBar && voiceBar.textContent) {
      voiceBar.textContent = voiceBar.textContent
        .replace(/trên trình duyệt/gi, "trong cài đặt ứng dụng")
        .replace(/browser mic permission/gi, "app microphone permission");
    }
  }

  /* ── Recently Opened Labs Tracking ── */
  function loadRecents() {
    try {
      var arr = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, 6) : [];
    } catch (_) {
      return [];
    }
  }

  function resolveLabCardTitle(cleanHref, fallbackTitle) {
    try {
      var a = document.querySelector('#lab-grid a[href="' + cleanHref + '"]');
      var card = a && a.closest(".card");
      var h2 = card && card.querySelector("h2");
      if (h2 && h2.textContent && h2.textContent.trim()) return h2.textContent.trim();
    } catch (_) {}
    return fallbackTitle || cleanHref.split("/").pop().replace(".html", "").replace(/_/g, " ");
  }

  function recordRecentLab(href, title) {
    if (!href || !href.includes("simulations/")) return;
    var cleanHref = href.split("?")[0];
    var cleanTitle = resolveLabCardTitle(cleanHref, title)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 38);
    var list = loadRecents().filter(function (x) { return x && x.href !== cleanHref; });
    list.unshift({ href: cleanHref, title: cleanTitle });
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)));
    } catch (_) {}
    renderRecentStrip();
  }

  function openInAppStage(href) {
    var overlay = document.getElementById("lab-stage-overlay");
    var iframe = document.getElementById("lab-iframe");
    var backBtn = document.getElementById("hub-back-btn");
    if (!overlay || !iframe) {
      window.location.href = href;
      return;
    }
    // Prefer clicking matching native card/link so index.html keeps its own history/state synced
    if (href.indexOf("simulations/") === 0) {
      var selector = 'a[href="' + href + '"]';
      var existing = document.querySelector(selector);
      if (existing) {
        existing.click();
        return;
      }
    }
    var activeLang = getLang();
    var target = href;
    // Always sync active lang param cleanly (replacing any stale ?lang=...)
    if (/[?&]lang=[^&]*/i.test(target)) {
      target = target.replace(/([?&])lang=[^&]*/i, "$1lang=" + encodeURIComponent(activeLang));
    } else {
      target += (target.indexOf("?") === -1 ? "?" : "&") + "lang=" + encodeURIComponent(activeLang);
    }
    if (target.indexOf("embed=1") === -1) {
      target += "&embed=1";
    }
    iframe.src = target;
    overlay.classList.add("open");
    document.body.classList.add("lab-open");
    if (backBtn) backBtn.style.display = "inline-flex";
    syncActiveTab();
  }

  function closeAppStage() {
    var backBtn = document.getElementById("hub-back-btn");
    var overlay = document.getElementById("lab-stage-overlay");
    if (overlay && overlay.classList.contains("open")) {
      if (backBtn) {
        backBtn.click();
      } else {
        overlay.classList.remove("open", "lab-fs");
        document.body.classList.remove("lab-open", "wt-ci-fs-active");
      }
    }
    syncActiveTab();
  }

  function renderRecentStrip() {
    var grid = document.getElementById("lab-grid");
    if (!grid) return;
    var strip = document.getElementById("wt-recent-strip");
    if (!strip) {
      strip = document.createElement("section");
      strip.id = "wt-recent-strip";
      grid.parentNode.insertBefore(strip, grid);
    }
    var items = loadRecents();
    if (!items.length) {
      strip.classList.remove("has-items");
      strip.innerHTML = "";
      return;
    }
    var t = uiText();
    strip.classList.add("has-items");
    strip.innerHTML =
      '<div class="wt-recent-head"><span>' + t.recentTitle + '</span>' +
      '<button type="button" id="wt-recent-clear" style="border:none;background:transparent;color:inherit;opacity:0.7;font:700 11px system-ui;cursor:pointer;">' + t.recentClear + '</button></div>' +
      '<div class="wt-recent-row"></div>';
    var row = strip.querySelector(".wt-recent-row");
    items.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wt-recent-chip";
      b.textContent = "▶ " + resolveLabCardTitle(item.href, item.title).slice(0, 38);
      b.addEventListener("click", function () {
        openInAppStage(item.href);
      });
      row.appendChild(b);
    });
    var clr = strip.querySelector("#wt-recent-clear");
    if (clr) {
      clr.addEventListener("click", function () {
        try { localStorage.removeItem(RECENT_KEY); } catch (_) {}
        renderRecentStrip();
      });
    }
  }

  /* ── Role-Focused Workspace Switcher (Zero-Clutter Home IA) ── */
  var originalCardOrder = null;

  function captureOriginalCardOrder() {
    var grid = document.getElementById("lab-grid");
    if (!grid || originalCardOrder) return;
    originalCardOrder = Array.prototype.slice.call(grid.querySelectorAll(".card:not(.wt-research-card)"));
  }

  function renderResearchNoteCards(grid, showInRole, searchQuery) {
    Array.prototype.slice.call(grid.querySelectorAll(".wt-research-card")).forEach(function (el) {
      el.remove();
    });
    var q = (searchQuery || "").trim().toLowerCase();
    var lCode = getLang();
    var matches = RESEARCH_NOTES.filter(function (note) {
      if (showInRole) return true;
      if (!q) return false;
      var loc = note[lCode] || note.en;
      var hay = (note.searchTags + " " + loc.title + " " + loc.desc).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (!matches.length) return;
    var firstNode = grid.firstChild;
    matches.forEach(function (note) {
      var loc = note[lCode] || note.en;
      var card = document.createElement("article");
      card.className = "card wt-research-card wt-role-pinned";
      card.setAttribute("data-research-href", note.href);
      card.innerHTML =
        '<a class="card-thumb wt-research-thumb" href="' + note.href + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + note.thumb + '" alt="" loading="lazy" />' +
          '<span class="wt-research-pill">' + loc.badge + '</span>' +
        '</a>' +
        '<div>' +
          '<h2><a href="' + note.href + '">' + loc.title + '</a></h2>' +
          '<p>' + loc.desc + '</p>' +
        '</div>';
      card.addEventListener("click", function (ev) {
        ev.preventDefault();
        openInAppStage(note.href);
      });
      grid.insertBefore(card, firstNode);
    });
  }

  function triggerRoleAction(target) {
    if (!target) return;
    if (target.indexOf("field:") === 0) {
      var subTab = target.slice(6);
      if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.open === "function") {
        window.WaterTechFieldToolkit.open(subTab || "camera");
      }
      return;
    }
    if (target.indexOf("lab:") === 0) {
      openInAppStage(target.slice(4));
      return;
    }
    if (target.indexOf("page:") === 0) {
      openInAppStage(target.slice(5));
      return;
    }
    if (target.indexOf("tab:") === 0) {
      var tabId = target.slice(4);
      var btn = document.querySelector('#wt-app-tabbar .wt-tab-btn[data-tab="' + tabId + '"]');
      if (btn) btn.click();
    }
  }

  function renderRoleWorkspace() {
    var grid = document.getElementById("lab-grid");
    if (!grid) return;
    var wrap = document.getElementById("wt-role-workspace");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "wt-role-workspace";
      var filterBar = document.querySelector(".filter-bar");
      if (filterBar && filterBar.parentNode) {
        filterBar.parentNode.insertBefore(wrap, filterBar);
      } else {
        grid.parentNode.insertBefore(wrap, grid);
      }
    }
    var lCode = getLang();
    var t = uiText();
    var cur = getActiveRole();
    var def = ROLE_DEFS[cur] || ROLE_DEFS.all;
    var meta = def[lCode] || def.en;
    var order = ["all", "student", "design", "field", "research"];

    var pillsHtml =
      '<div class="wt-role-pills" role="tablist" aria-label="User Workspace Mode">' +
        order.map(function (rk) {
          var rd = ROLE_DEFS[rk];
          var lbl = (rd[lCode] || rd.en).pill;
          return '<button type="button" role="tab" class="wt-role-pill ' + (cur === rk ? "active" : "") + '" data-wt-role="' + rk + '">' + lbl + '</button>';
        }).join("") +
      '</div>';

    var focusHtml = "";
    if (cur !== "all") {
      var actCols = def.actions.length >= 4 ? "cols-4" : (def.actions.length === 3 ? "cols-3" : "cols-2");
      var fmOn = isFieldMode();
      var gloveChipHtml = cur === "field"
        ? '<button type="button" class="wt-glove-chip ' + (fmOn ? "active" : "") + '" id="wt-role-glove-toggle" aria-pressed="' + (fmOn ? "true" : "false") + '">' +
            (fmOn ? t.gloveOn : t.gloveOff) +
          '</button>'
        : "";
      focusHtml =
        '<div class="wt-role-card">' +
          '<div class="wt-role-head-row">' +
            '<div class="wt-role-head">' +
              '<div class="wt-role-title">' + meta.title + '</div>' +
              '<div class="wt-role-sub">' + meta.sub + '</div>' +
            '</div>' +
            gloveChipHtml +
          '</div>' +
          '<div class="wt-role-actions ' + actCols + '">' +
            def.actions.map(function (a, i) {
              return '<button type="button" class="wt-role-act ' + a.kind + '" data-role-act="' + i + '">' + (a[lCode] || a.en) + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
    }

    wrap.innerHTML = pillsHtml + focusHtml;
    var roleGloveBtn = wrap.querySelector("#wt-role-glove-toggle");
    if (roleGloveBtn) {
      roleGloveBtn.addEventListener("click", function () {
        setFieldMode(!isFieldMode());
      });
    }
    wrap.querySelectorAll("[data-wt-role]").forEach(function (b) {
      b.addEventListener("click", function () {
        setActiveRole(b.getAttribute("data-wt-role"));
      });
    });
    wrap.querySelectorAll("[data-role-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = parseInt(b.getAttribute("data-role-act"), 10);
        var act = def.actions && def.actions[idx];
        if (act) triggerRoleAction(act.target);
      });
    });
  }

  function applyRoleLabFilter() {
    var grid = document.getElementById("lab-grid");
    if (!grid) return;
    captureOriginalCardOrder();
    var cur = getActiveRole();
    var def = ROLE_DEFS[cur] || ROLE_DEFS.all;
    var searchInput = document.getElementById("lab-search");
    var isSearching = Boolean(searchInput && (searchInput.value || "").trim().length > 0);
    var activeCat = document.querySelector(".tab-btn.active");
    var isCatFiltered = Boolean(activeCat && activeCat.getAttribute("data-cat") && activeCat.getAttribute("data-cat") !== "all");
    var focused = cur !== "all" && !isSearching && !isCatFiltered;

    document.body.classList.toggle("wt-role-focused", focused);

    // Restore canonical DOM order first
    if (originalCardOrder) {
      originalCardOrder.forEach(function (c) {
        c.classList.remove("wt-role-hidden", "wt-role-pinned");
      });
    }

    var moreWrap = document.getElementById("wt-role-more-wrap");
    if (!focused) {
      if (originalCardOrder) {
        originalCardOrder.forEach(function (c) { grid.appendChild(c); });
      }
      renderResearchNoteCards(grid, false, searchInput ? searchInput.value : "");
      if (moreWrap) moreWrap.style.display = "none";
      return;
    }

    var priorityMap = {};
    def.labs.forEach(function (href, idx) { priorityMap[href] = idx; });

    var pinned = [];
    var others = [];
    (originalCardOrder || []).forEach(function (card) {
      var a = card.querySelector('a[href^="simulations/"]');
      var href = a ? (a.getAttribute("href") || "").split("?")[0] : "";
      if (Object.prototype.hasOwnProperty.call(priorityMap, href)) {
        pinned.push({ card: card, rank: priorityMap[href] });
      } else {
        others.push(card);
      }
    });
    pinned.sort(function (x, y) { return x.rank - y.rank; });

    pinned.forEach(function (p) {
      p.card.classList.add("wt-role-pinned");
      grid.appendChild(p.card);
    });
    others.forEach(function (c) {
      if (!roleShowAll) c.classList.add("wt-role-hidden");
      grid.appendChild(c);
    });
    renderResearchNoteCards(grid, cur === "research", "");

    if (!moreWrap) {
      moreWrap = document.createElement("div");
      moreWrap.id = "wt-role-more-wrap";
      grid.parentNode.insertBefore(moreWrap, grid.nextSibling);
    }
    var t = uiText();
    moreWrap.style.display = others.length ? "flex" : "none";
    moreWrap.innerHTML =
      '<button type="button" id="wt-role-more-btn" class="wt-role-more-btn">' +
        (roleShowAll
          ? t.showTopLabs(pinned.length)
          : t.showMoreLabs(others.length, pinned.length + others.length)) +
      '</button>';
    var mBtn = moreWrap.querySelector("#wt-role-more-btn");
    if (mBtn) {
      mBtn.addEventListener("click", function () {
        roleShowAll = !roleShowAll;
        applyRoleLabFilter();
      });
    }
  }

  /* ── Topbar Helpers: Compact Search (Phone) + Clean Settings Gear (with OTA Dot) ── */
  function mountTopbarHelpers() {
    var nav = document.querySelector("header.topbar .nav-actions");
    var searchInput = document.getElementById("lab-search");
    if (!nav) return;

    if (!document.getElementById("wt-app-settings-btn")) {
      var sBtn = document.createElement("button");
      sBtn.id = "wt-app-settings-btn";
      sBtn.type = "button";
      sBtn.className = "wt-app-top-btn wt-app-settings-btn";
      sBtn.setAttribute("aria-label", uiText().settings);
      sBtn.setAttribute("title", uiText().settings);
      sBtn.innerHTML = '⚙️<span class="wt-tab-dot" id="wt-ota-dot"></span>';
      sBtn.addEventListener("click", function () {
        var bd = document.getElementById("wt-settings-backdrop");
        if (bd && bd.classList.contains("open")) closeSettingsSheet();
        else openSettingsSheet();
      });
      nav.insertBefore(sBtn, nav.firstChild);
    }

    if (!document.getElementById("wt-app-search-toggle") && searchInput) {
      var btn = document.createElement("button");
      btn.id = "wt-app-search-toggle";
      btn.type = "button";
      btn.className = "wt-app-top-btn";
      btn.setAttribute("aria-label", "Search");
      btn.textContent = "🔍";
      btn.addEventListener("click", function () {
        if (searchInput.closest("header.topbar")) {
          document.body.classList.toggle("wt-search-open");
          if (document.body.classList.contains("wt-search-open")) {
            setTimeout(function () { searchInput.focus(); }, 60);
          }
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(function () { searchInput.focus(); }, 180);
        }
      });
      nav.insertBefore(btn, nav.firstChild);

      searchInput.addEventListener("blur", function () {
        if (!searchInput.value.trim()) {
          setTimeout(function () { document.body.classList.remove("wt-search-open"); }, 120);
        }
      });
    }
  }

  /* ── Shared Swipe-to-Switch Tabs Helper (Settings Modal, Field Toolkit, etc.) ── */
  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }

  function hasHorizScrollAncestor(node, stopEl) {
    var cur = node;
    while (cur && cur !== stopEl && cur !== document.body && cur !== document.documentElement) {
      if (cur.nodeType === 1 && cur.scrollWidth > cur.clientWidth + 6) {
        try {
          var ox = window.getComputedStyle(cur).overflowX;
          if (ox === "auto" || ox === "scroll") return true;
        } catch (_) {}
      }
      cur = cur.parentNode;
    }
    return false;
  }

  function triggerTabSlide(el, step) {
    if (!el || !step || prefersReducedMotion()) return;
    var isRtl = document.documentElement.dir === "rtl";
    var cls = (step > 0 ? !isRtl : isRtl) ? "wt-tab-slide-next" : "wt-tab-slide-prev";
    el.classList.remove("wt-tab-slide-next", "wt-tab-slide-prev");
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function attachSwipeTabs(container, opts) {
    if (!container || container.__wtSwipeTabsBound) return;
    container.__wtSwipeTabsBound = true;
    var edgeGuard = typeof opts.edgeGuardPx === "number" ? opts.edgeGuardPx : 28;
    var baseIgnore = 'input, textarea, select, [contenteditable="true"], [role="slider"], [role="tablist"], canvas, .wt-no-swipe';
    var ignoreSel = opts.ignoreSelector ? (baseIgnore + ", " + opts.ignoreSelector) : baseIgnore;
    var st = { active: false, startX: 0, startY: 0, startT: 0, dx: 0, axis: null, trackEl: null };

    function resetTrack(springBack) {
      var tr = st.trackEl;
      if (!tr) return;
      if (springBack && !prefersReducedMotion()) {
        tr.style.transition = "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)";
        tr.style.transform = "translate3d(0, 0, 0)";
        setTimeout(function () {
          if (tr) {
            tr.style.transition = "";
            tr.style.transform = "";
          }
        }, 190);
      } else {
        tr.style.transition = "";
        tr.style.transform = "";
      }
    }

    container.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      var t = e.touches[0];
      if (edgeGuard > 0 && (t.clientX < edgeGuard || t.clientX > window.innerWidth - edgeGuard)) return;
      if (opts.canSwipe && !opts.canSwipe(e.target)) return;
      if (e.target && e.target.closest && e.target.closest(ignoreSel)) return;
      if (hasHorizScrollAncestor(e.target, container)) return;
      st.active = true;
      st.startX = t.clientX;
      st.startY = t.clientY;
      st.startT = performance.now ? performance.now() : Date.now();
      st.dx = 0;
      st.axis = null;
      st.trackEl = typeof opts.getTrackEl === "function" ? opts.getTrackEl() : null;
    }, { passive: true });

    container.addEventListener("touchmove", function (e) {
      if (!st.active) return;
      if (!e.touches || e.touches.length !== 1) {
        resetTrack(true);
        st.active = false;
        return;
      }
      var t = e.touches[0];
      var rawDx = t.clientX - st.startX;
      var rawDy = t.clientY - st.startY;
      if (!st.axis) {
        if (Math.abs(rawDx) < 10 && Math.abs(rawDy) < 10) return;
        if (Math.abs(rawDx) > Math.abs(rawDy) * 1.45 && Math.abs(rawDx) > 12) {
          st.axis = "x";
        } else {
          st.axis = "y";
          st.active = false;
          return;
        }
      }
      if (st.axis === "x") {
        st.dx = rawDx;
        if (e.cancelable) e.preventDefault();
        if (st.trackEl && !prefersReducedMotion()) {
          var isRtl = document.documentElement.dir === "rtl";
          var step = rawDx < 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          var cur = Number(opts.getIndex());
          var cnt = Number(opts.getCount());
          var inBounds = (cur + step) >= 0 && (cur + step) < cnt;
          var shift = inBounds
            ? Math.max(-56, Math.min(56, rawDx * 0.28))
            : Math.max(-18, Math.min(18, rawDx * 0.1));
          st.trackEl.style.transition = "none";
          st.trackEl.style.transform = "translate3d(" + shift.toFixed(1) + "px, 0, 0)";
        }
      }
    }, { passive: false });

    function finishSwipe(cancelled) {
      if (!st.active) return;
      var wasX = st.axis === "x";
      var dx = st.dx;
      var dt = Math.max(1, (performance.now ? performance.now() : Date.now()) - st.startT);
      st.active = false;
      st.axis = null;
      if (!wasX) {
        st.trackEl = null;
        return;
      }
      var vx = Math.abs(dx) / dt;
      var isRtl = document.documentElement.dir === "rtl";
      var step = dx < 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
      var cur = Number(opts.getIndex());
      var cnt = Number(opts.getCount());
      var nextIdx = cur + step;
      var committed = !cancelled && nextIdx >= 0 && nextIdx < cnt && (Math.abs(dx) >= 54 || (Math.abs(dx) >= 28 && vx >= 0.36));
      if (committed) {
        resetTrack(false);
        st.trackEl = null;
        try {
          var nat = (window.top && window.top.WaterTechNative) || window.WaterTechNative;
          if (nat && nat.isAvailable && nat.isAvailable()) {
            if (typeof nat.vibratePattern === "function") nat.vibratePattern("tick");
            else if (typeof nat.vibrate === "function") nat.vibrate(12);
          }
        } catch (_) {}
        opts.onSelect(nextIdx, step);
      } else {
        resetTrack(true);
        st.trackEl = null;
      }
    }

    container.addEventListener("touchend", function () { finishSwipe(false); }, { passive: true });
    container.addEventListener("touchcancel", function () { finishSwipe(true); }, { passive: true });
  }

  window.WaterTechSwipeTabs = {
    attach: attachSwipeTabs,
    animate: triggerTabSlide
  };

  /* ── Settings Bottom Sheet (Clean 4-Tab System Panel: Display, Utilities, Account, Packs) ── */
  var SETTINGS_CATS = ["display", "utils", "account", "packs"];
  var activeSettingsCat = "display"; // display | utils | account | packs

  function openSettingsSheet(initialCat) {
    if (SETTINGS_CATS.indexOf(initialCat) !== -1) {
      activeSettingsCat = initialCat;
    }
    var bd = document.getElementById("wt-settings-backdrop");
    if (!bd) bd = buildSettingsSheet();
    renderSettingsSheetContent(0);
    bd.classList.add("open");
  }

  function closeSettingsSheet() {
    var bd = document.getElementById("wt-settings-backdrop");
    if (bd) bd.classList.remove("open");
    syncActiveTab();
  }

  function buildSettingsSheet() {
    var bd = document.createElement("div");
    bd.id = "wt-settings-backdrop";
    bd.innerHTML = '<div id="wt-settings-sheet" role="dialog" aria-modal="true"></div>';
    bd.addEventListener("click", function (e) {
      if (e.target === bd) closeSettingsSheet();
    });
    document.body.appendChild(bd);
    var sheet = bd.querySelector("#wt-settings-sheet");
    attachSwipeTabs(sheet, {
      getIndex: function () {
        var idx = SETTINGS_CATS.indexOf(activeSettingsCat);
        return idx >= 0 ? idx : 0;
      },
      getCount: function () { return SETTINGS_CATS.length; },
      getTrackEl: function () { return sheet.querySelector("#wt-set-body"); },
      canSwipe: function () { return bd.classList.contains("open"); },
      onSelect: function (nextIdx, step) {
        activeSettingsCat = SETTINGS_CATS[nextIdx] || "display";
        sheet.scrollTop = 0;
        renderSettingsSheetContent(step);
      }
    });
    return bd;
  }

  var THEME_PRESETS = [
    { id: "ocean-dark", mode: "dark", bg: "#050d17", accent: "#38bdf8", label: "Ocean Tech" },
    { id: "carbon-slate", mode: "dark", bg: "#0d1016", accent: "#f59e0b", label: "Carbon Steel" },
    { id: "midnight-rose", mode: "dark", bg: "#160c1d", accent: "#f472b6", label: "Midnight Rose" },
    { id: "daylight-clean", mode: "light", bg: "#f3f7fb", accent: "#0284c7", label: "Daylight Lab" },
    { id: "blossom-light", mode: "light", bg: "#fdf5f8", accent: "#db2777", label: "Blossom Soft" },
    { id: "sage-nordic", mode: "light", bg: "#f2f8f5", accent: "#059669", label: "Nordic Sage" }
  ];

  function getActiveThemeInfo() {
    var mode = "dark";
    var id = "ocean-dark";
    try {
      if (window.WaterTechTheme && typeof window.WaterTechTheme.getMode === "function") {
        mode = window.WaterTechTheme.getMode() || "dark";
      } else {
        mode = document.documentElement.getAttribute("data-wt-mode") || "dark";
      }
      if (window.WaterTechTheme && typeof window.WaterTechTheme.getTheme === "function") {
        id = window.WaterTechTheme.getTheme() || "ocean-dark";
      } else {
        id = document.documentElement.getAttribute("data-wt-theme") || localStorage.getItem("wt_theme") || "ocean-dark";
      }
    } catch (_) {}
    return { mode: String(mode).toLowerCase(), id: String(id) };
  }

  function applyThemePreset(themeId) {
    if (window.WaterTechTheme && typeof window.WaterTechTheme.setTheme === "function") {
      window.WaterTechTheme.setTheme(themeId);
    } else {
      var found = THEME_PRESETS.find(function (p) { return p.id === themeId; }) || THEME_PRESETS[0];
      document.documentElement.setAttribute("data-wt-theme", found.id);
      document.documentElement.setAttribute("data-wt-mode", found.mode);
      try { localStorage.setItem("wt_theme", found.id); } catch (_) {}
    }
  }

  function applyThemeMode(targetMode) {
    var validDark = ["ocean-dark", "carbon-slate", "midnight-rose"];
    var validLight = ["daylight-clean", "blossom-light", "sage-nordic"];
    var targetId = targetMode === "light" ? "daylight-clean" : "ocean-dark";
    try {
      if (targetMode === "light") {
        var lastL = localStorage.getItem("wt_last_light_theme");
        if (lastL && validLight.indexOf(lastL) !== -1) targetId = lastL;
      } else {
        var lastD = localStorage.getItem("wt_last_dark_theme");
        if (lastD && validDark.indexOf(lastD) !== -1) targetId = lastD;
      }
    } catch (_) {}
    applyThemePreset(targetId);
  }

  function renderSettingsSheetContent(slideDir) {
    var sheet = document.getElementById("wt-settings-sheet");
    if (!sheet) return;
    var t = uiText();
    var curLang = getLang();
    var th = getActiveThemeInfo();
    var curMode = th.mode;
    var curThemeId = th.id;
    var isVip = true;
    var isRadioOn = Boolean(window.WaterTechAudio && typeof window.WaterTechAudio.isPlaying === "function" && window.WaterTechAudio.isPlaying());
    var langs = [
      { code: "vi", label: "🇻🇳 Tiếng Việt" },
      { code: "en", label: "🇺🇸 English" },
      { code: "es", label: "🇪🇸 Español" },
      { code: "ja", label: "🇯🇵 日本語" },
      { code: "zh", label: "🇨🇳 中文" },
      { code: "ar", label: "🇸🇦 العربية" }
    ];

    var radioToggleTxt = isRadioOn ? t.radioStop : t.radioPlay;
    var radioDialTxt = t.radioDial;

    var isKeepScreenOn = Boolean(window.WaterTechNative && typeof window.WaterTechNative.getKeepScreenOn === "function" && window.WaterTechNative.getKeepScreenOn());
    var sv30St = (window.WaterTechNative && typeof window.WaterTechNative.getSv30Status === "function")
      ? window.WaterTechNative.getSv30Status()
      : { active: false, stage: 0, remainingSec: 0 };
    var sv30Active = Boolean(sv30St && sv30St.active);
    function fmtSv30Rem(sec) {
      var s = Math.max(0, Math.floor(Number(sec || 0)));
      var m = Math.floor(s / 60);
      var r = s % 60;
      return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    }
    var sv30Desc = sv30Active
      ? (curLang.startsWith("vi")
        ? ("⏱️ Đang chạy Mốc " + (sv30St.stage === 2 ? "2/2 (Bùn nổi N₂)" : "1/2 (Đọc SV30)") + " · còn " + fmtSv30Rem(sv30St.remainingSec))
        : ("⏱️ Running Stage " + (sv30St.stage === 2 ? "2/2 (Rising N₂)" : "1/2 (SV30 Reading)") + " · " + fmtSv30Rem(sv30St.remainingSec) + " left"))
      : t.sv30Idle;

    var secSt = (window.WaterTechNative && typeof window.WaterTechNative.getSecurityStatus === "function")
      ? window.WaterTechNative.getSecurityStatus()
      : { backedByKeystore: false, algorithm: "WebStorage", storedCount: 0 };
    var secDesc = secSt && secSt.backedByKeystore
      ? (curLang.startsWith("vi")
        ? ("🔒 Android Keystore (" + (secSt.algorithm || "AES-256-GCM") + ") · Đang bảo vệ " + Number(secSt.storedCount || 0) + " khóa/phiên đăng nhập chống mất khi dọn cache.")
        : ("🔒 Hardware Android Keystore (" + (secSt.algorithm || "AES-256-GCM") + ") · Protecting " + Number(secSt.storedCount || 0) + " credential(s) across cache clears."))
      : (curLang.startsWith("vi")
        ? "ℹ️ Mã hóa phần cứng Android Keystore tự động bật trên ứng dụng Android v2.0.0+."
        : "ℹ️ Hardware Android Keystore encryption runs natively on Android v2.0.0+.");

    var fmEnabled = isFieldMode();
    var groupDisplayHtml =
      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.fieldModeLbl + '</div>' +
        '<div class="wt-set-actions-grid cols-2" style="margin-bottom:8px;">' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (!fmEnabled ? "active" : "") + '" data-wt-fieldmode="0">' + t.fieldModeOff + '</button>' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (fmEnabled ? "active" : "") + '" data-wt-fieldmode="1">' + t.fieldModeOn + '</button>' +
        '</div>' +
        '<div class="wt-set-meta">' + t.fieldModeHint + '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.themeLbl + '</div>' +
        '<div class="wt-set-actions-grid cols-2" style="margin-bottom:8px;">' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (curMode === "dark" ? "active" : "") + '" data-wt-mode="dark">' + t.dark + '</button>' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (curMode === "light" ? "active" : "") + '" data-wt-mode="light">' + t.light + '</button>' +
        '</div>' +
        '<div class="wt-set-pills wt-set-pills-grid3">' +
          THEME_PRESETS.map(function (p) {
            return '<button type="button" class="wt-set-pill wt-set-pill-block ' + (curThemeId === p.id ? "active" : "") + '" data-wt-preset="' + p.id + '">' +
              '<span class="wt-set-swatch" style="background:' + p.bg + ';--sw-accent:' + p.accent + ';"></span>' +
              '<span>' + p.label + '</span></button>';
          }).join("") +
        '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.langLbl + '</div>' +
        '<div class="wt-set-pills wt-set-pills-grid3">' +
          langs.map(function (lg) {
            return '<button type="button" class="wt-set-pill wt-set-pill-block ' + (curLang === lg.code ? "active" : "") + '" data-wt-lang="' + lg.code + '">' + lg.label + '</button>';
          }).join("") +
        '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.unitLbl + '</div>' +
        '<div class="wt-set-pills wt-set-pills-grid3" style="margin-bottom:7px;">' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (getUnitPref() === "auto" ? "active" : "") + '" data-wt-unit="auto">' + t.unitAuto + '</button>' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (getUnitPref() === "si" ? "active" : "") + '" data-wt-unit="si">' + t.unitSi + '</button>' +
          '<button type="button" class="wt-set-pill wt-set-pill-block ' + (getUnitPref() === "us" ? "active" : "") + '" data-wt-unit="us">' + t.unitUs + '</button>' +
        '</div>' +
        '<div class="wt-set-meta">' + t.unitHint(getEffectiveUnitSys()) + '</div>' +
      '</div>';

    var groupUtilsHtml =
      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.audioLbl + '</div>' +
        '<div class="wt-set-actions-grid cols-3">' +
          '<button type="button" class="wt-set-action ' + (isRadioOn ? "" : "secondary") + '" id="wt-set-radio-toggle">' + radioToggleTxt + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-radio-dial">' + radioDialTxt + '</button>' +
          '<button type="button" class="wt-set-action ' + (isKeepScreenOn ? "" : "secondary") + '" id="wt-set-wakelock">' + (isKeepScreenOn ? t.wakeOn : t.wakeOff) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.widgetLbl + '</div>' +
        '<div class="wt-set-meta" id="wt-set-widget-meta" style="margin-bottom:9px;">' + t.widgetDesc + '</div>' +
        '<div class="wt-set-actions-grid cols-2">' +
          '<button type="button" class="wt-set-action" id="wt-set-pin-study">' + t.widgetPinStudy + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-pin-field">' + t.widgetPinField + '</button>' +
        '</div>' +
      '</div>';

    var groupAccountHtml =
      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.vipLbl + '</div>' +
        '<div class="wt-set-meta" style="margin-bottom:4px;color:var(--ok,#10b981);font-weight:700;">' + t.vipActive + '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.secLbl + '</div>' +
        '<div class="wt-set-meta" id="wt-set-sec-meta" style="margin-bottom:9px;">' + secDesc + '</div>' +
        '<div class="wt-set-actions-grid cols-3">' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-sec-sync">' + t.secSyncBtn + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-sec-privacy">' + t.secPrivacyBtn + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-sec-wipe">' + t.secWipeBtn + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.aiProLbl + '</div>' +
        '<div class="wt-set-actions-grid cols-2" id="wt-set-aipro-tiers" style="margin-bottom:8px;">' +
          '<button type="button" class="wt-set-pill wt-set-pill-block active" data-aipro-tier="standard">⚡ Standard 1.7B · 1.05 GB</button>' +
          '<button type="button" class="wt-set-pill wt-set-pill-block" data-aipro-tier="ultra">🏆 Ultra 4B · 2.38 GB (100%)</button>' +
        '</div>' +
        '<div class="wt-set-meta" id="wt-set-aipro-meta" style="margin-bottom:9px;">' + t.aiProNotInstalled + '</div>' +
        '<div id="wt-set-aipro-bar-wrap" style="display:none;width:100%;height:7px;border-radius:999px;background:rgba(148,163,184,0.22);overflow:hidden;margin:6px 0;">' +
          '<div id="wt-set-aipro-bar" style="height:100%;width:0%;background:linear-gradient(90deg,#38bdf8,#10b981);transition:width .25s ease;"></div>' +
        '</div>' +
        '<div class="wt-set-actions-auto" id="wt-set-aipro-actions">' +
          '<button type="button" class="wt-set-action" id="wt-set-aipro-dl">' + t.aiProDownload + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-aipro-toggle" style="display:none;">' + t.aiProToggleOff + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-aipro-del" style="display:none;">' + t.aiProDelete + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.otaLbl + '</div>' +
        '<div class="wt-set-meta" id="wt-set-ota-meta" style="margin-bottom:9px;">WaterTech Mobile v2.4.3 · Hybrid OTA</div>' +
        '<div class="wt-set-actions-grid cols-2">' +
          '<button type="button" class="wt-set-action" id="wt-set-ota-check">' + t.otaCheck + '</button>' +
          '<button type="button" class="wt-set-action secondary" id="wt-set-ota-reset">' + t.otaReset + '</button>' +
        '</div>' +
      '</div>';

    var groupPacksHtml =
      '<div class="wt-set-group">' +
        '<div class="wt-set-label">' + t.packsLbl + '</div>' +
        '<div class="wt-set-row">' +
          '<div class="wt-set-meta" id="wt-packs-device-meta">' + t.packsChecking + '</div>' +
          '<div id="wt-packs-list" class="wt-packs-list"></div>' +
          '<div class="wt-set-actions-grid cols-1" style="width:100%;margin-top:4px;">' +
            '<button type="button" class="wt-set-action secondary" id="wt-packs-refresh">' + t.packsRefresh + '</button>' +
          '</div>' +
          '<div class="wt-set-meta" style="font-size:12px;opacity:.82;">' + t.packsNote + '</div>' +
        '</div>' +
      '</div>';

    var activeBodyHtml = activeSettingsCat === "utils"
      ? groupUtilsHtml
      : (activeSettingsCat === "account" ? groupAccountHtml : (activeSettingsCat === "packs" ? groupPacksHtml : groupDisplayHtml));

    sheet.innerHTML =
      '<div class="wt-set-handle"></div>' +
      '<div class="wt-set-head"><h3>' + t.settingsTitle + '</h3><button type="button" class="wt-set-close" id="wt-set-close">✕</button></div>' +
      '<div class="wt-set-tabs" role="tablist">' +
        '<button type="button" role="tab" aria-selected="' + (activeSettingsCat === "display" ? "true" : "false") + '" class="wt-set-tab ' + (activeSettingsCat === "display" ? "active" : "") + '" data-wt-cat="display">' + t.tabDisplay + '</button>' +
        '<button type="button" role="tab" aria-selected="' + (activeSettingsCat === "utils" ? "true" : "false") + '" class="wt-set-tab ' + (activeSettingsCat === "utils" ? "active" : "") + '" data-wt-cat="utils">' + t.tabUtils + '</button>' +
        '<button type="button" role="tab" aria-selected="' + (activeSettingsCat === "account" ? "true" : "false") + '" class="wt-set-tab ' + (activeSettingsCat === "account" ? "active" : "") + '" data-wt-cat="account">' + t.tabAccount + '</button>' +
        '<button type="button" role="tab" aria-selected="' + (activeSettingsCat === "packs" ? "true" : "false") + '" class="wt-set-tab ' + (activeSettingsCat === "packs" ? "active" : "") + '" data-wt-cat="packs">' + t.tabPacks + '</button>' +
      '</div>' +
      '<div class="wt-set-body" id="wt-set-body">' + activeBodyHtml + '</div>';

    if (slideDir) {
      triggerTabSlide(sheet.querySelector("#wt-set-body"), slideDir);
    }

    sheet.querySelector("#wt-set-close").addEventListener("click", closeSettingsSheet);
    sheet.querySelectorAll("[data-wt-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextCat = btn.getAttribute("data-wt-cat") || "display";
        var oldIdx = SETTINGS_CATS.indexOf(activeSettingsCat);
        var newIdx = SETTINGS_CATS.indexOf(nextCat);
        var dir = newIdx > oldIdx ? 1 : (newIdx < oldIdx ? -1 : 0);
        activeSettingsCat = nextCat;
        sheet.scrollTop = 0;
        renderSettingsSheetContent(dir);
      });
    });
    sheet.querySelectorAll("[data-wt-set-role]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActiveRole(btn.getAttribute("data-wt-set-role"));
        renderSettingsSheetContent();
      });
    });

    sheet.querySelectorAll("[data-wt-fieldmode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFieldMode(btn.getAttribute("data-wt-fieldmode") === "1");
        renderSettingsSheetContent();
      });
    });

    sheet.querySelectorAll("[data-wt-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyThemeMode(btn.getAttribute("data-wt-mode"));
        renderSettingsSheetContent();
      });
    });

    sheet.querySelectorAll("[data-wt-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyThemePreset(btn.getAttribute("data-wt-preset"));
        renderSettingsSheetContent();
      });
    });

    sheet.querySelectorAll("[data-wt-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = btn.getAttribute("data-wt-lang");
        if (window.WaterTechI18n && typeof window.WaterTechI18n.setLang === "function") {
          window.WaterTechI18n.setLang(code);
        } else {
          try { localStorage.setItem("wt_lang", code); } catch (_) {}
          window.location.reload();
        }
        renderSettingsSheetContent();
        updateTabLabels();
        renderRecentStrip();
      });
    });

    sheet.querySelectorAll("[data-wt-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pref = btn.getAttribute("data-wt-unit") || "auto";
        setUnitPref(pref);
        renderSettingsSheetContent();
      });
    });

    var radioToggle = sheet.querySelector("#wt-set-radio-toggle");
    if (radioToggle) {
      radioToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        if (window.WaterTechAudio) {
          if (window.WaterTechAudio.isPlaying && window.WaterTechAudio.isPlaying()) {
            if (window.WaterTechAudio.stop) window.WaterTechAudio.stop();
          } else {
            if (window.WaterTechAudio.start) window.WaterTechAudio.start();
          }
          setTimeout(renderSettingsSheetContent, 80);
        }
      });
    }

    var radioDial = sheet.querySelector("#wt-set-radio-dial");
    if (radioDial) {
      radioDial.addEventListener("click", function (e) {
        e.stopPropagation();
        closeSettingsSheet();
        setTimeout(function () {
          if (window.WaterTechAudio && typeof window.WaterTechAudio.openDial === "function") {
            window.WaterTechAudio.openDial();
          }
        }, 40);
      });
    }

    var vipBuy = sheet.querySelector("#wt-set-vip-buy");
    if (vipBuy) {
      vipBuy.addEventListener("click", function () {
        closeSettingsSheet();
        if (window.WaterTechVIP && window.WaterTechVIP.openModal) window.WaterTechVIP.openModal("vip");
      });
    }
    var vipKey = sheet.querySelector("#wt-set-vip-key");
    if (vipKey) {
      vipKey.addEventListener("click", function () {
        closeSettingsSheet();
        if (window.WaterTechVIP && window.WaterTechVIP.openModal) window.WaterTechVIP.openModal("key");
      });
    }

    var openToolkitBtn = sheet.querySelector("#wt-set-open-toolkit");
    if (openToolkitBtn) {
      openToolkitBtn.addEventListener("click", function () {
        closeSettingsSheet();
        if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.open === "function") {
          window.WaterTechFieldToolkit.open("camera");
        }
      });
    }

    var sv30StartBtn = sheet.querySelector("#wt-set-sv30-start");
    if (sv30StartBtn) {
      sv30StartBtn.addEventListener("click", function () {
        if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
          window.WaterTechNative.startSv30Timer(30, 120, "SV30 Jar", curLang);
          window.WaterTechNative.vibrate(25);
          renderSettingsSheetContent();
        } else {
          var metaEl = sheet.querySelector("#wt-set-sv30-meta");
          if (metaEl) metaEl.textContent = curLang.startsWith("vi")
            ? "ℹ️ Bộ đếm giờ SV30 chạy nền hoạt động trên ứng dụng Android v1.7.1+."
            : "ℹ️ Background SV30 timer runs natively on the Android v1.7.1+ app.";
        }
      });
    }

    var sv30DemoBtn = sheet.querySelector("#wt-set-sv30-demo");
    if (sv30DemoBtn) {
      sv30DemoBtn.addEventListener("click", function () {
        if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
          window.WaterTechNative.startSv30Timer(1, 2, "SV30 Demo", curLang);
          window.WaterTechNative.vibrate(20);
          renderSettingsSheetContent();
        }
      });
    }

    var sv30StopBtn = sheet.querySelector("#wt-set-sv30-stop");
    if (sv30StopBtn) {
      sv30StopBtn.addEventListener("click", function () {
        if (window.WaterTechNative && window.WaterTechNative.isAvailable()) {
          window.WaterTechNative.stopSv30Timer();
          window.WaterTechNative.vibrate(15);
          renderSettingsSheetContent();
        }
      });
    }

    var wakeBtn = sheet.querySelector("#wt-set-wakelock");
    if (wakeBtn) {
      wakeBtn.addEventListener("click", function () {
        var next = !isKeepScreenOn;
        if (window.WaterTechNative && typeof window.WaterTechNative.setKeepScreenOn === "function") {
          window.WaterTechNative.setKeepScreenOn(next);
          window.WaterTechNative.vibrate(15);
        }
        renderSettingsSheetContent();
      });
    }

    function handlePinWidget(kind) {
      var metaEl = sheet.querySelector("#wt-set-widget-meta");
      if (window.WaterTechNative && typeof window.WaterTechNative.pinWidget === "function") {
        if (typeof window.WaterTechNative.syncWidgetsNow === "function") {
          window.WaterTechNative.syncWidgetsNow();
        }
        var res = window.WaterTechNative.pinWidget(kind);
        window.WaterTechNative.vibrate(20);
        if (metaEl) {
          metaEl.textContent = (res && res.ok) ? t.widgetPinned : t.widgetManual;
        }
      } else if (metaEl) {
        metaEl.textContent = t.widgetManual;
      }
    }

    var pinStudyBtn = sheet.querySelector("#wt-set-pin-study");
    if (pinStudyBtn) {
      pinStudyBtn.addEventListener("click", function () { handlePinWidget("study"); });
    }
    var pinFieldBtn = sheet.querySelector("#wt-set-pin-field");
    if (pinFieldBtn) {
      pinFieldBtn.addEventListener("click", function () { handlePinWidget("field"); });
    }

    var secSyncBtn = sheet.querySelector("#wt-set-sec-sync");
    if (secSyncBtn) {
      secSyncBtn.addEventListener("click", function () {
        var meta = sheet.querySelector("#wt-set-sec-meta");
        if (window.WaterTechNative && typeof window.WaterTechNative.syncKeystoreNow === "function") {
          window.WaterTechNative.syncKeystoreNow();
          window.WaterTechNative.vibrate(20);
          if (meta) meta.textContent = t.secSyncedMsg;
        }
      });
    }

    var secPrivacyBtn = sheet.querySelector("#wt-set-sec-privacy");
    if (secPrivacyBtn) {
      secPrivacyBtn.addEventListener("click", function () {
        closeSettingsSheet();
        openInAppStage("privacy.html");
      });
    }

    var secWipeBtn = sheet.querySelector("#wt-set-sec-wipe");
    if (secWipeBtn) {
      secWipeBtn.addEventListener("click", function () {
        if (!window.confirm(t.secWipeConfirm)) return;
        try {
          if (window.WaterTechNative && typeof window.WaterTechNative.secureClearAll === "function") {
            window.WaterTechNative.secureClearAll();
          }
          localStorage.clear();
          sessionStorage.clear();
        } catch (_) {}
        window.location.reload();
      });
    }

    var otaMeta = sheet.querySelector("#wt-set-ota-meta");
    var otaCheck = sheet.querySelector("#wt-set-ota-check");
    var otaReset = sheet.querySelector("#wt-set-ota-reset");

    function getNativeAppVersion(cb) {
      try {
        var tw = window.top || window;
        var inv = null;
        if (tw.__TAURI__ && tw.__TAURI__.core && typeof tw.__TAURI__.core.invoke === "function") inv = tw.__TAURI__.core.invoke;
        else if (tw.__TAURI_INTERNALS__ && typeof tw.__TAURI_INTERNALS__.invoke === "function") inv = tw.__TAURI_INTERNALS__.invoke;
        if (!inv) { cb("2.4.3"); return; }
        Promise.resolve(inv("app_info", {})).then(function (info) {
          cb((info && info.version) ? String(info.version) : "2.4.3");
        }).catch(function () { cb("2.4.3"); });
      } catch (_) { cb("2.4.3"); }
    }

    function paintOtaStatus(st) {
      if (!otaMeta || !st) return;
      var otaVer = st.active_version || st.bundled_version || "";
      var cached = Number(st.ota_cached_files || 0);
      var suffix = st.has_pending_reload
        ? " · " + t.otaReload
        : (st.last_error ? (" · ⚠️ " + st.last_error) : " · ✓ " + t.otaUpToDate);
      var paintText = function (appVersion) {
        otaMeta.textContent = "v" + appVersion + (otaVer ? (" · OTA " + otaVer) : "") + " · " + cached + " files" + suffix;
      };
      getNativeAppVersion(paintText);
      if (st.has_pending_reload) {
        otaCheck.textContent = t.otaReload;
        otaCheck.onclick = async function () {
          if (window.WaterTechOTA && typeof window.WaterTechOTA.ackReload === "function") {
            await window.WaterTechOTA.ackReload(st.active_version);
          }
          window.location.reload();
        };
      }
    }

    if (window.WaterTechOTA && typeof window.WaterTechOTA.status === "function") {
      window.WaterTechOTA.status().then(paintOtaStatus).catch(function () {});
    }

    if (otaCheck) {
      otaCheck.addEventListener("click", async function () {
        if (!window.WaterTechOTA || typeof window.WaterTechOTA.checkNow !== "function") return;
        otaCheck.disabled = true;
        otaCheck.textContent = t.otaChecking;
        try {
          var st = await window.WaterTechOTA.checkNow();
          paintOtaStatus(st);
        } catch (err) {
          if (otaMeta) otaMeta.textContent = "⚠️ " + String(err);
        } finally {
          otaCheck.disabled = false;
          if (otaCheck.textContent === t.otaChecking) otaCheck.textContent = t.otaCheck;
        }
      });
    }

    if (otaReset) {
      otaReset.addEventListener("click", async function () {
        if (!window.WaterTechOTA || typeof window.WaterTechOTA.reset !== "function") return;
        await window.WaterTechOTA.reset();
        window.location.reload();
      });
    }

    // ── Offline AI Pro (Dual-Tier: Standard 1.7B + Ultra 4B 100% 6-Lang) Settings Card ──
    var aiProMeta = sheet.querySelector("#wt-set-aipro-meta");
    var aiProBarWrap = sheet.querySelector("#wt-set-aipro-bar-wrap");
    var aiProBar = sheet.querySelector("#wt-set-aipro-bar");
    var aiProDl = sheet.querySelector("#wt-set-aipro-dl");
    var aiProToggle = sheet.querySelector("#wt-set-aipro-toggle");
    var aiProDel = sheet.querySelector("#wt-set-aipro-del");
    var aiProTierWrap = sheet.querySelector("#wt-set-aipro-tiers");
    var aiProApi = (window.top && window.top.WaterTechOfflinePro) || window.WaterTechOfflinePro;
    var selectedAiTier = "standard";

    function isAiProEnabled() {
      try { return localStorage.getItem("wt_offline_pro_enabled_v1") !== "0"; } catch (_) { return true; }
    }
    function setAiProEnabled(on) {
      try { localStorage.setItem("wt_offline_pro_enabled_v1", on ? "1" : "0"); } catch (_) {}
    }

    function getTierObj(st, tier) {
      if (st && Array.isArray(st.tiers) && st.tiers.length) {
        for (var i = 0; i < st.tiers.length; i++) {
          if (st.tiers[i] && st.tiers[i].tier === tier) return st.tiers[i];
        }
        return st.tiers[0];
      }
      return st ? {
        tier: "standard",
        label: st.model_label || "Qwen3-1.7B (6-Lang)",
        installed: Boolean(st.installed),
        downloading: Boolean(st.downloading),
        downloaded_bytes: Number(st.downloaded_bytes || 0),
        total_bytes: Number(st.total_bytes || 1107414624),
        min_ram_mb: 5400,
        ram_ok: Boolean(st.ram_ok),
        parts_count: 1
      } : null;
    }

    function paintAiPro(st) {
      if (!aiProMeta || !aiProDl || !aiProToggle || !aiProDel) return;
      var anyInstalled = Boolean(st && (st.installed || (Array.isArray(st.tiers) && st.tiers.some(function (x) { return x && x.installed; }))));
      window.__WT_AIPRO_INSTALLED__ = anyInstalled;
      if (!st) {
        if (aiProTierWrap) aiProTierWrap.style.display = "none";
        aiProMeta.textContent = "ℹ️ Native Android/iOS required.";
        aiProDl.style.display = "none";
        return;
      }
      var hasDualTier = Array.isArray(st.tiers) && st.tiers.length > 1;
      if (aiProTierWrap) {
        aiProTierWrap.style.display = hasDualTier ? "" : "none";
      }
      if (hasDualTier) {
        selectedAiTier = st.downloading_tier || st.active_tier || selectedAiTier || "standard";
      } else {
        selectedAiTier = "standard";
      }
      if (aiProTierWrap && hasDualTier) {
        aiProTierWrap.querySelectorAll("[data-aipro-tier]").forEach(function (btn) {
          var tk = btn.getAttribute("data-aipro-tier");
          var tobj = getTierObj(st, tk);
          btn.classList.toggle("active", tk === selectedAiTier);
          var mark = (tobj && tobj.installed) ? " ✓" : "";
          if (tk === "ultra") {
            btn.textContent = "🏆 Ultra 4B · 2.38 GB" + mark;
          } else {
            btn.textContent = "⚡ Standard 1.7B · 1.05 GB" + mark;
          }
        });
      }

      var cur = getTierObj(st, selectedAiTier) || st;
      var sizeGb = cur.total_bytes > 0 ? (cur.total_bytes / 1073741824).toFixed(2) + " GB" : "1.05 GB";
      var minRamGb = cur.min_ram_mb >= 7000 ? "8 GB" : "6 GB";
      var ramTxt = st.total_ram_mb > 0
        ? (" · RAM " + (st.total_ram_mb / 1024).toFixed(1) + " GB" + (cur.ram_ok ? " ✓" : (" ⚠️ ≥" + minRamGb)))
        : "";
      var dlLbl = curLang.startsWith("vi")
        ? ("⬇️ Tải " + (selectedAiTier === "ultra" ? "Ultra 4B" : "Standard 1.7B") + " (" + sizeGb + ")")
        : ("⬇️ Download " + (selectedAiTier === "ultra" ? "Ultra 4B" : "Standard 1.7B") + " (" + sizeGb + ")");

      if (cur.installed) {
        aiProBarWrap.style.display = "none";
        aiProDl.style.display = "none";
        aiProToggle.style.display = "";
        aiProDel.style.display = "";
        var en = isAiProEnabled();
        aiProToggle.textContent = en ? t.aiProToggleOn : t.aiProToggleOff;
        aiProToggle.className = "wt-set-action " + (en ? "" : "secondary");
        aiProMeta.textContent = t.aiProReady + " (" + (cur.label || selectedAiTier) + ")" + ramTxt;
      } else if (cur.downloading || (st.downloading && (!st.downloading_tier || st.downloading_tier === selectedAiTier))) {
        aiProBarWrap.style.display = "";
        aiProDl.style.display = "";
        aiProDl.textContent = t.aiProCancel;
        aiProDl.className = "wt-set-action secondary";
        aiProToggle.style.display = "none";
        aiProDel.style.display = "none";
        var pct = cur.total_bytes > 0 ? Math.min(100, (cur.downloaded_bytes / cur.total_bytes) * 100) : 0;
        aiProBar.style.width = pct.toFixed(1) + "%";
        aiProMeta.textContent = "⏳ " + pct.toFixed(1) + "% (" + (cur.downloaded_bytes / 1048576).toFixed(0) + " / " + (cur.total_bytes / 1048576).toFixed(0) + " MB)" + ramTxt;
      } else {
        var partial = cur.downloaded_bytes > 0 ? (" · ⏸ " + (cur.downloaded_bytes / 1048576).toFixed(0) + " MB") : "";
        aiProBarWrap.style.display = cur.downloaded_bytes > 0 ? "" : "none";
        if (cur.downloaded_bytes > 0 && cur.total_bytes > 0) {
          aiProBar.style.width = Math.min(100, (cur.downloaded_bytes / cur.total_bytes) * 100).toFixed(1) + "%";
        }
        aiProDl.style.display = "";
        aiProDl.textContent = dlLbl;
        aiProDl.className = "wt-set-action";
        aiProToggle.style.display = "none";
        aiProDel.style.display = cur.downloaded_bytes > 0 ? "" : "none";
        var tierHint = selectedAiTier === "ultra"
          ? (curLang.startsWith("vi")
            ? "Độ chính xác 192/192 (100%) trên 6 ngôn ngữ · tải nối tiếp 2 phần chống đứt mạng · khuyến nghị RAM ≥ 8 GB."
            : "192/192 (100%) across 6 languages · resumable 2-part download · recommended RAM ≥ 8 GB.")
          : t.aiProNotInstalled;
        var apkUpgradeNote = (!hasDualTier && st.total_ram_mb >= 7200 && !isPlaySafe)
          ? (curLang.startsWith("vi")
            ? " · 💡 Máy đủ RAM cho Ultra 4B (2.38 GB) — cài APK v2.4.3+ để hiện nút tải 4B."
            : " · 💡 Enough RAM for Ultra 4B (2.38 GB) — install APK v2.4.3+ to unlock 4B download.")
          : "";
        aiProMeta.textContent = (cur.ram_ok ? tierHint : t.aiProLowRam) + ramTxt + partial + apkUpgradeNote;
      }
    }

    if (aiProTierWrap && aiProApi) {
      aiProTierWrap.querySelectorAll("[data-aipro-tier]").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          var nextTier = btn.getAttribute("data-aipro-tier") || "standard";
          selectedAiTier = nextTier;
          try {
            if (typeof aiProApi.selectTier === "function") {
              var st = await aiProApi.selectTier(nextTier);
              paintAiPro(st);
              return;
            }
          } catch (err) {
            if (aiProMeta) aiProMeta.textContent = "⚠️ " + String(err && err.message ? err.message : err);
          }
          aiProApi.status().then(paintAiPro).catch(function () {});
        });
      });
    }

    if (aiProApi && typeof aiProApi.status === "function") {
      aiProApi.status().then(paintAiPro).catch(function () {});
      if (!window.__WT_AIPRO_PROG_BOUND__ && typeof aiProApi.onProgress === "function") {
        window.__WT_AIPRO_PROG_BOUND__ = true;
        aiProApi.onProgress(function (ev) {
          if (!ev) return;
          var m = document.getElementById("wt-set-aipro-meta");
          var bw = document.getElementById("wt-set-aipro-bar-wrap");
          var b = document.getElementById("wt-set-aipro-bar");
          if (bw && b) {
            bw.style.display = (ev.phase === "done") ? "none" : "";
            b.style.width = Math.max(0, Math.min(100, Number(ev.pct || 0))).toFixed(1) + "%";
          }
          if (m) {
            if (ev.phase === "done") {
              aiProApi.status().then(paintAiPro).catch(function () {});
            } else if (ev.phase === "verifying") {
              m.textContent = "🔐 " + (ev.message || "Verifying SHA-256…");
            } else if (ev.phase === "error" || ev.phase === "cancelled") {
              m.textContent = (ev.phase === "cancelled" ? "⏸ " : "⚠️ ") + (ev.message || ev.phase);
              setTimeout(function () { aiProApi.status().then(paintAiPro).catch(function () {}); }, 600);
            } else {
              m.textContent = "⏳ " + Number(ev.pct || 0).toFixed(1) + "% · " + (ev.message || "");
            }
          }
        });
      }
    } else {
      paintAiPro(null);
    }

    if (aiProDl && aiProApi) {
      aiProDl.addEventListener("click", async function () {
        try {
          var st = await aiProApi.status();
          if (st && st.downloading) {
            await aiProApi.cancelDownload();
            return;
          }
          aiProDl.textContent = t.aiProCancel;
          aiProDl.className = "wt-set-action secondary";
          if (aiProBarWrap) aiProBarWrap.style.display = "";
          setAiProEnabled(true);
          var doneSt = await aiProApi.download(selectedAiTier);
          paintAiPro(doneSt);
        } catch (err) {
          if (aiProMeta) aiProMeta.textContent = "⚠️ " + String(err && err.message ? err.message : err);
          aiProApi.status().then(paintAiPro).catch(function () {});
        }
      });
    }
    if (aiProToggle && aiProApi) {
      aiProToggle.addEventListener("click", function () {
        setAiProEnabled(!isAiProEnabled());
        aiProApi.status().then(paintAiPro).catch(function () {});
      });
    }
    if (aiProDel && aiProApi) {
      aiProDel.addEventListener("click", async function () {
        if (!window.confirm(t.aiProDeleteConfirm)) return;
        try {
          var st = await aiProApi.deleteModel(selectedAiTier);
          paintAiPro(st);
        } catch (err) {
          if (aiProMeta) aiProMeta.textContent = "⚠️ " + String(err);
        }
      });
    }

    if (activeSettingsCat === "packs") {
      bindPacksPanel(sheet, t);
    }
  }

  var OFFLINE_PACKS_FALLBACK = {
    packs: [
      { id: "vision_v2", kind: "vision", status: "bundled", size_mb: 7.71, min_ram_mb: 0, min_free_storage_mb: 0, min_big_cores: 0,
        name_vi: "Chẩn đoán ảnh Hiện trường Offline", name_en: "Offline Field Photo Diagnostics",
        note_vi: "Nhận diện nhanh bùn trương nở, bùn nổi, bọt Nocardia, nước đục & bình SV30 ngay cả khi không có sóng. Tự cảnh báo nếu ảnh mờ hoặc thiếu sáng.",
        note_en: "Instant offline triage for bulking, rising sludge, Nocardia foam, turbidity & SV30 jars. Flags unclear photos for manual verification." },
      { id: "llm_qwen3_17b_v2", kind: "llm", tier: "standard", status: "available", integrated: true, size_mb: 1056.1, min_ram_mb: 5400, min_free_storage_mb: 1500, min_big_cores: 2,
        name_vi: "AI Kỹ thuật Offline — Standard 1.7B (6 ngôn ngữ)", name_en: "Offline Engineering AI — Standard 1.7B (6-Lang)",
        note_vi: "Gọn nhẹ (1.05 GB), tốc độ nhanh trên máy RAM 6 GB+. Tra cứu & phân tích sự cố xử lý nước ngay dưới hầm bơm không có sóng.",
        note_en: "Fast & compact (1.05 GB) for 6 GB+ RAM devices. Grounded 6-language troubleshooting with zero signal." },
      { id: "llm_qwen3_4b_v1", kind: "llm", tier: "ultra", status: "available", integrated: true, size_mb: 2381.6, min_ram_mb: 7400, min_free_storage_mb: 3000, min_big_cores: 2,
        name_vi: "AI Kỹ thuật Offline — Ultra 4B (100% 6 ngôn ngữ)", name_en: "Offline Engineering AI — Ultra 4B (100% 6-Lang)",
        note_vi: "Độ chính xác tuyệt đối 192/192 (100%) trên cả 6 ngôn ngữ EN/VI/ES/JA/ZH/AR. Dành cho máy RAM ≥ 8 GB (tải nối tiếp 2 phần chống đứt mạng, xác thực SHA-256).",
        note_en: "192/192 (100.0%) held-out faithfulness across all 6 languages. Recommended for 8 GB+ RAM devices (resumable 2-part SHA-256 download)." },
      { id: "voice_stt_vi", kind: "stt", lang: "vi", engine: "transducer", status: "available", integrated: true, size_mb: 32.3, min_ram_mb: 4096, min_free_storage_mb: 150, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Việt (VI)", name_en: "Offline Voice — Vietnamese (VI)",
        note_vi: "Nhận diện giọng nói tiếng Việt offline tốc độ cao — rảnh tay trao đổi khi đang vận hành trạm.",
        note_en: "Fast offline Vietnamese speech input for hands-free field troubleshooting." },
      { id: "voice_stt_en", kind: "stt", lang: "en", engine: "moonshine_v2", status: "available", integrated: true, size_mb: 42.2, min_ram_mb: 4096, min_free_storage_mb: 180, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Anh (EN)", name_en: "Offline Voice — English (EN)",
        note_vi: "Nhận diện giọng nói tiếng Anh offline siêu nhẹ — dùng mic trực tiếp không cần mạng.",
        note_en: "Ultra-light offline English speech input — works with zero signal." },
      { id: "voice_stt_es", kind: "stt", lang: "es", engine: "moonshine_v2", status: "available", integrated: true, size_mb: 62.1, min_ram_mb: 4096, min_free_storage_mb: 220, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Tây Ban Nha (ES)", name_en: "Offline Voice — Español (ES)",
        note_vi: "Nhận diện giọng nói tiếng Tây Ban Nha offline cho vận hành hiện trường.",
        note_en: "Offline Spanish speech input for hands-free plant operations." },
      { id: "voice_stt_ja", kind: "stt", lang: "ja", engine: "moonshine_v2", status: "available", integrated: true, size_mb: 68.8, min_ram_mb: 4096, min_free_storage_mb: 240, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Nhật (JA)", name_en: "Offline Voice — 日本語 (JA)",
        note_vi: "Nhận diện giọng nói tiếng Nhật offline cho vận hành hiện trường.",
        note_en: "Offline Japanese speech input for hands-free plant operations." },
      { id: "voice_stt_zh", kind: "stt", lang: "zh", engine: "zipformer_ctc", status: "available", integrated: true, size_mb: 59.8, min_ram_mb: 4096, min_free_storage_mb: 220, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Trung (ZH)", name_en: "Offline Voice — 中文 (ZH)",
        note_vi: "Nhận diện giọng nói tiếng Trung offline cho vận hành hiện trường.",
        note_en: "Offline Chinese speech input for hands-free plant operations." },
      { id: "voice_stt_ar", kind: "stt", lang: "ar", engine: "moonshine_v2", status: "available", integrated: true, size_mb: 134.8, min_ram_mb: 4096, min_free_storage_mb: 350, min_big_cores: 2,
        name_vi: "Giọng nói Offline — Tiếng Ả Rập (AR)", name_en: "Offline Voice — العربية (AR)",
        note_vi: "Nhận diện giọng nói tiếng Ả Rập offline cho vận hành hiện trường.",
        note_en: "Offline Arabic speech input for hands-free plant operations." }
    ]
  };

  function fetchOfflinePackCatalog() {
    return fetch("assets/models/offline_packages.json?v=4", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (d) { return (d && Array.isArray(d.packs) && d.packs.length) ? d : OFFLINE_PACKS_FALLBACK; })
      .catch(function () { return OFFLINE_PACKS_FALLBACK; });
  }

  function getPackDeviceInfo() {
    var pCaps = (window.WaterTechDevice && typeof window.WaterTechDevice.capabilities === "function")
      ? window.WaterTechDevice.capabilities().catch(function () { return null; })
      : Promise.resolve(null);
    var api = (window.top && window.top.WaterTechOfflinePro) || window.WaterTechOfflinePro;
    var pLlm = (api && typeof api.status === "function") ? api.status().catch(function () { return null; }) : Promise.resolve(null);
    var vapi = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
    var pVoiceList = (vapi && typeof vapi.list === "function")
      ? vapi.list().catch(function () { return []; })
      : ((vapi && typeof vapi.status === "function")
        ? vapi.status().then(function (s) { return s ? [s] : []; }).catch(function () { return []; })
        : Promise.resolve([]));
    return Promise.all([pCaps, pLlm, pVoiceList]).then(function (vals) {
      var nativeCaps = vals[0];
      var caps = nativeCaps ? Object.assign({}, nativeCaps) : {};
      var llm = vals[1] || null;
      var voiceArr = Array.isArray(vals[2]) ? vals[2] : (vals[2] ? [vals[2]] : []);
      var voiceMap = {};
      voiceArr.forEach(function (v) { if (v && v.pack_id) voiceMap[v.pack_id] = v; });
      var voice = voiceMap["voice_stt_vi"] || voiceArr[0] || null;
      var multiSttSupported = voiceArr.length > 1;
      if (!caps.total_ram_mb && llm && llm.total_ram_mb) caps.total_ram_mb = llm.total_ram_mb;
      if (!caps.cpu_cores && navigator.hardwareConcurrency) caps.cpu_cores = navigator.hardwareConcurrency;
      if (!caps.free_storage_mb && navigator.storage && typeof navigator.storage.estimate === "function") {
        return navigator.storage.estimate().then(function (est) {
          var quota = Number((est && est.quota) || 0);
          var usage = Number((est && est.usage) || 0);
          if (quota > usage) caps.free_storage_mb = Math.round((quota - usage) / 1048576);
          return { caps: caps, llm: llm, voice: voice, voiceMap: voiceMap, multiSttSupported: multiSttSupported, native: Boolean(nativeCaps) };
        }).catch(function () { return { caps: caps, llm: llm, voice: voice, voiceMap: voiceMap, multiSttSupported: multiSttSupported, native: Boolean(nativeCaps) }; });
      }
      return { caps: caps, llm: llm, voice: voice, voiceMap: voiceMap, multiSttSupported: multiSttSupported, native: Boolean(nativeCaps) };
    });
  }

  function bindPacksPanel(sheet, t) {
    var metaEl = sheet.querySelector("#wt-packs-device-meta");
    var listEl = sheet.querySelector("#wt-packs-list");
    var refreshBtn = sheet.querySelector("#wt-packs-refresh");
    if (!metaEl || !listEl) return;
    var lang = getLang() || "vi";
    var vi = String(lang).toLowerCase().startsWith("vi");

    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
        return c === "&" ? "&amp;" : (c === "<" ? "&lt;" : (c === ">" ? "&gt;" : "&quot;"));
      });
    }
    function gb(mb) { return (Number(mb || 0) / 1024).toFixed(1) + " GB"; }
    function txt(pack, key) {
      var viKey = key + "_vi", enKey = key + "_en";
      if (vi) return pack[viKey] || pack[enKey] || "";
      return pack[enKey] || pack[viKey] || "";
    }
    function evaluate(pack, caps, native) {
      var reasons = [], ok = true;
      var ram = Number(caps.total_ram_mb || 0);
      if (pack.min_ram_mb > 0 && ram > 0 && ram < pack.min_ram_mb) {
        ok = false; reasons.push((vi ? "cần ≥ " : "needs ≥ ") + gb(pack.min_ram_mb) + " RAM");
      }
      var stor = Number(caps.free_storage_mb || 0);
      if (pack.min_free_storage_mb > 0 && stor > 0 && stor < pack.min_free_storage_mb) {
        ok = false; reasons.push((vi ? "cần trống ≥ " : "needs ≥ ") + Number(pack.min_free_storage_mb) + " MB");
      }
      var big = Number(caps.big_cores || 0);
      if (native && pack.min_big_cores > 0 && big > 0 && big < pack.min_big_cores) {
        ok = false; reasons.push((vi ? "cần ≥ " : "needs ≥ ") + pack.min_big_cores + (vi ? " nhân lớn" : " big cores"));
      }
      return { ok: ok, reasons: reasons };
    }
    function capsText(caps, native) {
      if (!native && !caps.total_ram_mb && !caps.cpu_cores) return t.packsNoCaps;
      var bits = [];
      if (caps.device_model) bits.push("📱 " + caps.device_model);
      if (caps.total_ram_mb) {
        bits.push("RAM " + gb(caps.total_ram_mb) + (caps.avail_ram_mb ? " (" + (vi ? "còn " : "free ") + gb(caps.avail_ram_mb) + ")" : ""));
      }
      if (caps.cpu_cores) bits.push(caps.cpu_cores + (vi ? " nhân" : " cores") + (caps.big_cores ? " (" + caps.big_cores + (vi ? " lớn" : " big") + ")" : ""));
      if (caps.free_storage_mb) bits.push((vi ? "trống " : "free ") + gb(caps.free_storage_mb));
      if (caps.arch) bits.push(caps.arch);
      if (caps.android_release) bits.push("Android " + caps.android_release + (caps.sdk_int ? " (SDK " + caps.sdk_int + ")" : ""));
      return bits.join(" · ");
    }
    var STT_LANG_META = {
      voice_stt_vi: { flag: "🇻🇳", code: "VI", vi: "Tiếng Việt", en: "Vietnamese" },
      voice_stt_en: { flag: "🇺🇸", code: "EN", vi: "Tiếng Anh", en: "English" },
      voice_stt_es: { flag: "🇪🇸", code: "ES", vi: "Tiếng Tây Ban Nha", en: "Español" },
      voice_stt_ja: { flag: "🇯🇵", code: "JA", vi: "Tiếng Nhật", en: "日本語" },
      voice_stt_zh: { flag: "🇨🇳", code: "ZH", vi: "Tiếng Trung", en: "中文" },
      voice_stt_ar: { flag: "🇸🇦", code: "AR", vi: "Tiếng Ả Rập", en: "العربية" }
    };
    var selectedSttPackId = "";

    function sttMeta(p) {
      var m = STT_LANG_META[p.id];
      if (m) return m;
      var c = String(p.lang || p.id || "").replace(/^voice_stt_/, "").toUpperCase();
      return { flag: "🌐", code: c || "STT", vi: txt(p, "name"), en: txt(p, "name") };
    }

    function render(catalog, info) {
      if (!sheet.isConnected) return;
      var caps = info.caps || {}, llm = info.llm, voiceMap = info.voiceMap || {}, native = Boolean(info.native);
      var multiSttSupported = Boolean(info.multiSttSupported);
      var activeLang = String(getLang() || "vi").toLowerCase().slice(0, 2);
      var activeSttPackId = "voice_stt_" + (["vi", "en", "es", "ja", "zh", "ar"].indexOf(activeLang) >= 0 ? activeLang : "en");
      metaEl.textContent = capsText(caps, native);
      var rawPacks = ((catalog && catalog.packs) || []).slice();
      var nonSttBefore = [], sttPacks = [], nonSttAfter = [];
      rawPacks.forEach(function (p) {
        if (p.kind === "stt") sttPacks.push(p);
        else if (p.kind === "tts") nonSttAfter.push(p);
        else nonSttBefore.push(p);
      });
      sttPacks.sort(function (a, b) {
        if (a.id === activeSttPackId) return -1;
        if (b.id === activeSttPackId) return 1;
        var ia = Boolean(voiceMap[a.id] && voiceMap[a.id].installed) ? 0 : 1;
        var ib = Boolean(voiceMap[b.id] && voiceMap[b.id].installed) ? 0 : 1;
        return ia - ib;
      });
      var allPacks = nonSttBefore.concat(sttPacks, nonSttAfter);

      var eligMap = {};
      var suggestedAvail = [];
      var suggestedPlanned = [];
      var downloadingPack = null;
      sttPacks.forEach(function (p) {
        if (voiceMap[p.id] && voiceMap[p.id].downloading) downloadingPack = p;
      });
      function isLlmPackInstalled(p) {
        if (!llm || p.kind !== "llm") return false;
        var tier = p.tier || (p.id === "llm_qwen3_4b_v1" ? "ultra" : "standard");
        if (Array.isArray(llm.tiers)) {
          for (var ti = 0; ti < llm.tiers.length; ti++) {
            if (llm.tiers[ti] && llm.tiers[ti].tier === tier) return Boolean(llm.tiers[ti].installed);
          }
        }
        return tier === "standard" && Boolean(llm.installed);
      }
      allPacks.forEach(function (p) {
        var ev = evaluate(p, caps, native);
        eligMap[p.id] = ev;
        var vp = p.kind === "stt" ? voiceMap[p.id] : null;
        var isInstalled = isLlmPackInstalled(p) || Boolean(vp && vp.installed);
        if (ev.ok && p.status === "available" && !isInstalled) {
          if (p.kind !== "stt" || p.id === activeSttPackId) suggestedAvail.push(p);
        } else if (ev.ok && p.status === "planned") {
          suggestedPlanned.push(p);
        }
      });
      var html = "";
      if (suggestedAvail.length) {
        html += '<div class="wt-pack-suggest">' + t.packsSuggestion + ": " + suggestedAvail.map(function (p) { return esc(txt(p, "name")); }).join(" · ") + '</div>';
      } else if (suggestedPlanned.length) {
        html += '<div class="wt-pack-suggest">' + t.packsSuggestion + " (" + t.packsPlanned + "): " + suggestedPlanned.map(function (p) { return esc(txt(p, "name")); }).join(" · ") + '</div>';
      }
      var canNative = Boolean(window.WaterTechOfflineVoice || (window.top && window.top.WaterTechOfflineVoice));

      function renderStandardCard(p) {
        var ev = eligMap[p.id];
        var installed = isLlmPackInstalled(p);
        var badge = p.status === "bundled" ? t.packsBundled
          : (installed ? t.packsInstalled : (p.status === "available" ? t.packsAvailable : t.packsPlanned));
        var icon = p.kind === "tts" ? "🔊" : (p.kind === "llm" ? "🧠" : "📷");
        var reqMeta = [];
        if (p.size_mb) reqMeta.push("~" + Number(p.size_mb).toFixed(p.size_mb >= 100 ? 0 : 1) + " MB");
        if (p.min_ram_mb) reqMeta.push("RAM ≥ " + gb(p.min_ram_mb));
        if (p.min_free_storage_mb) reqMeta.push((vi ? "trống ≥ " : "free ≥ ") + p.min_free_storage_mb + " MB");
        var badgeCls = p.status === "bundled" || installed ? "ok" : (p.status === "planned" ? "soon" : "avail");
        var stateTxt = ev.ok ? t.packsEligible : (t.packsNotEligible + (ev.reasons.length ? " — " + ev.reasons.join(" · ") : ""));
        return '<article class="wt-pack-card ' + (ev.ok ? "eligible" : "ineligible") + '" data-pack-id="' + esc(p.id) + '">' +
          '<div class="wt-pack-head"><div class="wt-pack-name">' + icon + " " + esc(txt(p, "name")) + '</div>' +
          '<span class="wt-pack-badge ' + badgeCls + '">' + badge + '</span></div>' +
          '<div class="wt-pack-meta">' + esc(reqMeta.join(" · ")) + '</div>' +
          '<div class="wt-pack-note">' + esc(txt(p, "note")) + '</div>' +
          '<div class="wt-pack-state ' + (ev.ok ? "ok" : "warn") + '">' + esc(stateTxt) + '</div>' +
          (p.kind === "llm" ? '<div class="wt-pack-meta">' + esc(t.packsAiHint) + '</div>' : '') +
          '</article>';
      }

      function renderUnifiedSttCard() {
        if (!sttPacks.length) return "";
        if (downloadingPack) {
          selectedSttPackId = downloadingPack.id;
        } else if (!selectedSttPackId || !sttPacks.some(function (p) { return p.id === selectedSttPackId; })) {
          selectedSttPackId = sttPacks.some(function (p) { return p.id === activeSttPackId; }) ? activeSttPackId : sttPacks[0].id;
        }
        var installedStt = sttPacks.filter(function (p) { return Boolean(voiceMap[p.id] && voiceMap[p.id].installed); });
        var totalInstalledMb = installedStt.reduce(function (acc, p) { return acc + Number(p.size_mb || 0); }, 0);
        var anyEligible = sttPacks.some(function (p) { return eligMap[p.id] && eligMap[p.id].ok; });

        var badgeTxt = "";
        var badgeCls = "avail";
        if (downloadingPack) {
          var dm = sttMeta(downloadingPack);
          badgeTxt = (vi ? "⏳ Đang tải: " : "⏳ Downloading: ") + dm.code;
          badgeCls = "avail";
        } else if (installedStt.length === 0) {
          badgeTxt = vi ? "⬇️ Chưa cài" : "⬇️ Available";
          badgeCls = "avail";
        } else if (installedStt.length === 1) {
          var m1 = sttMeta(installedStt[0]);
          badgeTxt = (vi ? "✅ Đã cài: " : "✅ Installed: ") + m1.code;
          badgeCls = "ok";
        } else {
          var codes = installedStt.map(function (p) { return sttMeta(p).code; }).join(" · ");
          badgeTxt = (vi ? "✅ Đã cài " : "✅ Installed ") + installedStt.length + "/" + sttPacks.length + " (" + codes + ")";
          badgeCls = "ok";
        }

        var installedChipsHtml = "";
        if (installedStt.length) {
          installedChipsHtml =
            '<div class="wt-stt-installed-bar">' +
              '<span class="wt-stt-installed-lbl">' + (vi ? "Đã cài" : "Installed") + ' (' + totalInstalledMb.toFixed(1) + ' MB):</span>' +
              installedStt.map(function (p) {
                var m = sttMeta(p);
                var isAct = p.id === activeSttPackId;
                var isSel = p.id === selectedSttPackId;
                var sz = p.size_mb ? (Math.round(Number(p.size_mb)) + " MB") : "";
                return '<button type="button" class="wt-stt-chip' + (isSel ? " active" : "") + '" data-stt-pick="' + esc(p.id) + '" title="' + esc(vi ? m.vi : m.en) + '">' +
                  '✓ ' + m.flag + ' ' + esc(m.code) + (sz ? ' · ' + esc(sz) : '') + (isAct ? ' ★' : '') +
                  '</button>';
              }).join("") +
            '</div>';
        }

        var optionsHtml = sttPacks.map(function (p) {
          var m = sttMeta(p);
          var vp = voiceMap[p.id];
          var isInst = Boolean(vp && vp.installed);
          var isDl = Boolean(vp && vp.downloading);
          var isAct = p.id === activeSttPackId;
          var sz = p.size_mb ? (Math.round(Number(p.size_mb)) + " MB") : "";
          var stLabel = isDl ? (vi ? " · Đang tải" : " · Downloading")
            : (isInst ? (vi ? " · Đã cài" : " · Installed") : "");
          var label = m.flag + " " + (vi ? m.vi : m.en) + " (" + sz + ")" + stLabel + (isAct ? " ★" : "");
          return '<option value="' + esc(p.id) + '"' + (p.id === selectedSttPackId ? " selected" : "") + '>' + esc(label) + '</option>';
        }).join("");

        return '<article class="wt-pack-card ' + (anyEligible ? "eligible" : "ineligible") + ' wt-stt-unified-card" data-pack-id="voice_stt_group">' +
          '<div class="wt-pack-head">' +
            '<div class="wt-pack-name">🎙️ ' + (vi ? ("Đối thoại Giọng nói Offline (" + sttPacks.length + " ngôn ngữ)") : ("Offline Voice Assistant (" + sttPacks.length + " Languages)")) + '</div>' +
            '<span class="wt-pack-badge ' + badgeCls + '" id="wt-stt-summary-badge">' + esc(badgeTxt) + '</span>' +
          '</div>' +
          '<div class="wt-pack-note">' + (vi ? "Hỏi bằng giọng nói & nghe AI đọc phản hồi rảnh tay dưới hầm bơm, phòng máy không có sóng (giọng đọc 6 ngôn ngữ đã tích hợp sẵn 0 MB)." : "Hands-free voice Q&A & spoken replies offline in pump pits or blower rooms (6-language offline speech output is built in at 0 MB).") + '</div>' +
          installedChipsHtml +
          '<div class="wt-stt-picker-group">' +
            '<label class="wt-stt-label" for="wt-stt-lang-select">' + (vi ? "Chọn ngôn ngữ tải / quản lý:" : "Choose language to install / manage:") + '</label>' +
            '<div class="wt-stt-select-wrap">' +
              '<select id="wt-stt-lang-select" name="wt_stt_pack" class="wt-stt-select" aria-describedby="wt-stt-selected-detail">' + optionsHtml + '</select>' +
              '<span class="wt-stt-chevron" aria-hidden="true">▾</span>' +
            '</div>' +
          '</div>' +
          '<div id="wt-stt-selected-detail" class="wt-stt-detail"></div>' +
          '<div id="wt-stt-progress-slot" role="status" aria-live="polite"></div>' +
          '<div id="wt-stt-selected-actions" class="wt-pack-actions"></div>' +
          '</article>';
      }

      var cardsHtml =
        nonSttBefore.map(renderStandardCard).join("") +
        renderUnifiedSttCard() +
        nonSttAfter.map(renderStandardCard).join("");
      listEl.innerHTML = html + cardsHtml;

      var vapi = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
      var sttCard = listEl.querySelector(".wt-stt-unified-card");
      var sttSelect = sttCard ? sttCard.querySelector("#wt-stt-lang-select") : null;
      var sttDetailEl = sttCard ? sttCard.querySelector("#wt-stt-selected-detail") : null;
      var sttProgSlot = sttCard ? sttCard.querySelector("#wt-stt-progress-slot") : null;
      var sttActionsEl = sttCard ? sttCard.querySelector("#wt-stt-selected-actions") : null;

      function renderSelectedSttState() {
        if (!sttCard || !sttDetailEl || !sttProgSlot || !sttActionsEl) return;
        var p = null;
        for (var i = 0; i < sttPacks.length; i++) {
          if (sttPacks[i].id === selectedSttPackId) { p = sttPacks[i]; break; }
        }
        if (!p) p = sttPacks[0];
        if (!p) return;
        selectedSttPackId = p.id;
        if (sttSelect && sttSelect.value !== p.id) sttSelect.value = p.id;

        Array.prototype.forEach.call(sttCard.querySelectorAll(".wt-stt-chip"), function (chip) {
          chip.classList.toggle("active", chip.getAttribute("data-stt-pick") === p.id);
        });

        var ev = eligMap[p.id] || { ok: true, reasons: [] };
        var vp = voiceMap[p.id] || null;
        var m = sttMeta(p);
        var langName = vi ? m.vi : m.en;
        var installed = Boolean(vp && vp.installed);
        var sizeLabel = p.size_mb ? ("~" + Math.round(Number(p.size_mb)) + " MB") : "";
        var sttSupportedOnApk = p.id === "voice_stt_vi" || multiSttSupported || !native;

        var reqMeta = [];
        if (p.id === activeSttPackId) reqMeta.push(vi ? "★ Ngôn ngữ đang dùng" : "★ Active language");
        if (p.size_mb) reqMeta.push("~" + Number(p.size_mb).toFixed(p.size_mb >= 100 ? 0 : 1) + " MB");
        if (p.min_ram_mb) reqMeta.push("RAM ≥ " + gb(p.min_ram_mb));
        if (p.min_free_storage_mb) reqMeta.push((vi ? "trống ≥ " : "free ≥ ") + p.min_free_storage_mb + " MB");
        var stateTxt = ev.ok ? t.packsEligible : (t.packsNotEligible + (ev.reasons.length ? " — " + ev.reasons.join(" · ") : ""));

        sttDetailEl.innerHTML =
          '<div class="wt-pack-meta">' + esc(reqMeta.join(" · ")) + '</div>' +
          '<div class="wt-pack-note">' + esc(txt(p, "note")) + '</div>' +
          '<div class="wt-pack-state ' + (ev.ok ? "ok" : "warn") + '">' + esc(stateTxt) + '</div>';

        // Always display active download progress if any STT pack is currently downloading
        var activeDl = downloadingPack;
        if (activeDl && voiceMap[activeDl.id] && voiceMap[activeDl.id].downloading) {
          var dvp = voiceMap[activeDl.id];
          var dm = sttMeta(activeDl);
          var pct = dvp.total_bytes > 0 ? Math.min(100, (Number(dvp.downloaded_bytes || 0) / Number(dvp.total_bytes)) * 100) : 0;
          sttProgSlot.innerHTML =
            '<div class="wt-pack-prog-wrap"><div class="wt-pack-prog-bar" id="wt-pack-voice-prog-' + esc(activeDl.id) + '" style="width:' + pct.toFixed(1) + '%"></div></div>' +
            '<div class="wt-pack-meta" id="wt-pack-voice-prog-meta-' + esc(activeDl.id) + '">⏳ ' + esc(dm.code) + ' · ' + pct.toFixed(1) + '% (' + (Number(dvp.downloaded_bytes || 0) / 1048576).toFixed(1) + ' / ' + (Number(dvp.total_bytes || 0) / 1048576).toFixed(1) + ' MB)</div>';
        } else {
          sttProgSlot.innerHTML = "";
        }

        var anySttDownloading = Boolean(activeDl && voiceMap[activeDl.id] && voiceMap[activeDl.id].downloading);
        if (vp && vp.downloading) {
          sttActionsEl.innerHTML = '<button type="button" class="wt-set-action secondary wt-stt-cancel-btn" data-stt-pack="' + esc(p.id) + '">' + t.aiProCancel + '</button>';
        } else if (installed) {
          sttActionsEl.innerHTML = '<button type="button" class="wt-set-action secondary wt-stt-del-btn" data-stt-pack="' + esc(p.id) + '" data-stt-size="' + esc(sizeLabel) + '" data-stt-name="' + esc(langName) + '">🗑️ ' + (vi ? ("Xóa gói " + langName + " (" + sizeLabel + ")") : ("Delete " + langName + " (" + sizeLabel + ")")) + '</button>';
        } else if (p.status === "available" && ev.ok) {
          if (!sttSupportedOnApk) {
            sttActionsEl.innerHTML = '<div class="wt-pack-meta">⬆️ ' + (vi ? "Cần cập nhật APK v2.3.15+ để tải gói ngôn ngữ này." : "Update to APK v2.3.15+ to download this language pack.") + '</div>';
          } else {
            var dis = (!canNative || anySttDownloading) ? " disabled" : "";
            sttActionsEl.innerHTML =
              '<button type="button" class="wt-set-action wt-stt-dl-btn" data-stt-pack="' + esc(p.id) + '" data-stt-size="' + esc(sizeLabel) + '" data-stt-name="' + esc(langName) + '"' + dis + '>⬇️ ' + (vi ? ("Tải gói " + langName + " (" + sizeLabel + ")") : ("Download " + langName + " (" + sizeLabel + ")")) + '</button>' +
              (canNative ? "" : '<div class="wt-pack-meta">' + (vi ? "Cần APK v2.3.15+ để tải gói." : "Requires APK v2.3.15+ to download.") + '</div>');
          }
        } else {
          sttActionsEl.innerHTML = "";
        }

        var dlBtn = sttActionsEl.querySelector(".wt-stt-dl-btn");
        if (dlBtn) {
          dlBtn.addEventListener("click", function () {
            if (!vapi || dlBtn.disabled) return;
            var pid = dlBtn.getAttribute("data-stt-pack") || "voice_stt_vi";
            var szLbl = dlBtn.getAttribute("data-stt-size") || "";
            var nm = dlBtn.getAttribute("data-stt-name") || pid;
            dlBtn.disabled = true;
            selectedSttPackId = pid;
            sttProgSlot.innerHTML =
              '<div class="wt-pack-prog-wrap"><div class="wt-pack-prog-bar" id="wt-pack-voice-prog-' + esc(pid) + '" style="width:1%;"></div></div>' +
              '<div class="wt-pack-meta" id="wt-pack-voice-prog-meta-' + esc(pid) + '">⏳ ' + esc(nm) + ' · ' + (vi ? ("Đang kết nối tải (" + szLbl + ")…") : ("Starting download (" + szLbl + ")…")) + '</div>';
            if (typeof vapi.cancelDownload === "function") {
              sttActionsEl.innerHTML = '<button type="button" class="wt-set-action secondary wt-stt-cancel-btn" data-stt-pack="' + esc(pid) + '">' + t.aiProCancel + '</button>';
              var cBtn = sttActionsEl.querySelector(".wt-stt-cancel-btn");
              if (cBtn) cBtn.addEventListener("click", function () { vapi.cancelDownload(pid).then(function () { load(); }).catch(function () {}); });
            }
            vapi.download(pid).then(function () { load(); }).catch(function (err) {
              if (metaEl) metaEl.textContent = "⚠️ " + String(err && err.message ? err.message : err);
              load();
            });
          });
        }
        var cancelBtn = sttActionsEl.querySelector(".wt-stt-cancel-btn");
        if (cancelBtn) {
          cancelBtn.addEventListener("click", function () {
            if (!vapi || typeof vapi.cancelDownload !== "function") return;
            var pid = cancelBtn.getAttribute("data-stt-pack") || "";
            vapi.cancelDownload(pid).then(function () { load(); }).catch(function () {});
          });
        }
        var delBtn = sttActionsEl.querySelector(".wt-stt-del-btn");
        if (delBtn) {
          delBtn.addEventListener("click", function () {
            if (!vapi || typeof vapi.deletePack !== "function") return;
            var pid = delBtn.getAttribute("data-stt-pack") || "voice_stt_vi";
            var szLbl = delBtn.getAttribute("data-stt-size") || "";
            var nm = delBtn.getAttribute("data-stt-name") || pid;
            if (!window.confirm(vi ? ("Xóa gói Voice STT " + nm + " (" + szLbl + ")?") : ("Delete Voice STT pack " + nm + " (" + szLbl + ")?"))) return;
            vapi.deletePack(pid).then(function () { load(); }).catch(function (err) {
              if (metaEl) metaEl.textContent = "⚠️ " + String(err && err.message ? err.message : err);
            });
          });
        }
      }

      if (sttSelect) {
        sttSelect.addEventListener("change", function () {
          selectedSttPackId = sttSelect.value;
          renderSelectedSttState();
        });
      }
      if (sttCard) {
        Array.prototype.forEach.call(sttCard.querySelectorAll(".wt-stt-chip"), function (chip) {
          chip.addEventListener("click", function () {
            var pid = chip.getAttribute("data-stt-pick");
            if (pid) {
              selectedSttPackId = pid;
              renderSelectedSttState();
            }
          });
        });
      }
      renderSelectedSttState();
    }
    var busy = false;
    function load() {
      if (busy || !sheet.isConnected) return;
      busy = true;
      metaEl.textContent = t.packsChecking;
      Promise.all([fetchOfflinePackCatalog(), getPackDeviceInfo()]).then(function (res) {
        render(res[0], res[1]);
      }).catch(function (err) {
        if (metaEl) metaEl.textContent = "⚠️ " + String(err && err.message ? err.message : err);
      }).finally(function () { busy = false; });
    }
    bindPacksPanel._reload = load;
    if (refreshBtn) refreshBtn.addEventListener("click", load);
    var vapiProg = (window.top && window.top.WaterTechOfflineVoice) || window.WaterTechOfflineVoice;
    if (vapiProg && typeof vapiProg.onProgress === "function" && !bindPacksPanel._progBound) {
      bindPacksPanel._progBound = true;
      vapiProg.onProgress(function (ev) {
        if (!ev) return;
        var liveSheet = document.getElementById("wt-settings-sheet");
        if (!liveSheet) return;
        var pid = ev.pack_id || "voice_stt_vi";
        var bar = liveSheet.querySelector("#wt-pack-voice-prog-" + pid) || liveSheet.querySelector(".wt-pack-prog-bar");
        var pm = liveSheet.querySelector("#wt-pack-voice-prog-meta-" + pid);
        var pct = Number(ev.pct || 0);
        if (bar) bar.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + "%";
        if (ev.phase === "done" || ev.phase === "error" || ev.phase === "cancelled") {
          if (typeof bindPacksPanel._reload === "function") bindPacksPanel._reload();
        } else if (pm) {
          pm.textContent = "⏳ " + pct.toFixed(1) + "% · " + (ev.message || "");
        }
      });
    }
    load();
  }

  /* ── 5-Tab Native Bottom Navigation Bar ── */
  function isChatOpen() {
    var dr = document.getElementById("wt-chat-drawer");
    return Boolean(dr && dr.classList.contains("open"));
  }

  function toggleChat(forceOpen) {
    if (window.WaterTechChat) {
      if (forceOpen === true && typeof window.WaterTechChat.open === "function") {
        window.WaterTechChat.open();
        return;
      }
      if (forceOpen === false && typeof window.WaterTechChat.close === "function") {
        window.WaterTechChat.close();
        return;
      }
    }
    var aiBtn = document.getElementById("topbar-ai-btn") || document.getElementById("wt-chat-fab");
    if (aiBtn) aiBtn.click();
  }

  function syncActiveTab(overrideId) {
    var bar = document.getElementById("wt-app-tabbar");
    if (!bar) return;
    var activeId = overrideId;
    if (!activeId) {
      var fieldOpen = Boolean(window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.isOpen === "function" && window.WaterTechFieldToolkit.isOpen());
      if (fieldOpen) {
        activeId = "field";
      } else if (isChatOpen()) {
        activeId = "ai";
      } else {
        var iframe = document.getElementById("lab-iframe");
        var overlay = document.getElementById("lab-stage-overlay");
        var src = (overlay && overlay.classList.contains("open") && iframe) ? (iframe.getAttribute("src") || "") : "";
        if (src.indexOf("study_pack.html") !== -1 || location.pathname.indexOf("study_pack.html") !== -1) {
          activeId = "study";
        } else if (src.indexOf("custom_process_builder.html") !== -1) {
          activeId = "builder";
        } else {
          activeId = "labs";
        }
      }
    }
    bar.querySelectorAll(".wt-tab-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === activeId);
    });
  }

  window.addEventListener("watertech:chatchange", function () {
    syncActiveTab();
  });

  function updateTabLabels() {
    var bar = document.getElementById("wt-app-tabbar");
    if (!bar) return;
    var t = uiText();
    var map = { labs: t.labs, study: t.study, builder: t.builder, field: t.field, ai: t.ai };
    bar.querySelectorAll(".wt-tab-btn").forEach(function (b) {
      var lbl = b.querySelector(".wt-tab-lbl");
      var key = b.getAttribute("data-tab");
      if (lbl && map[key]) lbl.textContent = map[key];
    });
    renderRoleWorkspace();
    applyRoleLabFilter();
  }

  function mountBottomTabBar() {
    if (isIframe || document.getElementById("wt-app-tabbar")) return;
    var t = uiText();
    var bar = document.createElement("nav");
    bar.id = "wt-app-tabbar";
    bar.setAttribute("aria-label", "Primary App Navigation");
    bar.innerHTML =
      '<button type="button" class="wt-tab-btn active" data-tab="labs"><span class="wt-tab-ico">🔬</span><span class="wt-tab-lbl">' + t.labs + '</span></button>' +
      '<button type="button" class="wt-tab-btn" data-tab="study"><span class="wt-tab-ico">📘</span><span class="wt-tab-lbl">' + t.study + '</span></button>' +
      '<button type="button" class="wt-tab-btn" data-tab="builder"><span class="wt-tab-ico">🏗️</span><span class="wt-tab-lbl">' + t.builder + '</span></button>' +
      '<button type="button" class="wt-tab-btn" data-tab="field"><span class="wt-tab-ico">🧰</span><span class="wt-tab-lbl">' + t.field + '</span></button>' +
      '<button type="button" class="wt-tab-btn" data-tab="ai"><span class="wt-tab-ico">🤖</span><span class="wt-tab-lbl">' + t.ai + '</span></button>';

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".wt-tab-btn");
      if (!btn) return;
      var tab = btn.getAttribute("data-tab");
      closeSettingsSheet();
      if (tab === "field") {
        if (isChatOpen()) toggleChat(false);
        if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.isOpen === "function") {
          if (window.WaterTechFieldToolkit.isOpen()) window.WaterTechFieldToolkit.close();
          else window.WaterTechFieldToolkit.open("camera");
        }
        setTimeout(syncActiveTab, 60);
        return;
      }
      if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.isOpen === "function" && window.WaterTechFieldToolkit.isOpen()) {
        window.WaterTechFieldToolkit.close();
      }
      if (tab === "ai") {
        toggleChat();
        setTimeout(syncActiveTab, 80);
        return;
      }
      if (isChatOpen()) toggleChat(false);
      if (tab === "labs") {
        closeAppStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (tab === "study") {
        var spLang = getLang();
        openInAppStage("study_pack.html?lang=" + encodeURIComponent(spLang));
      } else if (tab === "builder") {
        openInAppStage("simulations/custom_process_builder.html?view=3d");
      }
      setTimeout(syncActiveTab, 120);
    });

    document.body.appendChild(bar);
    syncActiveTab();

    // Smart Android Back handler: Field Toolkit -> Modals -> Settings Sheet -> AI Chat -> Lab Overlay -> Home (false)
    window.__wtHandleAndroidBack = function () {
      try {
        if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.isOpen === "function" && window.WaterTechFieldToolkit.isOpen()) {
          window.WaterTechFieldToolkit.close();
          return true;
        }
        var popIds = ["wt-dossier-vip-modal", "wt-dwg-picker-modal", "wt-est-picker-modal"];
        for (var i = 0; i < popIds.length; i++) {
          var pop = document.getElementById(popIds[i]);
          if (pop) { pop.remove(); return true; }
        }
        var vipBd = document.getElementById("wt-vip-backdrop");
        if (vipBd && vipBd.classList.contains("open")) {
          var vc = vipBd.querySelector(".wt-vm-close, #wt-vip-close");
          if (vc) vc.click(); else vipBd.classList.remove("open");
          return true;
        }
        var radioPanel = document.getElementById("wt-radio-panel");
        if (radioPanel && radioPanel.classList.contains("open")) {
          radioPanel.classList.remove("open");
          return true;
        }
        var setBd = document.getElementById("wt-settings-backdrop");
        if (setBd && setBd.classList.contains("open")) {
          closeSettingsSheet();
          return true;
        }
        if (isChatOpen()) {
          toggleChat(false);
          return true;
        }
        var overlay = document.getElementById("lab-stage-overlay");
        if (overlay && overlay.classList.contains("open")) {
          if (overlay.classList.contains("lab-fs")) {
            overlay.classList.remove("lab-fs");
            document.body.classList.remove("wt-ci-fs-active");
            return true;
          }
          closeAppStage();
          return true;
        }
      } catch (_) {}
      return false;
    };

    // Deep-link straight into Study Pack, Builder, AI Tutor, or Field Toolkit when user taps a notification or widget
    window.__wtOpenFromNotification = function (targetTab) {
      if (targetTab === "sv30" || targetTab === "field") {
        if (isChatOpen()) toggleChat(false);
        closeSettingsSheet();
        if (window.WaterTechFieldToolkit && typeof window.WaterTechFieldToolkit.open === "function") {
          window.WaterTechFieldToolkit.open(targetTab === "sv30" ? "logs" : "camera");
          return;
        }
        openSettingsSheet();
        return;
      }
      if (targetTab === "ai") {
        closeSettingsSheet();
        toggleChat(true);
        return;
      }
      var tab = targetTab === "builder" ? "builder" : "study";
      closeSettingsSheet();
      if (isChatOpen()) toggleChat(false);
      var btn = bar.querySelector('.wt-tab-btn[data-tab="' + tab + '"]');
      if (btn) btn.click();
    };
    window.addEventListener("watertech:sv30change", function () {
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });
    window.addEventListener("watertech:bgaudiostop", function () {
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });
    window.addEventListener("watertech:notifyperm", function (ev) {
      try {
        var ifr = document.getElementById("lab-iframe");
        if (ifr && ifr.contentWindow) {
          ifr.contentWindow.dispatchEvent(new CustomEvent("watertech:notifyperm", { detail: ev.detail || {} }));
        }
      } catch (_) {}
    });
    try {
      if (window.WaterTechNotify && typeof window.WaterTechNotify.getPendingTab === "function") {
        var pending = String(window.WaterTechNotify.getPendingTab() || "").trim();
        if (pending) {
          setTimeout(function () { window.__wtOpenFromNotification(pending); }, 260);
        }
      }
    } catch (_) {}
  }

  function mountSearchAndHomePolish() {
    var searchInput = document.getElementById("lab-search");
    var resultMeta = document.getElementById("result-meta");

    // Wrap #result-meta with a 1-tap Clear Filter pill
    var clearBtn = document.getElementById("wt-quick-clear-filter");
    if (resultMeta && !clearBtn) {
      var row = document.createElement("div");
      row.className = "wt-meta-row";
      resultMeta.parentNode.insertBefore(row, resultMeta);
      row.appendChild(resultMeta);

      clearBtn = document.createElement("button");
      clearBtn.id = "wt-quick-clear-filter";
      clearBtn.type = "button";
      clearBtn.textContent = uiText().clearFilter;
      clearBtn.addEventListener("click", function () {
        var resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.click();
        } else if (searchInput) {
          searchInput.value = "";
          searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        }
        document.body.classList.remove("wt-searching", "wt-search-open");
        syncSearchAndFilterState();
      });
      row.appendChild(clearBtn);
    }

    function syncSearchAndFilterState() {
      var q = searchInput ? (searchInput.value || "").trim() : "";
      document.body.classList.toggle("wt-searching", q.length > 0);
      if (clearBtn) {
        clearBtn.textContent = uiText().clearFilter;
        var activeTab = document.querySelector(".tab-btn.active");
        var nonAllCat = Boolean(activeTab && activeTab.getAttribute("data-cat") && activeTab.getAttribute("data-cat") !== "all");
        var activePath = Boolean(document.querySelector(".path-card.active"));
        clearBtn.classList.toggle("show", q.length > 0 || nonAllCat || activePath);
      }
      applyRoleLabFilter();
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        syncSearchAndFilterState();
        if (searchInput.value.trim().length > 0) {
          closeSettingsSheet();
          if (isChatOpen()) toggleChat(false);
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
      searchInput.addEventListener("search", syncSearchAndFilterState);
    }

    document.querySelectorAll(".tab-btn, .path-card").forEach(function (el) {
      el.addEventListener("click", function () {
        setTimeout(syncSearchAndFilterState, 20);
      });
    });

    window.addEventListener("watertech:langchange", syncSearchAndFilterState);
    syncSearchAndFilterState();
  }

  function wireInteractions() {
    // Track clicked lab cards for Recently Opened strip & keep study_pack inside unified app overlay
    document.addEventListener("click", function (e) {
      var link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (link) {
        var href = link.getAttribute("href") || "";
        if (href.indexOf("simulations/") === 0 && href.indexOf(".html") !== -1) {
          var card = link.closest(".card");
          var h2 = card && card.querySelector("h2");
          recordRecentLab(href, (h2 && h2.textContent) || link.textContent);
          setTimeout(syncActiveTab, 160);
        } else if (!isIframe && href.indexOf("study_pack.html") !== -1) {
          e.preventDefault();
          openInAppStage(href);
        } else if (!isIframe && (href.indexOf("research.html") !== -1 || href.indexOf("assets/research/index.html") !== -1)) {
          e.preventDefault();
          openInAppStage("assets/research/index.html");
        }
        return;
      }

      // Full-card tap target on mobile/tablet (except Ask AI button)
      if (!isIframe && e.target && e.target.closest) {
        if (e.target.closest("button, input, select, textarea")) return;
        var tappedCard = e.target.closest("#lab-grid .card");
        if (tappedCard) {
          var primaryLink = tappedCard.querySelector('a[href^="simulations/"]');
          if (primaryLink) primaryLink.click();
        }
      }
    }, true);

    window.addEventListener("watertech:fieldtoolkit", function () {
      syncActiveTab();
    });

    window.addEventListener("watertech:langchange", function () {
      updateTabLabels();
      renderRecentStrip();
      polishChatStrings();
      var sBtn = document.getElementById("wt-app-settings-btn");
      if (sBtn) {
        sBtn.setAttribute("aria-label", uiText().settings);
        sBtn.setAttribute("title", uiText().settings);
      }
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });

    window.addEventListener("watertech:unitchange", function () {
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });

    window.addEventListener("watertech:vipchange", function () {
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });

    window.addEventListener("watertech:themechange", function () {
      var bd = document.getElementById("wt-settings-backdrop");
      if (bd && bd.classList.contains("open")) renderSettingsSheetContent();
    });

    window.addEventListener("message", function (ev) {
      if (ev && ev.data && ev.data.type === "wt:canvas-fs") {
        document.body.classList.toggle("wt-ci-fs-active", Boolean(ev.data.active));
      } else if (ev && ev.data && ev.data.type === "wt:open-stage" && ev.data.href) {
        openInAppStage(String(ev.data.href));
      }
    });

    // Observe chat drawer & lab overlay state changes for instant active-tab highlight & full-width recovery
    var wasChatOpen = isChatOpen();
    var obs = new MutationObserver(function () {
      var nowChatOpen = isChatOpen();
      if (wasChatOpen && !nowChatOpen) {
        try {
          if (document.activeElement && typeof document.activeElement.blur === "function") {
            document.activeElement.blur();
          }
          document.body.style.paddingRight = "0px";
          window.scrollTo(0, window.scrollY);
          requestAnimationFrame(function () {
            window.scrollTo(0, window.scrollY);
            window.dispatchEvent(new Event("resize"));
          });
        } catch (_) {}
      }
      wasChatOpen = nowChatOpen;
      syncActiveTab();
      polishChatStrings();
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ["class"], subtree: false });

    // Light periodic check for OTA green dot badge on Settings tab
    setTimeout(function () {
      if (window.WaterTechOTA && typeof window.WaterTechOTA.status === "function") {
        window.WaterTechOTA.status().then(function (st) {
          var dot = document.getElementById("wt-ota-dot");
          if (dot && st && st.has_pending_reload) dot.classList.add("show");
        }).catch(function () {});
      }
    }, 5500);
  }

  function lockHubViewport() {
    if (isIframe) return;
    try {
      var meta = document.querySelector('meta[name="viewport"]');
      if (meta) {
        meta.setAttribute("content", "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover");
      }
    } catch (_) {}
  }

  function initBuilderMobileLayout() {
    if (!document.body || !document.body.classList.contains("wt-page-builder")) return;
    if (window.innerWidth > 920) return;

    function expandControlsCleanly() {
      var ctrl = document.getElementById("controls");
      var deck = document.getElementById("wbDeck");
      var hud = document.getElementById("stageHud");
      var ctrlBtn = document.getElementById("mobTogCtrl");
      var allHidden = Boolean(
        ctrl && ctrl.classList.contains("mob-hidden") &&
        (!deck || deck.classList.contains("mob-hidden")) &&
        (!hud || hud.classList.contains("mob-hidden"))
      );
      if (allHidden) {
        // Toggle classes directly (avoiding mobTogCtrl.click()'s smooth scrollIntoView which scrolls past the top diagram)
        ctrl.classList.remove("mob-hidden");
        if (ctrlBtn) ctrlBtn.classList.add("active");
        window.scrollTo(0, 0);
      }
      window.dispatchEvent(new Event("resize"));
    }

    setTimeout(expandControlsCleanly, 140);
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 420);
  }

  function initTactileLabHaptics() {
    var lastTickMs = 0;
    var lastWarnMs = 0;
    function fireHaptic(kind) {
      try {
        var nat = (window.top && window.top.WaterTechNative) || window.WaterTechNative;
        if (!nat || !nat.isAvailable()) return;
        if (typeof nat.vibratePattern === "function") nat.vibratePattern(kind);
        else if (typeof nat.vibrate === "function") nat.vibrate(kind === "warn" ? 40 : 12);
      } catch (_) {}
    }
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (!el || el.tagName !== "INPUT" || el.type !== "range") return;
      var now = Date.now();
      if (now - lastTickMs > 180) {
        lastTickMs = now;
        fireHaptic("tick");
      }
      if (now - lastWarnMs > 2600) {
        setTimeout(function () {
          var danger = document.querySelector(".alert-danger, .status-danger, .badge-danger, .alarm-active, [data-alarm='1']");
          if (danger && danger.offsetParent !== null) {
            lastWarnMs = Date.now();
            fireHaptic("warn");
          }
        }, 60);
      }
    }, true);
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest(".quiz-opt, .sc-flip-btn, .sc-rate-btn, .btn-primary") : null;
      if (t) fireHaptic("tick");
    }, true);
  }

  function initOfflineAiProChatHook() {
    // Offline Qwen3-1.7B Pro execution is now handled inside watertech_chat.js (tryOfflineProLlm)
    // so instant <1ms verified KB cards, numericFaithGate, small-talk voice guards, Offline Calculator,
    // and Offline TTS are NEVER bypassed. Keep only the lightweight cached install flag here.
    if (window.__WT_AIPRO_CHAT_HOOK__) return;
    window.__WT_AIPRO_CHAT_HOOK__ = true;
    var api = (window.top && window.top.WaterTechOfflinePro) || window.WaterTechOfflinePro;
    if (!api || typeof api.status !== "function") return;
    function syncFlag() {
      api.status().then(function (st) {
        window.__WT_AIPRO_INSTALLED__ = Boolean(st && st.installed);
      }).catch(function () {});
    }
    syncFlag();
    setInterval(syncFlag, 15000);
  }

  function boot() {
    applyBodyClasses();
    lockHubViewport();
    patchPlaySafeVipModal();
    polishChatStrings();
    initTactileLabHaptics();
    if (!isIframe) {
      document.body.classList.add("show-all-labs");
      mountTopbarHelpers();
      mountSearchAndHomePolish();
      mountBottomTabBar();
      renderRoleWorkspace();
      applyRoleLabFilter();
      renderRecentStrip();
      wireInteractions();
      initOfflineAiProChatHook();
      var labFrame = document.getElementById("lab-iframe");
      if (labFrame) {
        labFrame.addEventListener("load", function () { broadcastFieldMode(isFieldMode()); });
      }
      setTimeout(polishChatStrings, 1200);
    } else {
      window.addEventListener("storage", function (ev) {
        if (ev && ev.key === FIELD_MODE_KEY) applyFieldModeClass(ev.newValue === "1");
      });
      window.addEventListener("message", function (ev) {
        var d = ev && ev.data;
        if (d && d.type === "wt:field-mode") applyFieldModeClass(Boolean(d.enabled));
      });
      initBuilderMobileLayout();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
