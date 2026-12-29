/**
 * WaterTech Explained — Visual 10-Chapter Study Pack & 200-Question Exam Bank (100% Free)
 * - 10 canonical wastewater engineering chapters paired with 3D visual labs, SVG mental models & AI Tutor.
 * - 12 core formula cards, 25 worked step-by-step problems, and 200 exam-grade balanced MCQs (4 tiers).
 * - Strict locale isolation: QCVN/TCVN standards appear strictly in VI; EN/ES/JA/ZH/AR use EPA/Title 22/ISO.
 * - Public-safe attribution: international handbooks & public statutory standards only (zero private textbook citations).
 */
window.WT_STUDY_PACK_DATA = {
  "meta": {
    "totalHandbook": 12,
    "totalProblems": 50,
    "totalQuiz": 200,
    "freeQuiz": 200,
    "tiers": {
      "t1": 50,
      "t2": 50,
      "t3": 50,
      "t4": 50
    },
    "proServerBacked": false,
    "studentFreeAll": true,
    "totalChapters": 10
  },
  "handbook": [
    {
      "id": "M01",
      "free": true,
      "cat": "loading",
      "lab": "../simulations/exam_math_intuition_lab.html",
      "en": {
        "title": "1. Mass Loading: The 8.34 Davidson Pie & SI Rule",
        "formula": "US: lbs/day = Flow (MGD) × Conc (mg/L) × 8.34\nSI: kg/day = [Q (m³/d) × C (mg/L)] / 1,000",
        "ranges": "1 gal H₂O = 8.34 lbs · 1 MGD = 8.34 million lbs/day · 1 mg/L = 1 ppm = 1 g/m³",
        "trap": "Exam Trap: Never plug gpm or m³/h directly into 8.34! Convert gpm → MGD (× 1440 / 1,000,000) or m³/h → m³/d (× 24) first.",
        "labLabel": "Open 8.34 Davidson Pie Lab →"
      },
      "vi": {
        "title": "1. Tải Lượng Ô Nhiễm: Quy Tắc SI & Bánh 8,34 (Davidson Pie)",
        "formula": "Hệ SI: kg/ngày = [Q (m³/ngày) × C (mg/L)] / 1.000\nHệ Mỹ (US): lbs/day = Flow (MGD) × Conc (mg/L) × 8,34",
        "ranges": "1 mg/L = 1 g/m³ · 1 kg = 1.000 g · 1 gal nước = 8,34 lbs · 1 MGD ≈ 3.785 m³/ngày",
        "trap": "Bẫy hay sai: Nhập nhầm Q theo m³/h thay vì m³/ngày (quên × 24), hoặc quên chia 1.000 khi đổi từ g sang kg.",
        "labLabel": "Mở bài mô phỏng Công thức 8,34 →"
      },
      "ch": "ch01"
    },
    {
      "id": "M02",
      "free": true,
      "cat": "hydraulics",
      "lab": "../simulations/hydraulic_profile_lab.html",
      "en": {
        "title": "2. Tank Geometry (0.785 D²), HRT, SOR & Weir Loading",
        "formula": "Circular Area: A = 0.785 × D²   |   Volume: V = A × H\nHRT (h) = V / Q_h   |   SOR = Q / A   |   WOR = Q / (π × D)",
        "ranges": "Primary clarifier SOR: 30–50 m³/m²·d (800–1,200 gpd/ft²); Secondary SOR: 16–28 m³/m²·d (400–700 gpd/ft²); WOR ≤ 125–185 m³/m·d",
        "trap": "Exam Trap: Mixing Radius (r) and Diameter (D)! Using 0.785 × r² underestimates area by 4×. Always use D² with 0.785 (π/4).",
        "labLabel": "Open Hydraulic Profile Lab →"
      },
      "vi": {
        "title": "2. Hình Học Bể Tròn (0,785 D²), HRT, Tải Bề Mặt SOR & Máng Tràn",
        "formula": "Diện tích bể tròn: A = 0,785 × D²   |   Thể tích: V = A × H\nHRT (giờ) = V / Q_giờ   |   SOR = Q / A   |   WOR = Q / (π × D)",
        "ranges": "Lắng sơ cấp SOR: 30–50 m³/m²·ngày; Lắng thứ cấp sinh học SOR: 16–28 m³/m²·ngày (q_max ≤ 1,2–1,5 m/h); Máng tràn WOR ≤ 125–185 m³/m·ngày",
        "trap": "Bẫy hay sai: Lấy bán kính R thay vào công thức 0,785 × D² khiến diện tích bể bị hụt đi đúng 4 lần! Hoặc tính SOR bằng Q_tb mà quên kiểm tra Q_max giờ cao điểm.",
        "labLabel": "Mở bài mô phỏng Mặt cắt Thủy lực HGL →"
      },
      "ch": "ch09"
    },
    {
      "id": "M03",
      "free": true,
      "cat": "biology",
      "lab": "../simulations/alkalinity_nitrification_lab.html",
      "en": {
        "title": "3. The 7.14 Alkalinity Rule & Denitrification Recovery",
        "formula": "Alkalinity Consumed = 7.14 mg CaCO₃ per mg NH₄⁺-N oxidized\nAlkalinity Recovered (Anoxic) = 3.57 mg CaCO₃ per mg NO₃⁻-N reduced\nTarget Residual Alkalinity ≥ 50–100 mg/L as CaCO₃ (pH 6.8–7.6)",
        "ranges": "O₂ demand for nitrification: 4.57 mg O₂ / mg NH₄⁺-N · Soda ash Na₂CO₃: ~1.06 mg per mg CaCO₃ · Baking soda NaHCO₃: ~1.68 mg per mg CaCO₃",
        "trap": "Exam & Field Trap: Ignoring residual alkalinity! If influent has 150 mg/L CaCO₃ and 25 mg/L NH₄⁺-N nitrifies (25 × 7.14 = 178.5 mg/L), alkalinity hits ZERO and pH crashes below 6.0, killing nitrifiers.",
        "labLabel": "Open 7.14 Alkalinity Crash Lab →"
      },
      "vi": {
        "title": "3. Quy Tắc 7,14 Kiềm Nitrat Hóa & Hồi Kiềm Thiếu Khí (3,57)",
        "formula": "Tiêu thụ kiềm (Hiếu khí): 7,14 mg CaCO₃ / mg NH₄⁺-N bị oxy hóa\nThu hồi kiềm (Thiếu khí): 3,57 mg CaCO₃ / mg NO₃⁻-N bị khử\nĐộ kiềm dư tối thiểu đầu ra ≥ 50–100 mg CaCO₃/L (giữ pH 6,8–7,6)",
        "ranges": "Oxy lý thuyết cho Nitrat hóa: 4,57 mg O₂/mg NH₄⁺-N · Bù kiềm: ~1,68 mg NaHCO₃ hoặc ~1,06 mg Na₂CO₃ cho mỗi 1 mg CaCO₃ thiếu hụt",
        "trap": "Bẫy thực chiến: Nước thải mềm (độ kiềm < 150 mg/L) nhưng Amoni cao (> 30 mg/L) — nếu chạy hiếu khí thuần không có ngăn Anoxic hồi kiềm, pH tụt thẳng dưới 6,0 làm chết sạch vi khuẩn Nitrat hóa.",
        "labLabel": "Mở bài mô phỏng Quy tắc 7,14 Kiềm →"
      },
      "ch": "ch05"
    },
    {
      "id": "M04",
      "free": true,
      "cat": "biology",
      "lab": "../simulations/aerotank_ecosystem.html",
      "en": {
        "title": "4. F/M Ratio, MCRT/SRT, SVI & Bulking vs. Rising Sludge",
        "formula": "F/M = (Q × BOD_in) / (V_aer × MLVSS)\nSRT (d) = (V_aer × MLSS) / (Q_was × X_was + Q_eff × TSS_eff)\nSVI (mL/g) = (SV30 mL/L × 1,000) / MLSS (mg/L)",
        "ranges": "Conventional F/M: 0.20–0.40 d⁻¹; Extended Aeration: 0.05–0.15 d⁻¹ · Healthy SVI: 80–150 mL/g (>150 = bulking) · BOD:N:P = 100:5:1",
        "trap": "Exam Trap: Bulking (SVI > 150, filamentous) vs. Rising Sludge (healthy SVI, clumps floating with N₂ bubbles from clarifier denitrification). Opposite fixes! Never waste sludge blindly for rising sludge — raise RAS rate instead.",
        "labLabel": "Open Aerotank Ecosystem Lab →"
      },
      "vi": {
        "title": "4. Tỷ Số F/M, Tuổi Bùn SRT/MCRT, SVI & Bùn Nổi vs. Bùn Khó Lắng",
        "formula": "F/M = (Q × BOD_vào) / (V_aer × MLVSS)\nSRT (ngày) = (V_aer × MLSS) / (Q_xả × X_bùn_xả + Q_ra × TSS_ra)\nSVI (mL/g) = (SV30 mL/L × 1.000) / MLSS (mg/L)",
        "ranges": "F/M chuẩn CAS: 0,20–0,40 ngày⁻¹; Sục khí kéo dài: 0,05–0,15 ngày⁻¹ · SVI tốt: 80–150 mL/g (>150 = bùn sợi bulking) · BOD₅:N:P = 100:5:1",
        "trap": "Bẫy vận hành kinh điển: Nhầm giữa Bulking (vi khuẩn sợi, SVI > 150) với Bùn nổi do khử Nitrat trong bể lắng (cục bùn nổi kèm bọt N₂). Xử lý trái ngược hoàn toàn: bùn nổi do N₂ phải TĂNG tuần hoàn RAS để đẩy bùn ra khỏi bể lắng nhanh hơn!",
        "labLabel": "Mở bài mô phỏng Hệ sinh thái Aerotank →"
      },
      "ch": "ch04"
    },
    {
      "id": "M05",
      "free": true,
      "cat": "biology",
      "lab": "../simulations/oxygen_zones_triad.html",
      "en": {
        "title": "5. Redox Triad (Aerobic / Anoxic / Anaerobic) & Sidestream Anammox",
        "formula": "Aerobic: Free O₂ (DO > 1.5–2.0 mg/L, ORP +100 to +300 mV)\nAnoxic: No free O₂ (DO < 0.3–0.5), bound O₂ in NO₃⁻ (ORP −50 to +50 mV)\nAnaerobic: Neither O₂ nor NO₃⁻ (ORP < −200 mV → CH₄ / Bio-P release)",
        "ranges": "Internal Nitrate Recycle (IR): 200–400% Q · Sidestream Anammox saves ~60% O₂ and 100% external carbon",
        "trap": "Exam Trap: Calling an Anoxic tank 'Anaerobic'! If NO₃⁻ enters an Anaerobic Bio-P selector, denitrifiers steal VFA carbon and destroy biological phosphorus removal.",
        "labLabel": "Open Oxygen Zones Triad Lab →"
      },
      "vi": {
        "title": "5. Bộ Ba Vùng Oxy (Hiếu / Thiếu / Kỵ Khí) & Anammox Dòng Phụ",
        "formula": "Hiếu khí (Aerobic): Có O₂ hòa tan (DO > 1,5–2,0 mg/L, ORP +100..+300 mV)\nThiếu khí (Anoxic): Không O₂ tự do (DO < 0,3), có NO₃⁻ (ORP −50..+50 mV)\nKỵ khí (Anaerobic): Không O₂, không NO₃⁻ (ORP < −200 mV → sinh CH₄ / nhả P)",
        "ranges": "Tuần hoàn nội bộ khử Nitrat (IR): 200–400% Q · Anammox tiết kiệm ~60% oxy & 100% nguồn cacbon ngoài",
        "trap": "Bẫy hay nhầm: Dùng lẫn chữ 'Kỵ khí' cho ngăn 'Thiếu khí (Anoxic)'. Nếu nước giàu NO₃⁻ lọt vào ngăn Kỵ khí (Bio-P), vi khuẩn khử Nitrat cướp sạch VFA làm hỏng quá trình khử Photpho sinh học.",
        "labLabel": "Mở bài mô phỏng 3 Vùng Oxy →"
      },
      "ch": "ch05"
    },
    {
      "id": "M06",
      "free": true,
      "cat": "pretreat",
      "lab": "../simulations/grit_chamber_vortex.html",
      "en": {
        "title": "6. Pre-Treatment: 0.3 m/s Grit, DAF 5-Bar & MBR Fine Screens",
        "formula": "Grit Chamber: v_helical = 0.25–0.30 m/s (sand SG 2.65 sinks, organics SG 1.05 float)\nDAF Air-to-Solids: A/S = (1.3 × s_a × (f·P − 1) × R) / (S_a × Q)\nRapid Mix Coagulation: G = 600–1,000 s⁻¹, t = 15–45 s (Gt = 15k–30k)",
        "ranges": "DAF saturator: 4–6 bar (60–90 psi), recycle R = 15–30% Q, bubbles 30–60 μm · MBR fine screen: 1–2 mm perforated punch-hole",
        "trap": "Field Trap: Specifying 2 mm wedge-wire slotted bars ahead of MBR hollow fibers — hair slips lengthwise through slots and braids membranes! Always use 1–2 mm punch-hole drum screens.",
        "labLabel": "Open Grit & DAF Labs →"
      },
      "vi": {
        "title": "6. Tiền Xử Lý: Lắng Cát 0,3 m/s, DAF 5 Bar & Song Chắn Rác Tinh MBR",
        "formula": "Bể lắng cát: v_xoáy = 0,25–0,30 m/s (cát SG 2,65 lắng, hữu cơ SG 1,05 trôi)\nTỷ số khí/rắn DAF: A/S = 0,01–0,04 kg khí/kg TSS\nKhuấy nhanh keo tụ: G = 600–1.000 s⁻¹, t = 15–45 s (G·t = 15.000–30.000)",
        "ranges": "Bình bão hòa DAF: 4–6 bar, tuần hoàn R = 15–30% Q, bọt khí 30–60 μm · Lọc rác tinh MBR: lưới đục lỗ tròn 1–2 mm",
        "trap": "Bẫy thiết kế MBR: Dùng lược khe rãnh (wedge-wire) thay vì lưới đục lỗ tròn (punch-hole) 1–2 mm — sợi tóc sẽ lọt dọc theo khe rồi bện chặt vào bó màng sợi rỗng!",
        "labLabel": "Mở bài mô phỏng Bể lắng cát 0,3 m/s →"
      },
      "ch": "ch02"
    },
    {
      "id": "M07",
      "free": true,
      "cat": "biology",
      "lab": "../simulations/uasb_biogas_lab.html",
      "en": {
        "title": "7. High-Rate Anaerobic UASB & Biogas Methane Yield",
        "formula": "OLR = (Q × COD_in) / V_UASB   |   v_up = Q / A_UASB\nTheoretical CH₄ = 0.35 Nm³ CH₄ per kg COD removed (at STP)\nBiogas (~65–70% CH₄) ≈ 0.50 Nm³ per kg COD removed",
        "ranges": "UASB OLR: 5–15 kg COD/m³·d · Upflow velocity v_up: 0.5–1.0 m/h (peak ≤ 1.5 m/h) · Temp: Mesophilic 30–37 °C · pH: 6.8–7.4",
        "trap": "Design Trap: Exceeding v_up > 1.5 m/h washes out dense granular sludge through the 3-phase gas-liquid-solid (GLS) separator!",
        "labLabel": "Open UASB Biogas Lab →"
      },
      "vi": {
        "title": "7. Kỵ Khí Tải Cao UASB & Sản Lượng Khí Sinh Học Biogas",
        "formula": "Tải hữu cơ OLR = (Q × COD_vào) / V_UASB   |   v_dâng = Q / A_bể\nSản lượng CH₄ lý thuyết = 0,35 Nm³ CH₄ / kg COD khử (đktc)\nTổng Biogas (~65–70% CH₄) ≈ 0,50 Nm³ / kg COD khử",
        "ranges": "OLR UASB: 5–15 kg COD/m³·ngày · Vận tốc dâng v_up: 0,5–1,0 m/h (đỉnh ≤ 1,5 m/h) · Nhiệt độ ấm 30–37 °C · pH 6,8–7,4",
        "trap": "Bẫy thủy lực: Để vận tốc dâng v_up vượt 1,5 m/h (hoặc mất cân bằng pH < 6,5 do tích tụ VFA) sẽ cuốn trôi toàn bộ tầng bùn hạt kỵ khí qua bộ tách 3 pha GLS!",
        "labLabel": "Mở bài mô phỏng Kỵ khí UASB →"
      },
      "ch": "ch06"
    },
    {
      "id": "M08",
      "free": true,
      "cat": "chemical",
      "lab": "../simulations/custom_process_builder.html",
      "en": {
        "title": "8. Disinfection CT, Commercial Chemical Purity (12.5% / 65%) & Dosing Pumps",
        "formula": "CT = C_residual (mg/L) × t_10 (min)\nCommercial Mass = Pure Cl₂ Required / (% Active Purity)\nDosing Pump L/h = (Pure kg/d × 1,000) / (C_solution g/L × Active Hours/day)",
        "ranges": "Chlorine contact t ≥ 30 min at Q_peak (baffled L:W ≥ 40:1) · NaOCl liquid: 10–12.5% (~120–150 g/L Cl₂) · HTH Ca(OCl)₂: 65% active",
        "trap": "Classic Exam & Site Trap: (1) Forgetting to divide by 0.65 (HTH) or 0.125 (bleach). (2) Sizing a dosing pump for 24 h/d when the PLC runs it 30-min ON / 30-min OFF (only 12 active hours → pump needs 2× flow!).",
        "labLabel": "Open Process Builder →"
      },
      "vi": {
        "title": "8. Khử Trùng CT, Bẫy Độ Tinh Khiết Clo (12,5% / 65%) & Bơm Định Lượng",
        "formula": "CT = C_clo_dư (mg/L) × t_10 (phút)\nLượng hóa chất thương mại = Lượng Clo tinh khiết / (% Hoạt tính)\nLưu lượng bơm (L/h) = Thể tích dung dịch pha (L/ngày) / Số giờ bơm chạy thực tế",
        "ranges": "Bể tiếp xúc Clo t ≥ 30 phút tại Q_max giờ (zíc-zắc L:B ≥ 40:1) · Javen NaOCl: 10–12,5% · Clorine bột Ca(OCl)₂: 65–70%",
        "trap": "Bẫy thực chiến chết người: (1) Quên chia cho 0,65 (bột Clo 65%) hoặc 0,125 (Javen). (2) Chia cho 24 giờ khi tủ điện cài bơm chạy luân phiên 30 phút ON / 30 phút OFF (chỉ chạy 12h/ngày → bơm bị thiếu công suất đúng 2 lần!).",
        "labLabel": "Mở Bộ dựng sơ đồ công nghệ →"
      },
      "ch": "ch08"
    },
    {
      "id": "M09",
      "free": true,
      "cat": "sludge",
      "lab": "../simulations/sludge_dewatering_lab.html",
      "en": {
        "title": "9. Sludge Dewatering (20× Rule) & Van Kleeck Digester VSR",
        "formula": "Volume Balance: V₁ × DS₁% = V₂ × DS₂%   ⇒   Volume Cut = 1 − (DS₁ / DS₂)\nVan Kleeck VSR (%) = [(VS_in − VS_out) / (VS_in − VS_in × VS_out)] × 100",
        "ranges": "WAS 1% DS (99% water) → Dewatered Cake 20% DS (80% water) = 95% volume cut (20× smaller!) · Polymer dose: 3–8 kg/ton DS",
        "trap": "Exam Trap: Computing VSR as simple (VS_in − VS_out)/VS_in! That ignores mass loss of total solids — always use Van Kleeck with decimal fractions (e.g., 70% = 0.70).",
        "labLabel": "Open Sludge Dewatering Lab →"
      },
      "vi": {
        "title": "9. Ép Bùn (Quy Tắc Giảm 20 Lần) & Công Thức Van Kleeck VSR",
        "formula": "Cân bằng thể tích bùn: V₁ × DS₁% = V₂ × DS₂%  ⇒  Giảm thể tích = 1 − (DS₁/DS₂)\nVan Kleeck VSR (%) = [(VS_vào − VS_ra) / (VS_vào − VS_vào × VS_ra)] × 100",
        "ranges": "Bùn 1% DS (ẩm 99%) → Ép đạt 20% DS (ẩm 80%) giảm 95% thể tích (nhỏ đi 20 lần!) · Liều Polymer: 3–8 kg/tấn bùn khô",
        "trap": "Bẫy thi & thực tế: (1) Quên tính VSR bằng Van Kleeck (dùng tỷ lệ thập phân 0,70 thay vì 70). (2) Quên cộng tải COD/NH₄⁺ từ nước tách bùn (filtrate) hồi lưu về bể điều hòa!",
        "labLabel": "Mở bài mô phỏng Ép tách nước bùn →"
      },
      "ch": "ch06"
    },
    {
      "id": "M10",
      "free": true,
      "cat": "hydraulics",
      "lab": "../simulations/aeration_vfd_lab.html",
      "en": {
        "title": "10. Pump Pressure (2.31 ft/PSI), NPSH & VFD Affinity Laws (P ∝ N³)",
        "formula": "Head: 1 PSI = 2.31 ft H₂O (1 bar = 10.2 m H₂O)\nAffinity Laws: Q₂/Q₁ = N₂/N₁  |  H₂/H₁ = (N₂/N₁)²  |  P₂/P₁ = (N₂/N₁)³\nHydraulic Power (kW) = (Q_m³/h × H_m × 9.81) / (3,600 × η_pump × η_motor)",
        "ranges": "Cavitation prevention: NPSHa > NPSHr + 0.5–1.0 m · Cutting VFD speed 20% (0.8×) cuts centrifugal power by ~49% (0.8³ = 0.512)!",
        "trap": "Exam Trap: Applying P ∝ N³ to a constant-static-head submersible pump or positive-displacement blower! Cube law works cleanly for friction-dominated centrifugal systems; static head shifts the operating curve.",
        "labLabel": "Open Aeration VFD Lab →"
      },
      "vi": {
        "title": "10. Thủy Lực Bơm (1 bar = 10,2 m), NPSH & Biến Tần VFD (P ∝ N³)",
        "formula": "Cột áp: 1 bar = 10,2 m H₂O  |  1 PSI = 2,31 ft H₂O\nĐịnh luật đồng dạng: Q₂/Q₁ = N₂/N₁  |  H₂/H₁ = (N₂/N₁)²  |  P₂/P₁ = (N₂/N₁)³\nCông suất điện (kW) = (Q_m³/h × H_m × 9,81) / (3.600 × η_bơm × η_động_cơ)",
        "ranges": "Chống xâm thực (Cavitation): NPSHa > NPSHr + 0,5–1,0 m · Giảm tốc độ VFD 20% (0,8×) giúp tiết kiệm ~49% điện năng (0,8³ = 0,512)!",
        "trap": "Bẫy kỹ thuật: Áp dụng máy móc định luật lập phương P ∝ N³ cho bơm có cột áp tĩnh quá lớn (ví dụ bơm nâng nước lên tháp cao) — khi giảm tần số quá sâu, cột áp bơm giảm theo N² sẽ không thắng nổi cột áp tĩnh (Q = 0)!",
        "labLabel": "Mở bài mô phỏng Biến tần Sục khí VFD →"
      },
      "ch": "ch09"
    },
    {
      "id": "M11",
      "free": true,
      "cat": "reuse",
      "lab": "../simulations/cooling_tower_reuse_lab.html",
      "en": {
        "title": "11. Cooling Tower Reuse (SiO₂ ≤ 150 mg/L), CoC & Membrane Flux",
        "formula": "Cycles of Concentration: CoC = C_basin / C_makeup = Makeup / Blowdown\nMax Safe CoC (Silica) = 150 mg/L ÷ SiO₂_makeup\nBlowdown = Evaporation / (CoC − 1)",
        "ranges": "ASHRAE / CTI 159 basin ceilings: SiO₂ ≤ 150 mg/L, Ca ≤ 650 mg/L, Cl⁻ < 250 mg/L (SS304) · UF flux: 40–75 LMH · RO flux: 14–20 LMH",
        "trap": "Design Trap: Running reclaimed makeup with 40 mg/L SiO₂ at CoC = 5 → basin silica hits 200 mg/L and forms glass-hard amorphous silica scale that acid CANNOT dissolve! Use Split-Stream RO to cut makeup SiO₂.",
        "labLabel": "Open Cooling Tower Reuse Lab →"
      },
      "vi": {
        "title": "11. Tái Sử Dụng Nước Tháp Giải Nhiệt (SiO₂ ≤ 150 mg/L), CoC & Màng UF/RO",
        "formula": "Chu kỳ cô đặc: CoC = C_bể_tháp / C_nước_bù = Q_nước_bù / Q_xả_đáy\nCoC tối đa theo Silica = 150 mg/L ÷ SiO₂_nước_bù\nLưu lượng xả đáy (Blowdown) = Q_bay_hơi / (CoC − 1)",
        "ranges": "Trần ASHRAE / CTI 159: SiO₂ ≤ 150 mg/L, Cl⁻ < 250 mg/L (inox 304) · Thông lượng UF: 40–75 LMH · RO: 14–20 LMH",
        "trap": "Bẫy thiết kế Data Center: Dùng nước tái sử dụng có SiO₂ = 40 mg/L chạy CoC = 5 → Silica trong bể lên 200 mg/L đóng cáu thủy tinh cứng như đá, rửa axit cũng KHÔNG tan! Phải tách nhánh RO (Split-Stream RO) hạ Silica.",
        "labLabel": "Mở bài mô phỏng Tháp giải nhiệt & RO →"
      },
      "ch": "ch07"
    },
    {
      "id": "M12",
      "free": true,
      "cat": "standards",
      "lab": "../simulations/tank_buoyancy_lab.html",
      "en": {
        "title": "12. US Reuse Standards (Title 22 §60306) & Civil Buoyancy / H₂S Limits",
        "formula": "Buoyancy Safety Factor: FS = (W_concrete + W_soil + W_piles) / (γ_w × V_submerged) ≥ 1.20\nSewer H₂S Prevention: Minimum self-cleansing velocity v ≥ 0.6–0.75 m/s (2.0–2.5 ft/s)",
        "ranges": "CA Title 22 Tertiary: Media ≤ 2 NTU (24h avg), Membrane ≤ 0.2 NTU, Total Coliform ≤ 2.2 MPN/100 mL (7-d median), Chlorine CT ≥ 450 mg·min/L",
        "trap": "Civil & Sewer Trap: Checking tank flotation while FULL of water! Underground tanks pop out of the ground when drained EMPTY during maintenance in a high water table.",
        "labLabel": "Open Tank Buoyancy Lab →"
      },
      "vi": {
        "title": "12. Quy Chuẩn Việt Nam 2025–2026 (QCVN 14 & 40) + Chống Đẩy Nổi Bể Ngầm",
        "formula": "Hệ số chống đẩy nổi bể ngầm (khi RÚT CẠN): FS = (W_bê_tông + W_ma_sát + W_cọc) / (γ_n × V_chìm) ≥ 1,20\nChống ăn mòn H₂S vòm cống: Giữ vận tốc tự làm sạch v ≥ 0,6–0,75 m/s",
        "ranges": "QCVN 14:2025/BTNMT (Bảng 1 ≤ 2.000 m³/ng, BỎ hệ số K) — Cột A: BOD₅ ≤ 30, COD ≤ 80, TSS ≤ 50, NH₄⁺-N ≤ 4,0, TN ≤ 25 mg/L · QCVN 40:2025 (Cột A ≤ 2.000 m³/ng, BỎ Kq/Kf): BOD₅ ≤ 40, COD ≤ 65 mg/L",
        "trap": "Bẫy pháp lý & kết cấu 2026: (1) Vẫn áp dụng hệ số Kq/Kf cũ của QCVN 14:2008 và 40:2011 (đã bị bãi bỏ ở bản 2025!). (2) Quên kiểm tra lực đẩy nổi khi bể ngầm HÚT CẠN bảo trì giữa mùa mưa.",
        "labLabel": "Mở bài mô phỏng Chống đẩy nổi bể ngầm →"
      },
      "ch": "ch10"
    }
  ],
  "problems": [
    {
      "id": "P01",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "Davidson Pie (8.34): Converting gpm Flow to Daily BOD Load",
        "q": "A plant receives 1,250 gpm of raw sewage with an average BOD₅ of 240 mg/L. What is the daily BOD₅ loading in lbs/day?",
        "trap": "Plugging 1,250 gpm straight into 8.34 without converting to MGD first.",
        "steps": [
          "Convert gpm to MGD: Q = (1,250 gal/min × 1,440 min/day) / 1,000,000 = 1.80 MGD.",
          "Apply Davidson Pie: Load = 1.80 MGD × 240 mg/L × 8.34 lbs/gal.",
          "Load = 3,602.88 lbs/day ≈ 3,603 lbs/day."
        ],
        "ans": "3,603 lbs/day"
      },
      "en_si": {
        "title": "SI Daily BOD₅ Mass Loading from Hourly Flow (m³/h → m³/d Trap)",
        "q": "A plant receives an average flow of 62.5 m³/h with influent BOD₅ of 240 mg/L. What is the daily BOD₅ loading in kg/d?",
        "trap": "Plugging 62.5 m³/h straight into (Q × C)/1,000 without multiplying by 24 h/d first (24× underestimate!).",
        "steps": [
          "Convert hourly flow to daily flow: Q = 62.5 m³/h × 24 h/d = 1,500 m³/d.",
          "Apply SI mass loading rule: L_BOD = (Q × C) / 1,000 = (1,500 × 240) / 1,000.",
          "Result: L_BOD = 360 kg BOD₅/d."
        ],
        "ans": "360 kg BOD₅/d"
      },
      "vi": {
        "title": "Tải lượng BOD₅ ngày khi lưu lượng cho theo m³/h (Bẫy đổi đơn vị)",
        "q": "Một trạm tiếp nhận lưu lượng trung bình 62,5 m³/h với BOD₅ đầu vào 240 mg/L. Tải lượng BOD₅ mỗi ngày là bao nhiêu kg/ngày?",
        "trap": "Lấy thẳng 62,5 × 240 / 1.000 mà quên nhân 24 giờ/ngày (sai hụt 24 lần!).",
        "steps": [
          "Đổi lưu lượng sang m³/ngày: Q = 62,5 m³/h × 24 h/ngày = 1.500 m³/ngày.",
          "Áp dụng công thức tải lượng hệ SI: L_BOD = (Q × C) / 1.000 = (1.500 × 240) / 1.000.",
          "Kết quả: L_BOD = 360 kg BOD₅/ngày."
        ],
        "ans": "360 kg BOD₅/ngày"
      },
      "ch": "ch01",
      "code": "1.1",
      "level": "core"
    },
    {
      "id": "P14",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "BOD₅ 5-Day Lab Dilution Bottle (Unseeded Formula)",
        "q": "A 15 mL wastewater sample is placed in a standard 300 mL BOD bottle and filled with dilution water. Initial DO = 8.4 mg/L; after 5 days at 20 °C, final DO = 3.9 mg/L. Calculate BOD₅.",
        "trap": "Forgetting that P = sample_mL / 300 (must verify DO drop ≥ 2.0 mg/L and final DO ≥ 1.0 mg/L).",
        "steps": [
          "Check QA validity: DO depletion = 8.4 − 3.9 = 4.5 mg/L (≥ 2.0 ✓) and final DO = 3.9 mg/L (≥ 1.0 ✓).",
          "Dilution fraction P = 15 / 300 = 0.05.",
          "BOD₅ = (8.4 − 3.9) / 0.05 = 90.0 mg/L."
        ],
        "ans": "90.0 mg/L"
      },
      "vi": {
        "title": "Công thức thí nghiệm BOD₅ chai pha loãng 300 mL (Kiểm tra điều kiện hợp lệ)",
        "q": "Lấy 15 mL mẫu nước thải cho vào chai BOD chuẩn 300 mL, thêm nước pha loãng đầy chai. DO ban đầu = 8,4 mg/L; sau 5 ngày ở 20 °C, DO còn 3,9 mg/L. Tính BOD₅.",
        "trap": "Quên kiểm tra 2 điều kiện hợp lệ của phép thử (ΔDO ≥ 2,0 mg/L và DO_cuối ≥ 1,0 mg/L) hoặc đảo ngược tỷ lệ P.",
        "steps": [
          "Kiểm tra độ tin cậy: ΔDO = 8,4 − 3,9 = 4,5 mg/L (≥ 2,0 ✓); DO_cuối = 3,9 mg/L (≥ 1,0 ✓).",
          "Hệ số pha loãng P = 15 / 300 = 0,05.",
          "BOD₅ = (8,4 − 3,9) / 0,05 = 90,0 mg/L."
        ],
        "ans": "90,0 mg/L"
      },
      "ch": "ch01",
      "code": "1.2",
      "level": "core"
    },
    {
      "id": "P15",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "Gravimetric Lab TSS & VSS (105 °C & 550 °C Muffle Furnace)",
        "q": "A 50 mL mixed-liquor sample is filtered. Clean filter = 1.2100 g; dried at 105 °C = 1.3850 g; ignited at 550 °C = 1.2520 g. Compute MLSS (TSS) and % Volatile (VSS/TSS).",
        "trap": "Subtracting the clean filter from the 550 °C weight to get VSS! The 550 °C residue is FIXED (ash) solids; VSS = W_105 − W_550.",
        "steps": [
          "Total solids on filter = (1.3850 − 1.2100) g = 0.1750 g = 175 mg.",
          "MLSS = (175 mg × 1,000 mL/L) / 50 mL = 3,500 mg/L.",
          "Volatile solids burned off = (1.3850 − 1.2520) g = 0.1330 g = 133 mg → MLVSS = (133 × 1,000) / 50 = 2,660 mg/L.",
          "% Volatile = 2,660 / 3,500 = 76.0%."
        ],
        "ans": "MLSS = 3,500 mg/L · MLVSS = 2,660 mg/L (76%)"
      },
      "vi": {
        "title": "Phép cân MLSS (105 °C) & MLVSS (nung 550 °C) trong phòng thí nghiệm",
        "q": "Lọc 50 mL mẫu bùn. Giấy lọc khô ban đầu = 1,2100 g; sau sấy 105 °C = 1,3850 g; sau nung lò 550 °C = 1,2520 g. Tính MLSS và MLVSS.",
        "trap": "Lấy (W_550 − W_giấy) rồi gọi là MLVSS — SAI! Phần còn lại sau nung 550 °C là tro vô cơ (FSS); phần bay mất (W_105 − W_550) mới là MLVSS.",
        "steps": [
          "Khối lượng cặn tổng = (1,3850 − 1,2100) = 0,1750 g = 175 mg ⇒ MLSS = (175 × 1.000) / 50 = 3.500 mg/L.",
          "Khối lượng hữu cơ cháy bay hơi = (1,3850 − 1,2520) = 0,1330 g = 133 mg ⇒ MLVSS = (133 × 1.000) / 50 = 2.660 mg/L (76%)."
        ],
        "ans": "MLSS = 3.500 mg/L · MLVSS = 2.660 mg/L (76%)"
      },
      "ch": "ch01",
      "code": "1.3",
      "level": "ops"
    },
    {
      "id": "P26",
      "ch": "ch01",
      "code": "1.4",
      "level": "ops",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "Population Equivalent (PE) & BOD₅/COD Biodegradability Ratio",
        "q": "A municipal wastewater plant receives Q = 2,400 m³/d with average BOD₅ = 300 mg/L and COD = 600 mg/L. Using the international standard 1 PE = 60 g BOD₅/(person·d) (Metcalf & Eddy 5e), calculate the daily BOD₅ load, the Population Equivalent (PE), and the BOD₅/COD biodegradability ratio.",
        "trap": "Forgetting to convert kg BOD₅/d to g BOD₅/d (dividing 720 by 60 to get 12 PE instead of 12,000 PE — off by 1,000×) or neglecting to use 0.06 kg/(PE·d).",
        "steps": [
          "Calculate daily BOD₅ mass load (SI rule): Load = (2,400 m³/d × 300 mg/L) / 1,000 = 720 kg BOD₅/d.",
          "Convert daily load to grams: 720 kg/d × 1,000 g/kg = 720,000 g BOD₅/d.",
          "Compute Population Equivalent: PE = 720,000 g/d ÷ 60 g/(person·d) = 12,000 PE.",
          "Evaluate biodegradability: BOD₅/COD = 300 / 600 = 0.50 (≥ 0.50 confirms readily biodegradable domestic sewage suitable for conventional biological treatment)."
        ],
        "ans": "720 kg BOD₅/d · 12,000 PE · BOD₅/COD = 0.50 (readily biodegradable)"
      },
      "vi": {
        "title": "Dân số tương đương (PE) & Tỷ số phân hủy sinh học BOD₅/COD",
        "q": "Một trạm xử lý nước thải đô thị tiếp nhận lưu lượng Q = 2.400 m³/ngày với BOD₅ = 300 mg/L và COD = 600 mg/L. Lấy tiêu chuẩn 1 PE = 60 g BOD₅/(người·ngày) (Metcalf & Eddy 5e; tham chiếu TCVN 7957:2023), hãy tính tải lượng BOD₅ ngày, dân số tương đương (PE) và đánh giá tỷ số BOD₅/COD.",
        "trap": "Quên đổi từ kg BOD₅/ngày sang g BOD₅/ngày (lấy thẳng 720 / 60 = 12 PE thay vì 12.000 PE — sai lệch 1.000 lần!) hoặc quên đổi 60 g thành 0,06 kg/(PE·ngày).",
        "steps": [
          "Tính tải lượng BOD₅ mỗi ngày theo hệ SI: Tải lượng = (2.400 m³/ngày × 300 mg/L) / 1.000 = 720 kg BOD₅/ngày.",
          "Đổi tải lượng sang đơn vị gam: 720 kg/ngày × 1.000 g/kg = 720.000 g BOD₅/ngày.",
          "Tính dân số tương đương: PE = 720.000 g/ngày ÷ 60 g/(người·ngày) = 12.000 PE.",
          "Đánh giá khả năng phân hủy sinh học: BOD₅/COD = 300 / 600 = 0,50 (≥ 0,50 chứng tỏ nước thải rất dễ xử lý bằng phương pháp sinh học truyền thống)."
        ],
        "ans": "720 kg BOD₅/ngày · 12.000 PE · BOD₅/COD = 0,50 (dễ phân hủy sinh học)"
      }
    },
    {
      "id": "P27",
      "ch": "ch01",
      "code": "1.5",
      "level": "design",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "Mass Balance of Two Blended Wastewater Streams (Flow-Weighted Concentration)",
        "q": "A treatment plant blends two streams in a junction box: Stream 1 (domestic sewage) with Q₁ = 1,200 m³/d and COD₁ = 400 mg/L, and Stream 2 (food-processing effluent) with Q₂ = 300 m³/d and COD₂ = 2,400 mg/L. Determine the total flow, total daily COD mass load, and flow-weighted blended COD concentration (Metcalf & Eddy 5e).",
        "trap": "Taking the simple arithmetic average (400 + 2,400) / 2 = 1,400 mg/L instead of a flow-weighted mass balance — overestimating influent COD by 75%!",
        "steps": [
          "Sum the combined flow: Q total = Q₁ + Q₂ = 1,200 + 300 = 1,500 m³/d.",
          "Calculate individual daily COD loads: Stream 1 = (1,200 × 400) / 1,000 = 480 kg COD/d; Stream 2 = (300 × 2,400) / 1,000 = 720 kg COD/d.",
          "Sum total COD mass load: Total load = 480 + 720 = 1,200 kg COD/d (note: the factory is only 20% of flow but contributes 60% of COD load).",
          "Compute flow-weighted blended concentration: COD mix = (1,200 kg/d × 1,000) / 1,500 m³/d = 800 mg/L."
        ],
        "ans": "Q = 1,500 m³/d · Total COD = 1,200 kg/d · Blended COD = 800 mg/L"
      },
      "vi": {
        "title": "Cân bằng vật chất khi hòa trộn hai dòng nước thải (Nồng độ trung bình gia quyền)",
        "q": "Một trạm xử lý gom hai dòng nước thải về hố trộn chung: Dòng 1 (sinh hoạt) có Q₁ = 1.200 m³/ngày, COD₁ = 400 mg/L; Dòng 2 (nhà máy thực phẩm) có Q₂ = 300 m³/ngày, COD₂ = 2.400 mg/L. Tính tổng lưu lượng, tổng tải lượng COD ngày và nồng độ COD sau hòa trộn (Metcalf & Eddy 5e).",
        "trap": "Lấy trung bình cộng đơn giản (400 + 2.400) / 2 = 1.400 mg/L thay vì lập cân bằng tải lượng theo lưu lượng — làm tính dư nồng độ COD tới 75%!",
        "steps": [
          "Tính tổng lưu lượng sau hòa trộn: Q tổng = Q₁ + Q₂ = 1.200 + 300 = 1.500 m³/ngày.",
          "Tính tải lượng COD từng dòng: Dòng 1 = (1.200 × 400) / 1.000 = 480 kg COD/ngày; Dòng 2 = (300 × 2.400) / 1.000 = 720 kg COD/ngày.",
          "Cộng tổng tải lượng COD: Tổng tải lượng = 480 + 720 = 1.200 kg COD/ngày (nhà máy chỉ chiếm 20% lưu lượng nhưng gánh tới 60% tải lượng COD).",
          "Tính nồng độ COD sau hòa trộn: COD trộn = (1.200 kg/ngày × 1.000) / 1.500 m³/ngày = 800 mg/L."
        ],
        "ans": "Q = 1.500 m³/ngày · Tổng COD = 1.200 kg/ngày · COD sau trộn = 800 mg/L"
      }
    },
    {
      "id": "P28",
      "ch": "ch02",
      "code": "2.1",
      "level": "core",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Fine Mechanical Screen: Approach Velocity & Clear Bar-Opening Area Check",
        "q": "A fine mechanical bar screen receives peak flow Qmax = 0.36 m³/s (1,296 m³/h) in a rectangular channel with water depth h = 0.60 m. The screen has clear bar spacing b = 12 mm and bar width s = 8 mm, and target clear-opening velocity is v = 0.80 m/s (WEF MOP 8 / Metcalf & Eddy 5e). Find the required net open area, gross channel cross-section, channel width W, and approach velocity.",
        "trap": "Sizing channel width directly from net area 0.45 m² (W = 0.75 m, ignoring 40% blockage by the steel bars) — actual velocity through the openings spikes to 1.33 m/s and forces rags straight through!",
        "steps": [
          "Compute the clear open-area fraction: f = b / (b + s) = 12 / (12 + 8) = 12 / 20 = 0.60 (60% open, 40% obstructed by bars).",
          "Find required net clear-opening area: A net = Qmax / v = 0.36 m³/s ÷ 0.80 m/s = 0.45 m².",
          "Convert to gross wetted channel cross-section: A gross = A net / f = 0.45 / 0.60 = 0.75 m².",
          "Solve for channel width and check approach velocity: W = A gross / h = 0.75 / 0.60 = 1.25 m; approach velocity v₀ = 0.36 / 0.75 = 0.48 m/s (≥ 0.40 m/s prevents upstream grit settling)."
        ],
        "ans": "A net = 0.45 m² · A gross = 0.75 m² · W = 1.25 m (approach v₀ = 0.48 m/s)"
      },
      "vi": {
        "title": "Song chắn rác tinh cơ khí: Kiểm tra vận tốc qua khe & Diện tích mương dẫn",
        "q": "Một song chắn rác tinh cơ khí tiếp nhận lưu lượng giờ lớn nhất Qmax = 0,36 m³/s (1.296 m³/h) trong mương chữ nhật có chiều sâu nước h = 0,60 m. Khe hở giữa các thanh b = 12 mm, bề rộng thanh s = 8 mm, vận tốc thiết kế qua khe hở v = 0,80 m/s (Metcalf & Eddy 5e; TCVN 7957:2023). Tính diện tích khe hở thực, tiết diện ướt toàn phần của mương, bề rộng mương W và vận tốc dòng đến.",
        "trap": "Tính thẳng bề rộng mương từ diện tích khe hở thực 0,45 m² (W = 0,75 m, bỏ quên 40% tiết diện bị thanh chắn chiếm chỗ) — làm vận tốc thực qua khe vọt lên 1,33 m/s, cuốn rác vải lọt qua song chắn!",
        "steps": [
          "Tính tỷ lệ diện tích khe hở thông thoáng: f = b / (b + s) = 12 / (12 + 8) = 12 / 20 = 0,60 (60% khe hở, 40% bị thanh chắn che khuất).",
          "Tính diện tích khe hở thực cần thiết: A thực = Qmax / v = 0,36 m³/s ÷ 0,80 m/s = 0,45 m².",
          "Quy đổi ra diện tích tiết diện ướt toàn phần của mương: A mương = A thực / f = 0,45 / 0,60 = 0,75 m².",
          "Tính bề rộng mương và kiểm tra vận tốc dòng đến: W = A mương / h = 0,75 / 0,60 = 1,25 m; vận tốc dòng đến v₀ = 0,36 / 0,75 = 0,48 m/s (≥ 0,40 m/s nên không bị lắng cát trước song chắn)."
        ],
        "ans": "A thực = 0,45 m² · A mương = 0,75 m² · W = 1,25 m (vận tốc đến v₀ = 0,48 m/s)"
      }
    },
    {
      "id": "P29",
      "ch": "ch02",
      "code": "2.2",
      "level": "core",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Aerated Grit Chamber: Volume, HRT & Air Supply Rate for 0.30 m/s Spiral Roll",
        "q": "Design a single-channel aerated grit chamber for peak hourly flow Qmax = 1,800 m³/h with a hydraulic retention time HRT = 3.0 min at peak flow and chamber length L = 15 m. To sustain a 0.30 m/s spiral roll velocity that scours organics off grit, apply a specific air supply rate of 0.45 m³/(min·m) of chamber length (Metcalf & Eddy 5e / WEF MOP 8). Determine chamber volume V, cross-section A (with W:H check), and total blower air flow.",
        "trap": "Sizing an aerated grit chamber on average flow instead of peak hourly flow (sand washes straight into clarifiers and digesters during storms) or violating the W:H ≈ 1:1–1.5:1 ratio so the 0.30 m/s spiral roll collapses.",
        "steps": [
          "Convert peak flow to per-minute units: Qmax = 1,800 m³/h ÷ 60 min/h = 30.0 m³/min.",
          "Calculate effective chamber volume at peak HRT: V = 30.0 m³/min × 3.0 min = 90.0 m³.",
          "Determine cross-section and geometry: A = V / L = 90.0 / 15 = 6.0 m² → select W = 2.5 m × H = 2.4 m (W:H = 1.04:1, inside the 1:1–1.5:1 spiral-roll range).",
          "Calculate total air supply rate: Q air = 0.45 m³/(min·m) × 15 m = 6.75 m³/min = 405 Nm³/h."
        ],
        "ans": "V = 90 m³ · A = 6.0 m² (2.5 × 2.4 m) · Q air = 6.75 m³/min (405 Nm³/h)"
      },
      "vi": {
        "title": "Bể lắng cát thổi khí: Thể tích, HRT & Lưu lượng khí tạo dòng xoắn 0,30 m/s",
        "q": "Thiết kế một ngăn bể lắng cát thổi khí cho lưu lượng giờ lớn nhất Qmax = 1.800 m³/h với thời gian lưu nước HRT = 3,0 phút tại Qmax và chiều dài bể L = 15 m. Để duy trì dòng xoắn 0,30 m/s tách chất hữu cơ khỏi hạt cát, chọn cường độ cấp khí 0,45 m³/(phút·m dài) (Metcalf & Eddy 5e; TCVN 7957:2023). Tính thể tích bể V, tiết diện ngang A (kiểm tra tỷ lệ B:H) và tổng lưu lượng khí cần cấp.",
        "trap": "Tính bể lắng cát theo lưu lượng trung bình thay vì lưu lượng giờ cao điểm Qmax (mùa mưa cát bị cuốn thẳng sang bể lắng I và bể kỵ khí) hoặc bỏ qua tỷ lệ B:H ≈ 1:1–1,5:1 khiến dòng xoắn 0,30 m/s bị phá vỡ.",
        "steps": [
          "Đổi lưu lượng đỉnh sang đơn vị phút: Qmax = 1.800 m³/h ÷ 60 = 30,0 m³/phút.",
          "Tính thể tích hữu ích của bể tại lưu lượng đỉnh: V = 30,0 m³/phút × 3,0 phút = 90,0 m³.",
          "Xác định tiết diện ngang và kích thước mặt cắt: A = V / L = 90,0 / 15 = 6,0 m² → chọn rộng B = 2,5 m × sâu H = 2,4 m (tỷ lệ B:H = 1,04:1, đạt chuẩn 1:1–1,5:1).",
          "Tính tổng lưu lượng khí thổi: Q khí = 0,45 m³/(phút·m) × 15 m = 6,75 m³/phút = 405 Nm³/h."
        ],
        "ans": "V = 90 m³ · A = 6,0 m² (2,5 × 2,4 m) · Q khí = 6,75 m³/phút (405 Nm³/h)"
      }
    },
    {
      "id": "P30",
      "ch": "ch02",
      "code": "2.3",
      "level": "ops",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Primary Clarifier Surface Overflow Rate (SOR) & Peak-Hour Check",
        "q": "A wastewater plant has an average daily flow Q avg = 12,000 m³/d with a peak hourly factor PF = 2.0 (Q peak = 24,000 m³/d). Primary treatment consists of 2 parallel circular clarifiers, each with diameter D = 16 m. Calculate the total surface area and check both average and peak-hour Surface Overflow Rates (SOR) against standard criteria (Metcalf & Eddy 5e / WEF MOP 8: 30–50 avg, ≤ 80–100 peak m³/(m²·d)).",
        "trap": "Computing the surface area of only 1 circular clarifier instead of 2 parallel tanks (doubling SOR to 59.7 / 119.4 m³/(m²·d)), or checking only Q avg while skipping the peak-hour washout check.",
        "steps": [
          "Calculate the surface area of one 16 m clarifier: A₁ = (π × D²) / 4 = 0.7854 × 16² = 201.06 m².",
          "Sum total surface area for 2 parallel tanks: A total = 2 × 201.06 = 402.12 m² (≈ 402.1 m²).",
          "Compute average SOR: SOR avg = 12,000 m³/d ÷ 402.12 m² = 29.8 m³/(m²·d) (right at the optimal 30–50 m³/(m²·d) design range).",
          "Compute peak-hour SOR: SOR peak = 24,000 m³/d ÷ 402.12 m² = 59.7 m³/(m²·d) (well within the ≤ 80–100 m³/(m²·d) peak-hour criterion → PASS)."
        ],
        "ans": "A total = 402.1 m² · SOR avg = 29.8 m³/(m²·d) · SOR peak = 59.7 m³/(m²·d) (PASS)"
      },
      "vi": {
        "title": "Kiểm tra tải trọng bề mặt (SOR) bể lắng đợt I ở lưu lượng trung bình & giờ cao điểm",
        "q": "Một nhà máy XLNT có lưu lượng trung bình Q tb = 12.000 m³/ngày, hệ số không điều hòa giờ lớn nhất PF = 2,0 (Q max = 24.000 m³/ngày). Cụm lắng đợt I gồm 2 bể lắng tròn hoạt động song song, mỗi bể có đường kính D = 16 m. Hãy tính tổng diện tích bề mặt và kiểm tra tải trọng bề mặt SOR ở cả Q tb lẫn Q max theo chuẩn Metcalf & Eddy 5e / WEF MOP 8 (30–50 tb; ≤ 80–100 m³/(m²·ngày) giờ cao điểm; tham chiếu TCVN 7957:2023).",
        "trap": "Chỉ tính diện tích cho 1 bể lắng thay vì nhân 2 bể chạy song song (làm SOR đội lên gấp đôi 59,7 / 119,4 m³/(m²·ngày)), hoặc chỉ kiểm tra Q tb mà bỏ quên kiểm tra rửa trôi cặn lúc Q max.",
        "steps": [
          "Tính diện tích bề mặt của 1 bể lắng tròn D = 16 m: A₁ = (π × D²) / 4 = 0,7854 × 16² = 201,06 m².",
          "Tính tổng diện tích mặt thoáng của 2 bể song song: A tổng = 2 × 201,06 = 402,12 m² (≈ 402,1 m²).",
          "Tính tải trọng bề mặt trung bình: SOR tb = 12.000 ÷ 402,12 = 29,8 m³/(m²·ngày) (sát ngưỡng tối ưu 30–50 m³/(m²·ngày)).",
          "Tính tải trọng bề mặt giờ cao điểm: SOR max = 24.000 ÷ 402,12 = 59,7 m³/(m²·ngày) (nhỏ hơn nhiều so với giới hạn ≤ 80–100 m³/(m²·ngày) → ĐẠT)."
        ],
        "ans": "A tổng = 402,1 m² · SOR tb = 29,8 m³/(m²·ngày) · SOR max = 59,7 m³/(m²·ngày) (ĐẠT)"
      }
    },
    {
      "id": "P31",
      "ch": "ch02",
      "code": "2.4",
      "level": "ops",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "Daily Wet Primary Sludge Volume from TSS Removal (4% Solids / 96% Moisture)",
        "q": "A primary clarifier treats Q = 10,000 m³/d with influent TSS = 260 mg/L and achieves 60% TSS removal. Primary underflow sludge is withdrawn at 4.0% dry solids (96.0% moisture). Assuming wet sludge density ρ = 1,000 kg/m³ (40 kg dry solids/m³; Metcalf & Eddy 5e), calculate the daily dry solids captured and wet sludge volume pumped to digestion.",
        "trap": "Confusing 96% moisture with 96% solids (dividing by 0.96 to get 1.63 m³/d — off by 24×!), or forgetting to divide dry solids mass by the 0.04 solids fraction.",
        "steps": [
          "Find the TSS concentration removed across primary clarification: ΔTSS = 260 mg/L × 0.60 = 156 mg/L.",
          "Calculate daily dry solids mass captured: M dry = (10,000 m³/d × 156 mg/L) / 1,000 = 1,560 kg DS/d.",
          "Express solids concentration of 4.0% wet sludge: 0.04 × 1,000 kg/m³ = 40 kg DS/m³.",
          "Compute daily wet primary sludge volume: V sludge = 1,560 kg DS/d ÷ 40 kg DS/m³ = 39.0 m³/d."
        ],
        "ans": "1,560 kg DS/d · 39.0 m³/d wet primary sludge"
      },
      "vi": {
        "title": "Thể tích bùn tươi sơ cấp mỗi ngày từ hiệu suất lắng TSS (4% chất khô / 96% độ ẩm)",
        "q": "Một bể lắng đợt I xử lý lưu lượng Q = 10.000 m³/ngày, TSS đầu vào 260 mg/L với hiệu suất tách TSS đạt 60%. Bùn sơ cấp xả đáy có hàm lượng chất rắn khô 4,0% (độ ẩm 96,0%). Giả thiết khối lượng riêng bùn ướt ρ = 1.000 kg/m³ (tức 40 kg chất khô/m³; Metcalf & Eddy 5e), hãy tính khối lượng chất rắn khô thu hồi và thể tích bùn ướt cần bơm mỗi ngày.",
        "trap": "Nhầm độ ẩm 96% thành hàm lượng chất khô 96% (chia cho 0,96 ra 1,63 m³/ngày — sai lệch 24 lần!), hoặc quên chia khối lượng bùn khô cho tỷ lệ chất rắn 0,04.",
        "steps": [
          "Tính nồng độ TSS được tách bỏ qua bể lắng đợt I: ΔTSS = 260 mg/L × 0,60 = 156 mg/L.",
          "Tính khối lượng chất rắn khô thu giữ mỗi ngày: M khô = (10.000 m³/ngày × 156 mg/L) / 1.000 = 1.560 kg chất khô/ngày.",
          "Tính hàm lượng chất rắn khô trong 1 m³ bùn ướt 4,0%: 0,04 × 1.000 kg/m³ = 40 kg chất khô/m³.",
          "Tính thể tích bùn tươi sơ cấp mỗi ngày: V bùn = 1.560 ÷ 40 = 39,0 m³/ngày."
        ],
        "ans": "1.560 kg chất khô/ngày · 39,0 m³/ngày bùn tươi sơ cấp"
      }
    },
    {
      "id": "P32",
      "ch": "ch02",
      "code": "2.5",
      "level": "design",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Equalization (EQ) Tank Sizing from Hourly Flow Hydrograph (Excess Volume Method)",
        "q": "An industrial plant operates a single 12 h/d production shift discharging Q in = 100 m³/h (1,200 m³/d total, zero inflow for the remaining 12 h), while the downstream biological treatment system runs continuously 24 h/d at a constant pumped outflow Q out = 50 m³/h. Adding a 20% operational margin for mixing depth and dead zone (Metcalf & Eddy 5e), calculate the required active equalization volume, total design volume, and average HRT.",
        "trap": "Sizing an industrial EQ tank using a 2–4 h municipal HRT rule of thumb (100–200 m³) for a 12-hour batch factory — the tank fills completely and overflows by mid-afternoon!",
        "steps": [
          "Verify daily hydraulic balance: Inflow = 100 m³/h × 12 h = 1,200 m³/d; Outflow = 50 m³/h × 24 h = 1,200 m³/d.",
          "Compute net accumulation rate during the 12 h production window: Q net = Q in − Q out = 100 − 50 = 50 m³/h.",
          "Calculate required active equalization storage: V active = 50 m³/h × 12 h = 600 m³.",
          "Apply 20% safety/mixing margin and check HRT: V design = 600 × 1.20 = 720 m³; average HRT = 720 m³ ÷ 50 m³/h = 14.4 h."
        ],
        "ans": "Active = 600 m³ · Design EQ Volume = 720 m³ (HRT = 14.4 h)"
      },
      "vi": {
        "title": "Tính dung tích bể điều hòa (EQ) từ biểu đồ xả theo giờ (Phương pháp phần dư tích lũy)",
        "q": "Một nhà máy công nghiệp vận hành 12 giờ/ngày với lưu lượng xả đều Q vào = 100 m³/h (tổng 1.200 m³/ngày, 12 giờ còn lại không xả), trong khi hệ xử lý sinh học phía sau chạy liên tục 24 giờ/ngày với lưu lượng bơm ổn định Q ra = 50 m³/h. Cộng thêm 20% thể tích dự phòng cho khuấy trộn và vùng chết đáy bể (Metcalf & Eddy 5e; tham chiếu TCVN 7957:2023), hãy tính dung tích điều hòa hữu ích, dung tích thiết kế và thời gian lưu HRT trung bình.",
        "trap": "Áp dụng kinh nghiệm HRT 2–4 giờ của nước thải sinh hoạt (100–200 m³) cho nhà máy xả tập trung 12 giờ/ngày — bể điều hòa sẽ đầy tràn ngay giữa buổi chiều!",
        "steps": [
          "Kiểm tra cân bằng nước trong ngày: Tổng vào = 100 m³/h × 12 h = 1.200 m³/ngày; Tổng ra = 50 m³/h × 24 h = 1.200 m³/ngày.",
          "Tính tốc độ tích lũy ròng trong 12 giờ sản xuất: Q dư = Q vào − Q ra = 100 − 50 = 50 m³/h.",
          "Tính thể tích điều hòa hữu ích cần trữ: V hữu ích = 50 m³/h × 12 h = 600 m³.",
          "Cộng 20% hệ số an toàn khuấy trộn và tính HRT: V thiết kế = 600 × 1,20 = 720 m³; HRT trung bình = 720 ÷ 50 = 14,4 giờ."
        ],
        "ans": "V hữu ích = 600 m³ · V thiết kế = 720 m³ (HRT = 14,4 giờ)"
      }
    },
    {
      "id": "P24",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Chemical Coagulation Rapid Mix G-Value & Gt Check",
        "q": "A 12 m³ rapid-mix flash tank handles Q = 1,440 m³/h (0.40 m³/s) with a mixer imparting G = 800 s⁻¹. Check detention time (t) and dimensionless mixing product (G·t).",
        "trap": "Leaving detention time in minutes instead of seconds when computing G·t!",
        "steps": [
          "Detention time t = V / Q = 12 m³ / 0.40 m³/s = 30 seconds (ideal 15–45 s ✓).",
          "G·t = 800 s⁻¹ × 30 s = 24,000 (right inside textbook target 15,000–30,000 ✓)."
        ],
        "ans": "t = 30 s · G·t = 24,000 (Optimal)"
      },
      "vi": {
        "title": "Kiểm tra bể trộn nhanh keo tụ (Gradient vận tốc G & tích số G·t)",
        "q": "Bể khuấy trộn nhanh thể tích 12 m³ tiếp nhận Q = 1.440 m³/h (0,40 m³/s), cánh khuấy tạo gradient vận tốc G = 800 s⁻¹. Kiểm tra thời gian lưu t và tích số G·t.",
        "trap": "Để t theo phút thay vì giây khi nhân với G (đơn vị s⁻¹)!",
        "steps": [
          "Thời gian lưu t = 12 / 0,40 = 30 giây (chuẩn giáo trình 15–45 giây ✓).",
          "Tích số G·t = 800 × 30 = 24.000 (nằm đẹp trong khoảng tối ưu 15.000–30.000 ✓)."
        ],
        "ans": "t = 30 giây · G·t = 24.000 (Đạt chuẩn)"
      },
      "ch": "ch03",
      "code": "3.1",
      "level": "core"
    },
    {
      "id": "P33",
      "ch": "ch03",
      "code": "3.2",
      "level": "core",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "PAC / Alum Coagulant Daily Consumption & Dosing Pump Flow (10% w/w Solution)",
        "q": "A chemical coagulation stage treats Q = 4,800 m³/d (200 m³/h) at an optimal Jar Test PAC dose of 60 mg/L (dry powder basis). Operators prepare a 10% w/w liquid PAC stock solution with density ρ = 1.05 kg/L. Calculate daily and hourly dry PAC consumption and the required metering pump flow rate in L/h and L/d (Metcalf & Eddy 5e / US EPA).",
        "trap": "Setting the metering pump to 12 L/h by forgetting the prepared tank is only 10% w/w active PAC — under-dosing by nearly 10× and causing complete flocculation failure!",
        "steps": [
          "Calculate daily dry PAC consumption: M daily = (4,800 m³/d × 60 mg/L) / 1,000 = 288 kg/d.",
          "Convert to hourly dry PAC feed rate: M hourly = 288 kg/d ÷ 24 h/d = 12.0 kg/h (12,000 g/h).",
          "Find active PAC mass per liter of 10% w/w solution: C sol = 0.10 × 1.05 kg/L × 1,000 g/kg = 105 g PAC/L.",
          "Calculate dosing pump flow rate: Q pump = 12,000 g/h ÷ 105 g/L = 114.3 L/h (daily solution volume = 288,000 g/d ÷ 105 g/L = 2,743 L/d)."
        ],
        "ans": "Dry PAC = 288 kg/d (12.0 kg/h) · Pump Flow = 114.3 L/h (2,743 L/d)"
      },
      "vi": {
        "title": "Lượng tiêu thụ hóa chất keo tụ PAC & Lưu lượng bơm định lượng (Dung dịch 10% kl/kl)",
        "q": "Cụm keo tụ tạo bông xử lý lưu lượng Q = 4.800 m³/ngày (200 m³/h) với liều lượng PAC tối ưu từ thử nghiệm Jar Test là 60 mg/L (tính theo bột khô). Hóa chất được pha thành dung dịch PAC 10% khối lượng có tỷ trọng ρ = 1,05 kg/L. Tính lượng PAC bột tiêu thụ theo ngày/giờ và lưu lượng bơm định lượng cần cài đặt theo L/h và L/ngày (Metcalf & Eddy 5e / US EPA).",
        "trap": "Cài bơm định lượng ở mức 12 L/h vì quên rằng dung dịch pha trong bồn chỉ chứa 10% PAC hoạt tính — làm châm thiếu gần 10 lần và không tạo được bông cặn!",
        "steps": [
          "Tính khối lượng PAC bột tiêu thụ mỗi ngày: M ngày = (4.800 m³/ngày × 60 mg/L) / 1.000 = 288 kg/ngày.",
          "Đổi sang tốc độ cấp PAC khô theo giờ: M giờ = 288 ÷ 24 = 12,0 kg/h (12.000 g/h).",
          "Tính hàm lượng PAC hoạt tính trong 1 lít dung dịch 10% (ρ = 1,05 kg/L): C dd = 0,10 × 1,05 × 1.000 = 105 g PAC/L.",
          "Tính lưu lượng bơm định lượng dung dịch: Q bơm = 12.000 g/h ÷ 105 g/L = 114,3 L/h (mỗi ngày 288.000 ÷ 105 = 2.743 L/ngày)."
        ],
        "ans": "PAC khô = 288 kg/ngày (12,0 kg/h) · Bơm định lượng = 114,3 L/h (2.743 L/ngày)"
      }
    },
    {
      "id": "P34",
      "ch": "ch03",
      "code": "3.3",
      "level": "ops",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Alkalinity Consumed by Alum Coagulation & pH Crash Check in Soft Water",
        "q": "A soft raw water has natural alkalinity of 55 mg CaCO₃/L and requires a Jar Test alum dose (Al₂(SO₄)₃·14H₂O) of 80 mg/L. Using the standard engineering stoichiometry that 1 mg/L alum consumes 0.45 mg/L alkalinity as CaCO₃ (Metcalf & Eddy 5e / WEF MOP 8), check whether residual alkalinity stays above the 30 mg CaCO₃/L minimum buffer needed to hold flocculation pH ≈ 6.5, and find the required NaHCO₃ supplement (1.68 mg NaHCO₃ per mg CaCO₃).",
        "trap": "Assuming 55 mg CaCO₃/L raw alkalinity is sufficient simply because 55 > 36 — ignoring the 30 mg CaCO₃/L residual buffer floor causes a pH crash and poor sweep flocculation!",
        "steps": [
          "Calculate alkalinity consumed by alum hydrolysis: Alk consumed = 80 mg/L × 0.45 = 36.0 mg CaCO₃/L.",
          "Find remaining residual alkalinity: Alk residual = 55 − 36.0 = 19.0 mg CaCO₃/L.",
          "Compare against the 30 mg CaCO₃/L buffer floor: 19.0 < 30.0 mg/L → pH drops! Deficit = 30.0 − 19.0 = 11.0 mg CaCO₃/L.",
          "Determine supplemental alkalinity dose: NaHCO₃ = 11.0 × 1.68 = 18.5 mg/L (or hydrated lime Ca(OH)₂ at 11.0 × 0.74 = 8.1 mg/L)."
        ],
        "ans": "Consumed = 36.0 mg/L · Residual = 19.0 mg/L (< 30 → pH crash) · Deficit = 11.0 mg CaCO₃/L (18.5 mg NaHCO₃/L)"
      },
      "vi": {
        "title": "Tiêu thụ độ kiềm khi keo tụ bằng phèn nhôm & Kiểm tra tụt pH trong nước mềm",
        "q": "Nguồn nước mềm có độ kiềm tự nhiên 55 mg CaCO₃/L cần châm liều phèn nhôm Al₂(SO₄)₃·14H₂O theo Jar Test là 80 mg/L. Áp dụng quy tắc hóa lượng tiêu chuẩn: 1 mg/L phèn nhôm tiêu thụ 0,45 mg/L độ kiềm theo CaCO₃ (Metcalf & Eddy 5e / WEF MOP 8). Kiểm tra độ kiềm dư so với ngưỡng đệm tối thiểu 30 mg CaCO₃/L để giữ pH tạo bông ≈ 6,5 và tính lượng NaHCO₃ cần bổ sung (1,68 mg NaHCO₃ cho 1 mg CaCO₃).",
        "trap": "Nhìn thấy độ kiềm đầu vào 55 > 36 mg/L nên kết luận nước đã đủ kiềm — bỏ quên ngưỡng đệm tối thiểu 30 mg CaCO₃/L khiến pH tụt mạnh và bông phèn không kết tủa được!",
        "steps": [
          "Tính độ kiềm tiêu thụ do thủy phân phèn nhôm: Kiềm tiêu thụ = 80 mg/L × 0,45 = 36,0 mg CaCO₃/L.",
          "Tính độ kiềm còn lại sau châm phèn: Kiềm dư = 55 − 36,0 = 19,0 mg CaCO₃/L.",
          "So sánh với ngưỡng đệm tối thiểu 30 mg CaCO₃/L: 19,0 < 30,0 mg/L → nguy cơ tụt pH! Lượng kiềm thiếu hụt = 30,0 − 19,0 = 11,0 mg CaCO₃/L.",
          "Tính liều hóa chất nâng kiềm bổ sung: NaHCO₃ = 11,0 × 1,68 = 18,5 mg/L (hoặc vôi tôi Ca(OH)₂: 11,0 × 0,74 = 8,1 mg/L)."
        ],
        "ans": "Tiêu thụ = 36,0 mg/L · Dư = 19,0 mg/L (< 30 → tụt pH) · Thiếu = 11,0 mg CaCO₃/L (cần 18,5 mg NaHCO₃/L)"
      }
    },
    {
      "id": "P35",
      "ch": "ch03",
      "code": "3.4",
      "level": "ops",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "DAF Air-to-Solids (A/S) Ratio & Pressurized Recycle Rate at 5 bar",
        "q": "A dissolved air flotation (DAF) unit treats Q = 400 m³/d of oily food-processing wastewater with influent TSS = 600 mg/L. At 25 °C, clean air mass solubility in water is Cs = 20 mg/L (17.0 mL/L at 1.2 mg/mL air density). The saturator operates at P = 5.0 atm gauge with dissolution efficiency f = 0.80 and a pressurized recycle ratio R = 25% of Q. Calculate the recycle flow Qr (m³/d) and the air-to-solids ratio A/S (kg air/kg TSS).",
        "trap": "Plugging gauge pressure (5.0 atm) straight into (f × P − 1) without adding 1.0 atm atmospheric pressure (gives A/S = 0.0250), or assuming ideal f = 1.0 instead of real saturator efficiency f = 0.80 (overestimates A/S = 0.0417).",
        "steps": [
          "Convert gauge pressure to absolute pressure: Pabs = 5.0 + 1.0 = 6.0 atm.",
          "Air released per liter of pressurized recycle water (Metcalf & Eddy 5e): ΔCair = Cs × (f × Pabs − 1) = 20 × (0.80 × 6.0 − 1) = 20 × 3.8 = 76.0 mg air/L.",
          "Pressurized recycle flow: Qr = R × Q = 0.25 × 400 = 100 m³/d (daily air released = 100 × 76.0 / 1,000 = 7.60 kg/d; daily TSS load = 400 × 600 / 1,000 = 240 kg/d).",
          "Air-to-solids ratio: A/S = (Qr × 76.0) / (Q × 600) = (0.25 × 76.0) / 600 = 19.0 / 600 = 0.0317 kg air/kg TSS (right inside the 0.02–0.04 ideal DAF target)."
        ],
        "ans": "Qr = 100 m³/d; A/S = 0.0317 kg air/kg TSS (within 0.02–0.04 target)"
      },
      "vi": {
        "title": "Tỷ số Khí/Cặn (A/S) bể tuyển nổi DAF & Lưu lượng tuần hoàn áp lực 5 bar",
        "q": "Một bể tuyển nổi khí hòa tan (DAF) xử lý Q = 400 m³/ngày nước thải chế biến thực phẩm chứa dầu mỡ có TSS đầu vào = 600 mg/L. Ở 25 °C, độ tan khối lượng của không khí sạch trong nước là Cs = 20 mg/L (tương đương 17,0 mL/L ở khối lượng riêng khí 1,2 mg/mL). Bình bão hòa vận hành ở áp suất dư P = 5,0 atm (≈ 5 bar dư) với hiệu suất hòa tan f = 0,80 và tỷ lệ tuần hoàn áp lực R = 25% Q. Tính lưu lượng tuần hoàn Qr (m³/ngày) và tỷ số khí/cặn A/S (kg khí/kg TSS).",
        "trap": "Thay trực tiếp áp suất dư 5,0 atm vào (f × P − 1) mà quên cộng 1,0 atm áp suất khí quyển (ra sai A/S = 0,0250), hoặc lấy lý tưởng f = 1,0 thay vì hiệu suất bình bão hòa thực tế f = 0,80 (tính vống lên A/S = 0,0417).",
        "steps": [
          "Đổi áp suất dư sang áp suất tuyệt đối: Pabs = 5,0 + 1,0 = 6,0 atm.",
          "Lượng khí vi bọt giải phóng trên mỗi lít nước tuần hoàn (Metcalf & Eddy 5e / TCVN 7957:2023): ΔCkhí = Cs × (f × Pabs − 1) = 20 × (0,80 × 6,0 − 1) = 20 × 3,8 = 76,0 mg khí/L.",
          "Lưu lượng tuần hoàn áp lực: Qr = 0,25 × 400 = 100 m³/ngày (lượng khí tách ra = 100 × 76,0 / 1.000 = 7,60 kg/ngày; tải cặn TSS = 400 × 600 / 1.000 = 240 kg/ngày).",
          "Tỷ số khí/cặn: A/S = (Qr × 76,0) / (Q × 600) = (0,25 × 76,0) / 600 = 19,0 / 600 = 0,0317 kg khí/kg TSS (nằm chuẩn trong dải tối ưu 0,02–0,04 cho bể DAF)."
        ],
        "ans": "Qr = 100 m³/ngày; A/S = 0,0317 kg khí/kg TSS (đạt dải chuẩn 0,02–0,04)"
      }
    },
    {
      "id": "P36",
      "ch": "ch03",
      "code": "3.5",
      "level": "design",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Lamella Plate Settler (60° Inclination): Effective Projected Area & True Overflow Rate",
        "q": "A lamella clarifier treats Q = 2,400 m³/d (100 m³/h) using N = 120 inclined plates. Each plate measures W = 1.0 m wide × L = 2.0 m long (area Ap = 2.0 m²) and is tilted at θ = 60° from horizontal (cos 60° = 0.50). Calculate the total effective horizontal projected settling area Aeff (m²) and the true lamella surface overflow rate SOR in m³/(m²·d) and m/h.",
        "trap": "Multiplying by sin 60° (0.866) instead of cos 60° (0.50) — this inflates effective area to 207.8 m², overestimating settling capacity by 73% and causing severe floc washout!",
        "steps": [
          "Actual surface area per plate: Ap = W × L = 1.0 m × 2.0 m = 2.0 m².",
          "Horizontal projected settling area per plate at θ = 60°: Aproj = Ap × cos 60° = 2.0 × 0.50 = 1.0 m².",
          "Total effective settling area across 120 plates: Aeff = 120 × 1.0 = 120 m².",
          "True lamella SOR (Metcalf & Eddy 5e / WEF MOP 8): SOR = Q / Aeff = 2,400 / 120 = 20.0 m³/(m²·d) = 100 / 120 = 0.83 m/h (well within the typical 0.6–1.2 m/h design window)."
        ],
        "ans": "Aeff = 120 m²; SOR = 20.0 m³/(m²·d) = 0.83 m/h (meets 0.6–1.2 m/h target)"
      },
      "vi": {
        "title": "Bể lắng tấm nghiêng Lamella (60°): Diện tích hình chiếu hữu ích & Tải trọng bề mặt thực",
        "q": "Một bể lắng Lamella xử lý Q = 2.400 m³/ngày (100 m³/h), lắp đặt N = 120 tấm lắng nghiêng kích thước mỗi tấm rộng W = 1,0 m × dài L = 2,0 m (diện tích Ap = 2,0 m²), đặt nghiêng góc θ = 60° so với phương ngang (cos 60° = 0,50). Tính tổng diện tích lắng hình chiếu hữu ích Aeff (m²) và tải trọng bề mặt thực SOR theo m³/(m²·ngày) và m/h.",
        "trap": "Dùng nhầm sin 60° (0,866) thay vì cos 60° (0,50) — làm đội diện tích lắng ảo lên 207,8 m², ước tính vống năng lực lắng tới 73% và gây trôi bông cặn nghiêm trọng!",
        "steps": [
          "Diện tích bản mặt của 1 tấm nghiêng: Ap = 1,0 m × 2,0 m = 2,0 m².",
          "Diện tích hình chiếu ngang hữu ích của 1 tấm ở góc nghiêng 60°: Aproj = Ap × cos 60° = 2,0 × 0,50 = 1,0 m².",
          "Tổng diện tích lắng hữu ích của 120 tấm: Aeff = 120 × 1,0 = 120 m².",
          "Tải trọng bề mặt Lamella thực (Metcalf & Eddy 5e / TCVN 7957:2023): SOR = Q / Aeff = 2.400 / 120 = 20,0 m³/(m²·ngày) = 100 / 120 = 0,83 m/h (đạt chuẩn 0,6–1,2 m/h)."
        ],
        "ans": "Aeff = 120 m²; SOR = 20,0 m³/(m²·ngày) = 0,83 m/h (đạt chuẩn 0,6–1,2 m/h)"
      }
    },
    {
      "id": "P06",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "F/M Ratio Calculation (MLVSS vs. MLSS Trap)",
        "q": "An aeration basin (V = 1,200 m³) operates at MLSS = 3,500 mg/L (75% volatile fraction). Influent is Q = 3,000 m³/d with BOD₅ = 280 mg/L. Calculate F/M (kg BOD / kg MLVSS·d).",
        "trap": "Using MLSS instead of MLVSS when the question asks for kg BOD / kg MLVSS·d.",
        "steps": [
          "Food (F) = (3,000 × 280) / 1,000 = 840 kg BOD₅/d.",
          "MLVSS = 3,500 × 0.75 = 2,625 mg/L = 2.625 kg/m³.",
          "Microorganisms (M) = 1,200 m³ × 2.625 kg/m³ = 3,150 kg MLVSS.",
          "F/M = 840 / 3,150 = 0.267 d⁻¹ (ideal conventional range 0.20–0.40)."
        ],
        "ans": "F/M = 0.27 kg BOD / kg MLVSS·d"
      },
      "vi": {
        "title": "Tính tỷ số F/M (Bẫy nhầm MLSS và MLVSS)",
        "q": "Bể Aerotank thể tích V = 1.200 m³ vận hành ở MLSS = 3.500 mg/L (tỷ lệ hữu cơ bay hơi MLVSS/MLSS = 0,75). Lưu lượng Q = 3.000 m³/ngày, BOD₅ = 280 mg/L. Tính tỷ số F/M theo MLVSS.",
        "trap": "Lấy thẳng MLSS = 3.500 mg/L thay vì nhân 0,75 để ra sinh khối hoạt tính MLVSS.",
        "steps": [
          "Tổng tải chất hữu cơ F = (3.000 × 280) / 1.000 = 840 kg BOD₅/ngày.",
          "MLVSS = 3.500 × 0,75 = 2.625 mg/L = 2,625 kg/m³.",
          "Tổng sinh khối M = 1.200 × 2,625 = 3.150 kg MLVSS.",
          "F/M = 840 / 3.150 = 0,267 ngày⁻¹ (nằm gọn trong vùng tối ưu 0,20–0,40)."
        ],
        "ans": "F/M = 0,27 kg BOD / kg MLVSS·ngày"
      },
      "ch": "ch04",
      "code": "4.1",
      "level": "core"
    },
    {
      "id": "P08",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "SVI 30-Minute Settleometer & Bulking Diagnosis",
        "q": "A 1,000 mL graduated cylinder shows 630 mL of settled sludge after 30 minutes (SV30). The mixed liquor MLSS is 3,000 mg/L. Compute SVI and diagnose settling status.",
        "trap": "Forgetting the × 1,000 unit factor (dividing 630 by 3,000 gives 0.21 instead of 210 mL/g).",
        "steps": [
          "SVI = (SV30 mL/L × 1,000 mg/g) / MLSS (mg/L).",
          "SVI = (630 × 1,000) / 3,000 = 210 mL/g.",
          "Since SVI > 150 mL/g (and > 200), the plant is experiencing severe filamentous bulking — inspect DO, F/M, and nutrient ratio."
        ],
        "ans": "SVI = 210 mL/g (Severe Filamentous Bulking)"
      },
      "vi": {
        "title": "Chỉ số Thể tích Bùn SVI (Thí nghiệm SV30) & Chẩn đoán Bulking",
        "q": "Đong 1.000 mL hỗn hợp bùn trong ống đong, sau 30 phút lớp bùn lắng chiếm 630 mL (SV30 = 630 mL/L). Nồng độ MLSS = 3.000 mg/L. Tính SVI và đánh giá tình trạng bùn.",
        "trap": "Quên nhân 1.000 khi đổi đơn vị mg sang g (tính ra 0,21 thay vì 210 mL/g).",
        "steps": [
          "SVI (mL/g) = (SV30 × 1.000) / MLSS = (630 × 1.000) / 3.000 = 210 mL/g.",
          "Ngưỡng khỏe là 80–150 mL/g. Với SVI = 210 mL/g (> 200), bùn đang bị phồng sợi (filamentous bulking) nặng, nguy cơ trôi bùn qua máng tràn cao."
        ],
        "ans": "SVI = 210 mL/g (Bùn bị Bulking nặng)"
      },
      "ch": "ch04",
      "code": "4.2",
      "level": "core"
    },
    {
      "id": "P05",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Circular Clarifier SOR & Weir Overflow Rate (0.785 D² Trap)",
        "q": "A circular secondary clarifier has a diameter of 20 m and receives Q = 6,280 m³/d. Compute Surface Overflow Rate (SOR) and Weir Overflow Rate (WOR) assuming a full peripheral weir.",
        "trap": "Using radius (10 m) in 0.785 × D² or dividing by area instead of circumference (πD) for WOR.",
        "steps": [
          "Area A = 0.7854 × 20² = 314.16 m².",
          "SOR = Q / A = 6,280 / 314.16 = 20.0 m³/m²·d (0.83 m/h — within 16–28 m³/m²·d).",
          "Weir length L = π × D = 3.1416 × 20 = 62.83 m.",
          "WOR = Q / L = 6,280 / 62.83 = 100.0 m³/m·d (safe, well below 185 m³/m·d)."
        ],
        "ans": "SOR = 20.0 m³/m²·d · WOR = 100.0 m³/m·d"
      },
      "vi": {
        "title": "Bể lắng tròn thứ cấp: Tải bề mặt SOR & Tải máng tràn WOR (Bẫy 0,785 D²)",
        "q": "Bể lắng thứ cấp hình tròn đường kính D = 20 m tiếp nhận lưu lượng Q = 6.280 m³/ngày, máng tràn vòng quanh chu vi bể. Tính tải bề mặt SOR và tải máng tràn WOR.",
        "trap": "Thay bán kính 10 m vào 0,785 × D² khiến SOR sai tăng vọt 4 lần!",
        "steps": [
          "Diện tích mặt bể: A = 0,7854 × 20² = 314,16 m².",
          "Tải bề mặt SOR = 6.280 / 314,16 = 20,0 m³/m²·ngày (= 0,83 m/h — đạt chuẩn 16–28 m³/m²·ngày).",
          "Chiều dài máng tràn chu vi: L = π × 20 = 62,83 m.",
          "Tải máng tràn WOR = 6.280 / 62,83 = 100,0 m³/m·ngày (an toàn, thấp hơn trần 185 m³/m·ngày)."
        ],
        "ans": "SOR = 20,0 m³/m²·ngày · WOR = 100,0 m³/m·ngày"
      },
      "ch": "ch04",
      "code": "4.3",
      "level": "ops"
    },
    {
      "id": "P07",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "Sludge Age (SRT / MCRT) Including Effluent TSS Loss",
        "q": "Aeration volume = 1,000 m³, MLSS = 3,000 mg/L. Waste sludge Q_was = 25 m³/d at X_was = 8,000 mg/L. Effluent Q_eff = 2,500 m³/d carries TSS_eff = 20 mg/L. Calculate true SRT (days).",
        "trap": "Omitting the effluent TSS solids leaving over the weir (2,500 × 20 / 1,000 = 50 kg/d) — overestimates SRT by 25%!",
        "steps": [
          "Total solids inventory in aeration = (1,000 × 3,000) / 1,000 = 3,000 kg.",
          "Intentional WAS wasted = (25 × 8,000) / 1,000 = 200 kg/d.",
          "Unintentional effluent solids loss = (2,500 × 20) / 1,000 = 50 kg/d.",
          "True SRT = 3,000 / (200 + 50) = 12.0 days."
        ],
        "ans": "12.0 days (without effluent TSS it falsely reads 15.0 d!)"
      },
      "vi": {
        "title": "Tính Tuổi Bùn SRT (MCRT) — Bẫy bỏ sót TSS thất thoát đầu ra",
        "q": "Bể hiếu khí V = 1.000 m³, MLSS = 3.000 mg/L. Xả bùn dư Q_xả = 25 m³/ngày có nồng độ X_xả = 8.000 mg/L. Nước sau lắng Q_ra = 2.500 m³/ngày mang theo TSS = 20 mg/L. Tính tuổi bùn SRT thực tế.",
        "trap": "Bỏ quên lượng bùn trôi theo nước đầu ra (50 kg/ngày) khiến tuổi bùn bị thổi phồng từ 12 lên 15 ngày!",
        "steps": [
          "Tổng lượng bùn trong bể hiếu khí = (1.000 × 3.000) / 1.000 = 3.000 kg.",
          "Bùn xả chủ động WAS = (25 × 8.000) / 1.000 = 200 kg/ngày.",
          "Bùn thất thoát qua máng tràn = (2.500 × 20) / 1.000 = 50 kg/ngày.",
          "Tuổi bùn SRT thực tế = 3.000 / (200 + 50) = 12,0 ngày."
        ],
        "ans": "12,0 ngày"
      },
      "ch": "ch04",
      "code": "4.4",
      "level": "ops"
    },
    {
      "id": "P37",
      "ch": "ch04",
      "code": "4.5",
      "level": "design",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "Aeration Oxygen Demand (AOR) & Blower Airflow Sizing (Fine-Bubble Diffusers)",
        "q": "An activated sludge basin treats Q = 2,000 m³/d, removing 250 mg/L of BOD₅ (1.2 kg O₂/kg BOD₅) and nitrifying 30 mg/L of NH₄⁺-N (4.57 kg O₂/kg NH₄⁺-N). Given a field-to-standard transfer factor αF = 0.50 (SOTR = AOR / αF), fine-bubble diffuser SOTE = 24% at 4.5 m depth, and oxygen content of standard air = 0.275 kg O₂/Nm³, calculate AOR (kg O₂/d), SOTR (kg O₂/d), and required blower airflow (Nm³/d and Nm³/h).",
        "trap": "Sizing blowers straight from AOR = 874.2 kg O₂/d and forgetting the αF = 0.50 dirty-water & diffuser-fouling factor — this undersizes the blower by 2× (552 vs. 1,104 Nm³/h) and crashes nitrification!",
        "steps": [
          "Carbonaceous BOD₅ oxygen demand: Load = (2,000 × 250) / 1,000 = 500 kg/d → O₂(BOD) = 500 × 1.2 = 600.0 kg O₂/d.",
          "Nitrification oxygen demand: Load = (2,000 × 30) / 1,000 = 60 kg NH₄⁺-N/d → O₂(N) = 60 × 4.57 = 274.2 kg O₂/d.",
          "Total Actual Oxygen Requirement: AOR = 600.0 + 274.2 = 874.2 kg O₂/d.",
          "Convert AOR to clean-water Standard Oxygen Transfer Rate (Metcalf & Eddy 5e / WEF MOP 8): SOTR = AOR / αF = 874.2 / 0.50 = 1,748.4 kg O₂/d.",
          "Required blower airflow: Qair = SOTR / (0.275 × 0.24) = 1,748.4 / 0.066 = 26,491 Nm³/d = 1,104 Nm³/h."
        ],
        "ans": "AOR = 874.2 kg O₂/d; SOTR = 1,748.4 kg O₂/d; Airflow = 26,491 Nm³/d (1,104 Nm³/h)"
      },
      "vi": {
        "title": "Nhu cầu Oxy thực tế (AOR) & Tính lưu lượng máy thổi khí (Đĩa bọt mịn)",
        "q": "Một bể Aerotank xử lý Q = 2.000 m³/ngày, khử 250 mg/L BOD₅ (hệ số 1,2 kg O₂/kg BOD₅) và nitrat hóa 30 mg/L NH₄⁺-N (hệ số 4,57 kg O₂/kg NH₄⁺-N). Cho hệ số hiệu chỉnh nước thải và cáu cặn αF = 0,50 (SOTR = AOR / 0,50), hiệu suất truyền oxy đĩa bọt mịn SOTE = 24% ở độ sâu ngập 4,5 m, hàm lượng oxy trong không khí chuẩn là 0,275 kg O₂/Nm³. Tính AOR, SOTR (kg O₂/ngày) và lưu lượng máy thổi khí (Nm³/ngày và Nm³/h).",
        "trap": "Chọn công suất máy thổi khí thẳng từ AOR = 874,2 kg O₂/ngày mà quên chia hệ số nước thải & nghẹt đĩa αF ≈ 0,50 — khiến máy thổi khí thiếu hụt gấp 2 lần (552 thay vì 1.104 Nm³/h), bể thiếu DO và mất nitrat hóa!",
        "steps": [
          "Oxy khử BOD₅: Tải BOD₅ = (2.000 × 250) / 1.000 = 500 kg/ngày → O₂(BOD) = 500 × 1,2 = 600,0 kg O₂/ngày.",
          "Oxy cho Nitrat hóa: Tải NH₄⁺-N = (2.000 × 30) / 1.000 = 60 kg/ngày → O₂(N) = 60 × 4,57 = 274,2 kg O₂/ngày.",
          "Tổng nhu cầu oxy thực tế: AOR = 600,0 + 274,2 = 874,2 kg O₂/ngày.",
          "Quy đổi sang nhu cầu oxy tiêu chuẩn nước sạch (Metcalf & Eddy 5e / TCVN 7957:2023): SOTR = AOR / αF = 874,2 / 0,50 = 1.748,4 kg O₂/ngày.",
          "Lưu lượng gió máy thổi khí: Qkhí = 1.748,4 / (0,275 × 0,24) = 1.748,4 / 0,066 = 26.491 Nm³/ngày = 1.104 Nm³/h."
        ],
        "ans": "AOR = 874,2 kg O₂/ngày; SOTR = 1.748,4 kg O₂/ngày; Lưu lượng khí = 26.491 Nm³/ngày (1.104 Nm³/h)"
      }
    },
    {
      "id": "P02",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "The 7.14 Alkalinity Crash & Baking Soda (NaHCO₃) Dose",
        "q": "A 1,000 m³/d aerobic plant nitrifies 35 mg/L of NH₄⁺-N (no anoxic zone). Influent alkalinity is 180 mg/L as CaCO₃. To maintain 80 mg/L residual alkalinity, how many kg/day of NaHCO₃ (1.68 mg NaHCO₃ per mg CaCO₃) must be dosed?",
        "trap": "Forgetting to include the 80 mg/L safety buffer (only dosing to zero alkalinity still crashes pH!).",
        "steps": [
          "Alkalinity consumed = 35 mg/L × 7.14 = 249.9 mg/L as CaCO₃.",
          "Total alkalinity needed = 249.9 + 80 (residual buffer) = 329.9 mg/L as CaCO₃.",
          "Deficit = 329.9 − 180 = 149.9 mg/L as CaCO₃.",
          "NaHCO₃ dose = 149.9 × 1.68 = 251.8 mg/L → Mass = (1,000 × 251.8) / 1,000 = 251.8 kg/day."
        ],
        "ans": "252 kg NaHCO₃/day"
      },
      "vi": {
        "title": "Bẫy tụt pH do Nitrat hóa (Quy tắc 7,14) & Tính lượng NaHCO₃ bù kiềm",
        "q": "Trạm hiếu khí 1.000 m³/ngày (chưa có ngăn Anoxic) nitrat hóa 35 mg/L NH₄⁺-N. Độ kiềm đầu vào là 180 mg CaCO₃/L. Để giữ độ kiềm dư an toàn 80 mg/L, cần châm bao nhiêu kg NaHCO₃/ngày (biết cần 1,68 mg NaHCO₃ cho 1 mg CaCO₃)?",
        "trap": "Quên cộng 80 mg/L độ kiềm dư an toàn (chỉ bù về 0 mg/L thì pH vẫn sập dưới 6,0!).",
        "steps": [
          "Kiềm tiêu thụ cho Nitrat hóa = 35 × 7,14 = 249,9 mg CaCO₃/L.",
          "Tổng kiềm cần có = 249,9 + 80 (kiềm dư an toàn) = 329,9 mg CaCO₃/L.",
          "Kiềm thiếu hụt = 329,9 − 180 = 149,9 mg CaCO₃/L.",
          "Liều NaHCO₃ = 149,9 × 1,68 = 251,8 mg/L ⇒ Khối lượng = (1.000 × 251,8) / 1.000 = 251,8 kg/ngày."
        ],
        "ans": "252 kg NaHCO₃/ngày"
      },
      "ch": "ch05",
      "code": "5.1",
      "level": "core"
    },
    {
      "id": "P21",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "Internal Nitrate Recycle (IR) & Maximum Theoretical Denitrification",
        "q": "In a Modified Ludzack-Ettinger (MLE) plant with RAS = 100% Q and Internal Recycle IR = 300% Q, what is the theoretical maximum % of nitrate (NO₃⁻) returned to the Anoxic zone?",
        "trap": "Ignoring RAS return (total return = IR + RAS = 4.0 Q, not 3.0 Q)!",
        "steps": [
          "Formula: Max % NO₃⁻ removal = (IR + RAS) / (1 + IR + RAS).",
          "With IR = 3.0 and RAS = 1.0 → Total R = 4.0.",
          "Max removal = 4.0 / (1 + 4.0) = 80.0% (beyond IR = 400%, extra pumping carries too much DO back and hurts efficiency!)."
        ],
        "ans": "80.0% max theoretical NO₃⁻ return"
      },
      "vi": {
        "title": "Tỷ lệ tuần hoàn nội bộ (IR) & Trần hiệu suất khử Nitrat trong bể MLE (AO)",
        "q": "Trạm xử lý theo công nghệ A/O (MLE) có tuần hoàn bùn RAS = 100% Q và tuần hoàn nội bộ IR = 300% Q. Hiệu suất khử Nitrat tối đa theo lý thuyết là bao nhiêu %?",
        "trap": "Quên cộng thêm tỷ lệ RAS vào tổng vòng tuần hoàn (tổng R = IR + RAS = 4,0 Q), hoặc tăng IR lên 600–800% gây tốn điện và kéo quá nhiều O₂ hòa tan về ngăn Anoxic!",
        "steps": [
          "Công thức giới hạn lý thuyết: % Khử NO₃⁻ tối đa = (IR + RAS) / (1 + IR + RAS).",
          "Thay số: R = 3,0 + 1,0 = 4,0 ⇒ Hiệu suất tối đa = 4,0 / (1 + 4,0) = 80,0%."
        ],
        "ans": "80,0% (không nên đẩy IR > 400% vì kéo theo DO)"
      },
      "ch": "ch05",
      "code": "5.2",
      "level": "core"
    },
    {
      "id": "P22",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "MBBR Media Surface Area Sizing for BOD Removal",
        "q": "An industrial MBBR tank must remove 400 kg BOD₅/d using K1/K3 plastic carriers (protected surface area = 500 m²/m³) at 50% fill ratio and SALR = 8 g BOD₅/m²·d. What total tank volume (m³) is needed?",
        "trap": "Forgetting to divide required media volume by the 50% fill fraction (0.50) to get the actual concrete tank volume!",
        "steps": [
          "Required carrier surface area = (400,000 g/d) / (8 g/m²·d) = 50,000 m².",
          "Bulk media volume = 50,000 m² / 500 m²/m³ = 100 m³ of plastic media.",
          "At 50% fill ratio (safe ceiling ≤ 60–67%), Tank Volume = 100 / 0.50 = 200 m³."
        ],
        "ans": "200 m³ tank (containing 100 m³ media at 50% fill)"
      },
      "vi": {
        "title": "Tính thể tích bể MBBR & lượng giá thể đệm di động (Bẫy hệ số điền đầy)",
        "q": "Bể MBBR cần khử 400 kg BOD₅/ngày bằng giá thể có diện tích bề mặt hiệu dụng 500 m²/m³, tải trọng bề mặt SALR = 8 g BOD₅/m²·ngày, tỷ lệ điền đầy 50%. Tính thể tích giá thể và thể tích bể MBBR.",
        "trap": "Tính xong 100 m³ giá thể rồi lấy luôn 100 m³ làm thể tích bể (quên chia tỷ lệ điền đầy 50% — nhồi > 67% giá thể sẽ kẹt cứng không đảo trộn được!).",
        "steps": [
          "Diện tích bề mặt giá thể cần = 400.000 / 8 = 50.000 m².",
          "Thể tích giá thể = 50.000 / 500 = 100 m³.",
          "Thể tích bể MBBR (điền đầy 50%) = 100 / 0,50 = 200 m³."
        ],
        "ans": "100 m³ giá thể · Thể tích bể = 200 m³"
      },
      "ch": "ch05",
      "code": "5.3",
      "level": "ops"
    },
    {
      "id": "P38",
      "ch": "ch05",
      "code": "5.4",
      "level": "ops",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "SBR Decanter Peak Discharge Surge & Downstream UV/Filter Hydraulic Sizing",
        "q": "A 3-basin Sequencing Batch Reactor (SBR) treats an average flow Qavg = 3,600 m³/d (150 m³/h). Each basin operates 4 cycles/day (12 staggered decants/day total, with only 1 basin decanting at a time), and each decant lasts 48 min (0.80 h). Calculate the effluent volume per decant, the instantaneous decanter discharge rate (m³/h), and the peak hydraulic surge factor relative to Qavg.",
        "trap": "Sizing a downstream cloth disk filter or UV disinfection channel for Qavg = 150 m³/h instead of the 375 m³/h decanter surge — without a post-SBR equalization basin, filters overflow and UV dose drops far below spec during every decant!",
        "steps": [
          "Total decant cycles per day across 3 basins: 3 × 4 = 12 decants/d.",
          "Volume discharged per single decant event: Vdec = 3,600 m³/d / 12 = 300 m³.",
          "Instantaneous decanter discharge flow (Metcalf & Eddy 5e / WEF MOP 8): Qdec = Vdec / tdec = 300 m³ / (48/60 h) = 300 / 0.80 = 375 m³/h.",
          "Peak hydraulic surge ratio vs. average hourly flow: 375 / 150 = 2.5× Qavg (size downstream UV/filters for 375 m³/h or add a post-SBR equalization tank)."
        ],
        "ans": "Vdec = 300 m³; Qdec = 375 m³/h (2.5× Qavg surge)"
      },
      "vi": {
        "title": "Sốc lưu lượng xả gạn Decanter bể SBR & Thiết kế thủy lực lọc/UV phía sau",
        "q": "Một cụm bể sinh học theo mẻ SBR gồm 3 đơn nguyên xử lý lưu lượng trung bình Qavg = 3.600 m³/ngày (150 m³/h). Mỗi bể chạy 4 chu kỳ/ngày (tổng 12 lần xả gạn lệch pha/ngày, mỗi thời điểm chỉ 1 bể xả), thời gian mỗi lần xả gạn là 48 phút (0,80 h). Tính thể tích xả mỗi mẻ, lưu lượng xả tức thời qua Decanter (m³/h) và hệ số sốc đỉnh so với Qavg.",
        "trap": "Thiết kế bể lọc đĩa vải hoặc máng khử trùng UV phía sau theo Qavg = 150 m³/h thay vì 375 m³/h đỉnh xả Decanter — nếu không có bể điều hòa sau SBR, bể lọc sẽ tràn và liều UV sụt thảm mỗi khi mở xả!",
        "steps": [
          "Tổng số mẻ xả gạn trong ngày của 3 bể: 3 × 4 = 12 mẻ/ngày.",
          "Thể tích nước sạch xả ra trong 1 mẻ: Vgạn = 3.600 / 12 = 300 m³.",
          "Lưu lượng xả tức thời qua ống Decanter (Metcalf & Eddy 5e / TCVN 7957:2023): Qgạn = 300 m³ / (48/60 h) = 300 / 0,80 = 375 m³/h.",
          "Hệ số sốc thủy lực so với lưu lượng giờ trung bình: 375 / 150 = 2,5× Qavg (phải chọn thiết bị lọc/UV theo 375 m³/h hoặc bố trí bể điều hòa sau SBR)."
        ],
        "ans": "Vgạn = 300 m³; Qgạn = 375 m³/h (sốc thủy lực 2,5× Qavg)"
      }
    },
    {
      "id": "P39",
      "ch": "ch05",
      "code": "5.5",
      "level": "design",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "External Carbon (Methanol) Dosing for Post-Anoxic Denitrification",
        "q": "A 5,000 m³/d biological nutrient removal plant must denitrify ΔNO₃⁻-N = 16 mg/L in a post-anoxic zone using commercial liquid methanol (CH₃OH, density ρ = 0.79 kg/L). Using the practical field ratio of 3.0 mg CH₃OH per mg NO₃⁻-N removed (which accounts for cell synthesis and residual dissolved oxygen carryover), calculate the methanol dose (mg/L), daily mass (kg/d), and liquid feed rate (L/d and L/h).",
        "trap": "Using the bare stoichiometric 1.9 mg/mg ratio (ignores biomass synthesis and DO carryover, causing nitrate breakthrough) or setting the metering pump in liters equal to kg/d (ignoring methanol's 0.79 kg/L density underdoses by 21%).",
        "steps": [
          "Required methanol concentration (US EPA / Metcalf & Eddy 5e practical ratio 3.0): Dose = 16 mg/L × 3.0 = 48.0 mg/L.",
          "Daily methanol mass demand: Mass = (Q × Dose) / 1,000 = (5,000 × 48.0) / 1,000 = 240.0 kg/d.",
          "Convert mass to liquid volume using ρ = 0.79 kg/L: V = 240.0 / 0.79 = 303.8 L/d.",
          "Hourly metering pump feed rate: 303.8 / 24 = 12.7 L/h."
        ],
        "ans": "Dose = 48.0 mg/L; 240 kg/d = 303.8 L/d (12.7 L/h)"
      },
      "vi": {
        "title": "Tính liều châm nguồn Carbon ngoài (Methanol) cho ngăn thiếu khí khử Nitrat sau hiếu khí",
        "q": "Một trạm xử lý công suất Q = 5.000 m³/ngày cần khử ΔNO₃⁻-N = 16 mg/L tại ngăn thiếu khí (Post-Anoxic) bằng Methanol lỏng (CH₃OH, khối lượng riêng ρ = 0,79 kg/L). Sử dụng tỷ lệ thực tế 3,0 mg CH₃OH / mg NO₃⁻-N (đã kể đến tổng hợp sinh khối và oxy hòa tan dư cuốn theo), tính liều châm Methanol (mg/L), khối lượng tiêu thụ (kg/ngày) và lưu lượng bơm định lượng (L/ngày và L/h).",
        "trap": "Dùng hệ số lý thuyết 1,9 mg/mg (bỏ qua sinh khối mới và DO dư khiến NO₃⁻-N vượt QCVN 14/40:2025) hoặc nhập thẳng 240 kg/ngày thành 240 L/ngày lên bơm định lượng (quên chia tỷ trọng 0,79 kg/L làm châm thiếu 21%)!",
        "steps": [
          "Nồng độ Methanol cần châm (US EPA / Metcalf & Eddy 5e tỷ lệ thực tế 3,0): Liều châm = 16 mg/L × 3,0 = 48,0 mg/L.",
          "Khối lượng Methanol tiêu thụ mỗi ngày: M = (5.000 × 48,0) / 1.000 = 240,0 kg/ngày.",
          "Đổi khối lượng sang thể tích dung dịch với ρ = 0,79 kg/L: V = 240,0 / 0,79 = 303,8 L/ngày.",
          "Lưu lượng cài đặt bơm định lượng: 303,8 / 24 = 12,7 L/h."
        ],
        "ans": "Liều châm = 48,0 mg/L; 240 kg/ngày = 303,8 L/ngày (12,7 L/h)"
      }
    },
    {
      "id": "P04",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "The 99% → 80% Moisture Dewatering Volume Cut (20× Rule)",
        "q": "A plant generates 40 m³/day of waste activated sludge at 1.0% dry solids (99% moisture). A screw press dewaters it to 20% dry solids (80% moisture). What is the final wet cake volume (m³/day)?",
        "trap": "Thinking 99% → 80% is only a 19% volume reduction! Moisture % is deceptive; solids % doubled 20×.",
        "steps": [
          "Conservation of dry solids: V₁ × DS₁ = V₂ × DS₂.",
          "40 m³/d × 1% = V₂ × 20% ⇒ V₂ = 40 / 20 = 2.0 m³/day.",
          "Volume reduction = (40 − 2) / 40 = 95% (20× smaller haul volume!)."
        ],
        "ans": "2.0 m³/day (95% volume cut)"
      },
      "vi": {
        "title": "Quy tắc giảm 20 lần thể tích khi ép bùn từ ẩm 99% xuống 80%",
        "q": "Trạm phát sinh 40 m³/ngày bùn dư nồng độ 1% chất khô (độ ẩm 99%). Sau khi ép qua máy ép bùn trục vít đạt bánh bùn 20% chất khô (độ ẩm 80%), thể tích bùn ướt phải đem đi xử lý còn bao nhiêu m³/ngày?",
        "trap": "Ảo giác phổ biến: thấy ẩm giảm từ 99% → 80% nên tưởng chỉ giảm 19% thể tích!",
        "steps": [
          "Bảo toàn khối lượng chất khô: V₁ × DS₁% = V₂ × DS₂%.",
          "40 × 1% = V₂ × 20% ⇒ V₂ = 40 / 20 = 2,0 m³/ngày.",
          "Tỷ lệ cắt giảm thể tích vận chuyển = (40 − 2) / 40 = 95% (nhỏ đi đúng 20 lần!)."
        ],
        "ans": "2,0 m³/ngày (giảm 95% thể tích)"
      },
      "ch": "ch06",
      "code": "6.1",
      "level": "core"
    },
    {
      "id": "P23",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "Polymer Conditioning Dose & Daily Solution Preparation",
        "q": "A belt filter press dewaters 2.5 metric tons/day of dry sludge solids using cationic polymer at 6 kg polymer / ton DS, mixed as a 0.2% (2 g/L) working solution. How much dry polymer and water are needed daily?",
        "trap": "Confusing wet sludge tons with DRY solids tons (a 10× error if sludge is 10% DS!).",
        "steps": [
          "Dry polymer mass = 2.5 tons DS × 6 kg/ton = 15 kg dry polymer/day.",
          "At 0.2% (2 kg per m³), water volume = 15 kg / 2 kg/m³ = 7.5 m³/day (7,500 L/d)."
        ],
        "ans": "15 kg dry polymer + 7.5 m³ dilution water/day"
      },
      "vi": {
        "title": "Tính lượng Polymer ép bùn theo tấn chất khô DS (Bẫy nhầm bùn ướt)",
        "q": "Máy ép bùn băng tải xử lý 2,5 tấn chất khô (DS)/ngày với liều lượng Polymer cation 6 kg/tấn DS, pha thành dung dịch loãng 0,2% (2 kg/m³). Tính lượng bột Polymer và nước sạch pha mỗi ngày.",
        "trap": "Nhân nhầm liều 6 kg/tấn với số tấn bùn ƯỚT (làm sai lệch gấp 5–10 lần và gây trượt bánh bùn!).",
        "steps": [
          "Bột Polymer cần dùng = 2,5 tấn DS × 6 kg/tấn = 15 kg/ngày.",
          "Nước pha dung dịch 0,2% (2 kg/m³) = 15 / 2 = 7,5 m³/ngày (7.500 L/ngày)."
        ],
        "ans": "15 kg Polymer khô + 7,5 m³ nước pha/ngày"
      },
      "ch": "ch06",
      "code": "6.2",
      "level": "core"
    },
    {
      "id": "P09",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "Anaerobic Digester Van Kleeck Volatile Solids Reduction (VSR)",
        "q": "Raw sludge fed to an anaerobic digester has 70% volatile solids (VS_in = 0.70). Digested sludge exits at 50% volatile solids (VS_out = 0.50). What is the true % VSR?",
        "trap": "Computing (70 − 50) / 70 = 28.6%! That is WRONG because fixed solids stay constant while total solids shrink.",
        "steps": [
          "Van Kleeck formula: VSR (%) = [(VS_in − VS_out) / (VS_in − VS_in × VS_out)] × 100.",
          "Numerator = 0.70 − 0.50 = 0.20.",
          "Denominator = 0.70 − (0.70 × 0.50) = 0.70 − 0.35 = 0.35.",
          "VSR = (0.20 / 0.35) × 100 = 57.1% (meets EPA 503 ≥ 38% Vector Attraction Reduction!)."
        ],
        "ans": "57.1% VSR"
      },
      "vi": {
        "title": "Hiệu suất phân hủy chất rắn bay hơi bể phân hủy kỵ khí (Van Kleeck)",
        "q": "Bùn tươi nạp vào bể phân hủy kỵ khí có tỷ lệ chất rắn bay hơi VS_vào = 70% (0,70). Bùn sau phân hủy còn VS_ra = 50% (0,50). Hiệu suất phân hủy VSR thực tế là bao nhiêu %?",
        "trap": "Lấy (70 − 50) / 70 = 28,6% là SAI hoàn toàn, vì tổng khối lượng chất rắn đã giảm theo phần VS bị phân hủy thành khí!",
        "steps": [
          "Công thức Van Kleeck: VSR (%) = [(VS_vào − VS_ra) / (VS_vào − VS_vào × VS_ra)] × 100.",
          "Tử số = 0,70 − 0,50 = 0,20.",
          "Mẫu số = 0,70 − (0,70 × 0,50) = 0,35.",
          "VSR = (0,20 / 0,35) × 100 = 57,1% (đạt chuẩn ổn định bùn ≥ 38%)."
        ],
        "ans": "57,1% VSR"
      },
      "ch": "ch06",
      "code": "6.3",
      "level": "ops"
    },
    {
      "id": "P13",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "UASB Biogas & Electrical CHP Potential from Brewery Wastewater",
        "q": "A brewery sends 500 m³/d of wastewater at COD = 4,000 mg/L to a UASB reactor achieving 80% COD removal. Estimate daily methane (Nm³ CH₄/d) using 0.35 Nm³ CH₄/kg COD removed.",
        "trap": "Using influent COD instead of REMOVED COD (forgetting to multiply by 0.80 removal efficiency).",
        "steps": [
          "Influent COD load = (500 × 4,000) / 1,000 = 2,000 kg COD/d.",
          "Removed COD = 2,000 × 0.80 = 1,600 kg COD/d.",
          "Methane yield = 1,600 × 0.35 = 560 Nm³ CH₄/day (~5,600 kWh_th/d, ~1,960 kWh_e/d at 35% CHP efficiency)."
        ],
        "ans": "560 Nm³ CH₄/day"
      },
      "vi": {
        "title": "Tính sản lượng khí Metan (CH₄) từ bể UASB nước thải nhà máy bia",
        "q": "Nhà máy bia xả 500 m³/ngày, COD = 4.000 mg/L vào bể UASB đạt hiệu suất xử lý 80%. Ước tính lượng khí CH₄ sinh ra mỗi ngày (0,35 Nm³ CH₄/kg COD khử).",
        "trap": "Nhân thẳng với COD đầu vào mà quên nhân hiệu suất khử 80%!",
        "steps": [
          "Tổng tải COD đầu vào = (500 × 4.000) / 1.000 = 2.000 kg COD/ngày.",
          "Lượng COD bị khử = 2.000 × 0,80 = 1.600 kg COD/ngày.",
          "Sản lượng khí Metan = 1.600 × 0,35 = 560 Nm³ CH₄/ngày."
        ],
        "ans": "560 Nm³ CH₄/ngày"
      },
      "ch": "ch06",
      "code": "6.4",
      "level": "ops"
    },
    {
      "id": "P40",
      "ch": "ch06",
      "code": "6.5",
      "level": "design",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "UASB Reactor Volumetric Organic Loading Rate (OLR) & VA/Alk Stability Check",
        "q": "A UASB anaerobic reactor treats food-processing wastewater with Q = 1,200 m³/d and influent COD = 4,500 mg/L at a design volumetric organic loading rate OLR = 9.0 kg COD/(m³·d) and liquid height H = 6.0 m. Routine lab monitoring reports VFA = 420 mg/L (as HAc) and alkalinity = 1,200 mg CaCO₃/L (pH = 6.9). Calculate the required reactor volume V (m³), plan area A (m²), upflow velocity v (m/h), and diagnose reactor stability from the VA/Alk ratio.",
        "trap": "Ignoring VA/Alk = 0.35 just because pH still reads 6.9 — bicarbonate alkalinity masks acid accumulation until buffer exhaustion; by the time pH drops below 6.5, methanogens are already dying and the reactor sours!",
        "steps": [
          "Daily COD mass load: LCOD = (1,200 × 4,500) / 1,000 = 5,400 kg COD/d.",
          "Required UASB reactor volume: V = 5,400 / 9.0 = 600 m³ (hydraulic retention time HRT = 600 / 50 = 12.0 h).",
          "Plan area & upflow velocity (Metcalf & Eddy 5e): A = 600 / 6.0 = 100 m² → v = (1,200 / 24) / 100 = 50 / 100 = 0.50 m/h (ideal 0.5–1.0 m/h for granular sludge retention).",
          "Acidification stability check: VA/Alk = 420 / 1,200 = 0.35 — inside the 0.30–0.40 warning zone (healthy < 0.30). Immediately trim organic feed load or dose NaHCO₃ alkalinity before souring!"
        ],
        "ans": "V = 600 m³; A = 100 m² (v = 0.50 m/h); VA/Alk = 0.35 (Warning: cut load or dose NaHCO₃)"
      },
      "vi": {
        "title": "Tải trọng hữu cơ thể tích (OLR) bể kỵ khí UASB & Chẩn đoán chua bể bằng tỷ số VA/Alk",
        "q": "Một bể kỵ khí UASB xử lý nước thải thực phẩm Q = 1.200 m³/ngày, COD đầu vào = 4.500 mg/L, tải trọng thể tích thiết kế OLR = 9,0 kg COD/(m³·ngày), chiều cao cột nước H = 6,0 m. Kết quả phân tích phòng lab cho thấy VFA = 420 mg/L (theo HAc), độ kiềm Alk = 1.200 mg CaCO₃/L (pH vẫn đang là 6,9). Tính thể tích bể V (m³), diện tích mặt bằng A (m²), vận tốc dòng dâng v (m/h) và đánh giá ổn định kỵ khí qua tỷ số VA/Alk.",
        "trap": "Chủ quan bỏ qua VA/Alk = 0,35 chỉ vì thấy pH vẫn ở 6,9 — hệ đệm bicarbonat che giấu lượng axit tích tụ; tới khi pH tụt dưới 6,5 thì vi sinh vật sinh metan đã chết hàng loạt và bể đã bị chua!",
        "steps": [
          "Tải lượng COD mỗi ngày: LCOD = (1.200 × 4.500) / 1.000 = 5.400 kg COD/ngày.",
          "Thể tích bể UASB cần thiết: V = 5.400 / 9,0 = 600 m³ (thời gian lưu nước HRT = 600 / 50 = 12,0 h).",
          "Diện tích mặt bằng & vận tốc dòng dâng (Metcalf & Eddy 5e / TCVN 7957:2023): A = 600 / 6,0 = 100 m² → v = (1.200 / 24) / 100 = 50 / 100 = 0,50 m/h (nằm chuẩn dải 0,5–1,0 m/h giữ bùn hạt).",
          "Kiểm tra ổn định chua bể: VA/Alk = 420 / 1.200 = 0,35 — thuộc vùng cảnh báo 0,30–0,40 (an toàn < 0,30). Cần giảm tải COD hoặc châm kiềm NaHCO₃ ngay trước khi sập pH!"
        ],
        "ans": "V = 600 m³; A = 100 m² (v = 0,50 m/h); VA/Alk = 0,35 (Cảnh báo: giảm tải hoặc bù NaHCO₃)"
      }
    },
    {
      "id": "P19",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "MBR Membrane Area Sizing & Net Design Flux (LMH)",
        "q": "Design an MBR hollow-fiber cassette system for Q_avg = 1,000 m³/d using a conservative net operating flux of 18 LMH (L/m²·h). How much total membrane surface area (m²) is required?",
        "trap": "Mixing m³/d and L/m²·h without converting 1,000 m³/d → 41,667 L/h!",
        "steps": [
          "Convert flow to L/h: Q = (1,000 m³/d × 1,000 L/m³) / 24 h/d = 41,667 L/h.",
          "Membrane area A = Q / Flux = 41,667 / 18 = 2,315 m².",
          "Check peak flow (e.g., 1.8× Q_avg = 32.4 LMH short-term peak) and add 10–15% spare capacity for CIP/relaxation."
        ],
        "ans": "2,315 m² net membrane area"
      },
      "vi": {
        "title": "Tính diện tích màng MBR theo thông lượng thiết kế thực (LMH)",
        "q": "Thiết kế cụm màng sợi rỗng MBR cho trạm Q_tb = 1.000 m³/ngày với thông lượng thực (net flux) an toàn 18 LMH (L/m²·h). Cần tối thiểu bao nhiêu m² diện tích màng?",
        "trap": "Quên đổi m³/ngày sang L/h (× 1.000 / 24) hoặc nhầm giữa Gross Flux (lúc hút) với Net Flux (đã trừ chu kỳ nghỉ/rửa ngược).",
        "steps": [
          "Đổi lưu lượng sang L/h: Q = (1.000 × 1.000) / 24 = 41.667 L/h.",
          "Diện tích màng cần thiết: A = 41.667 / 18 = 2.315 m².",
          "Cần kiểm tra thêm tại Q_max giờ (đảm bảo flux đỉnh ≤ 30–35 LMH) và tính dự phòng khi 1 module đi rửa hóa chất CIP."
        ],
        "ans": "2.315 m² diện tích màng"
      },
      "ch": "ch07",
      "code": "7.1",
      "level": "core"
    },
    {
      "id": "P20",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "Reverse Osmosis (RO) Recovery & Brine Concentration Factor",
        "q": "An RO polishing train treats 400 m³/d of UF filtrate at 80% recovery (feed TDS = 1,000 mg/L, 98% salt rejection). What are permeate flow, brine reject flow, and approximate brine TDS?",
        "trap": "Forgetting that 80% recovery concentrates dissolved salts by 1 / (1 − 0.80) = 5× in the brine!",
        "steps": [
          "Permeate flow = 400 × 0.80 = 320 m³/d (permeate TDS ≈ 1,000 × 0.02 = 20 mg/L).",
          "Brine reject flow = 400 − 320 = 80 m³/d.",
          "Concentration Factor CF ≈ 1 / (1 − 0.80) = 5.0 → Brine TDS ≈ 5 × 1,000 ≈ 4,920 mg/L (check sewer discharge TDS/Cl⁻ ceiling!)."
        ],
        "ans": "Permeate 320 m³/d · Brine 80 m³/d (~4,920 mg/L TDS)"
      },
      "vi": {
        "title": "Hệ số cô đặc nước thải đậm đặc RO (Brine) ở mức thu hồi 80%",
        "q": "Hệ RO đánh bóng xử lý 400 m³/ngày nước sau UF ở tỷ lệ thu hồi 80% (TDS đầu vào 1.000 mg/L, loại muối 98%). Tính lưu lượng nước sạch, lưu lượng nước thải cô đặc (Brine) và TDS xấp xỉ của dòng Brine.",
        "trap": "Quên kiểm tra nồng độ muối/Cl⁻ tăng gấp 5 lần trong dòng thải Brine — dễ vi phạm chuẩn xả thải nguồn tiếp nhận!",
        "steps": [
          "Nước sạch Permeate = 400 × 0,80 = 320 m³/ngày (TDS ≈ 20 mg/L).",
          "Dòng cô đặc Brine = 400 − 320 = 80 m³/ngày.",
          "Hệ số cô đặc CF ≈ 1 / (1 − 0,80) = 5,0 ⇒ TDS dòng Brine ≈ 4.920 mg/L."
        ],
        "ans": "Permeate 320 m³/ng · Brine 80 m³/ng (~4.920 mg/L TDS)"
      },
      "ch": "ch07",
      "code": "7.2",
      "level": "core"
    },
    {
      "id": "P11",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "Cooling Tower Silica Ceiling (SiO₂ ≤ 150 mg/L) & Blowdown Rate",
        "q": "A data center cooling tower evaporates 100 m³/d. Reclaimed makeup water has SiO₂ = 30 mg/L. What is the maximum safe Cycles of Concentration (CoC) to stay ≤ 150 mg/L basin SiO₂, and the required blowdown rate (m³/d)?",
        "trap": "Dividing Evaporation by CoC instead of (CoC − 1) when computing Blowdown!",
        "steps": [
          "Max safe CoC = 150 / 30 = 5.0 cycles.",
          "Blowdown B = E / (CoC − 1) = 100 / (5 − 1) = 25.0 m³/d.",
          "Total Makeup M = E + B = 100 + 25 = 125 m³/d (check: M/B = 125/25 = 5.0 ✓)."
        ],
        "ans": "CoC_max = 5.0 · Blowdown = 25.0 m³/d"
      },
      "vi": {
        "title": "Tháp giải nhiệt Data Center: Trần Silica 150 mg/L & Lưu lượng xả đáy",
        "q": "Tháp giải nhiệt bay hơi 100 m³/ngày. Nước bù tái sử dụng có SiO₂ = 30 mg/L. Để giữ Silica trong bể tháp không vượt trần 150 mg/L, chu kỳ cô đặc CoC tối đa và lưu lượng xả đáy (Blowdown) là bao nhiêu?",
        "trap": "Chia lượng bay hơi cho CoC thay vì (CoC − 1) khi tính xả đáy!",
        "steps": [
          "Chu kỳ cô đặc tối đa: CoC_max = 150 / 30 = 5,0 lần.",
          "Lưu lượng xả đáy: B = E / (CoC − 1) = 100 / (5 − 1) = 25,0 m³/ngày.",
          "Tổng nước bù cần cấp: M = E + B = 125 m³/ngày (kiểm tra M/B = 125/25 = 5,0 ✓)."
        ],
        "ans": "CoC_max = 5,0 · Xả đáy = 25,0 m³/ngày"
      },
      "ch": "ch07",
      "code": "7.3",
      "level": "ops"
    },
    {
      "id": "P41",
      "ch": "ch07",
      "code": "7.4",
      "level": "ops",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Rapid Sand Filter Backwash Rate & Total Backwash Water Volume per Cycle",
        "q": "One rapid sand filter cell has a surface area A = 18 m² and produces 2,880 m³/d of filtered effluent. It is backwashed once per day at an upflow fluidization velocity v = 36 m/h (10.0 L/(m²·s)) for t = 8 min. Calculate the backwash pump flow Qbw (m³/h and m³/min), the total backwash water volume per cycle Vbw (m³), and the backwash water share (%) of daily cell production.",
        "trap": "Sizing the backwash pump at the normal downward filtration velocity (6–10 m/h) instead of the 36 m/h bed-fluidization rate — the sand bed never expands (20–30% target), trapping sticky solids and forming mudballs!",
        "steps": [
          "Verify velocity units: 36 m/h = (36 × 1,000) / 3,600 = 10.0 L/(m²·s).",
          "Backwash pump capacity: Qbw = A × v = 18 m² × 36 m/h = 648 m³/h = 648 / 60 = 10.8 m³/min.",
          "Total backwash water volume per 8-min cycle: Vbw = 10.8 m³/min × 8 min = 86.4 m³.",
          "Backwash percentage of daily filtered output (Metcalf & Eddy 5e / WEF MOP 8): (86.4 / 2,880) × 100% = 3.0% (right inside the healthy 2–5% target range)."
        ],
        "ans": "Qbw = 648 m³/h (10.8 m³/min); Vbw = 86.4 m³ (3.0% of daily output)"
      },
      "vi": {
        "title": "Lưu lượng bơm rửa ngược bể lọc cát nhanh & Tỷ lệ nước rửa lọc mỗi chu kỳ",
        "q": "Một ngăn bể lọc cát nhanh có diện tích lọc A = 18 m², sản lượng nước lọc mỗi ngày là 2.880 m³/ngày và được rửa ngược 1 lần/ngày với cường độ rửa v = 36 m/h (10,0 L/(m²·s)) trong thời gian t = 8 phút. Tính lưu lượng bơm rửa lọc Qbw (m³/h và m³/phút), tổng thể tích nước rửa mỗi chu kỳ Vbw (m³) và tỷ lệ (%) nước rửa lọc so với sản lượng ngày.",
        "trap": "Chọn bơm rửa ngược theo tốc độ lọc xuôi bình thường (6–10 m/h) thay vì tốc độ làm trương nở lớp cát 36 m/h — lớp cát không giãn nở được (mục tiêu 20–30%), cặn bám chặt tạo vón bùn (mudballs) làm tắc bể!",
        "steps": [
          "Kiểm tra quy đổi cường độ rửa: 36 m/h = (36 × 1.000) / 3.600 = 10,0 L/(m²·s).",
          "Lưu lượng bơm rửa ngược: Qbw = A × v = 18 m² × 36 m/h = 648 m³/h = 10,8 m³/phút.",
          "Tổng thể tích nước rửa lọc trong 8 phút: Vbw = 10,8 m³/phút × 8 phút = 86,4 m³.",
          "Tỷ lệ nước rửa lọc so với sản lượng lọc ngày (Metcalf & Eddy 5e / TCVN 7957:2023): (86,4 / 2.880) × 100% = 3,0% (nằm chuẩn dải tiết kiệm 2–5%)."
        ],
        "ans": "Qbw = 648 m³/h (10,8 m³/phút); Vbw = 86,4 m³ (3,0% sản lượng lọc ngày)"
      }
    },
    {
      "id": "P42",
      "ch": "ch07",
      "code": "7.5",
      "level": "design",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "MBR Temperature-Corrected Permeability (20 °C) & CIP Cleaning Trigger",
        "q": "A hollow-fiber membrane bioreactor (MBR) operates at flux J = 18 LMH (L/(m²·h)) and transmembrane pressure TMP = 0.30 bar at wastewater temperature T = 20 °C (viscosity correction factor = 1.00). Clean new-membrane permeability is K₀ = 150 LMH/bar, and recovery CIP is required whenever permeability falls below 60% of K₀ (90 LMH/bar) or TMP reaches 0.35 bar. Calculate the current 20 °C permeability K (LMH/bar), the K/K₀ ratio (%), and decide whether immediate CIP is required.",
        "trap": "Watching only TMP = 0.30 bar (< 0.35 bar alarm) while operators quietly turned flux down from 25 to 18 LMH — normalized permeability K = J/TMP unmasks a 60% fouling loss before irreversible pore plugging occurs!",
        "steps": [
          "At T = 20 °C, viscosity correction is 1.00, so temperature-normalized permeability equals measured permeability: K = J / TMP = 18 / 0.30 = 60.0 LMH/bar.",
          "Compare current permeability against clean baseline K₀ = 150 LMH/bar: K / K₀ = (60.0 / 150) × 100% = 40.0% (a 60.0% permeability loss).",
          "Check against the 60% CIP threshold (0.60 × 150 = 90.0 LMH/bar): 60.0 < 90.0 LMH/bar.",
          "Action (Metcalf & Eddy 5e / WEF MOP 8): Trigger immediate recovery CIP — NaOCl soak for organic/biofilm fouling followed by citric acid soak for inorganic scaling."
        ],
        "ans": "K = 60.0 LMH/bar (40.0% of K₀ < 60% limit) → Immediate recovery CIP (NaOCl + citric acid)"
      },
      "vi": {
        "title": "Độ thẩm thấu quy chuẩn 20 °C của màng MBR & Ngưỡng kích hoạt rửa hóa chất CIP",
        "q": "Một module màng sợi rỗng MBR đang vận hành ở thông lượng J = 18 LMH (L/(m²·h)), áp suất xuyên màng TMP = 0,30 bar tại nhiệt độ nước thải T = 20 °C (hệ số hiệu chỉnh độ nhớt = 1,00). Độ thẩm thấu màng mới sạch K₀ = 150 LMH/bar; quy trình yêu cầu rửa phục hồi CIP khi K tụt dưới 60% K₀ (90 LMH/bar) hoặc TMP ≥ 0,35 bar. Tính độ thẩm thấu K ở 20 °C (LMH/bar), tỷ lệ K/K₀ (%) và kết luận có cần CIP ngay không.",
        "trap": "Chỉ nhìn đồng hồ TMP = 0,30 bar (chưa chạm ngưỡng báo động 0,35 bar) trong khi người vận hành đã âm thầm giảm thông lượng từ 25 xuống 18 LMH — chỉ số độ thẩm thấu K = J/TMP vạch trần màng đã mất 60% năng lực do tắc nghẽn!",
        "steps": [
          "Tại T = 20 °C, hệ số hiệu chỉnh độ nhớt bằng 1,00 nên độ thẩm thấu chuẩn hóa: K = J / TMP = 18 / 0,30 = 60,0 LMH/bar.",
          "Tỷ lệ duy trì so với màng sạch K₀ = 150 LMH/bar: K / K₀ = (60,0 / 150) × 100% = 40,0% (đã suy giảm tới 60,0%).",
          "So sánh với ngưỡng kích hoạt CIP 60% K₀ (0,60 × 150 = 90,0 LMH/bar): 60,0 < 90,0 LMH/bar.",
          "Hành động (Metcalf & Eddy 5e / WEF MOP 8): Thực hiện rửa phục hồi CIP ngay lập tức bằng NaOCl (khử màng sinh học/hữu cơ) kết hợp axit citric (khử cáu cặn vô cơ)."
        ],
        "ans": "K = 60,0 LMH/bar (40,0% K₀ < ngưỡng 60%) → Cần rửa CIP phục hồi ngay (NaOCl + axit citric)"
      }
    },
    {
      "id": "P03",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "12.5% Liquid Sodium Hypochlorite (NaOCl) Bleach Purity Trap",
        "q": "You must dose 4.0 mg/L of pure chlorine into a 3.0 MGD effluent stream using 12.5% commercial liquid NaOCl (specific gravity = 1.20, ~1.25 lbs available Cl₂ per gallon). How many gallons/day of bleach are required?",
        "trap": "Dividing pure lbs/day by 8.34 instead of multiplying by SG 1.20 × 0.125 (1.25 lbs Cl₂/gal).",
        "steps": [
          "Pure Cl₂ required = 3.0 MGD × 4.0 mg/L × 8.34 = 100.08 lbs/day.",
          "Available Cl₂ per gallon of 12.5% NaOCl = 8.34 × 1.20 × 0.125 = 1.251 lbs Cl₂/gal.",
          "Bleach volume = 100.08 / 1.251 = 80.0 gallons/day."
        ],
        "ans": "80.0 gal/day of 12.5% NaOCl"
      },
      "en_si": {
        "title": "12.5% Liquid Sodium Hypochlorite (NaOCl) Purity & Dosing Pump (SI)",
        "q": "A 2,000 m³/d plant doses 4.0 mg/L active Cl₂ using 12.5% commercial liquid NaOCl (125 g Cl₂/L) continuously 24 h/d. How many L/d and L/h of NaOCl solution are required?",
        "trap": "Using pure Cl₂ mass directly without dividing by 125 g/L active strength (8× underestimate!).",
        "steps": [
          "Pure Cl₂ required: M_Cl₂ = (2,000 m³/d × 4.0 mg/L) / 1,000 = 8.0 kg/d (= 8,000 g/d).",
          "Daily volume of 12.5% NaOCl (125 g/L): V = 8,000 / 125 = 64.0 L/d.",
          "Continuous 24 h/d dosing pump rate: Q_pump = 64.0 / 24 = 2.67 L/h."
        ],
        "ans": "64.0 L/d (2.67 L/h)"
      },
      "vi": {
        "title": "Bẫy độ tinh khiết Clo bột 65% Ca(OCl)₂ & Bơm định lượng 30' ON / 30' OFF",
        "q": "Trạm 500 m³/ngày cần châm 5 mg/L Clo tinh khiết bằng bột Ca(OCl)₂ 65% pha thành dung dịch 2% (20 g bột/L). Tủ điện cài bơm định lượng chạy 30 phút ON / 30 phút OFF (tổng 12 giờ/ngày). Cần chọn lưu lượng bơm định lượng tối thiểu bao nhiêu L/h?",
        "trap": "Mắc cùng lúc 2 bẫy: (1) Quên chia 0,65 độ tinh khiết; (2) Chia 24 giờ thay vì 12 giờ bơm chạy thực tế!",
        "steps": [
          "Clo tinh khiết = (500 × 5) / 1.000 = 2,5 kg Cl₂/ngày.",
          "Bột Ca(OCl)₂ 65% thương mại = 2,5 / 0,65 = 3,846 kg bột/ngày (= 3.846 g/ngày).",
          "Thể tích dung dịch 2% (20 g/L) = 3.846 / 20 = 192,3 L/ngày.",
          "Lưu lượng bơm thực tế (chạy 12 h/ngày) = 192,3 / 12 = 16,03 L/h (chọn bơm ≥ 20 L/h để có dự phòng)."
        ],
        "ans": "16,0 L/h (chọn bơm ≥ 20 L/h)"
      },
      "ch": "ch08",
      "code": "8.1",
      "level": "core"
    },
    {
      "id": "P18",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Chlorine Contact Tank CT & Baffling Factor (T₁₀/T)",
        "q": "A disinfection tank has theoretical detention time T = 40 min at peak flow, baffling factor T₁₀/T = 0.5 (average baffling), and effluent chlorine residual C = 2.0 mg/L. What is effective CT?",
        "trap": "Multiplying C × T (2.0 × 40 = 80) instead of using effective contact time T₁₀ = 0.5 × 40 = 20 min!",
        "steps": [
          "Effective contact time T₁₀ = 40 min × 0.5 = 20 min.",
          "CT = C × T₁₀ = 2.0 mg/L × 20 min = 40 mg·min/L.",
          "Note: Adding interior serpentine baffles (T₁₀/T → 0.7) raises CT by 40% without pouring a single extra m³ of concrete!"
        ],
        "ans": "CT = 40 mg·min/L (using T₁₀ = 20 min)"
      },
      "vi": {
        "title": "Hệ số vách ngăn bể khử trùng Clo (Bẫy dùng HRT lý thuyết thay vì T₁₀)",
        "q": "Bể tiếp xúc Clo có thời gian lưu lý thuyết T = 40 phút tại Q_max, hệ số vách ngăn trung bình T₁₀/T = 0,5, nồng độ Clo dư đầu ra C = 2,0 mg/L. Tính giá trị CT hiệu dụng.",
        "trap": "Lấy thẳng 2,0 × 40 = 80 mà bỏ qua dòng chảy tắt (short-circuiting)!",
        "steps": [
          "Thời gian tiếp xúc hiệu dụng T₁₀ = 40 × 0,5 = 20 phút.",
          "CT hiệu dụng = 2,0 × 20 = 40 mg·phút/L.",
          "Mẹo thiết kế: Lắp thêm vách ngăn zíc-zắc nâng T₁₀/T lên 0,7 sẽ tăng 40% hiệu quả khử trùng mà không tốn thêm m³ bê tông nào!"
        ],
        "ans": "CT = 40 mg·phút/L"
      },
      "ch": "ch08",
      "code": "8.2",
      "level": "core"
    },
    {
      "id": "P43",
      "ch": "ch08",
      "code": "8.3",
      "level": "ops",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Breakpoint Chlorination Demand with Residual Ammonia (NH₄⁺-N)",
        "q": "A partially nitrified effluent at Q = 2,500 m³/d still contains NH₄⁺-N = 4.0 mg/L entering the chlorine contact basin. Using a practical breakpoint ratio of 8.0 mg Cl₂ per mg NH₄⁺-N (stoichiometric 7.6 per Metcalf & Eddy 5e) and a target free chlorine residual of 1.0 mg/L, calculate the required total Cl₂ dose (mg/L) and daily chlorine consumption (kg Cl₂/d).",
        "trap": "Dosing a routine 5 mg/L of Cl₂ on partially or non-nitrified effluent — all the chlorine gets locked into weak combined chloramines with zero free Cl₂ residual!",
        "steps": [
          "Breakpoint chlorine demand to oxidize NH₄⁺-N = 4.0 mg/L × 8.0 mg Cl₂/mg NH₄⁺-N = 32.0 mg Cl₂/L.",
          "Total Cl₂ dose (breakpoint + free residual) = 32.0 + 1.0 = 33.0 mg/L.",
          "Daily Cl₂ mass = (2,500 m³/d × 33.0 g/m³) / 1,000 = 82.5 kg Cl₂/d."
        ],
        "ans": "33.0 mg/L total Cl₂ dose · 82.5 kg Cl₂/d"
      },
      "vi": {
        "title": "Nhu cầu Clo điểm bẻ gãy (Breakpoint) khi nước sau xử lý còn NH₄⁺-N",
        "q": "Nước thải sau xử lý sinh học nitrat hóa chưa triệt để có lưu lượng Q = 2.500 m³/ngày đi vào bể tiếp xúc khử trùng còn NH₄⁺-N = 4,0 mg/L. Lấy tỷ lệ khử trùng điểm bẻ gãy thực tế là 8,0 mg Cl₂ / mg NH₄⁺-N (lý thuyết 7,6 theo Metcalf & Eddy 5e) và yêu cầu Clo tự do dư 1,0 mg/L. Tính tổng liều lượng Cl₂ cần châm (mg/L) và lượng Clo tiêu thụ mỗi ngày (kg Cl₂/ngày).",
        "trap": "Châm liều thông thường 5 mg/L Cl₂ vào nước thải chưa nitrat hóa hết — toàn bộ Clo sẽ kết hợp với NH₄⁺-N tạo Cloramin yếu, dẫn tới Clo tự do bằng 0 và không đạt diệt khuẩn!",
        "steps": [
          "Nhu cầu Clo để đạt điểm bẻ gãy (oxy hóa hết NH₄⁺-N) = 4,0 mg/L × 8,0 = 32,0 mg Cl₂/L.",
          "Tổng liều lượng Cl₂ cần châm (điểm bẻ gãy + dư tự do) = 32,0 + 1,0 = 33,0 mg/L.",
          "Khối lượng Cl₂ cần mỗi ngày = (2.500 m³/ngày × 33,0 g/m³) / 1.000 = 82,5 kg Cl₂/ngày."
        ],
        "ans": "Tổng liều 33,0 mg/L Cl₂ · 82,5 kg Cl₂/ngày"
      }
    },
    {
      "id": "P44",
      "ch": "ch08",
      "code": "8.4",
      "level": "ops",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "Dechlorination Dosing with Sodium Bisulfite (NaHSO₃) Before River Discharge",
        "q": "Effluent at Q = 6,000 m³/d exits the chlorine contact basin with a total residual chlorine of 2.0 mg/L and must be dechlorinated to ≤ 0.05 mg/L to protect aquatic life (US EPA / WEF MOP 8). Using a practical dosing ratio of 1.60 mg NaHSO₃ per mg Cl₂ (stoichiometric 1.46 plus ~10% safety factor), find the NaHSO₃ dose (mg/L) and daily dry chemical mass (kg/d).",
        "trap": "Overdosing sodium bisulfite by 5× to play it safe — excess bisulfite actively scavenges dissolved oxygen (DO) in the receiving river (1 mg NaHSO₃ consumes ~0.15 mg O₂)!",
        "steps": [
          "Required NaHSO₃ dose = 2.0 mg Cl₂/L × 1.60 mg NaHSO₃/mg Cl₂ = 3.20 mg/L.",
          "Daily dry NaHSO₃ mass = (6,000 m³/d × 3.20 g/m³) / 1,000 = 19.2 kg NaHSO₃/d.",
          "Verify DO risk: a 5× overdose (16.0 mg/L) leaves 12.8 mg/L excess NaHSO₃, stripping ~2.0 mg/L of DO from the discharge."
        ],
        "ans": "3.20 mg/L NaHSO₃ · 19.2 kg/d"
      },
      "vi": {
        "title": "Tính liều lượng Natri Bisunfit (NaHSO₃) khử Clo dư trước khi xả ra sông",
        "q": "Nước thải sau xử lý lưu lượng Q = 6.000 m³/ngày rời bể tiếp xúc khử trùng với tổng Clo dư 2,0 mg/L và cần khử Clo xuống ≤ 0,05 mg/L để bảo vệ thủy sinh (US EPA / WEF MOP 8). Sử dụng tỷ lệ thực tế 1,60 mg NaHSO₃ / mg Cl₂ (lý thuyết 1,46 cộng ~10% dự phòng), hãy tính liều lượng NaHSO₃ (mg/L) và khối lượng hóa chất khô cần dùng mỗi ngày (kg/ngày).",
        "trap": "Châm thừa NaHSO₃ gấp 5 lần cho chắc ăn — lượng bisunfit dư sẽ khử mạnh oxy hòa tan (DO) tại nguồn tiếp nhận (1 mg NaHSO₃ tiêu thụ ~0,15 mg O₂)!",
        "steps": [
          "Liều lượng NaHSO₃ cần thiết = 2,0 mg Cl₂/L × 1,60 = 3,20 mg/L.",
          "Khối lượng NaHSO₃ khô mỗi ngày = (6.000 m³/ngày × 3,20 g/m³) / 1.000 = 19,2 kg NaHSO₃/ngày.",
          "Kiểm tra rủi ro DO: nếu châm quá liều 5 lần (16,0 mg/L), phần dư 12,8 mg/L NaHSO₃ sẽ làm tụt ~2,0 mg/L DO của dòng xả."
        ],
        "ans": "3,20 mg/L NaHSO₃ · 19,2 kg/ngày"
      }
    },
    {
      "id": "P45",
      "ch": "ch08",
      "code": "8.5",
      "level": "design",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "UV Disinfection Dose (I × t) & Effect of Low Effluent UVT%",
        "q": "An open-channel UV disinfection system has a peak-flow hydraulic contact time of t = 6.0 s. At clean effluent transmittance (65% UVT), average lamp intensity is I₁ = 7.5 mW/cm² against a minimum design dose of ≥ 40 mJ/cm² (US EPA / Metcalf & Eddy 5e). During a secondary clarifier TSS spike, UVT% drops so effective intensity falls by 40% to I₂ = 4.5 mW/cm². Check the UV dose under both conditions.",
        "trap": "Assuming UV disinfection is healthy just because lamp electrical power reads 100% — high TSS and color absorb UV-C light (low UVT%) and shield bacteria inside suspended flocs!",
        "steps": [
          "Normal clean effluent (65% UVT): Dose₁ = I₁ × t = 7.5 mW/cm² × 6.0 s = 45.0 mJ/cm² (≥ 40 mJ/cm² → PASSES).",
          "During TSS spike (40% drop): I₂ = 7.5 × (1 − 0.40) = 4.5 mW/cm².",
          "Spike UV dose: Dose₂ = I₂ × t = 4.5 mW/cm² × 6.0 s = 27.0 mJ/cm² (< 40 mJ/cm² → FAILS coliform compliance!)."
        ],
        "ans": "Normal: 45.0 mJ/cm² (Pass) · TSS spike: 27.0 mJ/cm² (Fail < 40)"
      },
      "vi": {
        "title": "Liều lượng khử trùng UV (I × t) & Tác động khi độ truyền qua UVT% tụt sâu",
        "q": "Kênh khử trùng UV có thời gian lưu thủy lực tại lưu lượng đỉnh t = 6,0 giây. Khi nước sau lắng II sạch (UVT = 65%), cường độ chiếu trung bình I₁ = 7,5 mW/cm² so với liều thiết kế tối thiểu ≥ 40 mJ/cm² (US EPA / Metcalf & Eddy 5e). Khi bể lắng bị trôi cặn TSS làm tụt UVT%, cường độ hữu ích giảm 40% xuống còn I₂ = 4,5 mW/cm². Kiểm tra liều UV trong cả hai trạng thái.",
        "trap": "Tưởng đèn UV vẫn khử trùng tốt chỉ vì tủ điện báo công suất 100% — TSS và độ màu cao hấp thụ mạnh tia UV-C (làm tụt UVT%) đồng thời che chắn vi khuẩn nằm bên trong bông cặn!",
        "steps": [
          "Trạng thái bình thường (UVT 65%): Liều UV₁ = I₁ × t = 7,5 mW/cm² × 6,0 s = 45,0 mJ/cm² (≥ 40 mJ/cm² → ĐẠT).",
          "Khi tăng đột biến TSS (giảm 40% cường độ): I₂ = 7,5 × (1 − 0,40) = 4,5 mW/cm².",
          "Liều UV khi sự cố TSS: Liều UV₂ = 4,5 mW/cm² × 6,0 s = 27,0 mJ/cm² (< 40 mJ/cm² → KHÔNG ĐẠT chuẩn Coliform!)."
        ],
        "ans": "Bình thường: 45,0 mJ/cm² (Đạt) · Sự cố TSS: 27,0 mJ/cm² (Hỏng < 40)"
      }
    },
    {
      "id": "P16",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Pressure Gauge to Elevation Head (2.31 ft/PSI & 10.2 m/bar)",
        "q": "A pump discharge gauge mounted at ground level reads 65 PSI. How many vertical feet of water column is this, ignoring pipe friction?",
        "trap": "Dividing by 2.31 instead of multiplying! Remember: 1 PSI pushes water UP 2.31 feet.",
        "steps": [
          "Head (ft) = Pressure (PSI) × 2.31 ft/PSI.",
          "Head = 65 × 2.31 = 150.15 ft (≈ 45.8 m H₂O)."
        ],
        "ans": "150.2 ft of water head"
      },
      "en_si": {
        "title": "Pressure Gauge (bar) to Water Elevation Head (1 bar = 10.2 m H₂O)",
        "q": "A pump discharge gauge at ground elevation reads 4.5 bar. How many vertical meters of water column (m H₂O) is this, ignoring pipe friction?",
        "trap": "Dividing by 10.2 instead of multiplying, or confusing 1 bar (10.2 m) with 1 MPa (102 m)!",
        "steps": [
          "SI hydrostatic head: H (m H₂O) = P (bar) × 10.2 m/bar.",
          "H = 4.5 × 10.2 = 45.9 m H₂O (≈ 65.3 PSI / 150.6 ft)."
        ],
        "ans": "45.9 m H₂O"
      },
      "vi": {
        "title": "Quy đổi áp suất đồng hồ bơm sang cột áp nước (1 bar = 10,2 m H₂O)",
        "q": "Đồng hồ áp suất ngay đầu đẩy bơm đặt ở cốt 0,0 m chỉ 4,5 bar. Hỏi cột áp tĩnh tương đương bao nhiêu mét cột nước (và quy đổi sang PSI)?",
        "trap": "Lấy nhầm 1 bar = 1 m cột nước hoặc chia ngược hệ số 2,31 ft/PSI.",
        "steps": [
          "1 bar ≈ 10,2 m H₂O ⇒ H = 4,5 × 10,2 = 45,9 m cột nước.",
          "Đổi sang hệ Mỹ: 1 bar = 14,5 PSI ⇒ P = 65,25 PSI; H = 65,25 × 2,31 = 150,7 ft."
        ],
        "ans": "45,9 m cột nước (≈ 65,3 PSI)"
      },
      "ch": "ch09",
      "code": "9.1",
      "level": "core"
    },
    {
      "id": "P10",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Centrifugal Blower VFD Speed Cut (Affinity Cube Law)",
        "q": "A centrifugal aeration blower draws 100 kW at 100% speed (60 Hz). During night-time low load, a VFD reduces speed to 80% (48 Hz) on a friction-dominated header. Estimate new power draw (kW).",
        "trap": "Assuming 80% speed uses 80 kW (linear) instead of cubing 0.80³!",
        "steps": [
          "Affinity Power Law: P₂ = P₁ × (N₂ / N₁)³.",
          "P₂ = 100 kW × (0.80)³ = 100 × 0.512 = 51.2 kW.",
          "Energy saved = 48.8 kW (~48.8% reduction from just a 20% speed trim!)."
        ],
        "ans": "51.2 kW (saves 48.8 kW)"
      },
      "vi": {
        "title": "Tiết kiệm điện máy thổi khí ly tâm chạy biến tần VFD (Định luật P ∝ N³)",
        "q": "Máy thổi khí ly tâm tiêu thụ 100 kW ở tốc độ định mức 100% (50 Hz). Ban đêm tải giảm, biến tần VFD hạ tốc độ xuống còn 80% (40 Hz). Ước tính công suất tiêu thụ mới (giả sử trở lực đường ống chiếm ưu thế).",
        "trap": "Nghĩ tuyến tính rằng hạ 20% tốc độ thì chỉ giảm 20% điện (còn 80 kW)!",
        "steps": [
          "Định luật đồng dạng công suất: P₂ = P₁ × (N₂ / N₁)³.",
          "P₂ = 100 × (0,80)³ = 100 × 0,512 = 51,2 kW.",
          "Tiết kiệm tới 48,8 kW (gần một nửa tiền điện!) chỉ bằng giảm 20% tần số."
        ],
        "ans": "51,2 kW (tiết kiệm 48,8%)"
      },
      "ch": "ch09",
      "code": "9.2",
      "level": "core"
    },
    {
      "id": "P17",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Pump Cavitation Check (NPSHa vs. NPSHr)",
        "q": "A warm-water pump (30 °C, vapor pressure head P_v = 0.43 m) lifts water 3.5 m from a sump (suction friction loss = 1.2 m). Atmospheric head = 10.3 m. Pump requires NPSHr = 4.5 m. Will it cavitate?",
        "trap": "Adding static suction lift (+3.5 m) instead of subtracting (−3.5 m) when the pump sits ABOVE the water!",
        "steps": [
          "NPSHa = P_atm − H_lift − H_friction − P_vapor.",
          "NPSHa = 10.3 − 3.5 − 1.2 − 0.43 = 5.17 m.",
          "Margin = 5.17 − 4.5 = 0.67 m (> 0.5 m safe margin, borderline — lower the pump or upsize suction pipe for safety)."
        ],
        "ans": "NPSHa = 5.17 m > 4.5 m (Passes, tight 0.67 m margin)"
      },
      "vi": {
        "title": "Kiểm tra Xâm Thực Bơm (NPSHa > NPSHr) với nước thải ấm",
        "q": "Bơm đặt cao hơn mực nước bể thu 3,5 m (hút âm), tổn thất đường ống hút 1,2 m, nước ấm 30 °C (áp suất hơi bão hòa 0,43 m), áp suất khí quyển 10,3 m. Catalogue ghi NPSHr = 4,5 m. Bơm có bị xâm thực không?",
        "trap": "Cộng nhầm chiều cao hút âm (+3,5 m) thay vì trừ (−3,5 m)!",
        "steps": [
          "NPSHa = P_atm − H_hút_âm − H_tổn_thất − P_hơi.",
          "NPSHa = 10,3 − 3,5 − 1,2 − 0,43 = 5,17 m.",
          "So sánh: NPSHa (5,17 m) > NPSHr (4,5 m), dư 0,67 m (vừa đạt mức dự phòng 0,5 m — nên tăng cỡ ống hút hoặc hạ cốt bơm để an toàn hơn)."
        ],
        "ans": "NPSHa = 5,17 m > 4,5 m (Đạt sát ngưỡng, dư 0,67 m)"
      },
      "ch": "ch09",
      "code": "9.3",
      "level": "ops"
    },
    {
      "id": "P46",
      "ch": "ch09",
      "code": "9.4",
      "level": "ops",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Wastewater Pump Electrical Power (kW) & Daily Energy Use (kWh/d)",
        "q": "A submersible sewage pump delivers Q = 180 m³/h (0.050 m³/s) against a Total Dynamic Head of TDH = 16.0 m for 20 h/day. Given pump efficiency η₁ = 70% (0.70), motor efficiency η₂ = 90% (0.90), g = 9.81 m/s², and ρ = 1,000 kg/m³ (Metcalf & Eddy 5e), compute the electrical input power (kW) and daily energy consumption (kWh/d).",
        "trap": "Plugging Q = 180 m³/h directly into the SI power formula without dividing by 3,600 (a 3,600× error!) or multiplying instead of dividing by combined efficiency!",
        "steps": [
          "Convert flow to m³/s: Q = 180 / 3,600 = 0.050 m³/s.",
          "Hydraulic (water) power = (ρ × g × Q × TDH) / 1,000 = (1,000 × 9.81 × 0.050 × 16.0) / 1,000 = 7.848 kW.",
          "Wire-to-water efficiency η = 0.70 × 0.90 = 0.63 (63%).",
          "Electrical input power = 7.848 / 0.63 = 12.457 kW ≈ 12.46 kW.",
          "Daily energy consumption = 12.457 kW × 20 h/d = 249.1 kWh/d."
        ],
        "ans": "12.46 kW · 249.1 kWh/d"
      },
      "vi": {
        "title": "Công suất điện bơm nước thải (kW) & Điện năng tiêu thụ mỗi ngày (kWh/ngày)",
        "q": "Một bơm chìm nước thải có lưu lượng Q = 180 m³/h (0,050 m³/s), cột áp động toàn phần TDH = 16,0 m, vận hành 20 giờ/ngày. Cho hiệu suất thủy lực bơm η₁ = 70% (0,70), hiệu suất động cơ η₂ = 90% (0,90), g = 9,81 m/s², ρ = 1.000 kg/m³ (Metcalf & Eddy 5e). Tính công suất điện đầu vào (kW) và điện năng tiêu thụ mỗi ngày (kWh/ngày).",
        "trap": "Thay thẳng Q = 180 m³/h vào công thức SI mà quên chia cho 3.600 (lệch 3.600 lần!) hoặc nhân thay vì chia cho hiệu suất tổng!",
        "steps": [
          "Đổi lưu lượng sang m³/s: Q = 180 / 3.600 = 0,050 m³/s.",
          "Công suất thủy lực = (ρ × g × Q × TDH) / 1.000 = (1.000 × 9,81 × 0,050 × 16,0) / 1.000 = 7,848 kW.",
          "Hiệu suất tổng (từ dây điện tới nước) η = 0,70 × 0,90 = 0,63 (63%).",
          "Công suất điện đầu vào = 7,848 / 0,63 = 12,457 kW ≈ 12,46 kW.",
          "Điện năng tiêu thụ mỗi ngày = 12,457 kW × 20 giờ/ngày = 249,1 kWh/ngày."
        ],
        "ans": "12,46 kW · 249,1 kWh/ngày"
      }
    },
    {
      "id": "P47",
      "ch": "ch09",
      "code": "9.5",
      "level": "design",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "Force Main Self-Cleansing Velocity & Hazen–Williams Friction Headloss",
        "q": "A pumped raw-sewage HDPE force main conveys Q = 0.060 m³/s (216 m³/h) through internal diameter D = 0.25 m (DN250) over length L = 800 m with Hazen–Williams coefficient C = 130 (Metcalf & Eddy 5e / WEF MOP 8). Verify the self-cleansing velocity (v ≥ 0.75 m/s) and compute friction headloss using hf = 10.67 × L × Q^1.852 / (C^1.852 × D^4.87).",
        "trap": "Oversizing the force main to DN400 (D = 0.40 m) to save pumping head — velocity drops to 0.48 m/s (< 0.75 m/s), causing grit settling, grease buildup, and anaerobic H₂S septicity inside the pipe!",
        "steps": [
          "Cross-sectional area A = π × D² / 4 = π × 0.25² / 4 = 0.04909 m².",
          "Flow velocity v = Q / A = 0.060 / 0.04909 = 1.22 m/s (≥ 0.75 m/s → PASSES self-cleansing!).",
          "Hazen–Williams numerator = 10.67 × 800 × 0.060^1.852 = 10.67 × 800 × 0.005459 = 46.60.",
          "Denominator = 130^1.852 × 0.25^4.87 = 8,222.86 × 0.001169 = 9.616.",
          "Friction headloss hf = 46.60 / 9.616 = 4.85 m (6.06 m/km)."
        ],
        "ans": "v = 1.22 m/s (Pass ≥ 0.75) · hf = 4.85 m"
      },
      "vi": {
        "title": "Kiểm tra vận tốc tự làm sạch & Tổn thất áp lực Hazen–Williams tuyến ống áp lực",
        "q": "Tuyến ống áp lực HDPE bơm nước thải thô có lưu lượng Q = 0,060 m³/s (216 m³/h), đường kính trong D = 0,25 m (DN250), dài L = 800 m, hệ số nhám Hazen–Williams C = 130 (Metcalf & Eddy 5e / TCVN 7957:2023). Kiểm tra vận tốc tự làm sạch (v ≥ 0,75 m/s) và tính tổn thất dọc đường hf = 10,67 × L × Q^1,852 / (C^1,852 × D^4,87).",
        "trap": "Chọn ống quá lớn lên DN400 (D = 0,40 m) để giảm tổn thất cột áp — vận tốc tụt xuống 0,48 m/s (< 0,75 m/s), gây lắng cát, đóng mỡ và phát sinh khí độc H₂S ăn mòn trong ống!",
        "steps": [
          "Tiết diện mặt cắt ống A = π × D² / 4 = π × 0,25² / 4 = 0,04909 m².",
          "Vận tốc dòng chảy v = Q / A = 0,060 / 0,04909 = 1,22 m/s (≥ 0,75 m/s → ĐẠT tự làm sạch!).",
          "Tử số Hazen–Williams = 10,67 × 800 × 0,060^1,852 = 10,67 × 800 × 0,005459 = 46,60.",
          "Mẫu số = 130^1,852 × 0,25^4,87 = 8.222,86 × 0,001169 = 9,616.",
          "Tổn thất dọc đường hf = 46,60 / 9,616 = 4,85 m (6,06 m/km)."
        ],
        "ans": "v = 1,22 m/s (Đạt ≥ 0,75) · hf = 4,85 m"
      }
    },
    {
      "id": "P25",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "California Title 22 §60306 Membrane Filtration vs. Granular Media Ceiling",
        "q": "An unrestricted urban reuse plant under CA Title 22 uses hollow-fiber UF membranes instead of dual-media sand filters. What 24-hour turbidity limit applies to membrane filtrate vs. granular media?",
        "trap": "Applying the 2.0 NTU granular-media rule to membranes! Title 22 holds membranes to a 10× stricter ceiling (0.2 NTU).",
        "steps": [
          "Granular media (sand/anthracite): ≤ 2 NTU (24h avg), never > 5 NTU > 5% of time, never > 10 NTU.",
          "Membrane filtration (UF/MF): ≤ 0.2 NTU > 95% of time, never > 0.5 NTU — plus daily Direct Integrity Testing (pressure decay)."
        ],
        "ans": "Membrane ≤ 0.2 NTU (vs. Media ≤ 2.0 NTU)"
      },
      "vi": {
        "title": "Bẫy chuyển đổi QCVN 14:2008 → QCVN 14:2025/BTNMT (Bỏ hệ số K & Siết NH₄⁺-N)",
        "q": "Một khu dân cư thiết kế trạm XLNT 800 m³/ngày xả vào nguồn cấp nước sinh hoạt (Cột A) theo QCVN 14:2025/BTNMT. Giới hạn BOD₅, COD, NH₄⁺-N và hệ số K áp dụng là bao nhiêu?",
        "trap": "Vẫn nhân hệ số K = 1,0 hoặc 1,2 theo QCVN 14:2008 cũ và dùng ngưỡng NH₄⁺-N = 5 mg/L cũ!",
        "steps": [
          "QCVN 14:2025/BTNMT (hiệu lực 01/09/2025) ĐÃ BỎ HOÀN TOÀN hệ số K — tra thẳng Bảng 1 theo mốc công suất F ≤ 2.000 m³/ngày.",
          "Cột A (F ≤ 2.000 m³/ngày): BOD₅ ≤ 30 mg/L, COD ≤ 80 mg/L, TSS ≤ 50 mg/L, NH₄⁺-N siết xuống ≤ 4,0 mg/L (giảm từ 5 mg/L), Tổng N ≤ 25 mg/L."
        ],
        "ans": "Bỏ hệ số K · Cột A: BOD₅ ≤ 30, COD ≤ 80, NH₄⁺-N ≤ 4,0 mg/L"
      },
      "ch": "ch10",
      "code": "10.1",
      "level": "core"
    },
    {
      "id": "P48",
      "ch": "ch10",
      "code": "10.2",
      "level": "core",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "Flow-Proportional Composite Sampling Sub-Sample Volumes",
        "q": "A lab technician must prepare a 24-hour compliance composite sample with a total target bottle volume of 4,000 mL across three operating shifts (US EPA / Metcalf & Eddy 5e): Morning Q₁ = 1,000 m³, Afternoon Q₂ = 2,000 m³, and Night Q₃ = 1,000 m³. Calculate the flow-proportional sub-sample volume required from each shift.",
        "trap": "Taking equal 1,333 mL grab volumes per shift (time-proportional sampling) under-weights the peak afternoon industrial flow and skews the reported pollutant load and compliance result!",
        "steps": [
          "Total 24-h flow = Q₁ + Q₂ + Q₃ = 1,000 + 2,000 + 1,000 = 4,000 m³.",
          "Proportionality factor = 4,000 mL / 4,000 m³ = 1.0 mL/m³.",
          "Shift sub-sample volumes: Morning V₁ = 1,000 × 1.0 = 1,000 mL; Afternoon V₂ = 2,000 × 1.0 = 2,000 mL; Night V₃ = 1,000 × 1.0 = 1,000 mL (sum = 4,000 mL ✓)."
        ],
        "ans": "Morning 1,000 mL · Afternoon 2,000 mL · Night 1,000 mL"
      },
      "vi": {
        "title": "Tính thể tích các mẫu thành phần cho mẫu tổ hợp tỷ lệ theo lưu lượng",
        "q": "Kỹ thuật viên phòng thí nghiệm cần pha 1 bình mẫu tổ hợp 24 giờ đạt tổng thể tích mục tiêu 4.000 mL từ 3 ca vận hành (US EPA / Metcalf & Eddy 5e): Ca sáng Q₁ = 1.000 m³, Ca chiều Q₂ = 2.000 m³ và Ca đêm Q₃ = 1.000 m³. Tính thể tích mẫu thành phần cần lấy ở mỗi ca theo tỷ lệ lưu lượng.",
        "trap": "Lấy đều 1.333 mL cho mỗi ca (mẫu tổ hợp theo thời gian) sẽ đánh giá thấp tải lượng giờ cao điểm sản xuất buổi chiều và làm sai lệch kết quả kiểm tra xả thải!",
        "steps": [
          "Tổng lưu lượng 24 giờ = Q₁ + Q₂ + Q₃ = 1.000 + 2.000 + 1.000 = 4.000 m³.",
          "Hệ số tỷ lệ lấy mẫu = 4.000 mL / 4.000 m³ = 1,0 mL/m³.",
          "Thể tích từng ca: Sáng V₁ = 1.000 × 1,0 = 1.000 mL; Chiều V₂ = 2.000 × 1,0 = 2.000 mL; Đêm V₃ = 1.000 × 1,0 = 1.000 mL (tổng = 4.000 mL ✓)."
        ],
        "ans": "Sáng 1.000 mL · Chiều 2.000 mL · Đêm 1.000 mL"
      }
    },
    {
      "id": "P49",
      "ch": "ch10",
      "code": "10.3",
      "level": "ops",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "Wet-Well H₂S Gas Conversion (ppm ↔ mg/m³) & OSHA Confined-Space Safety Limit",
        "q": "A portable 4-gas detector lowered into a raw-sewage lift-station wet well alarms at H₂S = 25 ppm (25 °C, 1 atm, molar volume = 24.45 L/mol, H₂S molecular weight MW = 34.08 g/mol). Given OSHA Ceiling Limit = 20 ppm and IDLH = 100 ppm, convert this reading to mg/m³ and state the mandatory safety action.",
        "trap": "Trusting your nose because the rotten-egg smell faded — H₂S causes olfactory fatigue (paralyzes smell) around 100 ppm right before sudden unconsciousness and fatal collapse!",
        "steps": [
          "Ideal-gas conversion at 25 °C and 1 atm: C (mg/m³) = ppm × MW / 24.45.",
          "C = 25 × 34.08 / 24.45 = 852.0 / 24.45 = 34.85 mg/m³.",
          "Safety decision: 25 ppm > 20 ppm OSHA Ceiling Limit → EVACUATE immediately, run forced mechanical ventilation, and never enter without SCBA and a confined-space entry permit."
        ],
        "ans": "34.85 mg/m³ · EXCEEDS 20 ppm OSHA Ceiling (Evacuate / SCBA)"
      },
      "vi": {
        "title": "Quy đổi nồng độ khí độc H₂S hố thu bơm (ppm ↔ mg/m³) & Ngưỡng an toàn OSHA",
        "q": "Máy đo đa khí cầm tay thả xuống hố thu bơm nước thải thô báo động ở mức H₂S = 25 ppm (25 °C, 1 atm, thể tích mol = 24,45 L/mol, khối lượng mol H₂S là MW = 34,08 g/mol). Biết ngưỡng trần OSHA Ceiling = 20 ppm và ngưỡng nguy hiểm tức thời IDLH = 100 ppm, hãy quy đổi sang mg/m³ và nêu hành động an toàn bắt buộc.",
        "trap": "Tin vào mũi khi thấy mùi trứng thối dịu đi — khí H₂S gây tê liệt khứu giác quanh ngưỡng 100 ppm ngay trước khi nạn nhân bất tỉnh đột ngột và tử vong!",
        "steps": [
          "Công thức quy đổi khí ở 25 °C, 1 atm: C (mg/m³) = ppm × MW / 24,45.",
          "C = 25 × 34,08 / 24,45 = 852,0 / 24,45 = 34,85 mg/m³.",
          "Kết luận an toàn: 25 ppm > 20 ppm ngưỡng trần OSHA → SƠ TÁN ngay lập tức, cấp gió cưỡng bức, tuyệt đối không xuống hố nếu không có bình thở SCBA và giấy phép không gian hạn chế."
        ],
        "ans": "34,85 mg/m³ · VƯỢT ngưỡng trần 20 ppm OSHA (Sơ tán / SCBA)"
      }
    },
    {
      "id": "P50",
      "ch": "ch10",
      "code": "10.4",
      "level": "ops",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "Overall WWTP Removal Efficiency (%) & Multi-Parameter Effluent Compliance Audit",
        "q": "A municipal WWTP measures influent BOD₅ = 280 mg/L and NH₄⁺-N = 38 mg/L, with final effluent BOD₅ = 14 mg/L and NH₄⁺-N = 6.5 mg/L. Against a strict discharge permit of BOD₅ ≤ 20 mg/L and NH₄⁺-N ≤ 4.0 mg/L (US EPA / Metcalf & Eddy 5e), compute both removal efficiencies and determine overall plant compliance.",
        "trap": "Celebrating 95.0% BOD₅ removal while overlooking the NH₄⁺-N permit violation — restoring full nitrification requires checking aeration DO ≥ 2.0 mg/L, SRT ≥ 10 d, and residual alkalinity ≥ 80 mg/L as CaCO₃!",
        "steps": [
          "BOD₅ removal efficiency = (280 − 14) / 280 × 100% = 266 / 280 × 100% = 95.0% (effluent 14 ≤ 20 mg/L → PASSES).",
          "NH₄⁺-N removal efficiency = (38 − 6.5) / 38 × 100% = 31.5 / 38 × 100% = 82.9%.",
          "Compliance audit: effluent NH₄⁺-N = 6.5 mg/L > 4.0 mg/L permit ceiling → FAILS overall compliance (incomplete nitrification)."
        ],
        "ans": "BOD₅ 95.0% (Pass) · NH₄⁺-N 82.9% (FAIL: 6.5 > 4.0 mg/L)"
      },
      "vi": {
        "title": "Hiệu suất xử lý tổng (%) & Kiểm tra tuân thủ đa chỉ tiêu theo QCVN 14:2025",
        "q": "Một trạm XLNT đô thị ghi nhận đầu vào BOD₅ = 280 mg/L, NH₄⁺-N = 38 mg/L và đầu ra BOD₅ = 14 mg/L, NH₄⁺-N = 6,5 mg/L. Đối chiếu QCVN 14:2025/BTNMT Cột A (BOD₅ ≤ 30 mg/L, NH₄⁺-N ≤ 4,0 mg/L), hãy tính hiệu suất xử lý từng chỉ tiêu và kết luận mức độ tuân thủ xả thải của trạm.",
        "trap": "Mải ăn mừng hiệu suất xử lý BOD₅ đạt 95,0% mà bỏ sót lỗi vượt ngưỡng NH₄⁺-N — cần kiểm tra ngay DO bể hiếu khí ≥ 2,0 mg/L, tuổi bùn SRT ≥ 10 ngày và độ kiềm dư ≥ 80 mg CaCO₃/L!",
        "steps": [
          "Hiệu suất xử lý BOD₅ = (280 − 14) / 280 × 100% = 266 / 280 × 100% = 95,0% (đầu ra 14 ≤ 30 mg/L → ĐẠT Cột A).",
          "Hiệu suất xử lý NH₄⁺-N = (38 − 6,5) / 38 × 100% = 31,5 / 38 × 100% = 82,9%.",
          "Đánh giá tuân thủ: đầu ra NH₄⁺-N = 6,5 mg/L > 4,0 mg/L theo QCVN 14:2025 Cột A → KHÔNG ĐẠT chuẩn xả thải (nitrat hóa chưa hoàn toàn)."
        ],
        "ans": "BOD₅ 95,0% (Đạt) · NH₄⁺-N 82,9% (KHÔNG ĐẠT: 6,5 > 4,0 mg/L)"
      }
    },
    {
      "id": "P12",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "Underground Concrete Tank Empty-State Buoyancy Safety Factor",
        "q": "A buried concrete tank has external footprint 10 m × 5 m and sits 4.0 m below groundwater level. Total empty dead weight of concrete + roof slab is 215 metric tons (2,109 kN). Does it pass FS ≥ 1.20?",
        "trap": "Checking buoyancy when the tank is full of wastewater instead of drained empty for inspection!",
        "steps": [
          "Displaced groundwater volume V = 10 × 5 × 4.0 = 200 m³.",
          "Uplift force F_b = 200 m³ × 1.0 ton/m³ = 200 metric tons (1,962 kN).",
          "Factor of Safety FS = 215 / 200 = 1.075 < 1.20 → FAILS! Needs tension piles, extended toe slab, or hydrostatic relief valves."
        ],
        "ans": "FS = 1.075 (< 1.20 → FAILS anti-flotation!)"
      },
      "vi": {
        "title": "Kiểm toán Chống Đẩy Nổi Bể Ngầm BTCT Khi Hút Cạn Bảo Trì",
        "q": "Bể ngầm BTCT kích thước phủ bì 10 m × 5 m nằm ngập 4,0 m dưới mực nước ngầm mùa mưa. Tổng trọng lượng bản thân bê tông khi bể RỖNG là 215 tấn. Bể có đạt hệ số an toàn chống đẩy nổi FS ≥ 1,20 không?",
        "trap": "Quên kiểm tra trạng thái bể RỖNG lúc hút cạn sửa đĩa phân phối khí, chỉ kiểm tra lúc bể đầy nước!",
        "steps": [
          "Thể tích choán nước ngầm: V = 10 × 5 × 4,0 = 200 m³.",
          "Lực đẩy nổi Ác-si-mét: F_nổi = 200 m³ × 1,0 tấn/m³ = 200 tấn.",
          "Hệ số an toàn FS = 215 / 200 = 1,075 < 1,20 ⇒ KHÔNG ĐẠT! Cần mở rộng gờ đáy lấy đất đè, đóng cọc chống nhổ hoặc lắp van giảm áp đáy."
        ],
        "ans": "FS = 1,075 (< 1,20 → KHÔNG ĐẠT!)"
      },
      "ch": "ch10",
      "code": "10.5",
      "level": "design"
    }
  ],
  "quiz": [
    {
      "id": "Q01",
      "cat": "loading",
      "en": {
        "q": "What is the BOD₅ loading (lbs/day) for a flow of 2.0 MGD with BOD₅ = 150 mg/L?",
        "opts": [
          "2,502 lbs/day",
          "300 lbs/day",
          "1,251 lbs/day",
          "25,020 lbs/day"
        ],
        "ans": 0,
        "exp": "Davidson Pie: 2.0 MGD × 150 mg/L × 8.34 = 2,502 lbs/day."
      },
      "vi": {
        "q": "Tải lượng BOD₅ (kg/ngày) của dòng nước thải Q = 2.000 m³/ngày, BOD₅ = 150 mg/L là bao nhiêu?",
        "opts": [
          "300 kg/ngày",
          "3.000 kg/ngày",
          "30 kg/ngày",
          "150 kg/ngày"
        ],
        "ans": 0,
        "exp": "Hệ SI: (2.000 × 150) / 1.000 = 300 kg BOD₅/ngày."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch01"
    },
    {
      "id": "Q02",
      "cat": "biology",
      "en": {
        "q": "Approximately how many mg of CaCO₃ alkalinity are destroyed per mg of NH₄⁺-N oxidized during nitrification?",
        "opts": [
          "3.57 mg",
          "7.14 mg",
          "4.57 mg",
          "8.34 mg"
        ],
        "ans": 1,
        "exp": "Nitrification consumes ~7.14 mg CaCO₃/mg NH₄⁺-N (4.57 is O₂ demand; 3.57 is alkalinity recovered during anoxic denitrification)."
      },
      "vi": {
        "q": "Quá trình Nitrat hóa tiêu thụ xấp xỉ bao nhiêu mg độ kiềm (CaCO₃) cho mỗi 1 mg NH₄⁺-N bị oxy hóa?",
        "opts": [
          "3,57 mg",
          "7,14 mg",
          "4,57 mg",
          "8,34 mg"
        ],
        "ans": 1,
        "exp": "Nitrat hóa tiêu thụ ~7,14 mg CaCO₃/mg NH₄⁺-N (4,57 là nhu cầu O₂; 3,57 là kiềm thu hồi khi khử Nitrat ở ngăn Anoxic)."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch05"
    },
    {
      "id": "Q03",
      "cat": "pretreat",
      "en": {
        "q": "Why are aerated grit chambers operated at a helical velocity near 0.3 m/s (1.0 ft/s)?",
        "opts": [
          "To maximize dissolved oxygen transfer into raw sewage",
          "To float emulsified grease ahead of primary settling",
          "To settle heavy inorganic grit while suspending organics",
          "To strip dissolved H₂S and prevent concrete corrosion"
        ],
        "ans": 2,
        "exp": "A helical velocity of 0.25–0.30 m/s threads the exact settling window between heavy inorganic grit (SG 2.65) and lighter organic solids (SG 1.05)."
      },
      "vi": {
        "q": "Vì sao bể lắng cát thổi khí luôn duy trì vận tốc dòng xoáy quanh mức 0,3 m/s?",
        "opts": [
          "Để tăng tối đa lượng oxy hòa tan trước bể hiếu khí",
          "Để tuyển nổi hoàn toàn dầu mỡ trước bể lắng sơ cấp",
          "Để lắng cát vô cơ nặng mà vẫn giữ chất hữu cơ lơ lửng",
          "Để khử khí H₂S hòa tan và chống ăn mòn thành bể"
        ],
        "ans": 2,
        "exp": "Ngưỡng vận tốc xoáy 0,25–0,30 m/s tạo ranh giới lắng chuẩn xác: tách cát vô cơ nặng (SG ≈ 2,65) xuống đáy trong khi giữ chất hữu cơ nhẹ (SG ≈ 1,05) lơ lửng trôi tiếp sang bể sinh học."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch02"
    },
    {
      "id": "Q04",
      "cat": "sludge",
      "en": {
        "q": "Dewatering sludge from 1% dry solids (99% moisture) to 20% dry solids (80% moisture) reduces wet sludge volume by:",
        "opts": [
          "19%",
          "50%",
          "80%",
          "95%"
        ],
        "ans": 3,
        "exp": "By solids mass balance, V₂/V₁ = DS₁/DS₂ = 1/20 = 5% remaining, giving a 95% wet sludge volume reduction (20× smaller)."
      },
      "vi": {
        "q": "Ép bùn từ 1% chất khô (độ ẩm 99%) lên 20% chất khô (độ ẩm 80%) giúp giảm bao nhiêu % thể tích bùn ướt?",
        "opts": [
          "19%",
          "50%",
          "80%",
          "95%"
        ],
        "ans": 3,
        "exp": "Theo bảo toàn khối lượng chất khô V₁ × DS₁ = V₂ × DS₂ ⇒ V₂ = (1/20) V₁ = 5% V₁, tức giảm 95% thể tích bùn ướt (giảm đi 20 lần)."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch06"
    },
    {
      "id": "Q05",
      "cat": "biology",
      "en": {
        "q": "What distinguishes an ANOXIC zone from an ANAEROBIC zone?",
        "opts": [
          "Anoxic has NO₃⁻ without O₂; anaerobic lacks both",
          "Anoxic has DO > 2 mg/L; anaerobic has DO < 1 mg/L",
          "Anoxic removes only BOD; anaerobic oxidizes ammonia",
          "Anoxic contains free O₂; anaerobic contains NO₃⁻"
        ],
        "ans": 0,
        "exp": "Anoxic zones lack free O₂ (DO < 0.3–0.5 mg/L) but contain bound oxygen in nitrate (NO₃⁻) for denitrification to N₂ gas; anaerobic zones contain neither free O₂ nor NO₃⁻ (fermentation, CH₄ production, or Bio-P release)."
      },
      "vi": {
        "q": "Điểm khác biệt bản chất giữa ngăn THIẾU KHÍ (Anoxic) và ngăn KỴ KHÍ (Anaerobic) là gì?",
        "opts": [
          "Thiếu khí có NO₃⁻ không O₂; kỵ khí không cả hai",
          "Thiếu khí có DO > 2 mg/L; kỵ khí giữ DO < 1 mg/L",
          "Thiếu khí chỉ khử BOD; kỵ khí chỉ khử amoni",
          "Thiếu khí có O₂ tự do; kỵ khí có sẵn NO₃⁻"
        ],
        "ans": 0,
        "exp": "Ngăn thiếu khí (Anoxic, DO < 0,3–0,5 mg/L) không có O₂ tự do nhưng có oxy liên kết trong nitrat (NO₃⁻) để khử nitrat thành khí N₂; ngăn kỵ khí (Anaerobic) không có cả O₂ tự do lẫn NO₃⁻ (phục vụ lên men, sinh CH₄ hoặc nhả P sinh học)."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch05"
    },
    {
      "id": "Q06",
      "cat": "hydraulics",
      "en": {
        "q": "What is the surface area of a circular clarifier with a diameter of 20 m?",
        "opts": [
          "78.5 m²",
          "314.2 m²",
          "157.1 m²",
          "1,256.6 m²"
        ],
        "ans": 1,
        "exp": "A = 0.7854 × D² = 0.7854 × 400 = 314.16 m² (watch out for using radius r=10 inside 0.785 D²!)."
      },
      "vi": {
        "q": "Diện tích mặt thoáng của bể lắng tròn có đường kính D = 20 m là bao nhiêu?",
        "opts": [
          "78,5 m²",
          "314,2 m²",
          "157,1 m²",
          "1.256,6 m²"
        ],
        "ans": 1,
        "exp": "A = 0,7854 × D² = 0,7854 × 20² = 314,16 m²."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch09"
    },
    {
      "id": "Q07",
      "cat": "biology",
      "en": {
        "q": "A secondary clarifier shows dark sludge clumps floating to the surface with tiny gas bubbles, while SVI is a healthy 105 mL/g. What is the root cause and primary fix?",
        "opts": [
          "Filamentous bulking; apply low-dose chlorine to RAS",
          "Excessive aeration; reduce blower airflow output",
          "Clarifier denitrification; increase RAS return rate",
          "Young straggler floc; increase WAS wasting rate"
        ],
        "ans": 2,
        "exp": "Healthy SVI (105 mL/g) combined with dark floating clumps and tiny N₂ gas bubbles indicates rising sludge from denitrification in the clarifier blanket. Increasing the RAS return rate shortens sludge blanket detention time before N₂ bubbles form."
      },
      "vi": {
        "q": "Bể lắng thứ cấp xuất hiện từng mảng bùn đen nổi lên kèm bọt khí nhỏ, trong khi SVI vẫn tốt (105 mL/g). Nguyên nhân & cách xử lý ưu tiên là gì?",
        "opts": [
          "Bùn phồng sợi; châm clo liều thấp vào dòng RAS",
          "Sục khí quá mức; giảm lưu lượng máy thổi khí",
          "Khử nitrat đáy bể; tăng lưu lượng tuần hoàn RAS",
          "Bùn quá non; tăng lưu lượng xả bùn dư WAS"
        ],
        "ans": 2,
        "exp": "SVI tốt (105 mL/g) nhưng bùn nổi mảng đen kèm bọt khí N₂ là hiện tượng bùn nổi do khử nitrat (Rising Sludge) vì lớp bùn lưu quá lâu ở đáy bể lắng. Ưu tiên tăng lưu lượng tuần hoàn RAS để rút ngắn thời gian lưu bùn trong bể lắng."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch04"
    },
    {
      "id": "Q08",
      "cat": "hydraulics",
      "en": {
        "q": "According to the Affinity Laws, reducing a centrifugal blower's speed from 100% to 80% on a friction-dominated system reduces shaft power to roughly:",
        "opts": [
          "80% of full power",
          "64% of full power",
          "20% of full power",
          "51.2% of full power"
        ],
        "ans": 3,
        "exp": "P₂/P₁ = (N₂/N₁)³ = 0.80³ = 0.512 (51.2% power, saving ~48.8% energy!)."
      },
      "vi": {
        "q": "Theo định luật đồng dạng (Affinity Laws), giảm tốc độ máy thổi khí ly tâm từ 100% xuống 80% (hệ trở lực ma sát là chính) thì công suất tiêu thụ còn khoảng bao nhiêu?",
        "opts": [
          "80% công suất gốc",
          "64% công suất gốc",
          "20% công suất gốc",
          "51,2% công suất gốc"
        ],
        "ans": 3,
        "exp": "P₂/P₁ = (N₂/N₁)³ = 0,80³ = 0,512 (tiết kiệm gần 49% điện năng!)."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch09"
    },
    {
      "id": "Q09",
      "cat": "reuse",
      "en": {
        "q": "What is the standard ASHRAE / CTI 159 silica (SiO₂) ceiling in a cooling tower basin to prevent irreversible amorphous silica scaling?",
        "opts": [
          "150 mg/L",
          "50 mg/L",
          "450 mg/L",
          "1,000 mg/L"
        ],
        "ans": 0,
        "exp": "Basin SiO₂ must stay ≤ 150 mg/L (max CoC = 150 ÷ makeup SiO₂). Above 150 mg/L, glass-hard silica forms that acid cannot remove."
      },
      "vi": {
        "q": "Trần nồng độ Silica (SiO₂) tiêu chuẩn (ASHRAE / CTI 159) trong bể tháp giải nhiệt để tránh đóng cáu thủy tinh không tan trong axit là bao nhiêu?",
        "opts": [
          "150 mg/L",
          "50 mg/L",
          "450 mg/L",
          "1.000 mg/L"
        ],
        "ans": 0,
        "exp": "SiO₂ bể tháp phải giữ ≤ 150 mg/L (CoC_max = 150 ÷ SiO₂ nước bù)."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch07"
    },
    {
      "id": "Q10",
      "cat": "standards",
      "en": {
        "q": "Under California Title 22 §60306 for disinfected tertiary recycled water, what is the 24-hour average turbidity limit for MEMBRANE filtration (UF/MF)?",
        "opts": [
          "≤ 2.0 NTU",
          "≤ 0.2 NTU",
          "≤ 5.0 NTU",
          "≤ 10.0 NTU"
        ],
        "ans": 1,
        "exp": "Granular media allows ≤ 2.0 NTU (24h avg), while membrane filtration under Title 22 requires ≤ 0.2 NTU (>95% of time) and never > 0.5 NTU."
      },
      "vi": {
        "q": "Theo QCVN 14:2025/BTNMT (Bảng 1, công suất F ≤ 2.000 m³/ngày, Cột A), giới hạn Amoni (NH₄⁺-N) và hệ số K được quy định thế nào?",
        "opts": [
          "NH₄⁺-N ≤ 5,0 mg/L, áp dụng hệ số K = 1,2",
          "NH₄⁺-N ≤ 4,0 mg/L, không áp dụng hệ số K",
          "NH₄⁺-N ≤ 10,0 mg/L, áp dụng hệ số K = 1,0",
          "NH₄⁺-N ≤ 2,0 mg/L, áp dụng hệ số K = 0,8"
        ],
        "ans": 1,
        "exp": "QCVN 14:2025/BTNMT bãi bỏ hoàn toàn hệ số K và siết giới hạn NH₄⁺-N Cột A (công suất F ≤ 2.000 m³/ngày) xuống ≤ 4,0 mg/L (giảm từ 5,0 mg/L ở bản 2008)."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch10"
    },
    {
      "id": "Q11",
      "cat": "chemical",
      "en": {
        "q": "If a plant needs 13 kg/d of pure chlorine using 65% active HTH Ca(OCl)₂ powder, how many kg/d of commercial powder are needed?",
        "opts": [
          "8.45 kg/d",
          "13.0 kg/d",
          "20.0 kg/d",
          "26.0 kg/d"
        ],
        "ans": 2,
        "exp": "Commercial mass = Pure Cl₂ / Purity = 13 / 0.65 = 20.0 kg/d (never multiply by 0.65!)."
      },
      "vi": {
        "q": "Cần châm 13 kg/ngày Clo tinh khiết bằng bột Clorine 65% Ca(OCl)₂. Lượng bột thương mại cần cân mỗi ngày là bao nhiêu?",
        "opts": [
          "8,45 kg/ngày",
          "13,0 kg/ngày",
          "20,0 kg/ngày",
          "26,0 kg/ngày"
        ],
        "ans": 2,
        "exp": "Lượng bột thương mại = 13 / 0,65 = 20,0 kg/ngày (nhiều người hay nhân nhầm 0,65!)."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch08"
    },
    {
      "id": "Q12",
      "cat": "sludge",
      "en": {
        "q": "Using the Van Kleeck formula, if raw sludge is 70% VS and digested sludge is 50% VS, what is the Volatile Solids Reduction (VSR)?",
        "opts": [
          "20.0%",
          "28.6%",
          "71.4%",
          "57.1%"
        ],
        "ans": 3,
        "exp": "VSR = (0.70 − 0.50) / (0.70 − 0.70 × 0.50) = 0.20 / 0.35 = 57.1%."
      },
      "vi": {
        "q": "Áp dụng công thức Van Kleeck, bùn tươi có VS = 70% và bùn sau phân hủy kỵ khí còn VS = 50% thì hiệu suất phân hủy VSR bằng bao nhiêu?",
        "opts": [
          "20,0%",
          "28,6%",
          "71,4%",
          "57,1%"
        ],
        "ans": 3,
        "exp": "VSR = (0,70 − 0,50) / (0,70 − 0,70 × 0,50) = 0,20 / 0,35 = 57,1%."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch06"
    },
    {
      "id": "Q13",
      "cat": "pretreat",
      "en": {
        "q": "Which fine screen type is mandatory upstream of hollow-fiber MBR membranes to prevent hair braiding?",
        "opts": [
          "1–2 mm perforated drum or band screen",
          "10 mm mechanically cleaned bar screen",
          "6 mm slotted wedge-wire static screen",
          "5 mm parallel-bar step fine screen"
        ],
        "ans": 0,
        "exp": "Hair slips lengthwise through slotted wedge-wire or parallel bar openings; 1–2 mm perforated (punch-hole) drum or band screens physically intercept hair and fibers ahead of hollow-fiber MBR modules."
      },
      "vi": {
        "q": "Loại song chắn rác tinh nào bắt buộc đặt trước màng sợi rỗng MBR để tránh tóc bện chặt vào sợi màng?",
        "opts": [
          "Lưới trống đục lỗ tròn cỡ 1–2 mm",
          "Song chắn rác cơ khí khe hở 10 mm",
          "Lưới khe rãnh thanh nêm cỡ 6 mm",
          "Song chắn rác thanh thẳng cỡ 5 mm"
        ],
        "ans": 0,
        "exp": "Tóc và sợi xơ dễ luồn dọc qua khe rãnh thanh nêm (wedge-wire) hoặc thanh song song; lưới đục lỗ tròn (punch-hole) 1–2 mm dạng trống hoặc băng tải chặn tóc triệt để trước cụm màng sợi rỗng MBR."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch02"
    },
    {
      "id": "Q14",
      "cat": "biology",
      "en": {
        "q": "What aerobic nutrient ratio (BOD₅ : N : P) prevents nutrient-deficiency filamentous bulking in industrial wastewater?",
        "opts": [
          "100 : 1 : 5",
          "100 : 5 : 1",
          "50 : 10 : 5",
          "100 : 20 : 10"
        ],
        "ans": 1,
        "exp": "Standard aerobic biomass synthesis requires BOD₅ : N : P ≈ 100 : 5 : 1 (anaerobic requires ~350 : 5 : 1)."
      },
      "vi": {
        "q": "Tỷ lệ dinh dưỡng chuẩn BOD₅ : N : P trong xử lý sinh học hiếu khí để tránh thiếu dinh dưỡng gây bùn sợi (bulking) là gì?",
        "opts": [
          "100 : 1 : 5",
          "100 : 5 : 1",
          "50 : 10 : 5",
          "100 : 20 : 10"
        ],
        "ans": 1,
        "exp": "Hiếu khí cần BOD₅ : N : P ≈ 100 : 5 : 1 (kỵ khí chỉ cần khoảng 350 : 5 : 1)."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch04"
    },
    {
      "id": "Q15",
      "cat": "biology",
      "en": {
        "q": "A wastewater sample has BOD₅ = 120 mg/L and COD = 800 mg/L (ratio = 0.15). What does this tell a process engineer?",
        "opts": [
          "Readily biodegradable; conventional biology alone suffices",
          "Nutrient-deficient; requires only N and P supplementation",
          "Poorly biodegradable; needs physico-chemical or AOP stages",
          "Highly biodegradable; ideal for direct anaerobic reactors"
        ],
        "ans": 2,
        "exp": "BOD₅/COD ≥ 0.50 indicates readily biodegradable wastewater; < 0.25–0.30 (e.g., mature landfill leachate or dye waste) signals refractory organics or toxicity requiring physico-chemical, AOP, or membrane treatment alongside biology."
      },
      "vi": {
        "q": "Mẫu nước thải có BOD₅ = 120 mg/L và COD = 800 mg/L (tỷ số BOD₅/COD = 0,15). Điều này cho biết gì?",
        "opts": [
          "Dễ phân hủy sinh học, chỉ cần bể sinh học truyền thống",
          "Thiếu dinh dưỡng, chỉ cần bổ sung nitơ và photpho",
          "Khó phân hủy sinh học, cần kết hợp hóa lý hoặc AOP",
          "Giàu hữu cơ dễ tan, phù hợp trực tiếp cho bể UASB"
        ],
        "ans": 2,
        "exp": "Tỷ số BOD₅/COD ≥ 0,50 là dễ phân hủy sinh học; dưới 0,25–0,30 (như nước rỉ rác già, dệt nhuộm) cho thấy nhiều chất hữu cơ khó phân hủy hoặc độc tính, cần kết hợp hóa lý, oxy hóa nâng cao (AOP) hoặc màng lọc cùng xử lý sinh học."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch01"
    },
    {
      "id": "Q16",
      "cat": "hydraulics",
      "en": {
        "q": "What is the minimum self-cleansing velocity in gravity sanitary sewers to prevent sediment deposition and H₂S crown corrosion?",
        "opts": [
          "0.15–0.25 m/s (0.5–0.8 ft/s)",
          "3.00–3.50 m/s (9.8–11.5 ft/s)",
          "1.50–2.00 m/s (5.0–6.5 ft/s)",
          "0.60–0.75 m/s (2.0–2.5 ft/s)"
        ],
        "ans": 3,
        "exp": "Below 0.6 m/s (2.0 ft/s), organic solids settle and turn septic, generating H₂S gas that Thiobacillus oxidizes into H₂SO₄ (pH < 2) on the moist pipe crown."
      },
      "vi": {
        "q": "Vận tốc tự làm sạch tối thiểu trong cống thoát nước tự chảy để tránh lắng cặn sinh khí H₂S ăn mòn đỉnh cống là bao nhiêu?",
        "opts": [
          "0,15 – 0,25 m/s",
          "3,00 – 3,50 m/s",
          "1,50 – 2,00 m/s",
          "0,60 – 0,75 m/s"
        ],
        "ans": 3,
        "exp": "Khi v < 0,6 m/s, cặn hữu cơ lắng đọng phân hủy kỵ khí sinh H₂S bay lên vòm cống và bị vi khuẩn oxy hóa thành axit H₂SO₄ (pH < 2) ăn mòn đỉnh cống bê tông."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch09"
    },
    {
      "id": "Q17",
      "cat": "standards",
      "en": {
        "q": "When checking an underground concrete tank for hydrostatic buoyancy (uplift), what operating condition governs design?",
        "opts": [
          "Tank drained empty during highest groundwater table",
          "Tank completely full during lowest groundwater level",
          "Tank half full during dry-season normal operation",
          "Tank completely full during peak storm inundation"
        ],
        "ans": 0,
        "exp": "Empty buried concrete tanks lose internal water ballast while displacing maximum groundwater volume (Fb = γ·V); design therefore governs for an empty tank at peak groundwater, targeting a factor of safety FS ≥ 1.20."
      },
      "vi": {
        "q": "Khi kiểm toán chống đẩy nổi (buoyancy) cho bể ngầm BTCT, trạng thái nào nguy hiểm nhất bắt buộc phải tính?",
        "opts": [
          "Bể rút cạn hoàn toàn khi mực nước ngầm ở mức cao nhất",
          "Bể chứa đầy nước khi mực nước ngầm ở mức thấp nhất",
          "Bể đầy một nửa nước trong giai đoạn vận hành mùa khô",
          "Bể chứa đầy nước khi đất đắp xung quanh bị bão hòa"
        ],
        "ans": 0,
        "exp": "Khi rút cạn hoàn toàn bể để bảo trì lúc mực nước ngầm cao nhất, không còn trọng lượng nước đối trọng nên lực đẩy Ác-si-mét (Fb = γ·V) đạt cực đại; thiết kế bắt buộc đảm bảo hệ số an toàn chống đẩy nổi FS ≥ 1,20."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch10"
    },
    {
      "id": "Q18",
      "cat": "biology",
      "en": {
        "q": "How much aeration oxygen and external carbon does sidestream Anammox (deammonification) save compared to conventional nitrification-denitrification?",
        "opts": [
          "~15% O₂ and ~25% external carbon",
          "~60% O₂ and ~100% external carbon",
          "~30% O₂ and ~50% external carbon",
          "~90% O₂ and ~10% external carbon"
        ],
        "ans": 1,
        "exp": "Anammox partially oxidizes half of NH₄⁺ to NO₂⁻ and converts NH₄⁺ + NO₂⁻ directly to N₂ gas, saving ~60% of aeration O₂ and 100% of external carbon."
      },
      "vi": {
        "q": "So với Nitrat hóa – khử Nitrat truyền thống, công nghệ Anammox xử lý nước tách bùn giàu Amoni tiết kiệm khoảng bao nhiêu oxy và cacbon ngoài?",
        "opts": [
          "~15% oxy và ~25% cacbon ngoài",
          "~60% oxy và ~100% cacbon ngoài",
          "~30% oxy và ~50% cacbon ngoài",
          "~90% oxy và ~10% cacbon ngoài"
        ],
        "ans": 1,
        "exp": "Anammox chỉ oxy hóa một nửa NH₄⁺ thành NO₂⁻ rồi khử trực tiếp NH₄⁺ + NO₂⁻ → N₂, tiết kiệm khoảng 60% oxy sục khí và 100% nguồn cacbon ngoài (như methanol)."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch05"
    },
    {
      "id": "Q19",
      "cat": "pretreat",
      "en": {
        "q": "What typical saturator pressure range generates 30–60 μm micro-bubbles in a Dissolved Air Flotation (DAF) system?",
        "opts": [
          "0.5–1.0 bar (7–15 psi)",
          "15–20 bar (220–290 psi)",
          "4.0–6.0 bar (60–90 psi)",
          "40–60 bar (580–870 psi)"
        ],
        "ans": 2,
        "exp": "Dissolving air into recycled effluent at 4.0–6.0 bar (60–90 psi) and releasing pressure across needle nozzles creates dense 30–60 μm whitewater micro-bubbles."
      },
      "vi": {
        "q": "Dải áp suất bình bão hòa khí tiêu chuẩn trong bể tuyển nổi DAF để tạo mây bọt khí siêu mịn 30–60 μm là bao nhiêu?",
        "opts": [
          "0,5 – 1,0 bar",
          "15 – 20 bar",
          "4,0 – 6,0 bar",
          "40 – 60 bar"
        ],
        "ans": 2,
        "exp": "Bão hòa không khí vào dòng tuần hoàn ở 4,0–6,0 bar rồi giảm áp đột ngột qua van kim tạo đám mây bọt khí siêu mịn 30–60 μm kéo dầu mỡ và TSS nổi lên bề mặt."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch03"
    },
    {
      "id": "Q20",
      "cat": "biology",
      "en": {
        "q": "What is the maximum safe peak upflow velocity (v_up) in a granular-sludge UASB reactor to avoid granule washout?",
        "opts": [
          "0.1 m/h",
          "25.0 m/h",
          "8.0 m/h",
          "1.5 m/h"
        ],
        "ans": 3,
        "exp": "Keeping average upflow velocity at 0.5–1.0 m/h and peak v_up ≤ 1.5 m/h retains heavy methanogenic granules below the 3-phase separator."
      },
      "vi": {
        "q": "Vận tốc dâng cực đại (v_up) an toàn trong bể kỵ khí bùn hạt UASB để tránh cuốn trôi bùn hạt là bao nhiêu?",
        "opts": [
          "0,1 m/h",
          "25,0 m/h",
          "8,0 m/h",
          "1,5 m/h"
        ],
        "ans": 3,
        "exp": "Giữ vận tốc dâng trung bình 0,5–1,0 m/h và đỉnh tối đa ≤ 1,5 m/h giúp giữ ổn định tầng bùn hạt kỵ khí bên dưới bộ tách 3 pha."
      },
      "free": true,
      "tier": "t3",
      "ch": "ch06"
    },
    {
      "id": "Q21",
      "cat": "reuse",
      "en": {
        "q": "At 80% Reverse Osmosis (RO) recovery, roughly how many times higher is the dissolved salt concentration in the brine reject compared to the feed?",
        "opts": [
          "5.0×",
          "2.0×",
          "1.25×",
          "20.0×"
        ],
        "ans": 0,
        "exp": "Concentration Factor CF ≈ 1 / (1 − Recovery) = 1 / 0.20 = 5.0×."
      },
      "vi": {
        "q": "Ở tỷ lệ thu hồi nước sạch RO bằng 80%, nồng độ muối hòa tan trong dòng thải cô đặc (Brine) tăng gấp khoảng bao nhiêu lần so với nước cấp?",
        "opts": [
          "5,0 lần",
          "2,0 lần",
          "1,25 lần",
          "20,0 lần"
        ],
        "ans": 0,
        "exp": "Hệ số cô đặc CF ≈ 1 / (1 − 0,80) = 5,0 lần."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch07"
    },
    {
      "id": "Q22",
      "cat": "chemical",
      "en": {
        "q": "A chemical dosing pump is programmed to run 30 minutes ON and 30 minutes OFF all day to feed 120 L/day of chlorine solution. What minimum active pump rate (L/h) is required?",
        "opts": [
          "5.0 L/h",
          "10.0 L/h",
          "2.5 L/h",
          "20.0 L/h"
        ],
        "ans": 1,
        "exp": "50% duty cycle = only 12 active hours/day → 120 L / 12 h = 10.0 L/h (dividing by 24 h undersizes the pump by half!)."
      },
      "vi": {
        "q": "Bơm định lượng cài chạy 30 phút ON / 30 phút OFF suốt ngày để châm tổng cộng 120 L/ngày dung dịch Clo. Lưu lượng bơm thực tế tối thiểu phải đạt bao nhiêu L/h?",
        "opts": [
          "5,0 L/h",
          "10,0 L/h",
          "2,5 L/h",
          "20,0 L/h"
        ],
        "ans": 1,
        "exp": "Chạy 30' nghỉ 30' tức là chỉ chạy 12 giờ/ngày ⇒ Q_bơm = 120 / 12 = 10,0 L/h (chia 24 giờ sẽ bị thiếu gấp đôi!)."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch08"
    },
    {
      "id": "Q23",
      "cat": "hydraulics",
      "en": {
        "q": "1 PSI of water pressure is equivalent to how many feet of vertical water head?",
        "opts": [
          "0.785 ft",
          "7.48 ft",
          "2.31 ft",
          "8.34 ft"
        ],
        "ans": 2,
        "exp": "1 PSI = 2.31 ft H₂O (0.785 is π/4; 7.48 is gal/ft³; 8.34 is lbs/gal)."
      },
      "vi": {
        "q": "Trong thủy lực trạm xử lý, 1 bar áp suất tương đương khoảng bao nhiêu mét cột nước (và 1 PSI bằng bao nhiêu ft)?",
        "opts": [
          "1,0 m H₂O · 0,785 ft",
          "7,48 m H₂O · 8,34 ft",
          "10,2 m H₂O · 2,31 ft",
          "100 m H₂O · 14,5 ft"
        ],
        "ans": 2,
        "exp": "1 bar ≈ 10,2 m H₂O; hệ Mỹ: 1 PSI = 2,31 ft cột nước."
      },
      "free": true,
      "tier": "t2",
      "ch": "ch09"
    },
    {
      "id": "Q24",
      "cat": "loading",
      "en": {
        "q": "In a 300 mL unseeded BOD₅ dilution bottle with 10 mL of sample, DO drops from 8.2 to 4.2 mg/L. What is the BOD₅?",
        "opts": [
          "40 mg/L",
          "1,200 mg/L",
          "400 mg/L",
          "120 mg/L"
        ],
        "ans": 3,
        "exp": "P = 10/300 = 1/30; BOD₅ = (8.2 − 4.2) / (1/30) = 4.0 × 30 = 120 mg/L."
      },
      "vi": {
        "q": "Trong chai thử BOD₅ chuẩn 300 mL cho vào 10 mL mẫu nước thải, sau 5 ngày DO giảm từ 8,2 xuống 4,2 mg/L. Giá trị BOD₅ là bao nhiêu?",
        "opts": [
          "40 mg/L",
          "1.200 mg/L",
          "400 mg/L",
          "120 mg/L"
        ],
        "ans": 3,
        "exp": "P = 10/300 = 1/30; BOD₅ = (8,2 − 4,2) × 30 = 120 mg/L."
      },
      "free": true,
      "tier": "t1",
      "ch": "ch01"
    },
    {
      "id": "Q25",
      "cat": "standards",
      "en": {
        "q": "What is the minimum plate inclination angle in a Lamella inclined-plate clarifier so settled sludge slides off cleanly by gravity?",
        "opts": [
          "55°–60°",
          "30°–35°",
          "15°–20°",
          "85°–90°"
        ],
        "ans": 0,
        "exp": "Lamella inclined plates are typically set at 55°–60° (minimum ≥ 50°) so settled sludge slides downward by gravity without plugging channels."
      },
      "vi": {
        "q": "Góc nghiêng tối ưu của tấm lắng Lamella để bùn lắng có thể tự trượt xuống phễu thu mà không bị tắc nghẽn khe là bao nhiêu?",
        "opts": [
          "55°–60°",
          "30°–35°",
          "15°–20°",
          "85°–90°"
        ],
        "ans": 0,
        "exp": "Tấm lắng Lamella thiết kế chuẩn ở góc 55°–60° (tối thiểu ≥ 50°) giúp bùn lắng tự trượt xuống phễu thu ngược chiều dòng nước mà không gây tắc khe."
      },
      "free": true,
      "tier": "t4",
      "ch": "ch02"
    },
    {
      "id": "Q26",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA Secondary Treatment Standards (40 CFR Part 133), what are the standard 30-day average limits for BOD₅ and TSS?",
        "opts": [
          "10 mg/L BOD₅ and 10 mg/L TSS",
          "30 mg/L BOD₅ and 30 mg/L TSS",
          "60 mg/L BOD₅ and 60 mg/L TSS",
          "100 mg/L BOD₅ and 100 mg/L TSS"
        ],
        "ans": 1,
        "exp": "40 CFR 133.102 sets 30-day average limits at 30 mg/L BOD₅ and 30 mg/L TSS (7-day average 45 mg/L), at least 85% removal, and pH 6.0–9.0."
      },
      "vi": {
        "q": "Theo QCVN 14:2025/BTNMT (TT 05/2025, hiệu lực 01/09/2025), thay đổi cấu trúc tính toán lớn nhất so với QCVN 14:2008 là gì?",
        "opts": [
          "Tăng hệ số K lên 1,5 cho khu vực đô thị loại I",
          "Bỏ hệ số K, áp dụng C_max trực tiếp theo F và cột",
          "Bỏ chỉ tiêu Amoni và chỉ kiểm soát Tổng Nitơ đầu ra",
          "Giữ nguyên hệ số K và tách riêng nước thải y tế"
        ],
        "ans": 1,
        "exp": "QCVN 14:2025/BTNMT (TT 05/2025) bãi bỏ hoàn toàn hệ số K (trước đây C_max = C × K), áp dụng trực tiếp C_max theo quy mô lưu lượng F và cột nguồn tiếp nhận, đồng thời gộp nước thải y tế QCVN 28:2010."
      },
      "ch": "ch10"
    },
    {
      "id": "Q27",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA 40 CFR 133, what is the standard 7-day average effluent limit for BOD₅ and TSS in municipal secondary treatment?",
        "opts": [
          "15 mg/L",
          "30 mg/L",
          "45 mg/L",
          "90 mg/L"
        ],
        "ans": 2,
        "exp": "US EPA secondary treatment standards allow a 30-day average of 30 mg/L and a 7-day (weekly) average of 45 mg/L for both BOD₅ and TSS."
      },
      "vi": {
        "q": "Theo QCVN 40:2025/BTNMT về nước thải công nghiệp, quy định nào dưới đây là CHÍNH XÁC?",
        "opts": [
          "Tiếp tục nhân hệ số Kq × Kf như bản QCVN 40:2011",
          "Bỏ hệ số Kq, Kf và áp dụng bảng giá trị cột A/B/C",
          "Chỉ kiểm soát COD và bỏ hoàn toàn chỉ tiêu BOD₅",
          "Miễn xử lý nếu lưu lượng xả dưới 50 m³/ngày đêm"
        ],
        "ans": 1,
        "exp": "QCVN 40:2025/BTNMT (TT 06/2025) bãi bỏ hoàn toàn hệ số Kq × Kf và áp dụng trực tiếp C_max theo 3 cột phân vùng chất lượng nguồn tiếp nhận (A, B, C)."
      },
      "ch": "ch10"
    },
    {
      "id": "Q28",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Why is the standard BOD test incubated for exactly 5 days at 20 °C?",
        "opts": [
          "Heterotrophic bacteria die completely after Day 5",
          "Chemical oxidation of organics completes by Day 5",
          "Ultimate carbonaceous BOD reaches 100% by Day 5",
          "Most CBOD is measured before nitrification begins"
        ],
        "ans": 3,
        "exp": "Historically based on UK river travel times (≤ 5 days), 5 days at 20 °C captures ~65–70% of ultimate carbonaceous BOD (CBOD) before slow autotrophic nitrifiers start consuming O₂ (NBOD) around Days 6–8."
      },
      "vi": {
        "q": "Vì sao phép thử BOD tiêu chuẩn được ủ đúng 5 ngày ở 20 °C (BOD₅)?",
        "opts": [
          "Vi khuẩn dị dưỡng ngừng tiêu thụ oxy sau ngày thứ 5",
          "Phản ứng oxy hóa hóa học kết thúc hoàn toàn ở ngày 5",
          "Oxy hóa cacbon hữu cơ đạt đúng 100% ở ngày thứ 5",
          "Đo phần lớn CBOD trước khi nitrat hóa bắt đầu"
        ],
        "ans": 3,
        "exp": "Theo chuẩn lịch sử thời gian dòng chảy sông Anh (≤ 5 ngày ra biển), ủ 5 ngày ở 20 °C đo được ~65–70% CBOD cacbon trước khi quá trình nitrat hóa chậm (NBOD) bùng phát từ ngày 6–8."
      },
      "ch": "ch01"
    },
    {
      "id": "Q29",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "What does Total Kjeldahl Nitrogen (TKN) measure in a wastewater laboratory report?",
        "opts": [
          "Organic nitrogen and ammonia nitrogen",
          "Nitrite nitrogen and nitrate nitrogen",
          "Ammonia nitrogen and nitrate nitrogen",
          "Dissolved N₂ gas and nitrate nitrogen"
        ],
        "ans": 0,
        "exp": "TKN = Organic Nitrogen + Ammonia Nitrogen (Org-N + NH₄⁺-N). Total Nitrogen (TN) = TKN + NO₂⁻-N + NO₃⁻-N."
      },
      "vi": {
        "q": "Chỉ tiêu TKN (Tổng Nitơ Kjeldahl) trong phiếu phân tích nước thải bao gồm những thành phần nào?",
        "opts": [
          "Nitơ hữu cơ và nitơ amoni",
          "Nitơ nitrit và nitơ nitrat",
          "Nitơ amoni và nitơ nitrat",
          "Tổng nitơ vô cơ và khí N₂"
        ],
        "ans": 0,
        "exp": "TKN = Nitơ hữu cơ + Nitơ amoni (N_hữu cơ + NH₄⁺-N). Để tính Tổng Nitơ (TN) phải cộng thêm nitrit và nitrat: TN = TKN + NO₂⁻-N + NO₃⁻-N."
      },
      "ch": "ch01"
    },
    {
      "id": "Q30",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "In a healthy domestic wastewater sample, which relationship between COD, BOD₅, and TOC is always physically valid?",
        "opts": [
          "BOD₅ > COD",
          "COD ≥ BOD₅",
          "TOC ≥ 2 × COD",
          "BOD₅ = 2 × COD"
        ],
        "ans": 1,
        "exp": "COD uses strong dichromate oxidation to oxidize both biodegradable and non-biodegradable organics, so COD ≥ BOD₅ always (typically COD ≈ 1.8–2.5 × BOD₅ and COD > TOC for domestic sewage)."
      },
      "vi": {
        "q": "Với mẫu nước thải sinh hoạt bình thường, mối quan hệ nào giữa COD và BOD₅ là đúng về mặt vật lý?",
        "opts": [
          "BOD₅ > COD",
          "COD ≥ BOD₅",
          "COD = TSS",
          "BOD₅ = 2 × COD"
        ],
        "ans": 1,
        "exp": "COD dùng chất oxy hóa hóa học mạnh (K₂Cr₂O₇) oxy hóa cả phần hữu cơ dễ và khó phân hủy sinh học nên COD luôn ≥ BOD₅ (nước thải sinh hoạt thường có COD ≈ 1,8–2,5 × BOD₅)."
      },
      "ch": "ch01"
    },
    {
      "id": "Q31",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "What happens to the NH₄⁺ / NH₃ equilibrium when wastewater pH rises from 7.0 to 9.5 at 25 °C?",
        "opts": [
          "Equilibrium shifts almost entirely to NH₄⁺ ions",
          "Ammonia precipitates as an insoluble white salt",
          "Most ammonia shifts to unionized free NH₃ gas",
          "The NH₄⁺ to NH₃ ratio remains unchanged"
        ],
        "ans": 2,
        "exp": "At pH 7.0 (< 1% NH₃), ammonia is mostly NH₄⁺. Because pKa ≈ 9.25 at 25 °C, raising pH to 9.5 shifts over 60% into unionized free NH₃ gas, which is highly toxic to fish and nitrifiers."
      },
      "vi": {
        "q": "Điều gì xảy ra với cân bằng NH₄⁺ ↔ NH₃ + H⁺ khi pH nước thải tăng từ 7,0 lên 9,5 ở 25 °C?",
        "opts": [
          "Cân bằng dịch chuyển hoàn toàn sang ion NH₄⁺",
          "Amoni kết tủa thành muối amoni không tan",
          "Phần lớn chuyển sang khí amoniac tự do NH₃",
          "Tỷ lệ giữa NH₄⁺ và NH₃ hầu như không đổi"
        ],
        "ans": 2,
        "exp": "Do pKa ≈ 9,25 ở 25 °C, ở pH 7,0 chỉ < 1% là NH₃, nhưng khi tăng lên pH 9,5 thì hơn 60% chuyển thành khí NH₃ tự do không ion hóa, rất độc với cá và vi khuẩn nitrat hóa (cơ sở của tháp tách khí Air Stripping)."
      },
      "ch": "ch05"
    },
    {
      "id": "Q32",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "At 20 °C and 1 atm (sea level), what is the approximate Dissolved Oxygen (DO) saturation concentration in clean fresh water?",
        "opts": [
          "4.5 mg/L",
          "21.0 mg/L",
          "14.6 mg/L",
          "9.1 mg/L"
        ],
        "ans": 3,
        "exp": "Clean water DO saturation is ~14.6 mg/L at 0 °C, ~9.1 mg/L at 20 °C, and drops to ~7.5 mg/L at 30 °C — warmer water holds LESS oxygen!"
      },
      "vi": {
        "q": "Ở 20 °C và áp suất 1 atm, nồng độ Oxy hòa tan bão hòa (DO_sat) trong nước sạch xấp xỉ bao nhiêu?",
        "opts": [
          "4,5 mg/L",
          "21,0 mg/L",
          "14,6 mg/L",
          "9,1 mg/L"
        ],
        "ans": 3,
        "exp": "DO bão hòa giảm khi nhiệt độ tăng: ~14,6 mg/L ở 0 °C, ~9,1 mg/L ở 20 °C và chỉ còn ~7,5 mg/L ở 30 °C (nước càng nóng càng khó hòa tan oxy)."
      },
      "ch": "ch01"
    },
    {
      "id": "Q33",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In biological wastewater treatment, what does MLVSS represent compared to MLSS?",
        "opts": [
          "The volatile organic biomass fraction of MLSS",
          "The inert inorganic ash remaining at 550 °C",
          "The dissolved salts passing a 1.5 μm filter",
          "The filamentous bacteria fraction of sludge"
        ],
        "ans": 0,
        "exp": "MLVSS (Mixed Liquor Volatile Suspended Solids) is the fraction lost on ignition at 550 °C, representing the active organic microbial biomass (typically 70–80% of MLSS in domestic activated sludge)."
      },
      "vi": {
        "q": "Trong bể bùn hoạt tính, chỉ số MLVSS biểu thị điều gì so với MLSS?",
        "opts": [
          "Phần chất rắn hữu cơ bay hơi của MLSS",
          "Phần cặn vô cơ trơ còn lại sau khi nung",
          "Phần muối hòa tan đi qua giấy lọc",
          "Riêng phần vi khuẩn sợi trong bùn"
        ],
        "ans": 0,
        "exp": "MLVSS là phần chất rắn lơ lửng mất khối lượng khi nung ở 550 °C, đại diện cho phần sinh khối vi sinh hữu cơ hoạt động (thường chiếm 70–80% MLSS ở nước thải sinh hoạt)."
      },
      "ch": "ch04"
    },
    {
      "id": "Q34",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Which two bacterial genera sequentially carry out two-step autotrophic nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻)?",
        "opts": [
          "Escherichia → Salmonella",
          "Nitrosomonas → Nitrobacter",
          "Thiobacillus → Beggiatoa",
          "Methanosaeta → Desulfovibrio"
        ],
        "ans": 1,
        "exp": "AOB (Nitrosomonas) oxidize NH₄⁺ to NO₂⁻, followed by NOB (Nitrobacter or Nitrospira) oxidizing NO₂⁻ to NO₃⁻. Both are slow-growing obligate aerobes requiring long SRT."
      },
      "vi": {
        "q": "Hai nhóm vi khuẩn tự dưỡng nào thực hiện 2 bước Nitrat hóa liên tiếp (NH₄⁺ → NO₂⁻ → NO₃⁻)?",
        "opts": [
          "Escherichia → Salmonella",
          "Nitrosomonas → Nitrobacter",
          "Thiobacillus → Beggiatoa",
          "Methanosaeta → Desulfovibrio"
        ],
        "ans": 1,
        "exp": "Nitrosomonas (nhóm AOB) oxy hóa NH₄⁺ → NO₂⁻, tiếp theo Nitrobacter / Nitrospira (nhóm NOB) oxy hóa NO₂⁻ → NO₃⁻; cả hai đều sinh trưởng chậm nên đòi hỏi tuổi bùn SRT dài."
      },
      "ch": "ch05"
    },
    {
      "id": "Q35",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a pre-anoxic Ludzack-Ettinger (MLE) tank, what electron donor do heterotrophic denitrifiers use to convert NO₃⁻ into harmless N₂ gas?",
        "opts": [
          "Dissolved oxygen from air blowers",
          "Dissolved ammonia in raw sewage",
          "Biodegradable organic carbon",
          "Bicarbonate alkalinity in water"
        ],
        "ans": 2,
        "exp": "Denitrifying heterotrophs oxidize biodegradable organic carbon (influent BOD/VFA or external methanol) as the electron donor while using bound oxygen from NO₃⁻, releasing N₂ gas and recovering 3.57 mg CaCO₃/mg NO₃⁻-N."
      },
      "vi": {
        "q": "Trong ngăn thiếu khí đặt trước (quá trình MLE / A/O), vi khuẩn dị dưỡng khử Nitrat dùng chất cho electron nào để khử NO₃⁻ thành khí N₂?",
        "opts": [
          "Oxy hòa tan từ hệ thống thổi khí",
          "Ion amoni hòa tan trong nước thải",
          "Cacbon hữu cơ dễ phân hủy sinh học",
          "Độ kiềm bicacbonat trong nước thải"
        ],
        "ans": 2,
        "exp": "Đặt ngăn thiếu khí (Anoxic) ở đầu vào giúp vi khuẩn dị dưỡng dùng trực tiếp cacbon hữu cơ dễ phân hủy (BOD/VFA trong nước thải đầu vào hoặc methanol bổ sung) làm chất cho electron khử NO₃⁻ thành khí N₂, đồng thời thu hồi 3,57 mg CaCO₃/mg NO₃⁻-N."
      },
      "ch": "ch05"
    },
    {
      "id": "Q36",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How does microbial growth rate generally change when wastewater temperature drops by 10 °C in winter (van 't Hoff / Arrhenius rule)?",
        "opts": [
          "Roughly doubles",
          "Drops tenfold",
          "Stays unchanged",
          "Roughly halves"
        ],
        "ans": 3,
        "exp": "Cold water slows nitrifier kinetics markedly (θ ≈ 1.07–1.10, so μ_max drops ~50% per 10 °C decrease), requiring longer SRT or higher MLSS during winter."
      },
      "vi": {
        "q": "Tốc độ sinh trưởng của vi khuẩn Nitrat hóa thay đổi như thế nào khi nhiệt độ nước thải giảm 10 °C vào mùa lạnh?",
        "opts": [
          "Tăng xấp xỉ gấp đôi",
          "Giảm xuống còn 1/10",
          "Hầu như không đổi",
          "Giảm xấp xỉ một nửa"
        ],
        "ans": 3,
        "exp": "Theo quy luật Arrhenius (hệ số nhiệt θ ≈ 1,07–1,10 đối với vi khuẩn nitrat hóa), nhiệt độ giảm 10 °C làm tốc độ sinh trưởng giảm gần một nửa, nên mùa lạnh phải nâng tuổi bùn SRT hoặc MLSS cao hơn để giữ hiệu quả khử amoni."
      },
      "ch": "ch05"
    },
    {
      "id": "Q37",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "What is the primary goal of primary sedimentation (primary clarifier) in a conventional municipal WWTP?",
        "opts": [
          "Remove settleable TSS and particulate BOD₅ by gravity",
          "Achieve complete biological nitrification of ammonia",
          "Disinfect enteric bacteria and viruses before discharge",
          "Precipitate dissolved chlorides and excess alkalinity"
        ],
        "ans": 0,
        "exp": "Primary clarifiers remove ~50–70% of TSS and ~25–40% of BOD₅ by gravity with zero aeration power, sharply cutting downstream aeration basin volume and blower electricity."
      },
      "vi": {
        "q": "Nhiệm vụ chính của bể lắng sơ cấp (bể lắng đợt 1) trong trạm XLNT đô thị công suất lớn là gì?",
        "opts": [
          "Tách lắng trọng lực phần lớn TSS và một phần BOD₅",
          "Nitrat hóa hoàn toàn amoni trước bể hiếu khí",
          "Khử trùng vi khuẩn và virus trước khi xả thải",
          "Loại bỏ muối hòa tan và kim loại nặng bằng hóa chất"
        ],
        "ans": 0,
        "exp": "Bể lắng sơ cấp tách khoảng 50–70% TSS và 25–40% BOD₅ bằng trọng lực mà không tốn điện sục khí, giúp giảm đáng kể thể tích bể hiếu khí và điện năng máy thổi khí."
      },
      "ch": "ch02"
    },
    {
      "id": "Q38",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Why is an Equalization (EQ) tank almost mandatory in industrial and commercial WWTPs?",
        "opts": [
          "Raise wastewater temperature ahead of biological tanks",
          "Dampen peak fluctuations in flow, organic load, and pH",
          "Replace secondary clarifiers and return sludge pumps",
          "Digest waste sludge to eliminate dewatering equipment"
        ],
        "ans": 1,
        "exp": "EQ basins buffer diurnal flow surges and pH/COD spikes (typical HRT 4–12 h with coarse air or submerged mixing), keeping downstream biological reactors stable and preventing biomass washout."
      },
      "vi": {
        "q": "Vì sao bể điều hòa (Equalization) gần như bắt buộc trong trạm XLNT công nghiệp và tòa nhà/khu nghỉ dưỡng?",
        "opts": [
          "Nâng nhiệt độ nước thải trước khi vào ngăn kỵ khí",
          "Ổn định dao động lưu lượng, tải lượng ô nhiễm và pH",
          "Thay thế hoàn toàn bể lắng thứ cấp và tuần hoàn bùn",
          "Phân hủy hết bùn dư để loại bỏ khâu ép bùn cuối dây"
        ],
        "ans": 1,
        "exp": "Bể điều hòa (HRT thường 4–12 giờ, có khuấy chìm hoặc sục khí thô) cắt đỉnh lưu lượng và đồng nhất nồng độ COD/pH giờ cao điểm, bảo vệ bể sinh học phía sau khỏi sốc tải và trôi bùn."
      },
      "ch": "ch02"
    },
    {
      "id": "Q39",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In coagulation–flocculation, what is the functional difference between rapid mix (coagulation) and slow mix (flocculation)?",
        "opts": [
          "Rapid mix settles grit; slow mix strips dissolved gases",
          "Rapid mix grows large flocs; slow mix neutralizes charge",
          "Rapid mix destabilizes colloids; slow mix grows flocs",
          "Rapid mix disinfects water; slow mix restores alkalinity"
        ],
        "ans": 2,
        "exp": "Rapid mix (coagulation: high G = 600–1,000 s⁻¹ for 15–45 s) disperses coagulant to neutralize negative zeta potential; slow mix (flocculation: low tapered G = 20–70 s⁻¹ for 15–30 min) gently collides microflocs into settleable flocs without shearing them."
      },
      "vi": {
        "q": "Trong keo tụ – tạo bông, sự khác biệt bản chất giữa bể khuấy nhanh (keo tụ) và bể khuấy chậm (tạo bông) là gì?",
        "opts": [
          "Khuấy nhanh lắng cặn nặng; khuấy chậm tách bọt khí hòa tan",
          "Khuấy nhanh tạo bông cặn lớn; khuấy chậm trung hòa điện tích",
          "Khuấy nhanh phá bền hạt keo; khuấy chậm kết dính bông lớn",
          "Khuấy nhanh khử trùng nước; khuấy chậm điều chỉnh độ kiềm"
        ],
        "ans": 2,
        "exp": "Khuấy nhanh (keo tụ: G cao 600–1.000 s⁻¹, 15–45 s) phân tán phèn/PAC tức thì để phá bền điện tích keo; khuấy chậm (tạo bông: G thấp giảm dần 20–70 s⁻¹, 15–30 phút) giúp các vi bông kết dính thành bông lớn dễ lắng mà không bị cắt vỡ."
      },
      "ch": "ch03"
    },
    {
      "id": "Q40",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "What is the typical optimum pH operating window for alum [Al₂(SO₄)₃] coagulation vs. PAC (polyaluminum chloride)?",
        "opts": [
          "Alum pH 2.0–3.5; PAC pH 3.5–5.0",
          "Alum pH 4.0–9.5; PAC pH 6.5–7.0",
          "Alum pH 8.5–10.5; PAC pH 9.0–11.5",
          "Alum pH 5.5–7.5; PAC pH 5.0–8.5"
        ],
        "ans": 3,
        "exp": "Alum operates best in a narrow pH 5.5–7.5 window, consumes alkalinity rapidly, and redissolves as Al(OH)₄⁻ above pH 7.8; pre-hydrolyzed PAC remains effective across pH 5.0–8.5 with much lower alkalinity loss."
      },
      "vi": {
        "q": "Khoảng pH tối ưu của phèn nhôm đơn Al₂(SO₄)₃ khác gì so với phèn PAC (Poly Aluminium Chloride)?",
        "opts": [
          "Phèn nhôm 2,0–3,5; PAC 3,5–5,0",
          "Phèn nhôm 4,0–9,5; PAC 6,5–7,0",
          "Phèn nhôm 8,5–10,5; PAC 9,0–11,5",
          "Phèn nhôm 5,5–7,5; PAC 5,0–8,5"
        ],
        "ans": 3,
        "exp": "Phèn nhôm đơn Al₂(SO₄)₃ chỉ hiệu quả trong dải hẹp pH 5,5–7,5 và tiêu hao độ kiềm mạnh; PAC đã thủy phân sẵn nên hoạt động ổn định trong dải rộng pH 5,0–8,5 và ít làm tụt pH/độ kiềm hơn."
      },
      "ch": "ch03"
    },
    {
      "id": "Q41",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why do fine-bubble diffusers transfer only ~8–12% of injected oxygen in real wastewater despite ~20–30% clean-water SOTE?",
        "opts": [
          "Surfactants lower alpha and field DO shrinks deficit",
          "Hydrostatic submergence head is lower in raw sewage",
          "Microbial activity raises oxygen saturation limits",
          "Pipe friction reduces air oxygen fraction before entry"
        ],
        "ans": 0,
        "exp": "Field oxygen transfer (AOTE) is penalized relative to clean-water SOTE by surfactants/oils lowering alpha (α ≈ 0.45–0.65), diffuser fouling (F), salinity (β), and the reduced driving deficit (C_sat − DO)/C_sat at field DO and temperature."
      },
      "vi": {
        "q": "Vì sao đĩa phân phối khí bọt mịn đạt SOTE ~20–30% trong nước sạch nhưng hiệu suất truyền oxy thực tế ngoài bể XLNT chỉ còn ~8–12%?",
        "opts": [
          "Chất hoạt động bề mặt giảm hệ số α và chênh lệch DO",
          "Áp suất thủy tĩnh nước thải nhỏ hơn áp suất nước sạch",
          "Vi sinh vật làm tăng độ hòa tan bão hòa của khí oxy",
          "Ma sát ống dẫn làm giảm tỷ lệ khí oxy trước khi sục"
        ],
        "ans": 0,
        "exp": "Hiệu suất truyền oxy thực tế (AOTE) giảm mạnh so với SOTE do chất hoạt động bề mặt/dầu mỡ làm giảm hệ số alpha (α ≈ 0,45–0,65), bám bẩn màng đĩa (F), độ mặn (β), nhiệt độ và chênh lệch bão hòa (C_sat − DO)/C_sat."
      },
      "ch": "ch04"
    },
    {
      "id": "Q42",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why is fecal coliform / E. coli measured in effluent disinfection instead of testing for every individual waterborne pathogen?",
        "opts": [
          "E. coli is the only infectious pathogen found in sewage",
          "They are rapid, reliable indicators of enteric pathogens",
          "All viral pathogens are removed during primary settling",
          "Individual pathogens outnumber E. coli in raw sewage"
        ],
        "ans": 1,
        "exp": "Testing directly for dozens of rare pathogens (Salmonella, Shigella, Cryptosporidium) is slow and costly; abundant, fast, safe E. coli / fecal coliform indicators reliably mirror enteric bacterial disinfection performance."
      },
      "vi": {
        "q": "Vì sao quy chuẩn xả thải (như QCVN 14:2025) dùng Coliform / E. coli làm chỉ tiêu vi sinh thay vì xét nghiệm từng loại vi khuẩn gây bệnh?",
        "opts": [
          "E. coli là vi khuẩn gây bệnh duy nhất trong nước thải",
          "Đây là sinh vật chỉ thị dễ đo, phản ánh mầm bệnh ruột",
          "Mọi virus gây bệnh đều đã bị giữ lại ở bể lắng sơ cấp",
          "Mật độ từng mầm bệnh luôn cao hơn nhiều so với E. coli"
        ],
        "ans": 1,
        "exp": "Xét nghiệm trực tiếp từng mầm bệnh hiếm gặp (tả, thương hàn, lỵ, Cryptosporidium) rất chậm và tốn kém; Coliform / E. coli có mật độ cao, phân tích nhanh, an toàn và là chỉ thị chuẩn phản ánh hiệu quả khử trùng mầm bệnh đường ruột."
      },
      "ch": "ch10"
    },
    {
      "id": "Q43",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In activated sludge microscopic inspection, what does a healthy mix of stalked ciliates (Vorticella) and free-swimming rotifers generally indicate?",
        "opts": [
          "Severe toxic shock with dying microbial biomass",
          "Young startup sludge under excessive F:M loading",
          "Stable, well-aerated sludge with clear effluent",
          "Septic low-DO conditions with filamentous bulking"
        ],
        "ans": 2,
        "exp": "Flagellates and amoebae dominate young, high-F:M startup sludge; a healthy mix of stalked ciliates (Vorticella) and rotifers signifies stable, mature, well-aerated activated sludge with good effluent clarity."
      },
      "vi": {
        "q": "Khi soi kính hiển vi bùn hoạt tính, sự xuất hiện phong phú của trùng lông có cuống (Vorticella) và trùng bánh xe (Rotifer) báo hiệu điều gì?",
        "opts": [
          "Bùn bị sốc độc cấp tính và suy giảm sinh khối",
          "Bùn non giai đoạn khởi động với tải F/M quá cao",
          "Bùn hoạt tính trưởng thành, ổn định và nước trong",
          "Bể thiếu oxy nghiêm trọng và bùng phát vi khuẩn sợi"
        ],
        "ans": 2,
        "exp": "Trùng roi và amip chiếm ưu thế khi bùn quá non (F/M cao); sự xuất hiện phong phú của trùng lông có cuống (Vorticella) và trùng bánh xe (Rotifer) báo hiệu hệ bùn hoạt tính đủ oxy, trưởng thành ổn định và nước sau lắng rất trong."
      },
      "ch": "ch04"
    },
    {
      "id": "Q44",
      "tier": "t1",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Why do circular underground septic tanks and grease traps use submerged baffles or slots instead of overflowing over the top wall?",
        "opts": [
          "Increase hydraulic turbulence between sludge and water",
          "Reduce hydrostatic uplift pressure on the tank slab",
          "Entrain dissolved oxygen to sustain aerobic digestion",
          "Draw clear mid-layer liquid while trapping scum and sludge"
        ],
        "ans": 3,
        "exp": "Wastewater separates into three layers: floating scum/FOG on top, a clarified middle zone, and settled bottom sludge. Submerged baffles or slots (−0.4 to −3.0 m) draw clear mid-layer water while blocking floating grease and settled solids."
      },
      "vi": {
        "q": "Vì sao bể tự hoại và bể tách mỡ ngầm dẫn nước qua lỗ/khe ngập sâu dưới mặt nước thay vì cho tràn trực tiếp qua đỉnh vách ngăn?",
        "opts": [
          "Tăng tốc độ khuấy trộn cơ học giữa bùn và nước thải",
          "Giảm áp suất thủy tĩnh tác động lên đáy bể bê tông",
          "Bổ sung oxy hòa tan để thúc đẩy quá trình hiếu khí",
          "Thu tầng nước trong giữa, giữ lại váng mỡ và bùn đáy"
        ],
        "ans": 3,
        "exp": "Trong bể lắng tĩnh, nước phân thành 3 tầng (váng/dầu mỡ nổi phía trên, tầng nước trong ở giữa và lớp bùn cặn dưới đáy). Lỗ/khe ngập sâu (−0,4 đến −3,0 m) thu nước tầng giữa và ngăn váng mỡ, bùn đáy cũng như đoản mạch bề mặt trôi sang ngăn sau."
      },
      "ch": "ch02"
    },
    {
      "id": "Q45",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In a multi-barrier water reuse train (Secondary Effluent → UF → RO → UV-AOP), what is the primary job of Ultrafiltration (UF, ~0.02 μm) ahead of RO?",
        "opts": [
          "Remove colloids, bacteria, and TSS to protect RO",
          "Reject dissolved NaCl ions and lower effluent TDS",
          "Mineralize trace organics via hydroxyl radicals",
          "Adjust feedwater pH and strip dissolved CO₂ gas"
        ],
        "ans": 0,
        "exp": "UF pores (~0.02 μm) cannot reject dissolved salts, but they remove colloids, bacteria, and TSS to produce ultra-low turbidity (< 0.1 NTU, SDI < 3) feedwater essential to prevent rapid spiral-wound RO fouling."
      },
      "vi": {
        "q": "Trong dây chuyền tái sử dụng nước đa hàng rào (Sinh học → UF → RO → UV), vai trò chính của màng siêu lọc UF (~0,02 μm) đặt trước RO là gì?",
        "opts": [
          "Loại bỏ keo, vi khuẩn và TSS để bảo vệ màng RO",
          "Khử muối hòa tan và hạ tổng chất rắn hòa tan TDS",
          "Oxy hóa triệt để vi chất hữu cơ bằng gốc hydroxyl",
          "Điều chỉnh độ kiềm và pH nước cấp trước khâu UV"
        ],
        "ans": 0,
        "exp": "Màng siêu lọc UF (~0,02 μm) không khử được ion muối hòa tan NaCl, nhưng loại bỏ keo, vi khuẩn và TSS (đưa độ đục < 0,1 NTU, SDI < 3) để bảo vệ màng RO cuộn xoắn phía sau khỏi tắc nghẽn nhanh."
      },
      "ch": "ch07"
    },
    {
      "id": "Q46",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why does raw primary + waste activated sludge undergo stabilization (anaerobic or aerobic digestion) before land application or disposal?",
        "opts": [
          "Increase water content for long-distance pumping",
          "Cut volatile solids, pathogens, and putrid odors",
          "Raise ammonia concentration for chemical dosing",
          "Convert inert grit into biodegradable organics"
        ],
        "ans": 1,
        "exp": "Stabilization (e.g., US EPA 40 CFR Part 503 Vector Attraction Reduction ≥ 38% VSR) cuts putrescible volatile solids, destroys pathogens, and eliminates offensive odors so sludge will not putrefy or attract vectors."
      },
      "vi": {
        "q": "Vì sao bùn sơ cấp và bùn hoạt tính dư cần qua công đoạn ổn định bùn (phân hủy kỵ khí/hiếu khí) trước khi đưa đi thải bỏ hoặc tái sử dụng?",
        "opts": [
          "Tăng hàm lượng chất hữu cơ dễ phân hủy trong bùn",
          "Giảm chất hữu cơ bay hơi, diệt mầm bệnh và khử mùi",
          "Tăng độ ẩm bùn để dễ bơm qua đường ống đường dài",
          "Chuyển toàn bộ cát vô cơ thành sinh khối vi sinh"
        ],
        "ans": 1,
        "exp": "Ổn định bùn phân hủy phần hữu cơ dễ thối rữa (đạt mức giảm chất rắn bay hơi VSR ≥ 38%), tiêu diệt mầm bệnh, triệt tiêu mùi hôi thối và giảm khối lượng chất khô cần xử lý."
      },
      "ch": "ch06"
    },
    {
      "id": "Q47",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA / ISO water reuse frameworks, what is the standard maximum effluent turbidity for unrestricted urban reuse (landscape irrigation, toilet flushing)?",
        "opts": [
          "≤ 2 NTU",
          "≤ 15 NTU",
          "≤ 30 NTU",
          "≤ 50 NTU"
        ],
        "ans": 0,
        "exp": "California Title 22, US EPA Reuse Guidelines, and ISO 16075 anchor unrestricted urban reuse at ≤ 2 NTU filtered turbidity (24-hour average) paired with robust disinfection."
      },
      "vi": {
        "q": "Theo TCVN 7957:2023 (Thoát nước - Mạng lưới và công trình bên ngoài), vận tốc dòng chảy tối thiểu trong cống thoát nước thải sinh hoạt tự chảy (D150–D250) để tự làm sạch là bao nhiêu?",
        "opts": [
          "0,20 m/s",
          "0,70 m/s",
          "2,50 m/s",
          "4,00 m/s"
        ],
        "ans": 1,
        "exp": "TCVN 7957:2023 quy định vận tốc tự làm sạch tối thiểu cho cống thoát nước thải sinh hoạt D150–D250 là v_min = 0,70 m/s (và tăng dần với đường kính lớn hơn) để tránh lắng cặn sinh khí H₂S."
      },
      "ch": "ch10"
    },
    {
      "id": "Q48",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "If an aeration tank receives 1,000 m³/d of sewage with COD = 400 mg/L and exits with COD = 40 mg/L, what is the COD removal efficiency?",
        "opts": [
          "10%",
          "80%",
          "96%",
          "90%"
        ],
        "ans": 3,
        "exp": "Removal % = [(C_in − C_out) / C_in] × 100 = [(400 − 40) / 400] × 100 = 360 / 400 = 90.0%."
      },
      "vi": {
        "q": "Một trạm XLNT có COD đầu vào 400 mg/L và đầu ra 40 mg/L. Hiệu suất xử lý COD là bao nhiêu?",
        "opts": [
          "10%",
          "80%",
          "96%",
          "90%"
        ],
        "ans": 3,
        "exp": "Hiệu suất xử lý E = [(400 − 40) / 400] × 100% = 90%."
      },
      "ch": "ch01"
    },
    {
      "id": "Q49",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In a wastewater permit, what does a '24-hour composite sample' represent compared to a 'grab sample'?",
        "opts": [
          "A 24-hour blended sample reflecting daily average",
          "A single sample collected at daily peak flow",
          "A filtered sample analyzed only for dissolved COD",
          "A wet-weather sample taken solely during storms"
        ],
        "ans": 0,
        "exp": "A 24-hour composite sample blends flow- or time-proportional sub-samples collected over 24 hours to reflect true daily average quality (BOD₅, COD, TSS, TN); grab samples are required for unstable parameters like pH, DO, Cl₂ residual, FOG, and coliforms."
      },
      "vi": {
        "q": "Trong quan trắc nước thải, mẫu tổ hợp 24 giờ (composite sample) khác gì mẫu đơn (grab sample)?",
        "opts": [
          "Mẫu trộn theo lưu lượng hoặc thời gian đại diện cả ngày",
          "Một mẫu đơn lấy tại thời điểm lưu lượng đỉnh trong ngày",
          "Mẫu nước đã lọc loại bỏ hoàn toàn chất rắn lơ lửng TSS",
          "Mẫu lấy riêng tại cửa xả chỉ trong các đợt mưa lớn"
        ],
        "ans": 0,
        "exp": "Mẫu tổ hợp 24 giờ trộn các mẫu con theo tỷ lệ lưu lượng hoặc thời gian trong 24 giờ để phản ánh nồng độ và tải lượng trung bình ngày (dùng cho BOD₅, COD, TSS, TN); còn pH, DO, clo dư, dầu mỡ FOG và Coliform bắt buộc lấy mẫu đơn (grab)."
      },
      "ch": "ch10"
    },
    {
      "id": "Q50",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Convert a pumping flow rate of 700 gpm (gallons per minute) into MGD (Million Gallons per Day).",
        "opts": [
          "0.42 MGD",
          "1.01 MGD",
          "1.68 MGD",
          "16.8 MGD"
        ],
        "ans": 1,
        "exp": "MGD = (gpm × 1,440 min/day) / 1,000,000 = (700 × 1,440) / 1,000,000 = 1.008 ≈ 1.01 MGD."
      },
      "vi": {
        "q": "Quy đổi lưu lượng bơm Q = 50 m³/giờ sang m³/ngày và L/giây là bao nhiêu?",
        "opts": [
          "500 m³/ngày · 5,0 L/s",
          "1.200 m³/ngày · 13,9 L/s",
          "2.400 m³/ngày · 27,8 L/s",
          "3.000 m³/ngày · 50,0 L/s"
        ],
        "ans": 1,
        "exp": "Q_ngày = 50 × 24 = 1.200 m³/ngày; Q_L/s = (50 × 1.000) / 3.600 = 13,89 ≈ 13,9 L/s."
      },
      "ch": "ch01"
    },
    {
      "id": "Q51",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A plant treats 3.5 MGD with influent TSS = 220 mg/L and primary effluent TSS = 88 mg/L. How many lbs/day of TSS are removed in the primary clarifier?",
        "opts": [
          "2,569 lbs/day",
          "6,422 lbs/day",
          "3,853 lbs/day",
          "1,284 lbs/day"
        ],
        "ans": 2,
        "exp": "ΔTSS = 220 − 88 = 132 mg/L. Removed = 3.5 × 132 × 8.34 = 3,853 lbs/day."
      },
      "vi": {
        "q": "Trạm xử lý Q = 2.500 m³/ngày có TSS vào 220 mg/L và sau bể lắng sơ cấp còn 88 mg/L. Lượng TSS tách ra mỗi ngày (kg/ngày) là bao nhiêu?",
        "opts": [
          "220 kg/ngày",
          "550 kg/ngày",
          "330 kg/ngày",
          "132 kg/ngày"
        ],
        "ans": 2,
        "exp": "ΔTSS = 220 − 88 = 132 mg/L ⇒ Khối lượng tách = (2.500 × 132) / 1.000 = 330 kg/ngày."
      },
      "ch": "ch02"
    },
    {
      "id": "Q52",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A rectangular aeration tank is 20 m long, 8 m wide, and 4.5 m deep. If flow Q = 2,880 m³/d, what is the Hydraulic Retention Time (HRT)?",
        "opts": [
          "3.0 hours",
          "12.0 hours",
          "9.0 hours",
          "6.0 hours"
        ],
        "ans": 3,
        "exp": "Volume V = 20 × 8 × 4.5 = 720 m³. Hourly flow Q_h = 2,880 / 24 = 120 m³/h. HRT = 720 / 120 = 6.0 hours."
      },
      "vi": {
        "q": "Bể hiếu khí hình chữ nhật dài 20 m, rộng 8 m, chiều cao nước 4,5 m nhận lưu lượng Q = 2.880 m³/ngày. Thời gian lưu nước HRT bằng bao nhiêu?",
        "opts": [
          "3,0 giờ",
          "12,0 giờ",
          "9,0 giờ",
          "6,0 giờ"
        ],
        "ans": 3,
        "exp": "Thể tích V = 20 × 8 × 4,5 = 720 m³; lưu lượng giờ Q_h = 2.880 / 24 = 120 m³/h ⇒ HRT = 720 / 120 = 6,0 giờ."
      },
      "ch": "ch04"
    },
    {
      "id": "Q53",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier has diameter D = 16 m and receives Q = 4,825 m³/d. What is its Surface Overflow Rate (SOR)?",
        "opts": [
          "24.0 m³/m²·d",
          "12.0 m³/m²·d",
          "48.0 m³/m²·d",
          "96.0 m³/m²·d"
        ],
        "ans": 0,
        "exp": "Area A = 0.7854 × 16² = 201.06 m². SOR = Q / A = 4,825 / 201.06 = 24.0 m³/m²·d (within healthy 16–28 m³/m²·d)."
      },
      "vi": {
        "q": "Bể lắng tròn thứ cấp có đường kính D = 16 m nhận Q = 4.825 m³/ngày. Tải trọng bề mặt SOR là bao nhiêu?",
        "opts": [
          "24,0 m³/m²·ngày",
          "12,0 m³/m²·ngày",
          "48,0 m³/m²·ngày",
          "96,0 m³/m²·ngày"
        ],
        "ans": 0,
        "exp": "Diện tích A = 0,7854 × 16² = 201,06 m² ⇒ SOR = 4.825 / 201,06 = 24,0 m³/m²·ngày (đạt chuẩn 16–28 m³/m²·ngày)."
      },
      "ch": "ch04"
    },
    {
      "id": "Q54",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular clarifier of diameter D = 20 m has a single peripheral effluent weir and receives Q = 6,283 m³/d. What is the Weir Overflow Rate (WOR)?",
        "opts": [
          "50 m³/m·d",
          "100 m³/m·d",
          "200 m³/m·d",
          "314 m³/m·d"
        ],
        "ans": 1,
        "exp": "Weir length L = π × D = 3.1416 × 20 = 62.83 m. WOR = 6,283 / 62.83 = 100 m³/m·d (safely ≤ 125–185 m³/m·d)."
      },
      "vi": {
        "q": "Bể lắng tròn đường kính D = 20 m có máng tràn chu vi nhận Q = 6.283 m³/ngày. Tải trọng máng tràn WOR bằng bao nhiêu?",
        "opts": [
          "50 m³/m·ngày",
          "100 m³/m·ngày",
          "200 m³/m·ngày",
          "314 m³/m·ngày"
        ],
        "ans": 1,
        "exp": "Chiều dài máng tràn L = π × D = 3,1416 × 20 = 62,83 m ⇒ WOR = 6.283 / 62,83 = 100 m³/m·ngày (an toàn ≤ 125–185)."
      },
      "ch": "ch04"
    },
    {
      "id": "Q55",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a 1,000 mL settleometer jar, activated sludge settles to 360 mL after 30 minutes (SV30 = 360 mL/L). If MLSS = 3,000 mg/L, what is the SVI?",
        "opts": [
          "83 mL/g",
          "180 mL/g",
          "120 mL/g",
          "360 mL/g"
        ],
        "ans": 2,
        "exp": "SVI = (SV30 × 1,000) / MLSS = (360 × 1,000) / 3,000 = 120 mL/g (healthy 80–150 mL/g range!)."
      },
      "vi": {
        "q": "Thử ống đong 1.000 mL sau 30 phút thấy lớp bùn chiếm 360 mL (SV30 = 360 mL/L), biết MLSS = 3.000 mg/L. Chỉ số thể tích bùn SVI bằng bao nhiêu?",
        "opts": [
          "83 mL/g",
          "180 mL/g",
          "120 mL/g",
          "360 mL/g"
        ],
        "ans": 2,
        "exp": "SVI = (SV30 × 1.000) / MLSS = (360 × 1.000) / 3.000 = 120 mL/g (vùng lắng rất tốt: 80–150 mL/g)."
      },
      "ch": "ch04"
    },
    {
      "id": "Q56",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An operator measures SV30 = 750 mL/L at MLSS = 3,000 mg/L (SVI = 250 mL/g) and sees wispy filaments under the microscope. What condition is occurring?",
        "opts": [
          "Pin-floc from over-aged sludge",
          "Normal hindered sludge settling",
          "Clarifier rising sludge from denitrification",
          "Filamentous sludge bulking"
        ],
        "ans": 3,
        "exp": "SVI > 150–200 mL/g with slow hindered settling and filaments bridging flocs is classic filamentous bulking (often caused by low DO, low F/M, septic influent, or nutrient deficiency)."
      },
      "vi": {
        "q": "Vận hành viên đo SV30 = 750 mL/L ở MLSS = 3.000 mg/L (SVI = 250 mL/g) và soi kính thấy nhiều vi khuẩn dạng sợi. Bể đang gặp sự cố gì?",
        "opts": [
          "Bùn vụn pin-floc do bùn quá già",
          "Trạng thái lắng khu vực bình thường",
          "Bùn nổi từng mảng do khử nitrat",
          "Hiện tượng bùn nở do vi khuẩn sợi"
        ],
        "ans": 3,
        "exp": "SVI > 150–200 mL/g kèm mật độ vi khuẩn sợi dày là dấu hiệu điển hình của hiện tượng bùn nở khó lắng (Filamentous Bulking), thường do thiếu DO, F/M thấp, nước thải yếm khí hoặc thiếu dinh dưỡng N/P."
      },
      "ch": "ch04"
    },
    {
      "id": "Q57",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A plant chlorinates 1,200 m³/d of effluent at 6.0 mg/L Cl₂ using 12.5% sodium hypochlorite bleach (density ≈ 1.20 kg/L, so 150 g active Cl₂/L). How many liters/day of bleach are required?",
        "opts": [
          "48.0 L/d",
          "12.0 L/d",
          "72.0 L/d",
          "96.0 L/d"
        ],
        "ans": 0,
        "exp": "Pure Cl₂ = (1,200 × 6) / 1,000 = 7.2 kg/d = 7,200 g/d. At 150 g Cl₂/L (12.5% × 1.20), Volume = 7,200 / 150 = 48.0 L/d."
      },
      "vi": {
        "q": "Khử trùng Q = 1.200 m³/ngày với liều 6,0 mg/L Clo tinh khiết bằng nước Javen NaOCl 12,5% (tỷ trọng 1,20 kg/L ⇒ 150 g Clo hoạt tính/L). Cần châm bao nhiêu lít Javen mỗi ngày?",
        "opts": [
          "48,0 L/ngày",
          "12,0 L/ngày",
          "72,0 L/ngày",
          "96,0 L/ngày"
        ],
        "ans": 0,
        "exp": "Clo tinh khiết = (1.200 × 6) / 1.000 = 7,2 kg/ngày = 7.200 g/ngày ⇒ Thể tích Javen = 7.200 / 150 = 48,0 L/ngày."
      },
      "ch": "ch08"
    },
    {
      "id": "Q58",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In chlorine disinfection, if the chlorine dose is 8.5 mg/L and the measured total chlorine residual after 30 min contact is 1.2 mg/L, what is the Chlorine Demand?",
        "opts": [
          "1.2 mg/L",
          "7.3 mg/L",
          "9.7 mg/L",
          "10.2 mg/L"
        ],
        "ans": 1,
        "exp": "Demand = Dose − Residual = 8.5 − 1.2 = 7.3 mg/L (remember: Dose = Demand + Residual)."
      },
      "vi": {
        "q": "Liều Clo châm vào là 8,5 mg/L, sau 30 phút tiếp xúc đo được Clo dư là 1,2 mg/L. Nhu cầu Clo (Chlorine Demand) của nước thải là bao nhiêu?",
        "opts": [
          "1,2 mg/L",
          "7,3 mg/L",
          "9,7 mg/L",
          "10,2 mg/L"
        ],
        "ans": 1,
        "exp": "Nhu cầu Clo = Liều châm − Clo dư = 8,5 − 1,2 = 7,3 mg/L."
      },
      "ch": "ch08"
    },
    {
      "id": "Q59",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A 100 mL wastewater sample is filtered through a pre-weighed glass-fiber filter (1.4250 g). After drying at 105 °C, the filter + residue weighs 1.4480 g. What is the TSS?",
        "opts": [
          "23 mg/L",
          "2,300 mg/L",
          "230 mg/L",
          "145 mg/L"
        ],
        "ans": 2,
        "exp": "Net solids = 1.4480 − 1.4250 = 0.0230 g = 23.0 mg in 0.100 L → TSS = 23.0 / 0.100 = 230 mg/L."
      },
      "vi": {
        "q": "Lọc 100 mL mẫu nước thải qua giấy lọc đã cân sẵn (1,4250 g). Sau sấy ở 105 °C, giấy lọc + cặn nặng 1,4480 g. Nồng độ TSS của mẫu là bao nhiêu?",
        "opts": [
          "23 mg/L",
          "2.300 mg/L",
          "230 mg/L",
          "145 mg/L"
        ],
        "ans": 2,
        "exp": "Khối lượng cặn = 1,4480 − 1,4250 = 0,0230 g = 23,0 mg trong 0,1 L ⇒ TSS = 23,0 / 0,1 = 230 mg/L."
      },
      "ch": "ch01"
    },
    {
      "id": "Q60",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Continuing the previous TSS filter (23.0 mg dry residue at 105 °C): after igniting in a muffle furnace at 550 °C, the crucible + filter weighs 1.4305 g (ash = 5.5 mg). What is the VSS%?",
        "opts": [
          "23.9%",
          "50.0%",
          "94.5%",
          "76.1%"
        ],
        "ans": 3,
        "exp": "Volatile mass = 23.0 − 5.5 = 17.5 mg. VSS% = (17.5 / 23.0) × 100 = 76.1% (typical healthy domestic sludge)."
      },
      "vi": {
        "q": "Tiếp nối mẫu TSS trên (23,0 mg cặn khô ở 105 °C): sau khi nung lò ở 550 °C, phần tro vô cơ còn lại 5,5 mg. Tỷ lệ chất rắn bay hơi VSS% là bao nhiêu?",
        "opts": [
          "23,9%",
          "50,0%",
          "94,5%",
          "76,1%"
        ],
        "ans": 3,
        "exp": "Phần hữu cơ bay hơi = 23,0 − 5,5 = 17,5 mg ⇒ VSS% = (17,5 / 23,0) × 100% = 76,1%."
      },
      "ch": "ch01"
    },
    {
      "id": "Q61",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A primary sludge pump discharges 20 m³/d of sludge at 4.0% dry solids (SG ≈ 1.0). How many kg/day of dry solids are pumped?",
        "opts": [
          "800 kg/d",
          "400 kg/d",
          "80 kg/d",
          "4,000 kg/d"
        ],
        "ans": 0,
        "exp": "4.0% solids = 40,000 mg/L = 40 kg/m³. Dry solids = 20 m³/d × 40 kg/m³ = 800 kg DS/d."
      },
      "vi": {
        "q": "Bơm bùn sơ cấp bơm 20 m³/ngày bùn nồng độ 4,0% chất khô (khối lượng riêng ≈ 1,0 tấn/m³). Khối lượng chất khô bơm mỗi ngày là bao nhiêu?",
        "opts": [
          "800 kg/ngày",
          "400 kg/ngày",
          "80 kg/ngày",
          "4.000 kg/ngày"
        ],
        "ans": 0,
        "exp": "4,0% chất khô = 40 kg/m³ ⇒ Khối lượng bùn khô = 20 × 40 = 800 kg chất khô/ngày."
      },
      "ch": "ch06"
    },
    {
      "id": "Q62",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why is pumping primary sludge too fast or too long (pulling thin watery sludge < 1–2% solids) bad for an anaerobic digester?",
        "opts": [
          "Enhances volatile solids mixing inside the reactor",
          "Shortens SRT, wastes heat, and risks methanogen washout",
          "Raises biogas methane content above 85% by volume",
          "Reduces total hydraulic pumping head and power use"
        ],
        "ans": 1,
        "exp": "Pumping thin 1% sludge sends 4× more cold water into the digester than 4% sludge, diluting solids, crashing digester SRT, wasting heating fuel, and risking washout of slow-growing methanogens."
      },
      "vi": {
        "q": "Vì sao bơm rút bùn sơ cấp quá nhanh/quá lâu (hút loãng xuống < 1–2% chất khô) lại gây hại cho bể phân hủy bùn kỵ khí?",
        "opts": [
          "Cải thiện hiệu quả khuấy trộn chất rắn bay hơi",
          "Giảm tuổi bùn, tốn nhiệt và dễ trôi vi khuẩn metan",
          "Tăng nồng độ khí metan trong biogas lên trên 85%",
          "Giảm tổng công suất tiêu thụ của bơm cấp bùn"
        ],
        "ans": 1,
        "exp": "Bùn loãng 1% đưa lượng nước lạnh vào bể gấp 4 lần bùn 4%, làm loãng bể phân hủy, giảm đột ngột thời gian lưu bùn (SRT), lãng phí lớn năng lượng gia nhiệt và có nguy cơ cuốn trôi vi khuẩn sinh metan phát triển chậm."
      },
      "ch": "ch06"
    },
    {
      "id": "Q63",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Before entering a confined space (wet well or manhole), what is the safe OSHA / international atmospheric oxygen (O₂) range?",
        "opts": [
          "10.0% – 15.0% O₂",
          "25.0% – 30.0% O₂",
          "19.5% – 23.5% O₂",
          "Any level above 5% O₂"
        ],
        "ans": 2,
        "exp": "Below 19.5% O₂ is oxygen-deficient (asphyxiation hazard); above 23.5% O₂ is oxygen-enriched (extreme fire/explosion hazard). Always test O₂, LEL (< 10%), H₂S, and CO from top to bottom."
      },
      "vi": {
        "q": "Trước khi xuống không gian kín (hố ga, hầm bơm nước thải), dải nồng độ Oxy (O₂) an toàn bắt buộc phải nằm trong khoảng nào?",
        "opts": [
          "10,0% – 15,0% O₂",
          "25,0% – 30,0% O₂",
          "19,5% – 23,5% O₂",
          "Chỉ cần trên 5% O₂"
        ],
        "ans": 2,
        "exp": "Dưới 19,5% O₂ gây ngạt khí; trên 23,5% O₂ gây nguy cơ cháy nổ cao. Luôn đo khí 4 chỉ tiêu (O₂, LEL < 10%, H₂S, CO) từ trên xuống dưới trước khi xuống hầm."
      },
      "ch": "ch10"
    },
    {
      "id": "Q64",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why is Hydrogen Sulfide (H₂S) in sewer lift stations famously treacherous at high concentrations (> 100 ppm)?",
        "opts": [
          "Its rotten-egg odor grows stronger as toxicity rises",
          "It remains non-hazardous at concentrations below 5,000 ppm",
          "It rises rapidly above air and disperses out of wet wells",
          "It deadens olfactory nerves so lethal levels seem odorless"
        ],
        "ans": 3,
        "exp": "H₂S is heavier than air (collecting at wet-well bottoms), smells like rotten eggs at low ppm, paralyzes the olfactory nerve around 100 ppm (IDLH), and causes rapid collapse above 500–700 ppm; always rely on calibrated gas monitors."
      },
      "vi": {
        "q": "Vì sao khí H₂S dưới hầm bơm nước thải cực kỳ nguy hiểm ở nồng độ cao (> 100 ppm)?",
        "opts": [
          "Mùi trứng thối càng nồng nặc khi nồng độ khí tăng cao",
          "Chỉ gây độc hại khi nồng độ vượt ngưỡng 5.000 ppm",
          "Nhẹ hơn không khí nên bay nhanh khỏi hầm bơm kín",
          "Gây tê liệt khứu giác khiến nồng độ tử vong mất mùi"
        ],
        "ans": 3,
        "exp": "H₂S nặng hơn không khí nên tích tụ dưới đáy hầm bơm; ở nồng độ thấp có mùi trứng thối nhưng từ ~100 ppm (ngưỡng IDLH) sẽ làm tê liệt khứu giác tức thì và gây ngất tử vong nhanh ở > 500–700 ppm — tuyệt đối phải đo bằng máy dò khí."
      },
      "ch": "ch10"
    },
    {
      "id": "Q65",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "When diluting concentrated sulfuric acid (H₂SO₄) in a plant chemical room, what is the golden safety rule?",
        "opts": [
          "Add concentrated acid slowly into dilution water",
          "Pour dilution water rapidly into concentrated acid",
          "Blend concentrated acid with sodium hypochlorite first",
          "Preheat the dilution water to speed exothermic mixing"
        ],
        "ans": 0,
        "exp": "Pouring water into concentrated acid flashes steam and violently splashes boiling acid. Always Add Acid slowly to Water ('AAA') while wearing full PPE with an eyewash ready, and never mix acid with bleach (releases lethal Cl₂ gas)."
      },
      "vi": {
        "q": "Khi pha loãng axit sunfuric đặc (H₂SO₄) tại nhà hóa chất, quy tắc an toàn sống còn là gì?",
        "opts": [
          "Châm từ từ axit đặc vào bồn chứa nước pha loãng",
          "Đổ nhanh nước pha loãng vào bình axit đặc",
          "Trộn sẵn axit đặc với dung dịch Javen NaOCl",
          "Đun nóng nước pha loãng để tăng tốc độ hòa tan"
        ],
        "ans": 0,
        "exp": "Đổ nước vào axit đặc gây tỏa nhiệt đột ngột làm sôi bắn axit cực nguy hiểm. Luôn châm từ từ axit vào nước (khuấy nhẹ, đủ đồ bảo hộ PPE và vòi rửa mắt khẩn cấp), và tuyệt đối không để axit gặp NaOCl vì sẽ sinh khí Clo (Cl₂) độc."
      },
      "ch": "ch10"
    },
    {
      "id": "Q66",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A wet well is 3.0 m × 4.0 m in plan. With inflow shut off, a pump lowers the water level by 1.5 m in 3.0 minutes. What is the pump's actual flow rate?",
        "opts": [
          "6.0 m³/h",
          "360 m³/h",
          "18.0 m³/h",
          "120 m³/h"
        ],
        "ans": 1,
        "exp": "Volume pumped = 3 × 4 × 1.5 = 18 m³ in 3 min → 6 m³/min × 60 min/h = 360 m³/h (100 L/s). Classic drawdown pump-calibration test!"
      },
      "vi": {
        "q": "Hầm bơm có tiết diện 3,0 m × 4,0 m. Khi đóng van nước vào, bơm hạ mực nước xuống 1,5 m trong đúng 3,0 phút. Lưu lượng thực tế của bơm là bao nhiêu?",
        "opts": [
          "6,0 m³/h",
          "360 m³/h",
          "18,0 m³/h",
          "120 m³/h"
        ],
        "ans": 1,
        "exp": "Thể tích hút = 3 × 4 × 1,5 = 18 m³ trong 3 phút ⇒ Q = (18 / 3) × 60 = 360 m³/h (bài test Drawdown đo lưu lượng bơm kinh điển ngoài công trường)."
      },
      "ch": "ch09"
    },
    {
      "id": "Q67",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "What happens if an aerated grit chamber's helical roll velocity drops too low (e.g., 0.10 m/s instead of 0.30 m/s)?",
        "opts": [
          "Abrasive sand carries over into the aeration basin",
          "Blower air demand doubles to maintain channel head",
          "Putrescible organics settle with grit and turn septic",
          "Fine grit floats across the effluent weir into settling"
        ],
        "ans": 2,
        "exp": "Roll velocity too low (< 0.15 m/s) lets heavy putrescible organics settle with grit, turning grit skips foul-smelling and robbing BOD from downstream biological zones; too high (> 0.40 m/s) carries abrasive sand into pumps and aeration basins."
      },
      "vi": {
        "q": "Điều gì xảy ra nếu vận tốc dòng xoáy trong bể lắng cát thổi khí bị giảm quá thấp (vd 0,10 m/s thay vì 0,30 m/s)?",
        "opts": [
          "Cát mịn bị cuốn trôi sang bể sinh học hiếu khí",
          "Công suất máy thổi khí tăng gấp đôi do tổn thất áp",
          "Chất hữu cơ lắng lẫn vào cát gây phân hủy hôi thối",
          "Hạt cát nổi lên bề mặt và tràn qua máng thu nước"
        ],
        "ans": 2,
        "exp": "Vận tốc xoáy quá chậm (< 0,15 m/s) làm chất hữu cơ dễ phân hủy lắng lẫn vào cát gây mùi hôi thối và làm thất thoát tải BOD cần cho ngăn Anoxic; quá nhanh (> 0,40 m/s) khiến cát trôi xuống mài mòn cánh bơm và bồi lắng đáy bể hiếu khí."
      },
      "ch": "ch02"
    },
    {
      "id": "Q68",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "How should you NEVER throttle a Positive Displacement (PD) pump (such as a progressive-cavity sludge pump or Roots lobe blower)?",
        "opts": [
          "Adjusting rotational speed with a VFD drive",
          "Monitoring discharge pressure on a gauge continuously",
          "Inspecting the suction strainer during maintenance",
          "Closing the discharge valve against a running unit"
        ],
        "ans": 3,
        "exp": "Positive displacement pumps and Roots blowers deliver a fixed volume per revolution. Dead-heading against a closed discharge valve spikes pressure until pipes burst, seals blow, or motors trip; always regulate via VFD or bypass and install a pressure-relief valve (PRV)."
      },
      "vi": {
        "q": "Thao tác nào TUYỆT ĐỐI CẤM khi vận hành bơm thể tích (bơm trục vít bùn) hoặc máy thổi khí Roots?",
        "opts": [
          "Điều chỉnh tốc độ quay bằng biến tần VFD",
          "Theo dõi áp suất đầu đẩy qua đồng hồ áp",
          "Vệ sinh và kiểm tra lọc rác phía đầu hút",
          "Đóng kín van đầu đẩy khi thiết bị đang chạy"
        ],
        "ans": 3,
        "exp": "Bơm thể tích và máy thổi Roots đẩy thể tích cố định theo mỗi vòng quay; đóng kín van đầu đẩy khi máy đang chạy làm áp suất tăng vọt gây nổ ống, hỏng phớt hoặc cháy động cơ. Luôn điều chỉnh bằng VFD hoặc đường xả hồi (by-pass) kèm van an toàn (PRV)."
      },
      "ch": "ch09"
    },
    {
      "id": "Q69",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A 1,000 m³ aeration basin contains MLSS = 3,200 mg/L. How many kilograms of total suspended biomass (MLSS) are inside the basin?",
        "opts": [
          "3,200 kg",
          "320 kg",
          "32,000 kg",
          "3.2 kg"
        ],
        "ans": 0,
        "exp": "Mass (kg) = [V (m³) × C (mg/L)] / 1,000 = (1,000 × 3,200) / 1,000 = 3,200 kg MLSS."
      },
      "vi": {
        "q": "Bể hiếu khí thể tích V = 1.000 m³ đang duy trì MLSS = 3.200 mg/L. Tổng khối lượng bùn hoạt tính (kg MLSS) trong bể là bao nhiêu?",
        "opts": [
          "3.200 kg",
          "320 kg",
          "32.000 kg",
          "3,2 kg"
        ],
        "ans": 0,
        "exp": "Khối lượng bùn = (1.000 × 3.200) / 1.000 = 3.200 kg MLSS."
      },
      "ch": "ch04"
    },
    {
      "id": "Q70",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant maintains Dissolved Oxygen (DO) at 6.5 mg/L throughout the aeration tank when nitrification only needs 2.0 mg/L. What are the two direct penalties?",
        "opts": [
          "Lower blower power demand and denser floc settling",
          "Wasted blower energy and excess DO recycled to anoxic zones",
          "Higher biogas methane yield and slower sludge aging",
          "Reduced alkalinity consumption and faster denitrification"
        ],
        "ans": 1,
        "exp": "Over-aeration wastes 30–50% more blower electricity because oxygen transfer efficiency drops sharply near saturation, and it recycles excess DO into the anoxic zone where bacteria consume O₂ instead of reducing NO₃⁻."
      },
      "vi": {
        "q": "Một trạm duy trì DO tới 6,5 mg/L trong bể hiếu khí trong khi Nitrat hóa chỉ cần 2,0 mg/L. Hai tác hại trực tiếp là gì?",
        "opts": [
          "Giảm điện năng thổi khí và tăng độ lắng của bông bùn",
          "Lãng phí điện thổi khí và kéo oxy dư về ngăn Anoxic",
          "Tăng sản lượng khí biogas và kéo dài tuổi bùn hiếu khí",
          "Giảm tiêu hao độ kiềm và thúc đẩy tốc độ khử nitrat"
        ],
        "ans": 1,
        "exp": "Duy trì DO tới 6,5 mg/L vừa lãng phí 30–50% điện năng máy thổi khí (hiệu suất truyền oxy giảm mạnh khi gần bão hòa), vừa kéo oxy dư (DO > 0,5 mg/L) tuần hoàn về ngăn Anoxic ức chế quá trình khử nitrat và dễ đánh vỡ bông bùn."
      },
      "ch": "ch04"
    },
    {
      "id": "Q71",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "What is the standard minimum chlorine contact time (at peak hourly flow) required in a serpentine baffled chlorine contact basin?",
        "opts": [
          "2–5 minutes",
          "2–4 hours",
          "15–30 minutes",
          "12–24 hours"
        ],
        "ans": 2,
        "exp": "Plug-flow serpentine channels (L:W ≥ 40:1) prevent short-circuiting and provide ≥ 15 min contact at peak hourly flow (and ≥ 30 min at average daily flow) for reliable disinfection."
      },
      "vi": {
        "q": "Thời gian tiếp xúc tối thiểu tiêu chuẩn trong bể khử trùng Clo có vách ngăn zíc-zắc (theo lưu lượng giờ cao điểm) là bao nhiêu?",
        "opts": [
          "2–5 phút",
          "2–4 giờ",
          "15–30 phút",
          "12–24 giờ"
        ],
        "ans": 2,
        "exp": "Bể tiếp xúc Clo thiết kế dòng chảy nút zíc-zắc (tỷ lệ dài/rộng L:W ≥ 40:1) giúp chống chảy tắt và đảm bảo thời gian tiếp xúc tối thiểu ≥ 15 phút ở lưu lượng giờ đỉnh và ≥ 30 phút ở lưu lượng trung bình để khử trùng Coliform đạt chuẩn."
      },
      "ch": "ch08"
    },
    {
      "id": "Q72",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "What is the total water volume (in gallons) of a circular tank with Diameter D = 40 ft and water depth H = 12 ft? (1 ft³ = 7.48 gal)",
        "opts": [
          "15,072 gal",
          "35,880 gal",
          "450,956 gal",
          "112,739 gal"
        ],
        "ans": 3,
        "exp": "V_ft3 = 0.785 × 40² × 12 = 15,072 ft³. Gallons = 15,072 × 7.48 = 112,739 gal (remember: never use radius r=20 with 0.785!)."
      },
      "vi": {
        "q": "Một bể tròn có đường kính D = 10 m, chiều sâu nước H = 4,0 m. Thể tích chứa nước thực tế là bao nhiêu m³?",
        "opts": [
          "78,5 m³",
          "125,7 m³",
          "1.256,6 m³",
          "314,2 m³"
        ],
        "ans": 3,
        "exp": "V = 0,7854 × D² × H = 0,7854 × 10² × 4 = 314,16 ≈ 314,2 m³ (tránh lấy nhầm bán kính R = 5 m thay vào 0,785 D²!)."
      },
      "ch": "ch09"
    },
    {
      "id": "Q73",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Why must grease traps (FOG interceptors) be installed at commercial kitchens BEFORE wastewater reaches biological treatment?",
        "opts": [
          "FOG floats flocs, fouls diffusers, and clogs sewers",
          "Grease accelerates autotrophic nitrification rates",
          "Grease chemically precipitates dissolved phosphorus",
          "FOG buffers mixed-liquor pH against acid shock loads"
        ],
        "ans": 0,
        "exp": "Fats, oils, and grease (FOG) have SG ~0.90, coat microbial flocs causing clarifier scum and washout, clog fine-bubble EPDM diffuser pores, solidify in sewer pipes, and trigger Nocardia foaming."
      },
      "vi": {
        "q": "Vì sao bếp ăn nhà hàng/công nghiệp bắt buộc phải lắp bể tách mỡ (FOG) trước khi xả vào hệ thống sinh học?",
        "opts": [
          "Dầu mỡ làm nổi bông bùn, tắc đĩa khí và nghẹt ống",
          "Dầu mỡ đẩy nhanh tốc độ nitrat hóa tự dưỡng",
          "Dầu mỡ kết tủa hóa học photpho hòa tan trong nước",
          "Dầu mỡ giúp ổn định độ pH trước sốc tải axit"
        ],
        "ans": 0,
        "exp": "Dầu mỡ (FOG) có tỷ trọng ~0,90 nên bám bọc làm nổi toàn bộ bông bùn gây trôi bùn bể lắng, kích thích vi khuẩn bọt nâu Nocardia, bít kín lỗ màng đĩa khí EPDM và đóng mảng cứng trong đường ống."
      },
      "ch": "ch02"
    },
    {
      "id": "Q74",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin (V = 800 m³, MLVSS = 2,500 mg/L) receives Q = 2,000 m³/d with BOD₅ = 250 mg/L. What is the F/M ratio?",
        "opts": [
          "0.10 d⁻¹",
          "0.25 d⁻¹",
          "0.50 d⁻¹",
          "1.00 d⁻¹"
        ],
        "ans": 1,
        "exp": "Food F = (2,000 × 250)/1,000 = 500 kg BOD/d. Biomass M = (800 × 2,500)/1,000 = 2,000 kg MLVSS. F/M = 500 / 2,000 = 0.25 d⁻¹ (ideal CAS!)."
      },
      "vi": {
        "q": "Bể hiếu khí V = 800 m³, MLVSS = 2.500 mg/L nhận Q = 2.000 m³/ngày có BOD₅ = 250 mg/L. Tỷ số F/M bằng bao nhiêu?",
        "opts": [
          "0,10 ngày⁻¹",
          "0,25 ngày⁻¹",
          "0,50 ngày⁻¹",
          "1,00 ngày⁻¹"
        ],
        "ans": 1,
        "exp": "Tải F = (2.000 × 250)/1.000 = 500 kg BOD/ngày; Sinh khối M = (800 × 2.500)/1.000 = 2.000 kg MLVSS ⇒ F/M = 500 / 2.000 = 0,25 ngày⁻¹."
      },
      "ch": "ch04"
    },
    {
      "id": "Q75",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin holds 3,600 kg of MLSS. Operators waste 30 m³/d of WAS at 8,000 mg/L (240 kg/d), and effluent (Q = 4,000 m³/d) carries 15 mg/L TSS (60 kg/d). What is the true SRT (MCRT)?",
        "opts": [
          "15.0 days",
          "6.0 days",
          "12.0 days",
          "60.0 days"
        ],
        "ans": 2,
        "exp": "Total solids leaving = 240 (WAS) + 60 (effluent TSS) = 300 kg/d. SRT = 3,600 / 300 = 12.0 days! (Exam trap: forgetting effluent TSS gives 15.0 days!)"
      },
      "vi": {
        "q": "Bể hiếu khí chứa 3.600 kg MLSS. Mỗi ngày xả 30 m³ bùn dư nồng độ 8.000 mg/L (240 kg/ngày) và nước đầu ra (4.000 m³/ngày) trôi 15 mg/L TSS (60 kg/ngày). Tuổi bùn thực tế SRT là bao nhiêu?",
        "opts": [
          "15,0 ngày",
          "6,0 ngày",
          "12,0 ngày",
          "60,0 ngày"
        ],
        "ans": 2,
        "exp": "Tổng bùn rời hệ = 240 (xả WAS) + 60 (trôi theo nước ra) = 300 kg/ngày ⇒ SRT = 3.600 / 300 = 12,0 ngày (bẫy hay sai: quên cộng TSS đầu ra sẽ tính nhầm thành 15 ngày!)."
      },
      "ch": "ch04"
    },
    {
      "id": "Q76",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "If an aeration tank nitrifies 30 mg/L of NH₄⁺-N and denitrifies 20 mg/L of NO₃⁻-N in a pre-anoxic zone, what is the NET alkalinity consumed?",
        "opts": [
          "214.2 mg/L CaCO₃",
          "285.6 mg/L CaCO₃",
          "71.4 mg/L CaCO₃",
          "142.8 mg/L CaCO₃"
        ],
        "ans": 3,
        "exp": "Consumed = 30 × 7.14 = 214.2 mg/L; Recovered = 20 × 3.57 = 71.4 mg/L; Net consumed = 214.2 − 71.4 = 142.8 mg/L as CaCO₃."
      },
      "vi": {
        "q": "Hệ thống A/O nitrat hóa 30 mg/L NH₄⁺-N và khử Nitrat được 20 mg/L NO₃⁻-N ở ngăn Anoxic. Lượng độ kiềm tiêu thụ RÒNG (mg CaCO₃/L) là bao nhiêu?",
        "opts": [
          "214,2 mg/L CaCO₃",
          "285,6 mg/L CaCO₃",
          "71,4 mg/L CaCO₃",
          "142,8 mg/L CaCO₃"
        ],
        "ans": 3,
        "exp": "Tiêu thụ = 30 × 7,14 = 214,2; Hồi kiềm Anoxic = 20 × 3,57 = 71,4 ⇒ Tiêu thụ ròng = 214,2 − 71,4 = 142,8 mg CaCO₃/L."
      },
      "ch": "ch05"
    },
    {
      "id": "Q77",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How much theoretical oxygen (mg O₂) is required to completely nitrify 1 mg of NH₄⁺-N to NO₃⁻-N?",
        "opts": [
          "4.57 mg O₂",
          "2.50 mg O₂",
          "1.07 mg O₂",
          "7.14 mg O₂"
        ],
        "ans": 0,
        "exp": "Complete nitrification requires 4.57 mg O₂ per mg NH₄⁺-N (3.43 mg for NH₄⁺ → NO₂⁻ plus 1.14 mg for NO₂⁻ → NO₃⁻), while 7.14 is alkalinity consumed!"
      },
      "vi": {
        "q": "Lượng oxy lý thuyết cần thiết để Nitrat hóa hoàn toàn 1 mg NH₄⁺-N thành NO₃⁻-N là bao nhiêu mg O₂?",
        "opts": [
          "4,57 mg O₂",
          "2,50 mg O₂",
          "1,07 mg O₂",
          "7,14 mg O₂"
        ],
        "ans": 0,
        "exp": "Nitrat hóa cần 4,57 mg O₂ / mg NH₄⁺-N (gồm 3,43 mg lên NO₂⁻ và 1,14 mg lên NO₃⁻); đừng nhầm với 7,14 là lượng độ kiềm CaCO₃ tiêu thụ!"
      },
      "ch": "ch05"
    },
    {
      "id": "Q78",
      "tier": "t3",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In breakpoint chlorination, approximately what mass ratio of Cl₂ : NH₃-N is theoretically required to reach breakpoint (destroying chloramines before free residual rises)?",
        "opts": [
          "1.5 : 1",
          "7.6 : 1",
          "3.5 : 1",
          "20.0 : 1"
        ],
        "ans": 1,
        "exp": "Stoichiometric breakpoint requires 7.6 mg Cl₂ per mg NH₃-N (field waters practically need ~8–10 : 1 due to competing chlorine demand). Below breakpoint, chlorine remains as combined chloramines."
      },
      "vi": {
        "q": "Trong khử trùng Clo vượt điểm gãy (Breakpoint Chlorination), tỷ lệ khối lượng lý thuyết Cl₂ : NH₃-N cần để phá vỡ hoàn toàn Cloramin và bắt đầu có Clo tự do là bao nhiêu?",
        "opts": [
          "1,5 : 1",
          "7,6 : 1",
          "3,5 : 1",
          "20,0 : 1"
        ],
        "ans": 1,
        "exp": "Tỷ lệ khối lượng lý thuyết đạt điểm gãy là 7,6 mg Cl₂ / 1 mg NH₃-N (thực tế thường cần 8–10 : 1 do các chất tiêu thụ Clo cạnh tranh). Dưới điểm gãy, Clo chỉ tạo Cloramin có hiệu lực khử trùng yếu."
      },
      "ch": "ch08"
    },
    {
      "id": "Q79",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Using the clarifier solids balance, if MLSS = 3,000 mg/L and Return Activated Sludge (RAS) concentration X_r = 9,000 mg/L, what RAS recycle ratio (Q_r / Q) maintains steady MLSS?",
        "opts": [
          "25%",
          "75%",
          "50%",
          "100%"
        ],
        "ans": 2,
        "exp": "Q_r / Q = MLSS / (X_r − MLSS) = 3,000 / (9,000 − 3,000) = 3,000 / 6,000 = 0.50 = 50% of influent flow Q."
      },
      "vi": {
        "q": "Theo cân bằng bùn bể lắng, nếu MLSS = 3.000 mg/L và nồng độ bùn tuần hoàn RAS đạt X_r = 9.000 mg/L, tỷ số tuần hoàn bùn RAS (Q_r / Q) cần cài đặt là bao nhiêu?",
        "opts": [
          "25%",
          "75%",
          "50%",
          "100%"
        ],
        "ans": 2,
        "exp": "Q_r / Q = MLSS / (X_r − MLSS) = 3.000 / (9.000 − 3.000) = 0,50 = 50% lưu lượng Q."
      },
      "ch": "ch04"
    },
    {
      "id": "Q80",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant's aeration basin has very old sludge (SRT = 35 days, F/M = 0.04) and the secondary clarifier effluent looks cloudy with tiny pinpoint particles settling slowly (low SVI = 65 mL/g). What is this?",
        "opts": [
          "Filamentous sludge bulking",
          "Grease-induced sludge foaming",
          "Denitrification rising sludge",
          "Pin-floc from over-aged sludge"
        ],
        "ans": 3,
        "exp": "Over-aged, over-oxidized sludge starves filament backbones so flocs shear into dense micro-particles (low SVI < 70 mL/g but cloudy effluent). Fix by gradually increasing WAS wasting to lower SRT back into the design range."
      },
      "vi": {
        "q": "Bể hiếu khí chạy tuổi bùn quá già (SRT = 35 ngày, F/M = 0,04), đo SVI thấp (65 mL/g) nhưng nước sau lắng bị đục lờ bởi các hạt bùn mịn li ti. Đây là hiện tượng gì?",
        "opts": [
          "Bùn nở do vi khuẩn dạng sợi",
          "Bùn nổi váng do nhiễm dầu mỡ",
          "Bùn nổi từng mảng do khí nitơ",
          "Bùn vụn pin-floc do bùn quá già"
        ],
        "ans": 3,
        "exp": "Bùn quá già (SRT cao, F/M thấp) bị thiếu thức ăn làm phân rã khung vi khuẩn sợi, tạo các hạt nhỏ mịn (pin-floc) có SVI thấp (< 70 mL/g) nhưng không kết lắng hết gây đục nước ra. Khắc phục bằng cách tăng từ từ lưu lượng xả bùn dư WAS để hạ SRT."
      },
      "ch": "ch04"
    },
    {
      "id": "Q81",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In an MLE (Pre-Anoxic) process with Internal Nitrate Recycle IR = 300% Q and RAS = 100% Q (total recycle R_tot = 4.0), what is the theoretical maximum % of NO₃⁻ denitrified?",
        "opts": [
          "80%",
          "67%",
          "50%",
          "99%"
        ],
        "ans": 0,
        "exp": "Max NO₃⁻ removal ≈ R_tot / (1 + R_tot) = 4 / (1 + 4) = 80%. Going above 400% IR gives diminishing returns while pumping excess DO back into the Anoxic zone!"
      },
      "vi": {
        "q": "Trong quy trình A/O (MLE) có tuần hoàn nội bộ IR = 300% Q và RAS = 100% Q (tổng hệ số tuần hoàn R_tot = 4,0), hiệu suất khử Nitrat lý thuyết tối đa là bao nhiêu?",
        "opts": [
          "80%",
          "67%",
          "50%",
          "99%"
        ],
        "ans": 0,
        "exp": "Hiệu suất khử NO₃⁻ tối đa ≈ R_tot / (1 + R_tot) = 4 / 5 = 80%. Tăng IR quá 400% vừa ít hiệu quả hơn vừa tốn điện bơm và kéo thêm DO làm hỏng ngăn Anoxic."
      },
      "ch": "ch05"
    },
    {
      "id": "Q82",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In an A2/O (Enhanced Biological Phosphorus Removal — EBPR) plant, why does high nitrate (NO₃⁻) entering the front Anaerobic zone ruin Bio-P removal?",
        "opts": [
          "Nitrate chemically precipitates dissolved orthophosphate",
          "Denitrifiers out-compete PAOs for volatile fatty acids",
          "Nitrate directly lyses heterotrophic floc bacteria",
          "Nitrate elevates anaerobic mixed-liquor pH above 10"
        ],
        "ans": 1,
        "exp": "True EBPR requires a strictly anaerobic selector (zero O₂ and zero NO₃⁻, ORP < −200 mV) so PAOs store VFAs as PHA while releasing P, enabling subsequent aerobic luxury P-uptake; nitrate lets denitrifiers steal those VFAs."
      },
      "vi": {
        "q": "Trong công nghệ A2/O khử Photpho sinh học (EBPR), vì sao để Nitrat (NO₃⁻) lọt vào ngăn Kỵ khí (Anaerobic) đầu vào sẽ làm hỏng khả năng khử Photpho?",
        "opts": [
          "Nitrat kết tủa hóa học photpho hòa tan trong bể",
          "Vi khuẩn khử nitrat cướp hết axit béo bay hơi của PAO",
          "Nitrat gây độc và tiêu diệt hệ vi khuẩn dị dưỡng",
          "Nitrat đẩy pH ngăn kỵ khí tăng vọt lên trên 10"
        ],
        "ans": 1,
        "exp": "Ngăn kỵ khí Bio-P phải tuyệt đối không có cả O₂ lẫn NO₃⁻ (ORP < −200 mV) để vi khuẩn tích tụ P (PAO) hấp thụ axit béo bay hơi (VFA) thành PHA và nhả P, tạo tiền đề hấp thụ trội P ở ngăn hiếu khí. Nếu có NO₃⁻, vi khuẩn khử nitrat sẽ tiêu thụ hết VFA."
      },
      "ch": "ch05"
    },
    {
      "id": "Q83",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A thick, chocolate-brown, peanut-butter-like grease foam blankets the aeration basin and secondary clarifier, and microscopy reveals right-angle branching filaments. Which culprit is this?",
        "opts": [
          "Stalked ciliates (Vorticella)",
          "Nitrifying bacteria (Nitrosomonas)",
          "Actinomycetes (Nocardia / Gordonia)",
          "Green algae (Chlorophyta)"
        ],
        "ans": 2,
        "exp": "Nocardia / Gordonia (Actinomycetes) thrive on high FOG and long SRT (> 10–15 days), trapping bubbles in hydrophobic branching mats. Control by aggressive surface scum skimming (never returning scum to the headworks) and lowering SRT."
      },
      "vi": {
        "q": "Bề mặt bể hiếu khí phủ lớp bọt nâu sô-cô-la đặc quánh như bơ đậu phộng, soi kính thấy vi khuẩn sợi phân nhánh góc vuông. Thủ phạm là gì và xử lý ra sao?",
        "opts": [
          "Trùng lông Vorticella; giảm lưu lượng khí sục",
          "Vi khuẩn Nitrosomonas; châm bổ sung độ kiềm",
          "Vi khuẩn Nocardia/Gordonia; vớt váng và hạ SRT",
          "Tảo lục bề mặt; che nắng và châm muối đồng"
        ],
        "ans": 2,
        "exp": "Nocardia / Gordonia (nhóm xạ khuẩn Actinomycetes) ưa dầu mỡ (FOG) và bùn già (SRT > 10–15 ngày). Phải vớt bỏ triệt để váng bọt ra ngoài hệ thống (tuyệt đối không hồi lưu váng về hố thu đầu vào), kiểm soát dầu mỡ và hạ SRT."
      },
      "ch": "ch04"
    },
    {
      "id": "Q84",
      "tier": "t3",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "In a Dissolved Air Flotation (DAF) unit, what is the optimal design Air-to-Solids (A/S) ratio for effective float thickening of activated sludge or oily food waste?",
        "opts": [
          "0.0005 – 0.001 kg air / kg TSS",
          "5.0 kg air / kg TSS",
          "0.50 – 1.00 kg air / kg TSS",
          "0.01 – 0.04 kg air / kg TSS"
        ],
        "ans": 3,
        "exp": "Typical DAF A/S ranges from 0.01 to 0.04 kg air per kg suspended solids (often 0.02–0.03 for oily waste/WAS thickening) using 15–30% recycle at 4–6 bar."
      },
      "vi": {
        "q": "Tỷ số Khí/Chất rắn (A/S) thiết kế tiêu chuẩn trong bể tuyển nổi DAF cho nước thải giàu dầu mỡ hoặc cô đặc bùn là bao nhiêu?",
        "opts": [
          "0,0005 – 0,001 kg khí / kg TSS",
          "5,0 kg khí / kg TSS",
          "0,50 – 1,00 kg khí / kg TSS",
          "0,01 – 0,04 kg khí / kg TSS"
        ],
        "ans": 3,
        "exp": "Tỷ số A/S chuẩn của DAF là 0,01–0,04 kg khí/kg TSS (với tuần hoàn R = 15–30% ở áp suất bình bão hòa 4–6 bar)."
      },
      "ch": "ch03"
    },
    {
      "id": "Q85",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "What is the typical design net permeate flux (LMH) and operating MLSS range for submerged hollow-fiber MBR membranes in municipal wastewater?",
        "opts": [
          "Flux 15–25 LMH · MLSS 8,000–12,000 mg/L",
          "Flux 80–120 LMH · MLSS 1,500–3,000 mg/L",
          "Flux 2–4 LMH · MLSS 30,000–40,000 mg/L",
          "Flux 150–200 LMH · MLSS 500–1,000 mg/L"
        ],
        "ans": 0,
        "exp": "Submerged hollow-fiber municipal MBRs operate at 15–25 L/m²·h (LMH) design flux (peak ≤ 30–35 LMH) and 8,000–12,000 mg/L MLSS; pushing above critical flux rapidly spikes transmembrane pressure (TMP) and causes irreversible fouling."
      },
      "vi": {
        "q": "Thông lượng thấm thiết kế (Flux, LMH) và nồng độ bùn MLSS tiêu chuẩn của màng MBR sợi rỗng nhúng chìm cho nước thải sinh hoạt là bao nhiêu?",
        "opts": [
          "Flux 15–25 LMH · MLSS 8.000–12.000 mg/L",
          "Flux 80–120 LMH · MLSS 1.500–3.000 mg/L",
          "Flux 2–4 LMH · MLSS 30.000–40.000 mg/L",
          "Flux 150–200 LMH · MLSS 500–1.000 mg/L"
        ],
        "ans": 0,
        "exp": "Màng MBR sợi rỗng nhúng chìm cho nước thải sinh hoạt vận hành ổn định ở Flux thiết kế 15–25 LMH (đỉnh ≤ 30–35 LMH) và MLSS 8.000–12.000 mg/L; vượt ngưỡng thông lượng tới hạn sẽ làm áp suất xuyên màng TMP tăng vọt gây tắc màng không thuận nghịch."
      },
      "ch": "ch07"
    },
    {
      "id": "Q86",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In submerged MBR operation, what two cleaning chemicals are paired in CIP (Clean-in-Place) to remove organic biofilm vs. inorganic mineral scale?",
        "opts": [
          "Deionized permeate water and coarse air scouring",
          "Sodium hypochlorite and citric or oxalic acid",
          "Hydrochloric acid blended with sodium hypochlorite",
          "Cationic polymer and ferric chloride coagulant"
        ],
        "ans": 1,
        "exp": "MBR CIP pairs NaOCl (200–3,000 mg/L) to oxidize organic/EPS biofilm with citric or oxalic acid (pH 2–3) to dissolve CaCO₃, Fe, and Mg mineral scale. Never mix NaOCl and acid together — rinse thoroughly between stages to prevent lethal Cl₂ gas."
      },
      "vi": {
        "q": "Trong rửa hóa chất màng MBR (CIP / CEB), hai loại hóa chất nào được dùng riêng rẽ để tẩy cặn hữu cơ/màng sinh học và tẩy cặn khoáng vô cơ?",
        "opts": [
          "Nước thấm khử khoáng kết hợp sục khí bọt thô",
          "NaOCl tẩy màng sinh học và axit citric tẩy cặn khoáng",
          "Hỗn hợp axit HCl trộn chung với NaOCl trong một bồn",
          "Polymer tạo bông kết hợp phèn sắt keo tụ hóa học"
        ],
        "ans": 1,
        "exp": "Rửa hóa chất màng MBR dùng riêng rẽ NaOCl (200–3.000 mg/L) để oxy hóa màng sinh học hữu cơ/EPS và axit citric hoặc oxalic (pH 2–3) để hòa tan cáu cặn vô cơ CaCO₃/Fe/Mg. Tuyệt đối phải tráng sạch nước giữa hai bước để axit không gặp NaOCl sinh khí Cl₂ độc."
      },
      "ch": "ch07"
    },
    {
      "id": "Q87",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A brewery UASB reactor removes 4,000 kg COD/day at STP. Approximately how much methane (CH₄) and total biogas (~70% CH₄) are produced daily?",
        "opts": [
          "140 Nm³ CH₄ / 200 Nm³ biogas",
          "4,000 Nm³ CH₄ / 6,000 Nm³ biogas",
          "1,400 Nm³ CH₄ / ~2,000 Nm³ biogas",
          "350 Nm³ CH₄ / 500 Nm³ biogas"
        ],
        "ans": 2,
        "exp": "Theoretical CH₄ yield = 0.35 Nm³/kg COD removed → 4,000 × 0.35 = 1,400 Nm³ CH₄/d (at 70% CH₄, total biogas ≈ 1,400 / 0.70 = 2,000 Nm³/d)."
      },
      "vi": {
        "q": "Bể kỵ khí UASB nhà máy bia khử được 4.000 kg COD/ngày. Sản lượng khí Metan (CH₄) lý thuyết và tổng khí Biogas (~70% CH₄) sinh ra mỗi ngày là bao nhiêu?",
        "opts": [
          "140 Nm³ CH₄ / 200 Nm³ biogas",
          "4.000 Nm³ CH₄ / 6.000 Nm³ biogas",
          "1.400 Nm³ CH₄ / ~2.000 Nm³ biogas",
          "350 Nm³ CH₄ / 500 Nm³ biogas"
        ],
        "ans": 2,
        "exp": "Mỗi kg COD khử sinh 0,35 Nm³ CH₄ ⇒ 4.000 × 0,35 = 1.400 Nm³ CH₄/ngày; ở hàm lượng 70% CH₄, tổng Biogas ≈ 1.400 / 0,70 = 2.000 Nm³/ngày."
      },
      "ch": "ch06"
    },
    {
      "id": "Q88",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In anaerobic digester monitoring, which early-warning indicator signals approaching digester 'souring' (acidification) BEFORE pH actually crashes?",
        "opts": [
          "Digester mixed-liquor pH falling to 5.0",
          "Digested sludge turning dark black in color",
          "Biogas methane content rising toward 70%",
          "Volatile acids to alkalinity ratio above 0.3–0.4"
        ],
        "ans": 3,
        "exp": "By the time pH falls below 6.6, alkalinity is exhausted and methanogens are severely inhibited. A healthy VA/Alk ratio is 0.1–0.2; rising above 0.3–0.4 warns of impending souring days before pH crashes (> 0.5–0.8 indicates failure)."
      },
      "vi": {
        "q": "Khi theo dõi bể phân hủy kỵ khí (hoặc UASB), chỉ số cảnh báo SỚM nguy cơ chua bể (tích tụ axit) trước khi pH kịp tụt là gì?",
        "opts": [
          "Độ pH trong bể phân hủy tụt xuống mức 5,0",
          "Màu sắc bùn kỵ khí chuyển sang màu đen sẫm",
          "Hàm lượng khí CH₄ trong biogas đạt mức 70%",
          "Tỷ số axit bay hơi / độ kiềm vượt 0,3–0,4"
        ],
        "ans": 3,
        "exp": "Khi pH tụt dưới 6,6 thì hệ đệm kiềm đã cạn và vi khuẩn sinh metan đã bị ức chế nặng. Tỷ số VFA/Alk khỏe mạnh nằm trong 0,1–0,2; vượt 0,3–0,4 là dấu hiệu cảnh báo sớm tích tụ axit (vượt 0,5–0,8 là nguy kịch), giúp kịp thời giảm tải hoặc châm bù kiềm."
      },
      "ch": "ch06"
    },
    {
      "id": "Q89",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A centrifuge dewaters 1,200 kg/d of dry sludge solids using cationic polymer at 8 kg active polymer per dry metric ton (1,000 kg DS). How much active polymer is needed per day?",
        "opts": [
          "9.6 kg/d",
          "1.5 kg/d",
          "15.0 kg/d",
          "96.0 kg/d"
        ],
        "ans": 0,
        "exp": "Dry tons/day = 1,200 / 1,000 = 1.20 metric tons DS/d. Polymer = 1.20 × 8 = 9.6 kg active polymer/d."
      },
      "vi": {
        "q": "Máy ép bùn ly tâm xử lý 1.200 kg chất khô/ngày với liều Polymer cation 8 kg/tấn chất khô. Lượng Polymer nguyên chất cần dùng mỗi ngày là bao nhiêu?",
        "opts": [
          "9,6 kg/ngày",
          "1,5 kg/ngày",
          "15,0 kg/ngày",
          "96,0 kg/ngày"
        ],
        "ans": 0,
        "exp": "1.200 kg = 1,2 tấn chất khô/ngày ⇒ Lượng Polymer = 1,2 × 8 = 9,6 kg/ngày."
      },
      "ch": "ch06"
    },
    {
      "id": "Q90",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In a Belt Filter Press, what happens when an operator OVERDOSES polymer far above the optimum jar-test flocculation dose?",
        "opts": [
          "Cake solids dryness increases sharply toward 50%",
          "Belt cloth blinds and sludge extrudes out the sides",
          "Belt washwater demand drops to negligible levels",
          "Conditioning cost per dry ton declines steadily"
        ],
        "ans": 1,
        "exp": "Polymer overdose reverses particle charge and leaves viscous unattached polymer that blinds filter-belt pores and lubricates sludge so it extrudes out the sides, dropping cake solids and spiking filtrate TSS."
      },
      "vi": {
        "q": "Trên máy ép bùn băng tải, điều gì xảy ra nếu vận hành viên châm QUÁ LIỀU Polymer so với kết quả Jar-test?",
        "opts": [
          "Độ khô bánh bùn tăng vọt lên mức 45–50%",
          "Nhớt bít lưới lọc và bùn trượt tràn mép băng tải",
          "Nhu cầu nước rửa lưới băng tải giảm gần bằng không",
          "Chi phí hóa chất keo tụ trên tấn bùn khô giảm mạnh"
        ],
        "ans": 1,
        "exp": "Châm quá liều Polymer làm đảo điện tích hạt và để lại màng polymer nhớt chưa liên kết gây bít lỗ lưới lọc (belt blinding) và trượt bùn tràn hai mép trục ép, khiến bánh bùn ướt hơn (giảm % chất khô) và nước tách đục TSS cao."
      },
      "ch": "ch06"
    },
    {
      "id": "Q91",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why must anaerobic digester centrate / dewatering filtrate be accounted for in the plant's main nitrogen mass balance?",
        "opts": [
          "Filtrate carries low dissolved solids and minimal nitrogen",
          "Dewatering strips ammonia into air before plant return",
          "Small flow carries high NH₄⁺-N, adding 15–25% of N load",
          "Filtrate contributes mainly inert grit and inorganic silt"
        ],
        "ans": 2,
        "exp": "Sidestream reject water (centrate/filtrate) is only ~1–2% of plant flow yet carries 500–1,500 mg/L NH₄⁺-N and high PO₄³⁻, returning 15–25% of total plant nitrogen load to the headworks — often managed by nighttime equalization or sidestream Anammox."
      },
      "vi": {
        "q": "Vì sao dòng nước tách bùn (filtrate/centrate) sau bể phân hủy và ép bùn bắt buộc phải tính vào cân bằng Nitơ tổng của nhà máy?",
        "opts": [
          "Nước tách bùn có hàm lượng dinh dưỡng gần như bằng không",
          "Quá trình ép bùn tự bay hơi hết amoni trước khi hồi lưu",
          "Lưu lượng nhỏ nhưng giàu NH₄⁺-N, tăng 15–25% tải nitơ",
          "Dòng tách bùn chủ yếu chỉ chứa cát và hạt cặn vô cơ"
        ],
        "ans": 2,
        "exp": "Dòng phụ tách bùn (filtrate/centrate) tuy chỉ chiếm ~1–2% tổng lưu lượng nhà máy nhưng chứa tới 500–1.500 mg/L NH₄⁺-N và nhiều PO₄³⁻, dội ngược thêm 15–25% tổng tải Nitơ về đầu trạm; vì vậy cần điều hòa xả đêm hoặc xử lý riêng bằng Anammox."
      },
      "ch": "ch06"
    },
    {
      "id": "Q92",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a Sequencing Batch Reactor (SBR), what is the correct chronological order of the five operating phases in a standard cycle?",
        "opts": [
          "Decant → Fill → Idle → React → Settle",
          "React → Decant → Settle → Fill → Idle",
          "Settle → Fill → Decant → React → Idle",
          "Fill → React → Settle → Decant → Idle"
        ],
        "ans": 3,
        "exp": "A standard SBR cycle runs Fill → React (aeration/anoxic mixing) → Settle (quiescent clarification with zero mixing or air) → Decant (floating decanter withdraws clear effluent) → Idle (including WAS wasting)."
      },
      "vi": {
        "q": "Trong bể xử lý sinh học theo mẻ SBR, thứ tự chuẩn của 5 pha trong một chu kỳ vận hành là gì?",
        "opts": [
          "Rút nước → Nạp nước → Chờ → Phản ứng → Lắng",
          "Phản ứng → Rút nước → Lắng → Nạp nước → Chờ",
          "Lắng → Nạp nước → Rút nước → Phản ứng → Chờ",
          "Nạp nước → Phản ứng → Lắng → Rút nước → Chờ"
        ],
        "ans": 3,
        "exp": "Bể SBR tích hợp phản ứng và lắng trong cùng một bể theo 5 pha tuần tự: Nạp nước (Fill) → Phản ứng sục khí/khuấy (React) → Lắng tĩnh (Settle) → Rút nước trong (Decant) → Chờ và xả bùn dư (Idle / WAS)."
      },
      "ch": "ch05"
    },
    {
      "id": "Q93",
      "tier": "t3",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "For chemical phosphorus precipitation with ferric chloride (FeCl₃), why is the practical molar ratio Fe : P typically 1.5–2.5 : 1 rather than the stoichiometric 1 : 1?",
        "opts": [
          "Competing Fe(OH)₃ precipitation consumes extra iron",
          "Dissolved iron volatilizes during vigorous aeration",
          "Orthophosphate requires five iron moles per mole P",
          "Commercial ferric chloride loses potency in neutral pH"
        ],
        "ans": 0,
        "exp": "Stoichiometric FePO₄ precipitation is 1:1 molar (1.8 mg Fe/mg P), but competing ferric hydroxide [Fe(OH)₃] formation and colloidal demand require 1.5–2.5 mol Fe/mol P to reach effluent TP < 0.5–1.0 mg/L (and 3+:1 for TP < 0.2 mg/L)."
      },
      "vi": {
        "q": "Khi kết tủa hóa học Photpho bằng phèn sắt FeCl₃, vì sao tỷ lệ mol thực tế Fe : P thường phải châm 1,5–2,5 : 1 thay vì tỷ lệ lý thuyết 1 : 1?",
        "opts": [
          "Phản ứng cạnh tranh tạo Fe(OH)₃ tiêu hao thêm sắt",
          "Sắt hòa tan bị bay hơi mạnh trong bể sục khí",
          "Photpho có hóa trị năm nên cần tỷ lệ mol cao hơn",
          "Phèn sắt không phản ứng trực tiếp với orthophotphat"
        ],
        "ans": 0,
        "exp": "Tỷ lệ lý thuyết tạo kết tủa FePO₄ là 1 : 1 mol (1,8 mg Fe/mg P), nhưng phản ứng cạnh tranh tạo bông hydroxit Fe(OH)₃ và nhu cầu keo tụ chất keo đòi hỏi châm thực tế 1,5–2,5 mol Fe/mol P (tới ≥ 3 : 1 khi cần TP < 0,2 mg/L)."
      },
      "ch": "ch03"
    },
    {
      "id": "Q94",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "What is the typical optimum Food-to-Microorganism (F/M) and SRT operating range for an Extended Aeration (oxidation ditch) plant?",
        "opts": [
          "F/M 0.8–1.5 d⁻¹ · SRT 2–4 days",
          "F/M 0.05–0.15 d⁻¹ · SRT 20–30 days",
          "F/M 0.30–0.50 d⁻¹ · SRT 5–8 days",
          "F/M 2.0 d⁻¹ · SRT 1 day"
        ],
        "ans": 1,
        "exp": "Extended aeration runs low F/M (0.05–0.15 d⁻¹) and long SRT (20–30 days), achieving complete nitrification and partial endogenous sludge digestion at the cost of larger basin volume."
      },
      "vi": {
        "q": "Khoảng tỷ số F/M và tuổi bùn SRT điển hình của công nghệ sục khí kéo dài (Extended Aeration / Mương oxy hóa) là bao nhiêu?",
        "opts": [
          "F/M 0,8–1,5 ngày⁻¹ · SRT 2–4 ngày",
          "F/M 0,05–0,15 ngày⁻¹ · SRT 20–30 ngày",
          "F/M 0,30–0,50 ngày⁻¹ · SRT 5–8 ngày",
          "F/M 2,0 ngày⁻¹ · SRT 1 ngày"
        ],
        "ans": 1,
        "exp": "Sục khí kéo dài chạy tải thấp (F/M 0,05–0,15 ngày⁻¹) và tuổi bùn dài (20–30 ngày) giúp Nitrat hóa triệt để và giảm lượng bùn dư nhờ hô hấp nội bào, đổi lại thể tích bể lớn."
      },
      "ch": "ch04"
    },
    {
      "id": "Q95",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant switches from complete-mix aeration to adding a small front anaerobic/anoxic 'selector' zone (HRT 15–30 min). Why does this dramatically curb filamentous bulking?",
        "opts": [
          "Elevated temperature in the zone kills filaments",
          "Baffled flow mechanically screens out filaments",
          "High substrate gradient favors fast floc-formers",
          "Low pH in the zone selectively lyses filaments"
        ],
        "ans": 2,
        "exp": "Kinetic and metabolic selectors establish a high initial substrate gradient (feast-famine regime) where floc-forming bacteria rapidly store soluble BOD intracellularly, starving slow-uptake low-F/M filaments (M. parvicella, Type 0041) and producing dense low-SVI flocs."
      },
      "vi": {
        "q": "Vì sao bổ sung một ngăn chọn lọc sinh học (Selector, HRT 15–30 phút) ở đầu bể hiếu khí giúp kiểm soát rất hiệu quả hiện tượng bùn sợi Bulking?",
        "opts": [
          "Nhiệt độ cao trong ngăn chọn lọc tiêu diệt sợi",
          "Dòng chảy zíc-zắc lọc tách cơ học vi khuẩn sợi",
          "Nồng độ cơ chất cao giúp vi khuẩn tạo bông lấn át",
          "Độ pH thấp trong ngăn chọn lọc phá vỡ màng sợi"
        ],
        "ans": 2,
        "exp": "Ngăn Selector tạo chênh lệch nồng độ cơ chất cao ('ăn no – nhịn đói') giúp vi khuẩn tạo bông hấp thụ nhanh BOD hòa tan dự trữ trong tế bào, qua đó bỏ đói vi khuẩn dạng sợi có tốc độ hấp thụ chậm (M. parvicella, Type 0041) và giảm SVI bền vững."
      },
      "ch": "ch04"
    },
    {
      "id": "Q96",
      "tier": "t3",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "When dechlorinating effluent with Sodium Bisulfite (NaHSO₃) before river discharge, why must operators guard against massive bisulfite overdosing?",
        "opts": [
          "Excess bisulfite raises effluent pH above 11",
          "Excess bisulfite regenerates free chlorine residual",
          "Excess bisulfite imparts a reddish tint to water",
          "Excess bisulfite chemically scavenges effluent DO"
        ],
        "ans": 3,
        "exp": "NaHSO₃ neutralizes Cl₂ instantly (~1.47 mg NaHSO₃ per mg Cl₂), but excess sulfite reacts directly with dissolved oxygen (2SO₃²⁻ + O₂ → 2SO₄²⁻), stripping effluent DO toward zero and causing permit violations and fish kills."
      },
      "vi": {
        "q": "Khi khử Clo dư trước khi xả sông bằng Natri Bisulfit (NaHSO₃), vì sao phải tránh châm dư quá liều hóa chất này?",
        "opts": [
          "Gây tăng đột ngột pH nước đầu ra lên trên 11",
          "Kích thích tái tạo ngược clo tự do trong dòng xả",
          "Làm nước thải sau xử lý chuyển sang màu đỏ sẫm",
          "Khử cạn oxy hòa tan DO trong nước thải đầu ra"
        ],
        "ans": 3,
        "exp": "NaHSO₃ trung hòa Clo tức thì (~1,47 mg NaHSO₃/mg Cl₂), nhưng lượng dư sẽ phản ứng trực tiếp khử oxy hòa tan (2SO₃²⁻ + O₂ → 2SO₄²⁻), làm tụt DO đầu ra xuống gần 0, gây vi phạm giấy phép xả thải và ngạt cá nguồn tiếp nhận."
      },
      "ch": "ch08"
    },
    {
      "id": "Q97",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Using the Joukowsky water-hammer equation (ΔH = a·Δv / g), what is the surge head when flow at v = 1.5 m/s stops instantaneously in a ductile-iron force main (wave speed a = 1,050 m/s, g = 9.81 m/s²)?",
        "opts": [
          "160.6 m (~16 bar)",
          "80.3 m (~8 bar)",
          "16.1 m (~1.6 bar)",
          "321.1 m (~32 bar)"
        ],
        "ans": 0,
        "exp": "ΔH = (1,050 × 1.5) / 9.81 = 160.6 m (~16 bar) ABOVE static pressure! That's why pump stations use surge vessels, slow-closing check valves, and VFD ramp-down."
      },
      "vi": {
        "q": "Theo công thức nước va Joukowsky (ΔH = a·Δv / g), cột áp xung kích khi đóng van đột ngột dòng chảy v = 1,5 m/s trong ống gang dẻo (tốc độ sóng a = 1.050 m/s, g = 9,81 m/s²) là bao nhiêu?",
        "opts": [
          "160,6 m (~16 bar)",
          "80,3 m (~8 bar)",
          "16,1 m (~1,6 bar)",
          "321,1 m (~32 bar)"
        ],
        "ans": 0,
        "exp": "ΔH = (1.050 × 1,5) / 9,81 = 160,6 m (~16 bar) cộng dồn lên áp suất tĩnh! Vì vậy tuyến ống đẩy dài bắt buộc có bình tích áp chống nước va, van một chiều đóng chậm hoặc dừng mềm VFD."
      },
      "ch": "ch09"
    },
    {
      "id": "Q98",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "For a force main of length L = 1,000 m and wave speed a = 1,000 m/s, what is the critical valve closure time (T_c = 2L / a) below which full Joukowsky surge occurs?",
        "opts": [
          "0.5 seconds",
          "2.0 seconds",
          "1.0 seconds",
          "10.0 seconds"
        ],
        "ans": 1,
        "exp": "T_c = 2L / a = (2 × 1,000) / 1,000 = 2.0 s. Closing a valve faster than T_c produces the full Joukowsky pressure wave; slow closure (> 5–10 × T_c) cuts surge drastically."
      },
      "vi": {
        "q": "Với tuyến ống đẩy dài L = 1.000 m và tốc độ truyền sóng a = 1.000 m/s, thời gian đóng van tới hạn (T_c = 2L / a) để xảy ra nước va trực tiếp cực đại là bao nhiêu?",
        "opts": [
          "0,5 giây",
          "2,0 giây",
          "1,0 giây",
          "10,0 giây"
        ],
        "ans": 1,
        "exp": "T_c = 2L / a = (2 × 1.000) / 1.000 = 2,0 giây. Nếu thời gian đóng van ≤ 2 giây sẽ xảy ra toàn phần xung áp Joukowsky."
      },
      "ch": "ch09"
    },
    {
      "id": "Q99",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A centrifugal pump delivers Q = 0.05 m³/s (180 m³/h) against Total Dynamic Head TDH = 20 m with pump efficiency η_p = 75% and motor efficiency η_m = 92%. What is the wire-to-water electrical power?",
        "opts": [
          "9.8 kW",
          "13.1 kW",
          "14.2 kW",
          "22.5 kW"
        ],
        "ans": 2,
        "exp": "Water power P_w = ρgQH / 1000 = 9.81 × 0.05 × 20 = 9.81 kW. Wire-to-water P_e = 9.81 / (0.75 × 0.92) = 9.81 / 0.69 = 14.22 kW."
      },
      "vi": {
        "q": "Bơm ly tâm có lưu lượng Q = 0,05 m³/s (180 m³/h), cột áp TDH = 20 m, hiệu suất bơm η_p = 75% và hiệu suất động cơ η_m = 92%. Công suất điện tiêu thụ thực tế là bao nhiêu?",
        "opts": [
          "9,8 kW",
          "13,1 kW",
          "14,2 kW",
          "22,5 kW"
        ],
        "ans": 2,
        "exp": "Công suất thủy lực P_w = 9,81 × 0,05 × 20 = 9,81 kW ⇒ Công suất điện P_e = 9,81 / (0,75 × 0,92) = 14,22 kW."
      },
      "ch": "ch09"
    },
    {
      "id": "Q100",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "What condition causes destructive cavitation (pitting impeller vanes with gravel-like crackling noise) inside a centrifugal pump?",
        "opts": [
          "Suction pipe diameter is oversized",
          "System discharge head falls too low",
          "Pumped water temperature drops to 5 °C",
          "Available NPSH falls below required NPSH"
        ],
        "ans": 3,
        "exp": "When NPSHa < NPSHr (from excessive suction lift, hot water, or a clogged strainer), local suction pressure drops below water vapor pressure; vapor bubbles form at the impeller eye and violently implode on the vanes. Keep NPSHa ≥ NPSHr + 0.6–1.0 m."
      },
      "vi": {
        "q": "Điều kiện nào gây ra hiện tượng xâm thực (Cavitation — tiếng kêu lạo xạo như sỏi và rỗ nát cánh bơm) trong bơm ly tâm?",
        "opts": [
          "Đường kính ống hút lớn hơn thiết kế",
          "Cột áp đẩy toàn phần của hệ thống quá thấp",
          "Nhiệt độ nước bơm giảm xuống mức 5 °C",
          "NPSH khả dụng giảm thấp hơn NPSH yêu cầu"
        ],
        "ans": 3,
        "exp": "Khi NPSH_khả dụng (NPSHa) < NPSH_yêu cầu (NPSHr) — do đặt bơm quá cao, nước nóng hoặc tắc rọ hút — áp suất tại tâm cánh hút tụt dưới áp suất hóa hơi của nước tạo bọt hơi rồi vỡ sập dữ dội làm rỗ cánh bơm. Thiết kế luôn giữ NPSHa ≥ NPSHr + 0,6–1,0 m."
      },
      "ch": "ch09"
    },
    {
      "id": "Q101",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a gravity circular sanitary sewer flowing partially full (Manning's equation), at approximately what depth ratio (h / D) does a circular pipe carry its MAXIMUM discharge?",
        "opts": [
          "93.8% full (h/D = 0.94)",
          "75.0% full (h/D = 0.75)",
          "50.0% full (h/D = 0.50)",
          "100.0% full (h/D = 1.00)"
        ],
        "ans": 0,
        "exp": "At h/D ≈ 0.938, adding the final 6% of depth barely increases flow area while sharply increasing wetted perimeter (crown friction), so hydraulic radius R_h drops; Q at 93.8% depth is about 7.6% greater than Q at 100% full."
      },
      "vi": {
        "q": "Trong cống tròn thoát nước tự chảy (phương trình Manning), ở tỷ số độ đầy (h / D) xấp xỉ bao nhiêu thì lưu lượng chảy qua cống đạt CỰC ĐẠI?",
        "opts": [
          "93,8% (h/D = 0,94)",
          "75,0% (h/D = 0,75)",
          "50,0% (h/D = 0,50)",
          "100,0% (h/D = 1,00)"
        ],
        "ans": 0,
        "exp": "Từ độ đầy 93,8% (h/D ≈ 0,94) lên 100%, chu vi ướt tăng vọt do ma sát đỉnh vòm trong khi tiết diện ướt tăng không đáng kể làm giảm bán kính thủy lực R_h; do đó lưu lượng tại 93,8% lớn hơn khoảng 7,6% so với khi chảy đầy 100%."
      },
      "ch": "ch09"
    },
    {
      "id": "Q102",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Why do older European and modern resilient cities build egg-shaped (ovoid) municipal sewers instead of simple circular pipes?",
        "opts": [
          "Ovoid walls use less reinforcing steel under deep cover",
          "Narrow invert sustains self-cleansing velocity at low flow",
          "Curved crown eliminates transient pressure water hammer",
          "Circular pipes cannot maintain gravity grade in soft soil"
        ],
        "ans": 1,
        "exp": "At 3 AM minimum dry-weather flow, a wide circular invert spreads trickle flow thin so velocity crashes and grit/H₂S accumulate; the narrow ovoid invert maintains depth, hydraulic radius, and self-cleansing velocity ≥ 0.70 m/s while the wide upper arch handles peak storm flows."
      },
      "vi": {
        "q": "Vì sao nhiều đô thị sử dụng cống tiết diện hình quả trứng (egg-shaped) thay vì cống tròn truyền thống?",
        "opts": [
          "Tiết diện trứng giảm thép chịu lực khi chôn sâu",
          "Đáy hẹp giữ vận tốc tự làm sạch khi lưu lượng nhỏ",
          "Vòm cong phía trên triệt tiêu hoàn toàn áp lực nước va",
          "Cống tròn không đặt được độ dốc tự chảy ở đất yếu"
        ],
        "ans": 1,
        "exp": "Tiết diện quả trứng có đáy dưới thu hẹp giúp duy trì độ sâu, bán kính thủy lực và vận tốc tự làm sạch ≥ 0,70 m/s ngay cả khi lưu lượng cực tiểu ban đêm (tránh lắng cát và sinh H₂S), đồng thời phần vòm rộng phía trên đáp ứng tốt lưu lượng đỉnh mùa mưa."
      },
      "ch": "ch09"
    },
    {
      "id": "Q103",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In the Hazen-Williams equation (h_f ∝ Q^1.852 / (C^1.852 · D^4.87)), roughly what happens to pipe friction headloss if you increase pipe diameter D by 25% (1.25×) at the same flow?",
        "opts": [
          "Decreases by about 25%",
          "Decreases by about 50%",
          "Decreases by about 66%",
          "Remains essentially unchanged"
        ],
        "ans": 2,
        "exp": "Because friction headloss scales inversely with D^4.87, (1 / 1.25)^4.87 = 0.337 (roughly 1/3 of the original headloss) — increasing pipe diameter by 25% cuts friction headloss and friction pumping energy by ~66%."
      },
      "vi": {
        "q": "Theo phương trình Hazen-Williams (h_f ∝ Q^1,852 / (C^1,852 · D^4,87)), nếu tăng đường kính ống D lên 25% (1,25×) ở cùng lưu lượng Q thì tổn thất ma sát thay đổi thế nào?",
        "opts": [
          "Giảm khoảng 25%",
          "Giảm khoảng 50%",
          "Giảm khoảng 66%",
          "Hầu như không đổi"
        ],
        "ans": 2,
        "exp": "Do tổn thất ma sát tỷ lệ nghịch với D^4,87 nên (1 / 1,25)^4,87 = 0,337 (chỉ còn khoảng 1/3 tổn thất ban đầu) — tăng đường kính ống thêm 25% giúp cắt giảm tới ~66% tổn thất ma sát và tiết kiệm điện bơm lâu dài."
      },
      "ch": "ch09"
    },
    {
      "id": "Q104",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "An empty buried rectangular concrete tank (outer 10 m × 6 m, submerged depth below groundwater = 4.0 m) has dead weight W = 2,200 kN. Using γ_w = 9.81 kN/m³, what is its Buoyancy Safety Factor (FS = W / F_b)?",
        "opts": [
          "FS = 2.00",
          "FS = 1.25",
          "FS = 1.50",
          "FS = 0.93"
        ],
        "ans": 3,
        "exp": "Displaced volume V = 10 × 6 × 4 = 240 m³ gives buoyancy force F_b = 240 × 9.81 = 2,354 kN, so FS = 2,200 / 2,354 = 0.93 (< 1.0 — unsafe; the empty tank will float out of the ground, well below the typical 1.15–1.20 minimum). Add extended toe slabs, ballast concrete, tension piles, or pressure-relief valves."
      },
      "vi": {
        "q": "Một bể BTCT chôn ngầm (phủ bì 10 m × 6 m, ngập 4,0 m dưới mực nước ngầm) có trọng lượng bản thân khi rỗng W = 2.200 kN (γ_w = 9,81 kN/m³). Hệ số an toàn chống đẩy nổi FS bằng bao nhiêu?",
        "opts": [
          "FS = 2,00",
          "FS = 1,25",
          "FS = 1,50",
          "FS = 0,93"
        ],
        "ans": 3,
        "exp": "Thể tích chiếm chỗ V = 10 × 6 × 4 = 240 m³ ⇒ lực đẩy nổi F_b = 240 × 9,81 = 2.354 kN ⇒ FS = 2.200 / 2.354 = 0,93 (< 1,0 — không an toàn, bể sẽ bị đẩy nổi khỏi nền đất; tiêu chuẩn thường yêu cầu FS ≥ 1,15–1,20). Phải mở rộng gờ đáy neo đất, tăng dày bản đáy, đóng cọc chống nhổ hoặc lắp van giảm áp đáy."
      },
      "ch": "ch10"
    },
    {
      "id": "Q105",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A Lamella clarifier contains 80 inclined plates, each with area 2.0 m², mounted at θ = 60° to the horizontal. What is the total effective horizontal projected settling area (A_eff = N · A_p · cos θ)?",
        "opts": [
          "80 m²",
          "40 m²",
          "138.6 m²",
          "160 m²"
        ],
        "ans": 0,
        "exp": "By Hazen's Law, projected area per plate = A_p × cos(60°) = 2.0 × 0.50 = 1.0 m². Total A_eff = 80 × 1.0 = 80 m² — packing 5–8× the settling area into a tiny footprint!"
      },
      "vi": {
        "q": "Bể lắng Lamella lắp 80 tấm nghiêng góc θ = 60° so với phương ngang, mỗi tấm có diện tích 2,0 m². Tổng diện tích lắng hình chiếu bằng hiệu dụng (A_eff = N · A_p · cos θ) là bao nhiêu?",
        "opts": [
          "80 m²",
          "40 m²",
          "138,6 m²",
          "160 m²"
        ],
        "ans": 0,
        "exp": "Theo định luật Hazen: A_eff = 80 × 2,0 × cos(60°) = 80 × 2,0 × 0,5 = 80 m², giúp giảm 60–80% diện tích xây dựng so với bể lắng ngang truyền thống."
      },
      "ch": "ch02"
    },
    {
      "id": "Q106",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An MBBR reactor (V = 100 m³) is filled to 50% volume with Kaldnes-type carriers having protected specific surface area 500 m²/m³. If design BOD SALR = 10 g BOD₅/m²·d, how much BOD₅/day can it treat?",
        "opts": [
          "125 kg BOD₅/d",
          "250 kg BOD₅/d",
          "500 kg BOD₅/d",
          "1,000 kg BOD₅/d"
        ],
        "ans": 1,
        "exp": "Media volume = 100 × 0.50 = 50 m³. Protected surface area = 50 × 500 = 25,000 m². Capacity = 25,000 m² × 10 g/m²·d = 250,000 g/d = 250 kg BOD₅/d."
      },
      "vi": {
        "q": "Bể MBBR thể tích V = 100 m³ đổ 50% thể tích giá thể di động có diện tích bề mặt bảo vệ 500 m²/m³. Với tải trọng bề mặt thiết kế SALR = 10 g BOD₅/m²·ngày, bể xử lý được bao nhiêu kg BOD₅/ngày?",
        "opts": [
          "125 kg BOD₅/ngày",
          "250 kg BOD₅/ngày",
          "500 kg BOD₅/ngày",
          "1.000 kg BOD₅/ngày"
        ],
        "ans": 1,
        "exp": "Thể tích giá thể = 50 m³ ⇒ Tổng diện tích bám sinh học = 50 × 500 = 25.000 m² ⇒ Tải xử lý = 25.000 × 10 / 1.000 = 250 kg BOD₅/ngày."
      },
      "ch": "ch05"
    },
    {
      "id": "Q107",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why is the maximum recommended plastic carrier fill ratio in an MBBR reactor capped at ~60–67% of tank volume?",
        "opts": [
          "Carriers degrade chemically above 67% fill",
          "Air diffusers fail to aerate above 20% media fill",
          "Carriers jam, causing dead zones and screen blinding",
          "Structural floor loading limits fill to 67% volume"
        ],
        "ans": 2,
        "exp": "MBBR carriers rely on continuous rolling turbulence to renew mass transfer and slough excess biofilm; exceeding ~67% fill jams media into a packed bed, creating dead zones, biofilm sloughing problems, screen blinding, and headloss spikes."
      },
      "vi": {
        "q": "Vì sao tỷ lệ đổ giá thể nhựa di động trong bể MBBR không nên vượt quá ~60–67% thể tích bể?",
        "opts": [
          "Giá thể nhựa bị phân hủy hóa học khi vượt 67%",
          "Đĩa phân phối khí không sục nổi khi vượt 20%",
          "Giá thể kẹt cứng gây vùng chết và bít lưới chắn",
          "Tải trọng kết cấu bản đáy khống chế ở mức 67%"
        ],
        "ans": 2,
        "exp": "Giá thể MBBR cần không gian đảo trộn xoáy liên tục để khuếch tán oxy và tự bong lớp màng sinh học già; tỷ lệ đổ > 67% khiến giá thể kẹt cứng thành lớp đệm tĩnh, tạo vùng chết thiếu oxy, gây bít lưới chắn và tăng vọt tổn thất áp qua lưới."
      },
      "ch": "ch05"
    },
    {
      "id": "Q108",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a plant Hydraulic Grade Line (HGL) profile, why must hydraulic losses be calculated BACKWARDS starting from the receiving-water peak flood level?",
        "opts": [
          "Open-channel gravity flow runs uphill at peak flow",
          "Upstream pump head is unaffected by outfall elevation",
          "Reverse calculation reduces drawing and survey iterations",
          "Tailwater sets the exit datum so upstream tanks avoid flooding"
        ],
        "ans": 3,
        "exp": "In open-channel gravity hydraulics, control begins at the fixed downstream tailwater (peak receiving-water flood elevation). Summing every weir, pipe, and screen headloss upstream sets each tank's water surface and top-of-wall elevation so units never back up or flood."
      },
      "vi": {
        "q": "Khi tính toán trắc dọc thủy lực (HGL) của nhà máy XLNT, vì sao phải tính NGƯỢC từ mực nước lũ cực đại nguồn tiếp nhận ở đầu ra đi ngược về đầu vào?",
        "opts": [
          "Dòng tự chảy hở truyền áp lực từ thượng lưu xuống",
          "Cột áp bơm đầu vào không phụ thuộc cao độ xả thải",
          "Tính ngược giúp rút gọn khối lượng hồ sơ bản vẽ",
          "Mực nước đầu ra là mốc biên để tính cao độ tránh ngập"
        ],
        "ans": 3,
        "exp": "Trong dòng chảy tự chảy hở, mực nước lũ cực đại nguồn tiếp nhận ở đầu ra là mốc biên khống chế cố định; cộng dồn tổn thất qua từng máng tràn, đường ống và song chắn rác ngược lên thượng lưu giúp xác định chính xác cao độ từng bể để không bao giờ bị ngập hay dềnh ngược."
      },
      "ch": "ch09"
    },
    {
      "id": "Q109",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "A cooling tower evaporates E = 120 m³/d using reclaimed makeup water with SiO₂ = 25 mg/L. To keep basin silica ≤ 150 mg/L (ASHRAE/CTI), what is the max Cycles of Concentration (CoC) and minimum blowdown B?",
        "opts": [
          "CoC = 6.0 · Blowdown = 24.0 m³/d",
          "CoC = 4.0 · Blowdown = 40 m³/d",
          "CoC = 6.0 · Blowdown = 20.0 m³/d",
          "CoC = 10.0 · Blowdown = 13.3 m³/d"
        ],
        "ans": 0,
        "exp": "Max CoC = 150 / 25 = 6.0. Blowdown B = E / (CoC − 1) = 120 / (6 − 1) = 120 / 5 = 24.0 m³/d (classic exam trap: dividing by CoC instead of CoC − 1 gives 20!)."
      },
      "vi": {
        "q": "Tháp giải nhiệt bay hơi E = 120 m³/ngày dùng nước bù tái sử dụng có SiO₂ = 25 mg/L. Để giữ SiO₂ trong bể ≤ 150 mg/L, số chu kỳ cô đặc cực đại (CoC) và lưu lượng xả đáy tối thiểu (B) là bao nhiêu?",
        "opts": [
          "CoC = 6,0 · Xả đáy = 24,0 m³/ngày",
          "CoC = 4,0 · Xả đáy = 40 m³/ngày",
          "CoC = 6,0 · Xả đáy = 20,0 m³/ngày",
          "CoC = 10,0 · Xả đáy = 13,3 m³/ngày"
        ],
        "ans": 0,
        "exp": "CoC_max = 150 / 25 = 6,0 ⇒ Xả đáy B = E / (CoC − 1) = 120 / (6 − 1) = 24,0 m³/ngày (bẫy hay sai: chia cho CoC thay vì CoC − 1!)."
      },
      "ch": "ch07"
    },
    {
      "id": "Q110",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In industrial electroplating wastewater, what two-stage pH / ORP sequence completely reduces toxic Cr(VI) to Cr(III) and precipitates Cr(OH)₃?",
        "opts": [
          "Raise directly to pH 11.0 with hydrated lime",
          "Reduce at pH 2.0–2.5, then precipitate at pH 8.5–9.0",
          "Aerate at pH 7.0, then clarify with alum coagulant",
          "Filter directly through sand, then adjust to pH 6.0"
        ],
        "ans": 1,
        "exp": "Cr(VI) cannot precipitate as a hydroxide. Stage 1 acidifies to pH 2.0–2.5 and doses NaHSO₃/Na₂S₂O₅ at ORP +200 to +250 mV (20–30 min) to reduce Cr(VI) to Cr(III); Stage 2 raises pH to 8.5–9.0 where Cr(OH)₃ solubility is minimum (avoid pH > 10.5 or amphoteric Cr(OH)₃ redissolves)."
      },
      "vi": {
        "q": "Trong xử lý nước thải xi mạ chứa Crom 6 độc hại Cr(VI), quy trình 2 bước pH và ORP chuẩn để khử sang Cr(III) và kết tủa Cr(OH)₃ là gì?",
        "opts": [
          "Nâng thẳng pH lên 11,0 bằng sữa vôi để kết tủa",
          "Khử ở pH 2,0–2,5 rồi kết tủa ở pH 8,5–9,0",
          "Sục khí ở pH 7,0 rồi keo tụ bằng phèn nhôm",
          "Lọc trực tiếp qua cát rồi trung hòa về pH 6,0"
        ],
        "ans": 1,
        "exp": "Cr(VI) không tự kết tủa dạng hydroxit nên bắt buộc thực hiện 2 bước: (1) hạ pH về 2,0–2,5 và châm chất khử NaHSO₃/Na₂S₂O₅ giữ ORP +200 đến +250 mV (20–30 phút) để khử sang Cr(III); (2) nâng pH lên 8,5–9,0 để kết tủa Cr(OH)₃ (tránh pH > 10,5 làm tan ngược hydroxit lưỡng tính)."
      },
      "ch": "ch03"
    },
    {
      "id": "Q111",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In Fenton's Advanced Oxidation Process (Fe²⁺ + H₂O₂ → •OH) for recalcitrant dye or leachate wastewater, why must pH be strictly controlled near 3.0–3.5?",
        "opts": [
          "Catalytic iron dissolves only at pH above 9.0",
          "Hydrogen peroxide decomposes rapidly below pH 7.0",
          "Iron stays soluble to maximize hydroxyl radical yield",
          "Acidic pH volatilizes refractory heavy metals directly"
        ],
        "ans": 2,
        "exp": "Fenton peaks sharply at pH 2.8–3.5 where catalytic Fe²⁺/Fe³⁺ remains soluble and maximizes •OH radical yield: above pH 4–5 iron precipitates as Fe(OH)₃ sludge and H₂O₂ decomposes wastefully; below pH 2.0 excess H⁺ scavenges •OH radicals."
      },
      "vi": {
        "q": "Trong phản ứng oxy hóa nâng cao Fenton (Fe²⁺ + H₂O₂ → gốc tự do •OH) xử lý nước rỉ rác/dệt nhuộm, vì sao pH phải kiểm soát chặt quanh 3,0–3,5?",
        "opts": [
          "Sắt xúc tác chỉ tan hoàn toàn ở pH trên 9,0",
          "H₂O₂ tự phân hủy nhanh khi pH hạ xuống dưới 7,0",
          "Sắt giữ dạng tan giúp tối ưu hiệu suất sinh gốc •OH",
          "Môi trường pH 3 làm bay hơi trực tiếp kim loại nặng"
        ],
        "ans": 2,
        "exp": "Phản ứng Fenton đạt cực đại trong cửa sổ hẹp pH 2,8–3,5 vì sắt xúc tác duy trì dạng hòa tan Fe²⁺/Fe³⁺ cho hiệu suất sinh gốc •OH cao nhất. Nếu pH > 4–5 sắt kết tủa thành bùn Fe(OH)₃ và H₂O₂ phân hủy vô ích; còn pH < 2,0 thì ion H⁺ dư sẽ dập tắt gốc •OH."
      },
      "ch": "ch03"
    },
    {
      "id": "Q112",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In UV-C (254 nm) wastewater disinfection, how does a drop in UV Transmittance (UVT) from 65% to 45% (due to color/humics or TSS) affect design?",
        "opts": [
          "Lamp power demand falls with lower transmittance",
          "Lower UVT causes UV-C lamps to generate THM byproducts",
          "Transmittance changes do not alter target UV dose",
          "Exponential attenuation requires more lamps or filtration"
        ],
        "ans": 3,
        "exp": "By the Beer-Lambert law, UV-C intensity attenuates exponentially as UVT drops and suspended particles shield pathogens, forcing far more lamps or upstream filtration/GAC to hit target mJ/cm² dose. Always verify TSS (< 10–15 mg/L) and UVT (typically ≥ 55–65%)."
      },
      "vi": {
        "q": "Trong khử trùng bằng tia cực tím UV-C (254 nm), việc độ truyền qua UVT giảm từ 65% xuống 45% (do nước có màu/TSS cao) tác động thế nào đến thiết kế?",
        "opts": [
          "Công suất điện của giàn đèn UV giảm đáng kể",
          "UVT thấp làm đèn UV sinh ra sản phẩm phụ THM",
          "Độ truyền qua UVT không ảnh hưởng liều khử trùng",
          "Tia UV suy giảm hàm mũ, cần thêm đèn hoặc lọc tinh"
        ],
        "ans": 3,
        "exp": "Theo định luật Beer-Lambert, tia UV suy giảm theo hàm mũ khi UVT giảm (cùng hiện tượng cặn TSS che chắn vi khuẩn), buộc phải tăng mạnh số bóng đèn UV hoặc bổ sung lọc tinh/than hoạt tính phía trước để đạt liều mJ/cm². Thiết kế luôn kiểm soát TSS < 10–15 mg/L và UVT ≥ 55–65%."
      },
      "ch": "ch08"
    },
    {
      "id": "Q113",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In Reverse Osmosis (RO) design, what does a positive Langelier Saturation Index (LSI > +0.5) in the reject brine stream warn the engineer?",
        "opts": [
          "Supersaturated CaCO₃ will scale tail-end RO membranes",
          "Brine is highly corrosive to stainless-steel vessels",
          "System permeate recovery is set too low for operation",
          "Feedwater contains negligible calcium hardness ions"
        ],
        "ans": 0,
        "exp": "Positive LSI (> +0.5) warns that reject brine is supersaturated with CaCO₃ (amplified by the concentration factor) and will rapidly form hard scale on tail-end RO elements unless controlled with phosphonate antiscalants, softening, or acid pH adjustment."
      },
      "vi": {
        "q": "Trong thiết kế hệ thống màng RO, chỉ số bão hòa Langelier dương (LSI > +0,5) ở dòng cô đặc (Brine) cảnh báo nguy cơ gì?",
        "opts": [
          "Quá bão hòa CaCO₃ gây đóng cáu cặn màng RO cuối dãy",
          "Nước có tính ăn mòn mạnh vỏ áp lực và đường ống",
          "Tỷ lệ thu hồi nước thấm RO đang đặt quá thấp",
          "Nước cấp không chứa độ cứng canxi và độ kiềm"
        ],
        "ans": 0,
        "exp": "LSI dương (> +0,5) cảnh báo nước dòng cô đặc (brine) đã quá bão hòa CaCO₃ (khuếch đại mạnh do hệ số cô đặc CF) và sẽ nhanh chóng đóng cáu cặn cứng làm tắc các màng RO ở phần đuôi nếu không châm chất chống cáu cặn (antiscalant), làm mềm hoặc chỉnh pH bằng axit."
      },
      "ch": "ch07"
    },
    {
      "id": "Q114",
      "tier": "t4",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why do anaerobic digester centrate pipelines in EBPR (Bio-P) plants frequently clog rock-solid with white crystalline Struvite (MgNH₄PO₄·6H₂O)?",
        "opts": [
          "Abrasive grit carries over from the centrifuge bowl",
          "CO₂ degassing raises pH and precipitates struvite scale",
          "Excess polymer solidifies inside discharge piping",
          "Residual chlorine oxidizes steel walls into hard scale"
        ],
        "ans": 1,
        "exp": "Digested EBPR sludge releases high Mg²⁺, NH₄⁺, and PO₄³⁻; when turbulence at elbows and pumps strips dissolved CO₂, pH climbs above 7.5–8.0 and hard crystalline struvite (MgNH₄PO₄·6H₂O) scales pipe walls and pump volutes — controlled via FeCl₃ dosing or struvite recovery reactors."
      },
      "vi": {
        "q": "Vì sao đường ống dẫn nước tách bùn sau bể phân hủy kỵ khí ở các nhà máy khử Photpho sinh học hay bị đóng cặn cứng như đá bởi khoáng Struvite (MgNH₄PO₄·6H₂O)?",
        "opts": [
          "Cát mài mòn từ bể phân hủy lọt qua máy ly tâm",
          "Thoát khí CO₂ làm tăng pH gây kết tinh khoáng struvite",
          "Polymer keo tụ bị đông cứng bám dày trong đường ống",
          "Clo dư phản ứng ăn mòn thành ống thép tạo cặn cứng"
        ],
        "ans": 1,
        "exp": "Bùn Bio-P khi phân hủy kỵ khí giải phóng nồng độ cao Mg²⁺, NH₄⁺ và PO₄³⁻; khi dòng nước tách bùn đi qua khuỷu ống/bơm bị xáo trộn thoát khí CO₂ làm pH tăng lên > 7,5–8,0, khoáng Struvite (MgNH₄PO₄·6H₂O) kết tinh cứng bám chặt thành ống. Kiểm soát bằng châm FeCl₃ hoặc thiết bị thu hồi Struvite."
      },
      "ch": "ch06"
    },
    {
      "id": "Q115",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In an aeration system design, a basin requires AOTR (Actual O₂ Transfer Rate) = 50 kg O₂/h. If field ratio AOTR/SOTR = 0.50 (accounting for α, β, T, DO), what clean-water SOTR must the diffuser & blower system be sized for?",
        "opts": [
          "25 kg O₂/h",
          "50 kg O₂/h",
          "100 kg O₂/h",
          "200 kg O₂/h"
        ],
        "ans": 2,
        "exp": "SOTR = AOTR / (AOTR/SOTR) = 50 / 0.50 = 100 kg O₂/h! Sizing blowers directly on AOTR without converting to standard clean-water SOTR undersizes aeration by ~2×!"
      },
      "vi": {
        "q": "Bể hiếu khí cần tốc độ cung cấp oxy thực tế AOTR = 50 kg O₂/h. Biết tỷ lệ quy đổi thực tế/tiêu chuẩn AOTR/SOTR = 0,50 (đã tính α, β, nhiệt độ, DO), hệ đĩa khí và máy thổi khí phải chọn theo SOTR nước sạch bằng bao nhiêu?",
        "opts": [
          "25 kg O₂/h",
          "50 kg O₂/h",
          "100 kg O₂/h",
          "200 kg O₂/h"
        ],
        "ans": 2,
        "exp": "SOTR = AOTR / 0,50 = 100 kg O₂/h! Chọn máy thổi khí trực tiếp bằng AOTR mà quên quy đổi sang SOTR nước sạch sẽ làm thiếu công suất sục khí tới 2 lần!"
      },
      "ch": "ch04"
    },
    {
      "id": "Q116",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In Granular Activated Carbon (GAC) adsorption for PFAS or trace organics removal, what is the standard Empty Bed Contact Time (EBCT = V_bed / Q) design range?",
        "opts": [
          "10–30 seconds",
          "24 hours",
          "4–8 hours",
          "10–20 minutes"
        ],
        "ans": 3,
        "exp": "GAC pressure vessels for drinking water / advanced reuse (PFAS, micropollutants) are sized for 10–20 min EBCT (typically 10 min per vessel in lead-lag pair) to achieve sharp mass-transfer zones."
      },
      "vi": {
        "q": "Trong thiết kế cột hấp phụ than hoạt tính dạng hạt (GAC) xử lý chất hữu cơ vết hoặc màu/PFAS, thời gian tiếp xúc lớp rỗng chuẩn (EBCT = V_than / Q) thường chọn trong khoảng nào?",
        "opts": [
          "10–30 giây",
          "24 giờ",
          "4–8 giờ",
          "10–20 phút"
        ],
        "ans": 3,
        "exp": "Cột lọc áp lực GAC thường thiết kế EBCT từ 10–20 phút (thường mắc nối tiếp 2 cột Lead-Lag để tận dụng triệt để dung lượng hấp phụ trước khi thay than)."
      },
      "ch": "ch03"
    },
    {
      "id": "Q117",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a pump station wet well, why are variable-speed pumps or staggered lead/lag float levels designed with a minimum active storage volume between Pump-ON and Pump-OFF (V_min = Q_p · T_min / 4)?",
        "opts": [
          "To limit motor starts per hour and prevent overheating",
          "To maximize wet-well depth for flow equalization",
          "To promote H₂S stripping before pump discharge",
          "To eliminate check valves on pump discharge headers"
        ],
        "ans": 0,
        "exp": "Maximum pump cycling occurs at Q_in = 0.5 × Q_pump, yielding cycle time T = 4V / Q_p. Sizing V ≥ Q_p · T_min / 4 caps motor starts (typically ≤ 6–10 starts/h) so inrush current does not overheat submersible motors, while keeping retention time short (< 20–30 min) to limit H₂S generation."
      },
      "vi": {
        "q": "Trong thiết kế hầm bơm nước thải, vì sao phải tính thể tích điều hòa hữu ích tối thiểu giữa mực mở bơm và tắt bơm theo công thức V_min = Q_bơm · T_min / 4?",
        "opts": [
          "Để khống chế số lần khởi động tránh cháy động cơ",
          "Để tăng tối đa chiều sâu điều hòa của hầm bơm",
          "Để tăng thời gian lưu giúp phân hủy khí H₂S",
          "Để loại bỏ van một chiều trên ống đẩy bơm"
        ],
        "ans": 0,
        "exp": "Tần suất đóng cắt đạt cực đại khi Q_vào = 0,5 × Q_bơm với chu kỳ T = 4V / Q_bơm. Thiết kế V ≥ Q_bơm · T_min / 4 giúp khống chế số lần khởi động động cơ mỗi giờ (thường ≤ 6–10 lần/h) tránh quá nhiệt do dòng khởi động, đồng thời giữ thời gian lưu ngắn (< 20–30 phút) để hạn chế sinh H₂S."
      },
      "ch": "ch09"
    },
    {
      "id": "Q118",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "When designing an Air Stripping tower for high-strength ammonia wastewater (e.g., landfill leachate, 1,500 mg/L NH₄⁺-N), what pretreatment step is mandatory before the water enters the packed tower?",
        "opts": [
          "Acidify wastewater to pH 3.0–4.0 to dissociate ammonia",
          "Raise wastewater pH to 10.5–11.5 to convert NH₄⁺ to NH₃",
          "Dose sodium hypochlorite to oxidize ammonia before stripping",
          "Chill influent wastewater to 4–8 °C to lower gas solubility"
        ],
        "ans": 1,
        "exp": "Only unionized NH₃ gas can be air-stripped, whereas NH₄⁺ is non-volatile. Raising pH to 10.5–11.5 with NaOH or lime converts > 95% of NH₄⁺ to volatile free NH₃, and an H₂SO₄ acid scrubber captures the exhaust as ammonium sulfate fertilizer instead of polluting the air."
      },
      "vi": {
        "q": "Khi thiết kế tháp tách khí (Air Stripping) khử Amoni nồng độ cao (như nước rỉ rác 1.500 mg/L NH₄⁺-N), bước tiền xử lý bắt buộc trước khi bơm lên tháp là gì?",
        "opts": [
          "Axit hóa nước thải về pH 3,0–4,0 để tách liên kết amoni",
          "Nâng pH nước thải lên 10,5–11,5 để chuyển NH₄⁺ sang NH₃",
          "Châm natri hypoclorit để oxy hóa amoni trước khi vào tháp",
          "Làm lạnh nước thải xuống 4–8 °C để tăng tốc độ bay hơi"
        ],
        "ans": 1,
        "exp": "Ion NH₄⁺ không bay hơi được; chỉ khí NH₃ tự do mới tách được bằng dòng khí thổi. Bắt buộc nâng pH lên 10,5–11,5 (bằng NaOH hoặc vôi) để > 95% amoni chuyển sang NH₃, đồng thời dẫn khí xả qua tháp hấp thụ H₂SO₄ thu hồi amoni sunfat và tránh phát tán mùi độc ra không khí."
      },
      "ch": "ch03"
    },
    {
      "id": "Q119",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "When designing a gravity-fed SBR decant system for a 2,000 m³/d plant with 2 basins running 4 cycles/day each (8 decants/day, 45 min decant each), what is the required peak hydraulic flow capacity of the downstream disinfection/filtration unit?",
        "opts": [
          "83 m³/h",
          "250 m³/h",
          "333 m³/h",
          "1,000 m³/h"
        ],
        "ans": 2,
        "exp": "Each decant discharges 2,000 / 8 = 250 m³ in 0.75 h, giving a peak decant flow of 250 / 0.75 = 333.3 m³/h (4× the 83.3 m³/h average flow). Always install a post-SBR equalization/buffer tank ahead of downstream filtration or UV disinfection."
      },
      "vi": {
        "q": "Nhà máy SBR công suất 2.000 m³/ngày gồm 2 bể chạy 4 chu kỳ/ngày mỗi bể (tổng 8 lần rút nước/ngày, mỗi lần rút trong 45 phút). Lưu lượng xả đỉnh đi xuống cụm lọc/khử trùng phía sau là bao nhiêu?",
        "opts": [
          "83 m³/h",
          "250 m³/h",
          "333 m³/h",
          "1.000 m³/h"
        ],
        "ans": 2,
        "exp": "Mỗi lần rút xả 2.000 / 8 = 250 m³ chỉ trong 0,75 giờ ⇒ Q_đỉnh = 250 / 0,75 = 333,3 m³/h (gấp 4 lần Q_tb = 83,3 m³/h). Do đó sau SBR luôn cần bể trung gian điều hòa trước cụm lọc tinh/UV."
      },
      "ch": "ch05"
    },
    {
      "id": "Q120",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In a wastewater treatment plant's concrete basin design (ACI 350 / EN 1992-3 liquid-retaining structures), why are crack widths limited far more strictly (≤ 0.1–0.2 mm) than in ordinary dry buildings?",
        "opts": [
          "To prevent thermal expansion cracking during seasonal water swings",
          "To satisfy hydrostatic shear resistance without using joint waterstops",
          "To reduce required concrete cover thickness and reinforcing steel ratio",
          "To ensure watertightness and stop sulfate, chloride, and H₂S rebar corrosion"
        ],
        "ans": 3,
        "exp": "Liquid-retaining concrete standards (ACI 350 / BS EN 1992-3) enforce ≤ 0.1–0.2 mm crack limits to maintain watertightness and prevent aggressive sewage sulfates, chlorides, and H₂S from reaching and corroding steel rebar, paired with low steel working stress, thicker concrete cover (≥ 50 mm), and joint waterstops for 40–50 year durability."
      },
      "vi": {
        "q": "Trong thiết kế kết cấu bể chứa nước thải BTCT (theo TCVN / ACI 350 / EN 1992-3), vì sao bề rộng khe nứt bị khống chế chặt hơn nhiều (≤ 0,1–0,2 mm) so với nhà dân dụng khô?",
        "opts": [
          "Hạn chế nứt do giãn nở nhiệt khi nhiệt độ nước thải thay đổi theo mùa",
          "Đáp ứng khả năng chịu cắt thủy tĩnh mà không cần đặt băng cản nước ở mạch ngừng",
          "Giảm chiều dày lớp bê tông bảo vệ và cắt giảm hàm lượng cốt thép chịu lực",
          "Đảm bảo chống thấm và ngăn sunfat, clorua, H₂S xâm thực ăn mòn cốt thép"
        ],
        "ans": 3,
        "exp": "Kết cấu chứa chất lỏng xâm thực (TCVN / ACI 350 / BS EN 1992-3) đòi hỏi khống chế khe nứt ≤ 0,1–0,2 mm để ngăn rò rỉ nước thải và chặn ion sunfat, clorua, H₂S thấm vào ăn mòn cốt thép; đi kèm ứng suất thép thấp, lớp bê tông bảo vệ dày (≥ 50 mm), băng cản nước waterstop và xi măng bền sunfat cho tuổi thọ 40–50 năm."
      },
      "ch": "ch10"
    },
    {
      "id": "Q121",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In Monod microbial growth kinetics (μ = μ_max · S / (K_s + S)), what does the half-velocity constant K_s physically represent?",
        "opts": [
          "Substrate concentration S at which specific growth rate μ = 0.5 μ_max",
          "Hydraulic detention time needed to remove 50% of influent BOD₅",
          "Maximum substrate concentration before microbial inhibition occurs",
          "Endogenous decay coefficient describing biomass loss without food"
        ],
        "ans": 0,
        "exp": "Setting S = K_s in the Monod equation gives μ = μ_max · K_s / (K_s + K_s) = 0.5 · μ_max. Physically, K_s measures substrate affinity: organisms with a lower K_s (such as many filamentous bacteria) grow faster under low-substrate, famine conditions."
      },
      "vi": {
        "q": "Trong phương trình động học sinh trưởng vi sinh vật Monod (μ = μ_max · S / (K_s + S)), hằng số bán vận tốc K_s mang ý nghĩa vật lý gì?",
        "opts": [
          "Nồng độ cơ chất S tại đó tốc độ sinh trưởng riêng μ = 0,5 μ_max",
          "Thời gian lưu nước cần thiết để loại bỏ 50% nồng độ BOD₅ đầu vào",
          "Nồng độ cơ chất tối đa trước khi xảy ra ức chế sinh trưởng vi sinh",
          "Hệ số phân hủy nội bào mô tả tốc độ giảm sinh khối khi thiếu cơ chất"
        ],
        "ans": 0,
        "exp": "Khi thay S = K_s vào phương trình Monod, ta có μ = μ_max · K_s / (2 · K_s) = 0,5 · μ_max. K_s phản ánh ái lực với cơ chất: loài có K_s nhỏ hơn (ví dụ nhiều vi khuẩn dạng sợi) bắt mồi hiệu quả hơn và cạnh tranh thắng ở môi trường nghèo cơ chất."
      },
      "ch": "ch04"
    },
    {
      "id": "Q122",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Using the classic first-order carbonaceous BOD kinetic model (BOD_t = BOD_u · (1 − e^(−k·t))) with k = 0.23 d⁻¹ (base e, at 20 °C), roughly what percentage of ultimate carbonaceous BOD (BOD_u) is exerted during the standard 5-day BOD₅ test?",
        "opts": [
          "Approximately 32% (so BOD_u ≈ 3.1 × BOD₅)",
          "Approximately 68% (so BOD_u ≈ 1.46 × BOD₅)",
          "Approximately 50% (so BOD_u ≈ 2.0 × BOD₅)",
          "Approximately 95% (so BOD_u ≈ 1.05 × BOD₅)"
        ],
        "ans": 1,
        "exp": "Substitute k = 0.23 d⁻¹ and t = 5 d: BOD₅ / BOD_u = 1 − e^(−0.23 × 5) = 1 − e^(−1.15) = 1 − 0.3166 = 0.6834 (≈ 68.3%). Thus ultimate CBOD is roughly 1 / 0.6834 ≈ 1.46 × BOD₅ for typical domestic sewage (Metcalf & Eddy 5th Ed.)."
      },
      "vi": {
        "q": "Theo mô hình động học bậc nhất kinh điển của BOD cacbon (BOD_t = BOD_u · (1 − e^(−k·t))) với k = 0,23 ngày⁻¹ (cơ số e, ở 20 °C), phép thử chuẩn 5 ngày (BOD₅) phản ánh xấp xỉ bao nhiêu phần trăm BOD toàn phần (BOD_u)?",
        "opts": [
          "Xấp xỉ 32% (nên BOD_u ≈ 3,1 × BOD₅)",
          "Xấp xỉ 68% (nên BOD_u ≈ 1,46 × BOD₅)",
          "Xấp xỉ 50% (nên BOD_u ≈ 2,0 × BOD₅)",
          "Xấp xỉ 95% (nên BOD_u ≈ 1,05 × BOD₅)"
        ],
        "ans": 1,
        "exp": "Thay k = 0,23 ngày⁻¹ và t = 5 ngày: BOD₅ / BOD_u = 1 − e^(−0,23 × 5) = 1 − e^(−1,15) = 1 − 0,3166 = 0,6834 (≈ 68,3%). Do đó BOD toàn phần giai đoạn cacbon thường lớn gấp khoảng 1 / 0,6834 ≈ 1,46 lần BOD₅ đối với nước thải sinh hoạt."
      },
      "ch": "ch01"
    },
    {
      "id": "Q123",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Based on complete aerobic oxidation of glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; MW = 180 g/mol), what is the Theoretical Oxygen Demand (ThOD) of a 300 mg/L pure glucose solution?",
        "opts": [
          "180 mg/L O₂",
          "240 mg/L O₂",
          "320 mg/L O₂",
          "300 mg/L O₂"
        ],
        "ans": 2,
        "exp": "One mole of glucose (180 g) consumes 6 moles of O₂ (6 × 32 = 192 g), giving a stoichiometric ratio of 192 / 180 = 1.0667 mg O₂ per mg glucose. For 300 mg/L glucose: ThOD = 300 × (192 / 180) = 320.0 mg/L O₂ (used worldwide as the primary COD/BOD lab calibration standard)."
      },
      "vi": {
        "q": "Dựa trên phản ứng oxy hóa hiếu khí hoàn toàn glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; M = 180 g/mol), Nhu cầu Oxy Lý thuyết (ThOD) của dung dịch chứa 300 mg/L glucose tinh khiết là bao nhiêu?",
        "opts": [
          "180 mg/L O₂",
          "240 mg/L O₂",
          "320 mg/L O₂",
          "300 mg/L O₂"
        ],
        "ans": 2,
        "exp": "1 mol glucose (180 g) cần đúng 6 mol O₂ (6 × 32 = 192 g), tương ứng tỷ lệ hóa học 192 / 180 = 1,0667 mg O₂/mg glucose. Với 300 mg/L glucose: ThOD = 300 × (192 / 180) = 320,0 mg/L O₂ (đây chính là cơ sở pha dung dịch chuẩn kiểm tra phép đo COD/BOD trong phòng thí nghiệm)."
      },
      "ch": "ch01"
    },
    {
      "id": "Q124",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "When fresh water in an aeration basin warms from 10 °C in winter to 30 °C in summer (at 1 atm), how does Dissolved Oxygen saturation (C_s) change and why does summer create a severe aeration squeeze?",
        "opts": [
          "C_s rises from ~7.6 to ~11.3 mg/L, reducing summer blower airflow demand",
          "C_s drops below 2.0 mg/L, making aerobic treatment infeasible above 25 °C",
          "C_s stays constant near 9.1 mg/L; only altitude changes oxygen saturation",
          "C_s drops from ~11.3 to ~7.6 mg/L, shrinking DO gradient as respiration rises"
        ],
        "ans": 3,
        "exp": "Gas solubility decreases as water warms (Henry's Law): C_s falls from 11.29 mg/L at 10 °C to 7.56 mg/L at 30 °C (a 33.0% drop). That shrinks the oxygen transfer gradient (C_s − C) at the exact time warmer water accelerates biological oxygen uptake rate (OUR), requiring higher blower airflow."
      },
      "vi": {
        "q": "Khi nước trong bể hiếu khí ấm lên từ 10 °C (mùa đông) lên 30 °C (mùa hè) ở áp suất 1 atm, nồng độ Oxy hòa tan bão hòa (C_s) biến đổi thế nào và vì sao mùa hè thường gây áp lực lớn cho hệ thống thổi khí?",
        "opts": [
          "C_s tăng từ ~7,6 lên ~11,3 mg/L, giúp giảm lưu lượng khí cấp mùa hè",
          "C_s tụt xuống dưới 2,0 mg/L, khiến xử lý hiếu khí không thể chạy trên 25 °C",
          "C_s giữ cố định khoảng 9,1 mg/L; chỉ cao độ mới làm đổi độ bão hòa oxy",
          "C_s giảm từ ~11,3 xuống ~7,6 mg/L, làm hẹp độ chênh oxy khi hô hấp tăng"
        ],
        "ans": 3,
        "exp": "Theo định luật Henry, độ hòa tan của khí oxy giảm khi nhiệt độ nước tăng: C_s hạ từ 11,29 mg/L (10 °C) xuống 7,56 mg/L (30 °C), tức giảm 33,0%. Động lực khuếch tán (C_s − C) co hẹp đúng lúc tốc độ tiêu thụ oxy vi sinh (OUR) tăng mạnh theo nhiệt độ, buộc máy thổi khí phải chạy tải cao hơn."
      },
      "ch": "ch04"
    },
    {
      "id": "Q125",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "In a well-designed municipal primary clarifier (SOR 30–50 m³/m²·d, HRT 1.5–2.5 h), what are the typical removal efficiencies for TSS and BOD₅, and why is BOD₅ removal significantly lower than TSS removal?",
        "opts": [
          "50–70% TSS and 25–40% BOD₅, as settling removes particulate but not soluble BOD",
          "10–20% TSS and 60–75% BOD₅, as dissolved organics settle faster than solids",
          "90–95% TSS and 85–90% BOD₅, as primary basins achieve biological oxidation",
          "50–70% TSS and 0% BOD₅, as settleable suspended solids contain only inert grit"
        ],
        "ans": 0,
        "exp": "Per Metcalf & Eddy (5th Ed.) and WEF MOP 8, typical primary clarifiers remove 50–70% of TSS and 25–40% of BOD₅. Gravity sedimentation captures only settleable particulate BOD, whereas dissolved (soluble) and colloidal BOD pass directly to secondary biological treatment."
      },
      "vi": {
        "q": "Tại một bể lắng sơ cấp (bể lắng đợt 1) đô thị thiết kế chuẩn (tải trọng bề mặt SOR 30–50 m³/m²·ngày, HRT 1,5–2,5 giờ), hiệu suất xử lý TSS và BOD₅ điển hình là bao nhiêu và vì sao hiệu suất khử BOD₅ luôn thấp hơn TSS?",
        "opts": [
          "50–70% TSS và 25–40% BOD₅ do lắng chỉ tách BOD dạng hạt, không tách BOD hòa tan",
          "10–20% TSS và 60–75% BOD₅ do chất hữu cơ hòa tan lắng nhanh hơn cặn lơ lửng",
          "90–95% TSS và 85–90% BOD₅ do bể lắng sơ cấp đã oxy hóa sinh học hoàn toàn",
          "50–70% TSS và 0% BOD₅ do cặn lơ lửng lắng được hoàn toàn là cát vô cơ trơ"
        ],
        "ans": 0,
        "exp": "Theo Metcalf & Eddy (Ấn bản 5) và WEF MOP 8, bể lắng sơ cấp khử trung bình 50–70% TSS và 25–40% BOD₅. Lắng trọng lực chỉ loại bỏ phần BOD gắn với hạt cặn lơ lửng lắng được; phần BOD hòa tan và keo lơ lửng tiếp tục sang công trình sinh học bậc hai."
      },
      "ch": "ch02"
    },
    {
      "id": "Q126",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Under laminar discrete Type I settling (Stokes' Law: v_s = g·(ρ_p − ρ_w)·d² / (18·μ)), if a mineral grit grain's diameter doubles (2×) at constant density and water temperature, how does its terminal settling velocity change?",
        "opts": [
          "It increases by a factor of 2× (doubles)",
          "It increases by a factor of 4× (quadruples)",
          "It increases by a factor of 8× (octuples)",
          "It remains unchanged because density is identical"
        ],
        "ans": 1,
        "exp": "In Stokes' Law, terminal settling velocity v_s is proportional to the square of particle diameter (v_s ∝ d²). Doubling d increases v_s by 2² = 4×. This sharp d² dependence explains why standard grit chambers trap 0.21 mm sand (SG ≈ 2.65) easily while fine silt (< 0.10 mm) escapes downstream."
      },
      "vi": {
        "q": "Theo định luật Stokes cho quá trình lắng rời loại I ở chế độ chảy tầng (v_s = g·(ρ_p − ρ_w)·d² / (18·μ)), nếu đường kính hạt cát tăng gấp đôi (2×) ở cùng tỷ trọng và nhiệt độ nước, vận tốc lắng giới hạn v_s sẽ thay đổi thế nào?",
        "opts": [
          "Tăng gấp 2 lần (tỷ lệ thuận bậc nhất với d)",
          "Tăng gấp 4 lần (v_s ∝ d²)",
          "Tăng gấp 8 lần (tỷ lệ thuận với thể tích hạt d³)",
          "Không đổi vì khối lượng riêng của hạt cát giữ nguyên"
        ],
        "ans": 1,
        "exp": "Trong định luật Stokes, vận tốc lắng v_s tỷ lệ thuận với bình phương đường kính hạt (d²). Khi d tăng 2 lần, v_s tăng 2² = 4 lần. Quy luật này lý giải vì sao bể lắng cát dễ giữ hạt cát ≥ 0,2 mm (tỷ trọng ~2,65) nhưng hạt bùn mịn < 0,1 mm rất dễ bị cuốn trôi sang bể sau."
      },
      "ch": "ch02"
    },
    {
      "id": "Q127",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In chemical coagulation–flocculation design (Metcalf & Eddy), what are the standard velocity gradient (G) and dimensionless Camp number (G·t) targets inside the slow-mix FLOCCULATION basin, and why must G be strictly bounded?",
        "opts": [
          "G = 700–1,000 s⁻¹ and G·t < 1,000, creating high shear to disperse particles",
          "G = 0–5 s⁻¹ and G·t < 10³, allowing flocs to grow solely by Brownian motion",
          "G = 20–75 s⁻¹ and G·t = 10⁴–10⁵, promoting floc collisions without shearing",
          "G = 300–500 s⁻¹ and G·t > 10⁷, keeping precipitated alum fully suspended"
        ],
        "ans": 2,
        "exp": "Velocity gradient G = √(P / (μ·V)) measures mixing intensity. Rapid-mix coagulation uses high G (700–1,000 s⁻¹ for 10–30 s) to disperse coagulant instantly, whereas slow-mix flocculation uses tapered low G (20–75 s⁻¹ for 20–30 min, G·t ≈ 10⁴–10⁵): too low stalls collisions, and too high shears fragile flocs."
      },
      "vi": {
        "q": "Trong thiết kế keo tụ – tạo bông hóa lý (Metcalf & Eddy), dải giá trị chuẩn của gradient vận tốc G và chuẩn số không thứ nguyên Camp (G·t) tại bể TẠO BÔNG (khuấy chậm) là bao nhiêu và vì sao cần khống chế chặt giá trị G?",
        "opts": [
          "G = 700–1.000 s⁻¹ và G·t < 1.000, tạo lực cắt lớn để phân tán hạt cặn",
          "G = 0–5 s⁻¹ và G·t < 10³, để bông cặn tự kết tụ hoàn toàn nhờ chuyển động Brown",
          "G = 20–75 s⁻¹ và G·t = 10⁴–10⁵, tạo va chạm kết bông mà không phá vỡ bông",
          "G = 300–500 s⁻¹ và G·t > 10⁷, giữ bông phèn kết tủa luôn ở trạng thái lơ lửng"
        ],
        "ans": 2,
        "exp": "Gradient vận tốc G = √(P / (μ·V)) biểu thị cường độ khuấy. Bể khuấy nhanh keo tụ cần G lớn (700–1.000 s⁻¹ trong 10–30 giây) để phân tán phèn tức thì; ngược lại bể tạo bông khuấy chậm giảm dần G từ ~60 xuống 20 s⁻¹ (20–30 phút, G·t ≈ 10⁴–10⁵): G quá nhỏ bông khó chạm nhau, G quá lớn sẽ đánh vỡ bông cặn."
      },
      "ch": "ch03"
    },
    {
      "id": "Q128",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In the four sequential stages of anaerobic digestion (Hydrolysis → Acidogenesis → Acetogenesis → Methanogenesis) treating particulate municipal sludge, which stage is typically rate-limiting and which microbial group is most sensitive to low pH (< 6.6) and VFA buildup?",
        "opts": [
          "Acidogenesis is rate-limiting; hydrolytic bacteria are most pH/VFA-sensitive",
          "Methanogenesis is rate-limiting; acidogens are most sensitive below pH 7.0",
          "Acetogenesis is rate-limiting; hydrolytic fungi are slowest and most sensitive",
          "Hydrolysis is rate-limiting; strict-anaerobic methanogens are most pH/VFA-sensitive"
        ],
        "ans": 3,
        "exp": "Extracellular enzymatic breakdown of insoluble proteins, lipids, and cellulose (Hydrolysis) limits overall speed on particulate municipal sludge. Meanwhile, strict-anaerobic methanogens (converting acetate and H₂/CO₂ to CH₄) grow very slowly and are inhibited first when fast-growing acidogens flood the reactor with volatile fatty acids (VFAs) and depress pH below 6.6."
      },
      "vi": {
        "q": "Trong 4 giai đoạn nối tiếp của quá trình phân hủy kỵ khí bùn (Thủy phân → Axit hóa → Axetat hóa → Metan hóa) xử lý bùn thải đô thị giàu cặn rắn, giai đoạn nào thường giới hạn tốc độ chung và nhóm vi sinh nào nhạy cảm nhất khi pH giảm (< 6,6) và tích tụ VFA?",
        "opts": [
          "Axit hóa giới hạn tốc độ; vi khuẩn thủy phân nhạy cảm nhất với sốc pH/VFA",
          "Metan hóa giới hạn tốc độ; vi khuẩn axit hóa bị ức chế đầu tiên dưới pH 7,0",
          "Axetat hóa giới hạn tốc độ; nấm thủy phân sinh trưởng chậm và nhạy cảm nhất",
          "Thủy phân giới hạn tốc độ; cổ khuẩn metan hóa nhạy cảm nhất với sốc pH/VFA"
        ],
        "ans": 3,
        "exp": "Với bùn giàu cặn lơ lửng (protein, lipid, xenlulo), quá trình tiết enzyme ngoại bào phá vỡ chất rắn không tan (Thủy phân) quyết định tốc độ chung. Trong khi đó, nhóm cổ khuẩn Metan hóa kỵ khí bắt buộc (chuyển axetat và H₂/CO₂ thành CH₄) sinh trưởng rất chậm và ngừng hoạt động đầu tiên khi nhóm axit hóa tạo quá nhiều VFA làm pH tụt dưới 6,6."
      },
      "ch": "ch06"
    },
    {
      "id": "Q129",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How does a Sequencing Batch Reactor (SBR) eliminate the need for a separate secondary clarifier and RAS pump station, and what does its Volume Exchange Ratio (VER) represent?",
        "opts": [
          "Reaction and settling alternate in one basin; VER is the decanted volume fraction",
          "Mixed liquor exits without settling; VER is the fraction of sludge wasted daily",
          "Submerged membranes replace settling; VER is the air-to-wastewater volume ratio",
          "Rotating baffles separate flow zones; VER is the primary recycle flow ratio"
        ],
        "ans": 0,
        "exp": "Unlike continuous-flow CAS (where aeration and settling are separated in space across two tanks with RAS pumping), an SBR separates Fill, React, Settle, Decant, and Idle in time inside one vessel. VER = ΔV / V_TWL = (TWL − BWL) / TWL typically ranges from 25% to 40% to keep a safe clear-water buffer above the settled sludge blanket."
      },
      "vi": {
        "q": "Vì sao bể xử lý sinh học theo mẻ SBR không cần xây bể lắng thứ cấp riêng và trạm bơm tuần hoàn bùn RAS, đồng thời Tỷ lệ trao đổi thể tích (VER) biểu thị điều gì?",
        "opts": [
          "Phản ứng và lắng luân phiên trong cùng bể; VER là tỷ lệ thể tích rút mỗi mẻ",
          "Xả thẳng hỗn hợp bùn không qua lắng; VER là tỷ lệ bùn dư xả thải mỗi ngày",
          "Lắp màng lọc chìm thay bể lắng; VER là tỷ lệ thể tích khí trên nước thải",
          "Vách ngăn quay tách các vùng chảy; VER là tỷ lệ tuần hoàn về bể lắng sơ cấp"
        ],
        "ans": 0,
        "exp": "Khác với bùn hoạt tính dòng chảy liên tục (tách riêng bể hiếu khí và bể lắng 2 theo không gian, cần bơm RAS), SBR thực hiện tuần tự 5 pha Fill–React–Settle–Decant–Idle theo thời gian trong một bể duy nhất. Tỷ lệ trao đổi thể tích VER = ΔV / V_TWL = (TWL − BWL) / TWL thường chọn 25–40% để giữ lớp nước đệm an toàn tránh hút cuốn bùn đáy."
      },
      "ch": "ch05"
    },
    {
      "id": "Q130",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Using the practical Reverse Osmosis (RO) osmotic pressure rule of thumb (~0.75 bar or ~11 psi per 1,000 mg/L NaCl TDS at 25 °C), approximately what is the osmotic pressure of brackish reclaimed water (2,000 mg/L TDS) vs. seawater (35,000 mg/L TDS), and why does this govern feed pump design?",
        "opts": [
          "~26 bar vs. ~1.5 bar; fresher water needs higher pressure due to lower conductivity",
          "~1.5 bar vs. ~26 bar; feed pressure must exceed brine osmotic pressure for positive NDP",
          "~1.0 bar for both; osmotic pressure depends on temperature rather than salinity",
          "~15 bar vs. ~350 bar; high salinity prevents RO operation on seawater streams"
        ],
        "ans": 1,
        "exp": "By van 't Hoff's law (π = i·M·R·T), ~1,000 mg/L NaCl exerts ~0.75 bar osmotic pressure. Thus 2,000 mg/L brackish reuse water has π ≈ 1.5 bar (typical feed pressure 10–15 bar), whereas 35,000 mg/L seawater has π ≈ 26.3 bar (exceeding 50 bar in 50%-recovery brine). Applied feed pressure must overcome average brine osmotic pressure plus hydraulic headloss to keep Net Driving Pressure (NDP) positive (55–70 bar for seawater)."
      },
      "vi": {
        "q": "Áp dụng quy tắc thực hành áp suất thẩm thấu màng RO (~0,75 bar cho mỗi 1.000 mg/L muối NaCl TDS ở 25 °C), áp suất thẩm thấu của nước tái sử dụng lợ nhẹ (2.000 mg/L TDS) so với nước biển (35.000 mg/L TDS) xấp xỉ bao nhiêu và vì sao yếu tố này quyết định bơm cao áp?",
        "opts": [
          "~26 bar so với ~1,5 bar; nước ít muối cần áp suất cao hơn do độ dẫn điện thấp",
          "~1,5 bar so với ~26 bar; áp suất bơm phải thắng áp suất thẩm thấu để NDP dương",
          "Cả hai đều ~1,0 bar; áp suất thẩm thấu chỉ phụ thuộc nhiệt độ, không phụ thuộc muối",
          "~15 bar so với ~350 bar; độ mặn cao khiến màng RO không thể xử lý nước biển"
        ],
        "ans": 1,
        "exp": "Theo định luật van 't Hoff (π = i·M·R·T), mỗi 1.000 mg/L NaCl tạo ~0,75 bar áp suất thẩm thấu. Nước tái sử dụng 2.000 mg/L TDS có π ≈ 1,5 bar (bơm RO chạy ~10–15 bar), còn nước biển 35.000 mg/L có π ≈ 26,3 bar (vùng nước muối đậm đặc ở thu hồi 50% vượt 50 bar). Áp suất bơm cấp phải vượt áp suất thẩm thấu trung bình cộng tổn thất áp để duy trì áp suất dẫn động ròng NDP dương (55–70 bar cho nước biển)."
      },
      "ch": "ch07"
    },
    {
      "id": "Q131",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA 40 CFR Part 136 and APHA Standard Methods, which group of wastewater parameters MUST ALWAYS be collected as a GRAB sample rather than a 24-hour refrigerated composite sample?",
        "opts": [
          "BOD₅, COD, total suspended solids (TSS), and total phosphorus (TP)",
          "Total Kjeldahl nitrogen (TKN), nitrate (NO₃⁻-N), and total dissolved solids",
          "pH, dissolved oxygen (DO), chlorine residual, FOG, and E. coli",
          "Total recoverable heavy metals including copper, zinc, and nickel"
        ],
        "ans": 2,
        "exp": "Parameters that rapidly shift, volatilize, react, adhere to autosampler tubing, or multiply/die off — specifically pH, DO, temperature, total chlorine residual, oil & grease (FOG), sulfide, VOCs, and E. coli / fecal coliform — cannot be composited over 24 hours and must be collected as discrete grab samples (with pH, DO, and Cl₂ analyzed immediately on site)."
      },
      "vi": {
        "q": "Theo quy định kỹ thuật lấy mẫu quan trắc nước thải (US EPA 40 CFR 136 / APHA Standard Methods / TCVN 6663), nhóm thông số nào BẮT BUỘC phải lấy MẪU ĐƠN (grab sample) mà tuyệt đối không được lấy mẫu tổ hợp 24 giờ?",
        "opts": [
          "BOD₅, COD, tổng chất rắn lơ lửng (TSS) và tổng phốt pho (TP)",
          "Tổng nitơ Kjeldahl (TKN), nitrat (NO₃⁻-N) và tổng chất rắn hòa tan",
          "pH, oxy hòa tan (DO), clo dư, dầu mỡ (FOG) và E. coli",
          "Các kim loại nặng tổng như đồng (Cu), kẽm (Zn) và niken (Ni)"
        ],
        "ans": 2,
        "exp": "Các chỉ tiêu dễ biến đổi tức thời, bay hơi, phản ứng hóa học, bám dính thành ống lấy mẫu tự động hoặc sinh sôi/chết đi theo thời gian — gồm pH, DO, nhiệt độ, Clo dư tổng, dầu mỡ (FOG), sunfua, VOC và Coliform/E. coli — bắt buộc lấy mẫu đơn (riêng pH, DO, Clo dư phải đo ngay tại hiện trường)."
      },
      "ch": "ch10"
    },
    {
      "id": "Q132",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "Two municipal wastewaters both measure pH = 7.2, yet Plant A has 250 mg/L alkalinity (as CaCO₃) while Plant B has only 45 mg/L. What is the fundamental difference between pH and alkalinity?",
        "opts": [
          "pH and alkalinity measure the same property; Plant B's probe is miscalibrated",
          "Alkalinity measures total dissolved salts (TDS), while pH measures total hardness",
          "pH measures carbonate concentration, while alkalinity measures dissolved oxygen",
          "pH measures free H⁺ intensity, while alkalinity measures acid-buffering capacity"
        ],
        "ans": 3,
        "exp": "pH = −log₁₀[H⁺] is an intensity snapshot of instantaneous free hydrogen ions, whereas alkalinity (mg/L as CaCO₃) measures acid-neutralizing buffering capacity (chiefly bicarbonate HCO₃⁻ between pH 6.3 and 8.3). Because nitrification consumes 7.14 mg CaCO₃ per mg NH₄⁺-N oxidized, Plant B (45 mg/L) will suffer a rapid pH crash without supplemental soda ash, lime, or caustic."
      },
      "vi": {
        "q": "Hai dòng nước thải đô thị đều đo được pH = 7,2, nhưng Trạm A có độ kiềm 250 mg/L (tính theo CaCO₃) còn Trạm B chỉ có 45 mg/L. Khác biệt bản chất giữa pH và độ kiềm là gì?",
        "opts": [
          "pH và độ kiềm là một đại lượng; đầu đo pH của Trạm B đã bị sai lệch hiệu chuẩn",
          "Độ kiềm đo tổng muối hòa tan (TDS), còn pH đo tổng độ cứng của nước thải",
          "pH đo nồng độ ion cacbonat, còn độ kiềm đo nồng độ oxy hòa tan theo nhiệt độ",
          "pH đo cường độ ion H⁺ tự do, còn độ kiềm đo năng lực đệm trung hòa axit"
        ],
        "ans": 3,
        "exp": "pH = −log₁₀[H⁺] chỉ là ảnh chụp tức thời cường độ H⁺ tự do, còn độ kiềm (mg/L CaCO₃) là năng lực đệm trung hòa axit (chủ yếu bicacbonat HCO₃⁻ trong vùng pH 6,3–8,3). Do quá trình nitrat hóa tiêu tốn 7,14 mg CaCO₃ cho mỗi mg NH₄⁺-N bị oxy hóa, Trạm B (45 mg/L) sẽ tụt pH đột ngột nếu không châm bổ sung Na₂CO₃, NaOH hoặc vôi."
      },
      "ch": "ch03"
    },
    {
      "id": "Q133",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "Chemically, which dissolved ions cause Total Hardness in water and reclaimed cooling makeup, and how does hardness differ from alkalinity?",
        "opts": [
          "Hardness comes from multivalent cations (Ca²⁺, Mg²⁺); alkalinity from basic anions",
          "Hardness comes from monovalent ions (Na⁺, Cl⁻); alkalinity from Ca²⁺ and Mg²⁺",
          "Hardness and alkalinity are identical numerically because both use mg/L as CaCO₃",
          "Hardness comes from suspended silica (SiO₂); alkalinity from dissolved CO₂ gas"
        ],
        "ans": 0,
        "exp": "Although both are conventionally reported in equivalent units of mg/L as CaCO₃, Total Hardness measures multivalent cations (chiefly Ca²⁺ and Mg²⁺, which form heat-exchanger scale and soap curd), whereas Alkalinity measures acid-neutralizing basic anions (HCO₃⁻, CO₃²⁻, OH⁻). For example, Na⁺ ion-exchange softening removes Ca²⁺/Mg²⁺ hardness completely while leaving alkalinity virtually unchanged."
      },
      "vi": {
        "q": "Về bản chất hóa học, các ion hòa tan nào gây ra Độ cứng tổng (Total Hardness) trong nước cấp / nước tái sử dụng giải nhiệt, và độ cứng khác gì với độ kiềm?",
        "opts": [
          "Độ cứng do cation đa hóa trị (Ca²⁺, Mg²⁺); độ kiềm do các anion bazơ trung hòa axit",
          "Độ cứng do ion đơn hóa trị (Na⁺, Cl⁻); độ kiềm do ion Ca²⁺ và Mg²⁺ gây ra",
          "Độ cứng và độ kiềm luôn bằng nhau về trị số vì cùng biểu thị theo mg/L CaCO₃",
          "Độ cứng do hạt cát silic lơ lửng (SiO₂); độ kiềm do khí CO₂ hòa tan gây ra"
        ],
        "ans": 0,
        "exp": "Tuy cả hai đều quy đổi chung về đơn vị mg/L theo CaCO₃, Độ cứng tổng phản ánh nồng độ cation đa hóa trị (chính là Ca²⁺, Mg²⁺ gây đóng cáu cặn trao đổi nhiệt), còn Độ kiềm phản ánh anion bazơ trung hòa axit (HCO₃⁻, CO₃²⁻, OH⁻). Ví dụ: cột làm mềm trao đổi ion Na⁺ loại bỏ sạch độ cứng Ca²⁺/Mg²⁺ nhưng hầu như không làm thay đổi độ kiềm."
      },
      "ch": "ch03"
    },
    {
      "id": "Q134",
      "tier": "t1",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In wastewater settling theory (Metcalf & Eddy's four sedimentation types), which type governs the settling of concentrated activated sludge (MLSS 2,500–4,000 mg/L) in a secondary clarifier where flocs settle together as a distinct blanket interface?",
        "opts": [
          "Type I — Discrete settling of independent non-flocculating particles",
          "Type III — Hindered or zone settling as a unified sludge blanket",
          "Type II — Flocculent settling of dilute particles colliding as they fall",
          "Type IV — Compression settling under the weight of overlying solids"
        ],
        "ans": 1,
        "exp": "Secondary clarifiers operate primarily in Type III (Hindered / Zone) settling: at MLSS 2,500–4,000 mg/L, neighboring flocs impede upward water displacement and settle together behind a sharp solid-liquid interface. Beneath the zone settling layer, Type IV (Compression) compacts sludge at the hopper floor under the weight of overlying solids."
      },
      "vi": {
        "q": "Trong 4 chế độ lắng cơ bản của kỹ thuật xử lý nước thải (Metcalf & Eddy), loại lắng nào chi phối quá trình lắng của bùn hoạt tính đậm đặc (MLSS 2.500–4.000 mg/L) trong bể lắng thứ cấp khi các bông bùn chìm đồng loạt tạo thành mặt phân cách lớp bùn rõ rệt?",
        "opts": [
          "Lắng loại I — Lắng rời các hạt độc lập không kết dính",
          "Lắng loại III — Lắng cản trở theo vùng tạo mặt bùn đồng nhất",
          "Lắng loại II — Lắng keo tụ các hạt loãng va chạm khi rơi",
          "Lắng loại IV — Lắng nén dưới trọng lượng lớp bùn chồng lên nhau"
        ],
        "ans": 1,
        "exp": "Ở nồng độ MLSS 2.500–4.000 mg/L trong bể lắng thứ cấp, chế độ chủ đạo là lắng loại III (lắng cản trở/theo vùng): các bông bùn nằm sát nhau cản dòng nước thoát ngược lên và hạ xuống đồng bộ tạo mặt phân cách nước trong – bùn rõ nét. Xuống sát đáy phễu thu bùn mới chuyển sang lắng loại IV (lắng nén)."
      },
      "ch": "ch02"
    },
    {
      "id": "Q135",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Under US EPA 40 CFR Part 503 biosolids regulations, what fundamentally distinguishes Class A biosolids from Class B biosolids for land application?",
        "opts": [
          "Class A requires ≥ 50% dry solids cake, while Class B applies to liquid sludge",
          "Class A covers municipal biosolids only, while Class B covers industrial sludges",
          "Class A meets strict pathogen limits for unrestricted use; Class B has site restrictions",
          "Class A allows agricultural land application, while Class B requires incineration"
        ],
        "ans": 2,
        "exp": "US EPA 40 CFR 503.32 sets Class A pathogen limits at < 1,000 MPN fecal coliform/g dry solids (or < 3 MPN Salmonella per 4 g DS, typically via thermophilic digestion, composting, or thermal drying) for unrestricted public/lawn distribution, whereas Class B allows < 2 × 10⁶ MPN/g DS (e.g., mesophilic digestion ≥ 15 d at 35 °C) paired with mandatory site, crop-harvest, and public-access waiting periods."
      },
      "vi": {
        "q": "Theo quy chuẩn quản lý bùn sinh học US EPA 40 CFR Part 503 (tham chiếu quốc tế cho tái sử dụng bùn làm phân bón), điểm khác biệt cốt lõi giữa bùn Loại A (Class A) và Loại B (Class B) là gì?",
        "opts": [
          "Loại A yêu cầu độ khô ≥ 50% chất rắn, còn Loại B áp dụng cho bùn lỏng",
          "Loại A chỉ áp dụng cho bùn đô thị, còn Loại B chỉ dành cho bùn công nghiệp",
          "Loại A khử mầm bệnh sâu dùng không hạn chế; Loại B bắt buộc cách ly đất và thu hoạch",
          "Loại A được bón cho đất nông nghiệp, còn Loại B bị cấm bón đất và phải đốt"
        ],
        "ans": 2,
        "exp": "Theo 40 CFR 503.32, bùn Class A yêu cầu Fecal Coliform < 1.000 MPN/g chất rắn khô (thường đạt qua phân hủy ưa nhiệt, sấy nhiệt hoặc ủ phân chuẩn) để phân phối không hạn chế cho cây trồng/công viên; còn Class B cho phép < 2 × 10⁶ MPN/g DS (như phân hủy kỵ khí ưa ấm ≥ 15 ngày ở 35 °C) đi kèm quy định cách ly tiếp xúc và thời gian chờ thu hoạch nông sản."
      },
      "ch": "ch06"
    },
    {
      "id": "Q136",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA Secondary Treatment Standards (40 CFR 133.102(a)(4)), when a discharge permit substitutes CBOD₅ for BOD₅ (inhibiting nitrification in the lab bottle), what are the standard 30-day and 7-day average CBOD₅ limits?",
        "opts": [
          "30 mg/L (30-day avg) and 45 mg/L (7-day avg), ≥ 85% removal",
          "10 mg/L (30-day avg) and 15 mg/L (7-day avg), ≥ 90% removal",
          "45 mg/L (30-day avg) and 65 mg/L (7-day avg), ≥ 80% removal",
          "25 mg/L (30-day avg) and 40 mg/L (7-day avg), ≥ 85% removal"
        ],
        "ans": 3,
        "exp": "Because adding a nitrification inhibitor removes nitrogenous oxygen demand (NBOD) from the 5-day bottle test, US EPA 40 CFR 133.102 sets CBOD₅ limits 5 mg/L tighter than BOD₅: 25 mg/L (30-day avg) and 40 mg/L (7-day avg) vs. 30/45 mg/L for uninhibited BOD₅, while retaining ≥ 85% 30-day average removal."
      },
      "vi": {
        "q": "Theo QCVN 14:2025/BTNMT (Bảng 1, Cột A, quy mô F ≤ 2.000 m³/ngày), giới hạn Tổng Phốt pho (TP) xả vào nguồn tiếp nhận là HỒ, AO, ĐẦM khác thế nào so với SÔNG, SUỐI và vì sao có sự phân biệt này?",
        "opts": [
          "Áp chung TP ≤ 10,0 mg/L cho cả hai vì phốt pho ít gây suy giảm oxy",
          "Hồ lỏng hơn (≤ 6,0 mg/L) so với sông (≤ 2,0 mg/L) do hồ có dung tích lớn",
          "Hồ và sông không giới hạn TP vì chỉ kiểm soát phốt pho khi xả ra biển",
          "Hồ chặt hơn (≤ 2,0 mg/L) so với sông (≤ 4,0 mg/L) để ngăn phú dưỡng nước tĩnh"
        ],
        "ans": 3,
        "exp": "Trong QCVN 14:2025/BTNMT (hiệu lực 01/09/2025), Cột A (F ≤ 2.000 m³/ngày) quy định TP ≤ 2,0 mg/L khi xả vào hồ/ao/đầm (thủy vực nước tĩnh lưu chuyển chậm rất dễ phú dưỡng và nở hoa tảo lam) và TP ≤ 4,0 mg/L khi xả vào sông/suối có khả năng tự làm sạch và pha loãng tốt hơn."
      },
      "ch": "ch10"
    },
    {
      "id": "Q137",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In US EPA Surface Water Treatment Rule (SWTR) and WEF MOP 8 disinfection design, what does the CT value (C × t) represent, and which hydraulic contact time (t) must be used inside a chlorine contact basin?",
        "opts": [
          "Effluent disinfectant residual (C) times T₁₀ tracer contact time",
          "Influent chlorine dose times theoretical detention time (V / Q)",
          "Total chlorine demand times average hydraulic retention time (T₅₀)",
          "Peak chlorine feed rate times basin contact volume at low water"
        ],
        "ans": 0,
        "exp": "CT = C × T₁₀ (mg·min/L), where C is the measured disinfectant residual at the contact zone outlet and T₁₀ is the conservative tracer contact time for the fastest 10% of water to exit. Because real tanks short-circuit (baffling factor T₁₀ / HRT is often 0.3–0.7), using theoretical HRT = V / Q dangerously overestimates pathogen kill."
      },
      "vi": {
        "q": "Theo QCVN 40:2025/BTNMT về nước thải công nghiệp (TT 06/2025, hiệu lực 01/09/2025, đã bãi bỏ hệ số Kq × Kf), giá trị giới hạn Cột A cho ba chỉ tiêu BOD₅, COD và TSS đối với cơ sở xả thải quy mô lớn (F > 2.000 m³/ngày) là bao nhiêu?",
        "opts": [
          "BOD₅ ≤ 30 mg/L, COD ≤ 60 mg/L và TSS ≤ 30 mg/L",
          "BOD₅ ≤ 50 mg/L, COD ≤ 150 mg/L và TSS ≤ 100 mg/L",
          "BOD₅ ≤ 10 mg/L, COD ≤ 20 mg/L và TSS ≤ 10 mg/L",
          "BOD₅ ≤ 40 mg/L, COD ≤ 100 mg/L và TSS ≤ 50 mg/L"
        ],
        "ans": 0,
        "exp": "QCVN 40:2025/BTNMT bỏ hoàn toàn hệ số Kq × Kf và siết ngưỡng theo quy mô lưu lượng: ở Cột A với F > 2.000 m³/ngày, ngưỡng áp thẳng là BOD₅ ≤ 30 mg/L, COD ≤ 60 mg/L và TSS ≤ 30 mg/L (nghiêm ngặt hơn mức 40 / 65 / 40 mg/L áp dụng cho quy mô F ≤ 2.000 m³/ngày)."
      },
      "ch": "ch10"
    },
    {
      "id": "Q138",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why do tertiary water reuse standards (California Title 22, US EPA Reuse Guidelines, WHO) require continuous online TURBIDITY (NTU) monitoring after filtration/membranes rather than relying solely on laboratory TSS tests?",
        "opts": [
          "Online turbidity directly measures dissolved ammonia and total nitrogen",
          "Online turbidity detects sub-0.2 NTU breakthroughs instantly; lab TSS is slow",
          "Lab TSS cannot be tested when reclaimed conductivity is below 1,000 μS/cm",
          "Online turbidity directly counts viable pathogens without culturing samples"
        ],
        "ans": 1,
        "exp": "Pathogen-shielding breakthrough can pass a tertiary filter or cracked UF hollow fiber within minutes. Continuous online nephelometric turbidimeters react instantaneously to spikes > 0.2 NTU (membranes) or > 2.0 NTU (granular filters) to trigger automatic diversion, whereas gravimetric lab TSS takes hours and loses precision below ~2–5 mg/L."
      },
      "vi": {
        "q": "Theo TCVN 7957:2023 (Thoát nước – Mạng lưới và công trình bên ngoài), vì sao độ đầy thiết kế tối đa (h/D) của cống thoát nước thải sinh hoạt tự chảy được giới hạn trong khoảng 0,60–0,80 thay vì thiết kế chảy đầy 100% tiết diện?",
        "opts": [
          "Giảm vận tốc dòng chảy xuống dưới 0,3 m/s để cát lắng dọc tuyến cống",
          "Đảm bảo thông gió thoát khí H₂S chống ăn mòn và dự phòng lưu lượng đỉnh",
          "Tránh hiện tượng mất lưu lượng vì cống tròn đạt lưu lượng cực đại ở h/D = 0,5",
          "Giảm áp lực thủy tĩnh lên thành cống để dùng ống bê tông thành mỏng hơn"
        ],
        "ans": 1,
        "exp": "TCVN 7957:2023 giới hạn độ đầy thiết kế h/D tối đa trong khoảng 0,60–0,80 (tùy đường kính cống) để duy trì khoảng không thông khí phía đỉnh ống — giúp thoát khí H₂S/CH₄, giảm ăn mòn sinh hóa vòm cống và tạo dung tích dự phòng an toàn khi gặp lưu lượng giờ cao điểm hoặc nước mưa thấm nhập."
      },
      "ch": "ch09"
    },
    {
      "id": "Q139",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why does anaerobic biological treatment (such as a UASB reactor or anaerobic digester) generate roughly 5–10× LESS excess waste sludge per kg COD removed than aerobic activated sludge?",
        "opts": [
          "Anaerobic microbes solubilize inorganic grit and volatile solids into water",
          "Anaerobic reactors operate at high temperatures that thermally lyse new cells",
          "Most COD energy exits as CH₄ gas, leaving little ATP for biomass synthesis",
          "Anaerobic bacteria cannot divide and require continuous external seed dosing"
        ],
        "ans": 2,
        "exp": "Aerobic respiration releases large free energy per mole of COD oxidized, allowing heterotrophs to convert ~40–60% of COD into new cells (Y ≈ 0.40–0.60 g VSS/g COD). In anaerobic methanogenesis, ~85–90% of removed COD energy exits as combustible CH₄ gas, leaving very little ATP for cell synthesis (Y ≈ 0.04–0.10 g VSS/g COD) and slashing sludge dewatering costs."
      },
      "vi": {
        "q": "Vì sao xử lý sinh học kỵ khí (như bể UASB hay bể phân hủy kỵ khí) phát sinh lượng bùn dư thấp hơn gấp 5–10 lần trên mỗi kg COD xử lý so với bể bùn hoạt tính hiếu khí?",
        "opts": [
          "Vi sinh kỵ khí hòa tan hoàn toàn cặn rắn vô cơ và chất hữu cơ thành nước",
          "Bể kỵ khí chạy ở nhiệt độ rất cao làm phân hủy nhiệt liên tục tế bào mới",
          "Phần lớn năng lượng COD chuyển thành khí CH₄, ít tạo ATP tổng hợp tế bào",
          "Vi sinh kỵ khí không tự sinh sản mà hoàn toàn dựa vào lượng bùn giống châm vào"
        ],
        "ans": 2,
        "exp": "Hô hấp hiếu khí giải phóng năng lượng tự do rất lớn nên vi khuẩn dị dưỡng chuyển hóa tới 40–60% COD thành sinh khối mới (Y ≈ 0,40–0,60 g VSS/g COD). Ngược lại, trong quá trình kỵ khí, 85–90% năng lượng COD thoát ra dưới dạng khí sinh học CH₄, chỉ còn rất ít ATP tạo tế bào mới (Y ≈ 0,04–0,10 g VSS/g COD), giúp giảm mạnh chi phí xử lý bùn."
      },
      "ch": "ch06"
    },
    {
      "id": "Q140",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "How does low-pressure UV-C disinfection (254 nm) inactivate pathogens compared to chlorination, and what key operational limitation must engineers account for in a reclaimed-water distribution network?",
        "opts": [
          "Thermal cell lysis with a persistent 24-hour radiant disinfection residual",
          "Ammonia oxidation to nitrate that raises effluent TDS in distribution pipes",
          "Chemical oxidation of organics that eliminates downstream tertiary filtration",
          "Microbial DNA/RNA damage without DBPs, but leaves no lasting pipe residual"
        ],
        "ans": 3,
        "exp": "At 254 nm, UV-C penetrates cell walls and fuses adjacent DNA/RNA thymine bases (dimerization), blocking reproduction without adding chemicals or forming chlorinated DBPs such as trihalomethanes (THMs). However, UV leaves zero lasting residual after the reactor, so reclaimed water piped to parks or cooling towers still requires secondary chlorine or chloramine dosing to prevent biofilm regrowth."
      },
      "vi": {
        "q": "Đèn khử trùng UV-C bước sóng 254 nm tiêu diệt mầm bệnh theo cơ chế nào so với Clo, và đâu là hạn chế vận hành quan trọng mà kỹ sư phải lưu ý khi cấp nước tái sử dụng vào mạng lưới đường ống?",
        "opts": [
          "Đun nóng phá vỡ tế bào và duy trì dư lượng diệt khuẩn 24 giờ trong ống",
          "Oxy hóa amoni thành nitrat và làm tăng mạnh độ mặn trong mạng đường ống",
          "Oxy hóa hóa học cặn lơ lửng giúp loại bỏ hoàn toàn cụm lọc bậc ba phía sau",
          "Phá hủy DNA/RNA không sinh DBP, nhưng không để lại dư lượng trong đường ống"
        ],
        "ans": 3,
        "exp": "Tia UV-C (254 nm) xuyên qua màng tế bào làm biến dạng chuỗi DNA/RNA (tạo dimer thymine) khiến vi sinh vật mất khả năng nhân đôi mà không phát sinh sản phẩm phụ clo hóa (THM/DBP). Tuy nhiên, UV không để lại dư lượng khử trùng sau buồng đèn nên mạng đường ống tái sử dụng vẫn phải châm thêm lượng nhỏ Clo hoặc Chloramine để chống tái nhiễm màng sinh học."
      },
      "ch": "ch08"
    },
    {
      "id": "Q141",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "An operator feeds 41.7 lbs/day of pure chlorine gas into a wastewater effluent flow of 1.25 MGD. Using the standard 8.34 lbs/gal conversion factor, what is the applied chlorine dosage in mg/L?",
        "opts": [
          "4.0 mg/L",
          "2.0 mg/L",
          "5.0 mg/L",
          "33.4 mg/L"
        ],
        "ans": 0,
        "exp": "Rearrange the Davidson Pie loading equation: Load (lbs/d) = Flow (MGD) × Dose (mg/L) × 8.34 ⇒ Dose = Load / (Flow × 8.34) = 41.7 / (1.25 × 8.34) = 41.7 / 10.425 = 4.0 mg/L. (Exam trap: forgetting 8.34 gives 33.4 mg/L!)"
      },
      "vi": {
        "q": "Một trạm xử lý (dùng hệ đơn vị Mỹ) châm 41,7 lbs/ngày khí Clo tinh khiết vào lưu lượng nước thải đầu ra 1,25 MGD. Áp dụng hằng số quy đổi chuẩn 8,34 lbs/gal, liều lượng Clo đang châm (mg/L) là bao nhiêu?",
        "opts": [
          "4,0 mg/L",
          "2,0 mg/L",
          "5,0 mg/L",
          "33,4 mg/L"
        ],
        "ans": 0,
        "exp": "Từ công thức tải lượng chuẩn Load (lbs/ngày) = Q (MGD) × C (mg/L) × 8,34 ⇒ C = 41,7 / (1,25 × 8,34) = 41,7 / 10,425 = 4,0 mg/L. (Bẫy thi kinh điển: quên chia hệ số 8,34 sẽ ra sai 33,4 mg/L!)"
      },
      "ch": "ch01"
    },
    {
      "id": "Q142",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A continuous industrial wastewater line flows at 180 m³/h (24 hours/day) with an average COD of 350 mg/L. What is the daily COD mass loading in kg/day?",
        "opts": [
          "63 kg/day",
          "1,512 kg/day",
          "756 kg/day",
          "630 kg/day"
        ],
        "ans": 1,
        "exp": "First convert hourly flow to daily flow: Q = 180 m³/h × 24 h/d = 4,320 m³/d. Then apply the SI mass-loading formula (1 mg/L = 1 g/m³): Load = (4,320 m³/d × 350 g/m³) / 1,000 g/kg = 1,512 kg COD/day. (Trap: forgetting × 24 h/d gives 63 kg/h, not kg/day!)"
      },
      "vi": {
        "q": "Một tuyến nước thải công nghiệp chảy liên tục 24 giờ/ngày với lưu lượng 180 m³/h và nồng độ COD trung bình 350 mg/L. Tải lượng khối lượng COD hàng ngày (kg/ngày) bằng bao nhiêu?",
        "opts": [
          "63 kg/ngày",
          "1.512 kg/ngày",
          "756 kg/ngày",
          "630 kg/ngày"
        ],
        "ans": 1,
        "exp": "Bước 1 đổi lưu lượng giờ sang ngày: Q = 180 × 24 = 4.320 m³/ngày. Bước 2 tính tải lượng SI (1 mg/L = 1 g/m³): L = (4.320 × 350) / 1.000 = 1.512 kg COD/ngày. (Bẫy thường gặp: quên nhân 24 giờ sẽ ra 63 kg/h thay vì kg/ngày!)"
      },
      "ch": "ch01"
    },
    {
      "id": "Q143",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A 2.4 MGD plant disinfects effluent at 5.0 mg/L Cl₂ using commercial 12.5% (by weight) liquid sodium hypochlorite bleach having Specific Gravity SG = 1.20. How many gallons/day of bleach must be pumped?",
        "opts": [
          "100.1 gal/day",
          "96.0 gal/day",
          "80.0 gal/day",
          "120.0 gal/day"
        ],
        "ans": 2,
        "exp": "Step 1 — Pure Cl₂ needed: 2.4 MGD × 5.0 mg/L × 8.34 = 100.08 lbs Cl₂/day. Step 2 — Active Cl₂ per gallon of heavy bleach: 8.34 lb/gal × 1.20 (SG) × 0.125 = 1.251 lbs Cl₂/gal. Step 3 — Bleach volume: 100.08 / 1.251 = 80.0 gal/day. (Grade 2 trap: ignoring SG = 1.20 yields 96.0 gal/day — a 20% overdose!)"
      },
      "vi": {
        "q": "Một trạm công suất 2,4 MGD khử trùng ở liều 5,0 mg/L Cl₂ bằng dung dịch Javen NaOCl thương mại 12,5% (theo khối lượng) có tỷ trọng SG = 1,20. Cần bơm bao nhiêu gallon/ngày dung dịch Javen?",
        "opts": [
          "100,1 gal/ngày",
          "96,0 gal/ngày",
          "80,0 gal/ngày",
          "120,0 gal/ngày"
        ],
        "ans": 2,
        "exp": "Bước 1 — Lượng Cl₂ tinh khiết: 2,4 × 5,0 × 8,34 = 100,08 lbs/ngày. Bước 2 — Lượng Cl₂ hoạt tính trong 1 gallon Javen: 8,34 × 1,20 (SG) × 0,125 = 1,251 lbs Cl₂/gal. Bước 3 — Lưu lượng Javen: 100,08 / 1,251 = 80,0 gal/ngày. (Bẫy thi vận hành: bỏ quên tỷ trọng SG = 1,20 sẽ tính ra 96,0 gal/ngày, gây châm dư 20%!)"
      },
      "ch": "ch08"
    },
    {
      "id": "Q144",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A standard 150-lb chlorine gas cylinder has a maximum safe withdrawal rate of ~40 lbs/day at 20 °C (68 °F). If a plant requires 100 lbs/day of chlorine gas, what is the minimum number of 150-lb cylinders that must be manifolded online simultaneously, and why?",
        "opts": [
          "1 cylinder, since one 150-lb cylinder exceeds the 100 lbs/day daily demand",
          "2 cylinders, since the 40 lbs/day rate limit applies only in winter weather",
          "5 cylinders, since chlorine cylinders are restricted to 20 lbs/day maximum",
          "3 cylinders, since exceeding 40 lbs/day causes evaporative frosting and pressure loss"
        ],
        "ans": 3,
        "exp": "Required online cylinders = 100 lbs/day ÷ 40 lbs/day per cylinder = 2.5, which rounds UP to 3 cylinders manifolded in service. Drawing gaseous Cl₂ faster than 40 lbs/day per cylinder steals latent heat of vaporization, frosting the cylinder and collapsing vapor pressure until the vacuum chlorinator starves."
      },
      "vi": {
        "q": "Một bình khí Clo tiêu chuẩn loại 150 lb (~68 kg) có tốc độ xả khí an toàn tối đa khoảng 40 lbs/ngày (~18 kg/ngày) ở 20 °C. Nếu trạm cần 100 lbs/ngày khí Clo, phải đấu song song ít nhất bao nhiêu bình đang cấp đồng thời và vì sao?",
        "opts": [
          "1 bình, vì sức chứa 150 lb lớn hơn nhu cầu tiêu thụ 100 lbs/ngày",
          "2 bình, vì giới hạn xả 40 lbs/ngày chỉ áp dụng khi nhiệt độ mùa đông thấp",
          "5 bình, vì mỗi bình Clo 150 lb chỉ được phép xả tối đa 20 lbs/ngày",
          "3 bình, vì xả quá 40 lbs/ngày gây đóng băng vỏ bình và tụt áp suất hơi"
        ],
        "ans": 3,
        "exp": "Số bình cấp đồng thời = 100 / 40 = 2,5 ⇒ làm tròn lên tối thiểu 3 bình đấu chung ống góp. Rút khí Clo vượt 40 lbs/ngày mỗi bình khiến Clo lỏng bay hơi thu nhiệt mạnh, gây đóng tuyết thân bình, tụt áp suất hơi và làm nghẽn bộ điều áp chân không."
      },
      "ch": "ch08"
    },
    {
      "id": "Q145",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular primary clarifier has a diameter D = 20 m and side-water depth H = 4.0 m. If it receives a steady flow Q = 15,080 m³/d, what is its Hydraulic Retention Time (HRT)?",
        "opts": [
          "2.0 hours",
          "1.0 hour",
          "4.0 hours",
          "8.0 hours"
        ],
        "ans": 0,
        "exp": "Surface area A = (π/4) × D² = 0.7854 × 20² = 314.16 m². Volume V = A × H = 314.16 × 4.0 = 1,256.6 m³. Hourly flow Q_h = 15,080 / 24 = 628.3 m³/h. Therefore HRT = V / Q_h = 1,256.6 / 628.3 = 2.0 hours — right in the ideal 1.5–2.5 h primary clarifier window."
      },
      "vi": {
        "q": "Một bể lắng sơ cấp hình tròn có đường kính D = 20 m và chiều cao cột nước H = 4,0 m, tiếp nhận lưu lượng ổn định Q = 15.080 m³/ngày. Thời gian lưu nước (HRT) của bể bằng bao nhiêu?",
        "opts": [
          "2,0 giờ",
          "1,0 giờ",
          "4,0 giờ",
          "8,0 giờ"
        ],
        "ans": 0,
        "exp": "Diện tích bề mặt A = 0,7854 × 20² = 314,16 m². Thể tích bể V = 314,16 × 4,0 = 1.256,6 m³. Lưu lượng giờ Q_h = 15.080 / 24 = 628,3 m³/h ⇒ HRT = 1.256,6 / 628,3 = 2,0 giờ (nằm đúng dải thiết kế lý tưởng 1,5–2,5 giờ của bể lắng sơ cấp)."
      },
      "ch": "ch02"
    },
    {
      "id": "Q146",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A rectangular secondary clarifier (L = 100 ft, W = 25 ft) treats plant influent flow Q = 1.50 MGD while its bottom hopper returns RAS flow Q_r = 0.75 MGD back to aeration. What is the true Surface Overflow Rate (SOR) in gpd/ft²?",
        "opts": [
          "300 gpd/ft²",
          "600 gpd/ft²",
          "1,500 gpd/ft²",
          "900 gpd/ft²"
        ],
        "ans": 1,
        "exp": "Clarifier area A = 100 × 25 = 2,500 ft². CRITICAL EXAM RULE: Surface Overflow Rate uses ONLY the upward effluent flow Q (1,500,000 gpd) — NEVER Q + Q_r — because RAS exits through the bottom hopper, not over the top weir! SOR = 1,500,000 / 2,500 = 600 gpd/ft². (By contrast, Solids Loading Rate DOES use Q + Q_r.)"
      },
      "vi": {
        "q": "Một bể lắng thứ cấp hình chữ nhật (dài L = 100 ft, rộng W = 25 ft) tiếp nhận lưu lượng nước thải đầu vào Q = 1,50 MGD và bơm tuần hoàn bùn đáy RAS với Q_r = 0,75 MGD về bể hiếu khí. Tải trọng thủy lực bề mặt (SOR) đúng bằng bao nhiêu gpd/ft²?",
        "opts": [
          "300 gpd/ft²",
          "600 gpd/ft²",
          "1.500 gpd/ft²",
          "900 gpd/ft²"
        ],
        "ans": 1,
        "exp": "Diện tích bể A = 100 × 25 = 2.500 ft². QUY TẮC THI QUAN TRỌNG: Tải trọng bề mặt SOR chỉ tính theo lưu lượng nước tràn lên máng thu Q (1.500.000 gpd), TUYỆT ĐỐI KHÔNG cộng Q_r vì bùn RAS được rút ở đáy bể! Do đó SOR = 1.500.000 / 2.500 = 600 gpd/ft². (Chỉ khi tính tải trọng rắn SLR mới dùng Q + Q_r.)"
      },
      "ch": "ch04"
    },
    {
      "id": "Q147",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier receives Q = 13,823 m³/d and uses an inboard DOUBLE-SIDED V-notch effluent launder with centerline diameter D_L = 22 m (water overflows both the inner and outer weir edges). What is the Weir Overflow Rate (WOR)?",
        "opts": [
          "314 m³/m·d",
          "200 m³/m·d",
          "100 m³/m·d",
          "628 m³/m·d"
        ],
        "ans": 2,
        "exp": "Because the inboard launder overflows on BOTH sides, total effective weir length is twice the circumference: L_weir = 2 × π × 22 = 138.23 m. Therefore WOR = 13,823 / 138.23 = 100.0 m³/m·d (well below the 125–250 m³/m·d guideline to prevent updraft scour of light floc). Forgetting the factor of 2 gives the trap answer 200 m³/m·d."
      },
      "vi": {
        "q": "Một bể lắng thứ cấp tròn nhận lưu lượng Q = 13.823 m³/ngày, lắp máng thu nước tràn răng cưa HAI MẶT đặt lùi vào trong với đường kính tim máng D_L = 22 m (nước tràn qua cả mép trong và mép ngoài máng). Tải trọng máng tràn (WOR) bằng bao nhiêu?",
        "opts": [
          "314 m³/m·ngày",
          "200 m³/m·ngày",
          "100 m³/m·ngày",
          "628 m³/m·ngày"
        ],
        "ans": 2,
        "exp": "Do máng thu nước tràn đồng thời cả hai mép trong và ngoài, tổng chiều dài mép tràn hiệu dụng gấp đôi chu vi: L = 2 × π × 22 = 138,23 m. Suy ra WOR = 13.823 / 138,23 = 100,0 m³/m·ngày (thấp hơn ngưỡng 125–250 m³/m·ngày nên hạn chế dòng kéo ngược cuốn bùn). Quên nhân 2 sẽ rơi vào bẫy 200 m³/m·ngày."
      },
      "ch": "ch04"
    },
    {
      "id": "Q148",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In a sludge solids lab test, a dry evaporating dish weighs 42.00 g. With wet thickened sludge added, it weighs 92.00 g. After oven drying at 105 °C, it weighs 44.50 g. After ignition at 550 °C in a muffle furnace, it weighs 42.70 g. What are the Total Solids (% TS) and Volatile Solids (% VS of TS)?",
        "opts": [
          "TS = 2.5% and VS = 28.0%",
          "TS = 5.0% and VS = 28.0%",
          "TS = 7.2% and VS = 50.0%",
          "TS = 5.0% and VS = 72.0%"
        ],
        "ans": 3,
        "exp": "Wet sample mass = 92.00 − 42.00 = 50.00 g. Dry total solids = 44.50 − 42.00 = 2.50 g ⇒ % TS = (2.50 / 50.00) × 100% = 5.0%. Volatile solids burned off at 550 °C = 44.50 − 42.70 = 1.80 g ⇒ % VS = (1.80 / 2.50) × 100% = 72.0% (the remaining 0.70 g or 28.0% is inert fixed ash)."
      },
      "vi": {
        "q": "Trong thí nghiệm phân tích bùn: chén sứ khô cân nặng 42,00 g; chén + bùn ướt nặng 92,00 g; sau sấy khô 105 °C nặng 44,50 g; sau nung lò 550 °C còn 42,70 g. Hàm lượng chất rắn tổng (% TS) và chất rắn bay hơi (% VS trên TS) lần lượt là bao nhiêu?",
        "opts": [
          "TS = 2,5% và VS = 28,0%",
          "TS = 5,0% và VS = 28,0%",
          "TS = 7,2% và VS = 50,0%",
          "TS = 5,0% và VS = 72,0%"
        ],
        "ans": 3,
        "exp": "Khối lượng mẫu bùn ướt = 92,00 − 42,00 = 50,00 g. Chất rắn khô TS = 44,50 − 42,00 = 2,50 g ⇒ % TS = (2,50 / 50,00) × 100% = 5,0%. Phần chất hữu cơ bay hơi ở 550 °C = 44,50 − 42,70 = 1,80 g ⇒ % VS = (1,80 / 2,50) × 100% = 72,0% (còn lại 0,70 g tương ứng 28,0% là tro vô cơ)."
      },
      "ch": "ch06"
    },
    {
      "id": "Q149",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin runs at MLSS = 5,000 mg/L and its undiluted SV₃₀ hits 950 mL/L (severe compaction interference). The operator runs a Diluted SVI (DSVI) test using 200 mL mixed liquor + 800 mL secondary effluent (1:5 dilution), and the diluted SV₃₀ settles to 240 mL/L. What is the true DSVI?",
        "opts": [
          "240 mL/g",
          "48 mL/g",
          "190 mL/g",
          "1,200 mL/g"
        ],
        "ans": 0,
        "exp": "With a 1:5 dilution (200 mL in 1,000 mL), diluted MLSS = 5,000 / 5 = 1,000 mg/L = 1.0 g/L. Since diluted SV₃₀ = 240 mL/L is valid (≤ 250 mL/L), DSVI = 240 / 1.0 = 240 mL/g (equivalently 240 × 5 / 5.0). At 5,000 mg/L, undiluted SVI (950 / 5.0 = 190 mL/g) is physically capped at ≤ 200 mL/g, masking severe filamentous bulking."
      },
      "vi": {
        "q": "Bể hiếu khí chạy MLSS = 5.000 mg/L có chỉ số SV₃₀ không pha loãng lên tới 950 mL/L (bị nghẽn thành ống đong). Kỹ sư làm phép đo SVI pha loãng (DSVI) tỷ lệ 1:5 (200 mL bùn + 800 mL nước trong sau lắng), đọc được SV₃₀ sau pha loãng là 240 mL/L. Giá trị DSVI thực tế bằng bao nhiêu?",
        "opts": [
          "240 mL/g",
          "48 mL/g",
          "190 mL/g",
          "1.200 mL/g"
        ],
        "ans": 0,
        "exp": "Khi pha loãng 1:5 (200 mL bùn trong 1.000 mL), MLSS pha loãng = 5.000 / 5 = 1.000 mg/L = 1,0 g/L. Do SV₃₀ pha loãng = 240 mL/L đạt chuẩn (≤ 250 mL/L), ta có DSVI = 240 / 1,0 = 240 mL/g (tức 240 × 5 / 5,0). Ở MLSS 5.000 mg/L, SVI không pha loãng (950 / 5,0 = 190 mL/g) bị trần vật lý ≤ 200 mL/g nên che lấp tình trạng bùn nổi dạng sợi nặng."
      },
      "ch": "ch04"
    },
    {
      "id": "Q150",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A municipal plant receives average influent flow Q = 4,800 m³/d and the operator sets the Return Activated Sludge (RAS) recycle ratio to 60% of Q. What is the required RAS pumping rate in m³/h, and what happens if RAS is blindly cranked up to 150% Q?",
        "opts": [
          "2,880 m³/h; excessive RAS thickens the return sludge blanket",
          "120 m³/h; excessive RAS dilutes return sludge and overloads clarifiers",
          "200 m³/h; excessive RAS stops biological nitrification immediately",
          "80 m³/h; excessive RAS reduces clarifier solids loading rate"
        ],
        "ans": 1,
        "exp": "Daily RAS flow Q_r = 0.60 × 4,800 = 2,880 m³/d, giving an hourly pumping rate of 2,880 / 24 = 120.0 m³/h. Cranking RAS blindly to 150% Q pulls thinner, diluted sludge through the hopper, raises clarifier solids flux (Q + Q_r)·MLSS / A and hydraulic turbulence, and risks washing out the sludge blanket over the weir."
      },
      "vi": {
        "q": "Một nhà máy có lưu lượng đầu vào trung bình Q = 4.800 m³/ngày, nhân viên vận hành cài tỷ lệ bơm tuần hoàn bùn hoạt tính (RAS) bằng 60% Q. Lưu lượng bơm RAS cần cài đặt theo giờ (m³/h) là bao nhiêu và chuyện gì xảy ra nếu vặn RAS quá cao lên 150% Q?",
        "opts": [
          "2.880 m³/h; tăng RAS quá cao làm bùn hoàn lưu đặc hơn",
          "120 m³/h; tăng RAS quá cao làm loãng bùn và quá tải bể lắng",
          "200 m³/h; tăng RAS quá cao làm ngừng hoàn toàn nitrat hóa",
          "80 m³/h; tăng RAS quá cao giúp giảm tải trọng rắn bể lắng"
        ],
        "ans": 1,
        "exp": "Lưu lượng RAS ngày Q_r = 0,60 × 4.800 = 2.880 m³/ngày ⇒ lưu lượng bơm giờ = 2.880 / 24 = 120,0 m³/h. Nếu đẩy RAS bừa bãi lên 150% Q sẽ hút lẫn nước làm loãng bùn hoàn lưu, đẩy tải trọng chất rắn (Q + Q_r)·MLSS/A và xáo trộn thủy lực vượt ngưỡng, gây cuốn trôi lớp bùn qua máng tràn."
      },
      "ch": "ch04"
    },
    {
      "id": "Q151",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A wastewater plant generates 1,800 kg/day of dry sludge solids (DS) that are dewatered by a belt filter press to a 20% dry solids cake (80% moisture). How many metric tons per day of WET cake must be hauled off-site?",
        "opts": [
          "3.6 metric tons/day",
          "2.16 metric tons/day",
          "9.0 metric tons/day",
          "36.0 metric tons/day"
        ],
        "ans": 2,
        "exp": "Wet cake mass = Dry Solids Mass ÷ Dry Solids Fraction = 1,800 kg DS/d ÷ 0.20 = 9,000 kg/d = 9.0 metric tons/day (consisting of 1.8 t dry solids + 7.2 t trapped water). Classic operator trap: multiplying 1,800 × 0.20 instead of dividing by 0.20!"
      },
      "vi": {
        "q": "Một trạm xử lý phát sinh 1.800 kg chất rắn khô (DS)/ngày và dùng máy ép bùn băng tải ép đạt độ khô bánh bùn 20% (độ ẩm 80%). Mỗi ngày xe tải phải chở đi bao nhiêu tấn bánh bùn ƯỚT?",
        "opts": [
          "3,6 tấn/ngày",
          "2,16 tấn/ngày",
          "9,0 tấn/ngày",
          "36,0 tấn/ngày"
        ],
        "ans": 2,
        "exp": "Khối lượng bùn ướt = Khối lượng chất rắn khô ÷ Độ khô = 1.800 / 0,20 = 9.000 kg/ngày = 9,0 tấn/ngày (gồm 1,8 tấn chất khô + 7,2 tấn nước ngậm trong bánh bùn). Bẫy tính toán phổ biến là nhân 1.800 × 0,20 thay vì chia cho 0,20!"
      },
      "ch": "ch06"
    },
    {
      "id": "Q152",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A sewage lift pump has a pump hydraulic efficiency η_p = 80% and motor efficiency η_m = 90%. If the motor draws 25.0 kW continuously (24 h/day) at an electricity rate of $0.12/kWh, what are its wire-to-water efficiency and daily power cost?",
        "opts": [
          "85% wire-to-water efficiency and $36.00/day",
          "170% wire-to-water efficiency and $60.00/day",
          "72% wire-to-water efficiency and $30.00/day (250 kWh/day)",
          "72% wire-to-water efficiency and $72.00/day (600 kWh/day)"
        ],
        "ans": 3,
        "exp": "Wire-to-water efficiency is the product (not average!) of efficiencies: η_w2w = 0.80 × 0.90 = 0.72 = 72%. Daily electrical energy = 25.0 kW × 24 h/d = 600 kWh/day. Daily electricity cost = 600 kWh/d × $0.12/kWh = $72.00/day (over $26,280/year!)."
      },
      "vi": {
        "q": "Một bơm nâng nước thải có hiệu suất thủy lực bơm η_p = 80% và hiệu suất động cơ η_m = 90%. Nếu động cơ tiêu thụ 25,0 kW điện liên tục 24 giờ/ngày với đơn giá điện $0,12/kWh, hiệu suất tổng (wire-to-water) và chi phí điện mỗi ngày là bao nhiêu?",
        "opts": [
          "Hiệu suất tổng 85% và $36,00/ngày",
          "Hiệu suất tổng 170% và $60,00/ngày",
          "Hiệu suất tổng 72% và $30,00/ngày (250 kWh/ngày)",
          "Hiệu suất tổng 72% và $72,00/ngày (600 kWh/ngày)"
        ],
        "ans": 3,
        "exp": "Hiệu suất tổng từ dây điện tới nước là TÍCH (không phải trung bình cộng) các hiệu suất thành phần: η_tổng = 0,80 × 0,90 = 0,72 (72%). Điện năng tiêu thụ mỗi ngày = 25,0 kW × 24 h = 600 kWh/ngày ⇒ Chi phí điện = 600 × $0,12 = $72,00/ngày (hơn $26.280/năm!)."
      },
      "ch": "ch09"
    },
    {
      "id": "Q153",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under OSHA 29 CFR 1910.146 permit-required confined space entry rules for sewer wet wells and digester galleries, what is the maximum safe combustible gas threshold (% LEL) and mandatory atmospheric testing sequence?",
        "opts": [
          "< 10% LEL; test O₂, then combustibles (% LEL), then toxics (H₂S, CO)",
          "< 50% LEL; test toxics (H₂S, CO), then combustibles, then O₂",
          "< 25% LEL; test combustibles (% LEL), then O₂, then toxics (H₂S, CO)",
          "< 100% LEL; test H₂S at the rim, then O₂, then combustibles"
        ],
        "ans": 0,
        "exp": "OSHA mandates < 10% LEL (10× safety margin below explosion) and testing in exact order: (1) O₂ first (19.5–23.5%), because catalytic-bead LEL sensors fail and read falsely low in O₂-deficient air; (2) % LEL; (3) toxics (H₂S < 10 ppm alarm, CO < 25 ppm). Always test top (CH₄ floats), middle (CO), and bottom (H₂S sinks, SG ≈ 1.19) elevations."
      },
      "vi": {
        "q": "Theo quy định an toàn không gian hạn chế (OSHA 29 CFR 1910.146) khi xuống hầm bơm nước thải hoặc hành lang bể phân hủy bùn, ngưỡng khí dễ cháy nổ tối đa cho phép (% LEL) và thứ tự đo khí bắt buộc bằng máy đo 4 khí là gì?",
        "opts": [
          "< 10% LEL; đo thứ tự O₂ → khí cháy nổ (% LEL) → khí độc (H₂S, CO)",
          "< 50% LEL; đo thứ tự khí độc (H₂S, CO) → khí cháy nổ → O₂",
          "< 25% LEL; đo thứ tự khí cháy nổ (% LEL) → O₂ → khí độc (H₂S, CO)",
          "< 100% LEL; đo H₂S tại miệng hầm → O₂ → khí cháy nổ (% LEL)"
        ],
        "ans": 0,
        "exp": "Ngưỡng an toàn khí cháy nổ OSHA bắt buộc < 10% LEL (hệ số an toàn 10 lần). Phải kiểm tra đúng thứ tự: (1) O₂ (19,5–23,5%) trước vì cảm biến xúc tác đo LEL sẽ báo sai cực thấp nếu thiếu oxy; (2) % LEL; (3) Khí độc (H₂S < 10 ppm, CO < 25 ppm), thả dây đo đủ 3 tầng trên, giữa, đáy do CH₄ nhẹ nổi trên còn H₂S nặng (tỷ trọng ~1,19) chìm sát đáy."
      },
      "ch": "ch10"
    },
    {
      "id": "Q154",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "During the final 10 minutes of the DECANT phase in an SBR (TWL = 5.0 m, BWL = 3.5 m), an operator observes cloudy effluent and dark floc being pulled into the floating decanter. What is the direct operational cause and immediate corrective action?",
        "opts": [
          "Leaking influent valve; turn aeration blowers on during Decant",
          "Sludge blanket reached decant zone; raise BWL, waste WAS, extend Settle",
          "Decanter set too high; lower BWL by 1.0 m to speed up discharge",
          "Excessive nitrification; stop WAS wasting to raise basin MLSS"
        ],
        "ans": 1,
        "exp": "SBR decanters require a ≥ 0.4–0.6 m clear-water buffer above the settled sludge blanket at BWL. When MLSS creeps too high, SVI rises (> 160–180 mL/g), or Settle time is too short, the blanket reaches the weir late in Decant. Never run aeration during Decant; instead stop or shorten decant depth (raise BWL / trim VER), check SV₃₀ and blanket depth, increase WAS wasting, and extend Settle time."
      },
      "vi": {
        "q": "Trong 10 phút cuối của pha RÚT NƯỚC (Decant) ở bể SBR (mực cao TWL = 5,0 m, mực thấp BWL = 3,5 m), người vận hành thấy nước đầu ra đục hẳn và bông bùn đen bị kéo vào máng thu nước nổi (decanter). Nguyên nhân trực tiếp và thao tác xử lý ngay là gì?",
        "opts": [
          "Van nước vào bị hở; bật máy thổi khí ngay trong pha Decant",
          "Mặt bùn chạm vùng hút; giảm độ sâu rút, tăng xả WAS và nới pha Settle",
          "Máng decanter đặt quá cao; hạ BWL thêm 1,0 m để rút nhanh hơn",
          "Nitrat hóa quá mạnh; ngừng xả bùn WAS để nâng nồng độ MLSS"
        ],
        "ans": 1,
        "exp": "Máng decanter bể SBR cần lớp đệm nước trong an toàn tối thiểu 0,4–0,6 m phía trên mặt bùn ở mực BWL. Khi MLSS tích tụ quá cao, bùn khó lắng (SVI > 160–180 mL/g) hoặc pha Settle quá ngắn, mặt bùn dâng chạm vùng hút cuối pha Decant. Tuyệt đối không bật sục khí khi đang rút nước — cần dừng/rút ngắn độ sâu rút, kiểm tra SV₃₀ và chiều cao lớp bùn, tăng xả bùn dư WAS và kéo dài pha Settle."
      },
      "ch": "ch05"
    },
    {
      "id": "Q155",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An SBR basin runs 4 identical cycles per day (6.0 hours total per cycle) with Fill = 1.5 h, React = 2.5 h, Settle = 1.0 h, and Decant = 0.75 h. How long is the IDLE phase per cycle, and what routine task is commonly performed during Idle (or end of Settle)?",
        "opts": [
          "60 min; feeding raw influent sewage at peak flow rate",
          "45 min; acid-cleaning submerged fine-bubble diffusers",
          "15 min; wasting settled excess sludge from the basin floor",
          "30 min; draining the basin completely dry for inspection"
        ],
        "ans": 2,
        "exp": "Total cycle = 24 h / 4 cycles = 6.0 h. Sum of active phases = 1.5 + 2.5 + 1.0 + 0.75 = 5.75 h, so Idle = 6.0 − 5.75 = 0.25 h = 15 minutes. Wasting settled WAS during Idle (or late Settle/Decant) draws sludge at 2–3× higher concentration than mixed liquor, minimizing water volume sent to thickeners and digesters."
      },
      "vi": {
        "q": "Một bể SBR vận hành 4 chu kỳ giống nhau mỗi ngày (tổng 6,0 giờ/chu kỳ) gồm: Nạp nước (Fill) = 1,5 h, Phản ứng (React) = 2,5 h, Lắng (Settle) = 1,0 h và Rút nước (Decant) = 0,75 h. Pha NGHỈ (Idle) kéo dài bao lâu mỗi chu kỳ và công việc vận hành thường làm trong pha này (hoặc cuối pha lắng) là gì?",
        "opts": [
          "60 phút; bơm nạp nước thải thô ở lưu lượng giờ đỉnh",
          "45 phút; rửa ngược đĩa thổi khí tinh bằng dung dịch axit",
          "15 phút; bơm xả bùn dư đã lắng đặc từ đáy bể ra ngoài",
          "30 phút; xả cạn khô hoàn toàn bể để kiểm tra định kỳ"
        ],
        "ans": 2,
        "exp": "Tổng thời gian 1 chu kỳ = 24 / 4 = 6,0 giờ. Tổng 4 pha chính = 1,5 + 2,5 + 1,0 + 0,75 = 5,75 giờ ⇒ Pha Idle = 6,0 − 5,75 = 0,25 giờ = 15 phút. Bơm xả bùn dư WAS vào pha Idle (hoặc cuối Settle/Decant) giúp thu được bùn đặc hơn 2–3 lần so với hỗn hợp MLSS, tiết kiệm dung tích bể nén và máy ép bùn."
      },
      "ch": "ch05"
    },
    {
      "id": "Q156",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Lab results from a mesophilic anaerobic digester (35 °C) show Volatile Acids (VA) = 1,260 mg/L (as acetic acid) and Total Alkalinity (Alk) = 2,800 mg/L (as CaCO₃), while pH still reads 6.9. What is the VA/Alk ratio and what does it signal?",
        "opts": [
          "0.15; healthy methanogenesis allowing a 25% feed increase",
          "0.45; normal digestion since souring starts only below pH 5.5",
          "2.22; severe caustic overdose requiring immediate acid dosing",
          "0.45; VFA buildup signaling imminent souring before pH drops"
        ],
        "ans": 3,
        "exp": "VA / Alk = 1,260 / 2,800 = 0.45. Healthy mesophilic digesters run at VA/Alk = 0.10–0.25 (Alk 2,500–4,000 mg/L). Once VA/Alk climbs past 0.30–0.40, acidogenesis is outpacing methanogenesis while remaining bicarbonate temporarily masks pH (6.9); operators should promptly cut raw sludge feed, check heating/mixing, and supplement alkalinity before pH crashes."
      },
      "vi": {
        "q": "Kết quả phân tích bể phân hủy kỵ khí bùn ưa ấm (35 °C) ghi nhận Axit béo bay hơi (VA) = 1.260 mg/L (theo axit axetic) và Độ kiềm tổng (Alk) = 2.800 mg/L (theo CaCO₃), trong khi pH vẫn đo được 6,9. Tỷ lệ VA/Alk bằng bao nhiêu và báo hiệu tình trạng gì?",
        "opts": [
          "0,15; hệ metan hóa ổn định, có thể tăng tải nạp bùn thêm 25%",
          "0,45; hoàn toàn ổn định vì bể chỉ chua khi pH tụt dưới 5,5",
          "2,22; quá liều kiềm nặng, cần châm axit trung hòa ngay lập tức",
          "0,45; tích tụ VFA báo hiệu nguy cơ chua hóa trước khi pH sập"
        ],
        "ans": 3,
        "exp": "VA / Alk = 1.260 / 2.800 = 0,45. Bể phân hủy kỵ khí ổn định luôn duy trì VA/Alk ở 0,10–0,25. Khi vượt 0,30–0,40, nhóm tạo axit đang lấn át nhóm metan hóa; pH = 6,9 chỉ tạm thời được giữ nhờ độ kiềm còn sót lại. Cần giảm tải nạp bùn tươi, kiểm tra gia nhiệt/khuấy trộn và bổ sung độ kiềm trước khi pH sập dưới 6,6."
      },
      "ch": "ch06"
    },
    {
      "id": "Q157",
      "tier": "t2",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "During a 15-minute Silt Density Index (SDI₁₅) test on UF-pretreated RO feedwater (at 30 psi through a 0.45 μm filter), initial 500 mL collection takes t_i = 21 s and final 500 mL collection after 15 min takes t_f = 30 s. What is SDI₁₅ and is the feed acceptable for spiral-wound RO membranes?",
        "opts": [
          "2.0; acceptable, meeting the ≤ 3.0 target for spiral-wound RO",
          "6.0; unacceptable, exceeding the 5.0 maximum RO feed limit",
          "0.30; acceptable, matching ultrapure deionized RO permeate",
          "4.67; marginal, indicating severe fouling requiring acid CIP"
        ],
        "ans": 0,
        "exp": "Using ASTM D4189: SDI₁₅ = [1 − (t_i / t_f)] / T × 100 = [1 − (21 / 30)] / 15 × 100 = (0.30 / 15) × 100 = 2.00. Spiral-wound RO OEMs typically require SDI₁₅ < 5.0 maximum and ≤ 3.0 preferred (healthy UF permeate normally achieves < 2.0–2.5; a sudden jump > 3.0 signals broken UF fibers)."
      },
      "vi": {
        "q": "Trong phép đo chỉ số mật độ bùn SDI₁₅ kéo dài 15 phút cho nước cấp vào màng RO sau lọc UF (áp suất 30 psi qua màng lọc 0,45 μm), thời gian hứng 500 mL ban đầu là t_i = 21 giây và sau 15 phút là t_f = 30 giây. Giá trị SDI₁₅ bằng bao nhiêu và có đạt yêu cầu cấp vào màng RO xoắn ốc không?",
        "opts": [
          "2,0; đạt chuẩn, thỏa mãn mục tiêu ≤ 3,0 cho màng RO xoắn ốc",
          "6,0; không đạt, vượt giới hạn tối đa 5,0 cho nước cấp RO",
          "0,30; đạt chuẩn, tương đương nước khử khoáng siêu tinh khiết",
          "4,67; sát ngưỡng nghẹt, báo hiệu cáu bẩn nặng cần rửa CIP"
        ],
        "ans": 0,
        "exp": "Theo tiêu chuẩn ASTM D4189: SDI₁₅ = [1 − (t_i / t_f)] / T × 100 = [1 − (21 / 30)] / 15 × 100 = (0,30 / 15) × 100 = 2,00. Các hãng màng RO xoắn ốc yêu cầu SDI₁₅ < 5,0 tối đa và khuyến nghị ≤ 3,0 (nước sau màng UF tốt thường đạt < 2,0–2,5; nếu SDI₁₅ vọt lên > 3,0 cần kiểm tra ngay rách sợi màng UF)."
      },
      "ch": "ch07"
    },
    {
      "id": "Q158",
      "tier": "t2",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Why must free chlorine be completely neutralized ahead of thin-film composite (TFC) polyamide RO membranes using Sodium Metabisulfite (SMBS, Na₂S₂O₅), what practical SMBS : Cl₂ dose ratio is used, and what ORP ceiling triggers RO feed shutdown?",
        "opts": [
          "Prevents iron fouling; dose 0.5 mg SMBS/mg Cl₂; trip below 650 mV ORP",
          "Prevents polyamide oxidation; dose 2.5–3.0 mg/mg; trip above 250–300 mV",
          "Prevents biofouling only; dose 5.0 mg SMBS/mg Cl₂; no ORP interlock",
          "Protects stainless piping; dose 1.0 mg SMBS/mg Cl₂; trip above 500 mV"
        ],
        "ans": 1,
        "exp": "Stoichiometrically, 1.34 mg Na₂S₂O₅ neutralizes 1.0 mg Cl₂ (Na₂S₂O₅ + 2 Cl₂ + 3 H₂O → 2 NaHSO₄ + 4 HCl), but real plants dose 2.5–3.0 mg/mg to cover dissolved oxygen side-reactions and chlorine spikes. Because polyamide TFC membranes suffer irreversible oxidation and loss of salt rejection from even 0.1 mg/L free Cl₂, online ORP interlocks trip RO feed above 250–300 mV."
      },
      "vi": {
        "q": "Vì sao bắt buộc phải khử sạch Clo tự do trước màng RO polyamide (TFC) bằng Sodium Metabisulfite (SMBS, Na₂S₂O₅), tỷ lệ châm thực tế SMBS : Cl₂ là bao nhiêu và ngưỡng ORP nào sẽ kích hoạt liên động dừng bơm RO?",
        "opts": [
          "Ngừa cáu cặn sắt; châm 0,5 mg SMBS/mg Cl₂; cắt khi ORP < 650 mV",
          "Tránh oxy hóa màng polyamide; châm 2,5–3,0 mg/mg; cắt ở > 250–300 mV",
          "Chỉ ngừa màng sinh học; châm 5,0 mg/mg Cl₂; không cần khóa ORP",
          "Chống ăn mòn ống inox; châm 1,0 mg/mg Cl₂; cắt khi ORP > 500 mV"
        ],
        "ans": 1,
        "exp": "Theo hóa lượng (Na₂S₂O₅ + 2 Cl₂ + 3 H₂O → 2 NaHSO₄ + 4 HCl), 1,34 mg SMBS khử 1,0 mg Cl₂; thực tế vận hành châm 2,5–3,0 mg/mg để bù phản ứng phụ với oxy hòa tan và biến động nồng độ. Do màng RO TFC polyamide bị oxy hóa phá hủy không phục hồi ngay cả ở 0,1 mg/L Clo tự do, cảm biến ORP liên động cắt hệ thống khi ORP vượt 250–300 mV."
      },
      "ch": "ch07"
    },
    {
      "id": "Q159",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "A rectangular horizontal-flow grit channel is 1.2 m wide with a water depth of 0.5 m and carries a flow of Q = 648 m³/h. Using the continuity equation (Q = A · v), what is the horizontal flow velocity v, and is it on target?",
        "opts": [
          "0.15 m/s; too slow, causing putrescible organics to settle with grit",
          "0.60 m/s; too fast, washing inorganic sand into downstream pumps",
          "0.30 m/s; on target, settling inorganic sand while suspending organics",
          "1.08 m/s; excessive scour velocity requiring immediate channel widening"
        ],
        "ans": 2,
        "exp": "Cross-sectional flow area A = 1.2 m × 0.5 m = 0.60 m². Converting flow to m³/s gives Q = 648 / 3,600 = 0.180 m³/s, so velocity v = Q / A = 0.180 / 0.60 = 0.30 m/s (≈ 1.0 ft/s), matching the textbook horizontal grit channel velocity that traps ≥ 0.21 mm sand while keeping lighter organics in suspension."
      },
      "vi": {
        "q": "Một kênh lắng cát chảy ngang tiết diện chữ nhật rộng 1,2 m, chiều sâu nước 0,5 m đang dẫn lưu lượng Q = 648 m³/h. Áp dụng phương trình liên tục (Q = A · v), vận tốc dòng chảy ngang v bằng bao nhiêu và có đạt chuẩn thiết kế không?",
        "opts": [
          "0,15 m/s; quá chậm, làm cặn hữu cơ dễ thối rữa lắng lẫn cùng cát",
          "0,60 m/s; quá nhanh, cuốn hạt cát sang gây mòn cánh bơm phía sau",
          "0,30 m/s; đạt chuẩn thiết kế, lắng sạch cát và giữ trôi cặn hữu cơ",
          "1,08 m/s; quá lớn gây xói mạnh, buộc phải mở rộng tiết diện kênh"
        ],
        "ans": 2,
        "exp": "Tiết diện ướt A = 1,2 × 0,5 = 0,60 m². Đổi lưu lượng sang m³/s: Q = 648 / 3.600 = 0,180 m³/s ⇒ Vận tốc v = 0,180 / 0,60 = 0,30 m/s — khớp chính xác mục tiêu thiết kế bể lắng cát ngang (~0,30 m/s), giúp tách sạch hạt cát vô cơ ≥ 0,21 mm trong khi vẫn giữ cặn hữu cơ nhẹ lơ lửng trôi tiếp."
      },
      "ch": "ch02"
    },
    {
      "id": "Q160",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A completely mixed mesophilic anaerobic digester (35 °C, no sludge recycle) has an active liquid volume of 1,500 m³ and is fed 60 m³/day of thickened raw sludge (4.5% TS). What is its detention time (HRT = SRT), and does it satisfy standard design?",
        "opts": [
          "10.0 days; too short, risking washout of slow-growing methanogens",
          "15.0 days; bare minimum, leaving no margin for peak sludge loads",
          "40.0 days; excessive, causing severe ammonia inhibition and foaming",
          "25.0 days; satisfactory, exceeding the 15–20 day mesophilic minimum"
        ],
        "ans": 3,
        "exp": "In a completely mixed digester without solids recycle, SRT equals HRT: SRT = V / Q = 1,500 m³ / 60 m³/d = 25.0 days. Standard high-rate mesophilic digesters (35 °C) require ≥ 15 days minimum (commonly designed for 20–30 days) to prevent methanogen washout and achieve ≥ 38% volatile solids reduction under US EPA 40 CFR 503 Class B."
      },
      "vi": {
        "q": "Một bể phân hủy bùn kỵ khí khuấy trộn hoàn toàn ở chế độ ưa ấm (35 °C, không tuần hoàn bùn) có thể tích hữu ích 1.500 m³ và tiếp nhận 60 m³/ngày bùn tươi đã nén (4,5% TS). Thời gian lưu bùn (HRT = SRT) của bể bằng bao nhiêu và có đạt chuẩn thiết kế không?",
        "opts": [
          "10,0 ngày; quá ngắn, dễ rửa trôi nhóm vi sinh metan hóa chậm lớn",
          "15,0 ngày; chạm ngưỡng tối thiểu, không còn biên dự phòng tải đỉnh",
          "40,0 ngày; quá dài, gây lãng phí thể tích và tăng tổn thất nhiệt",
          "25,0 ngày; đạt chuẩn, vượt ngưỡng tối thiểu 15–20 ngày chế độ ưa ấm"
        ],
        "ans": 3,
        "exp": "Trong bể phân hủy kỵ khí khuấy trộn hoàn toàn không tuần hoàn bùn, SRT = HRT = V / Q = 1.500 / 60 = 25,0 ngày. Bể phân hủy ưa ấm (35 °C) yêu cầu tối thiểu ≥ 15–20 ngày (thường thiết kế 20–30 ngày) để tránh rửa trôi cổ khuẩn metan sinh trưởng chậm và đạt hiệu suất khử chất rắn bay hơi ≥ 38%."
      },
      "ch": "ch06"
    },
    {
      "id": "Q161",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In a mesophilic anaerobic digester, raw feed sludge has 75% volatile solids (VS_in = 0.75) and digested sludge exits at 58% VS (VS_out = 0.58). Using the Van Kleeck equation, what is the true Volatile Solids Reduction (VSR%), and does it meet US EPA 40 CFR 503 Class B vector attraction reduction (≥ 38%)?",
        "opts": [
          "54.0%; passes the 38% EPA 503 Class B threshold",
          "22.7%; fails the 38% EPA 503 Class B threshold",
          "17.0%; fails the 38% EPA 503 Class B threshold",
          "68.4%; passes the 38% EPA 503 Class B threshold"
        ],
        "ans": 0,
        "exp": "Van Kleeck equation: VSR = (VS_in − VS_out) / [VS_in × (1 − VS_out)] = (0.75 − 0.58) / [0.75 × (1 − 0.58)] = 0.17 / 0.315 = 53.97% ≈ 54.0% (well above the 38% EPA 40 CFR 503 Class B requirement). Simple subtraction (17.0%) or (75 − 58)/75 = 22.7% is wrong because inert fixed ash mass stays constant while VS mass shrinks."
      },
      "vi": {
        "q": "Tại bể phân hủy kỵ khí ưa ấm, bùn tươi đầu vào có 75% chất hữu cơ bay hơi (VS_in = 0,75) và bùn sau phân hủy còn 58% VS (VS_out = 0,58). Theo công thức Van Kleeck, hiệu suất phân hủy chất hữu cơ thực (VSR%) là bao nhiêu và có đạt chuẩn giảm mùi/ruồi bọ Class B của US EPA 40 CFR 503 (≥ 38%) không?",
        "opts": [
          "54,0%; đạt vượt ngưỡng 38% của chuẩn EPA 503 Class B",
          "22,7%; không đạt ngưỡng 38% của chuẩn EPA 503 Class B",
          "17,0%; không đạt ngưỡng 38% của chuẩn EPA 503 Class B",
          "68,4%; đạt vượt ngưỡng 38% của chuẩn EPA 503 Class B"
        ],
        "ans": 0,
        "exp": "Công thức Van Kleeck: VSR = (VS_in − VS_out) / [VS_in × (1 − VS_out)] = (0,75 − 0,58) / [0,75 × (1 − 0,58)] = 0,17 / 0,315 = 53,97% ≈ 54,0% (vượt xa ngưỡng 38% của EPA 40 CFR 503 Class B). Trừ đơn giản (17,0%) hay tính (75 − 58)/75 = 22,7% đều sai vì 25% tro vô cơ trơ giữ nguyên khối lượng trong khi khối lượng VS giảm mạnh."
      },
      "ch": "ch06"
    },
    {
      "id": "Q162",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Lab titration of an anaerobic digester shows Volatile Acids (VA) = 1,050 mg/L as acetic acid and Total Alkalinity (Alk) = 2,500 mg/L as CaCO₃, while pH still reads a seemingly normal 6.95. What is the VA/Alk ratio and the immediate operator response?",
        "opts": [
          "0.21; stable digestion, increase raw sludge feed rate by 25%",
          "0.42; early souring warning, cut feed shock and buffer with NaHCO₃",
          "2.38; over-alkaline digester, inject hydrochloric acid immediately",
          "0.42; normal operation, maintain feed since pH remains near 7.0"
        ],
        "ans": 1,
        "exp": "VA/Alk = 1,050 / 2,500 = 0.42. Healthy digesters operate at 0.10–0.25; ratios of 0.35–0.50 give a 3–5 day early warning before bicarbonate alkalinity collapses and pH drops below 6.6 (> 0.50–0.80 indicates severe souring). Reducing sludge feed overload, verifying 35 °C heating/mixing, and buffering with NaHCO₃ rescues methanogens in time."
      },
      "vi": {
        "q": "Kết quả chuẩn độ mẫu bể phân hủy kỵ khí cho thấy Axit bay hơi (VA) = 1.050 mg/L (theo axit axetic) và Độ kiềm tổng (Alk) = 2.500 mg/L (theo CaCO₃), trong khi pH vẫn đọc 6,95 tưởng như bình thường. Tỷ số VA/Alk là bao nhiêu và người vận hành cần làm gì ngay?",
        "opts": [
          "0,21; hệ ổn định, tăng ngay lưu lượng nạp bùn tươi thêm 25%",
          "0,42; cảnh báo chua sớm, giảm sốc tải nạp và châm đệm NaHCO₃",
          "2,38; bể quá kiềm, châm ngay axit HCl để đưa pH về trung tính",
          "0,42; vẫn ổn định, giữ nguyên tải nạp do pH đang gần 7,0"
        ],
        "ans": 1,
        "exp": "VA/Alk = 1.050 / 2.500 = 0,42. Bể khỏe mạnh chạy ở 0,10–0,25; mức 0,35–0,50 là cảnh báo sớm trước 3–5 ngày khi hệ đệm bicacbonat sắp kiệt và pH sắp tụt dưới 6,6 (> 0,50 là chua bể nặng). Cần lập tức giảm sốc tải nạp bùn, kiểm tra gia nhiệt 35 °C và khuấy trộn, đồng thời bổ sung đệm NaHCO₃ để cứu hệ vi sinh sinh metan."
      },
      "ch": "ch06"
    },
    {
      "id": "Q163",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A plant plans to convert a mesophilic anaerobic digester (35 °C, Class B) to thermophilic operation (55 °C, Class A pathogen kill). Why must operators avoid parking the digester in the 42–48 °C temperature band, and what daily temperature drift limit applies?",
        "opts": [
          "Dual-species optimum accelerates foaming only; limit ±4.0–5.0 °C/d",
          "Methane solubility spikes and halts gas recovery; limit ±2.0–3.0 °C/d",
          "Thermal dead zone between optima causes VFA spikes; limit ±0.5–1.0 °C/d",
          "Only acidogens survive and raise alkalinity; limit ±8.0 °C/d"
        ],
        "ans": 2,
        "exp": "Anaerobic kinetics have two distinct optima: mesophilic (~35–37 °C) and thermophilic (~54–56 °C). Between 42 and 48 °C lies a biological thermal dead zone where mesophilic methanogens die off before thermophiles establish, triggering VFA spikes, gas collapse, and foam. Steady-state drift must stay within ±0.5 °C/d (thermophilic) to ±1.0 °C/d (mesophilic)."
      },
      "vi": {
        "q": "Nhà máy dự định chuyển đổi bể phân hủy kỵ khí từ chế độ ưa ấm (35 °C, bùn Class B) sang ưa nhiệt (55 °C, diệt mầm bệnh Class A). Vì sao vận hành tuyệt đối không được để nhiệt độ dừng lại trong vùng 42–48 °C và giới hạn dao động nhiệt hàng ngày là bao nhiêu?",
        "opts": [
          "Vùng tối ưu kép chỉ gây nổi bọt bề mặt nhẹ; giới hạn ±4,0–5,0 °C/ngày",
          "Độ hòa tan metan tăng đột ngột làm ngừng thu khí; giới hạn ±2,0–3,0 °C/ngày",
          "Vùng chết nhiệt giữa hai đỉnh tối ưu gây tăng VFA; giới hạn ±0,5–1,0 °C/ngày",
          "Chỉ vi khuẩn axit hóa tồn tại làm tăng độ kiềm; giới hạn ±8,0 °C/ngày"
        ],
        "ans": 2,
        "exp": "Động học kỵ khí có hai đỉnh tối ưu riêng biệt: ưa ấm (~35–37 °C) và ưa nhiệt (~54–56 °C). Giữa 42–48 °C là vùng chết nhiệt khiến vi sinh ưa ấm suy kiệt trong khi hệ ưa nhiệt chưa kịp phát triển, làm tăng vọt VFA, tụt biogas và trào bọt. Kiểm soát dao động nhiệt ổn định ở chế độ ưa nhiệt chặt hơn (±0,5 °C/ngày) so với ưa ấm (±1,0 °C/ngày)."
      },
      "ch": "ch06"
    },
    {
      "id": "Q164",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A mesophilic anaerobic digester suddenly erupts with thick, stable dark foam clogging gas lines and lifting pressure relief valves after the plant raised the Waste Activated Sludge (WAS) fraction in feed sludge from 30% to 70% during an aeration-basin scum bloom. What is the root cause and best control strategy?",
        "opts": [
          "Excess dissolved oxygen in primary sludge; sparge compressed air to break foam",
          "Low volatile solids loading; double hauled grease-trap waste feed overnight",
          "Excess ferric chloride dosing; suspend digester heating for 72 hours",
          "Hydrophobic WAS filaments stabilize biogas bubbles; waste scum and steady feed"
        ],
        "ans": 3,
        "exp": "Filamentous actinomycetes (Gordonia/Nocardia) and Microthrix parvicella carry hydrophobic mycolic acids that act as biosurfactants, survive anaerobically, and trap rising CH₄/CO₂ bubbles into persistent foam — especially when WAS share exceeds ~50% or feed/temperature fluctuates. Control begins upstream (wasting/disposing aeration scum separately, anoxic selector) plus steady WAS feed ratio and avoiding gas-recirculation mixing surges."
      },
      "vi": {
        "q": "Bể phân hủy kỵ khí ưa ấm đột ngột bùng phát lớp bọt đen dày đặc làm nghẹt đường ống biogas và bật van xả áp sau khi nhà máy tăng tỷ lệ bùn hoạt tính dư (WAS) nạp vào từ 30% lên 70% đúng đợt bể hiếu khí đang nổi váng. Nguyên nhân gốc và biện pháp xử lý hiệu quả nhất là gì?",
        "opts": [
          "Dư oxy hòa tan trong bùn sơ cấp; sục thêm không khí để phá vỡ lớp bọt",
          "Tải hữu cơ quá thấp; nạp gấp đôi bùn dầu mỡ từ xe bồn trong một đêm",
          "Dư muối sắt keo tụ; ngắt hệ thống gia nhiệt bể phân hủy trong 72 giờ",
          "Vi khuẩn sợi kỵ nước trong WAS giữ bọt khí; tách váng và ổn định nạp bùn"
        ],
        "ans": 3,
        "exp": "Các vi khuẩn sợi (Gordonia/Nocardia) và Microthrix parvicella có thành tế bào chứa axit mycolic kỵ nước đóng vai trò chất hoạt động bề mặt sinh học, tồn tại dai dẳng trong bể kỵ khí và giữ chặt bọt khí CH₄/CO₂ gây trào bọt — nhất là khi tỷ lệ WAS vượt ~50% hoặc tải nạp/nhiệt độ dao động. Phải tách thải riêng váng bể hiếu khí, ổn định tỷ lệ nạp WAS và tránh sốc khuấy trộn khí tuần hoàn."
      },
      "ch": "ch06"
    },
    {
      "id": "Q165",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A healthy mesophilic anaerobic digester receives 4,000 kg VS/day and achieves 55% Volatile Solids Reduction (VSR). Using a typical specific biogas yield of 0.90 m³ biogas/kg VS destroyed (range 0.8–1.1 m³/kg) with 65% CH₄ content, how much total biogas and pure methane (CH₄) are produced daily?",
        "opts": [
          "1,980 m³/d biogas and 1,287 m³/d CH₄",
          "3,600 m³/d biogas and 2,340 m³/d CH₄",
          "1,080 m³/d biogas and 702 m³/d CH₄",
          "4,000 m³/d biogas and 2,600 m³/d CH₄"
        ],
        "ans": 0,
        "exp": "Step 1: VS destroyed = 4,000 kg/d × 0.55 = 2,200 kg VS/d. Step 2: Total biogas = 2,200 × 0.90 = 1,980 m³/d. Step 3: Pure CH₄ = 1,980 × 0.65 = 1,287 m³/d. (At ~9.97 kWh_th/Nm³ CH₄ and 35% CHP electrical efficiency, this produces ~4,490 kWh/d of renewable plant electricity!)"
      },
      "vi": {
        "q": "Một bể phân hủy kỵ khí ưa ấm khỏe mạnh tiếp nhận 4.000 kg VS/ngày và đạt hiệu suất phân hủy VSR = 55%. Với suất sinh khí biogas tiêu biểu 0,90 m³/kg VS bị phân hủy (dải 0,8–1,1 m³/kg) và hàm lượng 65% CH₄, lượng biogas tổng và khí metan (CH₄) tinh khiết sinh ra mỗi ngày là bao nhiêu?",
        "opts": [
          "1.980 m³/ngày biogas và 1.287 m³/ngày CH₄",
          "3.600 m³/ngày biogas và 2.340 m³/ngày CH₄",
          "1.080 m³/ngày biogas và 702 m³/ngày CH₄",
          "4.000 m³/ngày biogas và 2.600 m³/ngày CH₄"
        ],
        "ans": 0,
        "exp": "Bước 1: Lượng VS bị phân hủy = 4.000 × 0,55 = 2.200 kg VS/ngày. Bước 2: Tổng biogas = 2.200 × 0,90 = 1.980 m³/ngày. Bước 3: Khí CH₄ nguyên chất = 1.980 × 0,65 = 1.287 m³/ngày (đủ phát ~4.490 kWh điện/ngày qua tổ máy phát điện CHP hiệu suất 35%)."
      },
      "ch": "ch06"
    },
    {
      "id": "Q166",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A 2-basin Sequencing Batch Reactor (SBR) runs a 6.0-hour dry-weather cycle (Fill 1.5 h, React 2.5 h, Settle 1.0 h, Decant 0.75 h, Idle 0.25 h). When heavy storm inflow forces PLC Storm Mode (4.0-hour cycle), which phase adjustment is operationally sound without causing effluent TSS washout?",
        "opts": [
          "Shorten Settle to 10–15 min while extending Idle and React to maintain treatment",
          "Eliminate Idle and shorten React/Fill while protecting at least 40–50 min of Settle",
          "Run aeration blowers continuously through Settle and Decant to keep DO above 4 mg/L",
          "Skip Decant completely and allow mixed liquor to overflow the emergency weir"
        ],
        "ans": 1,
        "exp": "In SBR Storm Mode, Idle is purely hydraulic buffer and is dropped first, followed by shortening React/Fill (storm sewage is diluted, needing less oxidation time). Settle time MUST be protected (typically ≥ 40–50 min minimum) so the sludge blanket clears the floating decanter and prevents effluent TSS washout."
      },
      "vi": {
        "q": "Hệ thống bể SBR gồm 2 đơn nguyên chạy chu kỳ mùa khô 6,0 giờ (Nạp 1,5 h, Phản ứng 2,5 h, Lắng 1,0 h, Xả nước 0,75 h, Chờ 0,25 h). Khi mưa bão buộc PLC chuyển sang Chế độ Mưa (chu kỳ 4,0 giờ), cách cắt giảm thời gian pha nào đúng kỹ thuật để không gây trôi bùn đầu ra?",
        "opts": [
          "Rút ngắn pha Lắng xuống 10–15 phút, kéo dài pha Chờ và Phản ứng để bù xử lý",
          "Cắt bỏ pha Chờ và rút ngắn pha Phản ứng/Nạp, giữ pha Lắng tối thiểu 40–50 phút",
          "Chạy máy thổi khí liên tục qua pha Lắng và Xả nước để duy trì DO trên 4 mg/L",
          "Bỏ qua pha Xả nước và cho bùn hoạt tính tràn tự do qua máng xả sự cố"
        ],
        "ans": 1,
        "exp": "Trong chế độ mưa của SBR, pha Chờ (Idle) là đệm thủy lực nên bị cắt bỏ đầu tiên, tiếp đến rút ngắn pha Phản ứng/Nạp (do nước mưa đã pha loãng tải BOD). Thời gian pha Lắng bắt buộc bảo vệ ở mức tối thiểu an toàn (≥ 40–50 phút) để lớp bùn hạ thấp dưới ống decanter, tránh hút bùn lơ lửng ra đầu ra."
      },
      "ch": "ch05"
    },
    {
      "id": "Q167",
      "tier": "t3",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 3-basin SBR treats an average flow Q_avg = 3,600 m³/d (150 m³/h). Each basin completes 4 cycles/day (12 staggered decants/day total, one basin decanting at a time), and each decant lasts 48 minutes (0.80 h). What is the instantaneous decanter discharge rate and surge factor relative to Q_avg?",
        "opts": [
          "150 m³/h (1.0× Q_avg)",
          "250 m³/h (1.67× Q_avg)",
          "375 m³/h (2.5× Q_avg)",
          "300 m³/h (2.0× Q_avg)"
        ],
        "ans": 2,
        "exp": "Volume per decant = 3,600 m³/d ÷ 12 decants/d = 300 m³/decant. Instantaneous decant flow = 300 m³ ÷ 0.80 h = 375 m³/h. Surge factor = 375 / 150 = 2.50× Q_avg (within the classic 2–3× SBR decanter surge band). Because SBRs discharge intermittently, downstream cloth filters, UV banks, or chlorine contact basins must either include an effluent equalization basin or be sized for 2–3× (or higher in 2-basin plants) peak decant flow."
      },
      "vi": {
        "q": "Trạm SBR gồm 3 bể xử lý lưu lượng trung bình Q_tb = 3.600 m³/ngày (150 m³/h). Mỗi bể chạy 4 chu kỳ/ngày (tổng 12 lần xả lệch pha/ngày, mỗi thời điểm chỉ 1 bể xả), mỗi lần xả kéo dài 48 phút (0,80 giờ). Lưu lượng xả tức thời của decanter và hệ số xung đỉnh so với Q_tb là bao nhiêu?",
        "opts": [
          "150 m³/h (1,0× Q_tb)",
          "250 m³/h (1,67× Q_tb)",
          "375 m³/h (2,5× Q_tb)",
          "300 m³/h (2,0× Q_tb)"
        ],
        "ans": 2,
        "exp": "Thể tích mỗi lần xả = 3.600 ÷ 12 = 300 m³. Lưu lượng xả tức thời = 300 ÷ 0,80 = 375 m³/h. Hệ số xung đỉnh = 375 / 150 = 2,50× Q_tb (nằm đúng dải xung đỉnh 2–3× kinh điển của SBR). Do SBR xả theo mẻ gián đoạn, các công trình phía sau (lọc đĩa, UV, bể tiếp xúc khử trùng) bắt buộc có bể điều hòa sau SBR hoặc thiết kế chịu lưu lượng đỉnh 2–3× Q_tb."
      },
      "ch": "ch05"
    },
    {
      "id": "Q168",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An SBR operates with Top Water Level (TWL) = 5.0 m, Bottom Water Level (BWL, lowest decanter elevation) = 3.5 m, and MLSS = 3,500 mg/L (3.5 g/L). Using the settled-blanket depth estimate H_b ≈ TWL × (MLSS_g/L × SVI / 1,000), what happens to the clear-water buffer (ΔH = BWL − H_b) when filamentous bulking pushes SVI from 100 to 180 mL/g?",
        "opts": [
          "Remains unchanged at 1.75 m because SVI does not affect settled blanket depth",
          "Increases to 3.00 m as settled blanket depth drops to 0.50 m",
          "Increases from 1.75 m to 2.80 m because filamentous flocs compact more densely",
          "Drops from 1.75 m to 0.35 m, falling below the 0.6–1.0 m clear-water margin"
        ],
        "ans": 3,
        "exp": "At SVI = 100 mL/g: H_b = 5.0 × (3.5 × 100 / 1,000) = 1.75 m → ΔH = 3.50 − 1.75 = 1.75 m (safe ≥ 0.6–1.0 m). At SVI = 180 mL/g: H_b = 5.0 × (3.5 × 180 / 1,000) = 3.15 m → ΔH collapses to 3.50 − 3.15 = 0.35 m. With < 0.6 m clearance, suction vortices pull sludge straight into the decanter. Immediate fixes: increase WAS wasting to lower MLSS, raise BWL / reduce decant depth, extend Settle, and restore the anoxic selector."
      },
      "vi": {
        "q": "Một bể SBR có mực nước cao nhất TWL = 5,0 m, mực nước thấp nhất sau xả BWL = 3,5 m và MLSS = 3.500 mg/L (3,5 g/L). Ước tính chiều cao lớp bùn lắng H_b ≈ TWL × (MLSS_g/L × SVI / 1.000), lớp đệm nước trong (ΔH = BWL − H_b) biến đổi thế nào khi bùn khó lắng đẩy SVI từ 100 lên 180 mL/g?",
        "opts": [
          "Giữ nguyên 1,75 m vì chỉ số SVI không ảnh hưởng tới chiều cao lớp bùn lắng",
          "Tăng lên 3,00 m do chiều cao lớp bùn hạ xuống còn 0,50 m",
          "Tăng từ 1,75 m lên 2,80 m do bông bùn sợi nén chặt hơn khi lắng",
          "Giảm từ 1,75 m xuống 0,35 m, thấp hơn khoảng đệm nước trong tối thiểu 0,6–1,0 m"
        ],
        "ans": 3,
        "exp": "Ở SVI = 100 mL/g: H_b = 5,0 × (3,5 × 100 / 1.000) = 1,75 m ⇒ ΔH = 3,50 − 1,75 = 1,75 m (an toàn ≥ 0,6–1,0 m). Khi SVI = 180 mL/g: H_b = 5,0 × (3,5 × 180 / 1.000) = 3,15 m ⇒ ΔH tụt còn 3,50 − 3,15 = 0,35 m (< 0,6 m). Dòng xoáy hút của decanter sẽ kéo thẳng bùn ra ngoài. Cần tăng xả bùn dư hạ MLSS, nâng BWL, kéo dài pha Lắng và khôi phục pha Nạp thiếu khí."
      },
      "ch": "ch05"
    },
    {
      "id": "Q169",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a biological nutrient removal (BNR) SBR, operators convert the first 45 minutes of Fill from aerated fill to mixed, un-aerated ANOXIC Fill, denitrifying 20 mg/L of residual NO₃⁻-N using raw influent BOD. What three simultaneous benefits are achieved?",
        "opts": [
          "Internal-carbon denitrification, ~71.4 mg/L CaCO₃ alkalinity recovery, and bulking control",
          "Inhibition of nitrifying bacteria, chemical phosphorus precipitation, and lower pH",
          "Higher blower efficiency, complete ammonia oxidation, and lower MLSS concentration",
          "Elimination of the Settle phase, doubled sludge yield, and full phosphorus removal"
        ],
        "ans": 0,
        "exp": "Mixed Anoxic Fill delivers three simultaneous advantages in BNR SBRs: (1) heterotrophs consume raw influent readily biodegradable COD (rbCOD) to reduce residual NO₃⁻ from the previous cycle to N₂ gas (saving aeration O₂ and external carbon such as methanol), (2) denitrification recovers 3.57 × 20 = 71.4 mg/L CaCO₃ alkalinity (half of nitrification's 7.14 demand), and (3) a high-F/M feast-famine selector gradient favors dense floc-formers over low-F/M filaments."
      },
      "vi": {
        "q": "Trong bể SBR xử lý dinh dưỡng sinh học (BNR), người vận hành chuyển 45 phút đầu pha Nạp từ sục khí sang Nạp THIẾU KHÍ có khuấy trộn (tắt máy thổi khí), khử nitrat được 20 mg/L NO₃⁻-N tồn dư nhờ BOD đầu vào. Ba lợi ích đồng thời đạt được là gì?",
        "opts": [
          "Khử nitrat bằng cacbon nội tại, thu hồi ~71,4 mg/L độ kiềm CaCO₃ và ức chế bùn nổi sợi",
          "Ức chế hoàn toàn vi khuẩn nitrat hóa, kết tủa hóa học phốt pho và hạ pH",
          "Tăng hiệu suất điện máy thổi khí, oxy hóa hoàn toàn amoni và giảm nồng độ MLSS",
          "Loại bỏ hoàn toàn pha Lắng, tăng sinh khối bùn dư và hấp thu hết phốt pho"
        ],
        "ans": 0,
        "exp": "Nạp thiếu khí khuấy trộn là kỹ thuật cốt lõi của SBR hiện đại: (1) vi khuẩn dị dưỡng dùng ngay rbCOD nước thải thô để khử NO₃⁻ chu kỳ trước thành khí N₂ (tiết kiệm oxy và không tốn nguồn cacbon ngoài như methanol), (2) thu hồi 3,57 × 20 = 71,4 mg/L độ kiềm CaCO₃ (bù một nửa lượng 7,14 bị tiêu hao khi nitrat hóa), và (3) tạo hiệu ứng chọn lọc 'no–đói' F/M cao (gradien cơ chất lớn) giúp vi khuẩn tạo bông đặc thắng thế vi khuẩn sợi."
      },
      "ch": "ch05"
    },
    {
      "id": "Q170",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "To reduce brine disposal volume, an operator proposes raising a brackish RO skid's recovery from 75% to 90% on a feed containing 35 mg/L reactive silica (SiO₂). Using Concentration Factor CF = 1 / (1 − R), how do CF and bulk brine SiO₂ change?",
        "opts": [
          "CF rises from 4.0× to 4.6× (15% increase), raising brine SiO₂ from 140 to 161 mg/L",
          "CF rises from 4.0× to 10.0× (2.5× jump), raising brine SiO₂ from 140 to 350 mg/L",
          "CF drops from 1.33× to 1.11×, lowering brine SiO₂ from 47 to 39 mg/L",
          "CF stays constant at 5.0×, keeping brine SiO₂ unchanged at 175 mg/L"
        ],
        "ans": 1,
        "exp": "At R = 0.75: CF = 1 / (1 − 0.75) = 4.0× → bulk brine SiO₂ = 35 × 4.0 = 140 mg/L (manageable with antiscalant). At R = 0.90: CF = 1 / (1 − 0.90) = 10.0× → bulk brine SiO₂ = 35 × 10.0 = 350 mg/L (even higher at the membrane wall due to concentration polarization β), exceeding antiscalant limits and causing severe tail-element silica scaling. A +15% recovery increase multiplies scaling load by 2.5×."
      },
      "vi": {
        "q": "Để giảm lượng nước thải đậm đặc (brine), nhân viên vận hành đề xuất tăng tỷ lệ thu hồi của hệ RO nước lợ từ 75% lên 90% với nước cấp có 35 mg/L silic hòa tan (SiO₂). Theo hệ số cô đặc CF = 1 / (1 − R), CF và nồng độ SiO₂ trong dòng thải thay đổi thế nào?",
        "opts": [
          "CF tăng từ 4,0× lên 4,6× (tăng 15%), đẩy SiO₂ dòng thải từ 140 lên 161 mg/L",
          "CF tăng từ 4,0× lên 10,0× (gấp 2,5 lần), đẩy SiO₂ dòng thải từ 140 lên 350 mg/L",
          "CF giảm từ 1,33× xuống 1,11×, hạ SiO₂ dòng thải từ 47 xuống 39 mg/L",
          "CF giữ nguyên ở 5,0×, giữ SiO₂ dòng thải không đổi ở 175 mg/L"
        ],
        "ans": 1,
        "exp": "Ở R = 75%: CF = 1 / (1 − 0,75) = 4,0× ⇒ SiO₂ dòng brine = 35 × 4,0 = 140 mg/L (an toàn khi có hóa chất chống cáu cặn). Ở R = 90%: CF = 1 / (1 − 0,90) = 10,0× ⇒ SiO₂ vọt lên 35 × 10,0 = 350 mg/L (vượt ngưỡng chịu tải của antiscalant, chưa kể phân cực nồng độ β tại bề mặt màng), gây đóng cặn silic nghiêm trọng ở màng cuối. Tăng thu hồi thêm 15% làm tải cô đặc tăng gấp 2,5 lần."
      },
      "ch": "ch07"
    },
    {
      "id": "Q171",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In a 2-stage (2:1 array) brackish water RO train, Stage 1 differential pressure (ΔP₁) climbs +45% over two weeks while Stage 2 ΔP₂ barely changes, and feed SDI₁₅ has drifted to 4.5. How do Stage 1 vs. Stage 2 fouling diagnostics differ?",
        "opts": [
          "Stage 1 ΔP indicates CaCO₃ mineral scaling; Stage 2 ΔP indicates coarse particulate silt",
          "Stage 1 and Stage 2 both foul uniformly from free chlorine oxidation of the membrane",
          "Stage 1 suffers particulate/colloid and biological fouling; Stage 2 suffers mineral scaling",
          "Stage 1 ΔP indicates mechanical compaction; Stage 2 ΔP indicates low feed temperature"
        ],
        "ans": 2,
        "exp": "Always read RO differential pressure stage-by-stage: Lead elements (Stage 1) act as a mechanical/biological filter catching suspended colloids (high SDI₁₅ > 3) and growing biofilm where biodegradable nutrients enter first. Tail elements (Stage 2) experience maximum Concentration Factor (CF) and concentration polarization, so mineral scale (CaCO₃, CaSO₄/gypsum, SiO₂) always precipitates there first."
      },
      "vi": {
        "q": "Trong hệ RO nước lợ 2 cấp (cấu hình 2:1), độ chênh áp cấp 1 (ΔP₁) tăng vọt +45% trong hai tuần trong khi ΔP₂ cấp 2 hầu như không đổi, kèm chỉ số SDI₁₅ nước cấp trôi lên 4,5. Cách chẩn đoán tắc nghẽn giữa Cấp 1 và Cấp 2 khác nhau như thế nào?",
        "opts": [
          "Cấp 1 bị cáu cặn khoáng CaCO₃; Cấp 2 bị tắc cặn cát thô và chất lơ lửng",
          "Cấp 1 và Cấp 2 tắc nghẽn đồng đều do quá trình oxy hóa clo tự do",
          "Cấp 1 bị tắc cặn keo/lơ lửng và màng vi sinh; Cấp 2 bị đóng cáu cặn khoáng",
          "Cấp 1 bị nén ép màng cơ học; Cấp 2 tăng chênh áp do nhiệt độ nước cấp thấp"
        ],
        "ans": 2,
        "exp": "Chẩn đoán RO bắt buộc theo dõi ΔP từng cấp: Cấp 1 (màng đầu nguồn) chặn cặn lơ lửng/keo (khi SDI₁₅ > 3) và nuôi màng sinh học (biofouling) từ nguồn dinh dưỡng đầu vào nên ΔP₁ tăng trước. Cấp 2 (màng cuối dãy) chịu hệ số cô đặc CF và phân cực nồng độ lớn nhất nên cáu cặn khoáng (CaCO₃, CaSO₄, SiO₂) luôn kết tinh ở đây trước."
      },
      "ch": "ch07"
    },
    {
      "id": "Q172",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "A water-reuse RO feed contains 36 mg/L dissolved reactive silica (SiO₂) at 25 °C (pH 7.5). Using typical amorphous silica brine ceilings of 120 mg/L WITHOUT antiscalant vs. 240 mg/L WITH a silica-dispersant antiscalant (neglecting polarization β for screening), what is the maximum safe RO recovery in each case?",
        "opts": [
          "50% without antiscalant vs. 75% with antiscalant",
          "30% without antiscalant vs. 60% with antiscalant",
          "80% without antiscalant vs. 95% with antiscalant",
          "70% without antiscalant vs. 85% with antiscalant"
        ],
        "ans": 3,
        "exp": "Since C_brine = C_feed / (1 − R), maximum recovery R_max = 1 − (C_feed / C_limit). Without antiscalant: CF_max = 120 / 36 = 3.33× → R_max = 1 − 36/120 = 0.70 = 70.0%. With antiscalant: CF_max = 240 / 36 = 6.67× → R_max = 1 − 36/240 = 0.85 = 85.0%. (In detailed membrane projection software, wall polarization β ≈ 1.1–1.2 lowers design R by another ~2–4% margin.)"
      },
      "vi": {
        "q": "Nước cấp hệ RO tái sử dụng chứa 36 mg/L silic hòa tan (SiO₂) ở 25 °C (pH 7,5). Lấy giới hạn hòa tan SiO₂ trong dòng brine là 120 mg/L khi KHÔNG dùng antiscalant và 240 mg/L khi CÓ dùng antiscalant phân tán silic (bỏ qua β khi tính sơ bộ), tỷ lệ thu hồi RO an toàn tối đa trong hai trường hợp là bao nhiêu?",
        "opts": [
          "50% khi không dùng và 75% khi có antiscalant",
          "30% khi không dùng và 60% khi có antiscalant",
          "80% khi không dùng và 95% khi có antiscalant",
          "70% khi không dùng và 85% khi có antiscalant"
        ],
        "ans": 3,
        "exp": "Từ C_brine = C_feed / (1 − R) ⇒ R_max = 1 − (C_feed / C_giới_hạn). Không có antiscalant: R_max = 1 − 36/120 = 70,0% (CF = 3,33×). Có antiscalant: R_max = 1 − 36/240 = 85,0% (CF = 6,67×). Khi chạy phần mềm thiết kế màng thực tế, hệ số phân cực nồng độ β ≈ 1,1–1,2 sẽ trừ thêm ~2–4% biên an toàn."
      },
      "ch": "ch07"
    },
    {
      "id": "Q173",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In polyamide RO Clean-in-Place (CIP), what are the correct pH regimes for dissolving inorganic CaCO₃/iron scale versus stripping organic biofilm/silica—and what normalized performance shift triggers a CIP?",
        "opts": [
          "pH 2–3 acid for scale, pH 11–12 alkaline for biofilm/silica; trigger at −10–15% flow or +15% ΔP",
          "pH 11–12 alkaline for scale, pH 2–3 acid for biofilm/silica; trigger at −50% flow or +50% ΔP",
          "pH 7 free chlorine soak (50 mg/L NaOCl) for both foulants; trigger at −25% flow or +30% ΔP",
          "pH 7 hot water flush (65 °C) without chemicals for both; trigger at −40% flow or +40% ΔP"
        ],
        "ans": 0,
        "exp": "Industry membrane guidelines (DuPont FilmTec / Hydranautics) trigger CIP at −10–15% normalized permeate flow, +15% vessel ΔP, or +10% salt passage—waiting until −30–50% causes irreversible spacer plugging. Low-pH citric/HCl (pH 2–3) dissolves inorganic CaCO₃/Fe/Mn scale; high-pH NaOH + surfactant/EDTA (pH 11–12, ≤ 35 °C) lifts organics, biofilm, and polymerized silica. Never expose polyamide RO to free chlorine."
      },
      "vi": {
        "q": "Trong quy trình rửa hóa chất tại chỗ (CIP) cho màng RO polyamide, dải pH chuẩn để hòa tan cáu cặn vô cơ CaCO₃/sắt so với bóc tách màng vi sinh/silic là gì — và ngưỡng suy giảm hiệu suất chuẩn hóa nào báo hiệu cần rửa CIP?",
        "opts": [
          "Axit pH 2–3 khử cặn vô cơ, Kiềm pH 11–12 khử vi sinh/silic; rửa khi lưu lượng −10–15% hoặc ΔP +15%",
          "Kiềm pH 11–12 khử cặn vô cơ, Axit pH 2–3 khử vi sinh/silic; rửa khi lưu lượng −50% hoặc ΔP +50%",
          "Ngâm clo tự do 50 mg/L NaOCl ở pH 7 cho cả hai loại cặn; rửa khi lưu lượng −25% hoặc ΔP +30%",
          "Xả nước cất nóng 65 °C ở pH 7 không hóa chất cho cả hai; rửa khi lưu lượng −40% hoặc ΔP +40%"
        ],
        "ans": 0,
        "exp": "Hướng dẫn các hãng màng (DuPont FilmTec / Hydranautics) quy định rửa CIP ngay khi lưu lượng thấm chuẩn hóa giảm 10–15%, ΔP tăng +15%, hoặc độ lọt muối tăng +10% (để muộn tới −30–50% sẽ tắc chết lưới đệm). CIP Axit (pH 2–3, axit citric/HCl) hòa tan cặn vô cơ CaCO₃/Fe/Mn; CIP Kiềm (pH 11–12, ≤ 35 °C, NaOH + SDS/EDTA) bóc màng sinh học, hữu cơ và silic. Tuyệt đối không dùng clo tự do cho màng RO polyamide."
      },
      "ch": "ch07"
    },
    {
      "id": "Q174",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Thin-Film Composite (TFC) polyamide RO membranes have a strict free chlorine tolerance of < 0.05 mg/L (< 1,000 ppm·h lifetime exposure). If chlorinated UF filtrate enters an RO skid at 2.0 mg/L free Cl₂, what failure occurs without dechlorination, and what practical Sodium Bisulfite (NaHSO₃) dose is used?",
        "opts": [
          "Reversible CaCO₃ scaling on feed spacers; dose 0.5–1.0 mg/L NaHSO₃",
          "Irreversible polyamide oxidation spiking salt passage; dose 5–6 mg/L NaHSO₃",
          "Higher salt rejection with slight flux drop; no NaHSO₃ dosing required",
          "Corrosion of fiberglass pressure vessels only; dose 1.5–2.0 mg/L NaHSO₃"
        ],
        "ans": 1,
        "exp": "Free chlorine (HOCl/OCl⁻) attacks the aromatic amide cross-links of TFC polyamide membranes, permanently widening pores so salt passage and permeate TDS skyrocket while feed pressure drops (a classic oxidation fingerprint). Stoichiometric dechlorination needs 1.47 mg NaHSO₃ per mg Cl₂; field design uses 2.5–3.0 mg/mg (~5–6 mg/L for 2.0 mg/L Cl₂) to offset dissolved O₂ side-reactions, interlocked with redundant ORP meters (target ORP < 250–300 mV)."
      },
      "vi": {
        "q": "Màng RO polyamide dạng màng mỏng phức hợp (TFC) chỉ chịu được clo tự do < 0,05 mg/L (< 1.000 ppm·giờ cả vòng đời). Nếu nước sau lọc UF còn 2,0 mg/L clo tự do đi vào cụm RO mà không khử clo, hư hại gì xảy ra và liều Natri Bisunfit (NaHSO₃) thực tế cần châm là bao nhiêu?",
        "opts": [
          "Tạo lớp cáu cặn CaCO₃ có thể rửa sạch; châm 0,5–1,0 mg/L NaHSO₃",
          "Oxy hóa vĩnh viễn màng polyamide làm tăng vọt độ lọt muối; châm 5–6 mg/L NaHSO₃",
          "Tăng khả năng khử muối kèm giảm nhẹ thông lượng; không cần châm NaHSO₃",
          "Chỉ ăn mòn vỏ áp lực composite FRP; châm 1,5–2,0 mg/L NaHSO₃"
        ],
        "ans": 1,
        "exp": "Clo tự do (HOCl/OCl⁻) tấn công cắt đứt liên kết chéo amit thơm của màng RO polyamide TFC, khiến lỗ màng mở rộng vĩnh viễn: độ lọt muối và TDS nước thấm tăng vọt trong khi áp suất cấp giảm (dấu hiệu điển hình của oxy hóa màng). Tỷ lệ hóa học là 1,47 mg NaHSO₃/mg Cl₂, nhưng thực tế châm 2,5–3,0 mg/mg (~5–6 mg/L cho 2,0 mg/L Cl₂) để bù phần phản ứng với O₂ hòa tan, kèm khóa liên động cảm biến ORP dự phòng kép (mục tiêu ORP < 250–300 mV)."
      },
      "ch": "ch07"
    },
    {
      "id": "Q175",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a 5-Stage Bardenpho biological nutrient removal (BNR) plant targeting TN < 3 mg/L and TP < 0.5 mg/L, effluent PO₄³⁻-P suddenly climbs from 0.4 to 3.2 mg/L after RAS nitrate (NO₃⁻-N) entering the front Anaerobic zone rises to 8 mg/L. Why did EBPR fail, and what process modification resolves it?",
        "opts": [
          "PAOs require higher nitrate to release phosphorus; increase internal nitrate recycle",
          "High aerobic DO in Stage 3 precipitates phosphorus; lower aerobic DO below 0.5 mg/L",
          "Denitrifiers consume VFAs using RAS NO₃⁻; add a RAS pre-anoxic zone (Johannesburg/UCT)",
          "Stage 4 anoxic zone consumes VFAs prematurely; bypass Stage 4 directly into Stage 5"
        ],
        "ans": 2,
        "exp": "Enhanced Biological Phosphorus Removal (EBPR) requires a true anaerobic zone (zero O₂ and zero NO₃⁻) so Polyphosphate-Accumulating Organisms (PAOs) can sequester volatile fatty acids (VFAs) as intracellular PHA. When RAS brings 8 mg/L NO₃⁻-N into the anaerobic zone, ordinary heterotrophs consume ~35–50 mg/L of rbCOD/VFA reducing nitrate instead. Routing RAS through a dedicated pre-anoxic zone (Johannesburg or UCT layout), boosting VFA fermentation, and curbing excess aeration/recycle NO₃⁻ resolves the failure."
      },
      "vi": {
        "q": "Tại nhà máy Bardenpho 5 bậc (mục tiêu TN < 3 mg/L, TP < 0,5 mg/L), nồng độ PO₄³⁻-P đầu ra đột ngột vọt từ 0,4 lên 3,2 mg/L khi dòng bùn tuần hoàn RAS mang 8 mg/L NO₃⁻-N quay về ngăn Kỵ khí đầu tiên. Vì sao cơ chế khử Phốt pho sinh học (EBPR) sụp đổ và giải pháp công nghệ là gì?",
        "opts": [
          "Vi khuẩn PAO cần nhiều nitrat hơn để nhả phốt pho; tăng tuần hoàn nội chứa nitrat",
          "DO cao ở ngăn hiếu khí bậc 3 kết tủa phốt pho; hạ DO hiếu khí xuống dưới 0,5 mg/L",
          "Vi khuẩn khử nitrat chiếm mất VFA do NO₃⁻ từ RAS; thêm ngăn tiền thiếu khí (Johannesburg/UCT)",
          "Ngăn thiếu khí bậc 4 tiêu thụ sớm VFA; chuyển dòng đi tắt bỏ qua ngăn bậc 4"
        ],
        "ans": 2,
        "exp": "Để khử Phốt pho sinh học tăng cường (EBPR), ngăn Kỵ khí phải hoàn toàn không có cả O₂ lẫn NO₃⁻ thì vi khuẩn PAO mới hấp thu axit béo bay hơi (VFA) tạo dự trữ PHA. Khi RAS mang 8 mg/L NO₃⁻-N về, vi khuẩn dị dưỡng dùng ngay ~35–50 mg/L rbCOD/VFA để khử nitrat, làm PAO mất lợi thế cạnh tranh. Giải pháp là dẫn RAS qua ngăn tiền thiếu khí khử NO₃⁻ (cấu hình Johannesburg hoặc UCT), kết hợp tăng lên men tạo VFA và kiểm soát DO/tuần hoàn dư."
      },
      "ch": "ch05"
    },
    {
      "id": "Q176",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A submerged hollow-fiber MBR running at constant net flux of 20 LMH experiences a rapid 'TMP jump' from 0.18 bar to 0.55 bar within 48 hours after one membrane-scour blower trips offline. What happened to membrane permeability (LMH/bar), what caused the sudden exponential jump, and what is the recovery action?",
        "opts": [
          "Rose from 36 to 111 LMH/bar due to pore dilation; double permeate flux to flush fibers",
          "Stayed constant at 20 LMH/bar due to steady flux; replace coarse grids with fine diffusers",
          "Fell from 111 to 36 LMH/bar due to low MLSS; halt wasting to raise MLSS above 18,000 mg/L",
          "Fell from 111 to 36 LMH/bar due to lost air scour above critical flux; restore scour and CIP"
        ],
        "ans": 3,
        "exp": "Permeability K = Flux / TMP. Initial K₁ = 20 / 0.18 = 111.1 LMH/bar; fouled K₂ = 20 / 0.55 = 36.4 LMH/bar (a 67.3% drop). In MBRs, coarse-bubble air scouring (SAD_m ≈ 0.3–0.5 Nm³/m²·h) creates cross-flow shear to keep cake off fibers. Losing air scour collapses critical flux: uneven pore blocking forces open pores above critical flux, compressing a dense EPS cake layer and triggering an exponential TMP jump. Restore coarse air scour immediately, lower flux/relax, and run a NaOCl/citric recovery CIP."
      },
      "vi": {
        "q": "Hệ MBR sợi rỗng nhúng chìm chạy ở thông lượng thực không đổi 20 LMH bỗng xảy ra hiện tượng 'nhảy áp xuyên màng (TMP jump)' từ 0,18 bar lên 0,55 bar chỉ trong 48 giờ sau khi một máy thổi khí sục rửa màng bị sự cố dừng máy. Độ thấm màng (LMH/bar) đã biến đổi ra sao, nguyên nhân nào gây nhảy áp đột ngột và cách khắc phục?",
        "opts": [
          "Tăng từ 36 lên 111 LMH/bar do giãn lỗ màng; tăng gấp đôi thông lượng để đẩy cặn",
          "Giữ nguyên 20 LMH/bar do thông lượng ổn định; thay ống bọt thô dưới màng bằng đĩa bọt mịn",
          "Giảm từ 111 xuống 36 LMH/bar do MLSS thấp; ngừng xả bùn dư để nâng MLSS vượt 18.000 mg/L",
          "Giảm từ 111 xuống 36 LMH/bar do mất khí sục vượt thông lượng tới hạn; khôi phục sục khí và CIP"
        ],
        "ans": 3,
        "exp": "Độ thấm K = Thông lượng / TMP. Ban đầu K₁ = 20 / 0,18 = 111,1 LMH/bar; sau tắc K₂ = 20 / 0,55 = 36,4 LMH/bar (giảm 67,3%). Trong MBR, sục khí bọt thô dưới mô-đun (SAD_m ≈ 0,3–0,5 Nm³/m²·h) tạo lực cắt chống bám bánh bùn. Mất sục khí làm thông lượng cục bộ tại các lỗ màng còn trống vượt Thông lượng Tới hạn (Critical Flux), nén chặt lớp bánh bùn EPS và gây nhảy vọt TMP theo hàm mũ. Phải khôi phục ngay sục khí thô, giảm lưu lượng hút/nghỉ màng và rửa CIP phục hồi bằng NaOCl/citric."
      },
      "ch": "ch07"
    },
    {
      "id": "Q177",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A tertiary nitrifying MBBR tank (V = 200 m³, 50% fill with 500 m²/m³ plastic carriers = 50,000 m² protected area) receives 45 kg NH₄⁺-N/d at 15 °C. What is its Surface Area Loading Rate (SALR), and why does effluent NH₄⁺-N spike when operators reduce bulk DO from 4.5 to 1.8 mg/L?",
        "opts": [
          "0.90 g N/m²·d; biofilm nitrification is O₂-diffusion-limited and needs 4–6 mg/L DO",
          "0.225 g N/m²·d; lowering DO reduces buoyancy and causes plastic carriers to sink",
          "9.0 g N/m²·d; DO at 1.8 mg/L is still excessive and inhibits fixed-film nitrifiers",
          "4.5 g N/m²·d; nitrification in MBBR carriers requires anoxic conditions below 0.5 mg/L"
        ],
        "ans": 0,
        "exp": "Protected area A = 200 m³ × 0.50 × 500 m²/m³ = 50,000 m². SALR = (45 × 1,000 g/d) / 50,000 m² = 0.90 g NH₄⁺-N/m²·d (within the typical 0.8–1.2 g N/m²·d tertiary nitrification design range). Unlike suspended activated sludge (which nitrifies fine at DO = 2.0 mg/L), MBBR fixed-biofilm nitrification is O₂-diffusion-limited and scales nearly linearly with bulk DO up to 4–6 mg/L to penetrate the stagnant liquid boundary layer and outer biofilm."
      },
      "vi": {
        "q": "Một bể MBBR nitrat hóa bậc ba (V = 200 m³, điền đầy 50% giá thể 500 m²/m³ ⇒ tổng diện tích bảo vệ 50.000 m²) tiếp nhận tải lượng 45 kg NH₄⁺-N/ngày ở 15 °C. Tải lượng bề mặt SALR là bao nhiêu và vì sao NH₄⁺-N đầu ra tăng vọt khi vận hành hạ DO trong nước từ 4,5 xuống 1,8 mg/L?",
        "opts": [
          "0,90 g N/m²·ngày; nitrat hóa màng sinh học bị giới hạn khuếch tán O₂, cần DO 4–6 mg/L",
          "0,225 g N/m²·ngày; hạ DO làm giảm lực đẩy nổi khiến giá thể nhựa chìm xuống đáy",
          "9,0 g N/m²·ngày; mức DO 1,8 mg/L vẫn quá cao gây ức chế màng sinh học",
          "4,5 g N/m²·ngày; quá trình nitrat hóa trên giá thể MBBR đòi hỏi DO dưới 0,5 mg/L"
        ],
        "ans": 0,
        "exp": "Diện tích bề mặt bảo vệ A = 200 × 0,50 × 500 = 50.000 m². SALR = 45.000 / 50.000 = 0,90 g NH₄⁺-N/m²·ngày (nằm chuẩn trong dải thiết kế nitrat hóa bậc ba 0,8–1,2 g N/m²·ngày). Khác với bùn hoạt tính lơ lửng (chỉ cần DO ~2,0 mg/L), tốc độ nitrat hóa trong màng sinh học cố định của MBBR bị giới hạn bởi khuếch tán O₂ qua lớp biên lỏng và lớp màng ngoài, nên cần giữ DO khối nước 4–6 mg/L."
      },
      "ch": "ch05"
    },
    {
      "id": "Q178",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A rectangular UASB reactor (plan area 10 m × 8 m = 80 m²) treats 1,440 m³/d (60 m³/h) of food-processing wastewater. To dilute high influent COD and buffer pH, an operator opens the effluent recycle pump to R = 200% (120 m³/h, making total upflow 180 m³/h). What is the resulting upflow velocity (v_up) and operational risk?",
        "opts": [
          "Drops from 0.75 to 0.25 m/h, causing sludge bed compaction and hydraulic dead zones",
          "Rises from 0.75 to 2.25 m/h, causing anaerobic granule washout past the GLS separator",
          "Rises from 0.75 to 1.50 m/h, remaining within safe limits without bed expansion",
          "Remains constant at 0.75 m/h because recycled effluent bypasses the granular bed"
        ],
        "ans": 1,
        "exp": "Influent flow Q = 1,440 / 24 = 60 m³/h → base v_up = 60 / 80 = 0.75 m/h (ideal 0.5–1.0 m/h). Adding R = 200% recycle (Q_r = 120 m³/h) into the bottom distribution grid pushes Q_total = 180 m³/h → v_up = 180 / 80 = 2.25 m/h. Exceeding the 1.0–1.5 m/h conventional granular UASB peak limit lifts and shears granules past the Gas-Liquid-Solid (GLS) baffles, stripping biomass inventory. (Only tall EGSB/IC reactors are engineered for 4–10 m/h.)"
      },
      "vi": {
        "q": "Một bể UASB hình chữ nhật (diện tích mặt bằng 10 m × 8 m = 80 m²) xử lý 1.440 m³/ngày (60 m³/h) nước thải chế biến thực phẩm. Để pha loãng COD và đệm pH, nhân viên mở bơm tuần hoàn nước sau xử lý với tỷ lệ R = 200% (120 m³/h, nâng tổng lưu lượng dâng lên 180 m³/h). Vận tốc dòng dâng (v_up) mới và rủi ro vận hành là gì?",
        "opts": [
          "Giảm từ 0,75 xuống 0,25 m/h, gây nén chặt tầng bùn và tạo vùng chết thủy lực",
          "Tăng từ 0,75 lên 2,25 m/h, gây cuốn trôi hạt bùn kỵ khí qua bộ tách 3 pha GLS",
          "Tăng từ 0,75 lên 1,50 m/h, vẫn trong giới hạn an toàn và không giãn nở tầng bùn",
          "Giữ nguyên 0,75 m/h vì dòng nước tuần hoàn đi vòng qua bên ngoài tầng bùn hạt"
        ],
        "ans": 1,
        "exp": "Lưu lượng vào Q = 1.440 / 24 = 60 m³/h ⇒ v_up ban đầu = 60 / 80 = 0,75 m/h (lý tưởng 0,5–1,0 m/h). Cộng thêm tuần hoàn R = 200% (120 m³/h) vào giàn phân phối đáy nâng Q_tổng = 180 m³/h ⇒ v_up = 180 / 80 = 2,25 m/h. Vượt giới hạn đỉnh 1,0–1,5 m/h ở bể UASB bùn hạt tiêu chuẩn sẽ đẩy vỡ và rửa trôi bùn hạt qua bộ tách 3 pha GLS (chỉ bể cao EGSB/IC mới thiết kế chịu 4–10 m/h)."
      },
      "ch": "ch06"
    },
    {
      "id": "Q179",
      "tier": "t3",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "A Dissolved Air Flotation (DAF) thickener treats Waste Activated Sludge with feed solids S_a = 3,750 mg/L. Its packed saturator at 5 bar releases 75 mg of micro-bubble air per liter of pressurized recycle water. If the plant currently runs recycle ratio R = 50% (yielding A/S = 0.010 and sinking sludge), what recycle ratio R = Q_r / Q achieves the optimal target A/S = 0.030?",
        "opts": [
          "R = 75% (0.75)",
          "R = 300% (3.00)",
          "R = 150% (1.50)",
          "R = 25% (0.25)"
        ],
        "ans": 2,
        "exp": "Mass balance for pressurized-recycle DAF: A/S = (C_air_released × R) / S_a, where C_air_released = 1.3 × s_a × (f·P − 1) ≈ 75 mg/L at 20 °C (s_a = 18.7 mL/L, f = 0.80, P ≈ 5.1 atm abs). Solving for R at target A/S = 0.030 (middle of optimal 0.02–0.04 band): R = (A/S × S_a) / C_air = (0.030 × 3,750) / 75 = 1.50 = 150% recycle!"
      },
      "vi": {
        "q": "Bể tuyển nổi khí hòa tan (DAF) làm đặc bùn hoạt tính dư có nồng độ đầu vào S_a = 3.750 mg/L. Bình bão hòa khí áp suất 5 bar giải phóng 75 mg vi bọt khí trên mỗi lít nước tuần hoàn có áp. Nếu nhà máy đang chạy tỷ lệ tuần hoàn R = 50% (chỉ đạt A/S = 0,010 khiến bùn bị chìm), cần đặt tỷ lệ tuần hoàn R = Q_r / Q bằng bao nhiêu để đạt mục tiêu tối ưu A/S = 0,030?",
        "opts": [
          "R = 75% (0,75)",
          "R = 300% (3,00)",
          "R = 150% (1,50)",
          "R = 25% (0,25)"
        ],
        "ans": 2,
        "exp": "Cân bằng khối lượng DAF tuần hoàn có áp: A/S = (C_khí_nhả × R) / S_a (với C_khí_nhả = 1,3 × s_a × (f·P − 1) ≈ 75 mg/L ở 20 °C). Để đạt A/S = 0,030 (giữa dải tối ưu 0,02–0,04): R = (0,030 × 3.750) / 75 = 1,50 = 150%!"
      },
      "ch": "ch03"
    },
    {
      "id": "Q180",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A dewatering centrifuge receives thickened sludge at C_feed = 3.0% TS. Normally it produces 22.0% cake with 0.04% (400 mg/L) centrate solids (98.8% solids capture). After an operator severely overdoses cationic polymer, viscous blinding drops cake to 16.0% and spikes centrate to 0.45% (4,500 mg/L). Using Capture% = [C_cake × (C_feed − C_cent)] / [C_feed × (C_cake − C_cent)] × 100, what is the degraded Solids Capture Efficiency?",
        "opts": [
          "96.5%",
          "72.0%",
          "99.2%",
          "87.5%"
        ],
        "ans": 3,
        "exp": "Capture% = [16.0 × (3.0 − 0.45)] / [3.0 × (16.0 − 0.45)] × 100 = (16.0 × 2.55) / (3.0 × 15.55) × 100 = 40.80 / 46.65 × 100 = 87.46% ≈ 87.5%. Dropping from 98.8% to 87.5% recirculates 12.5% of fine solids and unattached polymer back to the headworks, creating a 'solids merry-go-round' that drives up aeration oxygen demand, increases secondary clarifier load, degrades effluent clarity, and wastes polymer."
      },
      "vi": {
        "q": "Máy ép bùn ly tâm nhận bùn đặc đầu vào C_feed = 3,0% chất khô (TS). Bình thường máy ép được bánh bùn 22,0% với nước tách bùn 0,04% (400 mg/L), đạt hiệu suất thu hồi rắn 98,8%. Khi vận hành châm quá liều mạnh polymer cation, hiện tượng nhớt bít lưới làm bánh bùn tụt còn 16,0% và nước tách vọt lên 0,45% (4.500 mg/L). Theo công thức Capture% = [C_cake × (C_feed − C_cent)] / [C_feed × (C_cake − C_cent)] × 100, hiệu suất thu hồi chất rắn mới còn bao nhiêu?",
        "opts": [
          "96,5%",
          "72,0%",
          "99,2%",
          "87,5%"
        ],
        "ans": 3,
        "exp": "Capture% = [16,0 × (3,0 − 0,45)] / [3,0 × (16,0 − 0,45)] × 100 = (16,0 × 2,55) / (3,0 × 15,55) × 100 = 40,80 / 46,65 × 100 = 87,46% ≈ 87,5%. Hiệu suất tụt từ 98,8% xuống 87,5% hoàn lưu 12,5% cặn mịn và polymer dư quay ngược về đầu nhà máy (vòng luẩn quẩn bùn), làm tăng nhu cầu oxy bể hiếu khí, tăng tải bể lắng thứ cấp và làm đục nước đầu ra."
      },
      "ch": "ch06"
    },
    {
      "id": "Q181",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Using Monod growth kinetics for autotrophic nitrifiers at 15 °C with maximum specific growth rate μ_max = 0.45 d⁻¹ and endogenous decay coefficient k_d = 0.05 d⁻¹, what are the theoretical washout minimum SRT (θ_c,min) and the required design SRT applying a Safety Factor SF = 2.5?",
        "opts": [
          "θ_c,min = 2.50 d; Design SRT = 6.25 d",
          "θ_c,min = 2.00 d; Design SRT = 5.00 d",
          "θ_c,min = 2.22 d; Design SRT = 5.56 d",
          "θ_c,min = 5.00 d; Design SRT = 12.5 d"
        ],
        "ans": 0,
        "exp": "At substrate saturation (washout boundary), 1 / θ_c,min = μ_max − k_d = 0.45 − 0.05 = 0.40 d⁻¹ → θ_c,min = 1 / 0.40 = 2.50 days. Applying the peak-load/temperature Safety Factor SF = 2.5 gives Design SRT = 2.50 × 2.5 = 6.25 days (aerobic SRT!). Operating below 2.50 days washes nitrifiers out faster than they can divide."
      },
      "vi": {
        "q": "Áp dụng động học sinh trưởng Monod cho vi khuẩn nitrat hóa tự dưỡng ở 15 °C với tốc độ sinh trưởng riêng cực đại μ_max = 0,45 ngày⁻¹ và hệ số phân hủy nội bào k_d = 0,05 ngày⁻¹, tuổi bùn rửa trôi tối thiểu lý thuyết (θ_c,min) và tuổi bùn thiết kế với hệ số an toàn SF = 2,5 là bao nhiêu?",
        "opts": [
          "θ_c,min = 2,50 ngày; SRT thiết kế = 6,25 ngày",
          "θ_c,min = 2,00 ngày; SRT thiết kế = 5,00 ngày",
          "θ_c,min = 2,22 ngày; SRT thiết kế = 5,56 ngày",
          "θ_c,min = 5,00 ngày; SRT thiết kế = 12,5 ngày"
        ],
        "ans": 0,
        "exp": "Tại ngưỡng rửa trôi (cơ chất bão hòa), 1 / θ_c,min = μ_max − k_d = 0,45 − 0,05 = 0,40 ngày⁻¹ ⇒ θ_c,min = 1 / 0,40 = 2,50 ngày. Nhân hệ số an toàn SF = 2,5 cho ra SRT thiết kế (vùng hiếu khí) = 2,50 × 2,5 = 6,25 ngày. Nếu chạy dưới 2,50 ngày, vi khuẩn nitrat hóa sẽ bị rửa trôi nhanh hơn tốc độ sinh sản."
      },
      "ch": "ch05"
    },
    {
      "id": "Q182",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin requires an Actual Oxygen Transfer Rate AOTR = 80 kg O₂/h at T = 25 °C (sea level) and operating DO C_L = 2.0 mg/L. Given α = 0.55, diffuser fouling factor F = 0.90, β = 0.95, field saturation C_s,25 = 8.26 mg/L, clean-water standard C_s,20 = 9.09 mg/L, and θ = 1.024, what clean-water SOTR must be specified?",
        "opts": [
          "80 kg O₂/h",
          "223 kg O₂/h",
          "162 kg O₂/h",
          "125 kg O₂/h"
        ],
        "ans": 1,
        "exp": "AOTR / SOTR = α · F · [(β · C_s,25 − C_L) / C_s,20] · θ^(T − 20) = 0.55 × 0.90 × [(0.95 × 8.26 − 2.0) / 9.09] × 1.024^5 = 0.495 × (5.847 / 9.09) × 1.1259 = 0.3585. Therefore SOTR = 80 / 0.3585 = 223.2 ≈ 223 kg O₂/h (nearly 2.8× the actual field oxygen demand). In submerged diffuser design, mid-depth submergence C_∞ replaces surface C_s using the same formula structure."
      },
      "vi": {
        "q": "Một bể hiếu khí cần tốc độ truyền oxy thực tế AOTR = 80 kg O₂/h ở nhiệt độ T = 25 °C (mực nước biển) và DO vận hành C_L = 2,0 mg/L. Cho α = 0,55, hệ số bám bẩn đĩa khí F = 0,90, β = 0,95, nồng độ bão hòa C_s,25 = 8,26 mg/L, chuẩn nước sạch C_s,20 = 9,09 mg/L và θ = 1,024. Tốc độ truyền oxy tiêu chuẩn SOTR cần đặt hàng thiết kế là bao nhiêu?",
        "opts": [
          "80 kg O₂/h",
          "223 kg O₂/h",
          "162 kg O₂/h",
          "125 kg O₂/h"
        ],
        "ans": 1,
        "exp": "AOTR / SOTR = α · F · [(β · C_s,25 − C_L) / C_s,20] · θ^(T − 20) = 0,55 × 0,90 × [(0,95 × 8,26 − 2,0) / 9,09] × 1,024^5 = 0,495 × 0,6432 × 1,1259 = 0,3585. Suy ra SOTR = 80 / 0,3585 = 223,2 ≈ 223 kg O₂/h (gấp gần 2,8 lần nhu cầu oxy thực tế). Quên hệ số α, F hoặc chênh lệch bão hòa sẽ làm thiếu hụt công suất máy thổi khí gần 3 lần."
      },
      "ch": "ch04"
    },
    {
      "id": "Q183",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 1,200 m ductile-iron force main (Hazen-Williams C = 120) conveys Q = 0.15 m³/s. Using h_f = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87), how much friction headloss is saved by upsizing from DN 300 (D = 0.30 m) to DN 400 (D = 0.40 m)?",
        "opts": [
          "43.8% reduction (from 18.9 m to 10.6 m, saving 8.3 m)",
          "25.0% reduction (from 18.9 m to 14.2 m, saving 4.7 m)",
          "75.4% reduction (from 18.9 m to 4.7 m, saving 14.3 m)",
          "0.0% reduction (remains at 18.9 m, saving 0.0 m)"
        ],
        "ans": 2,
        "exp": "For D₁ = 0.30 m: h_f1 = 10.67 × 1,200 × (0.15^1.852) / (120^1.852 × 0.30^4.87) = 18.93 m. Because h_f ∝ 1 / D^4.87, upsizing 33% to D₂ = 0.40 m multiplies friction loss by (0.30 / 0.40)^4.87 = 0.2464 → h_f2 = 4.66 m (a 75.4% reduction). Saving 14.3 m of continuous dynamic head dramatically cuts 20-year lifecycle pumping energy."
      },
      "vi": {
        "q": "Tuyến ống áp lực gang dẻo dài 1.200 m (hệ số Hazen-Williams C = 120) dẫn lưu lượng Q = 0,15 m³/s. Theo công thức h_f = 10,67 · L · Q^1,852 / (C^1,852 · D^4,87), nâng cỡ ống từ DN 300 (0,30 m) lên DN 400 (0,40 m) giảm được bao nhiêu tổn thất cột áp ma sát?",
        "opts": [
          "Giảm 43,8% (từ 18,9 m xuống 10,6 m, tiết kiệm 8,3 m)",
          "Giảm 25,0% (từ 18,9 m xuống 14,2 m, tiết kiệm 4,7 m)",
          "Giảm 75,4% (từ 18,9 m xuống 4,7 m, tiết kiệm 14,3 m)",
          "Giảm 0,0% (giữ nguyên ở 18,9 m, tiết kiệm 0,0 m)"
        ],
        "ans": 2,
        "exp": "Với D₁ = 0,30 m: h_f1 = 10,67 × 1.200 × (0,15^1,852) / (120^1,852 × 0,30^4,87) = 18,93 m. Do h_f tỷ lệ nghịch với D^4,87, nâng đường kính lên 0,40 m làm tổn thất chỉ còn (0,30/0,40)^4,87 = 0,2464 lần ⇒ h_f2 = 4,66 m (giảm 75,4%, tiết kiệm 14,3 m cột áp bơm liên tục và lượng điện năng lớn suốt vòng đời 20 năm)."
      },
      "ch": "ch09"
    },
    {
      "id": "Q184",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular concrete sanitary sewer with diameter D = 0.60 m and Manning's n = 0.013 is laid at slope S = 0.0025 m/m. Using Manning's equation V = (1/n) · R_h^(2/3) · S^(1/2), what are its full-pipe velocity (V_full), full discharge (Q_full), and velocity at exactly half-full depth (d/D = 0.50)?",
        "opts": [
          "V_full = 0.54 m/s, Q_full = 153 L/s, V_half = 0.27 m/s",
          "V_full = 2.17 m/s, Q_full = 614 L/s, V_half = 1.54 m/s",
          "V_full = 1.09 m/s, Q_full = 307 L/s, V_half = 0.54 m/s",
          "V_full = 1.09 m/s, Q_full = 307 L/s, V_half = 1.09 m/s"
        ],
        "ans": 3,
        "exp": "Hydraulic radius when full: R_h = A / P = (πD²/4) / (πD) = D / 4 = 0.60 / 4 = 0.150 m. V_full = (1 / 0.013) × (0.150^(2/3)) × (0.0025^0.5) = 76.923 × 0.2823 × 0.05 = 1.086 ≈ 1.09 m/s. Area A_full = π × 0.60² / 4 = 0.2827 m² → Q_full = 0.2827 × 1.086 = 0.307 m³/s (307 L/s). At half-full (d/D = 0.50), both A and P are halved so R_h = D/4 is unchanged → V_half = V_full = 1.09 m/s."
      },
      "vi": {
        "q": "Một tuyến cống thoát nước thải bê tông tròn đường kính D = 0,60 m, độ nhám Manning n = 0,013, đặt dốc S = 0,0025 m/m. Theo công thức Manning V = (1/n) · R_h^(2/3) · S^(1/2), vận tốc chảy đầy (V_full), lưu lượng chảy đầy (Q_full) và vận tốc khi chảy đúng nửa ống (d/D = 0,50) là bao nhiêu?",
        "opts": [
          "V_full = 0,54 m/s, Q_full = 153 L/s, V_half = 0,27 m/s",
          "V_full = 2,17 m/s, Q_full = 614 L/s, V_half = 1,54 m/s",
          "V_full = 1,09 m/s, Q_full = 307 L/s, V_half = 0,54 m/s",
          "V_full = 1,09 m/s, Q_full = 307 L/s, V_half = 1,09 m/s"
        ],
        "ans": 3,
        "exp": "Bán kính thủy lực khi chảy đầy: R_h = D / 4 = 0,60 / 4 = 0,150 m. V_full = (1 / 0,013) × 0,150^(2/3) × 0,0025^(1/2) = 76,923 × 0,2823 × 0,05 = 1,086 ≈ 1,09 m/s. Tiết diện A = π × 0,60² / 4 = 0,2827 m² ⇒ Q_full = 0,307 m³/s (307 L/s). Ở mực nửa ống (d/D = 0,50), cả A và chu vi ướt P đều giảm một nửa nên R_h = D/4 không đổi ⇒ V_half = V_full = 1,09 m/s."
      },
      "ch": "ch09"
    },
    {
      "id": "Q185",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a circular gravity sewer with constant Manning's n, dry-weather night flow drops to depth ratio d/D = 0.15 (where hydraulic elements give R_h / R_h,full = 0.372 and V / V_full = 0.517). What minimum V_full is required to still preserve the 0.60 m/s self-cleansing velocity at d/D = 0.15—and why does an egg-shaped sewer outperform a circular pipe here?",
        "opts": [
          "V_full ≥ 1.16 m/s; narrow egg-shaped inverts sustain higher R_h and velocity at low flow",
          "V_full ≥ 0.60 m/s; circular pipes maintain higher R_h at low flow than egg-shaped pipes",
          "V_full ≥ 0.31 m/s; shallower depth increases gravity velocity in circular pipes",
          "V_full ≥ 3.00 m/s; egg-shaped sections are used solely to reduce structural concrete cost"
        ],
        "ans": 0,
        "exp": "At d/D = 0.15 in a circular pipe, V / V_full = (R_h / R_h,full)^(2/3) = 0.3715^(2/3) = 0.517 (carrying only 4.9% of Q_full). To maintain V ≥ 0.60 m/s at night low flow, V_full must be at least 0.60 / 0.517 = 1.16 m/s (requiring a steep slope). Egg-shaped (ovoid) profiles narrow at the invert so R_h = A/P stays significantly larger at 5–15% flow, sustaining self-cleansing velocity at flatter grades and preventing grit deposition and septic H₂S generation."
      },
      "vi": {
        "q": "Trong cống tròn tự chảy có hệ số nhám n không đổi, dòng chảy thấp ban đêm mùa khô hạ xuống độ đầy d/D = 0,15 (tra bảng thủy lực có R_h / R_h,full = 0,372 và V / V_full = 0,517). Cần vận tốc chảy đầy V_full tối thiểu bao nhiêu để vẫn giữ vận tốc tự làm sạch 0,60 m/s ở d/D = 0,15 — và vì sao cống hình trứng vượt trội hơn cống tròn trong tình huống này?",
        "opts": [
          "V_full ≥ 1,16 m/s; đáy hẹp của cống trứng duy trì R_h và vận tốc lớn hơn khi lưu lượng nhỏ",
          "V_full ≥ 0,60 m/s; cống tròn giữ bán kính thủy lực lớn hơn cống trứng khi lưu lượng nhỏ",
          "V_full ≥ 0,31 m/s; mực nước nông hơn luôn làm tăng vận tốc dòng tự chảy trong cống tròn",
          "V_full ≥ 3,00 m/s; cống hình trứng chỉ được chọn nhằm giảm khối lượng bê tông kết cấu"
        ],
        "ans": 0,
        "exp": "Ở độ đầy d/D = 0,15 của cống tròn, V / V_full = (R_h / R_h,full)^(2/3) = 0,3715^(2/3) = 0,517 (lưu lượng chỉ đạt 4,9% Q_full). Để giữ vận tốc tự làm sạch ≥ 0,60 m/s ban đêm, cần V_full ≥ 0,60 / 0,517 = 1,16 m/s (phải đặt dốc lớn). Tiết diện hình trứng (ovoid) thu hẹp đáy chữ V giúp duy trì R_h = A/P và vận tốc cao hơn khi lưu lượng 5–15%, chống lắng cát và sinh khí H₂S ở độ dốc thoải."
      },
      "ch": "ch09"
    },
    {
      "id": "Q186",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 1,800 m ductile-iron sewage force main (wave speed a = 950 m/s, normal static head H₀ = 35 m, flow velocity v = 1.8 m/s) suffers a sudden power trip and its swing check valve slams shut in T_v = 3.0 s. Comparing T_v to critical time T_c = 2L / a, what is the peak total pressure head (H₀ + ΔH) and will a PN16 (16 bar) pipe survive?",
        "opts": [
          "T_c = 1.89 s (slow closure); H_max = 65.0 m (6.4 bar); PN16 pipe survives",
          "T_c = 3.79 s (rapid closure); H_max = 209.3 m (20.5 bar); exceeds PN16 rating",
          "T_c = 0.95 s (slow closure); H_max = 35.0 m (3.4 bar); PN16 pipe survives",
          "T_c = 3.79 s (rapid closure); H_max = 52.4 m (5.1 bar); PN16 pipe survives"
        ],
        "ans": 1,
        "exp": "Critical wave round-trip time T_c = 2L / a = (2 × 1,800) / 950 = 3.79 s. Because valve closure T_v = 3.0 s < T_c = 3.79 s, the closure is hydraulically rapid and produces full Joukowsky surge: ΔH = a · Δv / g = (950 × 1.8) / 9.81 = 174.3 m. Peak total head H_max = 35 + 174.3 = 209.3 m (209.3 × 9.81 / 100 = 20.5 bar > 16 bar PN16 rating), which can burst the pipe without a hydro-pneumatic surge bladder vessel, damped non-slam check valve, or VFD coast-down flywheel."
      },
      "vi": {
        "q": "Tuyến ống áp lực nước thải bằng gang dẻo dài 1.800 m (vận tốc sóng a = 950 m/s, cột áp tĩnh H₀ = 35 m, vận tốc dòng v = 1,8 m/s) gặp sự cố mất điện đột ngột làm van một chiều đóng sập trong T_v = 3,0 giây. So sánh T_v với thời gian tới hạn T_c = 2L / a, cột áp đỉnh tổng (H₀ + ΔH) là bao nhiêu và ống PN16 (16 bar) có chịu nổi không?",
        "opts": [
          "T_c = 1,89 s (đóng chậm); H_max = 65,0 m (6,4 bar); ống PN16 đạt yêu cầu",
          "T_c = 3,79 s (đóng nhanh); H_max = 209,3 m (20,5 bar); vượt cấp áp PN16",
          "T_c = 0,95 s (đóng chậm); H_max = 35,0 m (3,4 bar); ống PN16 đạt yêu cầu",
          "T_c = 3,79 s (đóng nhanh); H_max = 52,4 m (5,1 bar); ống PN16 đạt yêu cầu"
        ],
        "ans": 1,
        "exp": "Thời gian tới hạn T_c = 2L / a = (2 × 1.800) / 950 = 3,79 giây. Do van đóng trong T_v = 3,0 s < 3,79 s (đóng nhanh thủy lực), áp suất nước va đạt cực đại Joukowsky toàn phần: ΔH = a · Δv / g = (950 × 1,8) / 9,81 = 174,3 m. Tổng cột áp đỉnh H_max = 35 + 174,3 = 209,3 m (~20,5 bar > 16 bar của ống PN16), sẽ làm vỡ ống nếu không lắp bình tích áp chống nước va (surge vessel), van một chiều giảm chấn đóng êm hoặc bánh đà/VFD hãm tốc."
      },
      "ch": "ch09"
    },
    {
      "id": "Q187",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A centrifugal pump with NPSHr = 5.5 m lifts hot 60 °C industrial effluent from an open sump with static suction lift Z_s = −2.0 m and suction friction h_f = 1.2 m. At 60 °C, water has γ = 9.65 kN/m³, atmospheric pressure head h_atm = 101.3 / 9.65 = 10.50 m, and vapor pressure head h_v = 19.9 / 9.65 = 2.06 m (vs. 0.24 m at 20 °C). What is NPSHa, and will the pump cavitate?",
        "opts": [
          "NPSHa = 9.24 m; does not cavitate (exceeds NPSHr)",
          "NPSHa = 7.06 m; does not cavitate (exceeds NPSHr)",
          "NPSHa = 5.24 m; cavitates (below NPSHr of 5.5 m)",
          "NPSHa = 1.24 m; cavitates (below NPSHr of 5.5 m)"
        ],
        "ans": 2,
        "exp": "NPSHa = h_atm + Z_s − h_f − h_v = 10.50 − 2.00 − 1.20 − 2.06 = 5.24 m. Because NPSHa (5.24 m) < NPSHr (5.50 m), water flashes to vapor bubbles in the impeller eye and cavitates violently at 60 °C, even though it ran safely at 20 °C (h_v = 0.24 m → NPSHa = 6.91 m). Hot industrial or thermophilic sludge pumps should always use flooded suction (positive Z_s) or submersible mounting."
      },
      "vi": {
        "q": "Một bơm ly tâm có NPSHr = 5,5 m hút nước thải công nghiệp nóng 60 °C từ bể hở với chiều cao hút tĩnh Z_s = −2,0 m và tổn thất ống hút h_f = 1,2 m. Ở 60 °C, nước có γ = 9,65 kN/m³, cột áp khí quyển h_atm = 101,3 / 9,65 = 10,50 m và cột áp hơi bão hòa h_v = 19,9 / 9,65 = 2,06 m (so với chỉ 0,24 m ở 20 °C). Giá trị NPSHa là bao nhiêu và bơm có bị xâm thực không?",
        "opts": [
          "NPSHa = 9,24 m; không bị xâm thực (lớn hơn NPSHr)",
          "NPSHa = 7,06 m; không bị xâm thực (lớn hơn NPSHr)",
          "NPSHa = 5,24 m; bị xâm thực (nhỏ hơn NPSHr 5,5 m)",
          "NPSHa = 1,24 m; bị xâm thực (nhỏ hơn NPSHr 5,5 m)"
        ],
        "ans": 2,
        "exp": "NPSHa = h_atm + Z_s − h_f − h_v = 10,50 − 2,00 − 1,20 − 2,06 = 5,24 m < NPSHr (5,50 m), nên nước hóa hơi tại tâm cánh bơm gây xâm thực mạnh ở 60 °C. Ở 20 °C, h_v chỉ 0,24 m nên NPSHa = 6,91 m (> 5,5 m, an toàn). Bơm nước thải nóng hoặc bùn kỵ khí ưa nhiệt bắt buộc đặt hút ngập dương (Z_s > 0) hoặc dùng bơm chìm."
      },
      "ch": "ch09"
    },
    {
      "id": "Q188",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "An underground rectangular concrete basin (outer footprint 12 m × 8 m) sits 4.5 m below design high groundwater table (γ_w = 9.81 kN/m³). When drained empty for maintenance, its structural dead weight is W = 3,800 kN. To satisfy ACI 350 buoyancy uplift Safety Factor FS ≥ 1.20, how much additional resisting downward force (e.g., perimeter toe-slab soil overburden or tension piles) is needed?",
        "opts": [
          "5,086 kN",
          "438 kN",
          "0 kN",
          "1,286 kN"
        ],
        "ans": 3,
        "exp": "Hydrostatic uplift force F_b = V_displaced × γ_w = (12 × 8 × 4.5) × 9.81 = 432 × 9.81 = 4,237.9 kN. Initial FS = 3,800 / 4,237.9 = 0.90 (< 1.0, so the drained tank would float). For ACI 350 FS ≥ 1.20: W_req = 1.20 × 4,237.9 = 5,085.5 kN. Additional resisting force required = 5,085.5 − 3,800 = 1,285.5 ≈ 1,286 kN, typically provided via an extended perimeter toe-slab engaging saturated backfill weight, ballast concrete, tension micropiles, or pressure-relief flap valves."
      },
      "vi": {
        "q": "Một bể bê tông ngầm hình chữ nhật (kích thước ngoài 12 m × 8 m) nằm ngập 4,5 m dưới mực nước ngầm thiết kế cao nhất (γ_w = 9,81 kN/m³). Khi tháo cạn để bảo trì, tổng trọng lượng bản thân kết cấu là W = 3.800 kN. Để đạt hệ số an toàn chống đẩy nổi FS ≥ 1,20 theo ACI 350, cần bổ sung tối thiểu bao nhiêu lực giữ chống nổi (nhờ mở rộng bản cánh đáy gánh đất đắp hoặc cọc chịu nhổ)?",
        "opts": [
          "5.086 kN",
          "438 kN",
          "0 kN",
          "1.286 kN"
        ],
        "ans": 3,
        "exp": "Lực đẩy nổi thủy tĩnh F_b = (12 × 8 × 4,5) × 9,81 = 432 × 9,81 = 4.237,9 kN. Hiện tại FS = 3.800 / 4.237,9 = 0,90 (< 1,0, bể sẽ bị đẩy trồi khỏi mặt đất). Để đạt FS ≥ 1,20 theo ACI 350: W_yc = 1,20 × 4.237,9 = 5.085,5 kN ⇒ lực chống nổi cần bổ sung = 5.085,5 − 3.800 = 1.285,5 ≈ 1.286 kN, thường xử lý bằng bản cánh đáy mở rộng (toe-slab) gánh cột đất đắp bão hòa, bê tông đối trọng, cọc chịu nhổ hoặc van xả áp đáy."
      },
      "ch": "ch10"
    },
    {
      "id": "Q189",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A Lamella inclined-plate clarifier contains N = 120 plates, each 1.2 m wide × 2.5 m long (3.0 m²), inclined at θ = 60° to the horizontal. Applying Hazen's surface-loading theory with effective horizontal projected area A_eff = N · A_p · cos θ and a design projected overflow rate SOR_proj = 1.2 m/h, what is the maximum design flow Q_max?",
        "opts": [
          "216 m³/h (5,184 m³/d)",
          "432 m³/h (10,368 m³/d)",
          "374 m³/h (8,976 m³/d)",
          "90 m³/h (2,160 m³/d)"
        ],
        "ans": 0,
        "exp": "Under Hazen's discrete settling theory, removal depends on horizontal projected settling area, not tank depth. Each plate has area A_p = 1.2 × 2.5 = 3.0 m². At θ = 60° (needed for gravity sludge self-sliding), cos 60° = 0.50 → A_eff = 120 × 3.0 × 0.50 = 180.0 m². Maximum flow Q_max = A_eff × SOR_proj = 180.0 × 1.2 = 216.0 m³/h (5,184 m³/d), showing how stacked plates multiply settling area ~6–10× in a compact footprint. (Using sin 60° is a classic FE/PE trig trap.)"
      },
      "vi": {
        "q": "Một bể lắng tấm nghiêng Lamella gồm N = 120 tấm kích thước mỗi tấm rộng 1,2 m × dài 2,5 m (3,0 m²), đặt nghiêng góc θ = 60° so với phương ngang. Áp dụng lý thuyết lắng Hazen với diện tích chiếu ngang hữu hiệu A_eff = N · A_p · cos θ và tải trọng bề mặt thiết kế SOR_proj = 1,2 m/h, lưu lượng xử lý tối đa Q_max là bao nhiêu?",
        "opts": [
          "216 m³/h (5.184 m³/ngày)",
          "432 m³/h (10.368 m³/ngày)",
          "374 m³/h (8.976 m³/ngày)",
          "90 m³/h (2.160 m³/ngày)"
        ],
        "ans": 0,
        "exp": "Theo lý thuyết Hazen, hiệu quả lắng phụ thuộc diện tích chiếu ngang chứ không phụ thuộc chiều sâu. Mỗi tấm có A_p = 1,2 × 2,5 = 3,0 m², góc nghiêng 60° (để bùn tự trượt) có cos 60° = 0,50 ⇒ A_eff = 120 × 3,0 × 0,50 = 180,0 m². Suy ra Q_max = 180,0 × 1,2 = 216,0 m³/h (5.184 m³/ngày). Xếp chồng tấm nghiêng giúp nhân diện tích lắng lên ~6–10 lần trên diện tích đất nhỏ (dùng sin 60° là bẫy lượng giác phổ biến)."
      },
      "ch": "ch02"
    },
    {
      "id": "Q190",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A textile-dyeing polishing plant uses Fenton's AOP (pH 3.0) to oxidize ΔCOD = 400 mg/L across Q = 500 m³/d (200 kg COD/d). Using practical design mass ratios H₂O₂ : ΔCOD = 1.5 : 1 and H₂O₂ : Fe²⁺ = 5 : 1, how much pure H₂O₂, Fe²⁺ catalyst, and dry Fe(OH)₃ chemical sludge (after lime neutralization to pH 7.5) are generated daily?",
        "opts": [
          "100 kg/d H₂O₂, 20 kg/d Fe²⁺, and 0 kg/d dry Fe(OH)₃ sludge",
          "300 kg/d H₂O₂, 60 kg/d Fe²⁺, and 115 kg/d dry Fe(OH)₃ sludge",
          "600 kg/d H₂O₂, 30 kg/d Fe²⁺, and 30 kg/d dry Fe(OH)₃ sludge",
          "200 kg/d H₂O₂, 100 kg/d Fe²⁺, and 100 kg/d dry Fe(OH)₃ sludge"
        ],
        "ans": 1,
        "exp": "Step 1: Pure H₂O₂ = 200 kg COD/d × 1.5 = 300 kg/d (at 35% commercial strength: 300 / 0.35 = 857.1 kg/d). Step 2: Fe²⁺ catalyst = 300 / 5 = 60 kg/d. Step 3: Upon neutralizing from pH 3.0 to 7.5, Fe³⁺ precipitates as Fe(OH)₃ (MW 106.87 vs. Fe 55.85 → factor 1.914): dry Fe(OH)₃ sludge = 60 × 1.914 = 114.8 ≈ 115 kg/d. Always budget this iron sludge disposal in Fenton OPEX."
      },
      "vi": {
        "q": "Hệ xử lý đánh bóng nước thải dệt nhuộm dùng oxy hóa bậc cao Fenton (pH 3,0) khử ΔCOD = 400 mg/L cho lưu lượng Q = 500 m³/ngày (200 kg COD/ngày). Với tỷ lệ khối lượng thực tế H₂O₂ : ΔCOD = 1,5 : 1 và H₂O₂ : Fe²⁺ = 5 : 1, lượng H₂O₂ nguyên chất, xúc tác Fe²⁺ và bùn hóa lý khô Fe(OH)₃ (sau khi trung hòa vôi lên pH 7,5) phát sinh mỗi ngày là bao nhiêu?",
        "opts": [
          "100 kg/ngày H₂O₂, 20 kg/ngày Fe²⁺ và 0 kg/ngày bùn khô Fe(OH)₃",
          "300 kg/ngày H₂O₂, 60 kg/ngày Fe²⁺ và 115 kg/ngày bùn khô Fe(OH)₃",
          "600 kg/ngày H₂O₂, 30 kg/ngày Fe²⁺ và 30 kg/ngày bùn khô Fe(OH)₃",
          "200 kg/ngày H₂O₂, 100 kg/ngày Fe²⁺ và 100 kg/ngày bùn khô Fe(OH)₃"
        ],
        "ans": 1,
        "exp": "Bước 1: H₂O₂ nguyên chất = 200 × 1,5 = 300 kg/ngày (tương đương ~857 kg/ngày dung dịch thương phẩm 35%). Bước 2: Xúc tác Fe²⁺ = 300 / 5 = 60 kg/ngày. Bước 3: Khi trung hòa pH từ 3,0 lên 7,5, sắt kết tủa thành Fe(OH)₃ (M = 106,87 so với Fe = 55,85 ⇒ hệ số 1,914): bùn khô Fe(OH)₃ = 60 × 1,914 = 114,8 ≈ 115 kg/ngày. Đây là khoản chi phí thải bỏ bùn hóa lý lớn nhất trong OPEX của Fenton."
      },
      "ch": "ch03"
    },
    {
      "id": "Q191",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "An industrial cooling tower evaporates E = 500 m³/d (drift negligible). By upgrading makeup polishing, the plant raises Cycles of Concentration from CoC = 3 to CoC = 6. Using blowdown B = E / (CoC − 1) and makeup M = E + B, how much makeup water is saved daily and by what percentage is blowdown reduced?",
        "opts": [
          "Saves 50 m³/d of makeup water and reduces blowdown by 25%",
          "Saves 300 m³/d of makeup water and reduces blowdown by 90%",
          "Saves 150 m³/d of makeup water and reduces blowdown by 60%",
          "Saves 0 m³/d of makeup water and reduces blowdown by 0%"
        ],
        "ans": 2,
        "exp": "At CoC = 3: B₃ = 500 / (3 − 1) = 250 m³/d → M₃ = 500 + 250 = 750 m³/d. At CoC = 6: B₆ = 500 / (6 − 1) = 100 m³/d → M₆ = 500 + 100 = 600 m³/d. Daily makeup savings = 750 − 600 = 150 m³/d, and blowdown drops from 250 to 100 m³/d (−60%). Note the law of diminishing returns: pushing CoC from 6 to 10 saves only 44 m³/d while raising silica scaling and corrosion risk sharply."
      },
      "vi": {
        "q": "Một tháp giải nhiệt công nghiệp bốc hơi E = 500 m³/ngày (bỏ qua lượng bay sương). Nhờ nâng cấp xử lý nước cấp, nhà máy nâng số chu kỳ cô đặc từ CoC = 3 lên CoC = 6. Theo công thức xả đáy B = E / (CoC − 1) và nước cấp bổ sung M = E + B, nhà máy tiết kiệm được bao nhiêu nước cấp mỗi ngày và giảm bao nhiêu % lưu lượng xả đáy?",
        "opts": [
          "Tiết kiệm 50 m³/ngày nước cấp và giảm 25% lưu lượng xả đáy",
          "Tiết kiệm 300 m³/ngày nước cấp và giảm 90% lưu lượng xả đáy",
          "Tiết kiệm 150 m³/ngày nước cấp và giảm 60% lưu lượng xả đáy",
          "Tiết kiệm 0 m³/ngày nước cấp và giảm 0% lưu lượng xả đáy"
        ],
        "ans": 2,
        "exp": "Ở CoC = 3: B₃ = 500 / (3 − 1) = 250 m³/ngày ⇒ M₃ = 500 + 250 = 750 m³/ngày. Ở CoC = 6: B₆ = 500 / (6 − 1) = 100 m³/ngày ⇒ M₆ = 500 + 100 = 600 m³/ngày. Tiết kiệm nước cấp = 750 − 600 = 150 m³/ngày và giảm xả đáy (250 − 100)/250 = 60%. Lưu ý quy luật hiệu quả giảm dần: tăng tiếp từ CoC 6 lên 10 chỉ tiết kiệm thêm 44 m³/ngày nhưng tăng mạnh nguy cơ cáu cặn silic và ăn mòn."
      },
      "ch": "ch07"
    },
    {
      "id": "Q192",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "During a plant Hydraulic Grade Line (HGL) backwater check at Peak Hourly Flow, the receiving river's 100-year flood elevation at the outfall is +4.20 m. Moving upstream, total headlosses are: outfall pipe + exit = 0.65 m, chlorine contact tank + weir = 0.55 m, secondary clarifier launder/weir free-fall + piping = 0.80 m, and aeration outlet weir + splitter box = 0.70 m. What minimum water surface elevation (WSEL) is required in the aeration basin?",
        "opts": [
          "+4.20 m",
          "+5.40 m",
          "+1.50 m",
          "+6.90 m"
        ],
        "ans": 3,
        "exp": "HGL profiles for gravity WWTP trains MUST be computed upstream from the controlling tailwater flood elevation, summing all pipe losses and weir free-falls: WSEL_aeration = 4.20 + 0.65 + 0.55 + 0.80 + 0.70 = +6.90 m. If the aeration basin wall is built too low, the 100-year river flood backs up, submerging secondary clarifier V-notch weirs and causing uneven flow split and solids washout."
      },
      "vi": {
        "q": "Khi tính đường mặt nước (HGL) ngược dòng cho nhà máy xử lý nước thải ở Lưu lượng Giờ cao điểm, mực nước lũ chu kỳ 100 năm tại cửa xả sông là +4,20 m. Đi ngược về thượng lưu, các tổn thất gồm: ống xả + cửa ra = 0,65 m, bể khử trùng + máng tràn = 0,55 m, máng thu/bậc rơi tự do bể lắng thứ cấp + đường ống = 0,80 m, máng tràn bể hiếu khí + hố phân phối = 0,70 m. Cao trình mực nước tối thiểu (WSEL) cần thiết tại bể hiếu khí là bao nhiêu?",
        "opts": [
          "+4,20 m",
          "+5,40 m",
          "+1,50 m",
          "+6,90 m"
        ],
        "ans": 3,
        "exp": "Đường mặt nước HGL cho dây chuyền tự chảy bắt buộc tính ngược từ cao trình kiểm soát lũ hạ lưu lên thượng lưu, cộng dồn toàn bộ tổn thất thủy lực và độ rơi tự do: WSEL_hiếu_khí = 4,20 + 0,65 + 0,55 + 0,80 + 0,70 = +6,90 m. Nếu xây tường bể thấp hơn, lũ chu kỳ 100 năm sẽ dâng ngược làm ngập chìm máng răng cưa bể lắng thứ cấp, phá vỡ phân phối dòng và gây trôi bùn."
      },
      "ch": "ch09"
    },
    {
      "id": "Q193",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A centrifugal sewage lift pump operates at TDH = 25 m (20 m STATIC elevation lift + only 5 m friction head) with a 100%-speed shutoff head of 30 m. An engineer slows its VFD to 70% speed expecting cubic Affinity Law power savings (0.70³ = 34.3%). What actually happens?",
        "opts": [
          "Shutoff head drops to 14.7 m (< 20 m static lift), causing zero flow and dead-heading",
          "Pump efficiency rises toward 100% because static lift disappears at lower speed",
          "Static head scales down as N² to 9.8 m, allowing normal discharge at 70% flow",
          "Power drops to 34.3% while flow drops proportionally to 70% of rated capacity"
        ],
        "ans": 0,
        "exp": "The cubic Affinity Law (P ∝ N³) applies ONLY when system head is almost 100% friction (e.g., blowers or closed chilled-water loops). Because gravity static lift (20 m) never decreases with speed while pump shutoff head collapses as N² (30 × 0.70² = 14.7 m < 20 m), the pump dead-heads against the check valve with zero flow, churning fluid into heat. Always plot the shifted pump curve against the true static + friction system curve."
      },
      "vi": {
        "q": "Một bơm ly tâm nâng nước thải làm việc ở cột áp TDH = 25 m (gồm 20 m cột áp TĨNH hình học và chỉ 5 m tổn thất ma sát), cột áp đóng van ở 100% tốc độ là 30 m. Một kỹ sư giảm tần số biến tần VFD xuống 70% tốc độ với kỳ vọng công suất giảm theo luật lập phương (0,70³ = 34,3%). Chuyện gì thực sự xảy ra?",
        "opts": [
          "Cột áp đóng van tụt xuống 14,7 m (< 20 m tĩnh), khiến lưu lượng bằng 0 và bơm quay tù",
          "Hiệu suất bơm tiến tới 100% vì cột áp tĩnh biến mất khi giảm tốc độ",
          "Cột áp tĩnh cũng giảm theo N² xuống 9,8 m nên bơm vẫn cấp đủ 70% lưu lượng",
          "Công suất giảm còn 34,3% trong khi lưu lượng giảm tỷ lệ về 70% định mức"
        ],
        "ans": 0,
        "exp": "Luật đồng dạng lập phương (P ∝ N³) chỉ đúng với hệ thống ma sát chiếm ưu thế (như quạt gió hoặc vòng tuần hoàn kín). Cột áp tĩnh do trọng lực (20 m) không giảm theo tốc độ, trong khi cột áp cực đại của bơm tụt theo N² (30 × 0,70² = 14,7 m < 20 m), khiến bơm không thắng nổi van một chiều, lưu lượng về 0 (chạy cụt dòng/dead-heading) và sinh nhiệt quá mức. Luôn phải vẽ giao điểm đường đặc tính bơm ở tốc độ mới với đường đặc tính hệ thống."
      },
      "ch": "ch09"
    },
    {
      "id": "Q194",
      "tier": "t4",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "A 1,200 m³ industrial equalization (EQ) basin uses coarse-bubble diffused air for solids suspension and odor control. Using Metcalf & Eddy's standard coarse-air mixing rate of 0.015 m³ air / (m³ basin volume · min), what total blower airflow is required—and why are coarse-bubble diffusers specified over fine-bubble discs in raw EQ basins?",
        "opts": [
          "1.8 m³/min (108 m³/h); fine-bubble discs deliver stronger mixing scour in raw sewage",
          "18.0 m³/min (1,080 m³/h); coarse bubbles resist ragging/FOG fouling and mix vigorously",
          "180 m³/min (10,800 m³/h); coarse bubbles strip dissolved COD directly into exhaust air",
          "9.0 m³/min (540 m³/h); coarse diffusers are needed only during empty-basin flushing"
        ],
        "ans": 1,
        "exp": "Mixing air requirement Q_air = 1,200 m³ × 0.015 m³/(m³·min) = 18.0 m³/min = 1,080 m³/h (typically 10–15 L/m³·min for municipal/industrial EQ basins). Coarse-bubble stainless/PVC spargers are chosen over EPDM fine-bubble membranes in raw EQ basins because raw wastewater carries fats, grit, and fibers that rapidly foul fine pores, and EQ prioritizes mixing scour over high oxygen transfer efficiency."
      },
      "vi": {
        "q": "Một bể điều hòa công nghiệp (EQ) dung tích 1.200 m³ dùng hệ sục khí bọt thô để khuấy trộn chống lắng cặn và ngăn mùi hôi. Theo định mức khuấy trộn khí bọt thô tiêu chuẩn của Metcalf & Eddy là 0,015 m³ khí / (m³ bể · phút), tổng lưu lượng khí cấp cần thiết là bao nhiêu — và vì sao ưu tiên ống bọt thô thay vì đĩa bọt mịn trong bể điều hòa nước thô?",
        "opts": [
          "1,8 m³/phút (108 m³/h); đĩa bọt mịn tạo lực khuấy cuộn mạnh hơn trong nước thô",
          "18,0 m³/phút (1.080 m³/h); ống bọt thô chống tắc rác/dầu mỡ và khuấy trộn mạnh",
          "180 m³/phút (10.800 m³/h); bọt thô tách bay hơi toàn bộ COD hòa tan ra không khí",
          "9,0 m³/phút (540 m³/h); ống bọt thô chỉ cần vận hành khi bể điều hòa đã xả cạn"
        ],
        "ans": 1,
        "exp": "Lưu lượng khí khuấy trộn Q_khí = 1.200 m³ × 0,015 m³/(m³·phút) = 18,0 m³/phút = 1.080 m³/h (định mức chuẩn 10–15 L/m³·phút). Bể điều hòa tiếp nhận nước thải thô chưa lắng nhiều dầu mỡ (FOG), cát và rác sợi nên ống bọt thô inox/PVC chống tắc nghẽn vượt trội so với màng đĩa bọt mịn EPDM, ưu tiên lực khuấy cuộn chống lắng hơn hiệu suất truyền oxy cao."
      },
      "ch": "ch02"
    },
    {
      "id": "Q195",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Filtered secondary effluent exhibits a 254 nm spectrophotometer absorbance of A₂₅₄ = 0.187 cm⁻¹ (1 cm cuvette). Using the Beer-Lambert law UVT(%) = 10^(−A₂₅₄) × 100, what is its UV Transmittance (UVT%), and what UV dose (D = I_avg · t) is delivered in a reactor with average intensity I_avg = 12.0 mW/cm² and contact time t = 4.5 s?",
        "opts": [
          "UVT = 18.7% and UV dose = 54.0 mJ/cm²",
          "UVT = 81.3% and UV dose = 2.67 mJ/cm²",
          "UVT = 65.0% and UV dose = 54.0 mJ/cm²",
          "UVT = 65.0% and UV dose = 165 mJ/cm²"
        ],
        "ans": 2,
        "exp": "Beer-Lambert law: UVT = 10^(−0.187) × 100 = 0.6501 × 100 = 65.0%. Delivered UV fluence (dose): D = I_avg × t = 12.0 mW/cm² × 4.5 s = 54.0 mJ/cm² (since 1 mW·s = 1 mJ). This exceeds typical 30–40 mJ/cm² secondary discharge disinfection targets, but falls below California Title 22 unrestricted reuse requirements (100 mJ/cm² for granular-media filtrate at ≥ 55% UVT, or 80 mJ/cm² for MF/UF filtrate at ≥ 65% UVT)."
      },
      "vi": {
        "q": "Nước thải sau xử lý bậc hai lọc tinh có độ hấp thụ quang phổ ở bước sóng 254 nm là A₂₅₄ = 0,187 cm⁻¹ (cuvet 1 cm). Theo định luật Beer-Lambert UVT(%) = 10^(−A₂₅₄) × 100, độ truyền quang UVT% là bao nhiêu và liều bức xạ UV (D = I_avg · t) nhận được trong máng UV có cường độ trung bình I_avg = 12,0 mW/cm² và thời gian tiếp xúc t = 4,5 giây là bao nhiêu?",
        "opts": [
          "UVT = 18,7% và liều UV = 54,0 mJ/cm²",
          "UVT = 81,3% và liều UV = 2,67 mJ/cm²",
          "UVT = 65,0% và liều UV = 54,0 mJ/cm²",
          "UVT = 65,0% và liều UV = 165 mJ/cm²"
        ],
        "ans": 2,
        "exp": "Định luật Beer-Lambert: UVT = 10^(−0,187) × 100 = 65,0%. Liều bức xạ UV: D = I_avg × t = 12,0 mW/cm² × 4,5 s = 54,0 mJ/cm² (vì 1 mW·s = 1 mJ). Mức này vượt yêu cầu khử trùng xả thải bậc hai thông thường (30–40 mJ/cm²), nhưng chưa đạt chuẩn tái sử dụng không hạn chế California Title 22 (cần 80 mJ/cm² sau màng MF/UF ở UVT ≥ 65%, hoặc 100 mJ/cm² sau lọc vật liệu hạt ở UVT ≥ 55%)."
      },
      "ch": "ch08"
    },
    {
      "id": "Q196",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An activated sludge plant treats Q = 5,000 m³/d, removing ΔBOD₅ = 220 mg/L (1,100 kg BOD₅/d). Given true biomass yield Y = 0.60 kg VSS/kg BOD₅, endogenous decay k_d = 0.06 d⁻¹, and design SRT = 10 days, what are the Observed Yield Y_obs = Y / (1 + k_d · SRT) and net biological VSS produced daily (P_x,VSS)?",
        "opts": [
          "Y_obs = 0.600 kg VSS/kg BOD₅ and P_x,VSS = 660 kg VSS/d",
          "Y_obs = 0.250 kg VSS/kg BOD₅ and P_x,VSS = 275 kg VSS/d",
          "Y_obs = 0.960 kg VSS/kg BOD₅ and P_x,VSS = 1,056 kg VSS/d",
          "Y_obs = 0.375 kg VSS/kg BOD₅ and P_x,VSS = 412.5 kg VSS/d"
        ],
        "ans": 3,
        "exp": "Observed Yield Y_obs = Y / (1 + k_d · SRT) = 0.60 / (1 + 0.06 × 10) = 0.60 / 1.60 = 0.375 kg VSS/kg BOD₅ removed. Daily biological VSS produced P_x,VSS = 1,100 × 0.375 = 412.5 kg VSS/d (at VSS/TSS = 0.80, this corresponds to 412.5 / 0.80 = 515.6 kg TSS/d of biological sludge, plus any unbiodegradable influent nbVSS and inert TSS)."
      },
      "vi": {
        "q": "Một nhà máy bùn hoạt tính xử lý Q = 5.000 m³/ngày, khử được ΔBOD₅ = 220 mg/L (1.100 kg BOD₅/ngày). Cho hệ số sinh trưởng thực Y = 0,60 kg VSS/kg BOD₅, hệ số phân hủy nội bào k_d = 0,06 ngày⁻¹ và tuổi bùn thiết kế SRT = 10 ngày. Hệ số sinh bùn quan sát Y_obs = Y / (1 + k_d · SRT) và lượng bùn sinh học VSS phát sinh ròng mỗi ngày (P_x,VSS) là bao nhiêu?",
        "opts": [
          "Y_obs = 0,600 kg VSS/kg BOD₅ và P_x,VSS = 660 kg VSS/ngày",
          "Y_obs = 0,250 kg VSS/kg BOD₅ và P_x,VSS = 275 kg VSS/ngày",
          "Y_obs = 0,960 kg VSS/kg BOD₅ và P_x,VSS = 1.056 kg VSS/ngày",
          "Y_obs = 0,375 kg VSS/kg BOD₅ và P_x,VSS = 412,5 kg VSS/ngày"
        ],
        "ans": 3,
        "exp": "Hệ số sinh bùn quan sát Y_obs = Y / (1 + k_d · SRT) = 0,60 / (1 + 0,06 × 10) = 0,60 / 1,60 = 0,375 kg VSS/kg BOD₅ khử. Lượng VSS sinh học ròng = 1.100 × 0,375 = 412,5 kg VSS/ngày (tương đương ~515,6 kg TSS/ngày bùn sinh học ở tỷ lệ VSS/TSS = 0,80, chưa kể cặn trơ nbVSS/TSS đầu vào). Tuổi bùn càng dài, phân hủy nội bào càng lớn nên lượng bùn dư càng giảm."
      },
      "ch": "ch04"
    },
    {
      "id": "Q197",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier (surface area A = 400 m²) receives influent flow Q = 6,000 m³/d plus Return Activated Sludge RAS = 50% Q (Q_r = 3,000 m³/d) at aeration MLSS = 3,600 mg/L (3.6 kg/m³). What is its true Solids Loading Rate SLR = (Q + Q_r) · MLSS / A?",
        "opts": [
          "81.0 kg TSS/m²·d (3.38 kg/m²·h)",
          "54.0 kg TSS/m²·d (2.25 kg/m²·h)",
          "27.0 kg TSS/m²·d (1.13 kg/m²·h)",
          "162.0 kg TSS/m²·d (6.75 kg/m²·h)"
        ],
        "ans": 0,
        "exp": "Unlike hydraulic Surface Overflow Rate (SOR = Q / A, which uses only effluent flow Q), both Q and Q_r enter the clarifier center feedwell carrying MLSS down into the thickening zone. Thus SLR = (Q + Q_r) × MLSS / A = (6,000 + 3,000) × 3.6 / 400 = 32,400 / 400 = 81.0 kg TSS/m²·d (3.38 kg/m²·h), safely within typical 100–140 kg/m²·d average design limits. Omitting Q_r underestimates clarifier solids flux by 33%."
      },
      "vi": {
        "q": "Một bể lắng thứ cấp hình tròn (diện tích bề mặt A = 400 m²) tiếp nhận lưu lượng đầu vào Q = 6.000 m³/ngày cộng thêm bùn tuần hoàn RAS = 50% Q (Q_r = 3.000 m³/ngày) với nồng độ MLSS = 3.600 mg/L (3,6 kg/m³). Tải lượng chất rắn thực SLR = (Q + Q_r) · MLSS / A là bao nhiêu?",
        "opts": [
          "81,0 kg TSS/m²·ngày (3,38 kg/m²·h)",
          "54,0 kg TSS/m²·ngày (2,25 kg/m²·h)",
          "27,0 kg TSS/m²·ngày (1,13 kg/m²·h)",
          "162,0 kg TSS/m²·ngày (6,75 kg/m²·h)"
        ],
        "ans": 0,
        "exp": "Khác với tải trọng thủy lực SOR = Q / A (chỉ tính nước tràn ra), toàn bộ cả Q và Q_r đều đi qua ống trung tâm mang theo bùn MLSS xuống vùng nén bùn. Do đó SLR = (Q + Q_r) × MLSS / A = (6.000 + 3.000) × 3,6 / 400 = 32.400 / 400 = 81,0 kg TSS/m²·ngày (3,38 kg/m²·h), nằm an toàn dưới ngưỡng thiết kế trung bình 100–140 kg/m²·ngày. Bỏ quên Q_r làm tính thiếu tải chất rắn tới 33%."
      },
      "ch": "ch04"
    },
    {
      "id": "Q198",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A serpentine chlorine contact basin has a theoretical hydraulic detention time T = V/Q = 40 minutes at peak flow, a tracer-verified hydraulic baffling factor BF = T₁₀ / T = 0.65 (superior baffling), and an outlet free chlorine residual C = 1.5 mg/L. What is the regulatory effective disinfection CT value (CT = C × T₁₀)?",
        "opts": [
          "60.0 mg·min/L",
          "39.0 mg·min/L",
          "92.3 mg·min/L",
          "26.0 mg·min/L"
        ],
        "ans": 1,
        "exp": "Disinfection credit is governed by T₁₀ (the time for the fastest 10% of tracer fluid to exit), not theoretical V/Q. T₁₀ = T × BF = 40 × 0.65 = 26.0 min → Effective CT = C × T₁₀ = 1.5 × 26.0 = 39.0 mg·min/L. Adding serpentine baffle walls (L:W ≥ 40:1) raises BF from 0.10 in an unbaffled short-circuiting tank (only 6.0 mg·min/L) to 0.65–0.70, boosting disinfection credit 6.5× with zero extra concrete volume."
      },
      "vi": {
        "q": "Một bể tiếp xúc khử trùng clo có vách ngăn zích-zắc đạt thời gian lưu lý thuyết T = V/Q = 40 phút ở lưu lượng đỉnh, hệ số vách ngăn kiểm chứng bằng chất đánh dấu BF = T₁₀ / T = 0,65 và clo dư tự do đầu ra C = 1,5 mg/L. Giá trị CT khử trùng hiệu dụng theo quy chuẩn (CT = C × T₁₀) là bao nhiêu?",
        "opts": [
          "60,0 mg·phút/L",
          "39,0 mg·phút/L",
          "92,3 mg·phút/L",
          "26,0 mg·phút/L"
        ],
        "ans": 1,
        "exp": "Hiệu lực khử trùng theo quy chuẩn tính theo T₁₀ (thời gian 10% dòng chảy nhanh nhất thoát ra), không dùng T = V/Q trung bình. T₁₀ = T × BF = 40 × 0,65 = 26,0 phút ⇒ CT hiệu dụng = C × T₁₀ = 1,5 × 26,0 = 39,0 mg·phút/L. Bố trí vách ngăn hướng dòng zích-zắc (L:W ≥ 40:1) nâng BF từ 0,10 ở bể không vách ngăn chảy tắt (chỉ đạt 6,0 mg·phút/L) lên 0,65–0,70, tăng hiệu lực khử trùng gấp 6,5 lần mà không cần mở rộng thể tích bể."
      },
      "ch": "ch08"
    },
    {
      "id": "Q199",
      "tier": "t4",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A municipal WWTP produces 3,000 kg VS/d in thickened combined sludge at 5.0% TS (50 kg TS/m³) and 75% VS/TS (37.5 kg VS/m³ → Q_sludge = 80 m³/d). For a high-rate mesophilic anaerobic digester (35 °C) constrained by BOTH SRT ≥ 20 days AND Volatile Solids Loading Rate VSLR ≤ 2.5 kg VS/m³·d, what minimum active digester volume governs?",
        "opts": [
          "1,200 m³ (VSLR governs)",
          "2,800 m³ (sum of both volumes)",
          "1,600 m³ (SRT governs)",
          "800 m³ (high-rate reduced volume)"
        ],
        "ans": 2,
        "exp": "Dual-constraint digester sizing check: (1) Hydraulic SRT constraint: V_SRT = Q_sludge × SRT = 80 m³/d × 20 d = 1,600 m³ (giving actual VSLR = 3,000 / 1,600 = 1.88 kg VS/m³·d ≤ 2.5). (2) Organic VSLR constraint: V_VSLR = 3,000 / 2.5 = 1,200 m³ (which would give SRT = 15 d < 20 d). Therefore, the larger volume V = 1,600 m³ (SRT) governs. Pre-thickening feed from 5% to 7% TS cuts Q_sludge to 57.1 m³/d, slashing digester tank concrete and heating costs by ~25%."
      },
      "vi": {
        "q": "Một nhà máy xử lý nước thải đô thị phát sinh 3.000 kg VS/ngày trong bùn hỗn hợp sau cô đặc ở nồng độ 5,0% TS (50 kg TS/m³) và 75% VS/TS (37,5 kg VS/m³ ⇒ Q_bùn = 80 m³/ngày). Khi thiết kế bể phân hủy kỵ khí ưa ấm cao tải (35 °C) thỏa mãn ĐỒNG THỜI tuổi bùn SRT ≥ 20 ngày VÀ tải hữu cơ VSLR ≤ 2,5 kg VS/m³·ngày, thể tích hữu ích tối thiểu nào quyết định thiết kế?",
        "opts": [
          "1.200 m³ (VSLR quyết định)",
          "2.800 m³ (tổng hai thể tích)",
          "1.600 m³ (SRT quyết định)",
          "800 m³ (thể tích rút gọn tải cao)"
        ],
        "ans": 2,
        "exp": "Kiểm tra đồng thời 2 ràng buộc: (1) Theo tuổi bùn SRT: V_SRT = Q_bùn × SRT = 80 × 20 = 1.600 m³ (khi đó VSLR thực = 3.000 / 1.600 = 1,88 ≤ 2,5 kg VS/m³·ngày). (2) Theo tải hữu cơ VSLR: V_VSLR = 3.000 / 2,5 = 1.200 m³ (nhưng SRT chỉ đạt 15 ngày < 20 ngày). Do đó lấy thể tích lớn hơn V = 1.600 m³ (SRT chi phối). Cô đặc bùn đầu vào từ 5% lên 7% TS giúp giảm Q_bùn còn 57,1 m³/ngày, tiết kiệm ~25% chi phí xây bể và gia nhiệt."
      },
      "ch": "ch06"
    },
    {
      "id": "Q200",
      "tier": "t4",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A WWTP discharges Q_w = 0.20 m³/s (ultimate BOD_u = 25.0 mg/L, DO = 4.0 mg/L) into a river flowing at Q_r = 1.80 m³/s (BOD_u = 3.0 mg/L, DO = 8.5 mg/L). Immediately after complete mixing at the outfall (x = 0), what are the initial mixed river DO₀ and BOD₀—and where does the Streeter-Phelps minimum oxygen sag (DO_min) occur?",
        "opts": [
          "DO₀ = 6.25 mg/L, BOD₀ = 14.0 mg/L; DO_min occurs directly at the outfall (x = 0)",
          "DO₀ = 4.00 mg/L, BOD₀ = 25.0 mg/L; DO declines monotonically to zero downstream",
          "DO₀ = 8.50 mg/L, BOD₀ = 3.00 mg/L; dilution eliminates all downstream oxygen sag",
          "DO₀ = 8.05 mg/L, BOD₀ = 5.20 mg/L; DO_min occurs downstream at critical time t_c"
        ],
        "ans": 3,
        "exp": "Complete-mix mass balance (Q_total = 0.20 + 1.80 = 2.00 m³/s): DO₀ = (0.20 × 4.0 + 1.80 × 8.5) / 2.00 = (0.80 + 15.30) / 2.00 = 8.05 mg/L. BOD₀ = (0.20 × 25.0 + 1.80 × 3.0) / 2.00 = (5.00 + 5.40) / 2.00 = 5.20 mg/L. Downstream, microbial decay (plus NBOD = 4.57 × TKN if un-nitrified) consumes O₂ faster than atmospheric reaeration until the critical sag time t_c where deoxygenation equals reaeration (dD/dt = 0, k_d · L_t = k_r · D_c), after which the river recovers."
      },
      "vi": {
        "q": "Một nhà máy xử lý nước thải xả Q_w = 0,20 m³/s (BOD_u = 25,0 mg/L, DO = 4,0 mg/L) vào con sông có lưu lượng Q_r = 1,80 m³/s (BOD_u = 3,0 mg/L, DO = 8,5 mg/L). Ngay sau khi xáo trộn hoàn toàn tại cửa xả (x = 0), nồng độ DO₀ và BOD₀ hỗn hợp là bao nhiêu — và điểm võng oxy cực tiểu (DO_min) theo mô hình Streeter-Phelps xuất hiện ở đâu?",
        "opts": [
          "DO₀ = 6,25 mg/L, BOD₀ = 14,0 mg/L; DO_min xảy ra ngay tại miệng xả (x = 0)",
          "DO₀ = 4,00 mg/L, BOD₀ = 25,0 mg/L; DO giảm liên tục về 0 về phía hạ lưu",
          "DO₀ = 8,50 mg/L, BOD₀ = 3,00 mg/L; pha loãng sông ngăn hoàn toàn võng oxy",
          "DO₀ = 8,05 mg/L, BOD₀ = 5,20 mg/L; DO_min xảy ra ở hạ lưu tại thời điểm tới hạn t_c"
        ],
        "ans": 3,
        "exp": "Cân bằng khối lượng xáo trộn hoàn toàn (Q_tổng = 0,20 + 1,80 = 2,00 m³/s): DO₀ = (0,20 × 4,0 + 1,80 × 8,5) / 2,00 = 16,10 / 2,00 = 8,05 mg/L. BOD₀ = (0,20 × 25,0 + 1,80 × 3,0) / 2,00 = 10,40 / 2,00 = 5,20 mg/L. Xuôi dòng, vi sinh tiêu thụ oxy phân hủy BOD (và NBOD = 4,57 × TKN nếu chưa nitrat hóa) nhanh hơn tốc độ tái nạp khí mặt nước cho đến điểm võng tới hạn t_c nơi k_d · L_t = k_r · D_c (dD/dt = 0), sau đó sông mới dần phục hồi."
      },
      "ch": "ch01"
    }
  ],
  "chapters": [
    {
      "id": "ch01",
      "num": 1,
      "icon": "🧪",
      "lab": "../simulations/exam_math_intuition_lab.html",
      "vi": {
        "short": "Ch.1 · Đặc tính & Tải lượng",
        "title": "Chương 1 · Đặc tính nước thải, Phân tích & Tải lượng ô nhiễm",
        "ref": "Metcalf & Eddy 5e (Ch. 2–3) · Standard Methods · Nguyên lý Kỹ thuật XLNT"
      },
      "en": {
        "short": "Ch.1 · Characteristics & Loads",
        "title": "Ch. 1 · Wastewater Characteristics, Lab Analysis & Mass Loadings",
        "ref": "Metcalf & Eddy 5e (Ch. 2–3) · Standard Methods"
      },
      "es": {
        "short": "Cap.1 · Cargas y Análisis",
        "title": "Cap. 1 · Características del Agua Residual, Laboratorio y Cargas Másicas",
        "ref": "Metcalf & Eddy 5e (Cap. 2–3) · Standard Methods"
      },
      "ja": {
        "short": "第1章・水質と負荷",
        "title": "第1章・下水の水質特性・分析試験および汚濁負荷量",
        "ref": "Metcalf & Eddy 第5版 (第2–3章)・下水道試験方法"
      },
      "zh": {
        "short": "第1章·水质与负荷",
        "title": "第1章·污水水质特征、化验分析与污染负荷计算",
        "ref": "Metcalf & Eddy 第5版 (第2–3章) · 室外排水设计标准"
      },
      "ar": {
        "short": "ف1 · الخصائص والأحمال",
        "title": "الفصل 1 · خصائص مياه الصرف والتحليل المخبري والأحمال الكتلية",
        "ref": "Metcalf & Eddy 5e (Ch. 2–3) · Standard Methods"
      },
      "thumb": "assets/thumbs/exam_math_intuition_lab.webp",
      "labs": [
        {
          "file": "exam_math_intuition_lab.html",
          "vi": "Bánh 8,34 & Tải lượng",
          "en": "8.34 Loading Pie"
        },
        {
          "file": "pipe_tank_head_math_lab.html",
          "vi": "Đổi đơn vị & Hình học bể",
          "en": "Units & Tank Math"
        }
      ]
    },
    {
      "id": "ch02",
      "num": 2,
      "icon": "⚙️",
      "lab": "../simulations/grit_chamber_vortex.html",
      "vi": {
        "short": "Ch.2 · Xử lý Cơ học",
        "title": "Chương 2 · Xử lý Cơ học & Tiền xử lý (SCR, Điều hòa, Lắng cát, Lắng I)",
        "ref": "Metcalf & Eddy 5e (Ch. 5) · TCVN 7957:2023"
      },
      "en": {
        "short": "Ch.2 · Physical & Preliminary",
        "title": "Ch. 2 · Physical Unit Processes & Preliminary Treatment (Screens, Grit, Primary)",
        "ref": "Metcalf & Eddy 5e (Ch. 5: Physical Unit Processes)"
      },
      "es": {
        "short": "Cap.2 · Tratamiento Físico",
        "title": "Cap. 2 · Procesos Físicos y Pretratamiento (Rejas, Desarenador, Primario)",
        "ref": "Metcalf & Eddy 5e (Cap. 5: Operaciones Físicas)"
      },
      "ja": {
        "short": "第2章・物理前処理",
        "title": "第2章・物理処理・前処理（スクリーン・沈砂池・最初沈殿池）",
        "ref": "Metcalf & Eddy 第5版 (第5章: 物理単位操作)"
      },
      "zh": {
        "short": "第2章·物理与预处理",
        "title": "第2章·物理处理与预处理（格栅、调节池、沉砂池、初沉池）",
        "ref": "Metcalf & Eddy 第5版 (第5章: 物理处理单元)"
      },
      "ar": {
        "short": "ف2 · المعالجة الميكانيكية",
        "title": "الفصل 2 · العمليات الفيزيائية والمعالجة التمهيدية (المصافي، الرمال، الترسيب الأولي)",
        "ref": "Metcalf & Eddy 5e (Ch. 5: Physical Unit Processes)"
      },
      "thumb": "assets/thumbs/grit_chamber_vortex.webp",
      "labs": [
        {
          "file": "grit_chamber_vortex.html",
          "vi": "Bể lắng cát xoáy 0,3 m/s",
          "en": "0.3 m/s Grit Vortex"
        },
        {
          "file": "coagulation_lamella_lab.html",
          "vi": "Lắng tấm nghiêng Lamella",
          "en": "Lamella Settling"
        },
        {
          "file": "septic_slots_cutaway.html",
          "vi": "Bể tự hoại & Khe ngập",
          "en": "Septic Baffle Slots"
        }
      ]
    },
    {
      "id": "ch03",
      "num": 3,
      "icon": "⚗️",
      "lab": "../simulations/daf_flotation_lab.html",
      "vi": {
        "short": "Ch.3 · Hóa học & Hóa lý",
        "title": "Chương 3 · Xử lý Hóa học & Hóa lý (Keo tụ, DAF, Kiềm, Fenton, GAC)",
        "ref": "Metcalf & Eddy 5e (Ch. 6 & 11) · WEF MOP 8",
        "formula": "Khuấy nhanh keo tụ: G = 600–1.000 s⁻¹, t = 15–45 s (G·t = 15.000–30.000)\nKhuấy chậm tạo bông: G = 20–70 s⁻¹, t = 15–30 phút (G·t = 20.000–100.000)\nDAF: P_bão_hòa = 4–6 bar, R = 15–30% Q, A/S = 0,01–0,04 kg khí/kg TSS",
        "ranges": "Phèn nhôm Al₂(SO₄)₃ tối ưu pH 5,5–7,5 · PAC tối ưu pH 5,0–8,5 · Fenton tối ưu pH 2,8–3,5 · GAC EBCT = 10–20 phút · FeCl₃ khử P thực tế Fe:P = 1,5–2,5 mol/mol",
        "trap": "Bẫy thiết kế hóa lý: Khuấy quá mạnh (G > 80 s⁻¹) ở ngăn tạo bông sẽ cắt vỡ bông cặn; chạy Fenton ở pH > 5 kết tủa sạch Fe(OH)₃ mất xúc tác Fe²⁺.",
        "labLabel": "Mở Lab Tuyển nổi DAF 5 Bar →"
      },
      "en": {
        "short": "Ch.3 · Chemical & Physicochem",
        "title": "Ch. 3 · Chemical & Physicochemical Treatment (Coagulation, DAF, AOP, GAC)",
        "ref": "Metcalf & Eddy 5e (Ch. 6 & 11: Chemical & Physicochemical Processes)",
        "formula": "Rapid Mix Coagulation: G = 600–1,000 s⁻¹, t = 15–45 s (G·t = 15,000–30,000)\nFlocculation: G = 20–70 s⁻¹, t = 15–30 min (G·t = 20,000–100,000)\nDAF: Saturator 4–6 bar (60–90 psi), R = 15–30% Q, A/S = 0.01–0.04",
        "ranges": "Alum optimal pH 5.5–7.5 · PAC pH 5.0–8.5 · Fenton AOP pH 2.8–3.5 · GAC EBCT = 10–20 min · Chemical P removal FeCl₃ actual Fe:P = 1.5–2.5 mol/mol",
        "trap": "Exam & Plant Trap: Excessive shear (G > 80 s⁻¹) in flocculation shears fragile flocs; running Fenton above pH 5 precipitates Fe(OH)₃ and halts •OH generation.",
        "labLabel": "Open DAF 5-Bar Flotation Lab →"
      },
      "es": {
        "short": "Cap.3 · Químico y Fisicoquímico",
        "title": "Cap. 3 · Procesos Químicos y Fisicoquímicos (Coagulación, DAF, Fenton, GAC)",
        "ref": "Metcalf & Eddy 5e (Cap. 6 y 11)",
        "formula": "Mezcla rápida: G = 600–1,000 s⁻¹, t = 15–45 s | Floculación: G = 20–70 s⁻¹, t = 15–30 min\nDAF: Saturador 4–6 bar, R = 15–30% Q, A/S = 0.01–0.04",
        "ranges": "Sulfato de aluminio pH 5.5–7.5 · PAC pH 5.0–8.5 · Fenton pH 2.8–3.5 · GAC EBCT 10–20 min · Fe:P = 1.5–2.5 mol/mol",
        "trap": "Trampa clásica: Exceder G > 80 s⁻¹ en floculación rompe los flóculos; operar Fenton a pH > 5 precipita Fe(OH)₃ e inhibe radicales •OH.",
        "labLabel": "Abrir Laboratorio DAF 5 Bar →"
      },
      "ja": {
        "short": "第3章・化学・物理化学",
        "title": "第3章・化学的・物理化学的処理（凝集沈殿・DAF・高度酸化・GAC）",
        "ref": "Metcalf & Eddy 第5版 (第6・11章)",
        "formula": "急速混和: G = 600–1,000 s⁻¹, t = 15–45秒 | フロック形成: G = 20–70 s⁻¹, t = 15–30分\nDAF: 飽和槽 4–6 bar, 循環率 R = 15–30% Q, A/S = 0.01–0.04",
        "ranges": "硫酸バンド pH 5.5–7.5 · PAC pH 5.0–8.5 · フェントン法 pH 2.8–3.5 · GAC EBCT 10–20分 · Fe:P = 1.5–2.5 mol/mol",
        "trap": "設計の注意点：フロック形成池でG > 80 s⁻¹だとフロックが破壊され、フェントン法はpH > 5でFe(OH)₃沈殿により反応が停止します。",
        "labLabel": "DAF加圧浮上ラボを開く →"
      },
      "zh": {
        "short": "第3章·化学与物化",
        "title": "第3章·化学与物理化学处理（混凝絮凝、气浮DAF、芬顿、活性炭）",
        "ref": "Metcalf & Eddy 第5版 (第6、11章)",
        "formula": "快速混合：G = 600–1,000 s⁻¹，t = 15–45 s | 絮凝反应：G = 20–70 s⁻¹，t = 15–30 min\n气浮 DAF：溶气罐 4–6 bar，回流比 R = 15–30% Q，气固比 A/S = 0.01–0.04",
        "ranges": "硫酸铝适用 pH 5.5–7.5 · PAC pH 5.0–8.5 · 芬顿氧化 pH 2.8–3.5 · 活性炭 EBCT 10–20 min · 化学除磷 Fe:P = 1.5–2.5",
        "trap": "常见陷阱：絮凝段剪切梯度 G > 80 s⁻¹ 会打碎矾花；芬顿工艺 pH > 5 时 Fe²⁺ 沉淀为 Fe(OH)₃ 失去催化活性。",
        "labLabel": "打开 DAF 气浮仿真 →"
      },
      "ar": {
        "short": "ف3 · الكيميائية والفيزيوكيميائية",
        "title": "الفصل 3 · المعالجة الكيميائية والفيزيوكيميائية (التخثير، DAF، فنتون، الكربون)",
        "ref": "Metcalf & Eddy 5e (Ch. 6 & 11)",
        "formula": "الخلط السريع: G = 600–1,000 s⁻¹، t = 15–45 ث | التلبيد: G = 20–70 s⁻¹، t = 15–30 د\nDAF: ضغط التشبع 4–6 بار، R = 15–30% Q، A/S = 0.01–0.04",
        "ranges": "الشب pH 5.5–7.5 · PAC pH 5.0–8.5 · فنتون pH 2.8–3.5 · الكربون GAC EBCT 10–20 د · Fe:P = 1.5–2.5",
        "trap": "فخ تصميمي: تجاوز G > 80 s⁻¹ في التلبيد يمزّق الندف، وتشغيل فنتون عند pH > 5 يرسّب Fe(OH)₃ ويوقف التفاعل.",
        "labLabel": "فتح مختبر التعويم DAF ←"
      },
      "thumb": "assets/thumbs/daf_flotation_lab.webp",
      "labs": [
        {
          "file": "daf_flotation_lab.html",
          "vi": "Tuyển nổi khí hòa tan DAF",
          "en": "DAF 5-Bar Flotation"
        },
        {
          "file": "coagulation_lamella_lab.html",
          "vi": "Keo tụ – Tạo bông G·t",
          "en": "Coagulation & Floc"
        }
      ]
    },
    {
      "id": "ch04",
      "num": 4,
      "icon": "🦠",
      "lab": "../simulations/aerotank_ecosystem.html",
      "vi": {
        "short": "Ch.4 · Bùn hoạt tính & Lắng II",
        "title": "Chương 4 · Sinh học Hiếu khí Bùn hoạt tính & Bể lắng đợt II",
        "ref": "Metcalf & Eddy 5e (Ch. 7–8) · WEF MOP 8"
      },
      "en": {
        "short": "Ch.4 · Activated Sludge",
        "title": "Ch. 4 · Aerobic Suspended-Growth Activated Sludge & Secondary Clarification",
        "ref": "Metcalf & Eddy 5e (Ch. 7–8) · WEF MOP 8"
      },
      "es": {
        "short": "Cap.4 · Lodos Activados",
        "title": "Cap. 4 · Lodos Activados Aerobios y Clarificación Secundaria",
        "ref": "Metcalf & Eddy 5e (Cap. 7–8) · WEF MOP 8"
      },
      "ja": {
        "short": "第4章・活性汚泥と終沈",
        "title": "第4章・好気性浮遊生物処理（活性汚泥法）および最終沈殿池",
        "ref": "Metcalf & Eddy 第5版 (第7–8章)・WEF MOP 8"
      },
      "zh": {
        "short": "第4章·活性污泥与二沉",
        "title": "第4章·好氧活性污泥法与二沉池运行调控",
        "ref": "Metcalf & Eddy 第5版 (第7–8章) · WEF MOP 8"
      },
      "ar": {
        "short": "ف4 · الحمأة المنشطة والترسيب 2",
        "title": "الفصل 4 · الحمأة المنشطة الهوائية وأحواض الترسيب الثانوي",
        "ref": "Metcalf & Eddy 5e (Ch. 7–8) · WEF MOP 8"
      },
      "thumb": "assets/thumbs/aerotank_ecosystem.webp",
      "labs": [
        {
          "file": "aerotank_ecosystem.html",
          "vi": "Hệ sinh thái Aerotank & SVI",
          "en": "Aerotank & SVI Lab"
        },
        {
          "file": "monolithic_plant_v3.html",
          "vi": "Mặt cắt Nhà máy 2D",
          "en": "Full Plant 2D"
        },
        {
          "file": "monolithic_plant_3d.html",
          "vi": "Nhà máy 3D trực quan",
          "en": "Full Plant 3D"
        }
      ]
    },
    {
      "id": "ch05",
      "num": 5,
      "icon": "🔄",
      "lab": "../simulations/alkalinity_nitrification_lab.html",
      "vi": {
        "short": "Ch.5 · BNR (N–P), SBR & MBBR",
        "title": "Chương 5 · Sinh học Dính bám, SBR & Khử Nitơ – Phốtpho (A/O, A²/O, MBBR)",
        "ref": "Metcalf & Eddy 5e (Ch. 8–9 & 15) · WEF MOP 8"
      },
      "en": {
        "short": "Ch.5 · BNR (N–P), SBR & MBBR",
        "title": "Ch. 5 · Attached Growth, SBR & Biological Nutrient Removal (N & P)",
        "ref": "Metcalf & Eddy 5e (Ch. 8–9 & 15: BNR, SBR & Attached Growth)"
      },
      "es": {
        "short": "Cap.5 · BNR (N–P), SBR y MBBR",
        "title": "Cap. 5 · Crecimiento Adherido, SBR y Remoción Biológica de Nutrientes (N y P)",
        "ref": "Metcalf & Eddy 5e (Cap. 8–9 y 15)"
      },
      "ja": {
        "short": "第5章・栄養塩除去・SBR・MBBR",
        "title": "第5章・生物膜法・SBR・高度窒素リン除去（A/O・A²/O・MBBR）",
        "ref": "Metcalf & Eddy 第5版 (第8–9・15章)"
      },
      "zh": {
        "short": "第5章·脱氮除磷与SBR/MBBR",
        "title": "第5章·生物膜法、SBR 与生物脱氮除磷（A/O、A²/O、MBBR）",
        "ref": "Metcalf & Eddy 第5版 (第8–9、15章)"
      },
      "ar": {
        "short": "ف5 · إزالة المغذيات وSBR/MBBR",
        "title": "الفصل 5 · النمو الملتصق وSBR وإزالة النيتروجين والفوسفور بيولوجياً",
        "ref": "Metcalf & Eddy 5e (Ch. 8–9 & 15)"
      },
      "thumb": "assets/thumbs/alkalinity_nitrification_lab.webp",
      "labs": [
        {
          "file": "alkalinity_nitrification_lab.html",
          "vi": "Quy tắc 7,14 Kiềm",
          "en": "7.14 Alkalinity Crash"
        },
        {
          "file": "oxygen_zones_triad.html",
          "vi": "3 Vùng Oxy (A²/O)",
          "en": "3 Oxygen Zones"
        },
        {
          "file": "sbr_cycle_lab.html",
          "vi": "Chu kỳ Bể SBR",
          "en": "SBR Cycle Lab"
        },
        {
          "file": "tank_tetris_retrofit_lab.html",
          "vi": "Cải tạo MBBR/IFAS",
          "en": "MBBR Retrofit"
        }
      ]
    },
    {
      "id": "ch06",
      "num": 6,
      "icon": "🔥",
      "lab": "../simulations/uasb_biogas_lab.html",
      "vi": {
        "short": "Ch.6 · Kỵ khí & Xử lý Bùn",
        "title": "Chương 6 · Xử lý Sinh học Kỵ khí (UASB), Biogas & Xử lý Bùn cặn",
        "ref": "Metcalf & Eddy 5e (Ch. 10, 13–14) · US EPA Part 503"
      },
      "en": {
        "short": "Ch.6 · Anaerobic & Biosolids",
        "title": "Ch. 6 · Anaerobic Treatment (UASB), Biogas & Sludge/Biosolids Management",
        "ref": "Metcalf & Eddy 5e (Ch. 10, 13–14) · US EPA Part 503"
      },
      "es": {
        "short": "Cap.6 · Anaerobio y Lodos",
        "title": "Cap. 6 · Tratamiento Anaerobio (UASB), Biogás y Gestión de Lodos",
        "ref": "Metcalf & Eddy 5e (Cap. 10, 13–14) · US EPA Part 503"
      },
      "ja": {
        "short": "第6章・嫌気性処理と汚泥",
        "title": "第6章・嫌気性処理（UASB）・バイオガス回収および汚泥処理・脱水",
        "ref": "Metcalf & Eddy 第5版 (第10・13–14章)"
      },
      "zh": {
        "short": "第6章·厌氧沼气与污泥",
        "title": "第6章·厌氧生物处理（UASB）、沼气回收与污泥稳定脱水",
        "ref": "Metcalf & Eddy 第5版 (第10、13–14章)"
      },
      "ar": {
        "short": "ف6 · اللاهوائية والحمأة",
        "title": "الفصل 6 · المعالجة اللاهوائية (UASB) والغاز الحيوي ومعالجة الحمأة وتجفيفها",
        "ref": "Metcalf & Eddy 5e (Ch. 10, 13–14)"
      },
      "thumb": "assets/thumbs/uasb_biogas_lab.webp",
      "labs": [
        {
          "file": "uasb_biogas_lab.html",
          "vi": "Kỵ khí UASB & Biogas",
          "en": "UASB & Biogas"
        },
        {
          "file": "anaerobic_digester_lab.html",
          "vi": "Phân hủy bùn & VA/Alk",
          "en": "Anaerobic Digester"
        },
        {
          "file": "sludge_dewatering_lab.html",
          "vi": "Ép bùn giảm 20×",
          "en": "20x Dewatering"
        }
      ]
    },
    {
      "id": "ch07",
      "num": 7,
      "icon": "♻️",
      "lab": "../simulations/mbr_fouling_lab.html",
      "vi": {
        "short": "Ch.7 · Màng lọc & Tái sử dụng",
        "title": "Chương 7 · Màng lọc (MBR, UF, RO) & Tái sử dụng nước công nghiệp",
        "ref": "Metcalf & Eddy 5e (Ch. 8, 11 & 16) · ASHRAE / CTI 159"
      },
      "en": {
        "short": "Ch.7 · Membranes & Water Reuse",
        "title": "Ch. 7 · Membrane Bioreactors (MBR), UF/RO Polishing & Water Reuse",
        "ref": "Metcalf & Eddy 5e (Ch. 8, 11 & 16) · ASHRAE / CTI 159"
      },
      "es": {
        "short": "Cap.7 · Membranas y Reúso",
        "title": "Cap. 7 · Biorreactores de Membrana (MBR), UF/RO y Reúso de Agua",
        "ref": "Metcalf & Eddy 5e (Cap. 8, 11 y 16) · ASHRAE / CTI 159"
      },
      "ja": {
        "short": "第7章・膜処理と再生水",
        "title": "第7章・膜分離活性汚泥法（MBR）・UF/RO および工業再生水利用",
        "ref": "Metcalf & Eddy 第5版 (第8・11・16章)・ASHRAE / CTI 159"
      },
      "zh": {
        "short": "第7章·膜技术与中水回用",
        "title": "第7章·膜生物反应器（MBR）、UF/RO 深度处理与循环水回用",
        "ref": "Metcalf & Eddy 第5版 (第8、11、16章) · ASHRAE / CTI 159"
      },
      "ar": {
        "short": "ف7 · الأغشية وإعادة الاستخدام",
        "title": "الفصل 7 · أغشية MBR وUF/RO وإعادة استخدام المياه الصناعية",
        "ref": "Metcalf & Eddy 5e (Ch. 8, 11 & 16) · ASHRAE / CTI 159"
      },
      "thumb": "assets/thumbs/mbr_fouling_lab.webp",
      "labs": [
        {
          "file": "mbr_fouling_lab.html",
          "vi": "Màng MBR & TMP",
          "en": "MBR Flux & TMP"
        },
        {
          "file": "ro_membrane_scaling_lab.html",
          "vi": "Tắc màng RO & CF",
          "en": "RO Scaling & CF"
        },
        {
          "file": "cooling_tower_reuse_lab.html",
          "vi": "Tháp giải nhiệt SiO₂",
          "en": "Cooling Tower SiO₂"
        },
        {
          "file": "newater_multibarrier_lab.html",
          "vi": "Đa hàng rào UF-RO-UV",
          "en": "Multi-Barrier Reuse"
        }
      ]
    },
    {
      "id": "ch08",
      "num": 8,
      "icon": "💧",
      "lab": "../simulations/chlorine_ct_dosing_lab.html",
      "vi": {
        "short": "Ch.8 · Khử trùng Clo & UV",
        "title": "Chương 8 · Khử trùng Nước thải (Clo, CT/T₁₀, Bơm định lượng & UV-C)",
        "ref": "Metcalf & Eddy 5e (Ch. 12) · US EPA Disinfection Manual"
      },
      "en": {
        "short": "Ch.8 · Disinfection (Cl₂ & UV)",
        "title": "Ch. 8 · Wastewater Disinfection (Chlorine CT, Dosing Pumps & UV-C)",
        "ref": "Metcalf & Eddy 5e (Ch. 12: Disinfection Processes)"
      },
      "es": {
        "short": "Cap.8 · Desinfección Cl₂ y UV",
        "title": "Cap. 8 · Desinfección de Aguas Residuales (Cloro CT, Dosificación y UV-C)",
        "ref": "Metcalf & Eddy 5e (Cap. 12: Desinfección)"
      },
      "ja": {
        "short": "第8章・塩素・UV消毒",
        "title": "第8章・下水消毒プロセス（塩素CT・薬注ポンプおよびUV-C）",
        "ref": "Metcalf & Eddy 第5版 (第12章: 消毒プロセス)"
      },
      "zh": {
        "short": "第8章·氯消毒与紫外UV",
        "title": "第8章·污水消毒工艺（氯消毒 CT、加药泵与紫外线 UV-C）",
        "ref": "Metcalf & Eddy 第5版 (第12章: 消毒工艺)"
      },
      "ar": {
        "short": "ف8 · التطهير بالكلور وUV",
        "title": "الفصل 8 · تطهير مياه الصرف (الكلور CT ومضخات الجرعات والأشعة UV-C)",
        "ref": "Metcalf & Eddy 5e (Ch. 12: Disinfection Processes)"
      },
      "thumb": "assets/thumbs/chlorine_ct_dosing_lab.webp",
      "labs": [
        {
          "file": "chlorine_ct_dosing_lab.html",
          "vi": "Khử trùng CT & Bơm Clo",
          "en": "Chlorine CT & Dosing"
        },
        {
          "file": "breakpoint_chlorine_ph_lab.html",
          "vi": "Clo vượt điểm gãy & pH",
          "en": "Breakpoint & pH"
        }
      ]
    },
    {
      "id": "ch09",
      "num": 9,
      "icon": "⚡",
      "lab": "../simulations/hydraulic_profile_lab.html",
      "vi": {
        "short": "Ch.9 · Thủy lực, Bơm & VFD",
        "title": "Chương 9 · Thủy lực Trạm, Mạng lưới Cống, Bơm ly tâm & Cấp khí VFD",
        "ref": "Metcalf & Eddy 5e (Ch. 4 & 17) · TCVN 7957:2023"
      },
      "en": {
        "short": "Ch.9 · Hydraulics, Pumps & VFD",
        "title": "Ch. 9 · Plant Hydraulics (HGL), Sewers, Centrifugal Pumps & VFD Blowers",
        "ref": "Metcalf & Eddy 5e (Ch. 4 & 17) · Hydraulic Institute"
      },
      "es": {
        "short": "Cap.9 · Hidráulica, Bombas y VFD",
        "title": "Cap. 9 · Hidráulica de Planta (HGL), Alcantarillado, Bombas y Sopladores VFD",
        "ref": "Metcalf & Eddy 5e (Cap. 4 y 17)"
      },
      "ja": {
        "short": "第9章・水理・ポンプ・VFD",
        "title": "第9章・水理縦断（HGL）・管渠流・遠心ポンプおよびVFDブロワ",
        "ref": "Metcalf & Eddy 第5版 (第4・17章)"
      },
      "zh": {
        "short": "第9章·水力、水泵与变频",
        "title": "第9章·厂区水力高程（HGL）、管网水力、离心泵与鼓风机变频",
        "ref": "Metcalf & Eddy 第5版 (第4、17章)"
      },
      "ar": {
        "short": "ف9 · الهيدروليكا والمضخات",
        "title": "الفصل 9 · هيدروليكا المحطة (HGL) والشبكات والمضخات والمنفاخ VFD",
        "ref": "Metcalf & Eddy 5e (Ch. 4 & 17)"
      },
      "thumb": "assets/thumbs/hydraulic_profile_lab.webp",
      "labs": [
        {
          "file": "hydraulic_profile_lab.html",
          "vi": "Trắc dọc thủy lực HGL",
          "en": "Hydraulic Profile HGL"
        },
        {
          "file": "aeration_vfd_lab.html",
          "vi": "Máy thổi khí VFD (P∝N³)",
          "en": "VFD Blower Cube Law"
        },
        {
          "file": "pump_hammer_npsh_lab.html",
          "vi": "Xâm thực NPSH & Nước va",
          "en": "NPSH & Water Hammer"
        },
        {
          "file": "egg_sewer_hydraulics.html",
          "vi": "Cống trứng & Manning",
          "en": "Egg Sewer Hydraulics"
        }
      ]
    },
    {
      "id": "ch10",
      "num": 10,
      "icon": "📜",
      "lab": "../simulations/tank_buoyancy_lab.html",
      "vi": {
        "short": "Ch.10 · Kết cấu, An toàn & QCVN",
        "title": "Chương 10 · Kết cấu Bể BTCT, An toàn Vận hành & Quy chuẩn (QCVN 14/40:2025)",
        "ref": "QCVN 14 & 40:2025/BTNMT · TCVN 7957:2023 · ACI 350 · OSHA 1910.146"
      },
      "en": {
        "short": "Ch.10 · Civil, Safety & Standards",
        "title": "Ch. 10 · Tank Structures, Confined-Space Safety, Sampling & Standards",
        "ref": "US EPA 40 CFR · CA Title 22 · ACI 350 · OSHA 1910.146"
      },
      "es": {
        "short": "Cap.10 · Civil, Seguridad y Normas",
        "title": "Cap. 10 · Estructuras de Tanques, Seguridad en Espacios Confinados y Normativa",
        "ref": "US EPA 40 CFR · CA Title 22 · ACI 350 · OSHA 1910.146"
      },
      "ja": {
        "short": "第10章・土木・安全・基準",
        "title": "第10章・水槽構造（浮上防止）・酸素欠乏安全・採水および水質基準",
        "ref": "US EPA 40 CFR · CA Title 22 · ACI 350 · OSHA 1910.146"
      },
      "zh": {
        "short": "第10章·结构、安全与标准",
        "title": "第10章·水池抗浮结构、有限空间安全、水质采样与排放标准",
        "ref": "US EPA 40 CFR · CA Title 22 · ACI 350 · OSHA 1910.146"
      },
      "ar": {
        "short": "ف10 · الإنشاءات والسلامة والمعايير",
        "title": "الفصل 10 · إنشائيات الخزانات وسلامة الأماكن المحصورة وأخذ العينات والمعايير",
        "ref": "US EPA 40 CFR · CA Title 22 · ACI 350 · OSHA 1910.146"
      },
      "thumb": "assets/thumbs/tank_buoyancy_lab.webp",
      "labs": [
        {
          "file": "tank_buoyancy_lab.html",
          "vi": "Chống đẩy nổi bể ngầm",
          "en": "Tank Buoyancy Uplift"
        },
        {
          "file": "industrial_upgrade_5000_lab.html",
          "vi": "Cải tạo đạt QCVN 2025",
          "en": "5,000 m³/d Upgrade"
        },
        {
          "file": "h2s_sewer_corrosion_lab.html",
          "vi": "An toàn khí H₂S & Ăn mòn",
          "en": "H₂S Safety & Corrosion"
        }
      ]
    }
  ]
};
