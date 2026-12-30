/**
 * WaterTech Explained — Central Hub Conversion, VIP Membership & Attribution Layer
 * - Auto-disabled during headless video capture (?capture=1) and file:// renders.
 * - Captures ?ref= / ?utm_source= attribution across platforms & tracks GoatCounter events.
 * - Renders:
 *   1. Topbar VIP button (#topbar-vip-btn)
 *   2. Compact Lead Magnet + VIP Member strip inside .hero (#wt-vip-strip)
 *   3. 3-tab Modal (Free 1-Page Formula Map + VIP Waitlist | VIP Benefits | Activate VIP Key)
 */
(function () {
  if (location.search.includes("capture=1") || location.protocol === "file:") {
    return;
  }

  const ENDPOINT =
    window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
  const GUMROAD_URL = "https://wonderfulsoul.gumroad.com/l/watertech-vip";

  const KEY_STORAGE = "wt_pro_key";
  const PLAN_STORAGE = "wt_pro_plan";
  const PRO_GRACE_STORAGE = "wt_pro_offline_grace_v1";
  const PRO_PACK_CACHE_STORAGE = "wt_study_pack_pro_cache_v1";
  const DEVICE_STORAGE = "wt_device_id";
  const REF_STORAGE = "wt_ref";
  const LEAD_EMAIL_STORAGE = "wt_waitlist_email";
  const LEAD_INTEREST_STORAGE = "wt_waitlist_interest";
  const VN_ORDER_STORAGE = "wt_vn_pending_order";
  const VN_PRICE_VND = 249000;

  function getDeviceId() {
    let id = (localStorage.getItem(DEVICE_STORAGE) || "").trim();
    if (!id || id.length < 8) {
      id =
        (typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36));
      localStorage.setItem(DEVICE_STORAGE, id);
    }
    return id;
  }

  function getDeviceLabel() {
    const ua = navigator.userAgent || "";
    const isMobileApp = Boolean(window.__TAURI__ || window.__TAURI_INTERNALS__ || document.body?.classList?.contains("wt-native-app"));
    let os = "Desktop";
    if (/Android/i.test(ua)) os = /Mobile/i.test(ua) ? "Android Phone" : "Android Tablet";
    else if (/iPad/i.test(ua)) os = "iPad";
    else if (/iPhone/i.test(ua)) os = "iPhone";
    else if (/Windows/i.test(ua)) os = "Windows PC";
    else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
    else if (/Linux/i.test(ua)) os = "Linux PC";
    let app = isMobileApp ? "WaterTech App" : (/Edg\//i.test(ua) ? "Edge" : (/Chrome\//i.test(ua) ? "Chrome" : (/Safari\//i.test(ua) ? "Safari" : (/Firefox\//i.test(ua) ? "Firefox" : "Web"))));
    return `${os} · ${app}`;
  }

  // Persist inbound platform attribution (?ref=yt|fb|tt|li|rd or ?utm_source=...)
  (function captureAttribution() {
    const params = new URLSearchParams(location.search);
    const raw = (params.get("ref") || params.get("utm_source") || "").trim().toLowerCase();
    if (raw && /^[a-z0-9_-]{1,32}$/.test(raw)) {
      sessionStorage.setItem(REF_STORAGE, raw);
      if (!localStorage.getItem("wt_first_ref")) {
        localStorage.setItem("wt_first_ref", raw);
      }
    }
  })();

  function getRef() {
    return sessionStorage.getItem(REF_STORAGE) || localStorage.getItem("wt_first_ref") || "direct";
  }

  let verifiedKey = "";
  let verifyInFlight = null;
  let activeDevices = [];
  let maxVipDevices = 3;
  let pendingLimitKey = "";

  function getProKey() {
    return (localStorage.getItem(KEY_STORAGE) || "").trim();
  }

  function hashKeyDevice(key, devId) {
    let h = 2166136261;
    const s = `${String(key || "")}|${String(devId || "")}|wt-grace-v1`;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function saveOfflineVipGrace(key) {
    try {
      if (!key) return;
      localStorage.setItem(
        PRO_GRACE_STORAGE,
        JSON.stringify({ kh: hashKeyDevice(key, getDeviceId()), exp: Date.now() + 14 * 86400000 })
      );
    } catch (_) {}
  }

  function hasValidOfflineVipGrace(key) {
    try {
      if (!key) return false;
      const raw = localStorage.getItem(PRO_GRACE_STORAGE);
      if (!raw) return false;
      const rec = JSON.parse(raw);
      return Boolean(rec && rec.kh === hashKeyDevice(key, getDeviceId()) && Number(rec.exp) > Date.now());
    } catch (_) {
      return false;
    }
  }

  function clearOfflineVipCaches() {
    try {
      localStorage.removeItem(PRO_GRACE_STORAGE);
      localStorage.removeItem(PRO_PACK_CACHE_STORAGE);
    } catch (_) {}
  }

  function isVerifiedPro() {
    const k = getProKey();
    return Boolean(k && verifiedKey === k);
  }

  function isProActive() {
    return isVerifiedPro();
  }

  function getLang() {
    if (window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
      return window.WaterTechI18n.getLang();
    }
    const u = new URLSearchParams(location.search).get("lang");
    if (u && ["en", "vi", "es", "ja", "zh", "ar"].includes(u)) return u;
    return localStorage.getItem("wt_lang") || "en";
  }

  function trackEvent(name) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        const ref = getRef();
        window.goatcounter.count({
          path: `event/${name}` + (ref && ref !== "direct" ? `?ref=${ref}` : ""),
          title: `Event: ${name}`,
          event: true,
        });
      }
    } catch (_) {}
  }

  const STRINGS = {
    en: {
      topBtn: "⚡ VIP / Pro",
      topBtnActive: "⚡ VIP Active",
      stripLeadBadge: "100% FREE · STUDENTS",
      stripLeadTitle: "Visual Study Pack & 1-Page Formula Map (PDF)",
      stripLeadDesc: "10 chapters, 50 worked problems + infinite offline number drills, 200Q 4-tier exam bank, 60 offline SRS cards, 6 calculators & A4 PDF — free forever.",
      stripStudyBtn: "📘 Study Pack & Exam →",
      stripLeadBtn: "📄 Formula Map PDF →",
      stripVipBadge: "WATERTECH VIP · LIFETIME",
      stripVipTitle: "Deep RAG + Offline Field AI + 2D/3D CAD Studio & BOQ",
      stripVipDesc: "200 AI Q/day (438+ EPA/WEF/ISO cards), Offline AI Pro (1.7B Mobile / 4B / 8B Desktop), 12-Sheet Excel Suite & Field Handbook, Multi-Objective A/B/C Optimizer, 8-Sheet CAD PDF, .DXF & BOQ (3 devices).",
      stripVipBtn: "Explore VIP →",
      stripVipBtnActive: "Manage VIP Key ✓",
      stripBuilderBtn: "⚡ Process Builder →",
      modalTitle: "WaterTech VIP Member Hub",
      modalSub: "Central engineering workbench for students, operators & design engineers",
      tabLead: "🎁 Free Formula Map",
      tabVip: "⚡ VIP Benefits",
      tabKey: "🔑 VIP Key",
      leadIntro:
        "Get instant access to the printable **1-Page Wastewater Formula & Design Map** and vote for which feature or study guide you want us to prioritize next:",
      emailLabel: "Your Email (for updates & early release notes)",
      emailPlaceholder: "engineer@company.com",
      interestLabel: "Which tool or roadmap feature interests you most?",
      interests: [
        ["study_pack", "Grade 1–4 / FE Visual Study Pack (10 Chapters + 50 Worked + 200Q 4-Tier Exam + 60 SRS · Live)"],
        ["custom_builder", "Consultant 2D/3D Builder + A/B/C Optimizer + Custom Branding + 8-Sheet CAD PDF + .DXF + BOQ · Live"],
        ["deep_rag", "Deep RAG AI Tutor (200 Q/day + 438+ EPA / WEF / ISO Cards · Live)"],
        ["design_toolkit", "Ultra Offline AI Pro (4B) & Site Survey GPS Sludge Audit Log (Coming Next)"],
      ],
      langPrefLabel: "Preferred Edition",
      leadSubmit: "Unlock Free Formula Map & Join Waitlist →",
      leadSending: "Saving...",
      leadSuccess: "Unlocked! Open your printable 1-Page Formula Map below (Ctrl+P → Save as PDF):",
      openMapEn: "📄 Open Formula Map (Imperial + Metric)",
      openMapVi: "🇻🇳 Open Vietnamese Map",
      openHandbookPdf: "📘 Free 11-Page Field Handbook Sample (PDF)",
      openDesktopAi: "💻 Offline AI 8B Desktop Kit (Ollama) →",
      invalidEmail: "Please enter a valid email address.",
      vipHeadline: "One Lifetime Pass — Study, Pass Exams & Design Plants Faster.",
      vipFreeCol: "Free Tier (Forever Free)",
      vipProCol: "VIP / Pro ($12 Early Lifetime)",
      vipRows: [
        ["30 Interactive 60fps Labs", "All 30 Labs (6 languages)", "All 30 Labs + Early EP #27+ Labs"],
        ["AI Tutor & Voice", "8 full-power Q/day (438+ RAG) · Unlimited AI Voice (6 Studio/day + Standard, ♀/♂) & Hands-Free", "200 Q/day (25×) · Deep RAG (438+) · 100 Expressive Studio Voice/day (+ Unlimited Standard, ♀/♂) & 15 cloud threads"],
        ["Study Pack & SRS Cards", "100% FREE: 10 chapters, 50 worked problems + infinite offline drills, 200Q exam bank, 60 SRS cards, 6 calculators & A4 PDF", "Priority AI study roadmap generation & 3-device VIP cloud sync"],
        ["2D/3D Plant Builder", "2 AI builds/day · 2 saved · 3D + 5 layers · T01 PDF preview", "50 AI builds/day · Unlimited saves · Multi-Objective A/B/C Optimizer + Consultant Firm Branding Header + 8-Sheet CAD PDF + 7-Layer .DXF + 5-Sheet Excel BOQ"],
        ["Upcoming Pro Tools", "Core labs only", "100% included FREE forever (zero extra fees)"],
      ],
      vipRoadmapTitle: "🚀 Coming Soon — Included FREE for Early Lifetime VIP",
      vipRoadmapItems: [
        "📊 12-Sheet Formula-Live WWTP Excel Design Suite & Full 37-Page Field Handbook PDF (Pro Bonus)",
        "💻 Offline AI 8B Desktop Kit (Ollama / llama.cpp, 6 Languages) & Site Survey GPS Audit Log",
      ],
      vipRoadmapNote: "🔥 Lock in the $12 Early Lifetime Pass today — automatically unlocks every new Pro release at $0 extra cost.",
      vipJoinBtn: "Grab Free 1-Page Formula Map →",
      vipBuyBtn: "Unlock WaterTech VIP ($12 Early Lifetime) →",
      playBuyBtn: "🛒 Unlock WaterTech VIP via Google Play",
      playRestoreBtn: "🔄 Restore Google Play Purchase",
      playLoading: "Connecting to Google Play...",
      playVerifying: "Verifying Google Play receipt...",
      playSuccess: "🎉 Google Play VIP activated! Your cross-device VIP Key is saved below (works on up to 3 devices incl. Web):",
      playRestoredNone: "No active Google Play VIP purchase found on this Google account.",
      playCancelled: "Google Play checkout was cancelled.",
      playPending: "Payment is pending in Google Play — tap Restore once confirmed.",
      playNote: "Processed securely by Google Play Billing. Includes instant cross-device VIP Key (up to 3 devices).",
      vipHaveKeyBtn: "Already have a VIP Key?",
      keyLabel: "Enter your WaterTech VIP / Gumroad License Key",
      keyPlaceholder: "e.g. WTV1-XXXX-XXXX",
      keyHint: "Stored securely on this device. 1 VIP Key covers 3 devices (e.g., 1 Laptop + 1 Tablet + 1 Phone). Deactivating automatically frees your slot.",
      keyActivate: "Activate VIP Key",
      keyRemove: "Logout & Free Slot",
      keyVerifying: "Verifying key...",
      keySuccess: "VIP Key activated! Deep RAG (200 Q/day), Offline AI Pro, 8-Sheet CAD PDF, AutoCAD .DXF & Master BOQ are unlocked.",
      keyEmpty: "Please paste a valid VIP Key first.",
      keyRemoved: "Logged out and released this device slot.",
      devTitle: "Active Devices",
      devThis: "This device",
      devRemove: "Remove",
      devLimitWarn: "This VIP Key has reached its 3-device limit (Laptop + Tablet + Phone). Remove an old device below or logout on an old device to free 1 slot:",
      devSlotTip: "Tip: Clicking Logout automatically frees 1 of your 3 device slots for another device.",
    },
    vi: {
      topBtn: "⚡ Thành viên VIP",
      topBtnActive: "⚡ VIP đang bật",
      stripLeadBadge: "MIỄN PHÍ 100% · SINH VIÊN",
      stripLeadTitle: "Study Pack Ôn thi & Bản đồ công thức PDF",
      stripLeadDesc: "Trọn bộ 10 chương trực quan, 50 bài toán mẫu (đổi số tự giải offline), 200 câu thi 4 cấp độ, 60 thẻ SRS, 6 máy tính & in PDF A4 — miễn phí mãi mãi.",
      stripStudyBtn: "📘 Study Pack & Thi thử →",
      stripLeadBtn: "📄 Nhận bản đồ PDF →",
      stripVipBadge: "THÀNH VIÊN VIP · TRỌN ĐỜI",
      stripVipTitle: "Deep RAG + AI Pro Offline + 3D Studio 5 Layer & Dự toán BOQ",
      stripVipDesc: "200 câu AI/ngày (438+ thẻ QCVN/EPA), AI Pro Offline (1.7B / 4B / 8B Máy tính), Bộ Excel 12-Sheet QCVN 2025 & Sổ tay 38 trang, Tối ưu A/B/C, Khung tên Tư vấn, 8 bản vẽ PDF TCVN, AutoCAD .DXF & BOQ (3 thiết bị).",
      stripVipBtn: "Xem quyền lợi VIP →",
      stripVipBtnActive: "Quản lý mã VIP ✓",
      stripBuilderBtn: "⚡ Bộ dựng sơ đồ →",
      modalTitle: "Cổng thành viên VIP · WaterTech",
      modalSub: "Tập trung toàn bộ mô phỏng, trợ lý AI tra cứu công thức/quy chuẩn và công cụ thiết kế tại một nơi",
      tabLead: "🎁 Nhận PDF miễn phí",
      tabVip: "⚡ Quyền lợi VIP",
      tabKey: "🔑 Nhập mã VIP",
      leadIntro:
        "Mở ngay **Bản đồ công thức và bẫy thiết kế 1 trang** (tiếng Việt + tiếng Anh) và chọn tính năng bạn muốn WaterTech ưu tiên phát triển:",
      emailLabel: "Email nhận tài liệu và thông báo cập nhật",
      emailPlaceholder: "ky.su@example.com",
      interestLabel: "Tính năng nào bạn quan tâm nhất?",
      interests: [
        ["study_pack", "Bộ Study Pack 10 Chương (50 Bài Mẫu đổi số tự giải + 200 Câu 4 Cấp + 60 SRS · Đã mở)"],
        ["custom_builder", "3D Studio 5 Layer + Tối ưu A/B/C + Khung tên Tư vấn + 8 bản vẽ PDF + .DXF 7 layer + BOQ · Đã mở"],
        ["deep_rag", "Trợ lý AI chuyên sâu (200 câu/ngày + 438+ thẻ QCVN/EPA · Đã mở)"],
        ["vn_toolkit", "AI Pro Offline 4B thế hệ mới & Nhật ký khảo sát hiện trường GPS (Sắp ra mắt)"],
      ],
      langPrefLabel: "Ngôn ngữ ưu tiên",
      leadSubmit: "Mở bản đồ PDF & đăng ký nhận tin →",
      leadSending: "Đang lưu...",
      leadSuccess: "Đã mở khóa! Mở bản đồ bên dưới rồi bấm Ctrl+P để lưu thành file PDF 1 trang:",
      openMapVi: "🇻🇳 Mở bản tiếng Việt (TCVN/QCVN)",
      openMapEn: "🇺🇸 Mở bản tiếng Anh (Imperial + Metric)",
      openHandbookPdf: "📘 Tải Sổ Tay XLNT Rút Gọn 11 Trang (PDF · QCVN 2025)",
      openDesktopAi: "💻 Bộ Cài AI 8B Offline Máy Tính (Ollama) →",
      invalidEmail: "Vui lòng nhập địa chỉ email hợp lệ.",
      vipHeadline: "Mua 1 lần — Mở trọn bộ học tập, ôn thi, 3D Studio & xuất bản vẽ/dự toán BOQ.",
      vipFreeCol: "Bản miễn phí (dùng vĩnh viễn)",
      vipProCol: "Thành viên VIP / Pro (249k / $12 trọn đời)",
      vipRows: [
        ["30 mô phỏng 60fps", "Đầy đủ 30 bài (6 ngôn ngữ)", "Toàn bộ + truy cập sớm các bài mới (EP #27+)"],
        ["Trợ lý AI & Voice", "8 câu full sức mạnh/ngày (438+ thẻ) · Giọng AI không giới hạn (6 lượt Studio + Tiêu chuẩn, Nam/Nữ) & Rảnh tay", "200 câu/ngày (gấp 25×) · Deep RAG (438+ thẻ QCVN/EPA) · 100 lượt giọng Studio/ngày (+ Tiêu chuẩn không giới hạn, Nam/Nữ) & 15 phiên"],
        ["Study Pack & Card SRS", "MIỄN PHÍ 100%: 10 chương trực quan, 50 bài mẫu đổi số tự giải offline, 200 câu thi 4 cấp, 60 thẻ SRS, 6 máy tính & PDF A4", "Ưu tiên tạo lộ trình AI chuyên sâu & đồng bộ đám mây VIP 3 thiết bị"],
        ["3D Studio & Bản vẽ", "3D 5 Layer (Khử mùi/Clorin) · lưu 2 dự án · thử Tờ 01 PDF", "50 AI/ngày · Lưu không giới hạn · Tối ưu đa mục tiêu A/B/C + Khung tên/Logo công ty tư vấn + Lô 8 bản vẽ PDF TCVN + AutoCAD .DXF 7 layer + Excel 5 Sheet BOQ (TT 12/2021)"],
        ["Công cụ mới tương lai", "Các bài mô phỏng cơ bản", "Tặng miễn phí trọn đời mọi tính năng VIP mới (không thu thêm phí!)"],
      ],
      vipRoadmapTitle: "🚀 Sắp ra mắt — Tặng MIỄN PHÍ cho VIP mua sớm",
      vipRoadmapItems: [
        "📊 Bộ Excel 12-Sheet Công Thức Sống Chuẩn QCVN 14/40:2025 & Sổ Tay Vận Hành 38 Trang PDF (Tặng kèm VIP)",
        "💻 Bộ Cài AI Kỹ Thuật 8B Offline Cho Máy Tính (Ollama / llama.cpp) & Nhật Ký Khảo Sát GPS",
      ],
      vipRoadmapNote: "🔥 Khóa ngay ưu đãi 249.000đ Trọn đời hôm nay — khi ra mắt thêm các công cụ thiết kế mới, tài khoản VIP được tự động mở khóa miễn phí 100%.",
      vipJoinBtn: "Nhận bản đồ công thức miễn phí →",
      vipBuyVnBtn: "🇻🇳 Mua qua VietQR (249.000đ · Kích hoạt tự động) →",
      vipBuyBtn: "🌍 Hoặc thanh toán thẻ Visa / PayPal ($12 · Gumroad) →",
      playBuyBtn: "🛒 Mở khóa WaterTech VIP qua Google Play",
      playRestoreBtn: "🔄 Khôi phục giao dịch Google Play",
      playLoading: "Đang kết nối Google Play...",
      playVerifying: "Đang xác thực hóa đơn Google Play...",
      playSuccess: "🎉 Đã kích hoạt VIP qua Google Play! Mã VIP Key đa thiết bị của bạn (dùng thêm trên Web/PC, tối đa 3 thiết bị):",
      playRestoredNone: "Không tìm thấy giao dịch WaterTech VIP nào trên tài khoản Google này.",
      playCancelled: "Bạn đã hủy phiên thanh toán Google Play.",
      playPending: "Giao dịch đang chờ Google Play xác nhận — bấm Khôi phục ngay sau khi hoàn tất.",
      playNote: "Thanh toán an toàn qua Google Play Billing. Tự động cấp kèm VIP Key dùng trên tối đa 3 thiết bị (cả Web/PC).",
      vipHaveKeyBtn: "Đã có mã VIP?",
      keyLabel: "Nhập mã WaterTech VIP / License Key của bạn",
      keyPlaceholder: "Ví dụ: WTV1-XXXX-XXXX",
      keyHint: "1 mã VIP dùng tối đa 3 thiết bị (vd: 1 Laptop + 1 Tablet + 1 Điện thoại). Đăng xuất (Hủy kích hoạt) sẽ tự động giải phóng slot cho máy khác.",
      keyActivate: "Kích hoạt mã VIP",
      keyRemove: "Đăng xuất & nhả slot",
      keyVerifying: "Đang kiểm tra mã...",
      keySuccess: "Đã kích hoạt mã VIP! Deep RAG (200 câu/ngày), AI Pro Offline, Lô 8 bản vẽ PDF, AutoCAD .DXF & Dự toán BOQ đã mở khóa trọn bộ.",
      keyEmpty: "Vui lòng nhập mã VIP trước.",
      keyRemoved: "Đã đăng xuất và giải phóng slot thiết bị này.",
      devTitle: "Thiết bị đang sử dụng",
      devThis: "Máy này",
      devRemove: "Xóa thiết bị",
      devLimitWarn: "Mã VIP này đã dùng đủ 3/3 thiết bị (1 Laptop + 1 Tablet + 1 Điện thoại). Hãy xóa bớt 1 thiết bị cũ bên dưới hoặc đăng xuất trên máy cũ để nhả slot:",
      devSlotTip: "Mẹo: Khi đổi máy hoặc bán máy cũ, bấm 'Đăng xuất & nhả slot' để tự động trả lại 1 trong 3 thiết bị.",
    },
    es: {
      topBtn: "⚡ VIP / Pro",
      topBtnActive: "⚡ VIP activo",
      stripLeadBadge: "100% GRATIS · ESTUDIANTES",
      stripLeadTitle: "Study Pack Visual y Mapa de Fórmulas (PDF)",
      stripLeadDesc: "10 capítulos, 50 problemas con variantes offline infinitas, banco de 200 preguntas (4 niveles), 60 tarjetas SRS, 6 calculadoras y PDF A4 — gratis.",
      stripStudyBtn: "📘 Study Pack y Examen →",
      stripLeadBtn: "📄 Mapa PDF gratis →",
      stripVipBadge: "MEMBRESÍA VIP · VITALICIA",
      stripVipTitle: "Deep RAG + IA Offline + Estudio 3D 5 Capas y Presupuesto",
      stripVipDesc: "200 consultas IA/día (438+ fichas), IA Pro Offline (1.7B / 4B / 8B Escritorio), Suite Excel 12 Hojas y Manual PDF, Optimizador A/B/C, 8 planos PDF, AutoCAD .DXF y BOQ (3 dispositivos).",
      stripVipBtn: "Ver beneficios VIP →",
      stripVipBtnActive: "Gestionar clave VIP ✓",
      stripBuilderBtn: "⚡ Constructor PFD →",
      modalTitle: "Centro de miembros VIP · WaterTech",
      modalSub: "Un solo espacio para simulaciones, Tutor IA y herramientas de diseño",
      tabLead: "🎁 Mapa PDF gratis",
      tabVip: "⚡ Beneficios VIP",
      tabKey: "🔑 Clave VIP",
      leadIntro: "Desbloquea el **mapa de fórmulas en 1 página** y vota por la herramienta que prefieres:",
      emailLabel: "Tu correo electrónico",
      emailPlaceholder: "ingeniero@empresa.com",
      interestLabel: "¿Qué herramienta o lanzamiento te interesa más?",
      interests: [
        ["study_pack", "Study Pack Visual (10 capítulos PDF + 50 problemas + banco 200P 4 niveles + 60 SRS · Activo)"],
        ["custom_builder", "Estudio 3D + Optimizador A/B/C + Membrete Consultora + 8 planos PDF + .DXF + BOQ · Activo"],
        ["deep_rag", "Tutor IA profundo (200 consultas/día + 438+ fichas · Activo)"],
        ["design_toolkit", "IA Pro Offline 4B y bitácora de campo GPS / Auditoría energética (Próximamente)"],
      ],
      langPrefLabel: "Idioma preferido",
      leadSubmit: "Desbloquear mapa gratis y unirse a VIP →",
      leadSending: "Guardando...",
      leadSuccess: "¡Desbloqueado! Abre el mapa e imprime o guarda como PDF (Ctrl+P):",
      openMapEn: "🇺🇸 Abrir mapa en inglés",
      openMapVi: "🇻🇳 Abrir mapa en vietnamita",
      openHandbookPdf: "📘 Muestra Manual de Campo 11 Págs. (PDF Gratis)",
      openDesktopAi: "💻 Kit IA 8B Offline para Escritorio (Ollama) →",
      invalidEmail: "Introduce un correo válido.",
      vipHeadline: "Un solo pase vitalicio para estudiar, aprobar exámenes y diseñar plantas.",
      vipFreeCol: "Gratis (para siempre)",
      vipProCol: "Miembro VIP / Pro ($12 pago único)",
      vipRows: [
        ["30 simulaciones 60fps", "Acceso completo (6 idiomas)", "Todo + acceso anticipado EP #27+"],
        ["Tutor IA y Voz", "8 consultas completas/día (438+ RAG) · Voz IA ilimitada (6 Estudio/día + Estándar, ♀/♂) y Manos libres", "200 consultas/día (25×) · Deep RAG (438+) · 100 Voz Estudio/día (+ Estándar ilimitada, ♀/♂) y 15 hilos"],
        ["Study Pack y Tarjetas SRS", "100% GRATIS: 10 capítulos, 50 problemas con variantes offline, banco 200P (4 niveles), 60 SRS, 6 calculadoras y PDF A4", "Generación prioritaria de planes IA y sincronización VIP en 3 dispositivos"],
        ["Estudio 3D y Planos", "3D 5 capas · 2 proyectos · vista previa Hoja 01", "50 IA/día · Proyectos ilimitados · Optimizador A/B/C + Membrete y logo de consultora + 8 Planos PDF + AutoCAD .DXF 7 capas + Excel BOQ 5 hojas"],
        ["Futuras herramientas", "Solo laboratorios base", "100% incluidas GRATIS para siempre"],
      ],
      vipRoadmapTitle: "🚀 Próximamente — Gratis para VIP Vitalicio",
      vipRoadmapItems: [
        "📊 Suite Excel PTAR 12 Hojas con Fórmulas y Manual Técnico PDF Completo (Bono VIP)",
        "💻 Kit IA 8B Offline Escritorio (Ollama / llama.cpp) y Bitácora GPS de Campo",
      ],
      vipRoadmapNote: "🔥 Asegura hoy el pase vitalicio de $12 y recibe gratis todas las próximas herramientas Pro.",
      vipJoinBtn: "Obtener mapa gratis y lista VIP →",
      vipBuyBtn: "Obtener VIP Vitalicio ($12 pago único) →",
      playBuyBtn: "🛒 Desbloquear VIP con Google Play",
      playRestoreBtn: "🔄 Restaurar compra de Google Play",
      playLoading: "Conectando con Google Play...",
      playVerifying: "Verificando recibo de Google Play...",
      playSuccess: "🎉 ¡VIP activado con Google Play! Tu clave multidispositivo (hasta 3 dispositivos):",
      playRestoredNone: "No se encontró ninguna compra VIP activa en esta cuenta de Google.",
      playCancelled: "Pago de Google Play cancelado.",
      playPending: "Pago pendiente en Google Play — pulsa Restaurar al confirmarse.",
      playNote: "Procesado con seguridad por Google Play Billing. Incluye clave VIP para hasta 3 dispositivos.",
      vipHaveKeyBtn: "¿Ya tienes una clave VIP?",
      keyLabel: "Introduce tu clave de licencia WaterTech VIP",
      keyPlaceholder: "ej. WTV1-XXXX-XXXX",
      keyHint: "1 clave VIP cubre hasta 3 dispositivos (ej. Laptop + Tablet + Teléfono). Cerrar sesión libera automáticamente el cupo.",
      keyActivate: "Activar clave VIP",
      keyRemove: "Cerrar sesión y liberar cupo",
      keyVerifying: "Verificando...",
      keySuccess: "¡Clave VIP activada!",
      keyEmpty: "Introduce una clave válida.",
      keyRemoved: "Sesión cerrada y dispositivo liberado.",
      devTitle: "Dispositivos activos",
      devThis: "Este equipo",
      devRemove: "Eliminar",
      devLimitWarn: "Esta clave VIP alcanzó el límite de 3 dispositivos. Elimina un dispositivo antiguo o cierra sesión en otro equipo:",
      devSlotTip: "Consejo: Cerrar sesión libera automáticamente 1 de tus 3 cupos.",
    },
    ja: {
      topBtn: "⚡ VIP / Pro",
      topBtnActive: "⚡ VIP 有効",
      stripLeadBadge: "完全無料・学生向け",
      stripLeadTitle: "Study Pack 学習宝典＆1ページ公式マップ (PDF)",
      stripLeadDesc: "全10章・50問例題（数値変更ドリル付）・200問4段階模試・60枚オフラインSRS・計算機6種・A4 PDFを永久無料。",
      stripStudyBtn: "📘 Study Pack・模試 →",
      stripLeadBtn: "📄 公式マップ PDF →",
      stripVipBadge: "WATERTECH VIP・買切り",
      stripVipTitle: "Deep RAG + オフラインAI + 3D 5レイヤー図面＆概算見積",
      stripVipDesc: "1日200回AI(438+カード)、オフラインAI Pro(1.7B/4B/8B PC版)、12シートExcel設計集＆技術ハンドブック、多目的A/B/C最適化・図面8枚PDF・.DXF・概算見積（3台）。",
      stripVipBtn: "VIP特典を見る →",
      stripVipBtnActive: "VIPキー管理 ✓",
      stripBuilderBtn: "⚡ 処理フロー生成 →",
      modalTitle: "WaterTech VIP メンバーハブ",
      modalSub: "水処理シミュレーション・AIチューター・概略設計ツールを一元化",
      tabLead: "🎁 無料公式マップ",
      tabVip: "⚡ VIP特典",
      tabKey: "🔑 VIPキー",
      leadIntro: "印刷用**1ページ公式＆設計マップ**を今すぐ解放し、優先開発してほしい機能に投票してください:",
      emailLabel: "メールアドレス",
      emailPlaceholder: "engineer@example.com",
      interestLabel: "最も関心のある機能・優先開発投票は？",
      interests: [
        ["study_pack", "ビジュアル Study Pack (10章PDF + 50問解説 + 200問4段階模試 + 60枚SRS・公開中)"],
        ["custom_builder", "3D設計 + 多目的A/B/C最適化 + カスタム社名ヘッダー + 8枚図面PDF + .DXF + 概算見積・公開中"],
        ["deep_rag", "Deep RAG AIチューター (200回/日 + 438+カード・公開中)"],
        ["design_toolkit", "Ultra オフラインAI 4B＆現場GPS汚泥ログ・省エネ監査PDF (近日公開)"],
      ],
      langPrefLabel: "言語版",
      leadSubmit: "無料マップを解放してVIP登録 →",
      leadSending: "送信中...",
      leadSuccess: "解放されました！下のボタンから開き、Ctrl+PでPDF保存できます:",
      openMapEn: "🇺🇸 英語版マップを開く",
      openMapVi: "🇻🇳 ベトナム語版を開く",
      openHandbookPdf: "📘 無料11ページ現場ハンドブック試読版 (PDF)",
      openDesktopAi: "💻 オフラインAI 8B デスクトップ版 (Ollama) →",
      invalidEmail: "有効なメールアドレスを入力してください。",
      vipHeadline: "一度の買切りで、学習・試験対策・概略設計まで完結。",
      vipFreeCol: "無料プラン (永久無料)",
      vipProCol: "VIP / Pro ($12 先行買切り)",
      vipRows: [
        ["30種の60fpsラボ", "全30ラボ利用可 (6言語)", "全ラボ + 新作EP #27+先行公開"],
        ["AIチューター＆音声", "1日8回フル機能 (438+ RAG)・無制限AI音声（スタジオ6回＋標準・男女切替）＆ハンズフリー", "1日200回 (25倍)・Deep RAG (438+)・1日100回スタジオ音声（＋無制限標準・男女切替）＆15スレッド同期"],
        ["Study Pack＆SRSカード", "完全無料：全10章・50問例題（数値変更ドリル）・200問模試・60枚SRS・計算機6種＆A4 PDF出力", "優先AI学習プラン生成＆3台VIPクラウド同期"],
        ["3D設計＆図面一式", "3D 5レイヤー・2件保存・表紙01試用PDF", "1日50回・無制限保存・多目的A/B/C最適化＋社名ロゴ表題欄＋8枚図面PDF＋7層AutoCAD .DXF＋5シートExcel概算見積"],
        ["今後の新機能", "基本ラボのみ", "今後追加されるVIPツールを永久無料で自動解放"],
      ],
      vipRoadmapTitle: "🚀 近日公開 — 先行VIPは追加料金なしで利用可能",
      vipRoadmapItems: [
        "📊 数式連動12シートExcel設計スイート＆37ページ技術ハンドブックPDF（VIP特典）",
        "💻 オフラインAI 8B デスクトップキット（Ollama / llama.cpp）＆現場GPS汚泥ログ",
      ],
      vipRoadmapNote: "🔥 今$12の買切りパスを確保すると、今後リリースされるPro機能もすべて追加費用$0で利用できます。",
      vipJoinBtn: "無料マップ取得 & VIP先行登録 →",
      vipBuyBtn: "VIP買切りパスを入手 ($12) →",
      playBuyBtn: "🛒 Google Play で VIP を解除",
      playRestoreBtn: "🔄 Google Play 購入を復元",
      playLoading: "Google Play に接続中...",
      playVerifying: "Google Play 領収書を検証中...",
      playSuccess: "🎉 Google Play VIP を有効化しました！マルチデバイス VIP キー（最大3台）：",
      playRestoredNone: "この Google アカウントで有効な VIP 購入が見つかりません。",
      playCancelled: "Google Play 決済がキャンセルされました。",
      playPending: "Google Play で保留中です。完了後に復元をタップしてください。",
      playNote: "Google Play Billing で安全に決済されます。最大3台のマルチデバイス VIP キーが付属します。",
      vipHaveKeyBtn: "VIPキーをお持ちですか？",
      keyLabel: "WaterTech VIP ライセンスキーを入力",
      keyPlaceholder: "例: WTV1-XXXX-XXXX",
      keyHint: "1つのVIPキーで最大3台（PC＋タブレット＋スマホ）まで利用可能。ログアウトすると端末枠が自動解放されます。",
      keyActivate: "VIPキーを有効化",
      keyRemove: "ログアウトして枠を解放",
      keyVerifying: "確認中...",
      keySuccess: "VIPキーが有効になりました！",
      keyEmpty: "キーを入力してください。",
      keyRemoved: "ログアウトし、この端末の枠を解放しました。",
      devTitle: "登録済み端末",
      devThis: "この端末",
      devRemove: "削除",
      devLimitWarn: "このVIPキーは上限3台に達しています。古い端末を削除するか、別端末でログアウトしてください:",
      devSlotTip: "ヒント: ログアウトすると3台枠のうち1枠が自動解放されます。",
    },
    zh: {
      topBtn: "⚡ VIP 会员",
      topBtnActive: "⚡ VIP 已激活",
      stripLeadBadge: "100% 免费 · 学生专区",
      stripLeadTitle: "Study Pack 学习宝典与 1 页公式速查图 (PDF)",
      stripLeadDesc: "10 章教材、50 道例题（离线无限换数自测）、200 题 4 级题库、60 张离线 SRS 卡片、6 款计算器及 A4 PDF 永久免费。",
      stripStudyBtn: "📘 学习宝典与模考 →",
      stripLeadBtn: "📄 免费公式图 PDF →",
      stripVipBadge: "WATERTECH VIP · 终身买断",
      stripVipTitle: "深度 RAG + 现场离线 AI + 3D 5图层成套图纸与概算",
      stripVipDesc: "每日 200 次 AI (438+ 专业卡)、离线 AI Pro (1.7B/4B/8B 桌面端)、12 表联动 Excel 设计套件与工艺手册、多目标 A/B/C 优化、8 张 CAD PDF、.DXF 与 BOQ（3 设备）。",
      stripVipBtn: "查看 VIP 权益 →",
      stripVipBtnActive: "管理 VIP 密钥 ✓",
      stripBuilderBtn: "⚡ 工艺流程生成 →",
      modalTitle: "WaterTech VIP 会员中心",
      modalSub: "将所有平台的流量沉淀到一个工程仿真与 AI 工具中心",
      tabLead: "🎁 免费公式图",
      tabVip: "⚡ VIP 权益",
      tabKey: "🔑 激活密钥",
      leadIntro: "立即解锁可打印的 **1页公式与设计速查图**，并投票选择你最希望优先推出的功能：",
      emailLabel: "你的邮箱（接收更新与新功能优先通知）",
      emailPlaceholder: "engineer@example.com",
      interestLabel: "你目前最需要或最期待哪项功能？",
      interests: [
        ["study_pack", "Study Pack 视觉宝典 (10章PDF + 50道例题换数自测 + 200题4级题库 + 60闪卡 · 已上线)"],
        ["custom_builder", "3D 设计 + 多目标 A/B/C 优化 + 顾问单位定制图签 + 8 张 PDF 图纸 + .DXF + BOQ · 已上线"],
        ["deep_rag", "深度 RAG AI 导师 (200次/天 + 438+标准卡片 · 已上线)"],
        ["design_toolkit", "Ultra 离线 AI 4B 与现场 GPS 巡检日志 / 能耗审计 PDF (即将上线)"],
      ],
      langPrefLabel: "优先版本",
      leadSubmit: "解锁免费公式图并加入 VIP 候补 →",
      leadSending: "提交中...",
      leadSuccess: "已解锁！点击下方打开页面后按 Ctrl+P 即可保存为 1 页 PDF：",
      openMapEn: "🇺🇸 打开英文版公式图",
      openMapVi: "🇻🇳 打开越南语版公式图",
      openHandbookPdf: "📘 免费下载 11 页水处理现场手册试读版 (PDF)",
      openDesktopAi: "💻 桌面端离线 AI 8B 套件 (Ollama) →",
      invalidEmail: "请输入有效的邮箱地址。",
      vipHeadline: "一次终身买断，覆盖学习、备考与工艺初步设计全流程。",
      vipFreeCol: "免费版 (永久免费)",
      vipProCol: "VIP / Pro ($12 早鸟买断)",
      vipRows: [
        ["30 个 60fps 实验室", "全部 30 个免费使用 (6语言)", "全部 + 抢先体验 EP #27+ 新实验"],
        ["AI 工程导师与语音", "每日 8 次满血提问 (438+ RAG) · 不限量 AI 语音（6 次演播室级 + 标准音色，男女声）与免提对话", "每日 200 次 (25倍) · 深度 RAG (438+) · 每日 100 次演播室语音（+ 不限量标准音色，男女声）& 15 组云同步"],
        ["Study Pack 与 SRS 卡片", "100% 免费：10 章教材 + 50 道例题（无限换数自测）+ 200 题 4 级题库 + 60 张离线 SRS + 6 计算器与 A4 PDF", "优先生成自定义 AI 学习路线与 3 设备 VIP 云同步"],
        ["3D 工作室与图纸", "3D 5图层 · 存 2 方案 · 试用封面 01 PDF", "每日 50 次 · 无限保存 · 多目标 A/B/C 优化器 + 顾问单位定制 Logo/图签 + 8 张成套 PDF 图纸 + 7 图层 .DXF + 5 表 Excel BOQ"],
        ["后续重磅新工具", "仅基础仿真", "终身免费自动解锁后续全部 VIP 新功能"],
      ],
      vipRoadmapTitle: "🚀 即将上线 — 早鸟 VIP 免费自动解锁",
      vipRoadmapItems: [
        "📊 12 表公式联动 Excel 污水厂设计套件与 37 页工艺手册 PDF（VIP 专属附赠）",
        "💻 桌面端离线 AI 8B 套件（Ollama / llama.cpp）与现场 GPS 巡检日志",
      ],
      vipRoadmapNote: "🔥 立即锁定 $12 早鸟买断价，未来所有 Pro 新工具均 $0 自动升级。",
      vipJoinBtn: "领取免费公式图并加入候补 →",
      vipBuyBtn: "获取 VIP 终身密钥 ($12 早鸟价) →",
      playBuyBtn: "🛒 通过 Google Play 解锁 VIP",
      playRestoreBtn: "🔄 恢复 Google Play 购买记录",
      playLoading: "正在连接 Google Play...",
      playVerifying: "正在验证 Google Play 订单...",
      playSuccess: "🎉 Google Play VIP 已激活！您的跨设备 VIP 密钥（最多支持 3 台设备）：",
      playRestoredNone: "当前 Google 账号下未找到有效的 VIP 购买记录。",
      playCancelled: "已取消 Google Play 支付。",
      playPending: "Google Play 正在处理付款，确认后请点击恢复购买。",
      playNote: "由 Google Play Billing 安全结算，自动附赠跨设备 VIP 密钥（支持 Web/PC 最多 3 台设备）。",
      vipHaveKeyBtn: "已有 VIP 密钥？",
      keyLabel: "输入你的 WaterTech VIP 授权密钥",
      keyPlaceholder: "例如: WTV1-XXXX-XXXX",
      keyHint: "1 个 VIP 密钥支持 3 台设备（如笔记本 + 平板 + 手机）。退出登录会自动释放当前设备名额。",
      keyActivate: "激活 VIP 密钥",
      keyRemove: "退出并释放设备名额",
      keyVerifying: "正在验证...",
      keySuccess: "VIP 密钥已激活！",
      keyEmpty: "请先输入有效的 VIP 密钥。",
      keyRemoved: "已退出并释放本机设备名额。",
      devTitle: "已绑定设备",
      devThis: "本机",
      devRemove: "移除",
      devLimitWarn: "该 VIP 密钥已达到 3 台设备上限。请移除下方旧设备，或在旧设备上退出登录以释放名额：",
      devSlotTip: "提示：点击退出登录会自动释放 3 台名额中的 1 个。",
    },
    ar: {
      topBtn: "⚡ عضوية VIP",
      topBtnActive: "⚡ VIP مفعّل",
      stripLeadBadge: "مجاني 100% · للطلاب",
      stripLeadTitle: "حزمة الدراسة Study Pack وخريطة المعادلات (PDF)",
      stripLeadDesc: "10 فصول، 50 مسألة مع أرقام متجددة أوفلاين، بنك 200 سؤال (4 مستويات)، 60 بطاقة SRS، 6 حاسبات وPDF A4 مجاناً للأبد.",
      stripStudyBtn: "📘 Study Pack والاختبار ←",
      stripLeadBtn: "📄 خريطة المعادلات PDF ←",
      stripVipBadge: "WATERTECH VIP · مدى الحياة",
      stripVipTitle: "Deep RAG + ذكاء اصطناعي أوفلاين + استوديو 3D بـ 5 طبقات و BOQ",
      stripVipDesc: "200 سؤال AI/يوم (438+ بطاقة)، AI Pro أوفلاين (1.7B/4B/8B حاسوب)، حزمة Excel من 12 ورقة ودليل هندسي PDF، محسّن A/B/C، 8 لوحات CAD PDF و.DXF وBOQ (3 أجهزة).",
      stripVipBtn: "عرض مزايا VIP ←",
      stripVipBtnActive: "إدارة مفتاح VIP ✓",
      stripBuilderBtn: "⚡ مصمم المحطات ←",
      modalTitle: "بوابة أعضاء WaterTech VIP",
      modalSub: "مركز متكامل لمحاكاة معالجة المياه والذكاء الاصطناعي الهندسي",
      tabLead: "🎁 خريطة المعادلات",
      tabVip: "⚡ مزايا VIP",
      tabKey: "🔑 تفعيل المفتاح",
      leadIntro: "افتح **خريطة المعادلات في صفحة واحدة** القابلة للطباعة وصوّت للميزة التالية:",
      emailLabel: "بريدك الإلكتروني (لتحديثات المنصة والأدوات الجديدة)",
      emailPlaceholder: "engineer@example.com",
      interestLabel: "ما الأداة الأكثر فائدة لعملك حالياً؟",
      interests: [
        ["study_pack", "حزمة الدراسة البصرية (10 فصول PDF + 50 مسألة متجددة + بنك 200 سؤال + 60 SRS · متاح الآن)"],
        ["custom_builder", "استوديو 3D + محسّن البدائل A/B/C + ترويسة المكتب الاستشاري + 8 لوحات PDF + .DXF + BOQ · متاح الآن"],
        ["deep_rag", "المعلم الذكي Deep RAG (200 سؤال/يوم + 438+ بطاقة معيارية · متاح الآن)"],
        ["design_toolkit", "محرك AI Pro أوفلاين 4B وسجل الموقع GPS وتقارير تدقيق الطاقة (قريباً)"],
      ],
      langPrefLabel: "النسخة المفضلة",
      leadSubmit: "افتح الخريطة المجانية وانضم للقائمة ←",
      leadSending: "جارٍ الإرسال...",
      leadSuccess: "تم الفتح بنجاح! افتح الخريطة أدناه ثم اضغط Ctrl+P للحفظ كملف PDF:",
      openMapEn: "🇺🇸 فتح الخريطة بالإنجليزية",
      openMapVi: "🇻🇳 فتح الخريطة بالفيتنامية",
      openHandbookPdf: "📘 عينة مجانية 11 صفحة من الدليل الميداني (PDF)",
      openDesktopAi: "💻 حزمة الذكاء الاصطناعي 8B للحاسوب (Ollama) ←",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      vipHeadline: "دفعة واحدة مدى الحياة تغطي الدراسة والاختبارات والتصميم المبدئي للمحطات.",
      vipFreeCol: "النسخة المجانية (للأبد)",
      vipProCol: "VIP / Pro ($12 عرض مبكر)",
      vipRows: [
        ["30 مختبراً بسرعة 60fps", "جميع المختبرات الـ 30 مجاناً (6 لغات)", "الكل + وصول مبكر للمختبرات الجديدة"],
        ["المعلم الذكي والصوت", "8 أسئلة يومياً (438+ RAG) · صوت AI غير محدود (6 استوديوي/يوم + قياسي، ذكر/أنثى) ومحادثة حرة", "200 سؤال/يوم (25×) · Deep RAG (438+) · 100 صوت استوديوي يومياً (+ قياسي غير محدود، ذكر/أنثى) و15 محادثة سحابية"],
        ["حزمة الدراسة وبطاقات SRS", "مجاني 100%: 10 فصول و50 مسألة متجددة أوفلاين وبنك 200 سؤال و60 بطاقة SRS و6 حاسبات وPDF A4", "أولوية إنشاء خطط AI المتقدمة ومزامنة VIP على 3 أجهزة"],
        ["استوديو 3D والرسومات", "عرض 3D بـ 5 طبقات · حفظ مشروعين · غلاف 01 PDF", "50 عملية/يوم · حفظ غير محدود · محسّن البدائل A/B/C + ترويسة وشعار المكتب الاستشاري + 8 لوحات PDF + .DXF بـ 7 طبقات + Excel BOQ من 5 صفحات"],
        ["الأدوات المستقبلية", "المحاكاة الأساسية فقط", "ترقية مجانية تلقائية لكل ميزات VIP القادمة مدى الحياة"],
      ],
      vipRoadmapTitle: "🚀 قريباً — مجاناً تلقائياً لأعضاء VIP الأوائل",
      vipRoadmapItems: [
        "📊 حزمة Excel بـ 12 ورقة معادلات حية والدليل الهندسي الكامل 37 صفحة PDF (مكافأة VIP)",
        "💻 حزمة الذكاء الاصطناعي 8B للحاسوب (Ollama / llama.cpp) وسجل GPS للموقع",
      ],
      vipRoadmapNote: "🔥 ثبّت سعر الإطلاق $12 مدى الحياة الآن واحصل على جميع الأدوات القادمة مجاناً.",
      vipJoinBtn: "احصل على الخريطة المجانية ←",
      vipBuyBtn: "احصل على مفتاح VIP مدى الحياة ($12) ←",
      playBuyBtn: "🛒 تفعيل VIP عبر Google Play",
      playRestoreBtn: "🔄 استعادة مشتريات Google Play",
      playLoading: "جارٍ الاتصال بـ Google Play...",
      playVerifying: "جارٍ التحقق من إيصال Google Play...",
      playSuccess: "🎉 تم تفعيل VIP عبر Google Play! مفتاح VIP متعدد الأجهزة (حتى 3 أجهزة):",
      playRestoredNone: "لم يتم العثور على اشتراك VIP نشط على حساب Google هذا.",
      playCancelled: "تم إلغاء الدفع عبر Google Play.",
      playPending: "الدفع قيد الانتظار في Google Play — اضغط استعادة بعد التأكيد.",
      playNote: "دفع آمن عبر Google Play Billing ويشمل مفتاح VIP لحتى 3 أجهزة.",
      vipHaveKeyBtn: "لديك مفتاح VIP بالفعل؟",
      keyLabel: "أدخل مفتاح ترخيص WaterTech VIP",
      keyPlaceholder: "مثال: WTV1-XXXX-XXXX",
      keyHint: "يعمل المفتاح الواحد على 3 أجهزة (حاسوب + جهاز لوحي + هاتف). تسجيل الخروج يحرر الجهاز تلقائياً.",
      keyActivate: "تفعيل مفتاح VIP",
      keyRemove: "تسجيل الخروج وتحرير الجهاز",
      keyVerifying: "جارٍ التحقق...",
      keySuccess: "تم تفعيل مفتاح VIP بنجاح!",
      keyEmpty: "يرجى إدخال مفتاح VIP صالح أولاً.",
      keyRemoved: "تم تسجيل الخروج وتحرير مقعد هذا الجهاز.",
      devTitle: "الأجهزة المرتبطة",
      devThis: "هذا الجهاز",
      devRemove: "إزالة",
      devLimitWarn: "وصل مفتاح VIP للحد الأقصى (3 أجهزة). أزل جهازاً قديماً أدناه أو سجّل الخروج منه:",
      devSlotTip: "ملاحظة: تسجيل الخروج يعيد فوراً 1 من أصل 3 مقاعد متاحة.",
    },
  };

  function t() {
    return STRINGS[getLang()] || STRINGS.en;
  }

  const STYLE = `
    .nav-btn-vip {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.18), rgba(217, 119, 6, 0.28)) !important;
      border-color: rgba(245, 158, 11, 0.55) !important;
      color: #fde68a !important;
      font-weight: 800 !important;
    }
    .nav-btn-vip:hover {
      border-color: #fbbf24 !important;
      color: #fff !important;
    }
    .nav-btn-vip.is-pro {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.3)) !important;
      border-color: rgba(52, 211, 153, 0.65) !important;
      color: #a7f3d0 !important;
    }
    @media (max-width: 640px) {
      .topbar .nav-btn-vip {
        display: inline-flex !important;
        padding: 5px 9px !important;
        font-size: 11.5px !important;
      }
    }
    #wt-vip-strip {
      margin-top: 14px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
      gap: 12px;
      align-items: stretch;
    }
    .wt-strip-card {
      background: linear-gradient(145deg, rgba(10, 26, 46, 0.96), rgba(7, 19, 34, 0.96));
      border: 1px solid #1a3550;
      border-radius: 13px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
      overflow: hidden;
    }
    .wt-strip-card.vip {
      border-color: rgba(245, 158, 11, 0.38);
      background: linear-gradient(145deg, rgba(31, 24, 10, 0.62), rgba(9, 20, 36, 0.96));
    }
    .wt-strip-badge {
      display: inline-block;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.06em;
      padding: 2px 8px;
      border-radius: 999px;
      margin-bottom: 5px;
      background: rgba(16, 185, 129, 0.16);
      color: #6ee7b7;
      border: 1px solid rgba(16, 185, 129, 0.35);
    }
    .wt-strip-card.vip .wt-strip-badge {
      background: rgba(245, 158, 11, 0.16);
      color: #fcd34d;
      border-color: rgba(245, 158, 11, 0.4);
    }
    .wt-strip-title {
      font-size: 14px;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1.32;
    }
    .wt-strip-desc {
      font-size: 12.2px;
      color: #8fb1cc;
      margin-top: 4px;
      line-height: 1.45;
    }
    .wt-strip-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      width: 100%;
    }
    .wt-strip-btn {
      flex-shrink: 0;
      max-width: 100%;
      border: none;
      border-radius: 9px;
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      font-family: inherit;
      background: #10b981;
      color: #03221a;
    }
    .wt-strip-card.vip .wt-strip-btn {
      background: #f59e0b;
      color: #1f1302;
    }
    .wt-strip-btn.wt-strip-btn-sec,
    .wt-strip-card.vip .wt-strip-btn.wt-strip-btn-sec {
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #bae6fd;
    }
    .wt-strip-btn:hover { filter: brightness(1.08); }
    @media (max-width: 860px) {
      #wt-vip-strip { grid-template-columns: 1fr; }
    }

    #wt-vip-backdrop {
      position: fixed;
      inset: 0;
      z-index: 10050;
      background: rgba(2, 8, 17, 0.78);
      backdrop-filter: blur(6px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    #wt-vip-backdrop.open { display: flex; }
    #wt-vip-modal {
      width: min(680px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      background: #081526;
      border: 1px solid #2b547c;
      border-radius: 16px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
      color: #eaf4fc;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    }
    .wt-vm-head {
      padding: 16px 20px;
      border-bottom: 1px solid #1a3550;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .wt-vm-head h2 { font-size: 17px; font-weight: 800; color: #f8fafc; }
    .wt-vm-head p { font-size: 12px; color: #8fb1cc; margin-top: 2px; }
    .wt-vm-close {
      background: #0d2036;
      border: 1px solid #1f4062;
      color: #cbd5e1;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      font-size: 18px;
      cursor: pointer;
    }
    .wt-vm-tabs {
      display: flex;
      gap: 6px;
      padding: 10px 20px;
      border-bottom: 1px solid #1a3550;
      background: #06101e;
      flex-wrap: wrap;
    }
    .wt-vm-tab {
      background: transparent;
      border: 1px solid #1a3550;
      color: #8fb1cc;
      border-radius: 9px;
      padding: 7px 12px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-vm-tab.active {
      background: rgba(56, 189, 248, 0.14);
      border-color: #38bdf8;
      color: #f8fafc;
    }
    .wt-vm-body { padding: 18px 20px 22px; font-size: 13.5px; line-height: 1.5; }
    .wt-vm-panel { display: none; }
    .wt-vm-panel.active { display: block; }
    .wt-vm-field { margin-top: 12px; }
    .wt-vm-field label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: #93c5fd;
      margin-bottom: 5px;
    }
    .wt-vm-field input,
    .wt-vm-field select {
      width: 100%;
      background: #050d17;
      border: 1px solid #1f4062;
      border-radius: 9px;
      color: #f8fafc;
      padding: 10px 12px;
      font-size: 13.5px;
      font-family: inherit;
      outline: none;
    }
    .wt-vm-field input:focus,
    .wt-vm-field select:focus { border-color: #38bdf8; }
    .wt-vm-primary {
      margin-top: 14px;
      width: 100%;
      background: linear-gradient(135deg, #10b981, #059669);
      color: #03221a;
      border: none;
      border-radius: 10px;
      padding: 11px 16px;
      font-size: 13.5px;
      font-weight: 800;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-vm-primary.gold {
      background: linear-gradient(135deg, #fbbf24, #d97706);
      color: #1f1302;
    }
    .wt-vm-msg {
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 9px;
      font-size: 12.5px;
      display: none;
    }
    .wt-vm-msg.ok {
      display: block;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #a7f3d0;
    }
    .wt-vm-msg.err {
      display: block;
      background: rgba(239, 68, 68, 0.14);
      border: 1px solid rgba(248, 113, 113, 0.45);
      color: #fecaca;
    }
    .wt-map-links {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .wt-map-links a {
      display: inline-block;
      background: #0284c7;
      color: #fff;
      text-decoration: none;
      padding: 7px 12px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
    }
    .wt-cmp-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      font-size: 12.5px;
    }
    .wt-cmp-table th,
    .wt-cmp-table td {
      border: 1px solid #1a3550;
      padding: 8px 10px;
      text-align: left;
    }
    .wt-cmp-table th {
      background: #0a1829;
      color: #7dd3fc;
      font-weight: 800;
    }
    .wt-cmp-table td:last-child {
      color: #fde68a;
      font-weight: 600;
    }
    .wt-vm-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 12px;
    }
    .wt-vm-sec {
      background: #0d2036;
      border: 1px solid #2b547c;
      color: #bae6fd;
      border-radius: 9px;
      padding: 9px 13px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      font-family: inherit;
    }
    .wt-vn-card {
      background: #0a1829;
      border: 1px solid #2b547c;
      border-radius: 12px;
      padding: 14px 16px;
      margin-top: 8px;
    }
    .wt-vn-grid {
      display: grid;
      grid-template-columns: 220px minmax(0, 1fr);
      gap: 14px;
      align-items: center;
      margin-top: 10px;
    }
    .wt-vn-qr {
      background: #ffffff;
      border-radius: 10px;
      padding: 8px;
      text-align: center;
    }
    .wt-vn-qr img {
      display: block;
      width: 100%;
      max-width: 204px;
      height: auto;
      margin: 0 auto;
    }
    .wt-vn-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 6px 0;
      border-bottom: 1px dashed rgba(43, 84, 124, 0.5);
      font-size: 12.5px;
    }
    .wt-vn-row:last-child { border-bottom: none; }
    .wt-vn-lbl { color: #8fb1cc; }
    .wt-vn-val { color: #f8fafc; font-weight: 700; display: flex; align-items: center; gap: 6px; }
    .wt-copy-btn {
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(56, 189, 248, 0.4);
      color: #7dd3fc;
      border-radius: 6px;
      padding: 2px 7px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-roadmap-box {
      margin-top: 12px;
      padding: 11px 13px;
      border-radius: 11px;
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.11), rgba(14, 165, 233, 0.09));
      border: 1px solid rgba(245, 158, 11, 0.42);
      font-size: 12.2px;
      line-height: 1.48;
      color: #e2eef9;
    }
    .wt-roadmap-title {
      font-size: 12.5px;
      font-weight: 800;
      color: #fde68a;
      margin-bottom: 6px;
    }
    .wt-roadmap-box ul {
      margin: 0 0 7px 16px;
      padding: 0;
    }
    .wt-roadmap-box li {
      margin-bottom: 4px;
    }
    .wt-roadmap-note {
      font-size: 11.8px;
      font-weight: 700;
      color: #7dd3fc;
      padding-top: 6px;
      border-top: 1px dashed rgba(56, 189, 248, 0.28);
    }
    .wt-dev-box {
      margin-top: 14px;
      padding: 12px 13px;
      border-radius: 12px;
      background: rgba(15, 29, 46, 0.78);
      border: 1px solid rgba(56, 189, 248, 0.25);
    }
    .wt-dev-box.limit {
      background: rgba(127, 29, 29, 0.22);
      border-color: rgba(248, 113, 113, 0.55);
    }
    .wt-dev-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 12.2px;
      font-weight: 800;
      color: #e2f1ff;
    }
    .wt-dev-badge {
      font-size: 11px;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #7dd3fc;
    }
    .wt-dev-box.limit .wt-dev-badge {
      background: rgba(248, 113, 113, 0.18);
      border-color: rgba(248, 113, 113, 0.5);
      color: #fca5a5;
    }
    .wt-dev-warn {
      font-size: 12px;
      line-height: 1.45;
      color: #fecaca;
      margin-bottom: 9px;
    }
    .wt-dev-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .wt-dev-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 9px;
      background: rgba(7, 15, 27, 0.75);
      border: 1px solid rgba(148, 163, 184, 0.18);
      font-size: 12px;
      color: #cbd5e1;
    }
    .wt-dev-meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .wt-dev-name {
      font-weight: 700;
      color: #f1f5f9;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .wt-dev-this {
      font-size: 10px;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid rgba(16, 185, 129, 0.45);
      color: #6ee7b7;
    }
    .wt-dev-sub {
      font-size: 10.8px;
      color: #94a3b8;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .wt-dev-del {
      flex-shrink: 0;
      border: 1px solid rgba(248, 113, 113, 0.45);
      background: rgba(239, 68, 68, 0.14);
      color: #fca5a5;
      border-radius: 8px;
      padding: 5px 9px;
      font-size: 11.2px;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
    }
    .wt-dev-del:hover {
      background: rgba(239, 68, 68, 0.28);
      color: #fff;
    }
    .wt-dev-del:disabled {
      opacity: 0.5;
      cursor: wait;
    }
    .wt-dev-tip {
      margin-top: 8px;
      font-size: 11.2px;
      line-height: 1.4;
      color: #8fb1cc;
    }
    @media (max-width: 580px) {
      .wt-vn-grid { grid-template-columns: 1fr; }
      .wt-vn-qr img { max-width: 190px; }
    }
  `;

  function init() {
    const styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    // 1. Mount Strip in dedicated lower workbench slot (or fallback to .hero)
    const stripHost = location.pathname.endsWith("study_pack.html")
      ? null
      : (document.getElementById("wt-vip-strip-mount") || document.querySelector(".hero"));
    let stripEl = null;
    if (stripHost) {
      stripEl = document.createElement("div");
      stripEl.id = "wt-vip-strip";
      stripHost.appendChild(stripEl);
    }

    // 2. Mount Modal
    const backdrop = document.createElement("div");
    backdrop.id = "wt-vip-backdrop";
    backdrop.innerHTML = `<div id="wt-vip-modal" role="dialog" aria-modal="true" aria-labelledby="wt-vm-title"></div>`;
    document.body.appendChild(backdrop);

    const modal = backdrop.querySelector("#wt-vip-modal");
    let activeTab = "lead";
    let vnCheckoutMode = false;
    let vnPaidResult = null;
    let vnPollTimer = null;
    let vnBusy = false;
    let vnErrorMsg = "";

    function escHtml(val) {
      return String(val || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function getSavedVnOrder() {
      try {
        const raw = localStorage.getItem(VN_ORDER_STORAGE);
        if (!raw) return null;
        const obj = JSON.parse(raw);
        if (!obj || !obj.order_code || !obj.order_token) return null;
        if (obj.expired_at && Date.now() / 1000 > obj.expired_at) {
          localStorage.removeItem(VN_ORDER_STORAGE);
          return null;
        }
        return obj;
      } catch (_) {
        return null;
      }
    }

    function saveVnOrder(obj) {
      try {
        if (obj) localStorage.setItem(VN_ORDER_STORAGE, JSON.stringify(obj));
        else localStorage.removeItem(VN_ORDER_STORAGE);
      } catch (_) {}
    }

    function stopVnPoll() {
      if (vnPollTimer) {
        clearInterval(vnPollTimer);
        vnPollTimer = null;
      }
    }

    function activateProKeyLocally(rawKey, plan) {
      const clean = String(rawKey || "").trim();
      verifiedKey = clean;
      localStorage.setItem(KEY_STORAGE, clean);
      if (plan) localStorage.setItem(PLAN_STORAGE, String(plan));
      trackEvent("vip-key-activate");
      syncTopBtn();
      renderStrip();
      window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: true, verified: true } }));
    }

    function normalizeDevices(list) {
      if (!Array.isArray(list)) return [];
      const me = getDeviceId();
      return list
        .map((item) => {
          if (typeof item === "string") {
            return {
              id: item,
              label: item === me ? getDeviceLabel() : `Device #${item.slice(-6)}`,
              last_seen: "",
            };
          }
          if (!item || !item.id) return null;
          return {
            id: String(item.id),
            label: String(item.label || (item.id === me ? getDeviceLabel() : `Device #${String(item.id).slice(-6)}`)),
            last_seen: item.last_seen || "",
          };
        })
        .filter(Boolean);
    }

    function isDeviceLimitResp(status, data) {
      if (!data) return false;
      if (data.code === "DEVICE_LIMIT" || data.device_limit === true) return true;
      const errStr = String(data.error || "");
      return (status === 403 || status === 429) && /limit|device|thiết bị|slot|3\s*\/\s*3/i.test(errStr);
    }

    async function releaseDeviceSlot(proKey, targetDeviceId) {
      const k = String(proKey || "").trim();
      const target = String(targetDeviceId || getDeviceId()).trim();
      if (!k || !target) return { ok: false };
      try {
        const r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "release_device",
            pro_key: k,
            device_id: getDeviceId(),
            target_device_id: target,
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d && (d.ok || d.released)) {
          if (Array.isArray(d.devices)) {
            activeDevices = normalizeDevices(d.devices);
          } else {
            activeDevices = activeDevices.filter((x) => x.id !== target);
          }
          if (Number(d.max_devices) > 0) maxVipDevices = Number(d.max_devices);
          return { ok: true, devices: activeDevices, data: d };
        }
        return { ok: false, status: r.status, error: (d && d.error) || "" };
      } catch (_) {
        return { ok: false, offline: true };
      }
    }

    async function verifyActiveKey(force = false) {
      const key = getProKey();
      if (!key) {
        verifiedKey = "";
        activeDevices = [];
        return { valid: false };
      }
      if (!force && verifiedKey === key) {
        return { valid: true, cached: true, devices: activeDevices };
      }
      if (verifyInFlight && !force) return verifyInFlight;
      verifyInFlight = (async () => {
        try {
          const r = await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "verify_key",
              pro_key: key,
              device_id: getDeviceId(),
              device_label: getDeviceLabel(),
            }),
          });
          const d = await r.json().catch(() => ({}));
          if (Number(d && d.max_devices) > 0) maxVipDevices = Number(d.max_devices);
          if (Array.isArray(d && d.devices)) {
            activeDevices = normalizeDevices(d.devices);
          }
          if (r.ok && d && d.valid === true) {
            verifiedKey = key;
            pendingLimitKey = "";
            saveOfflineVipGrace(key);
            if (!activeDevices.length) {
              activeDevices = [{ id: getDeviceId(), label: getDeviceLabel(), last_seen: "" }];
            }
            if (d.plan) localStorage.setItem(PLAN_STORAGE, String(d.plan));
            syncTopBtn();
            renderStrip();
            if (backdrop.classList.contains("open") && activeTab === "key") renderModal();
            window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: true, verified: true } }));
            return { valid: true, plan: d.plan || "", devices: activeDevices };
          }
          if (r.status === 401 || r.status === 403 || (d && d.valid === false)) {
            const hitLimit = isDeviceLimitResp(r.status, d);
            verifiedKey = "";
            pendingLimitKey = hitLimit ? key : "";
            localStorage.removeItem(KEY_STORAGE);
            localStorage.removeItem(PLAN_STORAGE);
            clearOfflineVipCaches();
            syncTopBtn();
            renderStrip();
            if (backdrop.classList.contains("open") && activeTab === "key") renderModal();
            window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: false, verified: false, evicted: true, deviceLimit: hitLimit } }));
            return { valid: false, evicted: true, deviceLimit: hitLimit, devices: activeDevices, error: (d && d.error) || "Invalid VIP Key." };
          }
          verifiedKey = "";
          return { valid: false, error: (d && d.error) || "Verification unavailable." };
        } catch (_) {
          if (hasValidOfflineVipGrace(key)) {
            verifiedKey = key;
            syncTopBtn();
            renderStrip();
            window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: true, verified: true, offlineGrace: true } }));
            return { valid: true, offlineGrace: true, devices: activeDevices };
          }
          verifiedKey = "";
          return { valid: false, offline: true };
        } finally {
          verifyInFlight = null;
        }
      })();
      return verifyInFlight;
    }

    async function pollVnOrderStatus(silent) {
      const ord = getSavedVnOrder();
      if (!ord || vnPaidResult) {
        stopVnPoll();
        return;
      }
      if (!silent) {
        vnErrorMsg = "";
      }
      try {
        const r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "vn_check_order",
            order_code: ord.order_code,
            order_token: ord.order_token,
          }),
        });
        const d = await r.json().catch(() => ({}));
        if (d && d.ok && d.paid && d.pro_key) {
          stopVnPoll();
          saveVnOrder(null);
          vnPaidResult = {
            pro_key: d.pro_key,
            email: d.email || ord.email || "",
            email_sent: Boolean(d.email_sent),
          };
          activateProKeyLocally(d.pro_key, "hmac_vip");
          trackEvent("vip-vn-paid");
          if (backdrop.classList.contains("open")) renderModal();
          return;
        }
        if (d && (d.status === "CANCELLED" || d.status === "EXPIRED")) {
          stopVnPoll();
          saveVnOrder(null);
          vnErrorMsg =
            d.status === "EXPIRED"
              ? "Mã QR đã hết hạn (30 phút). Vui lòng bấm tạo mã mới."
              : "Đơn thanh toán đã bị hủy. Bạn có thể tạo mã QR mới bên dưới.";
          if (backdrop.classList.contains("open")) renderModal();
          return;
        }
        if (!silent && !d?.paid) {
          vnErrorMsg = "Hệ thống chưa ghi nhận tiền vào (nếu bạn vừa chuyển xong, đợi thêm ~3–5 giây rồi bấm lại).";
          if (backdrop.classList.contains("open")) renderModal();
        }
      } catch (_) {
        if (!silent) {
          vnErrorMsg = "Không kiểm tra được trạng thái lúc này. Thử lại sau vài giây.";
          if (backdrop.classList.contains("open")) renderModal();
        }
      }
    }

    function startVnPoll() {
      stopVnPoll();
      const ord = getSavedVnOrder();
      if (!ord || vnPaidResult) return;
      vnPollTimer = setInterval(() => {
        if (!backdrop.classList.contains("open")) {
          stopVnPoll();
          return;
        }
        pollVnOrderStatus(true);
      }, 3500);
    }

    // ── Google Play Billing v7.1.1 integration (Play Store compliant) ──
    let playProducts = [];
    let playProductsLoaded = false;
    let playBusy = false;
    let playStatusMsg = "";
    let playStatusOk = false;
    let playPaidKey = "";

    function isPlayStoreMode() {
      try {
        return Boolean(window.__WT_PLAY_SAFE__ || (window.top && window.top.__WT_PLAY_SAFE__));
      } catch (_) {
        return Boolean(window.__WT_PLAY_SAFE__);
      }
    }

    function getPlayBillingApi() {
      try {
        if (window.WaterTechPlayBilling && typeof window.WaterTechPlayBilling.isAvailable === "function" && window.WaterTechPlayBilling.isAvailable()) {
          return window.WaterTechPlayBilling;
        }
        if (window.top && window.top.WaterTechPlayBilling && typeof window.top.WaterTechPlayBilling.isAvailable === "function" && window.top.WaterTechPlayBilling.isAvailable()) {
          return window.top.WaterTechPlayBilling;
        }
      } catch (_) {}
      return null;
    }

    async function ensurePlayProductsLoaded() {
      const api = getPlayBillingApi();
      if (!api || playProductsLoaded) return;
      playProductsLoaded = true;
      try {
        const res = await api.getProducts(["watertech_vip_lifetime"], ["watertech_pro_annual", "watertech_pro_monthly"]);
        if (res && Array.isArray(res.products) && res.products.length) {
          playProducts = res.products;
          if (backdrop.classList.contains("open") && activeTab === "vip") renderModal();
        }
      } catch (_) {}
    }

    async function verifyAndActivatePlayPurchase(purchase) {
      const api = getPlayBillingApi();
      const s = t();
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "play_verify_purchase",
          package_name: purchase.packageName || "tech.watertechexplained.mobile",
          product_id: purchase.productId || "watertech_vip_lifetime",
          product_type: purchase.productType || "inapp",
          purchase_token: purchase.purchaseToken || "",
          order_id: purchase.orderId || "",
          device_id: getDeviceId(),
          device_label: getDeviceLabel(),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d && d.ok && d.pro_key) {
        if (api && !purchase.isAcknowledged && purchase.purchaseToken) {
          try { await api.acknowledge(purchase.purchaseToken); } catch (_) {}
        }
        if (Array.isArray(d.devices)) activeDevices = normalizeDevices(d.devices);
        if (Number(d.max_devices) > 0) maxVipDevices = Number(d.max_devices);
        saveOfflineVipGrace(d.pro_key);
        activateProKeyLocally(d.pro_key, d.plan || "google_play_vip");
        playPaidKey = d.pro_key;
        playStatusOk = true;
        playStatusMsg = s.playSuccess;
        trackEvent("vip-google-play-paid");
        return true;
      }
      playStatusOk = false;
      playStatusMsg = (d && d.error) || "Google Play verification failed. Please retry.";
      return false;
    }

    async function handlePlayPurchaseClick(productId, productType) {
      const api = getPlayBillingApi();
      const s = t();
      if (!api || playBusy) return;
      playBusy = true;
      playStatusOk = false;
      playStatusMsg = s.playLoading;
      renderModal();
      trackEvent("vip-google-play-click");
      try {
        const res = await api.purchase(productId || "watertech_vip_lifetime", productType || "inapp", getDeviceId());
        if (res && res.type === "purchase_cancelled") {
          playStatusOk = false;
          playStatusMsg = s.playCancelled;
        } else if (res && res.type === "already_owned") {
          playBusy = false;
          await handlePlayRestoreClick();
          return;
        } else if (res && res.type === "purchase_updated" && Array.isArray(res.purchases) && res.purchases.length) {
          const p = res.purchases[0];
          if (Number(p.purchaseState) === 2) {
            playStatusOk = false;
            playStatusMsg = s.playPending;
          } else {
            playStatusMsg = s.playVerifying;
            renderModal();
            await verifyAndActivatePlayPurchase(p);
          }
        } else {
          playStatusOk = false;
          playStatusMsg = (res && res.message) || "Google Play checkout could not start.";
        }
      } catch (e) {
        playStatusOk = false;
        playStatusMsg = (e && e.message) || "Google Play Billing error.";
      }
      playBusy = false;
      renderModal();
    }

    async function handlePlayRestoreClick() {
      const api = getPlayBillingApi();
      const s = t();
      if (!api || playBusy) return;
      playBusy = true;
      playStatusOk = false;
      playStatusMsg = s.playVerifying;
      renderModal();
      try {
        const res = await api.restore();
        const list = (res && Array.isArray(res.purchases)) ? res.purchases : [];
        if (!list.length) {
          playStatusOk = false;
          playStatusMsg = s.playRestoredNone;
        } else {
          let activated = false;
          for (const p of list) {
            if (await verifyAndActivatePlayPurchase(p)) {
              activated = true;
              break;
            }
          }
          if (!activated && !playStatusMsg) {
            playStatusMsg = s.playRestoredNone;
          }
        }
      } catch (e) {
        playStatusOk = false;
        playStatusMsg = (e && e.message) || "Could not restore Google Play purchase.";
      }
      playBusy = false;
      renderModal();
    }

    function syncTopBtn() {
      const btn = document.getElementById("topbar-vip-btn");
      if (!btn) return;
      const s = t();
      const active = isProActive();
      btn.textContent = active ? s.topBtnActive : s.topBtn;
      btn.classList.toggle("is-pro", active);
    }

    function openProcessBuilder() {
      trackEvent("vip-open-process-builder");
      closeModal();
      const cardLink = document.querySelector('#lab-grid a[href="simulations/custom_process_builder.html"]');
      if (cardLink) cardLink.click();
      else location.href = "index.html?lab=custom_process_builder.html";
    }

    function renderStrip() {
      if (!stripEl) return;
      const s = t();
      const langNow = getLang();
      const active = isProActive();
      stripEl.innerHTML = `
        <div class="wt-strip-card">
          <div>
            <span class="wt-strip-badge">${s.stripLeadBadge}</span>
            <div class="wt-strip-title">${s.stripLeadTitle}</div>
            <div class="wt-strip-desc">${s.stripLeadDesc}</div>
          </div>
          <div class="wt-strip-actions">
            <a class="wt-strip-btn" id="wt-strip-study-btn" href="study_pack.html?lang=${encodeURIComponent(langNow)}" style="text-decoration:none;display:inline-flex;align-items:center;">${s.stripStudyBtn || "📘 Study Pack & Exam →"}</a>
            <button class="wt-strip-btn wt-strip-btn-sec" id="wt-strip-lead-btn" type="button">${s.stripLeadBtn}</button>
          </div>
        </div>
        <div class="wt-strip-card vip">
          <div>
            <span class="wt-strip-badge">${s.stripVipBadge}</span>
            <div class="wt-strip-title">${s.stripVipTitle}</div>
            <div class="wt-strip-desc">${s.stripVipDesc}</div>
          </div>
          <div class="wt-strip-actions">
            <button class="wt-strip-btn wt-strip-btn-sec" id="wt-strip-builder-btn" type="button">${s.stripBuilderBtn}</button>
            <button class="wt-strip-btn" id="wt-strip-vip-btn" type="button">${active ? s.stripVipBtnActive : s.stripVipBtn}</button>
          </div>
        </div>
      `;
      stripEl.querySelector("#wt-strip-lead-btn").addEventListener("click", () => openModal("lead"));
      stripEl.querySelector("#wt-strip-builder-btn").addEventListener("click", openProcessBuilder);
      stripEl
        .querySelector("#wt-strip-vip-btn")
        .addEventListener("click", () => openModal(active ? "key" : "vip"));
    }

    function renderMapLinksHtml(s, lang) {
      const pdfFile = lang === "vi" ? "assets/WaterTech_Field_Handbook_Sample_VI.pdf" : "assets/WaterTech_Field_Handbook_Sample_EN.pdf";
      const hbLink = `<a href="${pdfFile}" target="_blank" rel="noopener">${s.openHandbookPdf || "📘 Free 11-Page Field Handbook Sample (PDF)"}</a>`;
      const deskLink = `<a href="tools/offline-ai-desktop.html?lang=${encodeURIComponent(lang || "en")}" target="_blank" rel="noopener">${s.openDesktopAi || "💻 Offline AI 8B Desktop Kit →"}</a>`;
      const spLang = ["vi", "en", "es", "ja", "zh", "ar"].includes(lang) ? lang : "en";
      const spLink = `<a href="study_pack.html?lang=${encodeURIComponent(spLang)}" target="_blank" rel="noopener">${s.stripStudyBtn || (lang === "vi" ? "📘 Mở Bộ Study Pack 10 Chương (50 Bài Mẫu + 200 Câu) →" : "📘 Open 10-Chapter Study Pack (50 Worked + 200Q Exam) →")}</a>`;
      if (lang === "vi") {
        return `<div class="wt-map-links"><a href="assets/formula_map.html?lang=vi" target="_blank" rel="noopener">${s.openMapVi}</a><a href="assets/formula_map.html?lang=en" target="_blank" rel="noopener">${s.openMapEn}</a>${hbLink}${spLink}${deskLink}</div>`;
      }
      return `<div class="wt-map-links"><a href="assets/formula_map.html?lang=en" target="_blank" rel="noopener">${s.openMapEn}</a>${hbLink}${spLink}${deskLink}</div>`;
    }

    function renderModal() {
      const s = t();
      const savedEmail = localStorage.getItem(LEAD_EMAIL_STORAGE) || "";
      const savedInt = localStorage.getItem(LEAD_INTEREST_STORAGE) || s.interests[0][0];
      const savedKey = getProKey();
      const langNow = getLang();
      const vnOrder = getSavedVnOrder();

      function renderVnCheckoutHtml() {
        if (vnPaidResult) {
          const emailNote =
            vnPaidResult.email_sent && vnPaidResult.email
              ? `<div class="wt-vm-msg ok" style="margin-top:8px;">📧 Email biên lai kèm mã VIP Key đã được gửi tự động tới <b>${escHtml(vnPaidResult.email)}</b> (kiểm tra thêm hộp thư Spam/Quảng cáo nếu chưa thấy).</div>`
              : `<div class="wt-vm-msg" style="margin-top:8px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);color:#fde68a;">💡 Hãy bấm <b>Sao chép</b> để lưu lại mã VIP Key ở trên (email tới <b>${escHtml(vnPaidResult.email || "bạn")}</b> chưa gửi tự động được ở phiên này).</div>`;
          return `
            <div class="wt-vn-card" style="border-color:#10b981;background:rgba(6,78,59,0.28);">
              <div style="font-size:15px;font-weight:800;color:#6ee7b7;">🎉 Thanh Toán Thành Công · VIP Đã Kích Hoạt!</div>
              <p style="font-size:12.5px;color:#d1fae5;margin-top:6px;">
                Tài khoản VIP Trọn Đời đã được tự động bật trên trình duyệt này (200 câu AI/ngày + 438+ thẻ QCVN/EPA + 50 lượt Process Builder/ngày). Hãy lưu lại mã bên dưới nếu bạn muốn dùng thêm trên thiết bị khác (tối đa 3 thiết bị):
              </p>
              <div class="wt-vn-row" style="margin-top:8px;">
                <span class="wt-vn-lbl">Mã VIP Key của bạn</span>
                <span class="wt-vn-val">
                  <code style="color:#fde68a;font-size:13px;">${escHtml(vnPaidResult.pro_key)}</code>
                  <button type="button" class="wt-copy-btn" data-copy="${escHtml(vnPaidResult.pro_key)}">Sao chép</button>
                </span>
              </div>
              ${emailNote}
              <div class="wt-vm-actions">
                <button class="wt-vm-primary" id="wt-vn-open-builder" type="button" style="margin-top:0;flex:1;">⚡ Mở Process Builder →</button>
                <button class="wt-vm-sec" id="wt-vn-back" type="button">Quay lại</button>
              </div>
            </div>
          `;
        }
        if (vnOrder) {
          const amtText = Number(vnOrder.amount_vnd || VN_PRICE_VND).toLocaleString("vi-VN") + "đ";
          const qrQuick = vnOrder.qr_code
            ? `https://quickchart.io/qr?size=240&margin=1&ecLevel=M&text=${encodeURIComponent(vnOrder.qr_code)}`
            : "";
          const qrVietQr =
            vnOrder.bin && vnOrder.account_number
              ? `https://img.vietqr.io/image/${encodeURIComponent(vnOrder.bin)}-${encodeURIComponent(vnOrder.account_number)}-compact2.png?amount=${encodeURIComponent(vnOrder.amount_vnd || VN_PRICE_VND)}&addInfo=${encodeURIComponent(vnOrder.description || "")}&accountName=${encodeURIComponent(vnOrder.account_name || "")}`
              : "";
          const imgSrc = qrQuick || qrVietQr;
          return `
            <div class="wt-vn-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="color:#fde68a;font-size:14px;">Quét Mã VietQR PayOS · ${amtText}</strong>
                <button type="button" class="wt-copy-btn" id="wt-vn-back">← Đổi phương thức</button>
              </div>
              <div class="wt-vn-grid">
                <div class="wt-vn-qr">
                  ${
                    imgSrc
                      ? `<img src="${imgSrc}" ${qrQuick && qrVietQr ? `onerror="this.onerror=null;this.src='${qrVietQr}'"` : ""} alt="VietQR PayOS" />`
                      : `<div style="padding:20px;color:#0f172a;font-size:12px;">Bấm nút Mở Cổng PayOS bên dưới để quét QR</div>`
                  }
                  <div style="font-size:11px;color:#334155;font-weight:700;margin-top:4px;">Hỗ trợ mọi app Ngân hàng &amp; MoMo</div>
                </div>
                <div>
                  ${vnOrder.account_number ? `<div class="wt-vn-row"><span class="wt-vn-lbl">Số tài khoản (PayOS)</span><span class="wt-vn-val"><code>${escHtml(vnOrder.account_number)}</code><button type="button" class="wt-copy-btn" data-copy="${escHtml(vnOrder.account_number)}">Copy</button></span></div>` : ""}
                  ${vnOrder.account_name ? `<div class="wt-vn-row"><span class="wt-vn-lbl">Chủ tài khoản</span><span class="wt-vn-val">${escHtml(vnOrder.account_name)}</span></div>` : ""}
                  <div class="wt-vn-row"><span class="wt-vn-lbl">Số tiền</span><span class="wt-vn-val" style="color:#34d399;">${amtText}</span></div>
                  <div class="wt-vn-row"><span class="wt-vn-lbl">Nội dung CK</span><span class="wt-vn-val"><code style="color:#fbbf24;">${escHtml(vnOrder.description)}</code><button type="button" class="wt-copy-btn" data-copy="${escHtml(vnOrder.description)}">Copy</button></span></div>
                </div>
              </div>
              <div class="wt-vm-msg ok" style="margin-top:10px;">
                ⏳ Đang tự động chờ xác nhận từ PayOS (hệ thống tự mở VIP ngay sau 3–5 giây kể từ lúc chuyển khoản xong).
              </div>
              ${vnErrorMsg ? `<div class="wt-vm-msg err">${escHtml(vnErrorMsg)}</div>` : ""}
              <div class="wt-vm-actions">
                ${
                  vnOrder.checkout_url
                    ? `<a class="wt-vm-primary gold" href="${escHtml(vnOrder.checkout_url)}" target="_blank" rel="noopener" style="flex:1;margin-top:0;text-align:center;text-decoration:none;">🔗 Mở Trang PayOS ↗</a>`
                    : ""
                }
                <button class="wt-vm-sec" id="wt-vn-check-now" type="button">🔄 Kiểm tra ngay</button>
                <button class="wt-vm-sec" id="wt-vn-reset" type="button">Tạo đơn mới</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="wt-vn-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="color:#fde68a;font-size:14.5px;">🇻🇳 Thanh Toán VietQR Ngân Hàng VN (249.000đ Trọn Đời)</strong>
              <button type="button" class="wt-copy-btn" id="wt-vn-back">← Quay lại</button>
            </div>
            <p style="font-size:12.5px;color:#9dc2de;margin-top:6px;">
              Chuyển khoản qua QR Ngân hàng / MoMo qua cổng <b>PayOS</b>. Hệ thống tự động cấp VIP Key &amp; kích hoạt trong <b>3–5 giây</b> (không cần thẻ Visa).
            </p>
            <form id="wt-vn-order-form">
              <div class="wt-vm-field">
                <label for="wt-vn-email">Email nhận biên lai &amp; mã VIP Key (tự động gửi sau thanh toán)</label>
                <input id="wt-vn-email" type="email" required placeholder="ky.su@example.com" value="${escHtml(savedEmail)}" />
              </div>
              <button class="wt-vm-primary gold" id="wt-vn-create-btn" type="submit" ${vnBusy ? "disabled" : ""}>
                ${vnBusy ? "Đang tạo mã QR PayOS..." : "Tạo Mã QR Thanh Toán (249.000đ) →"}
              </button>
            </form>
            ${vnErrorMsg ? `<div class="wt-vm-msg err">${escHtml(vnErrorMsg)}</div>` : ""}
          </div>
        `;
      }

      modal.innerHTML = `
        <div class="wt-vm-head">
          <div>
            <h2 id="wt-vm-title">${s.modalTitle}</h2>
            <p>${s.modalSub}</p>
          </div>
          <button class="wt-vm-close" type="button" aria-label="Close">×</button>
        </div>
        <div class="wt-vm-tabs">
          <button class="wt-vm-tab ${activeTab === "lead" ? "active" : ""}" data-tab="lead" type="button">${s.tabLead}</button>
          <button class="wt-vm-tab ${activeTab === "vip" ? "active" : ""}" data-tab="vip" type="button">${s.tabVip}</button>
          <button class="wt-vm-tab ${activeTab === "key" ? "active" : ""}" data-tab="key" type="button">${s.tabKey}</button>
        </div>
        <div class="wt-vm-body">
          <section class="wt-vm-panel ${activeTab === "lead" ? "active" : ""}" data-panel="lead">
            <p>${s.leadIntro.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")}</p>
            <form id="wt-lead-form">
              <div class="wt-vm-field">
                <label for="wt-lead-email">${s.emailLabel}</label>
                <input id="wt-lead-email" type="email" required placeholder="${s.emailPlaceholder}" value="${savedEmail.replace(/"/g, "&quot;")}" />
              </div>
              <div class="wt-vm-field">
                <label for="wt-lead-interest">${s.interestLabel}</label>
                <select id="wt-lead-interest">
                  ${s.interests
                    .map(([val, lbl]) => `<option value="${val}" ${val === savedInt ? "selected" : ""}>${lbl}</option>`)
                    .join("")}
                </select>
              </div>
              ${
                langNow === "vi"
                  ? `<div class="wt-vm-field">
                <label for="wt-lead-lang">${s.langPrefLabel}</label>
                <select id="wt-lead-lang">
                  <option value="vi" selected>Tiếng Việt (TCVN / QCVN)</option>
                  <option value="en">English (Imperial + Metric)</option>
                </select>
              </div>`
                  : ""
              }
              <button class="wt-vm-primary" id="wt-lead-submit" type="submit">${s.leadSubmit}</button>
            </form>
            <div class="wt-vm-msg ${savedEmail ? "ok" : ""}" id="wt-lead-status">
              ${savedEmail ? `<div>${s.leadSuccess}</div>${renderMapLinksHtml(s, langNow)}` : ""}
            </div>
          </section>

          <section class="wt-vm-panel ${activeTab === "vip" ? "active" : ""}" data-panel="vip">
            ${
              vnCheckoutMode
                ? renderVnCheckoutHtml()
                : `
            <strong>${s.vipHeadline}</strong>
            <table class="wt-cmp-table">
              <thead>
                <tr><th></th><th>${s.vipFreeCol}</th><th>${s.vipProCol}</th></tr>
              </thead>
              <tbody>
                ${s.vipRows.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
              </tbody>
            </table>
            ${
              s.vipRoadmapTitle && Array.isArray(s.vipRoadmapItems)
                ? `<div class="wt-roadmap-box">
                    <div class="wt-roadmap-title">${s.vipRoadmapTitle}</div>
                    <ul>${s.vipRoadmapItems.map((it) => `<li>${it}</li>`).join("")}</ul>
                    ${s.vipRoadmapNote ? `<div class="wt-roadmap-note">${s.vipRoadmapNote}</div>` : ""}
                  </div>`
                : ""
            }
            <div class="wt-vm-actions">
              ${(() => {
                const playMode = isPlayStoreMode();
                const playApi = getPlayBillingApi();
                if (playMode && playApi) {
                  ensurePlayProductsLoaded();
                  const lifeProd = playProducts.find((p) => p.productId === "watertech_vip_lifetime");
                  const annProd = playProducts.find((p) => p.productId === "watertech_pro_annual");
                  const lifePrice = lifeProd && lifeProd.formattedPrice ? ` (${escHtml(lifeProd.formattedPrice)})` : "";
                  const annBtnHtml = annProd && annProd.formattedPrice
                    ? `<button class="wt-vm-sec" id="wt-play-buy-annual-btn" type="button" ${playBusy ? "disabled" : ""} style="flex:1 1 100%;">📅 ${escHtml(annProd.name || "Pro Annual")} (${escHtml(annProd.formattedPrice)})</button>`
                    : "";
                  const statusHtml = playStatusMsg
                    ? `<div class="wt-vm-msg ${playStatusOk ? "ok" : "err"}" id="wt-play-status" style="flex:1 1 100%;margin-top:4px;">
                        <div>${escHtml(playStatusMsg)}</div>
                        ${playPaidKey ? `<div style="margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><code style="color:#fde68a;font-size:13px;">${escHtml(playPaidKey)}</code><button type="button" class="wt-copy-btn" data-copy="${escHtml(playPaidKey)}">Copy</button></div>` : ""}
                      </div>`
                    : "";
                  return `
                    <button class="wt-vm-primary gold" id="wt-play-buy-btn" type="button" ${playBusy ? "disabled" : ""} style="margin-top:0;flex:1 1 100%;">${playBusy ? escHtml(s.playLoading) : `${escHtml(s.playBuyBtn)}${lifePrice}`}</button>
                    ${annBtnHtml}
                    <button class="wt-vm-sec" id="wt-play-restore-btn" type="button" ${playBusy ? "disabled" : ""}>${escHtml(s.playRestoreBtn)}</button>
                    ${statusHtml}
                    <div style="flex:1 1 100%;font-size:11.5px;color:#8fb1cc;margin-top:2px;">🔒 ${escHtml(s.playNote)}</div>
                  `;
                }
                if (playMode) {
                  return "";
                }
                return `
                  ${langNow === "vi" ? `<button class="wt-vm-primary gold" id="wt-vip-buy-vn-btn" type="button" style="margin-top:0;">${s.vipBuyVnBtn}</button>` : ""}
                  ${GUMROAD_URL ? `<a class="${langNow === "vi" ? "wt-vm-sec" : "wt-vm-primary gold"}" id="wt-vip-buy-btn" href="${GUMROAD_URL}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;${langNow === "vi" ? "flex:1 1 100%;" : ""}">${s.vipBuyBtn}</a>` : ""}
                `;
              })()}
              <button class="wt-vm-sec" id="wt-vip-join-btn" type="button">${s.vipJoinBtn}</button>
              <button class="wt-vm-sec" id="wt-vip-open-builder" type="button">⚡ Process Builder →</button>
              <button class="wt-vm-sec" id="wt-vip-goto-key" type="button">${s.vipHaveKeyBtn}</button>
            </div>
            `
            }
          </section>

          <section class="wt-vm-panel ${activeTab === "key" ? "active" : ""}" data-panel="key">
            <form id="wt-key-form">
              <div class="wt-vm-field">
                <label for="wt-pro-key-input">${s.keyLabel}</label>
                <input id="wt-pro-key-input" type="text" placeholder="${s.keyPlaceholder}" value="${(savedKey || pendingLimitKey).replace(/"/g, "&quot;")}" autocomplete="off" />
              </div>
              <p style="font-size:12px;color:#8fb1cc;margin-top:6px;">${s.keyHint}</p>
              <div class="wt-vm-actions">
                <button class="wt-vm-primary gold" style="flex:1;margin-top:0;" id="wt-key-activate-btn" type="submit">${s.keyActivate}</button>
                ${
                  savedKey
                    ? `<button class="wt-vm-sec" id="wt-key-remove-btn" type="button">${s.keyRemove}</button>`
                    : ""
                }
              </div>
            </form>
            <div class="wt-vm-msg ${savedKey ? "ok" : ""}" id="wt-key-status">
              ${savedKey ? s.keySuccess : ""}
            </div>
            ${(() => {
              const isLimit = Boolean(pendingLimitKey && !savedKey);
              const devList = activeDevices.length
                ? activeDevices
                : savedKey
                  ? [{ id: getDeviceId(), label: getDeviceLabel(), last_seen: "" }]
                  : [];
              if (!devList.length && !isLimit) return "";
              const meId = getDeviceId();
              return `<div class="wt-dev-box ${isLimit ? "limit" : ""}" id="wt-key-devices-box">
                <div class="wt-dev-head">
                  <span>📱 ${escHtml(s.devTitle)}</span>
                  <span class="wt-dev-badge">${devList.length}/${maxVipDevices}</span>
                </div>
                ${isLimit ? `<div class="wt-dev-warn">⚠️ ${escHtml(s.devLimitWarn)}</div>` : ""}
                <div class="wt-dev-list">
                  ${devList
                    .map((dev) => {
                      const isMe = dev.id === meId;
                      const seenStr = dev.last_seen
                        ? ` · ${escHtml(String(dev.last_seen).slice(0, 16).replace("T", " "))}`
                        : "";
                      return `<div class="wt-dev-row">
                        <div class="wt-dev-meta">
                          <div class="wt-dev-name">
                            <span>${escHtml(dev.label || `Device #${dev.id.slice(-6)}`)}</span>
                            ${isMe ? `<span class="wt-dev-this">${escHtml(s.devThis)}</span>` : ""}
                          </div>
                          <div class="wt-dev-sub">ID: ${escHtml(dev.id.slice(0, 8))}…${seenStr}</div>
                        </div>
                        <button type="button" class="wt-dev-del" data-dev-id="${escHtml(dev.id)}">🗑️ ${escHtml(s.devRemove)}</button>
                      </div>`;
                    })
                    .join("")}
                </div>
                <div class="wt-dev-tip">💡 ${escHtml(s.devSlotTip)}</div>
              </div>`;
            })()}
          </section>
        </div>
      `;

      modal.querySelector(".wt-vm-close").addEventListener("click", closeModal);
      modal.querySelectorAll(".wt-vm-tab").forEach((tb) => {
        tb.addEventListener("click", () => {
          activeTab = tb.dataset.tab;
          renderModal();
        });
      });

      const leadForm = modal.querySelector("#wt-lead-form");
      leadForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = (modal.querySelector("#wt-lead-email").value || "").trim();
        const interest = modal.querySelector("#wt-lead-interest").value;
        const langEl = modal.querySelector("#wt-lead-lang");
        const prefLang = langEl ? langEl.value : langNow;
        const statusEl = modal.querySelector("#wt-lead-status");
        const submitBtn = modal.querySelector("#wt-lead-submit");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          statusEl.className = "wt-vm-msg err";
          statusEl.textContent = s.invalidEmail;
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = s.leadSending;

        localStorage.setItem(LEAD_EMAIL_STORAGE, email);
        localStorage.setItem(LEAD_INTEREST_STORAGE, interest);
        trackEvent(`lead-${interest}`);

        try {
          await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "waitlist",
              email,
              interest,
              lang: prefLang,
              ref: getRef(),
              page: location.pathname.split("/").pop() || "index.html",
            }),
          });
        } catch (_) {
          // Non-blocking: formula map unlocks immediately even offline / before Worker update
        }

        submitBtn.disabled = false;
        submitBtn.textContent = s.leadSubmit;
        statusEl.className = "wt-vm-msg ok";
        statusEl.innerHTML = `<div>${s.leadSuccess}</div>${renderMapLinksHtml(s, langNow)}`;
      });

      const buyVnBtn = modal.querySelector("#wt-vip-buy-vn-btn");
      if (buyVnBtn) {
        buyVnBtn.addEventListener("click", () => {
          trackEvent("vip-vn-open");
          vnCheckoutMode = true;
          vnErrorMsg = "";
          renderModal();
          startVnPoll();
        });
      }
      const vnBackBtn = modal.querySelector("#wt-vn-back");
      if (vnBackBtn) {
        vnBackBtn.addEventListener("click", () => {
          stopVnPoll();
          vnCheckoutMode = false;
          vnPaidResult = null;
          vnErrorMsg = "";
          renderModal();
        });
      }
      const vnOrderForm = modal.querySelector("#wt-vn-order-form");
      if (vnOrderForm) {
        vnOrderForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const email = (modal.querySelector("#wt-vn-email").value || "").trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            vnErrorMsg = s.invalidEmail;
            renderModal();
            return;
          }
          localStorage.setItem(LEAD_EMAIL_STORAGE, email);
          vnBusy = true;
          vnErrorMsg = "";
          renderModal();
          try {
            const r = await fetch(ENDPOINT, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "vn_create_order",
                email,
                ref: getRef(),
                lang: langNow,
              }),
            });
            const d = await r.json().catch(() => ({}));
            if (d && d.ok && d.order_code) {
              saveVnOrder({ ...d, email });
              trackEvent("vip-vn-qr-created");
            } else if (d && d.not_configured) {
              vnErrorMsg = "Cổng VietQR PayOS đang hoàn tất cấu hình — bạn có thể thanh toán tạm bằng nút Gumroad ($12) hoặc quay lại sau ít phút.";
            } else {
              vnErrorMsg = d?.error || "Không thể khởi tạo mã QR lúc này. Vui lòng thử lại.";
            }
          } catch (_) {
            vnErrorMsg = "Mất kết nối tới máy chủ tạo đơn. Vui lòng thử lại.";
          }
          vnBusy = false;
          renderModal();
          if (getSavedVnOrder()) startVnPoll();
        });
      }
      const vnCheckBtn = modal.querySelector("#wt-vn-check-now");
      if (vnCheckBtn) {
        vnCheckBtn.addEventListener("click", () => {
          vnCheckBtn.disabled = true;
          vnCheckBtn.textContent = "Đang kiểm tra...";
          pollVnOrderStatus(false);
        });
      }
      const vnResetBtn = modal.querySelector("#wt-vn-reset");
      if (vnResetBtn) {
        vnResetBtn.addEventListener("click", () => {
          stopVnPoll();
          saveVnOrder(null);
          vnErrorMsg = "";
          renderModal();
        });
      }
      const vnOpenBld = modal.querySelector("#wt-vn-open-builder");
      if (vnOpenBld) {
        vnOpenBld.addEventListener("click", openProcessBuilder);
      }
      modal.querySelectorAll(".wt-copy-btn[data-copy]").forEach((cb) => {
        cb.addEventListener("click", () => {
          const val = cb.dataset.copy || "";
          if (navigator.clipboard && val) {
            navigator.clipboard.writeText(val).catch(() => {});
            const prev = cb.textContent;
            cb.textContent = "Đã chép ✓";
            setTimeout(() => {
              cb.textContent = prev;
            }, 1400);
          }
        });
      });
      const buyBtn = modal.querySelector("#wt-vip-buy-btn");
      if (buyBtn) {
        buyBtn.addEventListener("click", () => trackEvent("vip-buy-click"));
      }
      const playBuyBtn = modal.querySelector("#wt-play-buy-btn");
      if (playBuyBtn) {
        playBuyBtn.addEventListener("click", () => handlePlayPurchaseClick("watertech_vip_lifetime", "inapp"));
      }
      const playAnnualBtn = modal.querySelector("#wt-play-buy-annual-btn");
      if (playAnnualBtn) {
        playAnnualBtn.addEventListener("click", () => handlePlayPurchaseClick("watertech_pro_annual", "subs"));
      }
      const playRestoreBtn = modal.querySelector("#wt-play-restore-btn");
      if (playRestoreBtn) {
        playRestoreBtn.addEventListener("click", () => handlePlayRestoreClick());
      }
      const joinBtn = modal.querySelector("#wt-vip-join-btn");
      if (joinBtn) {
        joinBtn.addEventListener("click", () => {
          activeTab = "lead";
          renderModal();
        });
      }
      const bldBtn = modal.querySelector("#wt-vip-open-builder");
      if (bldBtn) {
        bldBtn.addEventListener("click", openProcessBuilder);
      }
      const gotoKeyBtn = modal.querySelector("#wt-vip-goto-key");
      if (gotoKeyBtn) {
        gotoKeyBtn.addEventListener("click", () => {
          activeTab = "key";
          renderModal();
        });
      }

      const keyForm = modal.querySelector("#wt-key-form");
      keyForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const rawKey = (modal.querySelector("#wt-pro-key-input").value || "").trim();
        const statusEl = modal.querySelector("#wt-key-status");
        const actBtn = modal.querySelector("#wt-key-activate-btn");
        if (!rawKey || rawKey.length < 6) {
          statusEl.className = "wt-vm-msg err";
          statusEl.textContent = s.keyEmpty;
          return;
        }
        actBtn.disabled = true;
        actBtn.textContent = s.keyVerifying;

        let verified = false;
        let msg = s.keySuccess;
        let plan = "";
        let hitLimit = false;
        try {
          const r = await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "verify_key",
              pro_key: rawKey,
              device_id: getDeviceId(),
              device_label: getDeviceLabel(),
            }),
          });
          const d = await r.json().catch(() => ({}));
          if (Number(d && d.max_devices) > 0) maxVipDevices = Number(d.max_devices);
          if (Array.isArray(d && d.devices)) {
            activeDevices = normalizeDevices(d.devices);
          }
          if (r.ok && d && d.valid === true) {
            verified = true;
            plan = d.plan || "";
            pendingLimitKey = "";
            if (!activeDevices.length) {
              activeDevices = [{ id: getDeviceId(), label: getDeviceLabel(), last_seen: "" }];
            }
          } else {
            verified = false;
            hitLimit = isDeviceLimitResp(r.status, d);
            pendingLimitKey = hitLimit ? rawKey : "";
            msg = hitLimit ? s.devLimitWarn : (d && d.error) || "Invalid or expired VIP Key.";
          }
        } catch (_) {
          verified = false;
          msg = getLang() === "vi"
            ? "Không thể kết nối máy chủ xác thực VIP Key. Vui lòng kiểm tra mạng và thử lại."
            : "Could not reach VIP Key verification server. Please check your connection and try again.";
        }

        actBtn.disabled = false;
        actBtn.textContent = s.keyActivate;

        if (!verified) {
          if (hitLimit) {
            renderModal();
            const st2 = modal.querySelector("#wt-key-status");
            if (st2) {
              st2.className = "wt-vm-msg err";
              st2.textContent = msg;
            }
          } else {
            statusEl.className = "wt-vm-msg err";
            statusEl.textContent = msg;
          }
          return;
        }

        saveOfflineVipGrace(rawKey);
        activateProKeyLocally(rawKey, plan);
        renderModal();
      });

      const doLocalLogout = async (keyToRelease) => {
        if (keyToRelease) {
          await releaseDeviceSlot(keyToRelease, getDeviceId());
        }
        verifiedKey = "";
        pendingLimitKey = "";
        activeDevices = [];
        localStorage.removeItem(KEY_STORAGE);
        localStorage.removeItem(PLAN_STORAGE);
        clearOfflineVipCaches();
        syncTopBtn();
        renderStrip();
        renderModal();
        const st = modal.querySelector("#wt-key-status");
        if (st) {
          st.className = "wt-vm-msg ok";
          st.textContent = s.keyRemoved;
        }
        window.dispatchEvent(new CustomEvent("watertech:vipchange", { detail: { active: false, verified: false } }));
      };

      const rmBtn = modal.querySelector("#wt-key-remove-btn");
      if (rmBtn) {
        rmBtn.addEventListener("click", async () => {
          rmBtn.disabled = true;
          await doLocalLogout(savedKey);
        });
      }

      modal.querySelectorAll(".wt-dev-del[data-dev-id]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const targetId = btn.dataset.devId || "";
          const keyForRelease = savedKey || pendingLimitKey || (modal.querySelector("#wt-pro-key-input")?.value || "").trim();
          if (!targetId || !keyForRelease) return;
          btn.disabled = true;
          if (targetId === getDeviceId()) {
            await doLocalLogout(keyForRelease);
            return;
          }
          const res = await releaseDeviceSlot(keyForRelease, targetId);
          if (res.ok) {
            if (pendingLimitKey) {
              // Auto-retry activating this device immediately now that 1 slot was freed!
              const retryKey = pendingLimitKey;
              try {
                const r = await fetch(ENDPOINT, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    action: "verify_key",
                    pro_key: retryKey,
                    device_id: getDeviceId(),
                    device_label: getDeviceLabel(),
                  }),
                });
                const d = await r.json().catch(() => ({}));
                if (Array.isArray(d && d.devices)) activeDevices = normalizeDevices(d.devices);
                if (r.ok && d && d.valid === true) {
                  pendingLimitKey = "";
                  activateProKeyLocally(retryKey, d.plan || "");
                  renderModal();
                  return;
                }
              } catch (_) {}
            }
            renderModal();
            const st = modal.querySelector("#wt-key-status");
            if (st) {
              st.className = "wt-vm-msg ok";
              st.textContent =
                getLang() === "vi"
                  ? "Đã xóa thiết bị cũ & giải phóng 1 slot!"
                  : "Removed old device & freed 1 slot!";
            }
          } else {
            btn.disabled = false;
            const st = modal.querySelector("#wt-key-status");
            if (st) {
              st.className = "wt-vm-msg err";
              st.textContent =
                res.error ||
                (getLang() === "vi"
                  ? "Máy chủ chưa bật xóa thiết bị từ xa — hãy bấm 'Đăng xuất & nhả slot' trên máy cũ hoặc cập nhật Worker."
                  : "Remote device removal is unavailable on the server — log out on the old device or update the Worker.");
            }
          }
        });
      });
    }

    function openModal(tab) {
      activeTab = ["lead", "vip", "key"].includes(tab) ? tab : "vip";
      renderModal();
      backdrop.classList.add("open");
      trackEvent(`vip-open-${activeTab}`);
      if (activeTab === "vip" && vnCheckoutMode && getSavedVnOrder()) {
        startVnPoll();
      } else if (activeTab === "key" && getProKey() && activeDevices.length <= 1) {
        verifyActiveKey(true);
      }
    }

    function closeModal() {
      stopVnPoll();
      backdrop.classList.remove("open");
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });
    window.addEventListener("focus", () => {
      if (vnCheckoutMode && backdrop.classList.contains("open") && getSavedVnOrder()) {
        pollVnOrderStatus(true);
      }
    });

    const topBtn = document.getElementById("topbar-vip-btn");
    if (topBtn) {
      topBtn.addEventListener("click", () => openModal(isProActive() ? "key" : "vip"));
    }

    window.addEventListener("watertech:langchange", () => {
      syncTopBtn();
      renderStrip();
      if (backdrop.classList.contains("open")) renderModal();
    });

    window.WaterTechVIP = {
      openModal,
      closeModal,
      getProKey,
      isProActive,
      isVerifiedPro,
      verifyActiveKey,
      releaseDeviceSlot,
      getDeviceLabel,
      getRef,
      trackEvent,
    };

    syncTopBtn();
    renderStrip();
    if (getProKey()) {
      verifyActiveKey(true);
    }

    const urlParams = new URLSearchParams(location.search);
    const vipParam = urlParams.get("vip");
    if (vipParam && vipParam.toLowerCase() === "payos") {
      vnCheckoutMode = true;
      if (urlParams.get("status") === "cancel") {
        vnErrorMsg = "Bạn đã hủy trên trang PayOS. Bạn vẫn có thể quét lại mã QR bên dưới hoặc tạo đơn mới.";
      }
      openModal("vip");
      pollVnOrderStatus(true);
    } else if (vipParam && ["lead", "vip", "key"].includes(vipParam.toLowerCase())) {
      openModal(vipParam.toLowerCase());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
