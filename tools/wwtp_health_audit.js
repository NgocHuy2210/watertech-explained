/**
 * WaterTech Explained — 60-Second WWTP Health Audit & Non-Demolition Retrofit Estimator
 * 100% client-side steady-state engineering engine (Metcalf & Eddy 5th Ed / WEF MOP 8).
 * Native 6-language support (EN / VI / ES / JA / ZH / AR RTL) with strict QCVN = VI-only isolation.
 */
(function () {
  "use strict";

  const SUPPORTED = ["en", "vi", "es", "ja", "zh", "ar"];
  const FONT_URLS = {
    ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;800&display=swap",
    zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700;800&display=swap",
    ar: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@500;700;800&display=swap"
  };

  const I18N = {
    en: {
      back_tools: "← All 30 Calculators", nav_guides: "📘 29 Playbooks", nav_study: "🎓 Free Study Pack",
      nav_theme: "🌓 Theme", nav_builder: "⚡ Process Builder",
      crumb_home: "Home", crumb_tools: "Engineering Calculators", crumb_cur: "60-Second WWTP Health Audit",
      hero_badge: "● FREE 60-SECOND ENGINEERING AUDIT · 6 LANGUAGES · 2-PAGE A4 PDF REPORT",
      hero_h1: "60-Second WWTP Health Audit & Non-Demolition Retrofit Estimator",
      hero_sub: "Enter your existing plant flow, influent load, aeration volume, clarifier area, SVI, and blower airflow. Get an instant 0–100 Health Score across 8 Metcalf & Eddy / WEF MOP 8 checks plus 3 sized drop-in retrofits (IFAS/MBBR, 60° Lamella & Pre-Anoxic MLE) — 100% client-side, zero upload.",
      in_h2: "⚙️ Existing Plant Parameters & Quick Scenarios",
      pre_overloaded: "🚨 Overloaded Municipal CAS", pre_soft: "⚠️ Soft-Water pH Crash", pre_balanced: "✅ Balanced BNR Plant",
      in_legend: "Plant Flow, Influent Load & Existing Basins",
      f_flow_si: "Average Flow Q (m³/d)", f_flow_us: "Average Flow Q (MGD)", h_flow: "Design or current average daily flow",
      f_pf: "Peak Hydraulic Factor (PF)", h_pf: "Typical 1.5–2.5× Q_avg",
      f_bod: "Influent BOD₅ (mg/L)", f_nh4: "Influent NH₄⁺-N (mg/L)", f_alk: "Influent Alkalinity (mg/L CaCO₃)",
      f_temp: "Min Wastewater Temp (°C)", f_vaer: "Aeration Tank Volume V (m³)", h_vaer: "Total active aerobic basin volume",
      f_aclar: "Clarifier Surface Area A (m²)", h_aclar: "Total secondary clarifier plan area",
      f_mlss: "Operating MLSS (mg/L)", f_sv30: "SV30 Settled Volume (mL/L)",
      f_blower: "Installed Blower Airflow (Nm³/h)", h_blower: "Active duty blower capacity @ 4.5 m depth",
      f_anoxic: "Existing Pre-Anoxic Zone?", opt_anox_no: "No — Aerobic Only (CAS)", opt_anox_yes: "Yes — Anoxic MLE / A²O (IR ≥ 200%)",
      f_std: "Target Discharge / Reuse Standard",
      opt_epa: "US EPA Secondary + Ammonia Control (BOD 30 · TSS 30 · NH₄ < 5 mg/L)",
      opt_eu: "EU UWWTD Sensitive Area BNR (BOD 25 · TN < 10 · TP < 1 mg/L)",
      opt_reuse: "CA Title 22 / Industrial Water Reuse (BOD < 10 · TSS < 5 · NH₄ < 2 mg/L)",
      btn_run: "⚡ Re-Run 60s Audit", btn_print: "🖨️ Print / Save 2-Page A4 PDF", btn_copy: "📋 Copy Audit Summary", btn_copied: "✓ Audit Copied!",
      out_h2: "🩺 Live Plant Health Score & 8 Bottleneck Checks",
      ret_h2: "🏗️ 3 Auto-Sized Non-Demolition Retrofit Proposals (Inside Existing Concrete)",
      ret_sub: "Ranked automatically against your plant's red/amber bottlenecks so you avoid excavating new tanks where drop-in upgrades deliver higher ROI.",
      ret_cta_builder: "⚡ Export Full CAD & BOQ →",
      disclaimer: "Engineering screening estimate based on Metcalf & Eddy 5th Ed. & WEF MOP 8 steady-state mass balances. Always verify Hydraulic Grade Line (HGL), structural basin integrity, and Jar Test / pilot data prior to final construction drawings.",
      cta_h3: "🎬 Verify Every Bottleneck Live at 60fps & Generate 8-Sheet CAD Drawings",
      cta_p: "Launch our Multi-Objective Process Builder for Option A/B/C CAPEX+OPEX comparison + AutoCAD .DXF export, or study free with 30 simulators & 200 exam questions.",
      cta_b1: "⚡ Open Process Builder", cta_b2: "🧪 30 Interactive Labs", cta_b3: "📘 Free 200Q Study Pack",
      foot_txt: "© 2026 WaterTech Explained · 60-Second WWTP Health Audit & Retrofit Estimator (6 Languages · 100% Client-Side)",
      foot_labs: "30 Labs Home", foot_tools: "All Calculators", foot_guides: "Playbooks", foot_study: "Study Pack", foot_privacy: "Privacy",
      st_ok: "HEALTHY", st_warn: "STRESSED", st_err: "CRITICAL",
      v_ok_t: "Plant Operating in Healthy Margin", v_ok_d: "Hydraulics, biology, alkalinity buffer, and blower capacity have solid headroom for current loads.",
      v_warn_t: "Moderate Bottlenecks — Retrofit Recommended", v_warn_d: "Key biological or hydraulic margins are tight during peak flow or cold weather. Drop-in upgrades can prevent permit exceedances.",
      v_err_t: "High Permit Violation Risk — Immediate Bottlenecks", v_err_d: "Critical overload detected in settling, nitrification, alkalinity buffer, or aeration. Prioritize the top-ranked non-demolition retrofits below.",
      p_crit: "{n} Critical", p_warn: "{n} Warning", p_pass: "{n} Healthy",
      c_hrt: "Aeration HRT", c_fm: "F/M Food-to-Microbe", c_srt: "Est. Nitrification SRT", c_svi: "Settling Index SVI",
      c_sor: "Peak Clarifier SOR", c_slr: "Peak Solids Load SLR", c_alk: "7.14 Effluent Alkalinity", c_air: "Blower Airflow vs SOTR",
      r_prio: "★ TOP PRIORITY RETROFIT", r_rec: "RECOMMENDED UPGRADE", r_opt: "OPTIMIZATION OPTION",
      r1_t: "Drop-In IFAS / MBBR Biofilm Carriers (45% Fill)",
      r1_s: "Add protected HDPE carriers (500 m²/m³) + 316L wedge-wire screens inside the existing aeration basin to double nitrifying biomass without raising clarifier MLSS.",
      r1_m1: "HDPE Media Needed", r1_m2: "Bio-Capacity Gain", r1_m3: "Screen Headloss", r1_m4: "Concrete Excavated",
      r2_t: "60° Inclined Lamella Plate Pack Inside Clarifier",
      r2_s: "Install modular 60° stainless/FRP inclined plates inside existing secondary clarifier walls to multiply projected settling area 2.8× and eliminate wet-weather TSS washout.",
      r2_m1: "Projected SOR After", r2_m2: "Effective Area Gain", r2_m3: "Min Self-Clean Angle", r2_m4: "Peak Washout Risk",
      r3_t: "Partition 25% Pre-Anoxic MLE Zone + VFD DO Loop",
      r3_s: "Convert front 25% of aeration tank with a baffle wall, mixer & 250% internal recycle pump to recover 3.57× alkalinity, cut Total N 70–80%, and trim blower kW.",
      r3_m1: "Free Alk Recovered", r3_m2: "Soda Ash Saved", r3_m3: "Blower Energy Cut", r3_m4: "Est. TN Removal",
      zero_conc: "0 m³ (Zero Dig)", risk_low: "LOW (Safe)",
      val_ok_hrt: "Target 5–10 h for municipal BNR", val_bad_hrt: "Too short (< 4.5 h) — incomplete BOD/NH₄ oxidation",
      val_ok_fm: "Balanced CAS 0.15–0.40 d⁻¹", val_bad_fm: "High F/M (> 0.45) — rapid sludge & filament risk",
      val_ok_srt: "Safe ≥ {min} d required at {t}°C", val_bad_srt: "Below {min} d nitrifier washout floor at {t}°C!",
      val_ok_svi: "Dense settling flocs (80–150 mL/g)", val_bad_svi: "Filamentous bulking (> 150 mL/g) or pin-floc (< 70)",
      val_ok_sor: "Safe ≤ 36 m³/m²·d at {pf}× peak", val_bad_sor: "Exceeds 36–40 m/d — peak TSS washout imminent!",
      val_ok_slr: "Safe ≤ 150 kg/m²·d at peak + RAS", val_bad_slr: "Exceeds 160 kg/m²·d — blanket rising over weir!",
      val_ok_alk: "Safe buffer ≥ 70 mg/L CaCO₃", val_bad_alk: "pH crash risk! Needs ~{soda} kg/d Soda Ash",
      val_ok_air: "Covers {req} Nm³/h ({kwh} kWh/m³)", val_bad_air: "Deficit vs {req} Nm³/h needed — DO starvation!"
    },
    vi: {
      back_tools: "← Tất cả 31 Công cụ tính", nav_guides: "📘 30 Cẩm nang", nav_study: "🎓 Study Pack Miễn Phí",
      nav_theme: "🌓 Giao diện", nav_builder: "⚡ Bộ Dựng Sơ Đồ",
      crumb_home: "Trang chủ", crumb_tools: "Công cụ tính kỹ thuật", crumb_cur: "Kiểm Toán Sức Khỏe Trạm XLNT 60s",
      hero_badge: "● KIỂM TOÁN TRẠM XLNT 60 GIÂY MIỄN PHÍ · 6 NGÔN NGỮ · XUẤT BÁO CÁO A4 2 TRANG",
      hero_h1: "Kiểm Toán Sức Khỏe Trạm XLNT (60 Giây) & Đề Xuất Cải Tạo Không Đập Phá",
      hero_sub: "Nhập lưu lượng, tải đầu vào, thể tích bể Aerotank, diện tích bể lắng II, SV30 và công suất máy thổi khí hiện hữu. Hệ thống tự chấm điểm 0–100 qua 8 kiểm tra thủy lực–sinh học và tính nhanh 3 gói cải tạo (IFAS/MBBR, Lamella 60° & Vách Anoxic MLE) — chạy 100% trên máy bạn.",
      in_h2: "⚙️ Thông Số Trạm Hiện Hữu & Kịch Bản Mẫu",
      pre_overloaded: "🚨 Trạm CAS Đô Thị Quá Tải", pre_soft: "⚠️ Nước Mềm Tụt pH (7.14)", pre_balanced: "✅ Trạm BNR Cân Bằng Tốt",
      in_legend: "Lưu Lượng, Ô Nhiễm Đầu Vào & Công Trình Hiện Hữu",
      f_flow_si: "Lưu lượng trung bình Q (m³/ngày)", f_flow_us: "Lưu lượng trung bình Q (MGD)", h_flow: "Lưu lượng thiết kế hoặc vận hành thực tế",
      f_pf: "Hệ số không điều hòa giờ đỉnh (PF)", h_pf: "Thường 1,5–2,5× Q_tb",
      f_bod: "BOD₅ đầu vào (mg/L)", f_nh4: "Amoni NH₄⁺-N đầu vào (mg/L)", f_alk: "Độ kiềm đầu vào (mg/L CaCO₃)",
      f_temp: "Nhiệt độ nước thấp nhất (°C)", f_vaer: "Thể tích bể Aerotank V (m³)", h_vaer: "Tổng thể tích vùng hiếu khí hiện có",
      f_aclar: "Diện tích bể lắng II A (m²)", h_aclar: "Tổng diện tích mặt thoáng bể lắng thứ cấp",
      f_mlss: "Nồng độ bùn MLSS (mg/L)", f_sv30: "SV30 sau 30 phút (mL/L)",
      f_blower: "Lưu lượng máy thổi khí hiện có (Nm³/h)", h_blower: "Tổng lưu lượng khí đang chạy ở H = 4,5 m",
      f_anoxic: "Đã có bể Thiếu khí (Anoxic) chưa?", opt_anox_no: "Chưa — Chỉ có Aerotank hiếu khí (CAS)", opt_anox_yes: "Đã có — Anoxic MLE / A²O (IR ≥ 200%)",
      f_std: "Quy chuẩn xả thải / tái sử dụng mục tiêu",
      opt_epa: "US EPA Cấp 2 + Kiểm soát Amoni (BOD 30 · TSS 30 · NH₄ < 5 mg/L)",
      opt_eu: "EU UWWTD Vùng nhạy cảm BNR (BOD 25 · TN < 10 · TP < 1 mg/L)",
      opt_reuse: "Tái sử dụng nước chuẩn Title 22 / Công nghiệp (BOD < 10 · TSS < 5)",
      btn_run: "⚡ Chạy Kiểm Toán 60s", btn_print: "🖨️ In / Lưu PDF Báo Cáo A4 (2 Trang)", btn_copy: "📋 Sao chép tóm tắt", btn_copied: "✓ Đã sao chép!",
      out_h2: "🩺 Điểm Sức Khỏe Trạm & 8 Chỉ Số Nút Thắt",
      ret_h2: "🏗️ 3 Phương Án Cải Tạo Không Đập Phá (Tự Tính Khối Lượng Trong Vỏ Bể Cũ)",
      ret_sub: "Tự động xếp hạng ưu tiên theo nút thắt đỏ/vàng của trạm nhằm tối ưu CAPEX thay vì đập xây bể bê tông mới.",
      ret_cta_builder: "⚡ Xuất CAD & BOQ Chi Tiết →",
      disclaimer: "Ước tính kiểm toán sơ bộ dựa trên cân bằng khối lượng Metcalf & Eddy 5th Ed., WEF MOP 8 và TCVN 7957:2023. Luôn kiểm tra trắc dọc thủy lực (HGL), kết cấu bể cũ và thí nghiệm Jar Test trước khi lập bản vẽ thi công.",
      cta_h3: "🎬 Kiểm Chứng Nút Thắt Bằng Mô Phỏng 60fps & Xuất 8 Bản Vẽ CAD",
      cta_p: "Mở Bộ Dựng Sơ Đồ so sánh Phương án A/B/C + xuất AutoCAD .DXF + Excel BOQ, hoặc luyện miễn phí 30 Lab và 200 câu Study Pack.",
      cta_b1: "⚡ Mở Bộ Dựng Sơ Đồ", cta_b2: "🧪 Xem 30 Mô Phỏng", cta_b3: "📘 Study Pack 200 Câu",
      foot_txt: "© 2026 WaterTech Explained · Công Cụ Kiểm Toán Sức Khỏe Trạm XLNT 60s (6 Ngôn Ngữ · 100% Client-Side)",
      foot_labs: "30 Mô Phỏng", foot_tools: "Tất cả Công cụ", foot_guides: "Cẩm nang", foot_study: "Study Pack", foot_privacy: "Bảo mật",
      st_ok: "ỔN ĐỊNH", st_warn: "CĂNG TẢI", st_err: "NGUY CẤP",
      v_ok_t: "Trạm Đang Vận Hành Trong Ngưỡng An Toàn", v_ok_d: "Thủy lực, sinh học, đệm kiềm và máy thổi khí đều còn biên dự phòng tốt cho tải hiện tại.",
      v_warn_t: "Xuất Hiện Nút Thắt — Nên Lên Kế Hoạch Cải Tạo", v_warn_d: "Một số chỉ tiêu sát trần vào giờ đỉnh hoặc mùa lạnh. Các gói nâng cấp lắp đặt nhanh giúp chặn nguy cơ vượt chuẩn.",
      v_err_t: "Nguy Cơ Vượt Chuẩn Cao — Quá Tải Nghiêm Trọng", v_err_d: "Phát hiện nút thắt nghiêm trọng ở bể lắng, Nitrat hóa, độ kiềm 7.14 hoặc thiếu khí. Ưu tiên triển khai gói cải tạo số 1 bên dưới.",
      p_crit: "{n} Nguy cấp", p_warn: "{n} Cảnh báo", p_pass: "{n} Đạt chuẩn",
      c_hrt: "Thời gian lưu HRT", c_fm: "Tỷ lệ tải F/M", c_srt: "Tuổi bùn SRT ước tính", c_svi: "Chỉ số lắng SVI",
      c_sor: "Tải bề mặt đỉnh SOR", c_slr: "Tải bùn đỉnh SLR", c_alk: "Độ kiềm đầu ra (7.14)", c_air: "Lưu lượng khí vs SOTR",
      r_prio: "★ ƯU TIÊN TRIỂN KHAI #1", r_rec: "ĐỀ XUẤT NÂNG CẤP", r_opt: "TÙY CHỌN TỐI ƯU OPEX",
      r1_t: "Bổ Sung Giá Thể IFAS / MBBR (Độ Đầy 45%)",
      r1_s: "Thả giá thể HDPE (500 m²/m³) + lắp lưới chắn inox 316L ngay trong bể Aerotank hiện hữu để nhân đôi sinh khối Nitrat hóa mà không tăng tải bùn cho bể lắng II.",
      r1_m1: "Khối lượng giá thể", r1_m2: "Tăng tải sinh học", r1_m3: "Tổn thất qua lưới", r1_m4: "Đập phá bê tông",
      r2_t: "Lắp Khối Tấm Lắng Lamella 60° Trong Bể Lắng II",
      r2_s: "Lắp đặt cụm tấm lắng nghiêng 60° (Inox/FRP) bên trong thành bể lắng hiện hữu giúp nhân diện tích lắng hữu hiệu gấp 2,8 lần và chặn trôi TSS giờ cao điểm.",
      r2_m1: "SOR sau cải tạo", r2_m2: "Tăng diện tích A_eff", r2_m3: "Góc tự trượt bùn", r2_m4: "Rủi ro trôi bùn đỉnh",
      r3_t: "Ngăn 25% Vùng Anoxic MLE + VFD Điều Khiển DO",
      r3_s: "Xây vách ngăn 25% đầu bể Aerotank + lắp khuấy chìm & bơm tuần hoàn nội bộ 250% để hồi miễn phí 3,57× độ kiềm, khử 70–80% Tổng Nitơ và giảm điện thổi khí.",
      r3_m1: "Kiềm hồi miễn phí", r3_m2: "Tiết kiệm Soda Ash", r3_m3: "Giảm điện thổi khí", r3_m4: "Hiệu suất khử TN",
      zero_conc: "0 m³ (Không đào)", risk_low: "THẤP (An toàn)",
      val_ok_hrt: "Chuẩn 5–10 giờ cho BNR đô thị", val_bad_hrt: "Quá ngắn (< 4,5 h) — không kịp oxy hóa BOD/NH₄",
      val_ok_fm: "Cân bằng CAS 0,15–0,40 ngày⁻¹", val_bad_fm: "Tải F/M cao (> 0,45) — dễ sinh bùn sợi & đục nước",
      val_ok_srt: "Đạt ≥ {min} ngày cần thiết ở {t}°C", val_bad_srt: "Thấp hơn sàn rửa trôi {min} ngày ở {t}°C!",
      val_ok_svi: "Bông bùn lắng tốt (80–150 mL/g)", val_bad_svi: "Trương nở bùn sợi (> 150) hoặc vỡ bông (< 70)",
      val_ok_sor: "An toàn ≤ 36 m³/m²·d ở đỉnh {pf}×", val_bad_sor: "Vượt 36–40 m/d — nguy cơ trôi TSS giờ đỉnh!",
      val_ok_slr: "An toàn ≤ 150 kg/m²·d ở đỉnh + RAS", val_bad_slr: "Vượt 160 kg/m²·d — mặt bùn dâng tràn máng!",
      val_ok_alk: "Đệm kiềm an toàn ≥ 70 mg/L CaCO₃", val_bad_alk: "Nguy cơ tụt pH! Cần châm ~{soda} kg/d Soda Ash",
      val_ok_air: "Đủ cấp {req} Nm³/h ({kwh} kWh/m³)", val_bad_air: "Thiếu khí so với nhu cầu {req} Nm³/h — hụt DO!"
    },
    es: {
      back_tools: "← 30 Calculadoras", nav_guides: "📘 29 Guías", nav_study: "🎓 Guía de Estudio",
      nav_theme: "🌓 Tema", nav_builder: "⚡ Diseñador PTAR",
      crumb_home: "Inicio", crumb_tools: "Calculadoras", crumb_cur: "Auditoría PTAR 60 Segundos",
      hero_badge: "● AUDITORÍA PTAR GRATUITA EN 60s · 6 IDIOMAS · INFORME A4 PDF",
      hero_h1: "Auditoría de Salud PTAR en 60 Segundos y Estimador de Modernización sin Demolición",
      hero_sub: "Ingresa caudal, carga DBO₅/NH₄, volumen de aireación, área del clarificador, SVI y caudal de sopladores. Obtén puntaje 0–100 en 8 verificaciones Metcalf & Eddy + 3 modernizaciones drop-in (IFAS/MBBR, Lamella 60° y MLE Anóxico) listas para imprimir en PDF A4.",
      in_h2: "⚙️ Parámetros Actuales de la PTAR y Escenarios",
      pre_overloaded: "🚨 PTAR CAS Sobrecargada", pre_soft: "⚠️ Agua Blanda (Caída pH)", pre_balanced: "✅ PTAR BNR Equilibrada",
      in_legend: "Caudal, Carga Afluente y Tanques Existentes",
      f_flow_si: "Caudal Promedio Q (m³/d)", f_flow_us: "Caudal Promedio Q (MGD)", h_flow: "Caudal diario promedio actual",
      f_pf: "Factor Pico Hidráulico (PF)", h_pf: "Típico 1.5–2.5× Q_prom",
      f_bod: "DBO₅ Afluente (mg/L)", f_nh4: "NH₄⁺-N Afluente (mg/L)", f_alk: "Alcalinidad Afluente (mg/L CaCO₃)",
      f_temp: "Temp. Mínima del Agua (°C)", f_vaer: "Volumen Aireación V (m³)", h_vaer: "Volumen aerobio activo total",
      f_aclar: "Área Clarificador A (m²)", h_aclar: "Área superficial secundaria total",
      f_mlss: "MLSS Operativo (mg/L)", f_sv30: "Volumen Sedimentado SV30 (mL/L)",
      f_blower: "Caudal Sopladores Instalados (Nm³/h)", h_blower: "Capacidad útil a 4.5 m profundidad",
      f_anoxic: "¿Tiene Zona Pre-Anóxica?", opt_anox_no: "No — Solo Aerobio (CAS)", opt_anox_yes: "Sí — Anóxico MLE / A²O (IR ≥ 200%)",
      f_std: "Norma Objetivo de Descarga / Reúso",
      opt_epa: "US EPA Secundario + Amonio (DBO 30 · SST 30 · NH₄ < 5 mg/L)",
      opt_eu: "EU UWWTD Zona Sensible BNR (DBO 25 · NT < 10 · PT < 1 mg/L)",
      opt_reuse: "CA Title 22 / Reúso Industrial (DBO < 10 · SST < 5 · NH₄ < 2)",
      btn_run: "⚡ Recalcular Auditoría", btn_print: "🖨️ Imprimir / PDF A4 (2 Páginas)", btn_copy: "📋 Copiar Resumen", btn_copied: "✓ ¡Copiado!",
      out_h2: "🩺 Puntaje de Salud PTAR y 8 Cuellos de Botella",
      ret_h2: "🏗️ 3 Propuestas de Modernización Sin Demolición (En Tanques Existentes)",
      ret_sub: "Priorizadas automáticamente según los cuellos de botella críticos para evitar excavar obra civil nueva.",
      ret_cta_builder: "⚡ Exportar CAD y BOQ →",
      disclaimer: "Estimación preliminar basada en Metcalf & Eddy 5.ª ed. y WEF MOP 8. Verificar línea piezométrica (HGL), estructura existente y pruebas piloto antes de ingeniería de detalle.",
      cta_h3: "🎬 Verifica cada fenómeno a 60fps y genera planos CAD de 8 hojas",
      cta_p: "Abre el Diseñador Multi-Objetivo (Opciones A/B/C + .DXF) o practica gratis con 30 laboratorios y 200 preguntas.",
      cta_b1: "⚡ Diseñador PTAR", cta_b2: "🧪 30 Laboratorios", cta_b3: "📘 Guía 200 Preguntas",
      foot_txt: "© 2026 WaterTech Explained · Auditoría PTAR 60s (6 Idiomas · 100% Local)",
      foot_labs: "30 Labs", foot_tools: "Calculadoras", foot_guides: "Guías", foot_study: "Guía de Estudio", foot_privacy: "Privacidad",
      st_ok: "SALUDABLE", st_warn: "AJUSTADO", st_err: "CRÍTICO",
      v_ok_t: "Planta Operando en Margen Seguro", v_ok_d: "Hidráulica, biología, alcalinidad y sopladores tienen reserva adecuada.",
      v_warn_t: "Cuellos de Botella Moderados — Modernización Recomendada", v_warn_d: "Márgenes ajustados en caudal pico o invierno. Las mejoras drop-in evitan incumplimientos.",
      v_err_t: "Alto Riesgo de Incumplimiento — Sobrecarga Crítica", v_err_d: "Sobrecarga crítica en sedimentación, nitrificación, alcalinidad o aireación. Prioriza la propuesta #1.",
      p_crit: "{n} Críticos", p_warn: "{n} Alertas", p_pass: "{n} Seguros",
      c_hrt: "TRH Aireación", c_fm: "Relación F/M", c_srt: "SRT Nitrificación", c_svi: "Índice SVI",
      c_sor: "Carga Superficial Pico", c_slr: "Carga Sólidos SLR", c_alk: "Alcalinidad Efluente 7.14", c_air: "Aire Sopladores vs SOTR",
      r_prio: "★ PRIORIDAD #1", r_rec: "MEJORA RECOMENDADA", r_opt: "OPCIÓN OPTIMIZACIÓN",
      r1_t: "Portadores Biofilm IFAS / MBBR (45% Llenado)",
      r1_s: "Añade portadores HDPE (500 m²/m³) y mallas 316L en el reactor existente para duplicar biomasa nitrificante sin sobrecargar el clarificador.",
      r1_m1: "Volumen Medio HDPE", r1_m2: "Ganancia Biológica", r1_m3: "Pérdida en Malla", r1_m4: "Excavación Civil",
      r2_t: "Módulos Lamella 60° en Clarificador Existente",
      r2_s: "Instala placas inclinadas a 60° dentro del clarificador secundario para multiplicar el área efectiva 2.8× y eliminar arrastre de SST en pico.",
      r2_m1: "SOR Post-Mejora", r2_m2: "Ganancia Área A_eff", r2_m3: "Ángulo Autolimpieza", r2_m4: "Riesgo Arrastre",
      r3_t: "Tabique 25% Zona Pre-Anóxica MLE + VFD DO",
      r3_s: "Divide el 25% inicial del reactor con mezclador y recirculación 250% para recuperar 3.57× alcalinidad, remover 70–80% NT y ahorrar energía.",
      r3_m1: "Alcalinidad Recuperada", r3_m2: "Ahorro Soda Ash", r3_m3: "Ahorro Sopladores", r3_m4: "Remoción NT Est.",
      zero_conc: "0 m³ (Sin obra)", risk_low: "BAJO (Seguro)",
      val_ok_hrt: "Objetivo 5–10 h para BNR", val_bad_hrt: "Muy corto (< 4.5 h) — oxidación incompleta",
      val_ok_fm: "Equilibrado 0.15–0.40 d⁻¹", val_bad_fm: "F/M alto (> 0.45) — riesgo de filamentos",
      val_ok_srt: "Seguro ≥ {min} d a {t}°C", val_bad_srt: "¡Bajo el mínimo {min} d de nitrificación a {t}°C!",
      val_ok_svi: "Lodo denso (80–150 mL/g)", val_bad_svi: "Bulking (> 150) o pin-floc (< 70)",
      val_ok_sor: "Seguro ≤ 36 m/d en pico {pf}×", val_bad_sor: "¡Supera 36–40 m/d — arrastre de SST!",
      val_ok_slr: "Seguro ≤ 150 kg/m²·d", val_bad_slr: "¡Supera 160 kg/m²·d — manto al vertedero!",
      val_ok_alk: "Amortiguador seguro ≥ 70 mg/L", val_bad_alk: "¡Riesgo caída pH! Requiere ~{soda} kg/d Na₂CO₃",
      val_ok_air: "Cubre {req} Nm³/h ({kwh} kWh/m³)", val_bad_air: "¡Déficit frente a {req} Nm³/h requeridos!"
    },
    ja: {
      back_tools: "← 全30計算ツール", nav_guides: "📘 29ガイド", nav_study: "🎓 無料学習パック",
      nav_theme: "🌓 テーマ", nav_builder: "⚡ 設計ビルダー",
      crumb_home: "ホーム", crumb_tools: "計算ツール", crumb_cur: "60秒 下水処理場ヘルス診断",
      hero_badge: "● 無料60秒プラント診断・改修試算 · 6言語 · A4 PDF 2ページ出力",
      hero_h1: "60秒 下水処理場ヘルス診断＆既設槽無解体・能力増強シミュレーター",
      hero_sub: "既設の流入量・BOD₅・NH₄-N・反応タンク容量・終沈面積・SV30・ブロワ風量を入力するだけ。Metcalf & Eddy / JSWA基準の8項目を100点満点で即診断し、既設躯体を壊さない3大改修案（IFAS/MBBR・60°傾斜板・循環式MLE）を自動算定します。",
      in_h2: "⚙️ 既設処理場データ＆プリセット",
      pre_overloaded: "🚨 過負荷の標準活性汚泥法", pre_soft: "⚠️ 低アルカリ度・pH急低下", pre_balanced: "✅ 健全な高度処理(BNR)",
      in_legend: "流入負荷・既設反応タンク・終沈条件",
      f_flow_si: "日平均処理水量 Q (m³/日)", f_flow_us: "日平均処理水量 Q (MGD)", h_flow: "設計または現在の平均流入量",
      f_pf: "時間最大係数 (PF)", h_pf: "標準 1.5–2.5× Q_avg",
      f_bod: "流入 BOD₅ (mg/L)", f_nh4: "流入 NH₄⁺-N (mg/L)", f_alk: "流入アルカリ度 (mg/L CaCO₃)",
      f_temp: "最低水温 (°C)", f_vaer: "好気反応タンク容量 V (m³)", h_vaer: "既設曝気槽の有効容量",
      f_aclar: "最終沈殿池 水面積 A (m²)", h_aclar: "終沈の合計表面積",
      f_mlss: "運転 MLSS (mg/L)", f_sv30: "SV30 沈殿率 (mL/L)",
      f_blower: "既設ブロワ風量 (Nm³/h)", h_blower: "常用ブロワ送風能力（水深4.5m想定）",
      f_anoxic: "既設の無酸素槽（脱窒槽）は？", opt_anox_no: "なし — 好気槽のみ（標準法）", opt_anox_yes: "あり — 循環式MLE / A²O（循環比≥200%）",
      f_std: "目標放流・再利用水質基準",
      opt_epa: "標準二次処理＋硝化管理（BOD 30・SS 30・NH₄ < 5 mg/L）",
      opt_eu: "閉鎖性水域 高度処理BNR（BOD 25・TN < 10・TP < 1 mg/L）",
      opt_reuse: "再生水・工業用水再利用（BOD < 10・SS < 5・NH₄ < 2 mg/L）",
      btn_run: "⚡ 60秒診断を実行", btn_print: "🖨️ A4 2ページPDFを印刷/保存", btn_copy: "📋 診断サマリーをコピー", btn_copied: "✓ コピー完了！",
      out_h2: "🩺 処理場ヘルススコア＆8項目ボトルネック診断",
      ret_h2: "🏗️ 既設槽を壊さない3大能力増強・改修提案（自動算定）",
      ret_sub: "赤・黄のボトルネックに応じて費用対効果の高い改修案を自動順位付けします。",
      ret_cta_builder: "⚡ 詳細CAD＆数量表出力 →",
      disclaimer: "Metcalf & Eddy第5版・WEF MOP 8に基づく定常物質収支の概算診断です。実施設計前に水理縦断（HGL）・躯体健全性・ジャーテストをご確認ください。",
      cta_h3: "🎬 60fpsシミュレーションで現象を確認＆8枚組CAD図面を出力",
      cta_p: "多目的プロセス設計ビルダー（A/B/C案比較＋.DXF出力）または無料30ラボ・200問試験バンクをご利用ください。",
      cta_b1: "⚡ 設計ビルダー", cta_b2: "🧪 30インタラクティブラボ", cta_b3: "📘 無料200問パック",
      foot_txt: "© 2026 WaterTech Explained · 60秒 下水処理場ヘルス診断＆改修試算（6言語・完全ローカル動作）",
      foot_labs: "30ラボ", foot_tools: "全計算ツール", foot_guides: "ガイド一覧", foot_study: "学習パック", foot_privacy: "プライバシー",
      st_ok: "良好", st_warn: "要注意", st_err: "危険",
      v_ok_t: "処理場は健全な余裕範囲内で運転中", v_ok_d: "水理・生物処理・アルカリ度緩衝能・送風能力ともに十分な余裕があります。",
      v_warn_t: "中程度のボトルネック — 予防的改修を推奨", v_warn_d: "ピーク流入時や低水温期に余裕が逼迫します。既設内改修で水質超過を防げます。",
      v_err_t: "放流基準超過リスク高 — 重大なボトルネック検出", v_err_d: "沈殿・硝化・アルカリ度・送風のいずれかに深刻な過負荷があります。最優先改修案をご確認ください。",
      p_crit: "危険 {n}件", p_warn: "注意 {n}件", p_pass: "良好 {n}件",
      c_hrt: "反応タンクHRT", c_fm: "BOD-SS負荷 (F/M)", c_srt: "推定硝化SRT", c_svi: "汚泥指標 SVI",
      c_sor: "ピーク水面積負荷", c_slr: "ピーク固形物負荷", c_alk: "7.14 放流アルカリ度", c_air: "ブロワ風量 vs SOTR",
      r_prio: "★ 最優先改修案", r_rec: "推奨アップグレード", r_opt: "省エネ・最適化案",
      r1_t: "IFAS / MBBR 流動担体投入（充填率45%）",
      r1_s: "既設反応タンクにHDPE担体（500 m²/m³）とSUS316Lスクリーンを追加し、終沈MLSSを上げずに硝化菌量を倍増させます。",
      r1_m1: "必要担体容量", r1_m2: "生物処理能力増", r1_m3: "スクリーン損失", r1_m4: "新規コンクリート",
      r2_t: "既設終沈への60°傾斜板（ラメラ）ユニット増設",
      r2_s: "既設最終沈殿池に60°傾斜板を設置して有効沈降面積を2.8倍に拡大し、雨天・ピーク時のSS流出を遮断します。",
      r2_m1: "改修後ピークSOR", r2_m2: "有効面積拡大", r2_m3: "最小自掃角度", r2_m4: "SS流出リスク",
      r3_t: "反応タンク前段25%無酸素化（MLE）＋VFD DO制御",
      r3_s: "隔壁・水中撹拌機・250%循環ポンプを追加し、脱窒で3.57倍のアルカリ度を回収・TNを70–80%削減・ブロワ電力を低減します。",
      r3_m1: "無償回収アルカリ度", r3_m2: "炭酸ソーダ節減", r3_m3: "ブロワ省エネ", r3_m4: "推定TN除去率",
      zero_conc: "0 m³（掘削不要）", risk_low: "低（安全）",
      val_ok_hrt: "BNR推奨 5–10時間", val_bad_hrt: "短すぎ（< 4.5 h）— 酸化不足リスク",
      val_ok_fm: "標準範囲 0.15–0.40 d⁻¹", val_bad_fm: "高負荷（> 0.45）— 糸状菌バルキング懸念",
      val_ok_srt: "{t}°C必要SRT {min}日以上を確保", val_bad_srt: "{t}°Cの硝化下限 {min}日未満で流出リスク！",
      val_ok_svi: "良好な沈降性（80–150 mL/g）", val_bad_svi: "バルキング（>150）または解体汚泥（<70）",
      val_ok_sor: "{pf}×ピーク時 36 m/d以下で安全", val_bad_sor: "36–40 m/d超過 — ピークSSキャリーオーバー！",
      val_ok_slr: "ピーク＋返送込み 150 kg/m²·d以下", val_bad_slr: "160 kg/m²·d超過 — 汚泥界面上昇！",
      val_ok_alk: "緩衝能安全 ≥ 70 mg/L CaCO₃", val_bad_alk: "pH急落リスク！炭酸ソーダ約{soda} kg/日要",
      val_ok_air: "必要{req} Nm³/hを充足（{kwh} kWh/m³）", val_bad_air: "必要{req} Nm³/hに対し風量不足 — DO欠乏！"
    },
    zh: {
      back_tools: "← 全部 30 个计算器", nav_guides: "📘 29 份指南", nav_study: "🎓 免费学习包",
      nav_theme: "🌓 主题", nav_builder: "⚡ 工艺生成器",
      crumb_home: "首页", crumb_tools: "工艺计算器", crumb_cur: "60 秒污水厂健康体检",
      hero_badge: "● 免费 60 秒污水厂体检与提标改造估算 · 6 种语言 · A4 双页 PDF 报告",
      hero_h1: "60 秒污水处理厂健康体检与非拆除提标改造估算器",
      hero_sub: "输入现有水量、进水负荷、曝气池容积、二沉池面积、SV30 与风机风量，立即生成基于 Metcalf & Eddy / GB 50014 的 0–100 分 8 项瓶颈诊断，并自动核算 3 套原地扩容改造方案（IFAS/MBBR、60°斜板沉淀、前置缺氧 MLE）及可打印 A4 报告。",
      in_h2: "⚙️ 现状水厂参数与快速场景",
      pre_overloaded: "🚨 超负荷市政活性污泥厂", pre_soft: "⚠️ 低碱度氨氮 pH 崩溃", pre_balanced: "✅ 运行均衡 BNR 水厂",
      in_legend: "进水负荷与既有构筑物参数",
      f_flow_si: "平均日水量 Q (m³/d)", f_flow_us: "平均日水量 Q (MGD)", h_flow: "设计或实际平均日处理水量",
      f_pf: "峰值变化系数 (PF)", h_pf: "通常为 1.5–2.5× Q_avg",
      f_bod: "进水 BOD₅ (mg/L)", f_nh4: "进水氨氮 NH₄⁺-N (mg/L)", f_alk: "进水碱度 (mg/L CaCO₃)",
      f_temp: "冬季最低水温 (°C)", f_vaer: "好氧池容积 V (m³)", h_vaer: "现状好氧生物池有效总容积",
      f_aclar: "二沉池表面积 A (m²)", h_aclar: "现状二沉池总有效沉淀面积",
      f_mlss: "运行污泥浓度 MLSS (mg/L)", f_sv30: "30 分钟沉降比 SV30 (mL/L)",
      f_blower: "现有鼓风机风量 (Nm³/h)", h_blower: "现状在用风机总风量（水深 4.5 m）",
      f_anoxic: "现状是否有前置缺氧区？", opt_anox_no: "无 — 仅好氧曝气池（传统 CAS）", opt_anox_yes: "有 — 缺氧 MLE / A²O（内回流 ≥ 200%）",
      f_std: "目标出水 / 再生水标准",
      opt_epa: "常规二级排放 + 氨氮控制（BOD 30 · TSS 30 · NH₄ < 5 mg/L）",
      opt_eu: "敏感水体脱氮除磷 BNR（BOD 25 · TN < 10 · TP < 1 mg/L）",
      opt_reuse: "高标准再生水 / 工业回用（BOD < 10 · TSS < 5 · NH₄ < 2 mg/L）",
      btn_run: "⚡ 重新体检", btn_print: "🖨️ 打印 / 保存 2 页 A4 PDF", btn_copy: "📋 复制体检摘要", btn_copied: "✓ 已复制！",
      out_h2: "🩺 水厂实时健康评分与 8 项瓶颈诊断",
      ret_h2: "🏗️ 3 套自动核算的原地非拆除提标改造方案（利用既有池体）",
      ret_sub: "根据红/黄瓶颈自动排序，优先采用池内嵌入式扩容方案，避免高昂土建拆改。",
      ret_cta_builder: "⚡ 导出完整 CAD 与清单 →",
      disclaimer: "本工具基于 Metcalf & Eddy 第 5 版及 WEF MOP 8 稳态物料衡算进行快速筛查。施工图设计前务必复核全厂水力高程（HGL）、既有池体结构及烧杯/中试数据。",
      cta_h3: "🎬 在 60fps 仿真中验证每个瓶颈并生成 8 张 CAD 图纸",
      cta_p: "打开多目标工艺生成器对比方案 A/B/C 投资与电耗并导出 .DXF，或免费使用 30 个仿真与 200 题考试题库。",
      cta_b1: "⚡ 工艺生成器", cta_b2: "🧪 30 个仿真实验室", cta_b3: "📘 免费 200 题包",
      foot_txt: "© 2026 WaterTech Explained · 60 秒污水厂健康体检与提标改造估算（6 种语言 · 纯本地计算）",
      foot_labs: "30 仿真首页", foot_tools: "全部计算器", foot_guides: "排查指南", foot_study: "学习包", foot_privacy: "隐私说明",
      st_ok: "健康", st_warn: "偏紧", st_err: "高危",
      v_ok_t: "水厂运行处于健康安全区间", v_ok_d: "水力、生物硝化、碱度缓冲与供氧能力均保留充足余量。",
      v_warn_t: "存在中度瓶颈 — 建议实施预防性提标", v_warn_d: "高峰流量或低温期余量紧张，池内改造可有效规避超标风险。",
      v_err_t: "出水超标风险极高 — 检测到关键瓶颈", v_err_d: "沉淀、硝化、碱度或曝气存在严重超负荷，建议优先实施下方排名第一的非拆除改造。",
      p_crit: "{n} 项高危", p_warn: "{n} 项预警", p_pass: "{n} 项健康",
      c_hrt: "好氧停留时间 HRT", c_fm: "污泥负荷 F/M", c_srt: "估算硝化泥龄 SRT", c_svi: "污泥沉降指数 SVI",
      c_sor: "高峰表面负荷 SOR", c_slr: "高峰固体负荷 SLR", c_alk: "7.14 出水碱度余量", c_air: "风机风量 vs SOTR",
      r_prio: "★ 首选优先改造", r_rec: "推荐升级方案", r_opt: "节能优化选项",
      r1_t: "好氧池投加 IFAS / MBBR 悬浮填料（45% 填充率）",
      r1_s: "在现有曝气池内投加 HDPE 填料（500 m²/m³）并加装 316L 楔形网筛，在不提高二沉池 MLSS 的前提下使硝化生物量翻倍。",
      r1_m1: "需投加填料方量", r1_m2: "生物处理增容", r1_m3: "拦截网水头损失", r1_m4: "新增土建开挖",
      r2_t: "二沉池加装 60° 斜板沉淀（Lamella）模块",
      r2_s: "在既有二沉池内嵌入 60° 不锈钢/FRP 斜板组，将有效投影沉淀面积扩大 2.8 倍，彻底解决高峰期跑泥问题。",
      r2_m1: "改造后高峰 SOR", r2_m2: "有效面积增幅", r2_m3: "最小自滑泥角度", r2_m4: "高峰跑泥风险",
      r3_t: "隔出 25% 前置缺氧 MLE 区 + 变频 DO 闭环",
      r3_s: "在曝气池前端隔出 25% 设潜水推流器与 250% 内回流泵，反硝化免费回收 3.57 倍碱度、脱氮 70–80% 并降低风机电耗。",
      r3_m1: "免费回收碱度", r3_m2: "节省纯碱投加", r3_m3: "风机节能比例", r3_m4: "估算总氮去除",
      zero_conc: "0 m³（免拆建）", risk_low: "低（安全）",
      val_ok_hrt: "市政 BNR 推荐 5–10 h", val_bad_hrt: "过短（< 4.5 h）— 氧化不充分",
      val_ok_fm: "均衡范围 0.15–0.40 d⁻¹", val_bad_fm: "负荷过高（> 0.45）— 易丝状菌膨胀",
      val_ok_srt: "满足 {t}°C 所需泥龄 ≥ {min} d", val_bad_srt: "低于 {t}°C 硝化菌淘洗下限 {min} d！",
      val_ok_svi: "絮体沉降良好（80–150 mL/g）", val_bad_svi: "丝状菌膨胀（> 150）或解体（< 70）",
      val_ok_sor: "{pf}× 高峰 ≤ 36 m/d 安全", val_bad_sor: "超过 36–40 m/d — 高峰期即将跑泥！",
      val_ok_slr: "高峰+回流 ≤ 150 kg/m²·d", val_bad_slr: "超过 160 kg/m²·d — 泥面抬升翻泥！",
      val_ok_alk: "碱度缓冲安全 ≥ 70 mg/L", val_bad_alk: "pH 崩溃风险！需投纯碱约 {soda} kg/d",
      val_ok_air: "满足 {req} Nm³/h（{kwh} kWh/m³）", val_bad_air: "低于需求 {req} Nm³/h — 溶解氧不足！"
    },
    ar: {
      back_tools: "← جميع الحاسبات الـ 30", nav_guides: "📘 29 دليلاً", nav_study: "🎓 حزمة الدراسة",
      nav_theme: "🌓 المظهر", nav_builder: "⚡ منشئ المخطط",
      crumb_home: "الرئيسية", crumb_tools: "الحاسبات الهندسية", crumb_cur: "فحص صحة المحطة في 60 ثانية",
      hero_badge: "● فحص هندسي مجاني للمحطة في 60 ثانية · 6 لغات · تقرير A4 PDF من صفحتين",
      hero_h1: "فحص صحة محطة الصرف الصحي (60 ثانية) ومقدِّر التحديث دون هدم",
      hero_sub: "أدخل التدفق والحمل الداخل وحجم حوض التهوية ومساحة حوض الترسيب ومؤشر SV30 وتدفق النوافيخ. احصل فوراً على درجة صحة من 0 إلى 100 عبر 8 فحوصات هندسية مع 3 مقترحات تحديث داخل الأحواض القائمة (IFAS/MBBR، ألواح Lamella 60°، ومنطقة MLE اللاهوائية الاختيارية).",
      in_h2: "⚙️ بيانات المحطة القائمة والسيناريوهات السريعة",
      pre_overloaded: "🚨 محطة CAS محمّلة فوق طاقتها", pre_soft: "⚠️ مياه يسره وانهيار pH", pre_balanced: "✅ محطة BNR متوازنة",
      in_legend: "التدفق والحمل العضوي والأحواض القائمة",
      f_flow_si: "متوسط التدفق Q (m³/d)", f_flow_us: "متوسط التدفق Q (MGD)", h_flow: "متوسط التدفق اليومي الحالي أو التصميمي",
      f_pf: "معامل الذروة الهيدروليكي (PF)", h_pf: "عادةً 1.5–2.5× Q_avg",
      f_bod: "تركيز BOD₅ الداخل (mg/L)", f_nh4: "الأمونيا NH₄⁺-N الداخلة (mg/L)", f_alk: "القلوية الداخلة (mg/L CaCO₃)",
      f_temp: "أدنى حرارة للمياه (°C)", f_vaer: "حجم حوض التهوية V (m³)", h_vaer: "إجمالي الحجم الهوائي الفعّال",
      f_aclar: "مساحة حوض الترسيب A (m²)", h_aclar: "إجمالي مساحة سطح الترسيب الثانوي",
      f_mlss: "تركيز الحمأة MLSS (mg/L)", f_sv30: "حجم الترسيب SV30 (mL/L)",
      f_blower: "تدفق النوافيخ القائم (Nm³/h)", h_blower: "قدرة النوافيخ العاملة على عمق 4.5 م",
      f_anoxic: "هل توجد منطقة نقص أكسجين (Anoxic)؟", opt_anox_no: "لا — تهوية فقط (CAS)", opt_anox_yes: "نعم — نظام MLE / A²O (تدوير ≥ 200%)",
      f_std: "معيار الصرف أو إعادة الاستخدام المستهدف",
      opt_epa: "معيار EPA ثانوي + تحكم بالأمونيا (BOD 30 · TSS 30 · NH₄ < 5)",
      opt_eu: "معيار EU BNR للمناطق الحساسة (BOD 25 · TN < 10 · TP < 1)",
      opt_reuse: "إعادة استخدام المياه Title 22 / الصناعية (BOD < 10 · TSS < 5)",
      btn_run: "⚡ إعادة الفحص", btn_print: "🖨️ طباعة / حفظ تقرير A4 (صفحتان)", btn_copy: "📋 نسخ الملخص", btn_copied: "✓ تم النسخ!",
      out_h2: "🩺 درجة صحة المحطة وفحص 8 اختناقات رئيسية",
      ret_h2: "🏗️ 3 مقترحات تحديث دون هدم (داخل الأحواض الخرسانية القائمة)",
      ret_sub: "مرتّبة تلقائياً حسب الاختناقات الحرجة لمضاعفة السعة دون حفر أو بناء خرسانة جديدة.",
      ret_cta_builder: "⚡ تصدير CAD و BOQ ←",
      disclaimer: "تقدير فحص أولي وفق Metcalf & Eddy (الطبعة 5) وWEF MOP 8. يجب التحقق من خط الانحدار الهيدروليكي (HGL) وسلامة الخرسانة قبل التصميم التنفيذي.",
      cta_h3: "🎬 تحقّق من كل اختناق بسرعة 60fps وأنشئ 8 لوحات CAD",
      cta_p: "افتح منشئ المخطط متعدد الأهداف لمقارنة البدائل A/B/C وتصدير .DXF، أو تدرّب مجاناً على 30 مختبراً و200 سؤال.",
      cta_b1: "⚡ منشئ المخطط", cta_b2: "🧪 30 مختبراً تفاعلياً", cta_b3: "📘 حزمة 200 سؤال",
      foot_txt: "© 2026 WaterTech Explained · فحص صحة محطات الصرف الصحي في 60 ثانية (6 لغات · محلي 100%)",
      foot_labs: "30 مختبراً", foot_tools: "الحاسبات", foot_guides: "الأدلة", foot_study: "حزمة الدراسة", foot_privacy: "الخصوصية",
      st_ok: "سليم", st_warn: "مُجهَد", st_err: "حَرِج",
      v_ok_t: "المحطة تعمل ضمن هامش أمان سليم", v_ok_d: "الهيدروليكا والبيولوجيا والقلوية والتهوية تتمتع باحتياطي جيد للحمل الحالي.",
      v_warn_t: "اختناقات متوسطة — يُنصح بالتحديث الوقائي", v_warn_d: "الهوامش ضيقة أثناء الذروة أو الشتاء؛ التحديثات الداخلية تمنع تجاوز الحدود.",
      v_err_t: "خطر مرتفع لتجاوز المعايير — اختناقات حرجة", v_err_d: "تم رصد حمل زائد حرج في الترسيب أو النترتة أو القلوية أو التهوية. ابدأ بالمقترح الأول أدناه.",
      p_crit: "{n} حرج", p_warn: "{n} تحذير", p_pass: "{n} سليم",
      c_hrt: "زمن المكث HRT", c_fm: "نسبة الغذاء F/M", c_srt: "عمر الحمأة SRT", c_svi: "مؤشر الترسيب SVI",
      c_sor: "التحميل السطحي للذروة", c_slr: "تحميل المواد الصلبة SLR", c_alk: "قلوية الخارج 7.14", c_air: "هواء النوافيخ مقابل SOTR",
      r_prio: "★ أولوية التحديث #1", r_rec: "ترقية موصى بها", r_opt: "خيار تحسين الطاقة",
      r1_t: "وسائط حيوية IFAS / MBBR داخل الحوض (ملء 45%)",
      r1_s: "أضف وسائط HDPE محمية (500 m²/m³) ومصافي 316L داخل حوض التهوية القائم لمضاعفة بكتيريا النترتة دون زيادة MLSS على حوض الترسيب.",
      r1_m1: "حجم وسائط HDPE", r1_m2: "زيادة السعة الحيوية", r1_m3: "فقد ضغط المصافي", r1_m4: "حفر خرساني جديد",
      r2_t: "وحدات ألواح Lamella بزاوية 60° داخل حوض الترسيب",
      r2_s: "ركّب ألواحاً مائلة بزاوية 60° داخل جدران حوض الترسيب الثانوي لمضاعفة مساحة الترسيب الفعّالة 2.8× ومنع هروب TSS في الذروة.",
      r2_m1: "SOR بعد التحديث", r2_m2: "زيادة المساحة A_eff", r2_m3: "زاوية التنظيف الذاتي", r2_m4: "خطر هروب الحمأة",
      r3_t: "فصل 25% منطقة Anoxic MLE + تحكم VFD بالأكسجين",
      r3_s: "اقسم أول 25% من حوض التهوية بجدار وخلاط غاطس وتدوير داخلي 250% لاسترداد 3.57× قلوية وإزالة 70–80% من النيتروجين الكلي.",
      r3_m1: "قلوية مستردّة مجاناً", r3_m2: "وفر كربونات الصوديوم", r3_m3: "وفر طاقة التهوية", r3_m4: "إزالة TN المتوقعة",
      zero_conc: "0 m³ (دون هدم)", risk_low: "منخفض (آمن)",
      val_ok_hrt: "المستهدف 5–10 ساعات لـ BNR", val_bad_hrt: "قصير جداً (< 4.5 ساعة) — أكسدة ناقصة",
      val_ok_fm: "متوازن 0.15–0.40 d⁻¹", val_bad_fm: "F/M مرتفع (> 0.45) — خطر البكتيريا الخيطية",
      val_ok_srt: "آمن ≥ {min} يوم عند {t}°C", val_bad_srt: "أقل من حد غسل النترتة {min} يوم عند {t}°C!",
      val_ok_svi: "ترسيب متماسك (80–150 mL/g)", val_bad_svi: "انتفاخ خيطي (> 150) أو تفتت (< 70)",
      val_ok_sor: "آمن ≤ 36 m/d عند ذروة {pf}×", val_bad_sor: "يتجاوز 36–40 m/d — هروب TSS وشيك!",
      val_ok_slr: "آمن ≤ 150 kg/m²·d", val_bad_slr: "يتجاوز 160 kg/m²·d — ارتفاع طبقة الحمأة!",
      val_ok_alk: "قلوية آمنة ≥ 70 mg/L", val_bad_alk: "خطر انهيار pH! يحتاج ~{soda} kg/d صودا آش",
      val_ok_air: "يغطي {req} Nm³/h ({kwh} kWh/m³)", val_bad_air: "عجز مقابل {req} Nm³/h المطلوبة — نقص DO!"
    }
  };

  const PRESETS = {
    overloaded: { flowSi: 2500, pf: 2.0, bod: 280, nh4: 42, alk: 195, temp: 18, vaer: 480, aclar: 110, mlss: 3600, sv30: 660, blower: 1600, anoxic: "no", std: "epa" },
    soft_nh4:   { flowSi: 800,  pf: 1.8, bod: 210, nh4: 48, alk: 160, temp: 16, vaer: 240, aclar: 55,  mlss: 3100, sv30: 380, blower: 620,  anoxic: "no", std: "eu_bnr" },
    balanced:   { flowSi: 1500, pf: 1.7, bod: 220, nh4: 32, alk: 230, temp: 22, vaer: 460, aclar: 115, mlss: 3200, sv30: 350, blower: 1450, anoxic: "yes", std: "epa" }
  };

  const form = document.getElementById("wt-audit-form");
  const ring = document.getElementById("health-ring");
  const scoreNum = document.getElementById("score-num");
  const verdictTitle = document.getElementById("score-verdict-title");
  const verdictDesc = document.getElementById("score-verdict-desc");
  const scorePills = document.getElementById("score-pills");
  const diagGrid = document.getElementById("diag-grid");
  const retGrid = document.getElementById("retrofit-grid");
  const printMeta = document.getElementById("print-meta-line");

  let curLang = "en";
  let unitMode = "si";
  let lastSummary = "";

  // Modern Web Guidance Safari fallback for CSS attr(value type(<number>))
  if (ring && typeof CSS !== "undefined" && !CSS.supports("width: attr(value type(<number>))")) {
    const syncRingVar = () => ring.style.setProperty("--value", ring.getAttribute("value") || "0");
    new MutationObserver(syncRingVar).observe(ring, { attributes: true, attributeFilter: ["value"] });
    syncRingVar();
  }

  function normLang(raw) {
    const c = String(raw || "").trim().toLowerCase().slice(0, 2);
    return SUPPORTED.includes(c) ? c : "";
  }

  function ensureFont(l) {
    const href = FONT_URLS[l];
    if (!href) return;
    const id = "wt-afont-" + l;
    if (document.getElementById(id)) return;
    const lk = document.createElement("link");
    lk.id = id; lk.rel = "stylesheet"; lk.href = href;
    document.head.appendChild(lk);
  }

  function T(k, vars) {
    const d = I18N[curLang] || I18N.en;
    let s = d[k] !== undefined ? d[k] : (I18N.en[k] || k);
    if (vars) {
      Object.keys(vars).forEach((vk) => { s = s.replaceAll(`{${vk}}`, String(vars[vk])); });
    }
    return s;
  }

  function fmt(v, d = 1) {
    if (!Number.isFinite(v)) return "—";
    if (Math.abs(v) >= 10000) return Math.round(v).toLocaleString("en-US");
    return Number(v.toFixed(d)).toLocaleString("en-US", { maximumFractionDigits: d });
  }

  function num(name, fallback) {
    const el = form && form.elements[name];
    if (!el) return fallback;
    const v = parseFloat(String(el.value).replace(",", "."));
    return Number.isFinite(v) ? v : fallback;
  }

  function applyLang(lang) {
    curLang = normLang(lang) || "en";
    try { localStorage.setItem("wt_lang", curLang); } catch (_) {}
    document.documentElement.lang = curLang;
    document.documentElement.dir = curLang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-calc-lang", curLang === "vi" ? "vi" : "en");
    ensureFont(curLang);

    document.querySelectorAll("[data-set-lang]").forEach((b) => {
      const act = b.getAttribute("data-set-lang") === curLang;
      b.classList.toggle("active-lang", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });

    document.querySelectorAll("[data-a-i18n]").forEach((el) => {
      const k = el.getAttribute("data-a-i18n");
      if (k === "f_flow_si") {
        el.textContent = unitMode === "us" ? T("f_flow_us") : T("f_flow_si");
      } else {
        el.textContent = T(k);
      }
    });

    const optNo = document.querySelector('[data-a-opt="anoxic:no"]');
    const optYes = document.querySelector('[data-a-opt="anoxic:yes"]');
    if (optNo) optNo.textContent = T("opt_anox_no");
    if (optYes) optYes.textContent = T("opt_anox_yes");

    const optEpa = document.querySelector('[data-a-opt="std:epa"]');
    const optEu = document.querySelector('[data-a-opt="std:eu_bnr"]');
    const optReuse = document.querySelector('[data-a-opt="std:reuse"]');
    const optQcvn = document.getElementById("opt-qcvn-vn");
    if (optEpa) optEpa.textContent = T("opt_epa");
    if (optEu) optEu.textContent = T("opt_eu");
    if (optReuse) optReuse.textContent = T("opt_reuse");
    if (optQcvn) {
      // Strict Vietnam-only isolation for QCVN 14/40:2025
      optQcvn.hidden = curLang !== "vi";
      const stdSel = form && form.elements["std"];
      if (curLang !== "vi" && stdSel && stdSel.value === "qcvn_vn") {
        stdSel.value = "epa";
      }
    }

    runAudit();
  }

  function runAudit() {
    if (!form) return;
    const minRawQ = unitMode === "us" ? 0.005 : 10;
    const defRawQ = unitMode === "us" ? 0.660 : 2500;
    const rawQ = Math.max(minRawQ, num("flow", defRawQ));
    const qM3d = unitMode === "us" ? rawQ * 3785.411784 : rawQ;
    const pf = Math.max(1.0, Math.min(4.0, num("pf", 2.0)));
    const bod = Math.max(20, num("bod", 280));
    const nh4 = Math.max(1, num("nh4", 42));
    const alkIn = Math.max(20, num("alk", 195));
    const temp = Math.max(6, Math.min(38, num("temp", 18)));
    const vaer = Math.max(20, num("vaer", 480));
    const aclar = Math.max(5, num("aclar", 110));
    const mlss = Math.max(800, num("mlss", 3600));
    const sv30 = Math.max(40, Math.min(990, num("sv30", 660)));
    const blowerNm3h = Math.max(50, num("blower", 1600));
    const hasAnoxic = form.elements["anoxic"].value === "yes";
    const stdVal = form.elements["std"].value;

    // 1. Core hydraulic & biological physics (Metcalf & Eddy 5th Ed.)
    const hrt = (vaer / qM3d) * 24; // hours
    const mlvss = mlss * 0.78;
    const bodLoadKg = (qM3d * bod) / 1000;
    const bioKg = (vaer * mlvss) / 1000;
    const fm = bodLoadKg / Math.max(1, bioKg);

    // Effective yield & SRT estimate from biomass inventory vs net synthesis (Y_obs ~ 0.55 kg VSS/kg BOD)
    const prodVssKgD = Math.max(5, 0.52 * bodLoadKg * 0.90);
    const estSrt = Math.min(35, bioKg / prodVssKgD);
    // Minimum safe nitrification SRT at Temp T (SF = 2.0, Metcalf & Eddy)
    const srtMinReq = 3.2 * Math.pow(1.09, 20 - temp) * 2.0;

    // SVI
    const svi = (sv30 * 1000) / mlss;

    // Clarifier Peak SOR & SLR (RAS = 75%)
    const qPeakM3d = qM3d * pf;
    const sorPeak = qPeakM3d / aclar;
    const slrPeak = (qPeakM3d * 1.75 * (mlss / 1000)) / aclar;

    // 7.14 Alkalinity Balance & Denitrification Credit
    const nh4Rem = Math.max(0, nh4 - (stdVal === "reuse" ? 1.5 : 3.0));
    const no3Denit = hasAnoxic ? nh4Rem * 0.72 : 0;
    const alkConsumed = 7.14 * nh4Rem;
    const alkRecov = 3.57 * no3Denit;
    const alkOut = alkIn - alkConsumed + alkRecov;
    const alkDeficit = Math.max(0, 80 - alkOut);
    const sodaAshKgD = (qM3d * alkDeficit * 1.06) / 1000;

    // Blower Oxygen Balance (AOTR -> SOTR -> Nm3/h at 4.5 m fine-bubble EPDM, SOTE=24%, alpha=0.55)
    const o2Credit = 2.86 * no3Denit;
    const aotrKgD = (qM3d * Math.max(20, 1.15 * (bod * 0.92) + 4.57 * nh4Rem - o2Credit)) / 1000;
    const sotrKgD = aotrKgD / 0.55;
    const reqAirNm3h = (sotrKgD / (0.28 * 0.24)) / 24;
    const airRatio = blowerNm3h / Math.max(1, reqAirNm3h);
    // Specific aeration energy (kWh/m3) at ~0.024 kW per Nm3/h @ 4.5m depth
    const estKwhM3 = (Math.max(blowerNm3h, reqAirNm3h) * 0.024 * 24) / qM3d;

    // 2. Score 8 Checks (100 points total)
    const checks = [
      {
        name: T("c_hrt"), val: `${fmt(hrt, 1)} h`,
        status: hrt >= 5.0 ? "ok" : (hrt >= 3.8 ? "warn" : "err"),
        pts: hrt >= 5.0 ? 12 : (hrt >= 3.8 ? 7 : 2),
        note: hrt >= 5.0 ? T("val_ok_hrt") : T("val_bad_hrt")
      },
      {
        name: T("c_fm"), val: `${fmt(fm, 2)} d⁻¹`,
        status: (fm >= 0.10 && fm <= 0.40) ? "ok" : (fm <= 0.52 ? "warn" : "err"),
        pts: (fm >= 0.10 && fm <= 0.40) ? 13 : (fm <= 0.52 ? 7 : 2),
        note: fm <= 0.40 ? T("val_ok_fm") : T("val_bad_fm")
      },
      {
        name: T("c_srt"), val: `${fmt(estSrt, 1)} d`,
        status: estSrt >= srtMinReq ? "ok" : (estSrt >= srtMinReq * 0.78 ? "warn" : "err"),
        pts: estSrt >= srtMinReq ? 14 : (estSrt >= srtMinReq * 0.78 ? 8 : 2),
        note: estSrt >= srtMinReq
          ? T("val_ok_srt", { min: fmt(srtMinReq, 1), t: fmt(temp, 0) })
          : T("val_bad_srt", { min: fmt(srtMinReq, 1), t: fmt(temp, 0) })
      },
      {
        name: T("c_svi"), val: `${fmt(svi, 0)} mL/g`,
        status: (svi >= 75 && svi <= 150) ? "ok" : (svi <= 185 ? "warn" : "err"),
        pts: (svi >= 75 && svi <= 150) ? 12 : (svi <= 185 ? 6 : 2),
        note: (svi >= 75 && svi <= 150) ? T("val_ok_svi") : T("val_bad_svi")
      },
      {
        name: T("c_sor"), val: `${fmt(sorPeak, 1)} m/d`,
        status: sorPeak <= 34 ? "ok" : (sorPeak <= 42 ? "warn" : "err"),
        pts: sorPeak <= 34 ? 13 : (sorPeak <= 42 ? 7 : 2),
        note: sorPeak <= 34 ? T("val_ok_sor", { pf: fmt(pf, 1) }) : T("val_bad_sor", { pf: fmt(pf, 1) })
      },
      {
        name: T("c_slr"), val: `${fmt(slrPeak, 0)} kg/m²·d`,
        status: slrPeak <= 145 ? "ok" : (slrPeak <= 175 ? "warn" : "err"),
        pts: slrPeak <= 145 ? 11 : (slrPeak <= 175 ? 6 : 2),
        note: slrPeak <= 145 ? T("val_ok_slr") : T("val_bad_slr")
      },
      {
        name: T("c_alk"), val: `${fmt(alkOut, 0)} mg/L`,
        status: alkOut >= 75 ? "ok" : (alkOut >= 45 ? "warn" : "err"),
        pts: alkOut >= 75 ? 13 : (alkOut >= 45 ? 6 : 1),
        note: alkOut >= 75 ? T("val_ok_alk") : T("val_bad_alk", { soda: fmt(sodaAshKgD, 0) })
      },
      {
        name: T("c_air"), val: `${fmt(airRatio * 100, 0)}%`,
        status: airRatio >= 1.05 ? "ok" : (airRatio >= 0.85 ? "warn" : "err"),
        pts: airRatio >= 1.05 ? 12 : (airRatio >= 0.85 ? 6 : 2),
        note: airRatio >= 1.05
          ? T("val_ok_air", { req: fmt(reqAirNm3h, 0), kwh: fmt(estKwhM3, 2) })
          : T("val_bad_air", { req: fmt(reqAirNm3h, 0), kwh: fmt(estKwhM3, 2) })
      }
    ];

    const score = Math.max(5, Math.min(100, Math.round(checks.reduce((a, c) => a + c.pts, 0))));
    const nErr = checks.filter((c) => c.status === "err").length;
    const nWarn = checks.filter((c) => c.status === "warn").length;
    const nOk = checks.filter((c) => c.status === "ok").length;

    const ringColor = score >= 80 ? "#10b981" : (score >= 55 ? "#f59e0b" : "#ef4444");
    if (ring) {
      ring.setAttribute("value", String(score));
      ring.setAttribute("aria-valuetext", `${score} / 100`);
      ring.style.setProperty("--fill-color", ringColor);
      ring.style.setProperty("--value", String(score));
    }
    if (scoreNum) scoreNum.textContent = String(score);
    if (verdictTitle) verdictTitle.textContent = score >= 80 ? T("v_ok_t") : (score >= 55 ? T("v_warn_t") : T("v_err_t"));
    if (verdictDesc) verdictDesc.textContent = score >= 80 ? T("v_ok_d") : (score >= 55 ? T("v_warn_d") : T("v_err_d"));
    if (scorePills) {
      scorePills.innerHTML =
        (nErr ? `<span class="score-pill err">${T("p_crit", { n: nErr })}</span>` : "") +
        (nWarn ? `<span class="score-pill warn">${T("p_warn", { n: nWarn })}</span>` : "") +
        `<span class="score-pill ok">${T("p_pass", { n: nOk })}</span>`;
    }

    if (diagGrid) {
      diagGrid.innerHTML = checks.map((c) => {
        const badge = c.status === "ok" ? T("st_ok") : (c.status === "warn" ? T("st_warn") : T("st_err"));
        return `<article class="diag-card ${c.status}">
          <div class="diag-head"><span class="diag-name">${c.name}</span><span class="diag-badge">${badge}</span></div>
          <div class="diag-val audit-num">${c.val}</div>
          <div class="diag-note">${c.note}</div>
        </article>`;
      }).join("");
    }

    // 3. Auto-Size 3 Non-Demolition Retrofits & Rank by Severity
    const bioSev = (estSrt < srtMinReq ? 3 : 0) + (fm > 0.42 ? 2 : 0) + (hrt < 4.5 ? 2 : 0);
    const clarSev = (sorPeak > 36 ? 3 : 0) + (slrPeak > 155 ? 2 : 0) + (svi > 155 ? 2 : 0);
    const alkSev = (alkOut < 70 ? 3 : 0) + (!hasAnoxic ? 2 : 0) + (stdVal === "eu_bnr" || stdVal === "qcvn_vn" ? 2 : 0);

    const mediaVolM3 = vaer * 0.45;
    const sorAfterLamella = sorPeak / 2.8;
    const freeAlkGain = hasAnoxic ? 15 : 3.57 * (nh4Rem * 0.72);
    const sodaSavedKgD = hasAnoxic ? 0 : (qM3d * Math.min(alkDeficit, freeAlkGain) * 1.06) / 1000;

    const retrofits = [
      {
        sev: bioSev,
        title: T("r1_t"), summary: T("r1_s"),
        m: [
          [T("r1_m1"), `${fmt(mediaVolM3, 0)} m³`],
          [T("r1_m2"), "+90–120%"],
          [T("r1_m3"), "15–25 cm HGL"],
          [T("r1_m4"), T("zero_conc")]
        ]
      },
      {
        sev: clarSev,
        title: T("r2_t"), summary: T("r2_s"),
        m: [
          [T("r2_m1"), `${fmt(sorAfterLamella, 1)} m/d`],
          [T("r2_m2"), "2.8× A_eff"],
          [T("r2_m3"), "60° (≥55°)"],
          [T("r2_m4"), T("risk_low")]
        ]
      },
      {
        sev: alkSev,
        title: T("r3_t"), summary: T("r3_s"),
        m: [
          [T("r3_m1"), `+${fmt(freeAlkGain, 0)} mg/L`],
          [T("r3_m2"), `${fmt(sodaSavedKgD, 0)} kg/d`],
          [T("r3_m3"), "15–22% kW"],
          [T("r3_m4"), "70–80% TN"]
        ]
      }
    ].sort((a, b) => b.sev - a.sev);

    if (retGrid) {
      retGrid.innerHTML = retrofits.map((r, idx) => {
        const isTop = idx === 0 && r.sev > 0;
        const tag = isTop ? T("r_prio") : (r.sev >= 2 ? T("r_rec") : T("r_opt"));
        return `<article class="ret-card${isTop ? " priority" : ""}">
          <span class="ret-tag">${tag}</span>
          <h3 class="ret-title">${r.title}</h3>
          <p class="ret-summary">${r.summary}</p>
          <div class="ret-metrics">${r.m.map(([l, v]) => `<div class="ret-m"><div class="ret-m-lbl">${l}</div><div class="ret-m-val audit-num">${v}</div></div>`).join("")}</div>
        </article>`;
      }).join("");
    }

    const today = new Date().toISOString().slice(0, 10);
    if (printMeta) {
      printMeta.textContent = `Q = ${fmt(qM3d, 0)} m³/d (PF ${fmt(pf, 1)}×) · BOD₅ ${fmt(bod, 0)} · NH₄ ${fmt(nh4, 0)} mg/L · Score ${score}/100 · Generated ${today}`;
    }
    lastSummary = [
      `WaterTech Explained — 60-Second WWTP Health Audit (${today})`,
      `Plant: Q=${fmt(qM3d, 0)} m³/d (PF ${fmt(pf, 1)}x) | BOD=${fmt(bod, 0)} | NH4=${fmt(nh4, 0)} | Alk=${fmt(alkIn, 0)} mg/L | V=${fmt(vaer, 0)} m³ | A_clar=${fmt(aclar, 0)} m²`,
      `Health Score: ${score}/100 (${nErr} Critical, ${nWarn} Warning, ${nOk} Healthy)`,
      ...checks.map((c) => `- ${c.name}: ${c.val} [${c.status.toUpperCase()}] — ${c.note}`),
      `Top Non-Demolition Retrofit: ${retrofits[0].title}`,
      `URL: ${window.location.href}`
    ].join("\n");
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p || !form) return;
    form.elements["flow"].value = unitMode === "us" ? (p.flowSi / 3785.411784).toFixed(3) : String(p.flowSi);
    form.elements["pf"].value = String(p.pf);
    form.elements["bod"].value = String(p.bod);
    form.elements["nh4"].value = String(p.nh4);
    form.elements["alk"].value = String(p.alk);
    form.elements["temp"].value = String(p.temp);
    form.elements["vaer"].value = String(p.vaer);
    form.elements["aclar"].value = String(p.aclar);
    form.elements["mlss"].value = String(p.mlss);
    form.elements["sv30"].value = String(p.sv30);
    form.elements["blower"].value = String(p.blower);
    form.elements["anoxic"].value = p.anoxic;
    form.elements["std"].value = p.std;
    runAudit();
  }

  function init() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
    });

    document.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextUnit = btn.getAttribute("data-unit");
        if (nextUnit === unitMode) return;
        const curVal = num("flow", 2500);
        unitMode = nextUnit;
        document.querySelectorAll("[data-unit]").forEach((b) => {
          b.setAttribute("aria-pressed", b.getAttribute("data-unit") === unitMode ? "true" : "false");
        });
        form.elements["flow"].value = unitMode === "us"
          ? (curVal / 3785.411784).toFixed(3)
          : String(Math.round(curVal * 3785.411784));
        const lblFlow = document.getElementById("lbl-flow");
        if (lblFlow) lblFlow.textContent = unitMode === "us" ? T("f_flow_us") : T("f_flow_si");
        runAudit();
      });
    });

    document.querySelectorAll("[data-audit-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-audit-preset]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyPreset(btn.getAttribute("data-audit-preset"));
      });
    });

    if (form) {
      form.addEventListener("submit", (e) => { e.preventDefault(); runAudit(); });
      form.addEventListener("input", runAudit);
      form.addEventListener("change", runAudit);
    }

    const printBtn = document.getElementById("audit-print-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    const copyBtn = document.getElementById("audit-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (!lastSummary || !navigator.clipboard) return;
        navigator.clipboard.writeText(lastSummary).then(() => {
          copyBtn.textContent = T("btn_copied");
          setTimeout(() => { copyBtn.textContent = T("btn_copy"); }, 1800);
        }).catch(() => {});
      });
    }

    const themeBtn = document.getElementById("audit-theme-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        if (window.WaterTechTheme && typeof window.WaterTechTheme.toggle === "function") {
          window.WaterTechTheme.toggle();
        } else {
          const cur = document.documentElement.getAttribute("data-wt-mode") === "light" ? "dark" : "light";
          document.documentElement.setAttribute("data-wt-mode", cur);
          document.documentElement.setAttribute("data-theme", cur);
          document.documentElement.style.removeProperty("--bg");
        }
      });
    }

    const params = new URLSearchParams(window.location.search);
    let initLang = normLang(params.get("lang"));
    if (!initLang) {
      try { initLang = normLang(localStorage.getItem("wt_lang")); } catch (_) {}
    }
    applyLang(initLang || "en");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
