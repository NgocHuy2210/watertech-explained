/**
 * WaterTech Explained — Visual Study Pack & 120-Question Tiered Exam Data (100% Free Student Edition)
 * - Complete 12-module formula handbook, 25 worked step-by-step trap problems,
 *   and 120-question 4-tier scored exam bank (30Q per tier: Core, Grade 1–2, Grade 3–4, FE/PE WRE)
 *   — 100% free & offline-ready for students, operators & engineers.
 * - Strict locale isolation: QCVN/TCVN standards appear strictly in VI; EN uses global EPA/Title 22/ISO.
 */
window.WT_STUDY_PACK_DATA = {
  "meta": {
    "totalHandbook": 12,
    "totalProblems": 25,
    "totalQuiz": 120,
    "freeQuiz": 120,
    "tiers": {
      "t1": 30,
      "t2": 30,
      "t3": 30,
      "t4": 30
    },
    "proServerBacked": false,
    "studentFreeAll": true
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
    }
  ],
  "problems": [
    {
      "id": "P01",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "P01 · Davidson Pie (8.34): Converting gpm Flow to Daily BOD Load",
        "q": "A plant receives 1,250 gpm of raw sewage with an average BOD₅ of 240 mg/L. What is the daily BOD₅ loading in lbs/day?",
        "trap": "Plugging 1,250 gpm straight into 8.34 without converting to MGD first.",
        "steps": [
          "Convert gpm to MGD: Q = (1,250 gal/min × 1,440 min/day) / 1,000,000 = 1.80 MGD.",
          "Apply Davidson Pie: Load = 1.80 MGD × 240 mg/L × 8.34 lbs/gal.",
          "Load = 3,602.88 lbs/day ≈ 3,603 lbs/day."
        ],
        "ans": "3,603 lbs/day"
      },
      "vi": {
        "title": "P01 · Tải lượng BOD₅ ngày khi lưu lượng cho theo m³/h (Bẫy đổi đơn vị)",
        "q": "Một trạm tiếp nhận lưu lượng trung bình 62,5 m³/h với BOD₅ đầu vào 240 mg/L. Tải lượng BOD₅ mỗi ngày là bao nhiêu kg/ngày?",
        "trap": "Lấy thẳng 62,5 × 240 / 1.000 mà quên nhân 24 giờ/ngày (sai hụt 24 lần!).",
        "steps": [
          "Đổi lưu lượng sang m³/ngày: Q = 62,5 m³/h × 24 h/ngày = 1.500 m³/ngày.",
          "Áp dụng công thức tải lượng hệ SI: L_BOD = (Q × C) / 1.000 = (1.500 × 240) / 1.000.",
          "Kết quả: L_BOD = 360 kg BOD₅/ngày."
        ],
        "ans": "360 kg BOD₅/ngày"
      }
    },
    {
      "id": "P02",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P02 · The 7.14 Alkalinity Crash & Baking Soda (NaHCO₃) Dose",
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
        "title": "P02 · Bẫy tụt pH do Nitrat hóa (Quy tắc 7,14) & Tính lượng NaHCO₃ bù kiềm",
        "q": "Trạm hiếu khí 1.000 m³/ngày (chưa có ngăn Anoxic) nitrat hóa 35 mg/L NH₄⁺-N. Độ kiềm đầu vào là 180 mg CaCO₃/L. Để giữ độ kiềm dư an toàn 80 mg/L, cần châm bao nhiêu kg NaHCO₃/ngày (biết cần 1,68 mg NaHCO₃ cho 1 mg CaCO₃)?",
        "trap": "Quên cộng 80 mg/L độ kiềm dư an toàn (chỉ bù về 0 mg/L thì pH vẫn sập dưới 6,0!).",
        "steps": [
          "Kiềm tiêu thụ cho Nitrat hóa = 35 × 7,14 = 249,9 mg CaCO₃/L.",
          "Tổng kiềm cần có = 249,9 + 80 (kiềm dư an toàn) = 329,9 mg CaCO₃/L.",
          "Kiềm thiếu hụt = 329,9 − 180 = 149,9 mg CaCO₃/L.",
          "Liều NaHCO₃ = 149,9 × 1,68 = 251,8 mg/L ⇒ Khối lượng = (1.000 × 251,8) / 1.000 = 251,8 kg/ngày."
        ],
        "ans": "252 kg NaHCO₃/ngày"
      }
    },
    {
      "id": "P03",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "P03 · 12.5% Liquid Sodium Hypochlorite (NaOCl) Bleach Purity Trap",
        "q": "You must dose 4.0 mg/L of pure chlorine into a 3.0 MGD effluent stream using 12.5% commercial liquid NaOCl (specific gravity = 1.20, ~1.25 lbs available Cl₂ per gallon). How many gallons/day of bleach are required?",
        "trap": "Dividing pure lbs/day by 8.34 instead of multiplying by SG 1.20 × 0.125 (1.25 lbs Cl₂/gal).",
        "steps": [
          "Pure Cl₂ required = 3.0 MGD × 4.0 mg/L × 8.34 = 100.08 lbs/day.",
          "Available Cl₂ per gallon of 12.5% NaOCl = 8.34 × 1.20 × 0.125 = 1.251 lbs Cl₂/gal.",
          "Bleach volume = 100.08 / 1.251 = 80.0 gallons/day."
        ],
        "ans": "80.0 gal/day of 12.5% NaOCl"
      },
      "vi": {
        "title": "P03 · Bẫy độ tinh khiết Clo bột 65% Ca(OCl)₂ & Bơm định lượng 30' ON / 30' OFF",
        "q": "Trạm 500 m³/ngày cần châm 5 mg/L Clo tinh khiết bằng bột Ca(OCl)₂ 65% pha thành dung dịch 2% (20 g bột/L). Tủ điện cài bơm định lượng chạy 30 phút ON / 30 phút OFF (tổng 12 giờ/ngày). Cần chọn lưu lượng bơm định lượng tối thiểu bao nhiêu L/h?",
        "trap": "Mắc cùng lúc 2 bẫy: (1) Quên chia 0,65 độ tinh khiết; (2) Chia 24 giờ thay vì 12 giờ bơm chạy thực tế!",
        "steps": [
          "Clo tinh khiết = (500 × 5) / 1.000 = 2,5 kg Cl₂/ngày.",
          "Bột Ca(OCl)₂ 65% thương mại = 2,5 / 0,65 = 3,846 kg bột/ngày (= 3.846 g/ngày).",
          "Thể tích dung dịch 2% (20 g/L) = 3.846 / 20 = 192,3 L/ngày.",
          "Lưu lượng bơm thực tế (chạy 12 h/ngày) = 192,3 / 12 = 16,03 L/h (chọn bơm ≥ 20 L/h để có dự phòng)."
        ],
        "ans": "16,0 L/h (chọn bơm ≥ 20 L/h)"
      }
    },
    {
      "id": "P04",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "P04 · The 99% → 80% Moisture Dewatering Volume Cut (20× Rule)",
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
        "title": "P04 · Quy tắc giảm 20 lần thể tích khi ép bùn từ ẩm 99% xuống 80%",
        "q": "Trạm phát sinh 40 m³/ngày bùn dư nồng độ 1% chất khô (độ ẩm 99%). Sau khi ép qua máy ép bùn trục vít đạt bánh bùn 20% chất khô (độ ẩm 80%), thể tích bùn ướt phải đem đi xử lý còn bao nhiêu m³/ngày?",
        "trap": "Ảo giác phổ biến: thấy ẩm giảm từ 99% → 80% nên tưởng chỉ giảm 19% thể tích!",
        "steps": [
          "Bảo toàn khối lượng chất khô: V₁ × DS₁% = V₂ × DS₂%.",
          "40 × 1% = V₂ × 20% ⇒ V₂ = 40 / 20 = 2,0 m³/ngày.",
          "Tỷ lệ cắt giảm thể tích vận chuyển = (40 − 2) / 40 = 95% (nhỏ đi đúng 20 lần!)."
        ],
        "ans": "2,0 m³/ngày (giảm 95% thể tích)"
      }
    },
    {
      "id": "P05",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "P05 · Circular Clarifier SOR & Weir Overflow Rate (0.785 D² Trap)",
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
        "title": "P05 · Bể lắng tròn thứ cấp: Tải bề mặt SOR & Tải máng tràn WOR (Bẫy 0,785 D²)",
        "q": "Bể lắng thứ cấp hình tròn đường kính D = 20 m tiếp nhận lưu lượng Q = 6.280 m³/ngày, máng tràn vòng quanh chu vi bể. Tính tải bề mặt SOR và tải máng tràn WOR.",
        "trap": "Thay bán kính 10 m vào 0,785 × D² khiến SOR sai tăng vọt 4 lần!",
        "steps": [
          "Diện tích mặt bể: A = 0,7854 × 20² = 314,16 m².",
          "Tải bề mặt SOR = 6.280 / 314,16 = 20,0 m³/m²·ngày (= 0,83 m/h — đạt chuẩn 16–28 m³/m²·ngày).",
          "Chiều dài máng tràn chu vi: L = π × 20 = 62,83 m.",
          "Tải máng tràn WOR = 6.280 / 62,83 = 100,0 m³/m·ngày (an toàn, thấp hơn trần 185 m³/m·ngày)."
        ],
        "ans": "SOR = 20,0 m³/m²·ngày · WOR = 100,0 m³/m·ngày"
      }
    },
    {
      "id": "P06",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P06 · F/M Ratio Calculation (MLVSS vs. MLSS Trap)",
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
        "title": "P06 · Tính tỷ số F/M (Bẫy nhầm MLSS và MLVSS)",
        "q": "Bể Aerotank thể tích V = 1.200 m³ vận hành ở MLSS = 3.500 mg/L (tỷ lệ hữu cơ bay hơi MLVSS/MLSS = 0,75). Lưu lượng Q = 3.000 m³/ngày, BOD₅ = 280 mg/L. Tính tỷ số F/M theo MLVSS.",
        "trap": "Lấy thẳng MLSS = 3.500 mg/L thay vì nhân 0,75 để ra sinh khối hoạt tính MLVSS.",
        "steps": [
          "Tổng tải chất hữu cơ F = (3.000 × 280) / 1.000 = 840 kg BOD₅/ngày.",
          "MLVSS = 3.500 × 0,75 = 2.625 mg/L = 2,625 kg/m³.",
          "Tổng sinh khối M = 1.200 × 2,625 = 3.150 kg MLVSS.",
          "F/M = 840 / 3.150 = 0,267 ngày⁻¹ (nằm gọn trong vùng tối ưu 0,20–0,40)."
        ],
        "ans": "F/M = 0,27 kg BOD / kg MLVSS·ngày"
      }
    },
    {
      "id": "P07",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P07 · Sludge Age (SRT / MCRT) Including Effluent TSS Loss",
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
        "title": "P07 · Tính Tuổi Bùn SRT (MCRT) — Bẫy bỏ sót TSS thất thoát đầu ra",
        "q": "Bể hiếu khí V = 1.000 m³, MLSS = 3.000 mg/L. Xả bùn dư Q_xả = 25 m³/ngày có nồng độ X_xả = 8.000 mg/L. Nước sau lắng Q_ra = 2.500 m³/ngày mang theo TSS = 20 mg/L. Tính tuổi bùn SRT thực tế.",
        "trap": "Bỏ quên lượng bùn trôi theo nước đầu ra (50 kg/ngày) khiến tuổi bùn bị thổi phồng từ 12 lên 15 ngày!",
        "steps": [
          "Tổng lượng bùn trong bể hiếu khí = (1.000 × 3.000) / 1.000 = 3.000 kg.",
          "Bùn xả chủ động WAS = (25 × 8.000) / 1.000 = 200 kg/ngày.",
          "Bùn thất thoát qua máng tràn = (2.500 × 20) / 1.000 = 50 kg/ngày.",
          "Tuổi bùn SRT thực tế = 3.000 / (200 + 50) = 12,0 ngày."
        ],
        "ans": "12,0 ngày"
      }
    },
    {
      "id": "P08",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P08 · SVI 30-Minute Settleometer & Bulking Diagnosis",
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
        "title": "P08 · Chỉ số Thể tích Bùn SVI (Thí nghiệm SV30) & Chẩn đoán Bulking",
        "q": "Đong 1.000 mL hỗn hợp bùn trong ống đong, sau 30 phút lớp bùn lắng chiếm 630 mL (SV30 = 630 mL/L). Nồng độ MLSS = 3.000 mg/L. Tính SVI và đánh giá tình trạng bùn.",
        "trap": "Quên nhân 1.000 khi đổi đơn vị mg sang g (tính ra 0,21 thay vì 210 mL/g).",
        "steps": [
          "SVI (mL/g) = (SV30 × 1.000) / MLSS = (630 × 1.000) / 3.000 = 210 mL/g.",
          "Ngưỡng khỏe là 80–150 mL/g. Với SVI = 210 mL/g (> 200), bùn đang bị phồng sợi (filamentous bulking) nặng, nguy cơ trôi bùn qua máng tràn cao."
        ],
        "ans": "SVI = 210 mL/g (Bùn bị Bulking nặng)"
      }
    },
    {
      "id": "P09",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "P09 · Anaerobic Digester Van Kleeck Volatile Solids Reduction (VSR)",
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
        "title": "P09 · Hiệu suất phân hủy chất rắn bay hơi bể phân hủy kỵ khí (Van Kleeck)",
        "q": "Bùn tươi nạp vào bể phân hủy kỵ khí có tỷ lệ chất rắn bay hơi VS_vào = 70% (0,70). Bùn sau phân hủy còn VS_ra = 50% (0,50). Hiệu suất phân hủy VSR thực tế là bao nhiêu %?",
        "trap": "Lấy (70 − 50) / 70 = 28,6% là SAI hoàn toàn, vì tổng khối lượng chất rắn đã giảm theo phần VS bị phân hủy thành khí!",
        "steps": [
          "Công thức Van Kleeck: VSR (%) = [(VS_vào − VS_ra) / (VS_vào − VS_vào × VS_ra)] × 100.",
          "Tử số = 0,70 − 0,50 = 0,20.",
          "Mẫu số = 0,70 − (0,70 × 0,50) = 0,35.",
          "VSR = (0,20 / 0,35) × 100 = 57,1% (đạt chuẩn ổn định bùn ≥ 38%)."
        ],
        "ans": "57,1% VSR"
      }
    },
    {
      "id": "P10",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "P10 · Centrifugal Blower VFD Speed Cut (Affinity Cube Law)",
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
        "title": "P10 · Tiết kiệm điện máy thổi khí ly tâm chạy biến tần VFD (Định luật P ∝ N³)",
        "q": "Máy thổi khí ly tâm tiêu thụ 100 kW ở tốc độ định mức 100% (50 Hz). Ban đêm tải giảm, biến tần VFD hạ tốc độ xuống còn 80% (40 Hz). Ước tính công suất tiêu thụ mới (giả sử trở lực đường ống chiếm ưu thế).",
        "trap": "Nghĩ tuyến tính rằng hạ 20% tốc độ thì chỉ giảm 20% điện (còn 80 kW)!",
        "steps": [
          "Định luật đồng dạng công suất: P₂ = P₁ × (N₂ / N₁)³.",
          "P₂ = 100 × (0,80)³ = 100 × 0,512 = 51,2 kW.",
          "Tiết kiệm tới 48,8 kW (gần một nửa tiền điện!) chỉ bằng giảm 20% tần số."
        ],
        "ans": "51,2 kW (tiết kiệm 48,8%)"
      }
    },
    {
      "id": "P11",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "P11 · Cooling Tower Silica Ceiling (SiO₂ ≤ 150 mg/L) & Blowdown Rate",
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
        "title": "P11 · Tháp giải nhiệt Data Center: Trần Silica 150 mg/L & Lưu lượng xả đáy",
        "q": "Tháp giải nhiệt bay hơi 100 m³/ngày. Nước bù tái sử dụng có SiO₂ = 30 mg/L. Để giữ Silica trong bể tháp không vượt trần 150 mg/L, chu kỳ cô đặc CoC tối đa và lưu lượng xả đáy (Blowdown) là bao nhiêu?",
        "trap": "Chia lượng bay hơi cho CoC thay vì (CoC − 1) khi tính xả đáy!",
        "steps": [
          "Chu kỳ cô đặc tối đa: CoC_max = 150 / 30 = 5,0 lần.",
          "Lưu lượng xả đáy: B = E / (CoC − 1) = 100 / (5 − 1) = 25,0 m³/ngày.",
          "Tổng nước bù cần cấp: M = E + B = 125 m³/ngày (kiểm tra M/B = 125/25 = 5,0 ✓)."
        ],
        "ans": "CoC_max = 5,0 · Xả đáy = 25,0 m³/ngày"
      }
    },
    {
      "id": "P12",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "P12 · Underground Concrete Tank Empty-State Buoyancy Safety Factor",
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
        "title": "P12 · Kiểm toán Chống Đẩy Nổi Bể Ngầm BTCT Khi Hút Cạn Bảo Trì",
        "q": "Bể ngầm BTCT kích thước phủ bì 10 m × 5 m nằm ngập 4,0 m dưới mực nước ngầm mùa mưa. Tổng trọng lượng bản thân bê tông khi bể RỖNG là 215 tấn. Bể có đạt hệ số an toàn chống đẩy nổi FS ≥ 1,20 không?",
        "trap": "Quên kiểm tra trạng thái bể RỖNG lúc hút cạn sửa đĩa phân phối khí, chỉ kiểm tra lúc bể đầy nước!",
        "steps": [
          "Thể tích choán nước ngầm: V = 10 × 5 × 4,0 = 200 m³.",
          "Lực đẩy nổi Ác-si-mét: F_nổi = 200 m³ × 1,0 tấn/m³ = 200 tấn.",
          "Hệ số an toàn FS = 215 / 200 = 1,075 < 1,20 ⇒ KHÔNG ĐẠT! Cần mở rộng gờ đáy lấy đất đè, đóng cọc chống nhổ hoặc lắp van giảm áp đáy."
        ],
        "ans": "FS = 1,075 (< 1,20 → KHÔNG ĐẠT!)"
      }
    },
    {
      "id": "P13",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P13 · UASB Biogas & Electrical CHP Potential from Brewery Wastewater",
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
        "title": "P13 · Tính sản lượng khí Metan (CH₄) từ bể UASB nước thải nhà máy bia",
        "q": "Nhà máy bia xả 500 m³/ngày, COD = 4.000 mg/L vào bể UASB đạt hiệu suất xử lý 80%. Ước tính lượng khí CH₄ sinh ra mỗi ngày (0,35 Nm³ CH₄/kg COD khử).",
        "trap": "Nhân thẳng với COD đầu vào mà quên nhân hiệu suất khử 80%!",
        "steps": [
          "Tổng tải COD đầu vào = (500 × 4.000) / 1.000 = 2.000 kg COD/ngày.",
          "Lượng COD bị khử = 2.000 × 0,80 = 1.600 kg COD/ngày.",
          "Sản lượng khí Metan = 1.600 × 0,35 = 560 Nm³ CH₄/ngày."
        ],
        "ans": "560 Nm³ CH₄/ngày"
      }
    },
    {
      "id": "P14",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "P14 · BOD₅ 5-Day Lab Dilution Bottle (Unseeded Formula)",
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
        "title": "P14 · Công thức thí nghiệm BOD₅ chai pha loãng 300 mL (Kiểm tra điều kiện hợp lệ)",
        "q": "Lấy 15 mL mẫu nước thải cho vào chai BOD chuẩn 300 mL, thêm nước pha loãng đầy chai. DO ban đầu = 8,4 mg/L; sau 5 ngày ở 20 °C, DO còn 3,9 mg/L. Tính BOD₅.",
        "trap": "Quên kiểm tra 2 điều kiện hợp lệ của phép thử (ΔDO ≥ 2,0 mg/L và DO_cuối ≥ 1,0 mg/L) hoặc đảo ngược tỷ lệ P.",
        "steps": [
          "Kiểm tra độ tin cậy: ΔDO = 8,4 − 3,9 = 4,5 mg/L (≥ 2,0 ✓); DO_cuối = 3,9 mg/L (≥ 1,0 ✓).",
          "Hệ số pha loãng P = 15 / 300 = 0,05.",
          "BOD₅ = (8,4 − 3,9) / 0,05 = 90,0 mg/L."
        ],
        "ans": "90,0 mg/L"
      }
    },
    {
      "id": "P15",
      "free": true,
      "cat": "loading",
      "en": {
        "title": "P15 · Gravimetric Lab TSS & VSS (105 °C & 550 °C Muffle Furnace)",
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
        "title": "P15 · Phép cân MLSS (105 °C) & MLVSS (nung 550 °C) trong phòng thí nghiệm",
        "q": "Lọc 50 mL mẫu bùn. Giấy lọc khô ban đầu = 1,2100 g; sau sấy 105 °C = 1,3850 g; sau nung lò 550 °C = 1,2520 g. Tính MLSS và MLVSS.",
        "trap": "Lấy (W_550 − W_giấy) rồi gọi là MLVSS — SAI! Phần còn lại sau nung 550 °C là tro vô cơ (FSS); phần bay mất (W_105 − W_550) mới là MLVSS.",
        "steps": [
          "Khối lượng cặn tổng = (1,3850 − 1,2100) = 0,1750 g = 175 mg ⇒ MLSS = (175 × 1.000) / 50 = 3.500 mg/L.",
          "Khối lượng hữu cơ cháy bay hơi = (1,3850 − 1,2520) = 0,1330 g = 133 mg ⇒ MLVSS = (133 × 1.000) / 50 = 2.660 mg/L (76%)."
        ],
        "ans": "MLSS = 3.500 mg/L · MLVSS = 2.660 mg/L (76%)"
      }
    },
    {
      "id": "P16",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "P16 · Pressure Gauge to Elevation Head (2.31 ft/PSI & 10.2 m/bar)",
        "q": "A pump discharge gauge mounted at ground level reads 65 PSI. How many vertical feet of water column is this, ignoring pipe friction?",
        "trap": "Dividing by 2.31 instead of multiplying! Remember: 1 PSI pushes water UP 2.31 feet.",
        "steps": [
          "Head (ft) = Pressure (PSI) × 2.31 ft/PSI.",
          "Head = 65 × 2.31 = 150.15 ft (≈ 45.8 m H₂O)."
        ],
        "ans": "150.2 ft of water head"
      },
      "vi": {
        "title": "P16 · Quy đổi áp suất đồng hồ bơm sang cột áp nước (1 bar = 10,2 m H₂O)",
        "q": "Đồng hồ áp suất ngay đầu đẩy bơm đặt ở cốt 0,0 m chỉ 4,5 bar. Hỏi cột áp tĩnh tương đương bao nhiêu mét cột nước (và quy đổi sang PSI)?",
        "trap": "Lấy nhầm 1 bar = 1 m cột nước hoặc chia ngược hệ số 2,31 ft/PSI.",
        "steps": [
          "1 bar ≈ 10,2 m H₂O ⇒ H = 4,5 × 10,2 = 45,9 m cột nước.",
          "Đổi sang hệ Mỹ: 1 bar = 14,5 PSI ⇒ P = 65,25 PSI; H = 65,25 × 2,31 = 150,7 ft."
        ],
        "ans": "45,9 m cột nước (≈ 65,3 PSI)"
      }
    },
    {
      "id": "P17",
      "free": true,
      "cat": "hydraulics",
      "en": {
        "title": "P17 · Pump Cavitation Check (NPSHa vs. NPSHr)",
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
        "title": "P17 · Kiểm tra Xâm Thực Bơm (NPSHa > NPSHr) với nước thải ấm",
        "q": "Bơm đặt cao hơn mực nước bể thu 3,5 m (hút âm), tổn thất đường ống hút 1,2 m, nước ấm 30 °C (áp suất hơi bão hòa 0,43 m), áp suất khí quyển 10,3 m. Catalogue ghi NPSHr = 4,5 m. Bơm có bị xâm thực không?",
        "trap": "Cộng nhầm chiều cao hút âm (+3,5 m) thay vì trừ (−3,5 m)!",
        "steps": [
          "NPSHa = P_atm − H_hút_âm − H_tổn_thất − P_hơi.",
          "NPSHa = 10,3 − 3,5 − 1,2 − 0,43 = 5,17 m.",
          "So sánh: NPSHa (5,17 m) > NPSHr (4,5 m), dư 0,67 m (vừa đạt mức dự phòng 0,5 m — nên tăng cỡ ống hút hoặc hạ cốt bơm để an toàn hơn)."
        ],
        "ans": "NPSHa = 5,17 m > 4,5 m (Đạt sát ngưỡng, dư 0,67 m)"
      }
    },
    {
      "id": "P18",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "P18 · Chlorine Contact Tank CT & Baffling Factor (T₁₀/T)",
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
        "title": "P18 · Hệ số vách ngăn bể khử trùng Clo (Bẫy dùng HRT lý thuyết thay vì T₁₀)",
        "q": "Bể tiếp xúc Clo có thời gian lưu lý thuyết T = 40 phút tại Q_max, hệ số vách ngăn trung bình T₁₀/T = 0,5, nồng độ Clo dư đầu ra C = 2,0 mg/L. Tính giá trị CT hiệu dụng.",
        "trap": "Lấy thẳng 2,0 × 40 = 80 mà bỏ qua dòng chảy tắt (short-circuiting)!",
        "steps": [
          "Thời gian tiếp xúc hiệu dụng T₁₀ = 40 × 0,5 = 20 phút.",
          "CT hiệu dụng = 2,0 × 20 = 40 mg·phút/L.",
          "Mẹo thiết kế: Lắp thêm vách ngăn zíc-zắc nâng T₁₀/T lên 0,7 sẽ tăng 40% hiệu quả khử trùng mà không tốn thêm m³ bê tông nào!"
        ],
        "ans": "CT = 40 mg·phút/L"
      }
    },
    {
      "id": "P19",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "P19 · MBR Membrane Area Sizing & Net Design Flux (LMH)",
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
        "title": "P19 · Tính diện tích màng MBR theo thông lượng thiết kế thực (LMH)",
        "q": "Thiết kế cụm màng sợi rỗng MBR cho trạm Q_tb = 1.000 m³/ngày với thông lượng thực (net flux) an toàn 18 LMH (L/m²·h). Cần tối thiểu bao nhiêu m² diện tích màng?",
        "trap": "Quên đổi m³/ngày sang L/h (× 1.000 / 24) hoặc nhầm giữa Gross Flux (lúc hút) với Net Flux (đã trừ chu kỳ nghỉ/rửa ngược).",
        "steps": [
          "Đổi lưu lượng sang L/h: Q = (1.000 × 1.000) / 24 = 41.667 L/h.",
          "Diện tích màng cần thiết: A = 41.667 / 18 = 2.315 m².",
          "Cần kiểm tra thêm tại Q_max giờ (đảm bảo flux đỉnh ≤ 30–35 LMH) và tính dự phòng khi 1 module đi rửa hóa chất CIP."
        ],
        "ans": "2.315 m² diện tích màng"
      }
    },
    {
      "id": "P20",
      "free": true,
      "cat": "reuse",
      "en": {
        "title": "P20 · Reverse Osmosis (RO) Recovery & Brine Concentration Factor",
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
        "title": "P20 · Hệ số cô đặc nước thải đậm đặc RO (Brine) ở mức thu hồi 80%",
        "q": "Hệ RO đánh bóng xử lý 400 m³/ngày nước sau UF ở tỷ lệ thu hồi 80% (TDS đầu vào 1.000 mg/L, loại muối 98%). Tính lưu lượng nước sạch, lưu lượng nước thải cô đặc (Brine) và TDS xấp xỉ của dòng Brine.",
        "trap": "Quên kiểm tra nồng độ muối/Cl⁻ tăng gấp 5 lần trong dòng thải Brine — dễ vi phạm chuẩn xả thải nguồn tiếp nhận!",
        "steps": [
          "Nước sạch Permeate = 400 × 0,80 = 320 m³/ngày (TDS ≈ 20 mg/L).",
          "Dòng cô đặc Brine = 400 − 320 = 80 m³/ngày.",
          "Hệ số cô đặc CF ≈ 1 / (1 − 0,80) = 5,0 ⇒ TDS dòng Brine ≈ 4.920 mg/L."
        ],
        "ans": "Permeate 320 m³/ng · Brine 80 m³/ng (~4.920 mg/L TDS)"
      }
    },
    {
      "id": "P21",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P21 · Internal Nitrate Recycle (IR) & Maximum Theoretical Denitrification",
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
        "title": "P21 · Tỷ lệ tuần hoàn nội bộ (IR) & Trần hiệu suất khử Nitrat trong bể MLE (AO)",
        "q": "Trạm xử lý theo công nghệ A/O (MLE) có tuần hoàn bùn RAS = 100% Q và tuần hoàn nội bộ IR = 300% Q. Hiệu suất khử Nitrat tối đa theo lý thuyết là bao nhiêu %?",
        "trap": "Quên cộng thêm tỷ lệ RAS vào tổng vòng tuần hoàn (tổng R = IR + RAS = 4,0 Q), hoặc tăng IR lên 600–800% gây tốn điện và kéo quá nhiều O₂ hòa tan về ngăn Anoxic!",
        "steps": [
          "Công thức giới hạn lý thuyết: % Khử NO₃⁻ tối đa = (IR + RAS) / (1 + IR + RAS).",
          "Thay số: R = 3,0 + 1,0 = 4,0 ⇒ Hiệu suất tối đa = 4,0 / (1 + 4,0) = 80,0%."
        ],
        "ans": "80,0% (không nên đẩy IR > 400% vì kéo theo DO)"
      }
    },
    {
      "id": "P22",
      "free": true,
      "cat": "biology",
      "en": {
        "title": "P22 · MBBR Media Surface Area Sizing for BOD Removal",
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
        "title": "P22 · Tính thể tích bể MBBR & lượng giá thể đệm di động (Bẫy hệ số điền đầy)",
        "q": "Bể MBBR cần khử 400 kg BOD₅/ngày bằng giá thể có diện tích bề mặt hiệu dụng 500 m²/m³, tải trọng bề mặt SALR = 8 g BOD₅/m²·ngày, tỷ lệ điền đầy 50%. Tính thể tích giá thể và thể tích bể MBBR.",
        "trap": "Tính xong 100 m³ giá thể rồi lấy luôn 100 m³ làm thể tích bể (quên chia tỷ lệ điền đầy 50% — nhồi > 67% giá thể sẽ kẹt cứng không đảo trộn được!).",
        "steps": [
          "Diện tích bề mặt giá thể cần = 400.000 / 8 = 50.000 m².",
          "Thể tích giá thể = 50.000 / 500 = 100 m³.",
          "Thể tích bể MBBR (điền đầy 50%) = 100 / 0,50 = 200 m³."
        ],
        "ans": "100 m³ giá thể · Thể tích bể = 200 m³"
      }
    },
    {
      "id": "P23",
      "free": true,
      "cat": "sludge",
      "en": {
        "title": "P23 · Polymer Conditioning Dose & Daily Solution Preparation",
        "q": "A belt filter press dewaters 2.5 metric tons/day of dry sludge solids using cationic polymer at 6 kg polymer / ton DS, mixed as a 0.2% (2 g/L) working solution. How much dry polymer and water are needed daily?",
        "trap": "Confusing wet sludge tons with DRY solids tons (a 10× error if sludge is 10% DS!).",
        "steps": [
          "Dry polymer mass = 2.5 tons DS × 6 kg/ton = 15 kg dry polymer/day.",
          "At 0.2% (2 kg per m³), water volume = 15 kg / 2 kg/m³ = 7.5 m³/day (7,500 L/d)."
        ],
        "ans": "15 kg dry polymer + 7.5 m³ dilution water/day"
      },
      "vi": {
        "title": "P23 · Tính lượng Polymer ép bùn theo tấn chất khô DS (Bẫy nhầm bùn ướt)",
        "q": "Máy ép bùn băng tải xử lý 2,5 tấn chất khô (DS)/ngày với liều lượng Polymer cation 6 kg/tấn DS, pha thành dung dịch loãng 0,2% (2 kg/m³). Tính lượng bột Polymer và nước sạch pha mỗi ngày.",
        "trap": "Nhân nhầm liều 6 kg/tấn với số tấn bùn ƯỚT (làm sai lệch gấp 5–10 lần và gây trượt bánh bùn!).",
        "steps": [
          "Bột Polymer cần dùng = 2,5 tấn DS × 6 kg/tấn = 15 kg/ngày.",
          "Nước pha dung dịch 0,2% (2 kg/m³) = 15 / 2 = 7,5 m³/ngày (7.500 L/ngày)."
        ],
        "ans": "15 kg Polymer khô + 7,5 m³ nước pha/ngày"
      }
    },
    {
      "id": "P24",
      "free": true,
      "cat": "chemical",
      "en": {
        "title": "P24 · Chemical Coagulation Rapid Mix G-Value & Gt Check",
        "q": "A 12 m³ rapid-mix flash tank handles Q = 1,440 m³/h (0.40 m³/s) with a mixer imparting G = 800 s⁻¹. Check detention time (t) and dimensionless mixing product (G·t).",
        "trap": "Leaving detention time in minutes instead of seconds when computing G·t!",
        "steps": [
          "Detention time t = V / Q = 12 m³ / 0.40 m³/s = 30 seconds (ideal 15–45 s ✓).",
          "G·t = 800 s⁻¹ × 30 s = 24,000 (right inside textbook target 15,000–30,000 ✓)."
        ],
        "ans": "t = 30 s · G·t = 24,000 (Optimal)"
      },
      "vi": {
        "title": "P24 · Kiểm tra bể trộn nhanh keo tụ (Gradient vận tốc G & tích số G·t)",
        "q": "Bể khuấy trộn nhanh thể tích 12 m³ tiếp nhận Q = 1.440 m³/h (0,40 m³/s), cánh khuấy tạo gradient vận tốc G = 800 s⁻¹. Kiểm tra thời gian lưu t và tích số G·t.",
        "trap": "Để t theo phút thay vì giây khi nhân với G (đơn vị s⁻¹)!",
        "steps": [
          "Thời gian lưu t = 12 / 0,40 = 30 giây (chuẩn giáo trình 15–45 giây ✓).",
          "Tích số G·t = 800 × 30 = 24.000 (nằm đẹp trong khoảng tối ưu 15.000–30.000 ✓)."
        ],
        "ans": "t = 30 giây · G·t = 24.000 (Đạt chuẩn)"
      }
    },
    {
      "id": "P25",
      "free": true,
      "cat": "standards",
      "en": {
        "title": "P25 · California Title 22 §60306 Membrane Filtration vs. Granular Media Ceiling",
        "q": "An unrestricted urban reuse plant under CA Title 22 uses hollow-fiber UF membranes instead of dual-media sand filters. What 24-hour turbidity limit applies to membrane filtrate vs. granular media?",
        "trap": "Applying the 2.0 NTU granular-media rule to membranes! Title 22 holds membranes to a 10× stricter ceiling (0.2 NTU).",
        "steps": [
          "Granular media (sand/anthracite): ≤ 2 NTU (24h avg), never > 5 NTU > 5% of time, never > 10 NTU.",
          "Membrane filtration (UF/MF): ≤ 0.2 NTU > 95% of time, never > 0.5 NTU — plus daily Direct Integrity Testing (pressure decay)."
        ],
        "ans": "Membrane ≤ 0.2 NTU (vs. Media ≤ 2.0 NTU)"
      },
      "vi": {
        "title": "P25 · Bẫy chuyển đổi QCVN 14:2008 → QCVN 14:2025/BTNMT (Bỏ hệ số K & Siết NH₄⁺-N)",
        "q": "Một khu dân cư thiết kế trạm XLNT 800 m³/ngày xả vào nguồn cấp nước sinh hoạt (Cột A) theo QCVN 14:2025/BTNMT. Giới hạn BOD₅, COD, NH₄⁺-N và hệ số K áp dụng là bao nhiêu?",
        "trap": "Vẫn nhân hệ số K = 1,0 hoặc 1,2 theo QCVN 14:2008 cũ và dùng ngưỡng NH₄⁺-N = 5 mg/L cũ!",
        "steps": [
          "QCVN 14:2025/BTNMT (hiệu lực 01/09/2025) ĐÃ BỎ HOÀN TOÀN hệ số K — tra thẳng Bảng 1 theo mốc công suất F ≤ 2.000 m³/ngày.",
          "Cột A (F ≤ 2.000 m³/ngày): BOD₅ ≤ 30 mg/L, COD ≤ 80 mg/L, TSS ≤ 50 mg/L, NH₄⁺-N siết xuống ≤ 4,0 mg/L (giảm từ 5 mg/L), Tổng N ≤ 25 mg/L."
        ],
        "ans": "Bỏ hệ số K · Cột A: BOD₅ ≤ 30, COD ≤ 80, NH₄⁺-N ≤ 4,0 mg/L"
      }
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
      "tier": "t2"
    },
    {
      "id": "Q02",
      "cat": "biology",
      "en": {
        "q": "Approximately how many mg of CaCO₃ alkalinity are destroyed per mg of NH₄⁺-N oxidized during nitrification?",
        "opts": [
          "3.57 mg",
          "4.57 mg",
          "7.14 mg",
          "8.34 mg"
        ],
        "ans": 2,
        "exp": "Nitrification consumes ~7.14 mg CaCO₃/mg NH₄⁺-N (4.57 is O₂ demand; 3.57 is alkalinity recovered during anoxic denitrification)."
      },
      "vi": {
        "q": "Quá trình Nitrat hóa tiêu thụ xấp xỉ bao nhiêu mg độ kiềm (CaCO₃) cho mỗi 1 mg NH₄⁺-N bị oxy hóa?",
        "opts": [
          "3,57 mg",
          "4,57 mg",
          "7,14 mg",
          "8,34 mg"
        ],
        "ans": 2,
        "exp": "Nitrat hóa tiêu thụ ~7,14 mg CaCO₃/mg NH₄⁺-N (4,57 là nhu cầu O₂; 3,57 là kiềm thu hồi khi khử Nitrat ở ngăn Anoxic)."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q03",
      "cat": "pretreat",
      "en": {
        "q": "Why are aerated grit chambers operated at a helical velocity near 0.3 m/s (1.0 ft/s)?",
        "opts": [
          "To dissolve maximum oxygen into raw sewage",
          "To sink heavy sand (SG 2.65) while keeping lighter organics (SG 1.05) suspended",
          "To kill coliform bacteria before primary settling",
          "To scour concrete walls clean of H₂S"
        ],
        "ans": 1,
        "exp": "0.25–0.30 m/s threads the exact settling window between inorganic grit (SG 2.65) and organic solids (SG 1.05)."
      },
      "vi": {
        "q": "Vì sao bể lắng cát thổi khí luôn duy trì vận tốc dòng xoáy quanh mức 0,3 m/s?",
        "opts": [
          "Để hòa tan oxy tối đa vào nước thải đầu vào",
          "Để hạt cát vô cơ nặng (SG 2,65) lắng xuống còn chất hữu cơ nhẹ (SG 1,05) trôi tiếp sang bể sinh học",
          "Để khử trùng Coliform trước bể lắng sơ cấp",
          "Để đánh bật khí H₂S bám thành bể"
        ],
        "ans": 1,
        "exp": "Ngưỡng 0,25–0,30 m/s tạo ranh giới chuẩn xác tách cát nặng khỏi bùn hữu cơ nhẹ."
      },
      "free": true,
      "tier": "t1"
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
          "95% (20× reduction)"
        ],
        "ans": 3,
        "exp": "V₂/V₁ = DS₁/DS₂ = 1/20 = 5% remaining → 95% volume cut (20× smaller)!"
      },
      "vi": {
        "q": "Ép bùn từ 1% chất khô (độ ẩm 99%) lên 20% chất khô (độ ẩm 80%) giúp giảm bao nhiêu % thể tích bùn ướt?",
        "opts": [
          "19%",
          "50%",
          "80%",
          "95% (giảm đi 20 lần)"
        ],
        "ans": 3,
        "exp": "Theo bảo toàn chất khô V₁×DS₁ = V₂×DS₂ ⇒ V₂ = 1/20 V₁ (giảm 95% thể tích!)."
      },
      "free": true,
      "tier": "t2"
    },
    {
      "id": "Q05",
      "cat": "biology",
      "en": {
        "q": "What distinguishes an ANOXIC zone from an ANAEROBIC zone?",
        "opts": [
          "Anoxic has DO > 2 mg/L; Anaerobic has DO < 1 mg/L",
          "Anoxic has no free O₂ but has bound oxygen in nitrate (NO₃⁻); Anaerobic has neither free O₂ nor NO₃⁻",
          "They are identical terms in wastewater engineering",
          "Anoxic is only for methane production"
        ],
        "ans": 1,
        "exp": "Anoxic = DO < 0.3–0.5 mg/L + NO₃⁻ present (denitrification → N₂ gas); Anaerobic = no O₂ and no NO₃⁻ (fermentation / CH₄ / Bio-P release)."
      },
      "vi": {
        "q": "Điểm khác biệt bản chất giữa ngăn THIẾU KHÍ (Anoxic) và ngăn KỴ KHÍ (Anaerobic) là gì?",
        "opts": [
          "Thiếu khí có DO > 2 mg/L; Kỵ khí có DO < 1 mg/L",
          "Thiếu khí không có O₂ tự do nhưng có oxy liên kết trong Nitrat (NO₃⁻); Kỵ khí không có cả O₂ lẫn NO₃⁻",
          "Hai thuật ngữ hoàn toàn giống nhau",
          "Thiếu khí chỉ dùng để sinh khí CH₄"
        ],
        "ans": 1,
        "exp": "Anoxic dùng NO₃⁻ làm chất nhận điện tử (khử Nitrat thành khí N₂); Anaerobic hoàn toàn vắng O₂ và NO₃⁻ (sinh CH₄ hoặc nhả P)."
      },
      "free": true,
      "tier": "t1"
    },
    {
      "id": "Q06",
      "cat": "hydraulics",
      "en": {
        "q": "What is the surface area of a circular clarifier with a diameter of 20 m?",
        "opts": [
          "78.5 m²",
          "157.1 m²",
          "314.2 m²",
          "1,256.6 m²"
        ],
        "ans": 2,
        "exp": "A = 0.7854 × D² = 0.7854 × 400 = 314.16 m² (watch out for using radius r=10 inside 0.785 D²!)."
      },
      "vi": {
        "q": "Diện tích mặt thoáng của bể lắng tròn có đường kính D = 20 m là bao nhiêu?",
        "opts": [
          "78,5 m²",
          "157,1 m²",
          "314,2 m²",
          "1.256,6 m²"
        ],
        "ans": 2,
        "exp": "A = 0,7854 × D² = 0,7854 × 20² = 314,16 m²."
      },
      "free": true,
      "tier": "t2"
    },
    {
      "id": "Q07",
      "cat": "biology",
      "en": {
        "q": "A secondary clarifier shows dark sludge clumps floating to the surface with tiny gas bubbles, while SVI is a healthy 105 mL/g. What is the root cause and primary fix?",
        "opts": [
          "Filamentous bulking — chlorinate the RAS line immediately",
          "Denitrification (rising sludge) — increase RAS return rate to shorten sludge blanket detention time",
          "Over-aeration — turn off blowers completely",
          "Grease shock — add polymer to aeration tank"
        ],
        "ans": 1,
        "exp": "Healthy SVI + floating clumps with N₂ bubbles = Rising Sludge (clarifier denitrification). Raise RAS rate to move sludge out faster before N₂ bubbles form!"
      },
      "vi": {
        "q": "Bể lắng thứ cấp xuất hiện từng mảng bùn đen nổi lên kèm bọt khí nhỏ, trong khi SVI vẫn tốt (105 mL/g). Nguyên nhân & cách xử lý ưu tiên là gì?",
        "opts": [
          "Bùn sợi Bulking — châm Clo diệt bùn ngay",
          "Bùn nổi do khử Nitrat trong bể lắng (Rising Sludge) — TĂNG lưu lượng tuần hoàn RAS để hút bùn khỏi bể lắng nhanh hơn",
          "Thừa oxy — tắt toàn bộ máy thổi khí",
          "Sốc dầu mỡ — đổ polymer trực tiếp vào bể hiếu khí"
        ],
        "ans": 1,
        "exp": "SVI tốt nhưng bùn nổi mảng kèm bọt N₂ là hiện tượng Rising Sludge do bùn nằm quá lâu ở đáy bể lắng. Phải tăng RAS để giảm thời gian lưu bùn trong bể lắng."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q08",
      "cat": "hydraulics",
      "en": {
        "q": "According to the Affinity Laws, reducing a centrifugal blower's speed from 100% to 80% on a friction-dominated system reduces shaft power to roughly:",
        "opts": [
          "80% of full power",
          "64% of full power",
          "51.2% of full power",
          "20% of full power"
        ],
        "ans": 2,
        "exp": "P₂/P₁ = (N₂/N₁)³ = 0.80³ = 0.512 (51.2% power, saving ~48.8% energy!)."
      },
      "vi": {
        "q": "Theo định luật đồng dạng (Affinity Laws), giảm tốc độ máy thổi khí ly tâm từ 100% xuống 80% (hệ trở lực ma sát là chính) thì công suất tiêu thụ còn khoảng bao nhiêu?",
        "opts": [
          "80% công suất gốc",
          "64% công suất gốc",
          "51,2% công suất gốc",
          "20% công suất gốc"
        ],
        "ans": 2,
        "exp": "P₂/P₁ = (N₂/N₁)³ = 0,80³ = 0,512 (tiết kiệm gần 49% điện năng!)."
      },
      "free": true,
      "tier": "t4"
    },
    {
      "id": "Q09",
      "cat": "reuse",
      "en": {
        "q": "What is the standard ASHRAE / CTI 159 silica (SiO₂) ceiling in a cooling tower basin to prevent irreversible amorphous silica scaling?",
        "opts": [
          "50 mg/L",
          "150 mg/L",
          "450 mg/L",
          "1,000 mg/L"
        ],
        "ans": 1,
        "exp": "Basin SiO₂ must stay ≤ 150 mg/L (max CoC = 150 ÷ makeup SiO₂). Above 150 mg/L, glass-hard silica forms that acid cannot remove."
      },
      "vi": {
        "q": "Trần nồng độ Silica (SiO₂) tiêu chuẩn (ASHRAE / CTI 159) trong bể tháp giải nhiệt để tránh đóng cáu thủy tinh không tan trong axit là bao nhiêu?",
        "opts": [
          "50 mg/L",
          "150 mg/L",
          "450 mg/L",
          "1.000 mg/L"
        ],
        "ans": 1,
        "exp": "SiO₂ bể tháp phải giữ ≤ 150 mg/L (CoC_max = 150 ÷ SiO₂ nước bù)."
      },
      "free": true,
      "tier": "t4"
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
          "NH₄⁺-N ≤ 5,0 mg/L, nhân hệ số K = 1,2",
          "NH₄⁺-N ≤ 4,0 mg/L, ĐÃ BỎ hoàn toàn hệ số K",
          "NH₄⁺-N ≤ 10,0 mg/L, nhân hệ số K = 1,0",
          "Không quy định Amoni"
        ],
        "ans": 1,
        "exp": "QCVN 14:2025/BTNMT bỏ hoàn toàn hệ số K và siết NH₄⁺-N Cột A xuống ≤ 4,0 mg/L (từ 5,0 mg/L ở bản 2008)."
      },
      "free": true,
      "tier": "t1"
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
      "tier": "t2"
    },
    {
      "id": "Q12",
      "cat": "sludge",
      "en": {
        "q": "Using the Van Kleeck formula, if raw sludge is 70% VS and digested sludge is 50% VS, what is the Volatile Solids Reduction (VSR)?",
        "opts": [
          "20.0%",
          "28.6%",
          "57.1%",
          "71.4%"
        ],
        "ans": 2,
        "exp": "VSR = (0.70 − 0.50) / (0.70 − 0.70 × 0.50) = 0.20 / 0.35 = 57.1%."
      },
      "vi": {
        "q": "Áp dụng công thức Van Kleeck, bùn tươi có VS = 70% và bùn sau phân hủy kỵ khí còn VS = 50% thì hiệu suất phân hủy VSR bằng bao nhiêu?",
        "opts": [
          "20,0%",
          "28,6%",
          "57,1%",
          "71,4%"
        ],
        "ans": 2,
        "exp": "VSR = (0,70 − 0,50) / (0,70 − 0,70 × 0,50) = 0,20 / 0,35 = 57,1%."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q13",
      "cat": "pretreat",
      "en": {
        "q": "Which fine screen type is mandatory upstream of hollow-fiber MBR membranes to prevent hair braiding?",
        "opts": [
          "10 mm manual bar screen",
          "1–2 mm perforated punch-hole drum/band screen",
          "6 mm wedge-wire slotted screen",
          "No fine screen needed after grit chamber"
        ],
        "ans": 1,
        "exp": "Hair slips lengthwise through slotted wedge-wire bars; 1–2 mm punch-hole screens physically intercept hair & fibers."
      },
      "vi": {
        "q": "Loại song chắn rác tinh nào bắt buộc đặt trước màng sợi rỗng MBR để tránh tóc bện chặt vào sợi màng?",
        "opts": [
          "Song chắn rác thô 10 mm",
          "Lưới đục lỗ tròn (punch-hole) kích thước 1–2 mm",
          "Lược khe rãnh 6 mm",
          "Không cần lọc rác tinh sau bể lắng cát"
        ],
        "ans": 1,
        "exp": "Tóc dễ luồn dọc qua khe rãnh (wedge-wire); lưới đục lỗ tròn 1–2 mm chặn tóc và sợi xơ triệt để."
      },
      "free": true,
      "tier": "t3"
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
      "tier": "t1"
    },
    {
      "id": "Q15",
      "cat": "biology",
      "en": {
        "q": "A wastewater sample has BOD₅ = 120 mg/L and COD = 800 mg/L (ratio = 0.15). What does this tell a process engineer?",
        "opts": [
          "Readily biodegradable — conventional activated sludge alone will easily remove >95% COD",
          "Refractory / poorly biodegradable (e.g. mature leachate or dye waste) — needs chemical/AOP/membrane treatment alongside biology",
          "High nutrient overload",
          "The lab forgot to add oxygen"
        ],
        "ans": 1,
        "exp": "BOD₅/COD ≥ 0.50 is readily biodegradable; < 0.25–0.30 signals refractory organics or toxicity requiring physico-chemical/AOP/RO polishing."
      },
      "vi": {
        "q": "Mẫu nước thải có BOD₅ = 120 mg/L và COD = 800 mg/L (tỷ số BOD₅/COD = 0,15). Điều này cho biết gì?",
        "opts": [
          "Rất dễ phân hủy sinh học, chỉ cần bể Aerotank là đạt chuẩn",
          "Rất khó phân hủy sinh học (như nước rỉ rác già, dệt nhuộm) — cần kết hợp hóa lý / oxy hóa nâng cao AOP / màng",
          "Nước thải quá sạch không cần xử lý",
          "Thiếu độ kiềm"
        ],
        "ans": 1,
        "exp": "BOD₅/COD ≥ 0,5 là dễ phân hủy sinh học; dưới 0,25–0,30 là chất hữu cơ khó phân hủy hoặc có độc tính."
      },
      "free": true,
      "tier": "t1"
    },
    {
      "id": "Q16",
      "cat": "hydraulics",
      "en": {
        "q": "What is the minimum self-cleansing velocity in gravity sanitary sewers to prevent sediment deposition and H₂S crown corrosion?",
        "opts": [
          "0.15 m/s (0.5 ft/s)",
          "0.60–0.75 m/s (2.0–2.5 ft/s)",
          "3.5 m/s (11.5 ft/s)",
          "0.05 m/s"
        ],
        "ans": 1,
        "exp": "Below 0.6 m/s, organic grit settles and goes septic, generating H₂S gas that Thiobacillus oxidizes into H₂SO₄ (pH < 2) on the moist pipe crown."
      },
      "vi": {
        "q": "Vận tốc tự làm sạch tối thiểu trong cống thoát nước tự chảy để tránh lắng cặn sinh khí H₂S ăn mòn đỉnh cống là bao nhiêu?",
        "opts": [
          "0,15 m/s",
          "0,60 – 0,75 m/s",
          "3,5 m/s",
          "0,05 m/s"
        ],
        "ans": 1,
        "exp": "Khi v < 0,6 m/s, cặn hữu cơ lắng đọng phân hủy kỵ khí sinh H₂S bay lên vòm cống tạo axit H₂SO₄ (pH < 2) ăn mòn bê tông."
      },
      "free": true,
      "tier": "t4"
    },
    {
      "id": "Q17",
      "cat": "standards",
      "en": {
        "q": "When checking an underground concrete tank for hydrostatic buoyancy (uplift), what operating condition governs design?",
        "opts": [
          "Tank 100% full during peak flood",
          "Tank drained completely EMPTY during high groundwater table (target FS ≥ 1.20)",
          "Tank half full during dry season",
          "Buoyancy only matters for plastic tanks, not concrete"
        ],
        "ans": 1,
        "exp": "Empty buried concrete tanks displace huge groundwater volumes (Fb = γ·V) and literally float out of the ground if FS < 1.20!"
      },
      "vi": {
        "q": "Khi kiểm toán chống đẩy nổi (buoyancy) cho bể ngầm BTCT, trạng thái nào nguy hiểm nhất bắt buộc phải tính?",
        "opts": [
          "Bể chứa đầy 100% nước vào mùa khô",
          "Bể RÚT CẠN HOÀN TOÀN khi mực nước ngầm dâng cao (yêu cầu FS ≥ 1,20)",
          "Bể đầy một nửa nước",
          "Bê tông rất nặng nên không bao giờ bị đẩy nổi"
        ],
        "ans": 1,
        "exp": "Khi hút cạn bảo trì trong vùng nước ngầm cao, lực đẩy Ác-si-mét có thể đẩy trồi cả khối bể bê tông nặng hàng trăm tấn!"
      },
      "free": true,
      "tier": "t4"
    },
    {
      "id": "Q18",
      "cat": "biology",
      "en": {
        "q": "How much aeration oxygen and external carbon does sidestream Anammox (deammonification) save compared to conventional nitrification-denitrification?",
        "opts": [
          "~10% O₂ and ~10% carbon",
          "~60% O₂ and ~100% external carbon",
          "0% O₂ and 50% carbon",
          "~95% O₂ and 0% carbon"
        ],
        "ans": 1,
        "exp": "Anammox partially oxidizes half of NH₄⁺ to NO₂⁻ and converts NH₄⁺ + NO₂⁻ directly to N₂ gas — saving ~60% O₂ and 100% external carbon."
      },
      "vi": {
        "q": "So với Nitrat hóa – khử Nitrat truyền thống, công nghệ Anammox xử lý nước tách bùn giàu Amoni tiết kiệm khoảng bao nhiêu oxy và cacbon ngoài?",
        "opts": [
          "~10% oxy và 10% cacbon",
          "~60% oxy và 100% nguồn cacbon ngoài",
          "0% oxy và 50% cacbon",
          "~95% oxy và 0% cacbon"
        ],
        "ans": 1,
        "exp": "Anammox chỉ oxy hóa một nửa NH₄⁺ thành NO₂⁻ rồi khử trực tiếp NH₄⁺ + NO₂⁻ → N₂, tiết kiệm ~60% O₂ và 100% methanol/cacbon ngoài."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q19",
      "cat": "pretreat",
      "en": {
        "q": "What typical saturator pressure range generates 30–60 μm micro-bubbles in a Dissolved Air Flotation (DAF) system?",
        "opts": [
          "0.5–1.0 bar",
          "4.0–6.0 bar (60–90 psi)",
          "15–20 bar",
          "40–60 bar"
        ],
        "ans": 1,
        "exp": "Dissolving air into recycled effluent at 4–6 bar and releasing across needle nozzles creates dense 30–60 μm whitewater micro-bubbles."
      },
      "vi": {
        "q": "Dải áp suất bình bão hòa khí tiêu chuẩn trong bể tuyển nổi DAF để tạo mây bọt khí siêu mịn 30–60 μm là bao nhiêu?",
        "opts": [
          "0,5 – 1,0 bar",
          "4,0 – 6,0 bar",
          "15 – 20 bar",
          "40 – 60 bar"
        ],
        "ans": 1,
        "exp": "Bão hòa khí ở 4–6 bar rồi giảm áp đột ngột qua van kim tạo đám mây bọt 30–60 μm kéo dầu mỡ và TSS nổi lên mặt."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q20",
      "cat": "biology",
      "en": {
        "q": "What is the maximum safe peak upflow velocity (v_up) in a granular-sludge UASB reactor to avoid granule washout?",
        "opts": [
          "0.1 m/h",
          "1.5 m/h (average 0.5–1.0 m/h)",
          "8.0 m/h",
          "25 m/h"
        ],
        "ans": 1,
        "exp": "Keeping average v_up at 0.5–1.0 m/h and peak ≤ 1.5 m/h retains heavy methanogenic granules below the 3-phase separator."
      },
      "vi": {
        "q": "Vận tốc dâng cực đại (v_up) an toàn trong bể kỵ khí bùn hạt UASB để tránh cuốn trôi bùn hạt là bao nhiêu?",
        "opts": [
          "0,1 m/h",
          "≤ 1,5 m/h (trung bình 0,5 – 1,0 m/h)",
          "8,0 m/h",
          "25 m/h"
        ],
        "ans": 1,
        "exp": "Giữ v_up trung bình 0,5–1,0 m/h và đỉnh ≤ 1,5 m/h giúp giữ chắc tầng bùn hạt dưới bộ tách 3 pha."
      },
      "free": true,
      "tier": "t3"
    },
    {
      "id": "Q21",
      "cat": "reuse",
      "en": {
        "q": "At 80% Reverse Osmosis (RO) recovery, roughly how many times higher is the dissolved salt concentration in the brine reject compared to the feed?",
        "opts": [
          "1.25×",
          "2.0×",
          "5.0×",
          "20.0×"
        ],
        "ans": 2,
        "exp": "Concentration Factor CF ≈ 1 / (1 − Recovery) = 1 / 0.20 = 5.0×."
      },
      "vi": {
        "q": "Ở tỷ lệ thu hồi nước sạch RO bằng 80%, nồng độ muối hòa tan trong dòng thải cô đặc (Brine) tăng gấp khoảng bao nhiêu lần so với nước cấp?",
        "opts": [
          "1,25 lần",
          "2,0 lần",
          "5,0 lần",
          "20,0 lần"
        ],
        "ans": 2,
        "exp": "Hệ số cô đặc CF ≈ 1 / (1 − 0,80) = 5,0 lần."
      },
      "free": true,
      "tier": "t4"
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
      "tier": "t2"
    },
    {
      "id": "Q23",
      "cat": "hydraulics",
      "en": {
        "q": "1 PSI of water pressure is equivalent to how many feet of vertical water head?",
        "opts": [
          "0.785 ft",
          "2.31 ft",
          "7.48 ft",
          "8.34 ft"
        ],
        "ans": 1,
        "exp": "1 PSI = 2.31 ft H₂O (0.785 is π/4; 7.48 is gal/ft³; 8.34 is lbs/gal)."
      },
      "vi": {
        "q": "Trong thủy lực trạm xử lý, 1 bar áp suất tương đương khoảng bao nhiêu mét cột nước (và 1 PSI bằng bao nhiêu ft)?",
        "opts": [
          "1,0 m H₂O · 0,785 ft",
          "10,2 m H₂O · 2,31 ft",
          "7,48 m H₂O · 8,34 ft",
          "100 m H₂O · 14,5 ft"
        ],
        "ans": 1,
        "exp": "1 bar ≈ 10,2 m H₂O; hệ Mỹ: 1 PSI = 2,31 ft cột nước."
      },
      "free": true,
      "tier": "t2"
    },
    {
      "id": "Q24",
      "cat": "loading",
      "en": {
        "q": "In a 300 mL unseeded BOD₅ dilution bottle with 10 mL of sample, DO drops from 8.2 to 4.2 mg/L. What is the BOD₅?",
        "opts": [
          "40 mg/L",
          "120 mg/L",
          "400 mg/L",
          "1,200 mg/L"
        ],
        "ans": 1,
        "exp": "P = 10/300 = 1/30; BOD₅ = (8.2 − 4.2) / (1/30) = 4.0 × 30 = 120 mg/L."
      },
      "vi": {
        "q": "Trong chai thử BOD₅ chuẩn 300 mL cho vào 10 mL mẫu nước thải, sau 5 ngày DO giảm từ 8,2 xuống 4,2 mg/L. Giá trị BOD₅ là bao nhiêu?",
        "opts": [
          "40 mg/L",
          "120 mg/L",
          "400 mg/L",
          "1.200 mg/L"
        ],
        "ans": 1,
        "exp": "P = 10/300 = 1/30; BOD₅ = (8,2 − 4,2) × 30 = 120 mg/L."
      },
      "free": true,
      "tier": "t1"
    },
    {
      "id": "Q25",
      "cat": "standards",
      "en": {
        "q": "What is the minimum plate inclination angle in a Lamella inclined-plate clarifier so settled sludge slides off cleanly by gravity?",
        "opts": [
          "15°–20°",
          "30°–35°",
          "55°–60° (minimum ≥ 50°)",
          "85°–90°"
        ],
        "ans": 2,
        "exp": "Lamella plates must sit at 55°–60° (minimum ≥ 50°) to self-clean settled sludge downward without plugging channels."
      },
      "vi": {
        "q": "Góc nghiêng tối ưu của tấm lắng Lamella để bùn lắng có thể tự trượt xuống phễu thu mà không bị tắc nghẽn khe là bao nhiêu?",
        "opts": [
          "15° – 20°",
          "30° – 35°",
          "55° – 60° (tối thiểu ≥ 50°)",
          "85° – 90°"
        ],
        "ans": 2,
        "exp": "Tấm lắng Lamella thiết kế chuẩn 55°–60° (tối thiểu ≥ 50°) giúp bùn tự trượt ngược dòng về phễu thu."
      },
      "free": true,
      "tier": "t4"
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
          "30 mg/L BOD₅ and 30 mg/L TSS (with ≥ 85% removal)",
          "60 mg/L BOD₅ and 60 mg/L TSS",
          "100 mg/L BOD₅ and 100 mg/L TSS"
        ],
        "ans": 1,
        "exp": "40 CFR 133.102 sets 30-day average limits at 30 mg/L BOD₅ and 30 mg/L TSS (7-day average 45 mg/L) and ≥ 85% removal, with pH 6.0–9.0."
      },
      "vi": {
        "q": "Theo QCVN 14:2025/BTNMT (TT 05/2025, hiệu lực 01/09/2025), thay đổi cấu trúc tính toán lớn nhất so với QCVN 14:2008 là gì?",
        "opts": [
          "Tăng hệ số K lên 1,5 cho khu đô thị",
          "Bãi bỏ hoàn toàn hệ số K và áp dụng trực tiếp C_max theo lưu lượng F & cột nguồn tiếp nhận",
          "Bỏ chỉ tiêu Amoni NH₄⁺-N",
          "Chỉ áp dụng cho trạm trên 10.000 m³/ngày"
        ],
        "ans": 1,
        "exp": "QCVN 14:2025/BTNMT bãi bỏ hoàn toàn hệ số K (trước đây C_max = C × K), gộp luôn nước thải y tế QCVN 28:2010 và phân ngưỡng theo quy mô lưu lượng F."
      }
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
        "exp": "EPA secondary treatment allows a 30-day average of 30 mg/L and a 7-day (weekly) average of 45 mg/L for both BOD₅ and TSS."
      },
      "vi": {
        "q": "Theo QCVN 40:2025/BTNMT về nước thải công nghiệp, quy định nào dưới đây là CHÍNH XÁC?",
        "opts": [
          "Vẫn nhân hệ số Kq × Kf như bản 2011",
          "Bãi bỏ hoàn toàn hệ số Kq, Kf và áp dụng bảng giá trị giới hạn theo cột nguồn tiếp nhận A/B/C",
          "Chỉ kiểm soát COD, không kiểm soát BOD₅",
          "Cho phép xả trực tiếp không xử lý nếu Q < 50 m³/ngày"
        ],
        "ans": 1,
        "exp": "QCVN 40:2025/BTNMT (TT 06/2025) bãi bỏ hoàn toàn hệ số Kq × Kf và áp dụng trực tiếp C_max theo 3 cột phân vùng chất lượng nguồn tiếp nhận (A, B, C)."
      }
    },
    {
      "id": "Q28",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Why is the standard BOD test incubated for exactly 5 days at 20 °C?",
        "opts": [
          "Bacteria die completely on Day 6",
          "5 days captures ~65–70% of carbonaceous BOD before slow nitrification (NBOD) starts around Days 6–8",
          "Glass bottles only hold oxygen for 5 days",
          "COD cannot be measured faster than 5 days"
        ],
        "ans": 1,
        "exp": "Historically based on UK river travel times (≤ 5 days), BOD₅ measures ~68% of ultimate CBOD at 20 °C before autotrophic nitrifiers begin consuming O₂ (NBOD) around Days 6–8."
      },
      "vi": {
        "q": "Vì sao phép thử BOD tiêu chuẩn được ủ đúng 5 ngày ở 20 °C (BOD₅)?",
        "opts": [
          "Vi khuẩn chết hết sau ngày thứ 5",
          "5 ngày đo được ~65–70% CBOD cacbon trước khi quá trình Nitrat hóa chậm (NBOD) bắt đầu từ ngày 6–8",
          "Chai thủy tinh chỉ giữ kín được 5 ngày",
          "Phép đo COD mất nhiều thời gian hơn 5 ngày"
        ],
        "ans": 1,
        "exp": "Theo chuẩn lịch sử sông Anh (≤ 5 ngày ra biển), 5 ngày ở 20 °C phản ánh ~68% CBOD và tránh nhiễu do oxy hóa Nitơ (NBOD) bùng phát từ ngày 6–8."
      }
    },
    {
      "id": "Q29",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "What does Total Kjeldahl Nitrogen (TKN) measure in a wastewater laboratory report?",
        "opts": [
          "Nitrate (NO₃⁻) + Nitrite (NO₂⁻)",
          "Organic Nitrogen + Ammonia Nitrogen (Org-N + NH₄⁺-N)",
          "Total Nitrogen including N₂ gas",
          "Only Ammonia Nitrogen"
        ],
        "ans": 1,
        "exp": "TKN = Organic-N + NH₄⁺-N. Total Nitrogen (TN) = TKN + NO₂⁻-N + NO₃⁻-N."
      },
      "vi": {
        "q": "Chỉ tiêu TKN (Tổng Nitơ Kjeldahl) trong phiếu phân tích nước thải bao gồm những thành phần nào?",
        "opts": [
          "Nitrat (NO₃⁻) + Nitrit (NO₂⁻)",
          "Nitơ hữu cơ + Nitơ Amoni (N_hữu cơ + NH₄⁺-N)",
          "Toàn bộ khí N₂ hòa tan",
          "Chỉ duy nhất NH₄⁺-N"
        ],
        "ans": 1,
        "exp": "TKN = N_hữu cơ + NH₄⁺-N. Muốn có Tổng Nitơ (TN) phải cộng thêm Nitrit và Nitrat: TN = TKN + NO₂⁻-N + NO₃⁻-N."
      }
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
          "COD ≥ BOD₅ (typically COD ≈ 1.8–2.5 × BOD₅ for domestic sewage)",
          "COD is always equal to TSS",
          "BOD₅ equals 10 × COD"
        ],
        "ans": 1,
        "exp": "COD oxidizes virtually all organic matter (biodegradable + non-biodegradable) using strong chemical dichromate, so COD ≥ BOD₅ always (except severe analytical error)."
      },
      "vi": {
        "q": "Với mẫu nước thải sinh hoạt bình thường, mối quan hệ nào giữa COD và BOD₅ là đúng về mặt vật lý?",
        "opts": [
          "BOD₅ luôn lớn hơn COD",
          "COD ≥ BOD₅ (nước thải sinh hoạt thường có COD ≈ 1,8–2,5 × BOD₅)",
          "COD luôn bằng TSS",
          "BOD₅ = 10 × COD"
        ],
        "ans": 1,
        "exp": "COD dùng tác nhân oxy hóa hóa học mạnh (K₂Cr₂O₇) oxy hóa cả phần dễ và khó phân hủy sinh học nên COD luôn ≥ BOD₅."
      }
    },
    {
      "id": "Q31",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "What happens to the NH₄⁺ / NH₃ equilibrium when wastewater pH rises from 7.0 to 9.5 at 25 °C?",
        "opts": [
          "All ammonia becomes harmless ammonium ion NH₄⁺",
          "A large fraction shifts to unionized free ammonia gas (NH₃), which is highly toxic to fish and nitrifiers",
          "Ammonia precipitates as solid white salt",
          "pH has no effect on ammonia speciation"
        ],
        "ans": 1,
        "exp": "At pH 7.0 (< 1% NH₃), ammonia is mostly NH₄⁺. Because pKa ≈ 9.25 at 25 °C, at pH 9.5 over 60% becomes toxic free NH₃ gas!"
      },
      "vi": {
        "q": "Điều gì xảy ra với cân bằng NH₄⁺ ↔ NH₃ + H⁺ khi pH nước thải tăng từ 7,0 lên 9,5 ở 25 °C?",
        "opts": [
          "Toàn bộ chuyển thành ion NH₄⁺ không độc",
          "Phần lớn chuyển sang khí Amoniac tự do (NH₃) rất độc với cá và vi khuẩn Nitrat hóa",
          "Amoni kết tủa thành muối rắn lắng xuống đáy",
          "pH không ảnh hưởng đến dạng tồn tại của Amoni"
        ],
        "ans": 1,
        "exp": "Do pKa ≈ 9,25 (ở 25 °C), ở pH 7 chỉ < 1% là NH₃, nhưng lên pH 9,5 thì hơn 60% chuyển thành khí NH₃ tự do cực độc (cơ sở của tháp tách khí Air Stripping)."
      }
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
          "9.1 mg/L",
          "14.6 mg/L",
          "21.0 mg/L"
        ],
        "ans": 1,
        "exp": "Clean water DO saturation is ~14.6 mg/L at 0 °C, ~9.1 mg/L at 20 °C, and drops to ~7.5 mg/L at 30 °C — warmer water holds LESS oxygen!"
      },
      "vi": {
        "q": "Ở 20 °C và áp suất 1 atm, nồng độ Oxy hòa tan bão hòa (DO_sat) trong nước sạch xấp xỉ bao nhiêu?",
        "opts": [
          "4,5 mg/L",
          "9,1 mg/L",
          "14,6 mg/L",
          "21,0 mg/L"
        ],
        "ans": 1,
        "exp": "DO bão hòa giảm khi nhiệt độ tăng: ~14,6 mg/L ở 0 °C, ~9,1 mg/L ở 20 °C và chỉ còn ~7,5 mg/L ở 30 °C (nước càng nóng càng khó hòa tan oxy)."
      }
    },
    {
      "id": "Q33",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In biological wastewater treatment, what does MLVSS represent compared to MLSS?",
        "opts": [
          "Total inert sand fraction only",
          "The volatile (organic/active biomass) fraction of MLSS, typically 70–80% in domestic activated sludge",
          "Dissolved salts passing a 1.5 μm filter",
          "Only filamentous bacteria"
        ],
        "ans": 1,
        "exp": "MLVSS (Mixed Liquor Volatile Suspended Solids) is the fraction lost on ignition at 550 °C — representing the active microbial biomass (~70–80% of MLSS)."
      },
      "vi": {
        "q": "Trong bể bùn hoạt tính, chỉ số MLVSS biểu thị điều gì so với MLSS?",
        "opts": [
          "Chỉ là phần cát vô cơ trơ",
          "Phần chất rắn lơ lửng bay hơi (sinh khối vi sinh hữu cơ), thường chiếm 70–80% MLSS ở nước thải sinh hoạt",
          "Muối hòa tan đi qua giấy lọc",
          "Chỉ tính riêng vi khuẩn sợi"
        ],
        "ans": 1,
        "exp": "MLVSS là phần mất khối lượng khi nung ở 550 °C, đại diện cho sinh khối vi sinh vật hoạt động (thường bằng 0,70–0,80 × MLSS)."
      }
    },
    {
      "id": "Q34",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Which two bacterial genera sequentially carry out two-step autotrophic nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻)?",
        "opts": [
          "E. coli → Salmonella",
          "Nitrosomonas (AOB: NH₄⁺ → NO₂⁻) followed by Nitrobacter / Nitrospira (NOB: NO₂⁻ → NO₃⁻)",
          "Thiobacillus → Beggiatoa",
          "Methanosaeta → Desulfovibrio"
        ],
        "ans": 1,
        "exp": "AOB (Nitrosomonas) oxidizes ammonium to nitrite; NOB (Nitrobacter/Nitrospira) oxidizes nitrite to nitrate. Both are slow-growing obligate aerobes requiring long SRT."
      },
      "vi": {
        "q": "Hai nhóm vi khuẩn tự dưỡng nào thực hiện 2 bước Nitrat hóa liên tiếp (NH₄⁺ → NO₂⁻ → NO₃⁻)?",
        "opts": [
          "E. coli → Salmonella",
          "Nitrosomonas (oxy hóa NH₄⁺ → NO₂⁻) sau đó Nitrobacter / Nitrospira (oxy hóa NO₂⁻ → NO₃⁻)",
          "Thiobacillus → Beggiatoa",
          "Vi khuẩn sinh metan → Vi khuẩn khử sunfat"
        ],
        "ans": 1,
        "exp": "Nitrosomonas (AOB) chuyển Amoni sang Nitrit, tiếp theo Nitrobacter/Nitrospira (NOB) chuyển Nitrit sang Nitrat; cả hai sinh trưởng chậm nên đòi hỏi tuổi bùn SRT cao."
      }
    },
    {
      "id": "Q35",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a pre-anoxic Ludzack-Ettinger (MLE) tank, what electron donor do heterotrophic denitrifiers use to convert NO₃⁻ into harmless N₂ gas?",
        "opts": [
          "Dissolved oxygen from blowers",
          "Biodegradable organic carbon (influent BOD/VFA or external methanol)",
          "Inert silica sand",
          "Calcium carbonate alkalinity"
        ],
        "ans": 1,
        "exp": "Denitrifying heterotrophs breathe bound oxygen from NO₃⁻ while oxidizing biodegradable organic carbon (BOD/VFA), releasing N₂ gas and recovering 3.57 mg CaCO₃/mg NO₃⁻-N."
      },
      "vi": {
        "q": "Trong ngăn thiếu khí đặt trước (quá trình MLE / A/O), vi khuẩn dị dưỡng khử Nitrat dùng chất cho electron nào để khử NO₃⁻ thành khí N₂?",
        "opts": [
          "Oxy hòa tan từ máy thổi khí",
          "Cacbon hữu cơ dễ phân hủy sinh học (BOD/VFA trong nước thải đầu vào hoặc methanol bổ sung)",
          "Cát thạch anh",
          "Độ kiềm CaCO₃"
        ],
        "ans": 1,
        "exp": "Đặt ngăn Anoxic ngay đầu vào giúp tận dụng trực tiếp BOD nước thải làm nguồn cacbon khử NO₃⁻ (tuần hoàn từ bể hiếu khí về) mà không tốn tiền mua methanol."
      }
    },
    {
      "id": "Q36",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How does microbial growth rate generally change when wastewater temperature drops by 10 °C in winter (van 't Hoff / Arrhenius rule)?",
        "opts": [
          "Doubles",
          "Roughly cuts in half (θ ≈ 1.07–1.10 for nitrifiers)",
          "Stays completely unchanged",
          "Increases 10×"
        ],
        "ans": 1,
        "exp": "Cold water drastically slows nitrifier kinetics (μ_max drops ~50% per 10 °C drop), forcing operators to run longer SRT / higher MLSS in winter."
      },
      "vi": {
        "q": "Tốc độ sinh trưởng của vi khuẩn Nitrat hóa thay đổi như thế nào khi nhiệt độ nước thải giảm 10 °C vào mùa lạnh?",
        "opts": [
          "Tăng gấp đôi",
          "Giảm xấp xỉ một nửa (hệ số nhiệt θ ≈ 1,07–1,10)",
          "Không thay đổi",
          "Tăng gấp 10 lần"
        ],
        "ans": 1,
        "exp": "Nhiệt độ giảm 10 °C làm tốc độ Nitrat hóa giảm gần một nửa, do đó mùa đông phải nâng tuổi bùn SRT / nồng độ MLSS cao hơn để giữ hiệu quả khử Amoni."
      }
    },
    {
      "id": "Q37",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "What is the primary goal of primary sedimentation (primary clarifier) in a conventional municipal WWTP?",
        "opts": [
          "Complete nitrification of ammonia",
          "Remove ~50–70% of TSS and ~25–40% of BOD₅ by gravity before energy-intensive aeration",
          "Sterilize all viruses",
          "Remove dissolved chlorides"
        ],
        "ans": 1,
        "exp": "Primary clarifiers remove 50–70% TSS and 25–40% BOD₅ using zero aeration power, dramatically cutting downstream blower electricity and aeration basin size."
      },
      "vi": {
        "q": "Nhiệm vụ chính của bể lắng sơ cấp (bể lắng đợt 1) trong trạm XLNT đô thị công suất lớn là gì?",
        "opts": [
          "Nitrat hóa toàn bộ Amoni",
          "Tách ~50–70% TSS và ~25–40% BOD₅ bằng trọng lực trước khi vào bể hiếu khí để tiết kiệm điện sục khí",
          "Khử trùng toàn bộ virus",
          "Khử muối clorua hòa tan"
        ],
        "ans": 1,
        "exp": "Bể lắng đợt 1 giảm được 50–70% cặn lơ lửng và 25–40% tải BOD₅ không tốn điện sục khí, giúp thu nhỏ bể Aerotank và giảm điện năng máy thổi khí."
      }
    },
    {
      "id": "Q38",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Why is an Equalization (EQ) tank almost mandatory in industrial and commercial WWTPs?",
        "opts": [
          "To make sewage hotter",
          "To dampen shock peaks in flow rate, organic load, and pH so downstream biological reactors stay stable",
          "To replace secondary clarifiers",
          "To eliminate sludge production"
        ],
        "ans": 1,
        "exp": "EQ basins buffer diurnal flow surges and pH/COD spikes (typical HRT 4–12 h with coarse air or submerged mixing), preventing washout and biological shock."
      },
      "vi": {
        "q": "Vì sao bể điều hòa (Equalization) gần như bắt buộc trong trạm XLNT công nghiệp và tòa nhà/khu nghỉ dưỡng?",
        "opts": [
          "Để đun nóng nước thải",
          "Ổn định dao động lưu lượng, tải lượng ô nhiễm và pH giờ cao điểm giúp bể sinh học phía sau không bị sốc tải",
          "Thay thế hoàn toàn bể lắng thứ cấp",
          "Triệt tiêu hoàn toàn bùn dư"
        ],
        "ans": 1,
        "exp": "Bể điều hòa (HRT thường 4–12 giờ, có khuấy chìm hoặc sục khí thô) cắt đỉnh lưu lượng và đồng nhất nồng độ COD/pH, bảo vệ vi sinh khỏi sốc tải và trôi bùn."
      }
    },
    {
      "id": "Q39",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In coagulation–flocculation, what is the functional difference between rapid mix (coagulation) and slow mix (flocculation)?",
        "opts": [
          "They use identical mixing speeds",
          "Rapid mix (high G = 600–1,000 s⁻¹, 15–45 s) destabilizes colloids; slow mix (low G = 20–70 s⁻¹, 15–30 min) grows large settleable flocs without shearing them",
          "Slow mix comes first, rapid mix comes last",
          "Rapid mix only dissolves chlorine"
        ],
        "ans": 1,
        "exp": "Coagulation needs intense turbulence (G 600–1,000 s⁻¹) to neutralize negative zeta potential instantaneously; flocculation needs gentle tapered mixing (G 20–70 s⁻¹) to collide microflocs without breaking them."
      },
      "vi": {
        "q": "Trong keo tụ – tạo bông, sự khác biệt bản chất giữa bể khuấy nhanh (keo tụ) và bể khuấy chậm (tạo bông) là gì?",
        "opts": [
          "Hai bể dùng cùng một tốc độ khuấy",
          "Khuấy nhanh (G cao 600–1.000 s⁻¹, 15–45 s) trung hòa điện tích keo; khuấy chậm (G thấp 20–70 s⁻¹, 15–30 phút) kết dính bông cặn lớn mà không đánh vỡ bông",
          "Khuấy chậm đứng trước, khuấy nhanh đứng sau",
          "Khuấy nhanh chỉ dùng để pha Clo"
        ],
        "ans": 1,
        "exp": "Keo tụ cần gradient tốc độ lớn để phân tán PAC/phèn tức thì phá vỡ lực đẩy tĩnh điện; tạo bông cần khuấy chậm giảm dần để bông tụ lớn dễ lắng mà không bị cắt vỡ."
      }
    },
    {
      "id": "Q40",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "What is the typical optimum pH operating window for alum [Al₂(SO₄)₃] coagulation vs. PAC (polyaluminum chloride)?",
        "opts": [
          "pH 2.0–3.0 for both",
          "Alum works best in a narrow pH 5.5–7.5 window; PAC remains effective across a broader pH 5.0–8.5 window with less alkalinity loss",
          "pH 10.5–12.0 for both",
          "pH does not affect aluminum coagulants"
        ],
        "ans": 1,
        "exp": "Alum consumes alkalinity rapidly and dissolves into Al(OH)₄⁻ above pH 7.8; pre-hydrolyzed PAC consumes far less alkalinity and works effectively from pH 5.0 to 8.5."
      },
      "vi": {
        "q": "Khoảng pH tối ưu của phèn nhôm đơn Al₂(SO₄)₃ khác gì so với phèn PAC (Poly Aluminium Chloride)?",
        "opts": [
          "Cả hai đều chạy ở pH 2,0–3,0",
          "Phèn nhôm có dải hẹp pH 5,5–7,5 và làm tụt pH mạnh; PAC có dải rộng hơn pH 5,0–8,5 và ít tiêu hao độ kiềm hơn",
          "Cả hai chạy ở pH 10,5–12,0",
          "pH không ảnh hưởng đến hiệu quả keo tụ"
        ],
        "ans": 1,
        "exp": "PAC đã được thủy phân sẵn nên ít làm tụt pH/độ kiềm, tạo bông chắc và hoạt động tốt trong dải pH rộng 5,0–8,5 so với dải hẹp 5,5–7,5 của phèn nhôm."
      }
    },
    {
      "id": "Q41",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why do fine-bubble diffusers transfer only ~8–12% of injected oxygen in real wastewater despite ~20–30% clean-water SOTE?",
        "opts": [
          "Air leaks out of pipes before reaching the tank",
          "Surfactants/oils lower the wastewater alpha factor (α ≈ 0.45–0.65) and higher field DO/temperature shrink the driving gradient",
          "Oxygen weighs less than nitrogen",
          "Blowers pump CO₂ instead of air"
        ],
        "ans": 1,
        "exp": "Field oxygen transfer (AOTE) is penalized by α (0.45–0.65 from surfactants), fouling factor F, β salinity, and the reduced deficit (C_sat − DO)/C_sat."
      },
      "vi": {
        "q": "Vì sao đĩa phân phối khí bọt mịn đạt SOTE ~20–30% trong nước sạch nhưng hiệu suất truyền oxy thực tế ngoài bể XLNT chỉ còn ~8–12%?",
        "opts": [
          "Đường ống bị rò hết khí",
          "Chất hoạt động bề mặt/dầu mỡ làm giảm hệ số alpha (α ≈ 0,45–0,65), cộng thêm chênh lệch bão hòa DO và bám bẩn màng đĩa",
          "Oxy nhẹ hơn Nitơ",
          "Máy thổi khí bơm khí CO₂"
        ],
        "ans": 1,
        "exp": "Hiệu suất thực tế AOTE bị chiết giảm mạnh bởi hệ số α (0,45–0,65 do chất tẩy rửa/dầu mỡ), độ bám bẩn F, nhiệt độ và nồng độ DO nền trong bể."
      }
    },
    {
      "id": "Q42",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why is fecal coliform / E. coli measured in effluent disinfection instead of testing for every individual waterborne pathogen?",
        "opts": [
          "E. coli is the only harmful microbe in sewage",
          "Coliforms/E. coli are abundant, fast, safe indicator organisms whose survival mirrors enteric bacterial pathogens",
          "Viruses do not exist in wastewater",
          "Coliforms turn water blue"
        ],
        "ans": 1,
        "exp": "Testing directly for dozens of rare pathogens (Salmonella, Shigella, Cryptosporidium) is slow and costly; E. coli / fecal coliforms serve as reliable routine disinfection indicators."
      },
      "vi": {
        "q": "Vì sao quy chuẩn xả thải (như QCVN 14:2025) dùng Coliform / E. coli làm chỉ tiêu vi sinh thay vì xét nghiệm từng loại vi khuẩn gây bệnh?",
        "opts": [
          "Vì chỉ có E. coli gây bệnh",
          "Vì Coliform/E. coli là vi sinh vật chỉ thị có mật độ cao, dễ phân tích nhanh và phản ánh hiệu quả khử trùng mầm bệnh đường ruột",
          "Vì nước thải không có virus",
          "Vì Coliform làm nước có màu xanh"
        ],
        "ans": 1,
        "exp": "Xét nghiệm trực tiếp từng mầm bệnh (tả, thương hàn, lỵ) rất tốn kém và chậm; Coliform / E. coli là chỉ thị tiêu chuẩn phản ánh mức độ an toàn khử trùng."
      }
    },
    {
      "id": "Q43",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In activated sludge microscopic inspection, what does a healthy mix of stalked ciliates (Vorticella) and free-swimming rotifers generally indicate?",
        "opts": [
          "Severe toxic shock and dead sludge",
          "Stable, well-aerated, mature activated sludge with good effluent clarity",
          "Immediate filamentous bulking failure",
          "Anaerobic septic conditions"
        ],
        "ans": 1,
        "exp": "Flagellates/amoebae dominate young/high-F:M startup sludge; stalked ciliates + rotifers signify healthy, low-turbidity, mature activated sludge."
      },
      "vi": {
        "q": "Khi soi kính hiển vi bùn hoạt tính, sự xuất hiện phong phú của trùng lông có cuống (Vorticella) và trùng bánh xe (Rotifer) báo hiệu điều gì?",
        "opts": [
          "Bùn bị sốc độc sắp chết",
          "Hệ bùn hoạt tính ổn định, đủ oxy, trưởng thành tốt và nước sau lắng rất trong",
          "Bùn đang bị phồng sợi nghiêm trọng",
          "Bể bị thiếu oxy chuyển sang kỵ khí"
        ],
        "ans": 1,
        "exp": "Trùng roi/amip xuất hiện khi bùn quá non (F/M cao); trùng lông có cuống (Vorticella) và trùng bánh xe là dấu hiệu sinh học của hệ bùn già ổn định, xử lý tốt."
      }
    },
    {
      "id": "Q44",
      "tier": "t1",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Why do circular underground septic tanks and grease traps use submerged baffles or slots instead of overflowing over the top wall?",
        "opts": [
          "Top walls are too expensive to cast",
          "Submerged slots draw clear middle-layer liquid while trapping floating FOG/scum on top and settled sludge on the bottom",
          "Submerged slots add dissolved oxygen",
          "To increase turbulence"
        ],
        "ans": 1,
        "exp": "Water separates into 3 layers (floating scum/FOG, clarified middle zone, bottom sludge). Submerged outlets/slots (−0.4 to −3.0 m) block floating grease and settled solids from escaping."
      },
      "vi": {
        "q": "Vì sao bể tự hoại và bể tách mỡ ngầm dẫn nước qua lỗ/khe ngập sâu dưới mặt nước thay vì cho tràn trực tiếp qua đỉnh vách ngăn?",
        "opts": [
          "Đổ bê tông đỉnh vách tốn tiền hơn",
          "Lỗ ngập thu nước ở tầng giữa đã lắng trong, giữ lại hoàn toàn lớp váng/dầu mỡ nổi phía trên và lớp bùn cặn lắng dưới đáy",
          "Khe ngập giúp sục thêm oxy",
          "Để tăng độ khuấy trộn"
        ],
        "ans": 1,
        "exp": "Trong bể lắng tĩnh, nước phân thành 3 tầng (váng/mỡ nổi, tầng nước trong giữa, bùn đáy). Dẫn dòng qua lỗ ngập chặn đứng hiện tượng trôi váng và đoản mạch bề mặt."
      }
    },
    {
      "id": "Q45",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In a multi-barrier water reuse train (Secondary Effluent → UF → RO → UV-AOP), what is the primary job of Ultrafiltration (UF, ~0.02 μm) ahead of RO?",
        "opts": [
          "Remove dissolved NaCl salt",
          "Remove colloids, bacteria, and TSS (SDI < 3) to protect downstream RO spiral-wound membranes from rapid fouling",
          "Adjust pH to 2.0",
          "Replace biological treatment"
        ],
        "ans": 1,
        "exp": "UF pores (~0.02 μm) cannot reject dissolved salts, but they produce ultra-low turbidity (< 0.1 NTU, SDI < 3) feedwater essential to prevent RO membrane fouling."
      },
      "vi": {
        "q": "Trong dây chuyền tái sử dụng nước đa hàng rào (Sinh học → UF → RO → UV), vai trò chính của màng siêu lọc UF (~0,02 μm) đặt trước RO là gì?",
        "opts": [
          "Khử toàn bộ muối hòa tan NaCl",
          "Loại bỏ keo, vi khuẩn và TSS (đưa SDI < 3, độ đục < 0,1 NTU) để bảo vệ màng RO phía sau không bị tắc nghẽn",
          "Hạ pH xuống 2,0",
          "Thay thế hoàn toàn bể sinh học"
        ],
        "ans": 1,
        "exp": "Màng UF không khử được ion muối hòa tan nhưng tạo nguồn nước cấp siêu sạch (SDI < 3) giúp kéo dài tuổi thọ và ngăn tắc nghẽn màng RO."
      }
    },
    {
      "id": "Q46",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why does raw primary + waste activated sludge undergo stabilization (anaerobic or aerobic digestion) before land application or disposal?",
        "opts": [
          "To increase its water content",
          "To reduce volatile solids (≥ 38% VSR), destroy pathogens, and eliminate offensive putrescible odors",
          "To increase its nitrogen toxicity",
          "To convert sand into organic matter"
        ],
        "ans": 1,
        "exp": "Stabilization (e.g., EPA 40 CFR 503 Vector Attraction Reduction ≥ 38% VSR) cuts biodegradable organics so sludge won't putrefy, smell, or attract vectors."
      },
      "vi": {
        "q": "Vì sao bùn sơ cấp và bùn hoạt tính dư cần qua công đoạn ổn định bùn (phân hủy kỵ khí/hiếu khí) trước khi đưa đi thải bỏ hoặc tái sử dụng?",
        "opts": [
          "Để tăng hàm lượng nước",
          "Giảm chất hữu cơ bay hơi (VSR ≥ 38%), tiêu diệt mầm bệnh và triệt tiêu mùi hôi thối phân hủy",
          "Để tăng độc tính Amoni",
          "Để biến cát thành chất hữu cơ"
        ],
        "ans": 1,
        "exp": "Ổn định bùn phân hủy phần hữu cơ dễ thối rữa (đạt VSR ≥ 38%), diệt mầm bệnh, giảm khối lượng chất khô và giúp bùn tách nước tốt hơn."
      }
    },
    {
      "id": "Q47",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA / ISO water reuse frameworks, what is the standard maximum effluent turbidity for unrestricted urban reuse (landscape irrigation, toilet flushing)?",
        "opts": [
          "≤ 2 NTU (24-hour average)",
          "≤ 15 NTU",
          "≤ 30 NTU",
          "≤ 50 NTU"
        ],
        "ans": 0,
        "exp": "California Title 22, US EPA Reuse Guidelines, and ISO 16075 all anchor unrestricted urban reuse at ≤ 2 NTU filtered turbidity plus strong disinfection."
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
        "exp": "TCVN 7957:2023 quy định vận tốc tự làm sạch tối thiểu cho cống D150–D250 là v_min = 0,70 m/s (và tăng dần với đường kính lớn hơn) để không lắng cặn sinh H₂S."
      }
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
          "90%",
          "96%"
        ],
        "ans": 2,
        "exp": "Removal % = [(C_in − C_out) / C_in] × 100 = [(400 − 40) / 400] × 100 = 360 / 400 = 90.0%."
      },
      "vi": {
        "q": "Một trạm XLNT có COD đầu vào 400 mg/L và đầu ra 40 mg/L. Hiệu suất xử lý COD là bao nhiêu?",
        "opts": [
          "10%",
          "80%",
          "90%",
          "96%"
        ],
        "ans": 2,
        "exp": "Hiệu suất xử lý E = [(400 − 40) / 400] × 100% = 90%."
      }
    },
    {
      "id": "Q49",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In a wastewater permit, what does a '24-hour composite sample' represent compared to a 'grab sample'?",
        "opts": [
          "One single dip taken at midnight",
          "A flow- or time-proportional blend of sub-samples collected over 24 hours to reflect true daily average quality",
          "A filtered sample with zero TSS",
          "A sample taken only during rainstorms"
        ],
        "ans": 1,
        "exp": "Composite samples average diurnal fluctuations for BOD₅, COD, TSS, and TN; grab samples are used for unstable parameters like pH, DO, Cl₂ residual, FOG, and coliforms."
      },
      "vi": {
        "q": "Trong quan trắc nước thải, mẫu tổ hợp 24 giờ (composite sample) khác gì mẫu đơn (grab sample)?",
        "opts": [
          "Là mẫu múc 1 lần duy nhất lúc nửa đêm",
          "Là mẫu trộn theo tỷ lệ lưu lượng hoặc thời gian trong 24 giờ để đại diện cho nồng độ trung bình ngày (dùng cho BOD, COD, TSS)",
          "Là mẫu đã lọc hết TSS",
          "Chỉ lấy khi trời mưa"
        ],
        "ans": 1,
        "exp": "Mẫu tổ hợp phản ánh tải lượng trung bình cả ngày (BOD₅, COD, TSS, TN); còn pH, DO, Clo dư, dầu mỡ FOG và Coliform bắt buộc lấy mẫu đơn (grab)."
      }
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
      }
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
          "3,853 lbs/day",
          "6,422 lbs/day",
          "1,284 lbs/day"
        ],
        "ans": 1,
        "exp": "ΔTSS = 220 − 88 = 132 mg/L. Removed = 3.5 × 132 × 8.34 = 3,853 lbs/day."
      },
      "vi": {
        "q": "Trạm xử lý Q = 2.500 m³/ngày có TSS vào 220 mg/L và sau bể lắng sơ cấp còn 88 mg/L. Lượng TSS tách ra mỗi ngày (kg/ngày) là bao nhiêu?",
        "opts": [
          "220 kg/ngày",
          "330 kg/ngày",
          "550 kg/ngày",
          "132 kg/ngày"
        ],
        "ans": 1,
        "exp": "ΔTSS = 220 − 88 = 132 mg/L ⇒ Khối lượng tách = (2.500 × 132) / 1.000 = 330 kg/ngày."
      }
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
          "6.0 hours",
          "9.0 hours",
          "12.0 hours"
        ],
        "ans": 1,
        "exp": "Volume V = 20 × 8 × 4.5 = 720 m³. Hourly flow Q_h = 2,880 / 24 = 120 m³/h. HRT = 720 / 120 = 6.0 hours."
      },
      "vi": {
        "q": "Bể hiếu khí hình chữ nhật dài 20 m, rộng 8 m, chiều cao nước 4,5 m nhận lưu lượng Q = 2.880 m³/ngày. Thời gian lưu nước HRT bằng bao nhiêu?",
        "opts": [
          "3,0 giờ",
          "6,0 giờ",
          "9,0 giờ",
          "12,0 giờ"
        ],
        "ans": 1,
        "exp": "Thể tích V = 20 × 8 × 4,5 = 720 m³; lưu lượng giờ Q_h = 2.880 / 24 = 120 m³/h ⇒ HRT = 720 / 120 = 6,0 giờ."
      }
    },
    {
      "id": "Q53",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier has diameter D = 16 m and receives Q = 4,825 m³/d. What is its Surface Overflow Rate (SOR)?",
        "opts": [
          "12.0 m³/m²·d",
          "24.0 m³/m²·d",
          "48.0 m³/m²·d",
          "96.0 m³/m²·d"
        ],
        "ans": 1,
        "exp": "Area A = 0.7854 × 16² = 201.06 m². SOR = Q / A = 4,825 / 201.06 = 24.0 m³/m²·d (within healthy 16–28 m³/m²·d)."
      },
      "vi": {
        "q": "Bể lắng tròn thứ cấp có đường kính D = 16 m nhận Q = 4.825 m³/ngày. Tải trọng bề mặt SOR là bao nhiêu?",
        "opts": [
          "12,0 m³/m²·ngày",
          "24,0 m³/m²·ngày",
          "48,0 m³/m²·ngày",
          "96,0 m³/m²·ngày"
        ],
        "ans": 1,
        "exp": "Diện tích A = 0,7854 × 16² = 201,06 m² ⇒ SOR = 4.825 / 201,06 = 24,0 m³/m²·ngày (đạt chuẩn 16–28 m³/m²·ngày)."
      }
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
      }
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
          "120 mL/g",
          "180 mL/g",
          "360 mL/g"
        ],
        "ans": 1,
        "exp": "SVI = (SV30 × 1,000) / MLSS = (360 × 1,000) / 3,000 = 120 mL/g (healthy 80–150 mL/g range!)."
      },
      "vi": {
        "q": "Thử ống đong 1.000 mL sau 30 phút thấy lớp bùn chiếm 360 mL (SV30 = 360 mL/L), biết MLSS = 3.000 mg/L. Chỉ số thể tích bùn SVI bằng bao nhiêu?",
        "opts": [
          "83 mL/g",
          "120 mL/g",
          "180 mL/g",
          "360 mL/g"
        ],
        "ans": 1,
        "exp": "SVI = (SV30 × 1.000) / MLSS = (360 × 1.000) / 3.000 = 120 mL/g (vùng lắng rất tốt: 80–150 mL/g)."
      }
    },
    {
      "id": "Q56",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An operator measures SV30 = 750 mL/L at MLSS = 3,000 mg/L (SVI = 250 mL/g) and sees wispy filaments under the microscope. What condition is occurring?",
        "opts": [
          "Pin-floc (over-aged sludge)",
          "Filamentous sludge bulking",
          "Clarifier denitrification rising sludge",
          "Normal healthy settling"
        ],
        "ans": 1,
        "exp": "SVI > 150–200 mL/g with slow hindered settling and filaments bridging flocs is classic filamentous bulking (often caused by low DO, low F/M, septic influent, or nutrient deficiency)."
      },
      "vi": {
        "q": "Vận hành viên đo SV30 = 750 mL/L ở MLSS = 3.000 mg/L (SVI = 250 mL/g) và soi kính thấy nhiều vi khuẩn dạng sợi. Bể đang gặp sự cố gì?",
        "opts": [
          "Bùn vụn pin-floc do bùn quá già",
          "Hiện tượng bùn nở / khó lắng do vi khuẩn sợi (Filamentous Bulking)",
          "Bùn nổi từng mảng do khử Nitrat",
          "Bùn lắng bình thường"
        ],
        "ans": 1,
        "exp": "SVI > 150–200 mL/g kèm mật độ vi khuẩn sợi dày là dấu hiệu điển hình của bùn nở Bulking (thường do thiếu DO, F/M sai vùng, nước thải yếm khí hoặc thiếu N/P)."
      }
    },
    {
      "id": "Q57",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A plant chlorinates 1,200 m³/d of effluent at 6.0 mg/L Cl₂ using 12.5% sodium hypochlorite bleach (density ≈ 1.20 kg/L, so 150 g active Cl₂/L). How many liters/day of bleach are required?",
        "opts": [
          "12.0 L/d",
          "48.0 L/d",
          "72.0 L/d",
          "96.0 L/d"
        ],
        "ans": 1,
        "exp": "Pure Cl₂ = (1,200 × 6) / 1,000 = 7.2 kg/d = 7,200 g/d. At 150 g Cl₂/L (12.5% × 1.20), Volume = 7,200 / 150 = 48.0 L/d."
      },
      "vi": {
        "q": "Khử trùng Q = 1.200 m³/ngày với liều 6,0 mg/L Clo tinh khiết bằng nước Javen NaOCl 12,5% (tỷ trọng 1,20 kg/L ⇒ 150 g Clo hoạt tính/L). Cần châm bao nhiêu lít Javen mỗi ngày?",
        "opts": [
          "12,0 L/ngày",
          "48,0 L/ngày",
          "72,0 L/ngày",
          "96,0 L/ngày"
        ],
        "ans": 1,
        "exp": "Clo tinh khiết = (1.200 × 6) / 1.000 = 7,2 kg/ngày = 7.200 g/ngày ⇒ Thể tích Javen = 7.200 / 150 = 48,0 L/ngày."
      }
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
      }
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
          "230 mg/L",
          "2,300 mg/L",
          "145 mg/L"
        ],
        "ans": 1,
        "exp": "Net solids = 1.4480 − 1.4250 = 0.0230 g = 23.0 mg in 0.100 L → TSS = 23.0 / 0.100 = 230 mg/L."
      },
      "vi": {
        "q": "Lọc 100 mL mẫu nước thải qua giấy lọc đã cân sẵn (1,4250 g). Sau sấy ở 105 °C, giấy lọc + cặn nặng 1,4480 g. Nồng độ TSS của mẫu là bao nhiêu?",
        "opts": [
          "23 mg/L",
          "230 mg/L",
          "2.300 mg/L",
          "145 mg/L"
        ],
        "ans": 1,
        "exp": "Khối lượng cặn = 1,4480 − 1,4250 = 0,0230 g = 23,0 mg trong 0,1 L ⇒ TSS = 23,0 / 0,1 = 230 mg/L."
      }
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
          "76.1%",
          "94.5%"
        ],
        "ans": 2,
        "exp": "Volatile mass = 23.0 − 5.5 = 17.5 mg. VSS% = (17.5 / 23.0) × 100 = 76.1% (typical healthy domestic sludge)."
      },
      "vi": {
        "q": "Tiếp nối mẫu TSS trên (23,0 mg cặn khô ở 105 °C): sau khi nung lò ở 550 °C, phần tro vô cơ còn lại 5,5 mg. Tỷ lệ chất rắn bay hơi VSS% là bao nhiêu?",
        "opts": [
          "23,9%",
          "50,0%",
          "76,1%",
          "94,5%"
        ],
        "ans": 2,
        "exp": "Phần hữu cơ bay hơi = 23,0 − 5,5 = 17,5 mg ⇒ VSS% = (17,5 / 23,0) × 100% = 76,1%."
      }
    },
    {
      "id": "Q61",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A primary sludge pump discharges 20 m³/d of sludge at 4.0% dry solids (SG ≈ 1.0). How many kg/day of dry solids are pumped?",
        "opts": [
          "80 kg/d",
          "400 kg/d",
          "800 kg/d",
          "4,000 kg/d"
        ],
        "ans": 2,
        "exp": "4.0% solids = 40,000 mg/L = 40 kg/m³. Dry solids = 20 m³/d × 40 kg/m³ = 800 kg DS/d."
      },
      "vi": {
        "q": "Bơm bùn sơ cấp bơm 20 m³/ngày bùn nồng độ 4,0% chất khô (khối lượng riêng ≈ 1,0 tấn/m³). Khối lượng chất khô bơm mỗi ngày là bao nhiêu?",
        "opts": [
          "80 kg/ngày",
          "400 kg/ngày",
          "800 kg/ngày",
          "4.000 kg/ngày"
        ],
        "ans": 2,
        "exp": "4,0% chất khô = 40 kg/m³ ⇒ Khối lượng bùn khô = 20 × 40 = 800 kg chất khô/ngày."
      }
    },
    {
      "id": "Q62",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why is pumping primary sludge too fast or too long (pulling thin watery sludge < 1–2% solids) bad for an anaerobic digester?",
        "opts": [
          "It makes the digester smell like roses",
          "Excess cold water dilutes the digester, shortens SRT, wastes heating fuel, and can wash out slow methanogens",
          "It increases biogas methane to 99%",
          "It lowers pumping power"
        ],
        "ans": 1,
        "exp": "Pumping thin 1% sludge sends 4× more cold water into the digester than 4% sludge, crashing digester retention time and wasting huge heat energy."
      },
      "vi": {
        "q": "Vì sao bơm rút bùn sơ cấp quá nhanh/quá lâu (hút loãng xuống < 1–2% chất khô) lại gây hại cho bể phân hủy bùn kỵ khí?",
        "opts": [
          "Giúp bể phân hủy chạy êm hơn",
          "Đưa lượng lớn nước lạnh dư thừa vào bể, làm tụt thời gian lưu bùn, tốn nhiệt gia nhiệt và dễ cuốn trôi vi khuẩn sinh metan",
          "Tăng hàm lượng CH₄ lên 99%",
          "Giảm điện năng bơm"
        ],
        "ans": 1,
        "exp": "Bùn loãng 1% mang theo lượng nước gấp 4 lần bùn 4%, làm giảm đột ngột thời gian lưu trong bể phân hủy và tiêu tốn lớn năng lượng gia nhiệt."
      }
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
          "19.5% – 23.5% O₂",
          "25.0% – 30.0% O₂",
          "Any level above 5% O₂"
        ],
        "ans": 1,
        "exp": "Below 19.5% O₂ is oxygen-deficient (asphyxiation hazard); above 23.5% O₂ is oxygen-enriched (extreme fire/explosion hazard). Always test O₂, LEL (< 10%), H₂S, and CO from top to bottom."
      },
      "vi": {
        "q": "Trước khi xuống không gian kín (hố ga, hầm bơm nước thải), dải nồng độ Oxy (O₂) an toàn bắt buộc phải nằm trong khoảng nào?",
        "opts": [
          "10,0% – 15,0% O₂",
          "19,5% – 23,5% O₂",
          "25,0% – 30,0% O₂",
          "Chỉ cần trên 5% O₂"
        ],
        "ans": 1,
        "exp": "Dưới 19,5% O₂ gây ngạt khí; trên 23,5% O₂ gây nguy cơ cháy nổ cao. Luôn đo khí 4 chỉ tiêu (O₂, LEL < 10%, H₂S, CO) từ trên xuống dưới trước khi xuống hầm."
      }
    },
    {
      "id": "Q64",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why is Hydrogen Sulfide (H₂S) in sewer lift stations famously treacherous at high concentrations (> 100 ppm)?",
        "opts": [
          "It smells sweeter as it gets higher",
          "It rapidly deadens the olfactory nerve (nose fatigue), making lethal concentrations seem odorless!",
          "It floats away faster than helium",
          "It is harmless below 5,000 ppm"
        ],
        "ans": 1,
        "exp": "H₂S is heavier than air (collects at wet-well bottoms), smells like rotten eggs at low ppm, paralyzes smell around 100 ppm (IDLH), and causes rapid collapse above 500–700 ppm."
      },
      "vi": {
        "q": "Vì sao khí H₂S dưới hầm bơm nước thải cực kỳ nguy hiểm ở nồng độ cao (> 100 ppm)?",
        "opts": [
          "Nồng độ cao có mùi thơm dễ chịu",
          "Làm tê liệt khứu giác tức thì khiến người xuống hầm tưởng đã hết khí độc trong khi nồng độ đang ở mức tử vong!",
          "Khí H₂S nhẹ hơn không khí nên bay hết lên trời",
          "H₂S chỉ độc trên 5.000 ppm"
        ],
        "ans": 1,
        "exp": "H₂S nặng hơn không khí (tích tụ dưới đáy hầm bơm), ở nồng độ thấp có mùi trứng thối nhưng từ ~100 ppm sẽ làm tê liệt mũi — tuyệt đối không dựa vào mũi mà phải dùng máy đo khí!"
      }
    },
    {
      "id": "Q65",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "When diluting concentrated sulfuric acid (H₂SO₄) in a plant chemical room, what is the golden safety rule?",
        "opts": [
          "Pour water quickly into concentrated acid",
          "Always Add Acid slowly to Water ('AAA' — Acid into Water) with PPE & eyewash ready",
          "Mix acid directly with sodium hypochlorite bleach",
          "Heat the water to boiling first"
        ],
        "ans": 1,
        "exp": "Pouring water into concentrated acid flashes steam and violently splashes boiling acid. Always add acid slowly to water (and NEVER mix acid with bleach — releases lethal Cl₂ gas!)."
      },
      "vi": {
        "q": "Khi pha loãng axit sunfuric đặc (H₂SO₄) tại nhà hóa chất, quy tắc an toàn sống còn là gì?",
        "opts": [
          "Đổ nhanh nước vào bình axit đặc",
          "Luôn châm từ từ Axit vào Nước (khuấy nhẹ, đủ đồ bảo hộ & vòi rửa mắt khẩn cấp)",
          "Trộn chung axit với nước Javen NaOCl",
          "Đun sôi nước trước khi pha"
        ],
        "ans": 1,
        "exp": "Đổ nước vào axit đặc gây tỏa nhiệt đột ngột làm bắn axit sôi cực nguy hiểm. Luôn châm từ từ axit vào nước và TUYỆT ĐỐI không để axit gặp Javen (sinh khí Clo độc)."
      }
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
          "18.0 m³/h",
          "360 m³/h",
          "120 m³/h"
        ],
        "ans": 2,
        "exp": "Volume pumped = 3 × 4 × 1.5 = 18 m³ in 3 min → 6 m³/min × 60 min/h = 360 m³/h (100 L/s). Classic drawdown pump-calibration test!"
      },
      "vi": {
        "q": "Hầm bơm có tiết diện 3,0 m × 4,0 m. Khi đóng van nước vào, bơm hạ mực nước xuống 1,5 m trong đúng 3,0 phút. Lưu lượng thực tế của bơm là bao nhiêu?",
        "opts": [
          "6,0 m³/h",
          "18,0 m³/h",
          "360 m³/h",
          "120 m³/h"
        ],
        "ans": 2,
        "exp": "Thể tích hút = 3 × 4 × 1,5 = 18 m³ trong 3 phút ⇒ Q = (18 / 3) × 60 = 360 m³/h (bài test Drawdown đo lưu lượng bơm kinh điển ngoài công trường)."
      }
    },
    {
      "id": "Q67",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "What happens if an aerated grit chamber's helical roll velocity drops too low (e.g., 0.10 m/s instead of 0.30 m/s)?",
        "opts": [
          "Sand gets carried into the aeration basin",
          "Heavy organic food solids settle out with the grit, turning grit skips septic and foul-smelling",
          "Blower power doubles",
          "Nothing changes"
        ],
        "ans": 1,
        "exp": "Too slow (< 0.15 m/s) deposits putrescible organics with grit; too fast (> 0.40 m/s) carries abrasive sand downstream to chew up pump impellers and fill aeration basins."
      },
      "vi": {
        "q": "Điều gì xảy ra nếu vận tốc dòng xoáy trong bể lắng cát thổi khí bị giảm quá thấp (vd 0,10 m/s thay vì 0,30 m/s)?",
        "opts": [
          "Cát bị cuốn sang bể sinh học",
          "Chất hữu cơ lắng lẫn vào cát khiến thùng cát bốc mùi hôi thối và giảm tải BOD cần cho ngăn Anoxic",
          "Điện máy thổi khí tăng gấp đôi",
          "Không có ảnh hưởng gì"
        ],
        "ans": 1,
        "exp": "Quá chậm (< 0,15 m/s) làm hữu cơ lắng lẫn cát gây thối; quá nhanh (> 0,40 m/s) làm cát trôi xuống mài mòn cánh bơm và bồi lắng đáy bể hiếu khí."
      }
    },
    {
      "id": "Q68",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "How should you NEVER throttle a Positive Displacement (PD) pump (such as a progressive-cavity sludge pump or Roots lobe blower)?",
        "opts": [
          "With a VFD speed drive",
          "By closing the discharge valve dead-headed without a pressure-relief valve",
          "By checking suction strainer",
          "By monitoring pressure gauge"
        ],
        "ans": 1,
        "exp": "PD pumps/blowers push a fixed volume per revolution. Closing the discharge valve spikes pressure until pipes burst, motors trip, or seals blow — always keep discharge open and install a PRV!"
      },
      "vi": {
        "q": "Thao tác nào TUYỆT ĐỐI CẤM khi vận hành bơm thể tích (bơm trục vít bùn) hoặc máy thổi khí Roots?",
        "opts": [
          "Điều chỉnh lưu lượng bằng biến tần VFD",
          "Đóng kín van đầu đẩy khi máy đang chạy (gây tăng áp đột ngột nổ ống/cháy motor nếu không có van an toàn)",
          "Kiểm tra lọc rác đầu hút",
          "Theo dõi đồng hồ áp suất"
        ],
        "ans": 1,
        "exp": "Bơm thể tích và máy thổi Roots đẩy thể tích cố định theo vòng quay; đóng van đẩy sẽ làm áp suất tăng vọt phá hủy thiết bị. Phải điều chỉnh bằng VFD hoặc van xả hồi (by-pass) + van an toàn."
      }
    },
    {
      "id": "Q69",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A 1,000 m³ aeration basin contains MLSS = 3,200 mg/L. How many kilograms of total suspended biomass (MLSS) are inside the basin?",
        "opts": [
          "320 kg",
          "3,200 kg",
          "32,000 kg",
          "3.2 kg"
        ],
        "ans": 1,
        "exp": "Mass (kg) = [V (m³) × C (mg/L)] / 1,000 = (1,000 × 3,200) / 1,000 = 3,200 kg MLSS."
      },
      "vi": {
        "q": "Bể hiếu khí thể tích V = 1.000 m³ đang duy trì MLSS = 3.200 mg/L. Tổng khối lượng bùn hoạt tính (kg MLSS) trong bể là bao nhiêu?",
        "opts": [
          "320 kg",
          "3.200 kg",
          "32.000 kg",
          "3,2 kg"
        ],
        "ans": 1,
        "exp": "Khối lượng bùn = (1.000 × 3.200) / 1.000 = 3.200 kg MLSS."
      }
    },
    {
      "id": "Q70",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant maintains Dissolved Oxygen (DO) at 6.5 mg/L throughout the aeration tank when nitrification only needs 2.0 mg/L. What are the two direct penalties?",
        "opts": [
          "Lower electricity bill and better settling",
          "Massive wasted blower electricity (+30–50%) plus excessive DO recycled back into the Anoxic zone hurting denitrification",
          "Higher biogas output",
          "Zero impact on cost or process"
        ],
        "ans": 1,
        "exp": "Over-aeration burns huge kWh (oxygen transfer efficiency plunges near saturation) AND carries excess DO into the Anoxic basin, where bacteria breathe O₂ instead of reducing NO₃⁻."
      },
      "vi": {
        "q": "Một trạm duy trì DO tới 6,5 mg/L trong bể hiếu khí trong khi Nitrat hóa chỉ cần 2,0 mg/L. Hai tác hại trực tiếp là gì?",
        "opts": [
          "Tiết kiệm điện và bùn lắng tốt hơn",
          "Lãng phí 30–50% điện máy thổi khí và kéo oxy dư quay về ngăn Anoxic phá hỏng quá trình khử Nitrat",
          "Tăng sản lượng khí Biogas",
          "Không ảnh hưởng gì"
        ],
        "ans": 1,
        "exp": "Sục khí dư vừa tốn điện năng khổng lồ (chênh lệch bão hòa nhỏ khiến truyền oxy kém), vừa mang DO > 0,5 mg/L tuần hoàn về ngăn Anoxic ức chế khử Nitrat và dễ đánh vỡ bông bùn."
      }
    },
    {
      "id": "Q71",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "What is the standard minimum chlorine contact time (at peak hourly flow) required in a serpentine baffled chlorine contact basin?",
        "opts": [
          "2 minutes",
          "15–30 minutes (typically ≥ 30 min at average flow, ≥ 15 min at peak flow)",
          "4 hours",
          "24 hours"
        ],
        "ans": 1,
        "exp": "Plug-flow serpentine channels (L:W ≥ 40:1) prevent short-circuiting and provide ≥ 15 min contact at peak flow (≥ 30 min at average flow) for reliable disinfection."
      },
      "vi": {
        "q": "Thời gian tiếp xúc tối thiểu tiêu chuẩn trong bể khử trùng Clo có vách ngăn zíc-zắc (theo lưu lượng giờ cao điểm) là bao nhiêu?",
        "opts": [
          "2 phút",
          "15–30 phút (thường ≥ 30 phút ở Q_tb và ≥ 15 phút ở Q_max)",
          "4 giờ",
          "24 giờ"
        ],
        "ans": 1,
        "exp": "Bể tiếp xúc Clo thiết kế dòng chảy nút (tỷ lệ dài/rộng lớn) đảm bảo ≥ 15 phút ở giờ đỉnh và ≥ 30 phút ở lưu lượng trung bình để diệt sạch Coliform."
      }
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
          "112,739 gal",
          "450,956 gal",
          "35,880 gal"
        ],
        "ans": 1,
        "exp": "V_ft3 = 0.785 × 40² × 12 = 15,072 ft³. Gallons = 15,072 × 7.48 = 112,739 gal (remember: never use radius r=20 with 0.785!)."
      },
      "vi": {
        "q": "Một bể tròn có đường kính D = 10 m, chiều sâu nước H = 4,0 m. Thể tích chứa nước thực tế là bao nhiêu m³?",
        "opts": [
          "78,5 m³",
          "314,2 m³",
          "1.256,6 m³",
          "125,7 m³"
        ],
        "ans": 1,
        "exp": "V = 0,7854 × D² × H = 0,7854 × 10² × 4 = 314,16 ≈ 314,2 m³ (tránh lấy nhầm bán kính R = 5 m thay vào 0,785 D²!)."
      }
    },
    {
      "id": "Q73",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Why must grease traps (FOG interceptors) be installed at commercial kitchens BEFORE wastewater reaches biological treatment?",
        "opts": [
          "Grease boosts nitrification speed",
          "FOG coats microbial flocs causing them to float in clarifiers, clogs fine-bubble diffusers, and solidifies in sewer pipes",
          "Grease removes phosphorus",
          "Grease traps replace blowers"
        ],
        "ans": 1,
        "exp": "Fats, oils, and grease (FOG) have SG ~0.90, waterproof flocs causing brown clarifier scum/washout, foul EPDM diffuser pores, and trigger Nocardia foaming."
      },
      "vi": {
        "q": "Vì sao bếp ăn nhà hàng/công nghiệp bắt buộc phải lắp bể tách mỡ (FOG) trước khi xả vào hệ thống sinh học?",
        "opts": [
          "Dầu mỡ giúp Nitrat hóa nhanh hơn",
          "Dầu mỡ bám bọc bông bùn làm nổi bùn bể lắng, gây bọt nâu Nocardia, bít tắc đĩa khí và đóng mảng trong đường ống",
          "Dầu mỡ giúp khử Photpho",
          "Bể tách mỡ thay thế máy thổi khí"
        ],
        "ans": 1,
        "exp": "Dầu mỡ có tỷ trọng ~0,90 nên làm nổi toàn bộ bông bùn, kích thích vi khuẩn bọt nâu Nocardia và bít kín lỗ màng đĩa phân phối khí."
      }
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
      }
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
          "12.0 days",
          "6.0 days",
          "60.0 days"
        ],
        "ans": 1,
        "exp": "Total solids leaving = 240 (WAS) + 60 (effluent TSS) = 300 kg/d. SRT = 3,600 / 300 = 12.0 days! (Exam trap: forgetting effluent TSS gives 15.0 days!)"
      },
      "vi": {
        "q": "Bể hiếu khí chứa 3.600 kg MLSS. Mỗi ngày xả 30 m³ bùn dư nồng độ 8.000 mg/L (240 kg/ngày) và nước đầu ra (4.000 m³/ngày) trôi 15 mg/L TSS (60 kg/ngày). Tuổi bùn thực tế SRT là bao nhiêu?",
        "opts": [
          "15,0 ngày",
          "12,0 ngày",
          "6,0 ngày",
          "60,0 ngày"
        ],
        "ans": 1,
        "exp": "Tổng bùn rời hệ = 240 (xả WAS) + 60 (trôi theo nước ra) = 300 kg/ngày ⇒ SRT = 3.600 / 300 = 12,0 ngày (bẫy hay sai: quên cộng TSS đầu ra sẽ tính nhầm thành 15 ngày!)."
      }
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
          "142.8 mg/L CaCO₃",
          "71.4 mg/L CaCO₃",
          "285.6 mg/L CaCO₃"
        ],
        "ans": 1,
        "exp": "Consumed = 30 × 7.14 = 214.2 mg/L; Recovered = 20 × 3.57 = 71.4 mg/L; Net consumed = 214.2 − 71.4 = 142.8 mg/L as CaCO₃."
      },
      "vi": {
        "q": "Hệ thống A/O nitrat hóa 30 mg/L NH₄⁺-N và khử Nitrat được 20 mg/L NO₃⁻-N ở ngăn Anoxic. Lượng độ kiềm tiêu thụ RÒNG (mg CaCO₃/L) là bao nhiêu?",
        "opts": [
          "214,2 mg/L CaCO₃",
          "142,8 mg/L CaCO₃",
          "71,4 mg/L CaCO₃",
          "285,6 mg/L CaCO₃"
        ],
        "ans": 1,
        "exp": "Tiêu thụ = 30 × 7,14 = 214,2; Hồi kiềm Anoxic = 20 × 3,57 = 71,4 ⇒ Tiêu thụ ròng = 214,2 − 71,4 = 142,8 mg CaCO₃/L."
      }
    },
    {
      "id": "Q77",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How much theoretical oxygen (mg O₂) is required to completely nitrify 1 mg of NH₄⁺-N to NO₃⁻-N?",
        "opts": [
          "1.07 mg O₂",
          "2.50 mg O₂",
          "4.57 mg O₂",
          "7.14 mg O₂"
        ],
        "ans": 2,
        "exp": "Complete nitrification requires 4.57 mg O₂ per mg NH₄⁺-N (3.43 mg for NH₄⁺ → NO₂⁻ plus 1.14 mg for NO₂⁻ → NO₃⁻), while 7.14 is alkalinity consumed!"
      },
      "vi": {
        "q": "Lượng oxy lý thuyết cần thiết để Nitrat hóa hoàn toàn 1 mg NH₄⁺-N thành NO₃⁻-N là bao nhiêu mg O₂?",
        "opts": [
          "1,07 mg O₂",
          "2,50 mg O₂",
          "4,57 mg O₂",
          "7,14 mg O₂"
        ],
        "ans": 2,
        "exp": "Nitrat hóa cần 4,57 mg O₂ / mg NH₄⁺-N (gồm 3,43 mg lên NO₂⁻ và 1,14 mg lên NO₃⁻); đừng nhầm với 7,14 là lượng độ kiềm CaCO₃ tiêu thụ!"
      }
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
          "3.5 : 1",
          "7.6 : 1 (practically 8–10 : 1)",
          "20 : 1"
        ],
        "ans": 2,
        "exp": "Stoichiometric breakpoint is 7.6 mg Cl₂ per mg NH₃-N (field waters need ~8–10:1 due to competing demand). Below breakpoint, chlorine forms combined chloramines."
      },
      "vi": {
        "q": "Trong khử trùng Clo vượt điểm gãy (Breakpoint Chlorination), tỷ lệ khối lượng lý thuyết Cl₂ : NH₃-N cần để phá vỡ hoàn toàn Cloramin và bắt đầu có Clo tự do là bao nhiêu?",
        "opts": [
          "1,5 : 1",
          "3,5 : 1",
          "7,6 : 1 (thực tế 8–10 : 1)",
          "20 : 1"
        ],
        "ans": 2,
        "exp": "Tỷ lệ lý thuyết đạt điểm gãy là 7,6 mg Cl₂ / 1 mg NH₃-N (thực tế thường 8–10 : 1). Nếu nước thải còn nhiều Amoni mà chỉ châm vài mg/L Clo sẽ chỉ tạo Cloramin có tính khử trùng yếu."
      }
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
          "50%",
          "75%",
          "100%"
        ],
        "ans": 1,
        "exp": "Q_r / Q = MLSS / (X_r − MLSS) = 3,000 / (9,000 − 3,000) = 3,000 / 6,000 = 0.50 = 50% of influent flow Q."
      },
      "vi": {
        "q": "Theo cân bằng bùn bể lắng, nếu MLSS = 3.000 mg/L và nồng độ bùn tuần hoàn RAS đạt X_r = 9.000 mg/L, tỷ số tuần hoàn bùn RAS (Q_r / Q) cần cài đặt là bao nhiêu?",
        "opts": [
          "25%",
          "50%",
          "75%",
          "100%"
        ],
        "ans": 1,
        "exp": "Q_r / Q = MLSS / (X_r − MLSS) = 3.000 / (9.000 − 3.000) = 0,50 = 50% lưu lượng Q."
      }
    },
    {
      "id": "Q80",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant's aeration basin has very old sludge (SRT = 35 days, F/M = 0.04) and the secondary clarifier effluent looks cloudy with tiny pinpoint particles settling slowly (low SVI = 65 mL/g). What is this?",
        "opts": [
          "Filamentous bulking",
          "Pin-floc (over-oxidized old sludge) — fix by gradually increasing WAS wasting to lower SRT",
          "Rising sludge from N₂ bubbles",
          "Grease contamination"
        ],
        "ans": 1,
        "exp": "Over-aged sludge starves filament backbones so flocs crumble into dense micro-particles (low SVI < 70 mL/g but turbid supernatant). Gradually increase WAS to bring SRT back into range."
      },
      "vi": {
        "q": "Bể hiếu khí chạy tuổi bùn quá già (SRT = 35 ngày, F/M = 0,04), đo SVI thấp (65 mL/g) nhưng nước sau lắng bị đục lờ bởi các hạt bùn mịn li ti. Đây là hiện tượng gì?",
        "opts": [
          "Bùn nở sợi Bulking",
          "Bùn vụn Pin-floc do bùn quá già — khắc phục bằng cách tăng từ từ xả bùn dư WAS để trẻ hóa SRT",
          "Bùn nổi từng cục do khí N₂",
          "Nhiễm dầu mỡ FOG"
        ],
        "ans": 1,
        "exp": "Bùn quá già bị thiếu thức ăn làm phân rã khung vi khuẩn sợi, tạo hạt nhỏ mịn (pin-floc) không kết lắng hết làm đục nước ra. Cần tăng xả WAS từ từ để hạ SRT."
      }
    },
    {
      "id": "Q81",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In an MLE (Pre-Anoxic) process with Internal Nitrate Recycle IR = 300% Q and RAS = 100% Q (total recycle R_tot = 4.0), what is the theoretical maximum % of NO₃⁻ denitrified?",
        "opts": [
          "50%",
          "67%",
          "80%",
          "99%"
        ],
        "ans": 2,
        "exp": "Max NO₃⁻ removal ≈ R_tot / (1 + R_tot) = 4 / (1 + 4) = 80%. Going above 400% IR gives diminishing returns while pumping excess DO back into the Anoxic zone!"
      },
      "vi": {
        "q": "Trong quy trình A/O (MLE) có tuần hoàn nội bộ IR = 300% Q và RAS = 100% Q (tổng hệ số tuần hoàn R_tot = 4,0), hiệu suất khử Nitrat lý thuyết tối đa là bao nhiêu?",
        "opts": [
          "50%",
          "67%",
          "80%",
          "99%"
        ],
        "ans": 2,
        "exp": "Hiệu suất khử NO₃⁻ tối đa ≈ R_tot / (1 + R_tot) = 4 / 5 = 80%. Tăng IR quá 400% vừa ít hiệu quả hơn vừa tốn điện bơm và kéo thêm DO làm hỏng ngăn Anoxic."
      }
    },
    {
      "id": "Q82",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In an A2/O (Enhanced Biological Phosphorus Removal — EBPR) plant, why does high nitrate (NO₃⁻) entering the front Anaerobic zone ruin Bio-P removal?",
        "opts": [
          "Nitrate precipitates phosphorus chemically",
          "Denitrifiers out-compete PAOs for volatile fatty acids (VFAs), preventing anaerobic P-release and subsequent luxury P-uptake",
          "Nitrate kills heterotrophs",
          "Nitrate raises pH to 12"
        ],
        "ans": 1,
        "exp": "True EBPR requires a strictly ANAEROBIC selector (zero O₂ AND zero NO₃⁻, ORP < −200 mV) so PAOs store VFAs as PHA; nitrate lets denitrifiers steal those VFAs."
      },
      "vi": {
        "q": "Trong công nghệ A2/O khử Photpho sinh học (EBPR), vì sao để Nitrat (NO₃⁻) lọt vào ngăn Kỵ khí (Anaerobic) đầu vào sẽ làm hỏng khả năng khử Photpho?",
        "opts": [
          "Nitrat làm kết tủa Photpho",
          "Vi khuẩn khử Nitrat sẽ cướp hết axit béo bay hơi (VFA) khiến vi khuẩn tích tụ P (PAO) không nhả P và không hấp thụ trội P ở ngăn hiếu khí",
          "Nitrat giết chết vi khuẩn dị dưỡng",
          "Nitrat đẩy pH lên 12"
        ],
        "ans": 1,
        "exp": "Ngăn kỵ khí Bio-P phải tuyệt đối không có cả O₂ lẫn NO₃⁻ (ORP < −200 mV) để PAO hấp thụ VFA; nếu có NO₃⁻, vi khuẩn khử Nitrat sẽ tiêu thụ hết VFA."
      }
    },
    {
      "id": "Q83",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A thick, chocolate-brown, peanut-butter-like grease foam blankets the aeration basin and secondary clarifier, and microscopy reveals right-angle branching filaments. Which culprit is this?",
        "opts": [
          "Vorticella",
          "Nocardia / Gordonia (Actinomycetes) — fix by aggressive surface scum skimming & lowering SRT",
          "Nitrosomonas",
          "Algae bloom"
        ],
        "ans": 1,
        "exp": "Nocardia / Gordonia thrive on high FOG and long SRT (> 10–15 days), trapping bubbles in hydrophobic branching mats. Fix by skimming surface scum (never returning it to the headworks!) and lowering SRT."
      },
      "vi": {
        "q": "Bề mặt bể hiếu khí phủ lớp bọt nâu sô-cô-la đặc quánh như bơ đậu phộng, soi kính thấy vi khuẩn sợi phân nhánh góc vuông. Thủ phạm là gì và xử lý ra sao?",
        "opts": [
          "Trùng lông Vorticella",
          "Vi khuẩn Nocardia / Gordonia — khắc phục bằng vớt bỏ triệt để váng bọt (không hồi về đầu vào) và giảm tuổi bùn SRT",
          "Vi khuẩn Nitrosomonas",
          "Tảo lục"
        ],
        "ans": 1,
        "exp": "Nocardia ưa dầu mỡ (FOG) và bùn già. Phải vớt bỏ bọt ra ngoài hệ thống (tuyệt đối không bơm hoàn lưu váng về hố thu), kiểm soát dầu mỡ đầu vào và hạ SRT."
      }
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
          "0.01 – 0.04 kg air / kg TSS",
          "0.50 – 1.00 kg air / kg TSS",
          "5.0 kg air / kg TSS"
        ],
        "ans": 1,
        "exp": "Typical DAF A/S ranges from 0.01 to 0.04 kg air per kg suspended solids (often 0.02–0.03 for oily waste/WAS thickening) using 15–30% recycle at 4–6 bar."
      },
      "vi": {
        "q": "Tỷ số Khí/Chất rắn (A/S) thiết kế tiêu chuẩn trong bể tuyển nổi DAF cho nước thải giàu dầu mỡ hoặc cô đặc bùn là bao nhiêu?",
        "opts": [
          "0,0005 – 0,001 kg khí / kg TSS",
          "0,01 – 0,04 kg khí / kg TSS",
          "0,50 – 1,00 kg khí / kg TSS",
          "5,0 kg khí / kg TSS"
        ],
        "ans": 1,
        "exp": "Tỷ số A/S chuẩn của DAF là 0,01–0,04 kg khí/kg TSS (với tuần hoàn R = 15–30% ở áp suất bình bão hòa 4–6 bar)."
      }
    },
    {
      "id": "Q85",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "What is the typical design net permeate flux (LMH) and operating MLSS range for submerged hollow-fiber MBR membranes in municipal wastewater?",
        "opts": [
          "Flux 80–120 LMH · MLSS 1,500 mg/L",
          "Flux 15–25 LMH (peak ≤ 30–35 LMH) · MLSS 8,000–12,000 mg/L",
          "Flux 2–4 LMH · MLSS 40,000 mg/L",
          "Flux 200 LMH · MLSS 500 mg/L"
        ],
        "ans": 1,
        "exp": "Submerged MBRs operate at 15–25 L/m²·h (LMH) and 8,000–12,000 mg/L MLSS; pushing flux above critical flux rapidly spikes Transmembrane Pressure (TMP) and causes irreversible fouling."
      },
      "vi": {
        "q": "Thông lượng thấm thiết kế (Flux, LMH) và nồng độ bùn MLSS tiêu chuẩn của màng MBR sợi rỗng nhúng chìm cho nước thải sinh hoạt là bao nhiêu?",
        "opts": [
          "Flux 80–120 LMH · MLSS 1.500 mg/L",
          "Flux 15–25 LMH (đỉnh ≤ 30–35 LMH) · MLSS 8.000–12.000 mg/L",
          "Flux 2–4 LMH · MLSS 40.000 mg/L",
          "Flux 200 LMH · MLSS 500 mg/L"
        ],
        "ans": 1,
        "exp": "Màng MBR vận hành ổn định ở Flux 15–25 LMH và MLSS 8.000–12.000 mg/L; ép Flux cao quá ngưỡng tới hạn sẽ làm áp suất xuyên màng TMP tăng vọt gây tắc màng."
      }
    },
    {
      "id": "Q86",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In submerged MBR operation, what two cleaning chemicals are paired in CIP (Clean-in-Place) to remove organic biofilm vs. inorganic mineral scale?",
        "opts": [
          "Only tap water",
          "NaOCl (hypochlorite, 200–3,000 mg/L) for organic/bio-fouling AND Citric or Oxalic Acid (pH 2–3) for CaCO₃/iron inorganic scaling",
          "Hydrochloric acid mixed simultaneously with NaOCl in the same tank",
          "Polymer flocculant"
        ],
        "ans": 1,
        "exp": "NaOCl oxidizes organic/EPS biofilm; citric acid dissolves Ca/Fe/Mg mineral scale. NEVER mix NaOCl and acid together — rinse thoroughly between steps to avoid lethal Cl₂ gas!"
      },
      "vi": {
        "q": "Trong rửa hóa chất màng MBR (CIP / CEB), hai loại hóa chất nào được dùng riêng rẽ để tẩy cặn hữu cơ/màng sinh học và tẩy cặn khoáng vô cơ?",
        "opts": [
          "Chỉ dùng nước sạch",
          "NaOCl (200–3.000 mg/L) để tẩy màng sinh học hữu cơ VÀ Axit Citric/Oxalic (pH 2–3) để tẩy cáu cặn khoáng CaCO₃/sắt (phải tráng sạch giữa 2 bước!)",
          "Trộn chung Axit HCl và NaOCl trong cùng một bồn",
          "Bơm hóa chất Polymer"
        ],
        "ans": 1,
        "exp": "NaOCl oxy hóa màng sinh học EPS; Axit Citric hòa tan cặn vô cơ. Tuyệt đối phải xả tráng sạch nước giữa 2 đợt để axit không tiếp xúc NaOCl sinh khí Clo độc!"
      }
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
          "1,400 Nm³ CH₄ / ~2,000 Nm³ biogas",
          "4,000 Nm³ CH₄ / 6,000 Nm³ biogas",
          "350 Nm³ CH₄ / 500 Nm³ biogas"
        ],
        "ans": 1,
        "exp": "Theoretical CH₄ yield = 0.35 Nm³/kg COD removed → 4,000 × 0.35 = 1,400 Nm³ CH₄/d (at 70% CH₄, total biogas ≈ 1,400 / 0.70 = 2,000 Nm³/d)."
      },
      "vi": {
        "q": "Bể kỵ khí UASB nhà máy bia khử được 4.000 kg COD/ngày. Sản lượng khí Metan (CH₄) lý thuyết và tổng khí Biogas (~70% CH₄) sinh ra mỗi ngày là bao nhiêu?",
        "opts": [
          "140 Nm³ CH₄ / 200 Nm³ biogas",
          "1.400 Nm³ CH₄ / ~2.000 Nm³ biogas",
          "4.000 Nm³ CH₄ / 6.000 Nm³ biogas",
          "350 Nm³ CH₄ / 500 Nm³ biogas"
        ],
        "ans": 1,
        "exp": "Mỗi kg COD khử sinh 0,35 Nm³ CH₄ ⇒ 4.000 × 0,35 = 1.400 Nm³ CH₄/ngày; ở hàm lượng 70% CH₄, tổng Biogas ≈ 1.400 / 0,70 = 2.000 Nm³/ngày."
      }
    },
    {
      "id": "Q88",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In anaerobic digester monitoring, which early-warning indicator signals approaching digester 'souring' (acidification) BEFORE pH actually crashes?",
        "opts": [
          "pH dropping to 5.0",
          "Volatile Acids / Alkalinity (VA/Alk) ratio rising above 0.3–0.4 (healthy is 0.1–0.2; > 0.5–0.8 is failing!)",
          "Biogas CH₄ reaching 70%",
          "Sludge turning black"
        ],
        "ans": 1,
        "exp": "By the time pH drops below 6.6, alkalinity is already exhausted and methanogens are dying. Tracking VA/Alk ratio daily catches rising VFAs days earlier!"
      },
      "vi": {
        "q": "Khi theo dõi bể phân hủy kỵ khí (hoặc UASB), chỉ số cảnh báo SỚM nguy cơ chua bể (tích tụ axit) trước khi pH kịp tụt là gì?",
        "opts": [
          "Đợi pH tụt xuống 5,0",
          "Tỷ số Axit bay hơi / Độ kiềm (VFA/Alk) tăng vượt 0,3–0,4 (an toàn: 0,1–0,2; vượt 0,5 là nguy kịch!)",
          "Hàm lượng CH₄ đạt 70%",
          "Bùn chuyển màu đen"
        ],
        "ans": 1,
        "exp": "Khi pH đã tụt dưới 6,6 thì hệ đệm kiềm đã cạn và vi khuẩn sinh metan đã bị ức chế nặng. Theo dõi tỷ số VFA/Alk hàng ngày giúp phát hiện sớm để giảm tải hoặc châm bù kiềm."
      }
    },
    {
      "id": "Q89",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A centrifuge dewaters 1,200 kg/d of dry sludge solids using cationic polymer at 8 kg active polymer per dry metric ton (1,000 kg DS). How much active polymer is needed per day?",
        "opts": [
          "1.5 kg/d",
          "9.6 kg/d",
          "15.0 kg/d",
          "96.0 kg/d"
        ],
        "ans": 1,
        "exp": "Dry tons/day = 1,200 / 1,000 = 1.20 metric tons DS/d. Polymer = 1.20 × 8 = 9.6 kg active polymer/d."
      },
      "vi": {
        "q": "Máy ép bùn ly tâm xử lý 1.200 kg chất khô/ngày với liều Polymer cation 8 kg/tấn chất khô. Lượng Polymer nguyên chất cần dùng mỗi ngày là bao nhiêu?",
        "opts": [
          "1,5 kg/ngày",
          "9,6 kg/ngày",
          "15,0 kg/ngày",
          "96,0 kg/ngày"
        ],
        "ans": 1,
        "exp": "1.200 kg = 1,2 tấn chất khô/ngày ⇒ Lượng Polymer = 1,2 × 8 = 9,6 kg/ngày."
      }
    },
    {
      "id": "Q90",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In a Belt Filter Press, what happens when an operator OVERDOSES polymer far above the optimum jar-test flocculation dose?",
        "opts": [
          "Cake dryness jumps to 50%",
          "Excess slimy polymer blinds the filter belt cloth and makes sludge slip/squeeze out the sides, dropping cake solids and spiking filtrate TSS!",
          "Washwater consumption drops to zero",
          "Polymer cost decreases"
        ],
        "ans": 1,
        "exp": "Polymer overdose reverses particle charge and leaves viscous unattached polymer that clogs belt pores (belt blinding) and lubricates sludge so it extrudes out the sides."
      },
      "vi": {
        "q": "Trên máy ép bùn băng tải, điều gì xảy ra nếu vận hành viên châm QUÁ LIỀU Polymer so với kết quả Jar-test?",
        "opts": [
          "Độ khô bánh bùn tăng vọt lên 50%",
          "Polymer dư gây nhớt làm bít lưới lọc (belt blinding) và trượt bùn tràn hai bên mép băng tải, khiến bánh bùn ướt hơn và nước tách đục ngầu!",
          "Không cần nước rửa băng tải",
          "Tiết kiệm chi phí hóa chất"
        ],
        "ans": 1,
        "exp": "Châm thừa Polymer vừa tốn tiền vừa tạo màng nhớt làm bít lỗ lưới vải lọc và gây trượt bùn giữa các trục ép."
      }
    },
    {
      "id": "Q91",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why must anaerobic digester centrate / dewatering filtrate be accounted for in the plant's main nitrogen mass balance?",
        "opts": [
          "Filtrate is pure distilled water",
          "Although filtrate is only ~1–2% of plant flow, it carries 500–1,500 mg/L NH₄⁺-N — adding 15–25% of total plant nitrogen load back to the headworks!",
          "Filtrate removes ammonia automatically",
          "Filtrate contains only sand"
        ],
        "ans": 1,
        "exp": "Sidestream reject water (centrate/filtrate) is tiny in flow (~1%) yet packed with NH₄⁺-N (500–1,500 mg/L) and PO₄³⁻ — why large plants install sidestream Anammox or equalize centrate return at night."
      },
      "vi": {
        "q": "Vì sao dòng nước tách bùn (filtrate/centrate) sau bể phân hủy và ép bùn bắt buộc phải tính vào cân bằng Nitơ tổng của nhà máy?",
        "opts": [
          "Vì nước tách bùn sạch như nước cất",
          "Dù lưu lượng chỉ chiếm ~1–2% tổng Q nhưng chứa 500–1.500 mg/L NH₄⁺-N, dội ngược thêm 15–25% tổng tải Nitơ về đầu trạm!",
          "Vì nước tách bùn tự khử Amoni",
          "Vì chỉ chứa cát vô cơ"
        ],
        "ans": 1,
        "exp": "Dòng phụ tách bùn có lưu lượng nhỏ nhưng nồng độ Amoni và Photpho cực đậm đặc, dễ làm bể hiếu khí vượt tải Amoni nếu không điều hòa xả đêm hoặc xử lý riêng bằng Anammox."
      }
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
          "Fill → React (Aerate/Mix) → Settle → Decant → Idle (Waste)",
          "Settle → Fill → Decant → React → Idle",
          "React → Decant → Settle → Fill → Idle"
        ],
        "ans": 1,
        "exp": "Every SBR runs Fill → React (anoxic/aerobic) → Settle (quiescent clarification, zero mixing/air) → Decant (floating decanter draws clear top water) → Idle / WAS."
      },
      "vi": {
        "q": "Trong bể xử lý sinh học theo mẻ SBR, thứ tự chuẩn của 5 pha trong một chu kỳ vận hành là gì?",
        "opts": [
          "Rút nước → Nạp nước → Chờ → Phản ứng → Lắng",
          "Nạp nước (Fill) → Phản ứng (React) → Lắng tĩnh (Settle) → Rút nước trong (Decant) → Chờ/Xả bùn (Idle)",
          "Lắng → Nạp nước → Rút nước → Phản ứng → Chờ",
          "Phản ứng → Rút nước → Lắng → Nạp nước → Chờ"
        ],
        "ans": 1,
        "exp": "SBR tích hợp phản ứng và lắng trong cùng 1 bể theo 5 pha tuần tự: Fill → React → Settle → Decant → Idle (kết hợp xả bùn dư)."
      }
    },
    {
      "id": "Q93",
      "tier": "t3",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "For chemical phosphorus precipitation with ferric chloride (FeCl₃), why is the practical molar ratio Fe : P typically 1.5–2.5 : 1 rather than the stoichiometric 1 : 1?",
        "opts": [
          "Iron evaporates in aeration tanks",
          "Competing hydroxide precipitation [Fe(OH)₃] and colloidal demand consume extra iron, especially to push effluent TP below 0.5–1.0 mg/L",
          "Phosphorus has a valence of 5",
          "Ferric chloride is 10% water"
        ],
        "ans": 1,
        "exp": "Stoichiometric FePO₄ is 1:1 molar (1.8 mg Fe/mg P), but competing Fe(OH)₃ formation means operators typically dose 1.5–2.5 mol Fe/mol P (up to 3+:1 for ultra-low TP < 0.2 mg/L)."
      },
      "vi": {
        "q": "Khi kết tủa hóa học Photpho bằng phèn sắt FeCl₃, vì sao tỷ lệ mol thực tế Fe : P thường phải châm 1,5–2,5 : 1 thay vì tỷ lệ lý thuyết 1 : 1?",
        "opts": [
          "Sắt bị bay hơi trong bể sục khí",
          "Một phần sắt bị tiêu hao tạo bông hydroxit Fe(OH)₃ cạnh tranh, đặc biệt khi cần kéo TP đầu ra xuống < 0,5–1,0 mg/L",
          "Photpho có hóa trị 5",
          "Phèn sắt không phản ứng với Photpho"
        ],
        "ans": 1,
        "exp": "Tỷ lệ lý thuyết tạo FePO₄ là 1:1 mol (1,8 mg Fe/mg P), nhưng phản ứng cạnh tranh tạo Fe(OH)₃ đòi hỏi châm dư 1,5–2,5 mol Fe/mol P để đạt TP thấp."
      }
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
      }
    },
    {
      "id": "Q95",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A plant switches from complete-mix aeration to adding a small front anaerobic/anoxic 'selector' zone (HRT 15–30 min). Why does this dramatically curb filamentous bulking?",
        "opts": [
          "It heats the sewage to 60 °C",
          "High initial substrate gradient lets floc-forming bacteria rapidly store soluble BOD inside cells, starving slow-uptake filaments",
          "It filters out filaments mechanically",
          "It adds chlorine"
        ],
        "ans": 1,
        "exp": "Kinetic/metabolic selectors create a feast-famine substrate gradient where floc-formers out-compete low-F/M filaments (M. parvicella, Type 0041) and produce dense low-SVI flocs."
      },
      "vi": {
        "q": "Vì sao bổ sung một ngăn chọn lọc sinh học (Selector, HRT 15–30 phút) ở đầu bể hiếu khí giúp kiểm soát rất hiệu quả hiện tượng bùn sợi Bulking?",
        "opts": [
          "Vì ngăn này đun nóng nước lên 60 °C",
          "Tạo chênh lệch nồng độ cơ chất cao giúp vi khuẩn tạo bông hấp thụ nhanh BOD dự trữ trong tế bào, bỏ đói vi khuẩn dạng sợi",
          "Lọc cơ học vi khuẩn sợi",
          "Bổ sung Clo diệt sợi"
        ],
        "ans": 1,
        "exp": "Ngăn Selector tạo cơ chế 'ăn no – nhịn đói' ưu ái vi khuẩn tạo bông có tốc độ hấp thụ nhanh, giúp giảm SVI bền vững mà không cần lạm dụng Clo diệt sợi."
      }
    },
    {
      "id": "Q96",
      "tier": "t3",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "When dechlorinating effluent with Sodium Bisulfite (NaHSO₃) before river discharge, why must operators guard against massive bisulfite overdosing?",
        "opts": [
          "Bisulfite raises pH to 12",
          "Excess NaHSO₃ chemically scavenges Dissolved Oxygen (DO) out of the effluent — causing permit DO violations and fish kills!",
          "Bisulfite turns water red",
          "Bisulfite increases free chlorine"
        ],
        "ans": 1,
        "exp": "NaHSO₃ neutralizes Cl₂ instantly (~1.47 mg NaHSO₃ per mg Cl₂), but excess sulfite reacts directly with O₂ (2SO₃²⁻ + O₂ → 2SO₄²⁻), stripping effluent DO to near zero!"
      },
      "vi": {
        "q": "Khi khử Clo dư trước khi xả sông bằng Natri Bisulfit (NaHSO₃), vì sao phải tránh châm dư quá liều hóa chất này?",
        "opts": [
          "Làm tăng pH lên 12",
          "Lượng NaHSO₃ dư sẽ phản ứng khử sạch Oxy hòa tan (DO) trong nước thải, gây tụt DO vi phạm xả thải và ngạt cá!",
          "Làm nước chuyển màu đỏ",
          "Làm tăng Clo tự do"
        ],
        "ans": 1,
        "exp": "NaHSO₃ trung hòa Clo rất nhanh (~1,47 mg/mg Cl₂), nhưng phần dư sẽ khử trực tiếp DO thành Sunfat (SO₄²⁻), làm tụt DO đầu ra nghiêm trọng."
      }
    },
    {
      "id": "Q97",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Using the Joukowsky water-hammer equation (ΔH = a·Δv / g), what is the surge head when flow at v = 1.5 m/s stops instantaneously in a ductile-iron force main (wave speed a = 1,050 m/s, g = 9.81 m/s²)?",
        "opts": [
          "16.1 m (~1.6 bar)",
          "80.3 m (~8 bar)",
          "160.6 m (~16 bar)",
          "321.1 m (~32 bar)"
        ],
        "ans": 2,
        "exp": "ΔH = (1,050 × 1.5) / 9.81 = 160.6 m (~16 bar) ABOVE static pressure! That's why pump stations use surge vessels, slow-closing check valves, and VFD ramp-down."
      },
      "vi": {
        "q": "Theo công thức nước va Joukowsky (ΔH = a·Δv / g), cột áp xung kích khi đóng van đột ngột dòng chảy v = 1,5 m/s trong ống gang dẻo (tốc độ sóng a = 1.050 m/s, g = 9,81 m/s²) là bao nhiêu?",
        "opts": [
          "16,1 m (~1,6 bar)",
          "80,3 m (~8 bar)",
          "160,6 m (~16 bar)",
          "321,1 m (~32 bar)"
        ],
        "ans": 2,
        "exp": "ΔH = (1.050 × 1,5) / 9,81 = 160,6 m (~16 bar) cộng dồn lên áp suất tĩnh! Vì vậy tuyến ống đẩy dài bắt buộc có bình tích áp chống nước va, van một chiều đóng chậm hoặc dừng mềm VFD."
      }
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
          "1.0 seconds",
          "2.0 seconds",
          "10.0 seconds"
        ],
        "ans": 2,
        "exp": "T_c = 2L / a = (2 × 1,000) / 1,000 = 2.0 s. Closing a valve faster than T_c produces the full Joukowsky pressure wave; slow closure (> 5–10 × T_c) cuts surge drastically."
      },
      "vi": {
        "q": "Với tuyến ống đẩy dài L = 1.000 m và tốc độ truyền sóng a = 1.000 m/s, thời gian đóng van tới hạn (T_c = 2L / a) để xảy ra nước va trực tiếp cực đại là bao nhiêu?",
        "opts": [
          "0,5 giây",
          "1,0 giây",
          "2,0 giây",
          "10,0 giây"
        ],
        "ans": 2,
        "exp": "T_c = 2L / a = (2 × 1.000) / 1.000 = 2,0 giây. Nếu thời gian đóng van ≤ 2 giây sẽ xảy ra toàn phần xung áp Joukowsky."
      }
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
      }
    },
    {
      "id": "Q100",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "What condition causes destructive cavitation (pitting impeller vanes with gravel-like crackling noise) inside a centrifugal pump?",
        "opts": [
          "NPSH_available (NPSHa) drops below NPSH_required (NPSHr) so local suction pressure falls below water vapor pressure",
          "Discharge head is too low",
          "Water temperature is 5 °C",
          "Pipe diameter is too large"
        ],
        "ans": 0,
        "exp": "When NPSHa < NPSHr (e.g., high suction lift, hot water, clogged strainer), vapor bubbles form at the impeller eye and violently implode on the vanes. Keep NPSHa ≥ NPSHr + 0.6–1.0 m safety margin!"
      },
      "vi": {
        "q": "Điều kiện nào gây ra hiện tượng xâm thực (Cavitation — tiếng kêu lạo xạo như sỏi và rỗ nát cánh bơm) trong bơm ly tâm?",
        "opts": [
          "NPSH_khả dụng (NPSHa) giảm thấp hơn NPSH_yêu cầu (NPSHr) khiến áp suất cửa hút tụt xuống dưới áp suất hóa hơi của nước",
          "Cột áp đẩy quá thấp",
          "Nhiệt độ nước bằng 5 °C",
          "Đường kính ống hút quá lớn"
        ],
        "ans": 0,
        "exp": "Khi NPSHa < NPSHr (do đặt bơm quá cao, nước quá nóng hoặc tắc rọ hút), bọt hơi hình thành rồi vỡ sập dữ dội phá hủy cánh bơm. Thiết kế luôn giữ NPSHa ≥ NPSHr + 0,6–1,0 m."
      }
    },
    {
      "id": "Q101",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a gravity circular sanitary sewer flowing partially full (Manning's equation), at approximately what depth ratio (h / D) does a circular pipe carry its MAXIMUM discharge?",
        "opts": [
          "50% full (h/D = 0.50)",
          "75% full (h/D = 0.75)",
          "93.8% full (h/D ≈ 0.94 — ~7.6% MORE flow than 100% full!)",
          "100% full (h/D = 1.00)"
        ],
        "ans": 2,
        "exp": "At h/D ≈ 0.938, adding the last 6% of depth barely adds flow area while sharply increasing wetted perimeter (crown friction), so hydraulic radius R_h drops and Q_94% > Q_100%!"
      },
      "vi": {
        "q": "Trong cống tròn thoát nước tự chảy (phương trình Manning), ở tỷ số độ đầy (h / D) xấp xỉ bao nhiêu thì lưu lượng chảy qua cống đạt CỰC ĐẠI?",
        "opts": [
          "50% (h/D = 0,50)",
          "75% (h/D = 0,75)",
          "93,8% (h/D ≈ 0,94 — lưu lượng lớn hơn ~7,6% so với chảy đầy 100%!)",
          "100% (h/D = 1,00)"
        ],
        "ans": 2,
        "exp": "Từ độ đầy 94% lên 100%, chu vi ướt tăng vọt do ma sát đỉnh vòm trong khi tiết diện tăng không đáng kể làm giảm bán kính thủy lực R_h ⇒ lưu lượng tại 93,8% lớn hơn khi chảy đầy 100%."
      }
    },
    {
      "id": "Q102",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "Why do older European and modern resilient cities build egg-shaped (ovoid) municipal sewers instead of simple circular pipes?",
        "opts": [
          "Egg shapes hold more concrete",
          "The narrow bottom invert keeps water depth and self-cleansing velocity ≥ 0.70 m/s during 3 AM minimum dry-weather flow while handling peak storms above",
          "Egg pipes prevent water hammer",
          "Circular pipes cannot be buried underground"
        ],
        "ans": 1,
        "exp": "At low 3 AM flows, a wide circular invert spreads trickle flow thin so velocity crashes and grit/H₂S build up; the pointed ovoid invert preserves hydraulic radius and velocity."
      },
      "vi": {
        "q": "Vì sao nhiều đô thị sử dụng cống tiết diện hình quả trứng (egg-shaped) thay vì cống tròn truyền thống?",
        "opts": [
          "Để tốn nhiều bê tông hơn",
          "Đáy dưới thu hẹp giúp duy trì độ sâu và vận tốc tự làm sạch ≥ 0,70 m/s ngay cả lúc lưu lượng cực tiểu 3 giờ sáng, đồng thời phần trên rộng thoát lũ mưa tốt",
          "Để chống nước va",
          "Vì cống tròn không chôn ngầm được"
        ],
        "ans": 1,
        "exp": "Tiết diện quả trứng duy trì bán kính thủy lực và vận tốc tự làm sạch khi lưu lượng mùa khô cực tiểu (tránh lắng cặn sinh H₂S), còn phần vòm rộng phía trên đáp ứng lưu lượng đỉnh."
      }
    },
    {
      "id": "Q103",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In the Hazen-Williams equation (h_f ∝ Q^1.852 / (C^1.852 · D^4.87)), roughly what happens to pipe friction headloss if you increase pipe diameter D by 25% (1.25×) at the same flow?",
        "opts": [
          "Drops by ~25%",
          "Drops by ~50%",
          "Drops by ~66% (to ~1/3 of original headloss!)",
          "Stays unchanged"
        ],
        "ans": 2,
        "exp": "Because headloss scales inversely with D^4.87, (1 / 1.25)^4.87 = 0.337 — a 25% wider pipe cuts friction headloss and pumping friction energy by ~66%!"
      },
      "vi": {
        "q": "Theo phương trình Hazen-Williams (h_f ∝ Q^1,852 / (C^1,852 · D^4,87)), nếu tăng đường kính ống D lên 25% (1,25×) ở cùng lưu lượng Q thì tổn thất ma sát thay đổi thế nào?",
        "opts": [
          "Giảm khoảng 25%",
          "Giảm khoảng 50%",
          "Giảm tới ~66% (chỉ còn khoảng 1/3 tổn thất ban đầu!)",
          "Không đổi"
        ],
        "ans": 2,
        "exp": "Do tổn thất tỷ lệ nghịch với D^4,87 nên (1 / 1,25)^4,87 = 0,337 — tăng cỡ ống lên 1 cấp giúp cắt giảm tới ~2/3 tổn thất ma sát và tiết kiệm điện bơm lâu dài."
      }
    },
    {
      "id": "Q104",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "An empty buried rectangular concrete tank (outer 10 m × 6 m, submerged depth below groundwater = 4.0 m) has dead weight W = 2,200 kN. Using γ_w = 9.81 kN/m³, what is its Buoyancy Safety Factor (FS = W / F_b)?",
        "opts": [
          "FS = 0.93 — UNSAFE! Tank will float out of the ground!",
          "FS = 1.25 — Safe",
          "FS = 1.50 — Safe",
          "FS = 2.00 — Safe"
        ],
        "ans": 0,
        "exp": "Displaced volume V = 10 × 6 × 4 = 240 m³ → F_b = 240 × 9.81 = 2,354 kN. FS = 2,200 / 2,354 = 0.93 (< 1.15–1.20!). Must add toe heel/ballast slab, tension piles, or pressure-relief valves!"
      },
      "vi": {
        "q": "Một bể BTCT chôn ngầm (phủ bì 10 m × 6 m, ngập 4,0 m dưới mực nước ngầm) có trọng lượng bản thân khi rỗng W = 2.200 kN (γ_w = 9,81 kN/m³). Hệ số an toàn chống đẩy nổi FS bằng bao nhiêu?",
        "opts": [
          "FS = 0,93 — NGUY HIỂM! Bể sẽ bị đẩy trồi khỏi mặt đất!",
          "FS = 1,25 — An toàn",
          "FS = 1,50 — An toàn",
          "FS = 2,00 — An toàn"
        ],
        "ans": 0,
        "exp": "Lực đẩy nổi F_b = 10 × 6 × 4 × 9,81 = 2.354 kN ⇒ FS = 2.200 / 2.354 = 0,93 (< 1,15–1,20!). Phải mở rộng gờ đáy neo đất, tăng chiều dày bản đáy, đóng cọc neo hoặc lắp van giảm áp đáy."
      }
    },
    {
      "id": "Q105",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A Lamella clarifier contains 80 inclined plates, each with area 2.0 m², mounted at θ = 60° to the horizontal. What is the total effective horizontal projected settling area (A_eff = N · A_p · cos θ)?",
        "opts": [
          "40 m²",
          "80 m²",
          "138.6 m²",
          "160 m²"
        ],
        "ans": 1,
        "exp": "By Hazen's Law, projected area per plate = A_p × cos(60°) = 2.0 × 0.50 = 1.0 m². Total A_eff = 80 × 1.0 = 80 m² — packing 5–8× the settling area into a tiny footprint!"
      },
      "vi": {
        "q": "Bể lắng Lamella lắp 80 tấm nghiêng góc θ = 60° so với phương ngang, mỗi tấm có diện tích 2,0 m². Tổng diện tích lắng hình chiếu bằng hiệu dụng (A_eff = N · A_p · cos θ) là bao nhiêu?",
        "opts": [
          "40 m²",
          "80 m²",
          "138,6 m²",
          "160 m²"
        ],
        "ans": 1,
        "exp": "Theo định luật Hazen: A_eff = 80 × 2,0 × cos(60°) = 80 × 2,0 × 0,5 = 80 m², giúp giảm 60–80% diện tích xây dựng so với bể lắng ngang truyền thống."
      }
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
      }
    },
    {
      "id": "Q107",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why is the maximum recommended plastic carrier fill ratio in an MBBR reactor capped at ~60–67% of tank volume?",
        "opts": [
          "Plastic carriers dissolve above 67%",
          "Above 67% fill, carriers jam and stop circulating freely, causing dead zones, screen blinding, and biofilm sloughing",
          "Blowers only work below 20% fill",
          "Government permits limit plastic weight"
        ],
        "ans": 1,
        "exp": "MBBR carriers rely on continuous rolling turbulence to renew mass transfer and slough excess biofilm; > 67% fill creates packed-bed jamming and headloss spikes across retention sieves."
      },
      "vi": {
        "q": "Vì sao tỷ lệ đổ giá thể nhựa di động trong bể MBBR không nên vượt quá ~60–67% thể tích bể?",
        "opts": [
          "Giá thể bị hòa tan nếu quá 67%",
          "Vượt quá 67% giá thể sẽ kẹt cứng không đảo trộn được, gây vùng chết thiếu oxy, bít lưới chắn và tụt hiệu suất",
          "Máy thổi khí chỉ chạy được dưới 20%",
          "Do giới hạn tải trọng sàn"
        ],
        "ans": 1,
        "exp": "Giá thể MBBR cần không gian đảo trộn liên tục để khuếch tán oxy và tự bong lớp màng già; đổ quá 67% sẽ biến bể thành lớp lọc tĩnh bị kẹt cứng."
      }
    },
    {
      "id": "Q108",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a plant Hydraulic Grade Line (HGL) profile, why must hydraulic losses be calculated BACKWARDS starting from the receiving-water peak flood level?",
        "opts": [
          "Water flows uphill",
          "Downstream tailwater sets the fixed exit elevation; working upstream sums every weir, pipe, and screen loss so upstream tanks never flood or back up!",
          "It saves paper",
          "Pump discharge pressure doesn't depend on elevation"
        ],
        "ans": 1,
        "exp": "In open-channel gravity hydraulics, control starts at the downstream tailwater (100-year flood or outfall). Adding each headloss upstream determines every tank top-of-wall elevation cleanly."
      },
      "vi": {
        "q": "Khi tính toán trắc dọc thủy lực (HGL) của nhà máy XLNT, vì sao phải tính NGƯỢC từ mực nước lũ cực đại nguồn tiếp nhận ở đầu ra đi ngược về đầu vào?",
        "opts": [
          "Vì nước chảy ngược lên dốc",
          "Mực nước đầu ra là mốc biên khống chế cố định; cộng dồn tổn thất ngược lên thượng lưu giúp xác định chính xác cao độ từng bể để không bao giờ bị ngập tràn ngược",
          "Để tiết kiệm bản vẽ",
          "Vì bơm không phụ thuộc cao độ"
        ],
        "ans": 1,
        "exp": "Trong dòng chảy tự chảy hở, cao độ mực nước xả đầu ra quyết định toàn tuyến; tính ngược cộng dồn tổn thất qua máng tràn, ống nối và song chắn rác đảm bảo nước tự chảy thông suốt mọi kịch bản."
      }
    },
    {
      "id": "Q109",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "A cooling tower evaporates E = 120 m³/d using reclaimed makeup water with SiO₂ = 25 mg/L. To keep basin silica ≤ 150 mg/L (ASHRAE/CTI), what is the max Cycles of Concentration (CoC) and minimum blowdown B?",
        "opts": [
          "CoC = 4.0 · Blowdown = 40 m³/d",
          "CoC = 6.0 · Blowdown = 24.0 m³/d",
          "CoC = 6.0 · Blowdown = 20.0 m³/d",
          "CoC = 10.0 · Blowdown = 13.3 m³/d"
        ],
        "ans": 1,
        "exp": "Max CoC = 150 / 25 = 6.0. Blowdown B = E / (CoC − 1) = 120 / (6 − 1) = 120 / 5 = 24.0 m³/d (classic exam trap: dividing by CoC instead of CoC − 1 gives 20!)."
      },
      "vi": {
        "q": "Tháp giải nhiệt bay hơi E = 120 m³/ngày dùng nước bù tái sử dụng có SiO₂ = 25 mg/L. Để giữ SiO₂ trong bể ≤ 150 mg/L, số chu kỳ cô đặc cực đại (CoC) và lưu lượng xả đáy tối thiểu (B) là bao nhiêu?",
        "opts": [
          "CoC = 4,0 · Xả đáy = 40 m³/ngày",
          "CoC = 6,0 · Xả đáy = 24,0 m³/ngày",
          "CoC = 6,0 · Xả đáy = 20,0 m³/ngày",
          "CoC = 10,0 · Xả đáy = 13,3 m³/ngày"
        ],
        "ans": 1,
        "exp": "CoC_max = 150 / 25 = 6,0 ⇒ Xả đáy B = E / (CoC − 1) = 120 / (6 − 1) = 24,0 m³/ngày (bẫy hay sai: chia cho CoC thay vì CoC − 1!)."
      }
    },
    {
      "id": "Q110",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In industrial electroplating wastewater, what two-stage pH / ORP sequence completely reduces toxic Cr(VI) to Cr(III) and precipitates Cr(OH)₃?",
        "opts": [
          "Raise pH to 11.0 directly with lime",
          "Stage 1: Acidify to pH 2.0–2.5 & dose NaHSO₃/Na₂S₂O₅ at ORP +200 to +250 mV (20–30 min); Stage 2: Raise pH to 8.5–9.0 to precipitate Cr(OH)₃",
          "Aerate at pH 7.0 with diffused air",
          "Filter directly through sand"
        ],
        "ans": 1,
        "exp": "Cr(VI) cannot precipitate as a hydroxide! It MUST be chemically reduced to Cr(III) at low pH (2.0–2.5, ORP +200..+250 mV), then neutralized to pH 8.5–9.0 where Cr(OH)₃ solubility hits minimum (avoid pH > 10.5 or amphoteric Cr(OH)₃ redissolves!)."
      },
      "vi": {
        "q": "Trong xử lý nước thải xi mạ chứa Crom 6 độc hại Cr(VI), quy trình 2 bước pH và ORP chuẩn để khử sang Cr(III) và kết tủa Cr(OH)₃ là gì?",
        "opts": [
          "Nâng thẳng pH lên 11,0 bằng vôi",
          "Bước 1: Hạ pH xuống 2,0–2,5, châm NaHSO₃/Na₂S₂O₅ giữ ORP +200 đến +250 mV (20–30 phút); Bước 2: Nâng pH lên 8,5–9,0 để kết tủa Cr(OH)₃",
          "Sục khí ở pH 7,0",
          "Lọc trực tiếp qua bể lọc cát"
        ],
        "ans": 1,
        "exp": "Cr(VI) không tự kết tủa được nên bắt buộc khử ở môi trường axit mạnh (pH 2,0–2,5; ORP +200..+250 mV), sau đó nâng pH lên 8,5–9,0 để kết tủa Cr(OH)₃ (tránh nâng pH > 10,5 làm tan ngược hydroxit lưỡng tính!)."
      }
    },
    {
      "id": "Q111",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In Fenton's Advanced Oxidation Process (Fe²⁺ + H₂O₂ → •OH) for recalcitrant dye or leachate wastewater, why must pH be strictly controlled near 3.0–3.5?",
        "opts": [
          "Iron only dissolves above pH 9",
          "At pH 3.0–3.5 iron stays soluble as catalytic Fe²⁺/Fe³⁺ maximizing •OH radical yield; above pH 4–5 iron precipitates as Fe(OH)₃ sludge and H₂O₂ decomposes wastefully",
          "Below pH 7 hydrogen peroxide freezes",
          "pH 3 kills all metals"
        ],
        "ans": 1,
        "exp": "Fenton peaks sharply at pH 2.8–3.5: too high (> 4.5) precipitates Fe(OH)₃ and destroys catalyst activity; too low (< 2.0) scavenges •OH radicals with excess H⁺."
      },
      "vi": {
        "q": "Trong phản ứng oxy hóa nâng cao Fenton (Fe²⁺ + H₂O₂ → gốc tự do •OH) xử lý nước rỉ rác/dệt nhuộm, vì sao pH phải kiểm soát chặt quanh 3,0–3,5?",
        "opts": [
          "Sắt chỉ tan ở pH > 9",
          "Ở pH 3,0–3,5 sắt xúc tác tồn tại dạng hòa tan cho hiệu suất sinh gốc •OH cực đại; nếu pH > 4–5 sắt kết tủa thành Fe(OH)₃ và H₂O₂ bị phân hủy vô ích",
          "Dưới pH 7 thì H₂O₂ đóng băng",
          "pH 3 làm bay hơi kim loại"
        ],
        "ans": 1,
        "exp": "Phản ứng Fenton đạt cực đại trong cửa sổ hẹp pH 2,8–3,5; nếu pH quá cao (> 4,5) sắt kết tủa mất xúc tác, còn quá thấp (< 2,0) ion H⁺ sẽ dập tắt gốc tự do •OH."
      }
    },
    {
      "id": "Q112",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In UV-C (254 nm) wastewater disinfection, how does a drop in UV Transmittance (UVT) from 65% to 45% (due to color/humics or TSS) affect design?",
        "opts": [
          "UV lamps use less power",
          "UV light attenuates exponentially (Beer-Lambert law), forcing drastically more lamps or upstream filtration to deliver the target mJ/cm² dose!",
          "UVT has zero effect on UV dose",
          "UV-C generates THMs when UVT drops"
        ],
        "ans": 1,
        "exp": "UV intensity decays exponentially with lower UVT and particles shield bacteria inside shadows. Always check TSS (< 10–15 mg/L) and UVT% (≥ 55–65% typical) before sizing UV reactors."
      },
      "vi": {
        "q": "Trong khử trùng bằng tia cực tím UV-C (254 nm), việc độ truyền qua UVT giảm từ 65% xuống 45% (do nước có màu/TSS cao) tác động thế nào đến thiết kế?",
        "opts": [
          "Đèn UV tiêu thụ ít điện hơn",
          "Tia UV suy giảm theo hàm mũ (định luật Beer-Lambert), buộc phải tăng mạnh số bóng đèn hoặc bổ sung lọc tinh/than hoạt tính phía trước để đạt liều mJ/cm²!",
          "UVT không ảnh hưởng liều khử trùng",
          "UV sinh ra sản phẩm phụ THM"
        ],
        "ans": 1,
        "exp": "Màu hữu cơ và cặn lơ lửng hấp thụ/che chắn tia UV cực mạnh; thiết kế đèn UV luôn phải kiểm soát đầu vào TSS thấp (< 10–15 mg/L) và đo thực tế UVT%."
      }
    },
    {
      "id": "Q113",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In Reverse Osmosis (RO) design, what does a positive Langelier Saturation Index (LSI > +0.5) in the reject brine stream warn the engineer?",
        "opts": [
          "Water is highly corrosive and will dissolve pipes",
          "Calcium carbonate (CaCO₃) is supersaturated and will rapidly form hard scale on the tail-end RO membranes unless antiscalant or acid is dosed!",
          "RO recovery is too low",
          "Water has zero hardness"
        ],
        "ans": 1,
        "exp": "Positive LSI = CaCO₃ scaling tendency (amplified by Concentration Factor in the brine channel!). Scale control uses phosphonate antiscalants, softening, or acid pH adjustment."
      },
      "vi": {
        "q": "Trong thiết kế hệ thống màng RO, chỉ số bão hòa Langelier dương (LSI > +0,5) ở dòng cô đặc (Brine) cảnh báo nguy cơ gì?",
        "opts": [
          "Nước có tính ăn mòn đường ống",
          "Nước đã quá bão hòa CaCO₃ và sẽ đóng cáu cặn cứng làm tắc các màng RO ở phần đuôi nếu không châm hóa chất chống cáu cặn (antiscalant) hoặc axit!",
          "Tỷ lệ thu hồi RO đang quá thấp",
          "Nước không có độ cứng"
        ],
        "ans": 1,
        "exp": "LSI > 0 báo hiệu xu hướng đóng cặn CaCO₃ (tăng mạnh ở đầu ra brine do hệ số cô đặc CF); cần châm antiscalant hoặc làm mềm/chỉnh pH để bảo vệ màng RO."
      }
    },
    {
      "id": "Q114",
      "tier": "t4",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Why do anaerobic digester centrate pipelines in EBPR (Bio-P) plants frequently clog rock-solid with white crystalline Struvite (MgNH₄PO₄·6H₂O)?",
        "opts": [
          "Because sand enters the centrifuge",
          "CO₂ degassing at turbulent elbows/pumps raises pH above 7.5–8.0 in water rich in Mg²⁺, NH₄⁺, and PO₄³⁻, precipitating hard struvite scale!",
          "Because polymer freezes",
          "Because chlorine reacts with steel"
        ],
        "ans": 1,
        "exp": "Digested EBPR sludge releases huge PO₄³⁻ + NH₄⁺; when turbulence strips dissolved CO₂, pH jumps and MgNH₄PO₄·6H₂O crystallizes on pipe walls and pump volutes — controllable via FeCl₃ or dedicated struvite recovery reactors!"
      },
      "vi": {
        "q": "Vì sao đường ống dẫn nước tách bùn sau bể phân hủy kỵ khí ở các nhà máy khử Photpho sinh học hay bị đóng cặn cứng như đá bởi khoáng Struvite (MgNH₄PO₄·6H₂O)?",
        "opts": [
          "Do cát lọt vào máy ly tâm",
          "Khi dòng nước giàu Mg²⁺, NH₄⁺, PO₄³⁻ đi qua khuỷu ống/bơm bị thoát khí CO₂ làm pH tăng lên > 7,5–8,0, kết tinh khoáng Struvite bám chặt thành ống!",
          "Do Polymer bị đông cứng",
          "Do Clo ăn mòn thép"
        ],
        "ans": 1,
        "exp": "Bùn Bio-P khi phân hủy kỵ khí giải phóng đậm đặc PO₄³⁻ và NH₄⁺; tại các điểm xáo trộn thoát CO₂ làm tăng pH, Struvite kết tủa cực nhanh — thường kiểm soát bằng châm muối sắt hoặc lò thu hồi phân bón Struvite."
      }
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
      }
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
          "10–20 minutes",
          "4–8 hours",
          "24 hours"
        ],
        "ans": 1,
        "exp": "GAC pressure vessels for drinking water / advanced reuse (PFAS, micropollutants) are sized for 10–20 min EBCT (typically 10 min per vessel in lead-lag pair) to achieve sharp mass-transfer zones."
      },
      "vi": {
        "q": "Trong thiết kế cột hấp phụ than hoạt tính dạng hạt (GAC) xử lý chất hữu cơ vết hoặc màu/PFAS, thời gian tiếp xúc lớp rỗng chuẩn (EBCT = V_than / Q) thường chọn trong khoảng nào?",
        "opts": [
          "10–30 giây",
          "10–20 phút",
          "4–8 giờ",
          "24 giờ"
        ],
        "ans": 1,
        "exp": "Cột lọc áp lực GAC thường thiết kế EBCT từ 10–20 phút (thường mắc nối tiếp 2 cột Lead-Lag để tận dụng triệt để dung lượng hấp phụ trước khi thay than)."
      }
    },
    {
      "id": "Q117",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a pump station wet well, why are variable-speed pumps or staggered lead/lag float levels designed with a minimum active storage volume between Pump-ON and Pump-OFF (V_min = Q_p · T_min / 4)?",
        "opts": [
          "To make the wet well deeper than the ocean",
          "To cap motor starts per hour (typically ≤ 6–10 starts/h) so submersible pump motors do not overheat from inrush current!",
          "To maximize H₂S generation",
          "To eliminate check valves"
        ],
        "ans": 1,
        "exp": "Maximum cycling happens when inflow Q_in = 0.5 × Q_pump, giving cycle time T = 4V / Q_p. Sizing V ≥ Q_p · T_min / 4 keeps motor starts safe while limiting septic retention time (< 20–30 min)."
      },
      "vi": {
        "q": "Trong thiết kế hầm bơm nước thải, vì sao phải tính thể tích điều hòa hữu ích tối thiểu giữa mực mở bơm và tắt bơm theo công thức V_min = Q_bơm · T_min / 4?",
        "opts": [
          "Để đào hầm càng sâu càng tốt",
          "Khống chế số lần đóng cắt động cơ mỗi giờ (thường ≤ 6–10 lần/h) tránh cháy cuộn dây motor do dòng khởi động, đồng thời không để nước lưu quá lâu sinh H₂S",
          "Để sinh thêm khí H₂S",
          "Để bỏ van một chiều"
        ],
        "ans": 1,
        "exp": "Tần suất đóng cắt đạt đỉnh khi Q_vào = 0,5 × Q_bơm với chu kỳ T = 4V/Q_bơm. Tính đúng V_min bảo vệ động cơ khỏi đóng ngắt liên tục mà vẫn giữ hầm gọn gàng không yếm khí."
      }
    },
    {
      "id": "Q118",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "When designing an Air Stripping tower for high-strength ammonia wastewater (e.g., landfill leachate, 1,500 mg/L NH₄⁺-N), what pretreatment step is mandatory before the water enters the packed tower?",
        "opts": [
          "Acidify to pH 3.0",
          "Raise pH to 10.5–11.5 (with NaOH or lime) so > 95% of NH₄⁺ converts to volatile free NH₃ gas, and capture exhaust in an acid scrubber!",
          "Add bleach",
          "Chill water to 4 °C"
        ],
        "ans": 1,
        "exp": "Only unionized NH₃ gas can be stripped by air (NH₄⁺ is non-volatile!). Raising pH to 10.5–11.5 shifts equilibrium to NH₃, and an H₂SO₄ scrubber converts stripped NH₃ into ammonium sulfate fertilizer instead of polluting air."
      },
      "vi": {
        "q": "Khi thiết kế tháp tách khí (Air Stripping) khử Amoni nồng độ cao (như nước rỉ rác 1.500 mg/L NH₄⁺-N), bước tiền xử lý bắt buộc trước khi bơm lên tháp là gì?",
        "opts": [
          "Hạ pH xuống 3,0",
          "Nâng pH lên 10,5–11,5 (bằng NaOH hoặc vôi) để > 95% Amoni chuyển sang dạng khí NH₃ tự do bay hơi, kèm tháp hấp thụ axit thu hồi khí xả!",
          "Châm nước Javen",
          "Làm lạnh nước xuống 4 °C"
        ],
        "ans": 1,
        "exp": "Ion NH₄⁺ không bay hơi được; chỉ khí NH₃ mới tách bằng khí thổi được nên bắt buộc nâng pH lên 10,5–11,5 và thu hồi khí NH₃ qua tháp phun H₂SO₄ (tránh phát tán mùi độc ra không khí)."
      }
    },
    {
      "id": "Q119",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "When designing a gravity-fed SBR decant system for a 2,000 m³/d plant with 2 basins running 4 cycles/day each (8 decants/day, 45 min decant each), what is the required peak hydraulic flow capacity of the downstream disinfection/filtration unit?",
        "opts": [
          "83 m³/h (average Q/24)",
          "250 m³/h",
          "333 m³/h (4× average flow! — classic SBR downstream trap!)",
          "1,000 m³/h"
        ],
        "ans": 2,
        "exp": "Each decant discharges 2,000 / 8 = 250 m³ in just 0.75 h → Peak decant flow = 250 / 0.75 = 333.3 m³/h (4× average 83.3 m³/h)! Always place a post-SBR equalization/buffer tank before UV/sand filters!"
      },
      "vi": {
        "q": "Nhà máy SBR công suất 2.000 m³/ngày gồm 2 bể chạy 4 chu kỳ/ngày mỗi bể (tổng 8 lần rút nước/ngày, mỗi lần rút trong 45 phút). Lưu lượng xả đỉnh đi xuống cụm lọc/khử trùng phía sau là bao nhiêu?",
        "opts": [
          "83 m³/h (lưu lượng trung bình)",
          "250 m³/h",
          "333 m³/h (gấp 4 lần Q_tb! — bẫy thiết kế kinh điển của SBR!)",
          "1.000 m³/h"
        ],
        "ans": 2,
        "exp": "Mỗi lần rút xả 2.000 / 8 = 250 m³ chỉ trong 0,75 giờ ⇒ Q_đỉnh = 250 / 0,75 = 333,3 m³/h (gấp 4 lần Q_tb = 83,3 m³/h). Do đó sau SBR luôn cần bể trung gian điều hòa trước cụm lọc tinh/UV!"
      }
    },
    {
      "id": "Q120",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In a wastewater treatment plant's concrete basin design (ACI 350 / EN 1992-3 liquid-retaining structures), why are crack widths limited far more strictly (≤ 0.1–0.2 mm) than in ordinary dry buildings?",
        "opts": [
          "For aesthetic painting",
          "Tighter crack-width control prevents watertight leakage AND stops aggressive sewage sulfates/chlorides/H₂S from reaching and corroding reinforcing steel rebar",
          "To use less rebar",
          "Water pressure pushes cracks closed"
        ],
        "ans": 1,
        "exp": "Liquid-retaining concrete standards (ACI 350 / BS EN 1992-3) enforce low steel working stress, thicker concrete cover (≥ 50 mm), waterstops at joints, and ≤ 0.1–0.2 mm crack limits for 40–50 year watertight durability."
      },
      "vi": {
        "q": "Trong thiết kế kết cấu bể chứa nước thải BTCT (theo TCVN / ACI 350 / EN 1992-3), vì sao bề rộng khe nứt bị khống chế chặt hơn nhiều (≤ 0,1–0,2 mm) so với nhà dân dụng khô?",
        "opts": [
          "Để sơn nước đẹp hơn",
          "Đảm bảo chống thấm nước rò rỉ VÀ ngăn ion Sunfat, Clorua, H₂S trong nước thải thấm vào ăn mòn cốt thép bên trong",
          "Để giảm lượng cốt thép",
          "Vì áp lực nước tự ép kín vết nứt"
        ],
        "ans": 1,
        "exp": "Kết cấu chứa chất lỏng xâm thực đòi hỏi khống chế khe nứt ≤ 0,1–0,2 mm, lớp bê tông bảo vệ dày (≥ 50 mm), băng cản nước waterstop và xi măng bền sunfat để đảm bảo tuổi thọ 40–50 năm."
      }
    },
    {
      "id": "Q121",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In Monod microbial growth kinetics (μ = μ_max · S / (K_s + S)), what does the half-velocity constant K_s physically represent?",
        "opts": [
          "The maximum possible substrate concentration before biomass toxicity occurs",
          "The hydraulic detention time required to remove 50% of influent BOD₅",
          "The limiting substrate concentration S at which specific growth rate μ equals half of μ_max",
          "The endogenous decay rate at which bacteria die in the absence of food"
        ],
        "ans": 2,
        "exp": "Setting S = K_s in the Monod equation gives μ = μ_max · K_s / (K_s + K_s) = 0.5 · μ_max. Physically, K_s measures substrate affinity: organisms with a lower K_s (such as many filamentous bacteria) grow faster under low-substrate, famine conditions."
      },
      "vi": {
        "q": "Trong phương trình động học sinh trưởng vi sinh vật Monod (μ = μ_max · S / (K_s + S)), hằng số bán vận tốc K_s mang ý nghĩa vật lý gì?",
        "opts": [
          "Nồng độ cơ chất tối đa trước khi vi sinh vật bị ngộ độc ức chế",
          "Thời gian lưu nước cần thiết để xử lý 50% BOD₅ đầu vào",
          "Nồng độ cơ chất giới hạn S tại đó tốc độ sinh trưởng riêng μ bằng đúng một nửa μ_max",
          "Hệ số phân hủy nội bào khi vi sinh vật chết đi trong điều kiện thiếu thức ăn"
        ],
        "ans": 2,
        "exp": "Khi thay S = K_s vào phương trình Monod, ta có μ = μ_max · K_s / (2 · K_s) = 0,5 · μ_max. K_s phản ánh ái lực với cơ chất: loài có K_s nhỏ hơn (ví dụ nhiều vi khuẩn dạng sợi) bắt mồi hiệu quả hơn và cạnh tranh thắng ở môi trường nghèo cơ chất."
      }
    },
    {
      "id": "Q122",
      "tier": "t1",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "Using the classic first-order carbonaceous BOD kinetic model (BOD_t = BOD_u · (1 − e^(−k·t))) with k = 0.23 d⁻¹ (base e, at 20 °C), roughly what percentage of ultimate carbonaceous BOD (BOD_u) is exerted during the standard 5-day BOD₅ test?",
        "opts": [
          "Approximately 68% (so BOD_u ≈ 1.46 × BOD₅)",
          "Approximately 32% (so BOD_u ≈ 3.1 × BOD₅)",
          "Approximately 50% (so BOD_u ≈ 2.0 × BOD₅)",
          "Approximately 95% (so BOD_u ≈ 1.05 × BOD₅)"
        ],
        "ans": 0,
        "exp": "Substitute k = 0.23 d⁻¹ and t = 5 d: BOD₅ / BOD_u = 1 − e^(−0.23 × 5) = 1 − e^(−1.15) = 1 − 0.3166 = 0.6834 (≈ 68.3%). Thus ultimate CBOD is roughly 1 / 0.6834 ≈ 1.46 × BOD₅ for typical domestic sewage (Metcalf & Eddy 5th Ed.)."
      },
      "vi": {
        "q": "Theo mô hình động học bậc nhất kinh điển của BOD cacbon (BOD_t = BOD_u · (1 − e^(−k·t))) với k = 0,23 ngày⁻¹ (cơ số e, ở 20 °C), phép thử chuẩn 5 ngày (BOD₅) phản ánh xấp xỉ bao nhiêu phần trăm BOD toàn phần (BOD_u)?",
        "opts": [
          "Xấp xỉ 68% (nên BOD_u ≈ 1,46 × BOD₅)",
          "Xấp xỉ 32% (nên BOD_u ≈ 3,1 × BOD₅)",
          "Xấp xỉ 50% (nên BOD_u ≈ 2,0 × BOD₅)",
          "Xấp xỉ 95% (nên BOD_u ≈ 1,05 × BOD₅)"
        ],
        "ans": 0,
        "exp": "Thay k = 0,23 ngày⁻¹ và t = 5 ngày: BOD₅ / BOD_u = 1 − e^(−0,23 × 5) = 1 − e^(−1,15) = 1 − 0,3166 = 0,6834 (≈ 68,3%). Do đó BOD toàn phần giai đoạn cacbon thường lớn gấp khoảng 1 / 0,6834 ≈ 1,46 lần BOD₅ đối với nước thải sinh hoạt."
      }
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
          "300 mg/L O₂",
          "320 mg/L O₂"
        ],
        "ans": 3,
        "exp": "One mole of glucose (180 g) consumes 6 moles of O₂ (6 × 32 = 192 g), giving a stoichiometric ratio of 192 / 180 = 1.0667 mg O₂ per mg glucose. For 300 mg/L glucose: ThOD = 300 × (192 / 180) = 320.0 mg/L O₂ (used worldwide as the primary COD/BOD lab calibration standard)."
      },
      "vi": {
        "q": "Dựa trên phản ứng oxy hóa hiếu khí hoàn toàn glucose (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; M = 180 g/mol), Nhu cầu Oxy Lý thuyết (ThOD) của dung dịch chứa 300 mg/L glucose tinh khiết là bao nhiêu?",
        "opts": [
          "180 mg/L O₂",
          "240 mg/L O₂",
          "300 mg/L O₂",
          "320 mg/L O₂"
        ],
        "ans": 3,
        "exp": "1 mol glucose (180 g) cần đúng 6 mol O₂ (6 × 32 = 192 g), tương ứng tỷ lệ hóa học 192 / 180 = 1,0667 mg O₂/mg glucose. Với 300 mg/L glucose: ThOD = 300 × (192 / 180) = 320,0 mg/L O₂ (đây chính là cơ sở pha dung dịch chuẩn kiểm tra phép đo COD/BOD trong phòng thí nghiệm)."
      }
    },
    {
      "id": "Q124",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "When fresh water in an aeration basin warms from 10 °C in winter to 30 °C in summer (at 1 atm), how does Dissolved Oxygen saturation (C_s) change and why does summer create a severe aeration squeeze?",
        "opts": [
          "C_s rises from ~7.6 to ~11.3 mg/L, making summer aeration easier than winter",
          "C_s drops ~33% (from ~11.3 to ~7.6 mg/L), shrinking the transfer driving force (C_s − C) while microbial respiration spikes",
          "C_s stays constant at 9.1 mg/L regardless of temperature; only altitude changes DO saturation",
          "C_s drops to ~1.5 mg/L, making aerobic activated sludge physically impossible above 25 °C"
        ],
        "ans": 1,
        "exp": "Gas solubility decreases as water warms (Henry's Law): C_s falls from 11.29 mg/L at 10 °C to 7.56 mg/L at 30 °C (a 33.0% drop). That shrinks the oxygen transfer gradient (C_s − C) at the exact time warmer water accelerates biological oxygen uptake rate (OUR), requiring higher blower airflow."
      },
      "vi": {
        "q": "Khi nước trong bể hiếu khí ấm lên từ 10 °C (mùa đông) lên 30 °C (mùa hè) ở áp suất 1 atm, nồng độ Oxy hòa tan bão hòa (C_s) biến đổi thế nào và vì sao mùa hè thường gây áp lực lớn cho hệ thống thổi khí?",
        "opts": [
          "C_s tăng từ ~7,6 lên ~11,3 mg/L, giúp cấp khí mùa hè nhẹ tải hơn mùa đông",
          "C_s giảm ~33% (từ ~11,3 xuống ~7,6 mg/L), làm hẹp chênh lệch truyền khối (C_s − C) đúng lúc tốc độ hô hấp vi sinh tăng mạnh",
          "C_s giữ nguyên 9,1 mg/L ở mọi nhiệt độ, chỉ thay đổi theo độ cao so với mực nước biển",
          "C_s tụt xuống còn ~1,5 mg/L, khiến quá trình bùn hoạt tính hiếu khí không thể vận hành trên 25 °C"
        ],
        "ans": 1,
        "exp": "Theo định luật Henry, độ hòa tan của khí oxy giảm khi nhiệt độ nước tăng: C_s hạ từ 11,29 mg/L (10 °C) xuống 7,56 mg/L (30 °C), tức giảm 33,0%. Động lực khuếch tán (C_s − C) co hẹp đúng lúc vi sinh tiêu thụ oxy (OUR) tăng mạnh theo nhiệt độ, buộc máy thổi khí phải chạy tải cao hơn."
      }
    },
    {
      "id": "Q125",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "In a well-designed municipal primary clarifier (SOR 30–50 m³/m²·d, HRT 1.5–2.5 h), what are the typical removal efficiencies for TSS and BOD₅, and why is BOD₅ removal significantly lower than TSS removal?",
        "opts": [
          "90–95% TSS and 85–90% BOD₅, because primary basins provide full biological oxidation",
          "10–20% TSS and 60–75% BOD₅, because dissolved organics settle faster than suspended solids",
          "50–70% TSS and 25–40% BOD₅, because gravity settling removes only settleable particulate organics while soluble BOD passes through",
          "50–70% TSS and 0% BOD₅, because suspended solids contain no biodegradable organic carbon"
        ],
        "ans": 2,
        "exp": "Per Metcalf & Eddy (5th Ed.) and WEF MOP 8, typical primary clarifiers remove 50–70% of TSS and 25–40% of BOD₅. Gravity sedimentation can only capture settleable particulate BOD, whereas dissolved (soluble) and colloidal BOD pass directly to secondary biological treatment."
      },
      "vi": {
        "q": "Tại một bể lắng sơ cấp (bể lắng đợt 1) đô thị thiết kế chuẩn (tải trọng bề mặt SOR 30–50 m³/m²·ngày, HRT 1,5–2,5 giờ), hiệu suất xử lý TSS và BOD₅ điển hình là bao nhiêu và vì sao hiệu suất khử BOD₅ luôn thấp hơn TSS?",
        "opts": [
          "90–95% TSS và 85–90% BOD₅ vì bể lắng sơ cấp đã oxy hóa sinh học hoàn toàn chất hữu cơ",
          "10–20% TSS và 60–75% BOD₅ vì chất hữu cơ hòa tan lắng nhanh hơn chất rắn lơ lửng",
          "50–70% TSS và 25–40% BOD₅ vì lắng trọng lực chỉ tách được cặn hữu cơ có khả năng lắng, còn BOD hòa tan đi thẳng qua bể",
          "50–70% TSS và 0% BOD₅ vì chất rắn lơ lửng hoàn toàn là cát vô cơ không chứa BOD"
        ],
        "ans": 2,
        "exp": "Theo Metcalf & Eddy (Ấn bản 5) và WEF MOP 8, bể lắng sơ cấp khử trung bình 50–70% TSS và 25–40% BOD₅. Lắng trọng lực chỉ loại bỏ phần BOD gắn với hạt cặn lơ lửng lắng được; phần BOD hòa tan và keo lơ lửng tiếp tục sang công trình sinh học bậc hai."
      }
    },
    {
      "id": "Q126",
      "tier": "t1",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "Under laminar discrete Type I settling (Stokes' Law: v_s = g·(ρ_p − ρ_w)·d² / (18·μ)), if a mineral grit grain's diameter doubles (2×) at constant density and water temperature, how does its terminal settling velocity change?",
        "opts": [
          "It increases by a factor of 4× (quadruples)",
          "It increases by a factor of 2× (doubles)",
          "It increases by a factor of 8× (octuples)",
          "It remains unchanged because density is identical"
        ],
        "ans": 0,
        "exp": "In Stokes' Law, terminal settling velocity v_s is proportional to the square of particle diameter (v_s ∝ d²). Doubling d increases v_s by 2² = 4×. This sharp d² dependence explains why standard grit chambers trap 0.21 mm sand (SG ≈ 2.65) easily while fine silt (< 0.10 mm) escapes downstream."
      },
      "vi": {
        "q": "Theo định luật Stokes cho quá trình lắng rời loại I ở chế độ chảy tầng (v_s = g·(ρ_p − ρ_w)·d² / (18·μ)), nếu đường kính hạt cát tăng gấp đôi (2×) ở cùng tỷ trọng và nhiệt độ nước, vận tốc lắng giới hạn v_s sẽ thay đổi thế nào?",
        "opts": [
          "Tăng gấp 4 lần (v_s ∝ d²)",
          "Tăng gấp 2 lần (tỷ lệ thuận bậc nhất với d)",
          "Tăng gấp 8 lần (tỷ lệ thuận với thể tích hạt d³)",
          "Không đổi vì khối lượng riêng của hạt cát giữ nguyên"
        ],
        "ans": 0,
        "exp": "Trong định luật Stokes, vận tốc lắng v_s tỷ lệ thuận với bình phương đường kính hạt (d²). Khi d tăng 2 lần, v_s tăng 2² = 4 lần. Quy luật này lý giải vì sao bể lắng cát dễ giữ hạt cát ≥ 0,2 mm (tỷ trọng ~2,65) nhưng hạt bùn mịn < 0,1 mm rất dễ bị cuốn trôi sang bể sau."
      }
    },
    {
      "id": "Q127",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "In chemical coagulation–flocculation design (Metcalf & Eddy), what are the standard velocity gradient (G) and dimensionless Camp number (G·t) targets inside the slow-mix FLOCCULATION basin, and why must G be strictly bounded?",
        "opts": [
          "G = 700–1,000 s⁻¹ and G·t < 1,000, to maximize high-shear turbulence and shred particles",
          "G = 20–75 s⁻¹ and G·t = 10⁴–10⁵, balancing gentle collisions to build large flocs without shearing them apart",
          "G = 0 s⁻¹ (completely stagnant water) so flocs grow solely by Brownian diffusion",
          "G = 300–500 s⁻¹ and G·t > 10⁷, to keep precipitated alum permanently suspended"
        ],
        "ans": 1,
        "exp": "Velocity gradient G = √(P / (μ·V)) measures mixing intensity. Rapid-mix coagulation uses high G (700–1,000 s⁻¹ for 10–30 s) to disperse coagulant instantly, whereas slow-mix flocculation uses tapered low G (20–75 s⁻¹ for 20–30 min, G·t ≈ 10⁴–10⁵): too low stalls collisions, too high shears fragile flocs."
      },
      "vi": {
        "q": "Trong thiết kế keo tụ – tạo bông hóa lý (Metcalf & Eddy), dải giá trị chuẩn của gradient vận tốc G và chuẩn số không thứ nguyên Camp (G·t) tại bể TẠO BÔNG (khuấy chậm) là bao nhiêu và vì sao cần khống chế chặt giá trị G?",
        "opts": [
          "G = 700–1.000 s⁻¹ và G·t < 1.000 nhằm tạo lực cắt mạnh xé nhỏ cặn lơ lửng",
          "G = 20–75 s⁻¹ và G·t = 10⁴–10⁵ nhằm thúc đẩy va chạm nhẹ để bông cặn kết dính lớn dần mà không bị đánh vỡ",
          "G = 0 s⁻¹ (nước đứng yên tuyệt đối) để bông cặn tự kết tụ nhờ khuếch tán Brown",
          "G = 300–500 s⁻¹ và G·t > 10⁷ nhằm giữ bông phèn luôn lơ lửng không lắng"
        ],
        "ans": 1,
        "exp": "Gradient vận tốc G = √(P / (μ·V)) biểu thị cường độ khuấy. Bể khuấy nhanh keo tụ cần G lớn (700–1.000 s⁻¹ trong 10–30 giây) để phân tán phèn tức thì; ngược lại bể tạo bông khuấy chậm giảm dần G từ ~60 xuống 20 s⁻¹ (20–30 phút, G·t ≈ 10⁴–10⁵): G quá nhỏ bông khó chạm nhau, G quá lớn sẽ đánh vỡ bông cặn."
      }
    },
    {
      "id": "Q128",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In the four sequential stages of anaerobic digestion (Hydrolysis → Acidogenesis → Acetogenesis → Methanogenesis) treating particulate municipal sludge, which stage is typically rate-limiting and which microbial group is most sensitive to low pH (< 6.6) and VFA buildup?",
        "opts": [
          "Acidogenesis is rate-limiting; hydrolytic bacteria are the most sensitive to pH drops",
          "Methanogenesis is rate-limiting for raw particulate solids; acidogens die immediately below pH 7.0",
          "Acetogenesis converts methane into acetic acid; hydrolytic fungi are the slowest growers",
          "Hydrolysis of complex particulate solids is typically rate-limiting; strict-anaerobic Methanogens are the slowest-growing and most sensitive to pH/VFA shocks"
        ],
        "ans": 3,
        "exp": "Extracellular enzymatic breakdown of insoluble proteins, lipids, and cellulose (Hydrolysis) limits overall speed on particulate municipal sludge. Meanwhile, strict-anaerobic Methanogens (converting acetate and H₂/CO₂ to CH₄) grow very slowly and are inhibited first when fast-growing acidogens flood the reactor with volatile fatty acids (VFAs) and depress pH below 6.6."
      },
      "vi": {
        "q": "Trong 4 giai đoạn nối tiếp của quá trình phân hủy kỵ khí bùn (Thủy phân → Axit hóa → Axetat hóa → Metan hóa) xử lý bùn thải đô thị giàu cặn rắn, giai đoạn nào thường giới hạn tốc độ chung và nhóm vi sinh nào nhạy cảm nhất khi pH giảm (< 6,6) và tích tụ VFA?",
        "opts": [
          "Axit hóa là bước giới hạn tốc độ; vi khuẩn thủy phân nhạy cảm nhất với tụt pH",
          "Metan hóa luôn giới hạn tốc độ phá vỡ chất rắn thô; vi khuẩn axit hóa chết ngay dưới pH 7,0",
          "Axetat hóa chuyển hóa khí CH₄ thành axit axetic; nấm thủy phân sinh trưởng chậm nhất",
          "Thủy phân cặn rắn phức tạp thường là bước giới hạn tốc độ; vi sinh Metan hóa kỵ khí bắt buộc sinh trưởng chậm nhất và dễ bị ức chế nhất trước sốc pH/VFA"
        ],
        "ans": 3,
        "exp": "Với bùn giàu cặn lơ lửng (protein, lipid, xenlulo), quá trình tiết enzyme ngoại bào phá vỡ chất rắn không tan (Thủy phân) quyết định tốc độ chung. Trong khi đó, nhóm cổ khuẩn Metan hóa (chuyển axetat và H₂/CO₂ thành CH₄) sinh trưởng rất chậm và ngừng hoạt động đầu tiên khi nhóm axit hóa tạo quá nhiều VFA làm pH tụt dưới 6,6."
      }
    },
    {
      "id": "Q129",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "How does a Sequencing Batch Reactor (SBR) eliminate the need for a separate secondary clarifier and RAS pump station, and what does its Volume Exchange Ratio (VER) represent?",
        "opts": [
          "It uses microfiltration membranes inside the aeration tank; VER is the air-to-water ratio",
          "It discharges mixed liquor directly to rivers; VER is the ratio of sludge wasted per day",
          "Biological reaction and quiescent settling occur sequentially in time inside the same basin; VER = ΔV / V_TWL is the fraction of top-water volume decanted per cycle (typically 25–40%)",
          "It rotates baffles continuously like a trickling filter; VER is the recirculation ratio back to the primary tank"
        ],
        "ans": 2,
        "exp": "Unlike continuous-flow CAS (where aeration and settling are separated in space across two tanks with RAS pumping), an SBR separates Fill, React, Settle, Decant, and Idle in time inside one vessel. VER = (TWL − BWL) / TWL typically ranges from 25% to 40% to keep a safe clear-water buffer above the settled sludge blanket."
      },
      "vi": {
        "q": "Vì sao bể xử lý sinh học theo mẻ SBR không cần xây bể lắng thứ cấp riêng và trạm bơm tuần hoàn bùn RAS, đồng thời Tỷ lệ trao đổi thể tích (VER) biểu thị điều gì?",
        "opts": [
          "Vì bể lắp màng vi lọc ngay trong vùng hiếu khí; VER là tỷ lệ lưu lượng khí trên lưu lượng nước",
          "Vì bể xả thẳng hỗn hợp bùn hoạt tính ra nguồn; VER là tỷ lệ bùn dư xả mỗi ngày",
          "Vì phản ứng sinh học và lắng tĩnh diễn ra luân phiên theo thời gian trong cùng một bể; VER = ΔV / V_TWL là tỷ lệ thể tích nước trong rút ra mỗi mẻ (thường 25–40%)",
          "Vì bể quay vách ngăn liên tục như bể lọc sinh học nhỏ giọt; VER là tỷ lệ hồi lưu về bể lắng 1"
        ],
        "ans": 2,
        "exp": "Khác với bùn hoạt tính dòng chảy liên tục (tách riêng bể hiếu khí và bể lắng 2 theo không gian, cần bơm RAS), SBR thực hiện tuần tự 5 pha Fill–React–Settle–Decant–Idle theo thời gian trong một bể duy nhất. Tỷ lệ VER = (TWL − BWL) / TWL thường chọn 25–40% để giữ khoảng đệm an toàn tránh hút cuốn lớp bùn đáy."
      }
    },
    {
      "id": "Q130",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Using the practical Reverse Osmosis (RO) osmotic pressure rule of thumb (~0.75 bar or ~11 psi per 1,000 mg/L NaCl TDS at 25 °C), approximately what is the osmotic pressure of brackish reclaimed water (2,000 mg/L TDS) vs. seawater (35,000 mg/L TDS), and why does this govern feed pump design?",
        "opts": [
          "~1.5 bar vs. ~26 bar; applied feed pressure must overcome average brine osmotic pressure plus headloss to keep Net Driving Pressure (NDP) positive",
          "~26 bar vs. ~1.5 bar; fresher water requires higher pump pressure because it lacks conductive ions",
          "Both equal ~1.0 bar because osmotic pressure depends only on water temperature, not salinity",
          "~15 bar vs. ~350 bar, which is why RO can only treat distilled water"
        ],
        "ans": 0,
        "exp": "By van 't Hoff's law (π = i·M·R·T), ~1,000 mg/L NaCl exerts ~0.75 bar osmotic pressure. Thus 2,000 mg/L brackish reuse water has π ≈ 1.5 bar (typical feed pressure 10–15 bar), whereas 35,000 mg/L seawater has π ≈ 26.3 bar (and reaches >50 bar in the 50%-recovery brine, requiring 55–70 bar high-pressure pumps)."
      },
      "vi": {
        "q": "Áp dụng quy tắc thực hành áp suất thẩm thấu màng RO (~0,75 bar cho mỗi 1.000 mg/L muối NaCl TDS ở 25 °C), áp suất thẩm thấu của nước tái sử dụng lợ nhẹ (2.000 mg/L TDS) so với nước biển (35.000 mg/L TDS) xấp xỉ bao nhiêu và vì sao yếu tố này quyết định bơm cao áp?",
        "opts": [
          "~1,5 bar so với ~26 bar; áp suất bơm cấp phải lớn hơn áp suất thẩm thấu trung bình của dòng muối đậm đặc cộng tổn thất áp để duy trì áp suất dẫn động ròng NDP dương",
          "~26 bar so với ~1,5 bar; nước càng ít muối càng cần bơm áp suất lớn vì thiếu ion dẫn điện",
          "Cả hai đều bằng ~1,0 bar do áp suất thẩm thấu chỉ phụ thuộc nhiệt độ nước chứ không phụ thuộc độ mặn",
          "~15 bar so với ~350 bar, nên màng RO chỉ dùng được cho nước đã chưng cất"
        ],
        "ans": 0,
        "exp": "Theo định luật van 't Hoff (π = i·M·R·T), mỗi 1.000 mg/L NaCl tạo ~0,75 bar áp suất thẩm thấu. Nước tái sử dụng 2.000 mg/L TDS có π ≈ 1,5 bar (bơm RO chạy ~10–15 bar), còn nước biển 35.000 mg/L có π ≈ 26,3 bar (vùng nước muối thải ở thu hồi 50% vượt 50 bar), đòi hỏi bơm cao áp 55–70 bar."
      }
    },
    {
      "id": "Q131",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA 40 CFR Part 136 and APHA Standard Methods, which group of wastewater parameters MUST ALWAYS be collected as a GRAB sample rather than a 24-hour refrigerated composite sample?",
        "opts": [
          "BOD₅, COD, Total Suspended Solids (TSS), and Total Phosphorus (TP)",
          "pH, Dissolved Oxygen (DO), total chlorine residual, oil & grease (FOG), and E. coli / fecal coliform",
          "Total Kjeldahl Nitrogen (TKN), nitrate (NO₃⁻-N), and total dissolved solids (TDS)",
          "Heavy metals such as total copper, zinc, and nickel"
        ],
        "ans": 1,
        "exp": "Parameters that rapidly shift, volatilize, react, adhere to autosampler tubing, or multiply/die off — specifically pH, DO, temperature, chlorine residual, FOG, sulfide, VOCs, and coliform bacteria — cannot be composited over 24 hours and must be collected as discrete grab samples (with pH, DO, and Cl₂ analyzed immediately on site)."
      },
      "vi": {
        "q": "Theo quy định kỹ thuật lấy mẫu quan trắc nước thải (US EPA 40 CFR 136 / APHA Standard Methods / TCVN 6663), nhóm thông số nào BẮT BUỘC phải lấy MẪU ĐƠN (grab sample) mà tuyệt đối không được lấy mẫu tổ hợp 24 giờ?",
        "opts": [
          "BOD₅, COD, Tổng chất rắn lơ lửng (TSS) và Tổng Phốt pho (TP)",
          "pH, Oxy hòa tan (DO), Clo dư tổng, Dầu mỡ (FOG) và vi sinh Coliform / E. coli",
          "Tổng Nitơ Kjeldahl (TKN), Nitrat (NO₃⁻-N) và Tổng chất rắn hòa tan (TDS)",
          "Các kim loại nặng như Đồng (Cu), Kẽm (Zn) và Niken (Ni) tổng"
        ],
        "ans": 1,
        "exp": "Các chỉ tiêu dễ biến đổi tức thời, bay hơi, phản ứng hóa học, bám dính thành ống lấy mẫu tự động hoặc sinh sôi/chết đi theo thời gian — gồm pH, DO, nhiệt độ, Clo dư, dầu mỡ, sunfua, VOC và Coliform/E. coli — bắt buộc lấy mẫu đơn (riêng pH, DO, Clo dư phải đo ngay tại hiện trường)."
      }
    },
    {
      "id": "Q132",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "Two municipal wastewaters both measure pH = 7.2, yet Plant A has 250 mg/L alkalinity (as CaCO₃) while Plant B has only 45 mg/L. What is the fundamental difference between pH and alkalinity?",
        "opts": [
          "pH and alkalinity are identical; Plant B's pH meter must be miscalibrated",
          "Alkalinity measures total dissolved salt (TDS), whereas pH measures total hardness",
          "pH measures carbonate concentration, whereas alkalinity measures temperature-corrected oxygen",
          "pH measures only instantaneous free H⁺ activity, whereas alkalinity measures acid-neutralizing buffering capacity (chiefly HCO₃⁻ at neutral pH) that resists pH crashes during nitrification"
        ],
        "ans": 3,
        "exp": "pH = −log₁₀[H⁺] is an intensity snapshot of free hydrogen ions right now, while alkalinity (mg/L as CaCO₃) is a capacity measurement of buffering bases (mainly bicarbonate HCO₃⁻ between pH 6.3 and 8.3). Because nitrification consumes 7.14 mg CaCO₃ per mg NH₄⁺-N oxidized, Plant B (45 mg/L) will suffer a rapid pH crash without supplemental soda ash, lime, or caustic."
      },
      "vi": {
        "q": "Hai dòng nước thải đô thị đều đo được pH = 7,2, nhưng Trạm A có độ kiềm 250 mg/L (tính theo CaCO₃) còn Trạm B chỉ có 45 mg/L. Khác biệt bản chất giữa pH và độ kiềm là gì?",
        "opts": [
          "pH và độ kiềm là một; máy đo pH của Trạm B chắc chắn bị sai lệch hiệu chuẩn",
          "Độ kiềm đo tổng muối hòa tan (TDS), còn pH đo tổng độ cứng của nước",
          "pH đo nồng độ ion cacbonat, còn độ kiềm đo nồng độ oxy hiệu chỉnh theo nhiệt độ",
          "pH chỉ phản ánh cường độ ion H⁺ tự do tại thời điểm đo, còn độ kiềm đo năng lực đệm trung hòa axit (chủ yếu là HCO₃⁻ ở pH trung tính) giúp chống tụt pH khi nitrat hóa"
        ],
        "ans": 3,
        "exp": "pH = −log₁₀[H⁺] chỉ là ảnh chụp tức thời nồng độ H⁺, còn độ kiềm (mg/L CaCO₃) là 'bình dự trữ' các gốc bazơ trung hòa axit (chủ yếu bicacbonat HCO₃⁻ trong vùng pH 6,3–8,3). Do quá trình nitrat hóa tiêu tốn 7,14 mg CaCO₃ cho mỗi mg NH₄⁺-N bị oxy hóa, Trạm B (45 mg/L) sẽ tụt pH đột ngột nếu không châm bổ sung Na₂CO₃, NaOH hoặc vôi."
      }
    },
    {
      "id": "Q133",
      "tier": "t1",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "Chemically, which dissolved ions cause Total Hardness in water and reclaimed cooling makeup, and how does hardness differ from alkalinity?",
        "opts": [
          "Hardness is caused by multivalent cations — chiefly Ca²⁺ and Mg²⁺ (expressed as mg/L CaCO₃) — whereas alkalinity is caused by acid-neutralizing anions (HCO₃⁻, CO₃²⁻, OH⁻)",
          "Hardness is caused by Na⁺ and Cl⁻ ions, whereas alkalinity is caused by Ca²⁺ and Mg²⁺",
          "Hardness and alkalinity are always numerically equal because both are expressed in mg/L as CaCO₃",
          "Hardness is caused strictly by suspended silica sand (SiO₂), whereas alkalinity is caused by dissolved CO₂ gas"
        ],
        "ans": 0,
        "exp": "Although both are conventionally reported in equivalent units of mg/L as CaCO₃, Total Hardness measures polyvalent cations (primarily Ca²⁺ and Mg²⁺, which form heat-exchanger scale and soap curd), while Alkalinity measures basic anions (HCO₃⁻, CO₃²⁻, OH⁻). For example, Na⁺ ion-exchange softening removes Ca²⁺/Mg²⁺ hardness completely while leaving alkalinity virtually unchanged."
      },
      "vi": {
        "q": "Về bản chất hóa học, các ion hòa tan nào gây ra Độ cứng tổng (Total Hardness) trong nước cấp / nước tái sử dụng giải nhiệt, và độ cứng khác gì với độ kiềm?",
        "opts": [
          "Độ cứng do các cation đa hóa trị — chủ yếu Ca²⁺ và Mg²⁺ (quy đổi mg/L CaCO₃) — gây ra, còn độ kiềm do các anion trung hòa axit (HCO₃⁻, CO₃²⁻, OH⁻) gây ra",
          "Độ cứng do ion Na⁺ và Cl⁻ gây ra, còn độ kiềm do Ca²⁺ và Mg²⁺ gây ra",
          "Độ cứng và độ kiềm luôn bằng nhau về trị số vì cả hai cùng dùng đơn vị mg/L theo CaCO₃",
          "Độ cứng chỉ do hạt cát silic lơ lửng (SiO₂) gây ra, còn độ kiềm do khí CO₂ hòa tan"
        ],
        "ans": 0,
        "exp": "Tuy cả hai đều quy đổi chung về đơn vị mg/L theo CaCO₃, Độ cứng tổng phản ánh nồng độ cation đa hóa trị (chính là Ca²⁺, Mg²⁺ gây đóng cáu cặn trao đổi nhiệt), còn Độ kiềm phản ánh anion bazơ (HCO₃⁻, CO₃²⁻, OH⁻). Ví dụ: cột làm mềm trao đổi ion Na⁺ loại bỏ sạch độ cứng Ca²⁺/Mg²⁺ nhưng hầu như không làm thay đổi độ kiềm."
      }
    },
    {
      "id": "Q134",
      "tier": "t1",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In wastewater settling theory (Metcalf & Eddy's four sedimentation types), which type governs the settling of concentrated activated sludge (MLSS 2,500–4,000 mg/L) in a secondary clarifier where flocs settle together as a distinct blanket interface?",
        "opts": [
          "Type I — Discrete particle settling (independent non-flocculating spheres like sand)",
          "Type II — Flocculent settling (dilute primary solids colliding as they fall)",
          "Type III — Hindered (Zone) settling, where inter-particle forces cause the entire mass to subside as a unified blanket",
          "Type IV — Compression settling, which occurs exclusively at the clarifier effluent weir"
        ],
        "ans": 2,
        "exp": "Secondary clarifiers operate primarily in Type III (Hindered / Zone) settling: at MLSS 2,500–4,000 mg/L, neighboring flocs impede upward water displacement and settle together behind a sharp solid-liquid interface. Beneath the zone settling layer, Type IV (Compression) compacts sludge at the hopper floor."
      },
      "vi": {
        "q": "Trong 4 chế độ lắng cơ bản của kỹ thuật xử lý nước thải (Metcalf & Eddy), loại lắng nào chi phối quá trình lắng của bùn hoạt tính đậm đặc (MLSS 2.500–4.000 mg/L) trong bể lắng thứ cấp khi các bông bùn chìm đồng loạt tạo thành mặt phân cách lớp bùn rõ rệt?",
        "opts": [
          "Lắng loại I — Lắng rời (các hạt độc lập không kết dính như cát)",
          "Lắng loại II — Lắng keo tụ (cặn loãng trong bể lắng sơ cấp va chạm kết bông khi rơi)",
          "Lắng loại III — Lắng theo vùng / lắng cản trở (Hindered/Zone settling), các bông bùn cản trở nhau tạo thành khối lắng đồng bộ với ranh giới nước trong – bùn rõ nét",
          "Lắng loại IV — Lắng nén, chỉ xảy ra ở vùng máng tràn nước ra của bể lắng"
        ],
        "ans": 2,
        "exp": "Ở nồng độ MLSS 2.500–4.000 mg/L trong bể lắng thứ cấp, chế độ chủ đạo là lắng loại III (lắng cản trở/theo vùng): các bông bùn nằm sát nhau cản dòng nước thoát ngược lên và hạ xuống như một lớp chăn đồng nhất. Xuống sát đáy phễu thu bùn mới chuyển sang lắng loại IV (lắng nén)."
      }
    },
    {
      "id": "Q135",
      "tier": "t1",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Under US EPA 40 CFR Part 503 biosolids regulations, what fundamentally distinguishes Class A biosolids from Class B biosolids for land application?",
        "opts": [
          "Class A requires at least 50% dry solids content, whereas Class B requires liquid sludge below 5% solids",
          "Class A reduces pathogens below detectable thresholds (< 1,000 MPN fecal coliform/g DS) allowing unrestricted public/lawn use, whereas Class B (< 2 × 10⁶ MPN/g DS) requires strict site, crop-harvest, and public-access restrictions",
          "Class A applies only to industrial heavy-metal sludges, whereas Class B applies only to septic tanks",
          "Class B biosolids cannot be applied to any agricultural land and must always be incinerated"
        ],
        "ans": 1,
        "exp": "US EPA 40 CFR 503.32 sets Class A pathogen limits at < 1,000 MPN fecal coliform/g dry solids (or < 3 MPN Salmonella per 4 g DS, typically via thermophilic digestion, composting, or thermal drying) for unrestricted distribution, while Class B allows < 2 × 10⁶ MPN/g DS (e.g., mesophilic digestion ≥ 15 d at 35 °C) paired with mandatory crop and access waiting periods."
      },
      "vi": {
        "q": "Theo quy chuẩn quản lý bùn sinh học US EPA 40 CFR Part 503 (tham chiếu quốc tế cho tái sử dụng bùn làm phân bón), điểm khác biệt cốt lõi giữa bùn Loại A (Class A) và Loại B (Class B) là gì?",
        "opts": [
          "Loại A bắt buộc độ khô ≥ 50% chất rắn, còn Loại B là bùn lỏng dưới 5% chất rắn",
          "Loại A khử mầm bệnh xuống ngưỡng cực thấp (< 1.000 MPN Fecal Coliform/g DS) được phân phối không hạn chế cho cây trồng/công viên, còn Loại B (< 2 × 10⁶ MPN/g DS) phải kèm quy định cách ly đất và thời gian chờ thu hoạch",
          "Loại A chỉ áp dụng cho bùn kim loại nặng công nghiệp, còn Loại B chỉ dùng cho bể tự hoại",
          "Bùn Loại B bị cấm sử dụng hoàn toàn cho nông nghiệp và bắt buộc phải mang đi đốt"
        ],
        "ans": 1,
        "exp": "Theo 40 CFR 503.32, bùn Class A yêu cầu Fecal Coliform < 1.000 MPN/g chất rắn khô (thường đạt qua ủ nhiệt ưa nhiệt, sấy nhiệt hoặc composting chuẩn) để bón trực tiếp không hạn chế; còn Class B cho phép < 2 × 10⁶ MPN/g DS (như phân hủy kỵ khí ấm ≥ 15 ngày ở 35 °C) đi kèm điều kiện cách ly tiếp xúc và thời gian chờ thu hoạch nông sản."
      }
    },
    {
      "id": "Q136",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under US EPA Secondary Treatment Standards (40 CFR 133.102(a)(4)), when a discharge permit substitutes CBOD₅ for BOD₅ (inhibiting nitrification in the lab bottle), what are the standard 30-day and 7-day average CBOD₅ limits?",
        "opts": [
          "30 mg/L (30-day average) and 45 mg/L (7-day average), identical to BOD₅",
          "10 mg/L (30-day average) and 15 mg/L (7-day average)",
          "45 mg/L (30-day average) and 65 mg/L (7-day average)",
          "25 mg/L (30-day average) and 40 mg/L (7-day average), with ≥ 85% removal"
        ],
        "ans": 3,
        "exp": "Because adding a nitrification inhibitor removes nitrogenous oxygen demand (NBOD) from the 5-day bottle test, US EPA 40 CFR 133.102 sets CBOD₅ limits 5 mg/L tighter than BOD₅: 25 mg/L (30-day avg) and 40 mg/L (7-day avg) vs. 30/45 mg/L for uninhibited BOD₅, while retaining ≥ 85% 30-day average removal."
      },
      "vi": {
        "q": "Theo QCVN 14:2025/BTNMT (Bảng 1, Cột A, quy mô F ≤ 2.000 m³/ngày), giới hạn Tổng Phốt pho (TP) xả vào nguồn tiếp nhận là HỒ, AO, ĐẦM khác thế nào so với SÔNG, SUỐI và vì sao có sự phân biệt này?",
        "opts": [
          "Cả hồ và sông đều áp dụng chung mức TP ≤ 10,0 mg/L như nhau",
          "Hồ, ao, đầm cho phép lỏng hơn (≤ 6,0 mg/L) so với sông, suối (≤ 2,0 mg/L) vì nước hồ có thể tích lớn",
          "Chỉ kiểm soát TP khi xả ra biển, không quy định giới hạn TP cho hồ và sông",
          "Hồ, ao, đầm siết chặt TP ≤ 2,0 mg/L so với ≤ 4,0 mg/L đối với sông, suối nhằm ngăn hiện tượng phú dưỡng và nở hoa tảo độc ở thủy vực nước tĩnh"
        ],
        "ans": 3,
        "exp": "Trong QCVN 14:2025/BTNMT (hiệu lực 01/09/2025), Cột A quy định TP ≤ 2,0 mg/L khi xả vào hồ/ao/đầm (nước lưu chuyển chậm rất dễ phú dưỡng bùng phát tảo lam khi thừa phốt pho) và TP ≤ 4,0 mg/L khi xả vào sông/suối có khả năng tự làm sạch và pha loãng tốt hơn."
      }
    },
    {
      "id": "Q137",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "In US EPA Surface Water Treatment Rule (SWTR) and WEF MOP 8 disinfection design, what does the CT value (C × t) represent, and which hydraulic contact time (t) must be used inside a chlorine contact basin?",
        "opts": [
          "Effluent disinfectant residual concentration (C) multiplied by T₁₀ (time for the first 10% of tracer to exit), accounting for hydraulic short-circuiting",
          "Influent chlorine dose multiplied by theoretical detention time (V / Q), assuming ideal plug flow",
          "Total chlorine demand multiplied by basin surface area divided by flow",
          "Chlorine tank volume multiplied by water temperature in °C"
        ],
        "ans": 0,
        "exp": "CT = C × T₁₀ (mg·min/L), where C is the measured residual at the contact zone outlet and T₁₀ is the conservative tracer contact time when the fastest 10% of water exits. Because real tanks short-circuit (baffling factor T₁₀ / HRT is often 0.3–0.7), using theoretical HRT = V / Q dangerously overestimates pathogen kill."
      },
      "vi": {
        "q": "Theo QCVN 40:2025/BTNMT về nước thải công nghiệp (TT 06/2025, hiệu lực 01/09/2025, đã bãi bỏ hệ số Kq × Kf), giá trị giới hạn Cột A cho ba chỉ tiêu BOD₅, COD và TSS đối với cơ sở xả thải quy mô lớn (F > 2.000 m³/ngày) là bao nhiêu?",
        "opts": [
          "BOD₅ ≤ 30 mg/L, COD ≤ 60 mg/L và TSS ≤ 30 mg/L",
          "BOD₅ ≤ 50 mg/L, COD ≤ 150 mg/L và TSS ≤ 100 mg/L",
          "BOD₅ ≤ 10 mg/L, COD ≤ 20 mg/L và TSS ≤ 10 mg/L",
          "BOD₅ ≤ 40 mg/L, COD ≤ 100 mg/L và TSS ≤ 50 mg/L (giữ nguyên hệ số Kq = 0,9)"
        ],
        "ans": 0,
        "exp": "QCVN 40:2025/BTNMT bỏ hoàn toàn hệ số Kq × Kf và siết ngưỡng theo quy mô lưu lượng: ở Cột A với F > 2.000 m³/ngày, ngưỡng áp thẳng là BOD₅ ≤ 30 mg/L, COD ≤ 60 mg/L và TSS ≤ 30 mg/L (nghiêm ngặt hơn mức 40 / 65 / 40 mg/L áp dụng cho quy mô F ≤ 2.000 m³/ngày)."
      }
    },
    {
      "id": "Q138",
      "tier": "t1",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Why do tertiary water reuse standards (California Title 22, US EPA Reuse Guidelines, WHO) require continuous online TURBIDITY (NTU) monitoring after filtration/membranes rather than relying solely on laboratory TSS tests?",
        "opts": [
          "Because turbidity directly measures dissolved ammonia and nitrate concentrations",
          "Because TSS cannot be measured in reclaimed water with conductivity below 1,000 μS/cm",
          "Because online nephelometric turbidity detects filter breakthroughs or broken membrane fibers instantaneously down to < 0.2 NTU, whereas gravimetric TSS takes hours and loses precision below ~2–5 mg/L",
          "Because turbidity automatically disinfects water while measuring suspended particles"
        ],
        "ans": 2,
        "exp": "Pathogen-shielding breakthrough can pass a tertiary filter or cracked UF hollow fiber within minutes. Continuous online turbidimeters react immediately to spikes > 0.2 NTU (membranes) or > 2.0 NTU (granular filters) to trigger automatic diversion, whereas lab TSS requires hours of filtering/oven drying and cannot reliably resolve sub-1 mg/L changes."
      },
      "vi": {
        "q": "Theo TCVN 7957:2023 (Thoát nước – Mạng lưới và công trình bên ngoài), vì sao độ đầy thiết kế tối đa (h/D) của cống thoát nước thải sinh hoạt tự chảy được giới hạn trong khoảng 0,60–0,80 thay vì thiết kế chảy đầy 100% tiết diện?",
        "opts": [
          "Vì nước thải không thể chảy được trong ống tròn khi mực nước vượt quá nửa ống",
          "Để giảm vận tốc dòng chảy xuống dưới 0,3 m/s cho cát lắng ngay trong lòng cống",
          "Để chừa khoảng không gian thông gió tự nhiên phía đỉnh cống, hạn chế tích tụ khí độc H₂S ăn mòn bê tông và dự phòng lưu lượng đỉnh/nước thấm nhập",
          "Vì vật liệu ống bê tông sẽ nổ tức thì nếu độ đầy vượt 0,80 ở áp suất khí quyển"
        ],
        "ans": 2,
        "exp": "TCVN 7957:2023 giới hạn độ đầy thiết kế h/D tối đa trong khoảng 0,60–0,80 (tùy đường kính cống) để duy trì khoảng không thông khí phía đỉnh ống — giúp thoát khí H₂S/CH₄, giảm ăn mòn sinh hóa vòm cống và tạo dung tích dự phòng an toàn khi gặp lưu lượng giờ cao điểm hoặc nước mưa thấm nhập."
      }
    },
    {
      "id": "Q139",
      "tier": "t1",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Why does anaerobic biological treatment (such as a UASB reactor or anaerobic digester) generate roughly 5–10× LESS excess waste sludge per kg COD removed than aerobic activated sludge?",
        "opts": [
          "Because anaerobic bacteria dissolve all inorganic grit into pure water",
          "Because most substrate chemical energy stays conserved in methane gas (CH₄) instead of ATP synthesis, yielding very low biomass growth (Y ≈ 0.04–0.10 vs. aerobic 0.40–0.60 g VSS/g COD)",
          "Because anaerobic reactors run at 95 °C, which incinerates new bacterial cells continuously",
          "Because anaerobic microbes do not reproduce and rely entirely on daily external seed dosing"
        ],
        "ans": 1,
        "exp": "Aerobic respiration releases large free energy per mole of COD oxidized, allowing heterotrophs to convert ~40–60% of COD into new cells (Y ≈ 0.40–0.60 g VSS/g COD). In anaerobic methanogenesis, ~85–90% of removed COD energy exits as combustible CH₄ gas, leaving very little ATP for cell synthesis (Y ≈ 0.04–0.10 g VSS/g COD) — slashing sludge dewatering costs."
      },
      "vi": {
        "q": "Vì sao xử lý sinh học kỵ khí (như bể UASB hay bể phân hủy kỵ khí) phát sinh lượng bùn dư thấp hơn gấp 5–10 lần trên mỗi kg COD xử lý so với bể bùn hoạt tính hiếu khí?",
        "opts": [
          "Vì vi khuẩn kỵ khí hòa tan hoàn toàn cát vô cơ thành nước tinh khiết",
          "Vì phần lớn năng lượng hóa học của cơ chất được chuyển thành khí metan (CH₄) thay vì tổng hợp ATP tạo tế bào mới, nên hệ số sinh khối cực thấp (Y ≈ 0,04–0,10 so với hiếu khí 0,40–0,60 g VSS/g COD)",
          "Vì bể kỵ khí vận hành ở 95 °C nên tự thiêu hủy liên tục tế bào vi sinh mới sinh",
          "Vì vi khuẩn kỵ khí không tự sinh sản mà hoàn toàn dựa vào bùn giống châm hàng ngày"
        ],
        "ans": 1,
        "exp": "Hô hấp hiếu khí giải phóng năng lượng rất lớn nên vi khuẩn dị dưỡng chuyển hóa tới 40–60% COD thành sinh khối mới (Y ≈ 0,40–0,60 g VSS/g COD). Ngược lại, trong quá trình kỵ khí, 85–90% năng lượng COD thoát ra dưới dạng khí sinh học CH₄, chỉ còn rất ít năng lượng tạo tế bào mới (Y ≈ 0,04–0,10), giúp giảm mạnh chi phí xử lý bùn."
      }
    },
    {
      "id": "Q140",
      "tier": "t1",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "How does low-pressure UV-C disinfection (254 nm) inactivate pathogens compared to chlorination, and what key operational limitation must engineers account for in a reclaimed-water distribution network?",
        "opts": [
          "UV-C boils bacteria locally and leaves a 24-hour glowing sterilization residual in downstream pipes",
          "UV-C oxidizes ammonia into nitrate and raises effluent salinity significantly",
          "UV-C precipitates heavy metals out of solution, eliminating the need for tertiary filtration",
          "UV-C damages microbial DNA/RNA (thymine dimerization) without forming chlorinated DBPs, but leaves NO disinfectant residual in pipes so secondary chlorination is still needed for reuse distribution"
        ],
        "ans": 3,
        "exp": "At 254 nm, UV-C penetrates cell walls and fuses adjacent DNA/RNA thymine bases, blocking reproduction without adding chemicals or forming trihalomethanes (THMs). However, UV provides zero lasting residual after the reactor — so reclaimed water piped to parks or cooling towers still receives a small chlorine/chloramine residual to prevent biofilm regrowth."
      },
      "vi": {
        "q": "Đèn khử trùng UV-C bước sóng 254 nm tiêu diệt mầm bệnh theo cơ chế nào so với Clo, và đâu là hạn chế vận hành quan trọng mà kỹ sư phải lưu ý khi cấp nước tái sử dụng vào mạng lưới đường ống?",
        "opts": [
          "UV-C đun sôi cục bộ vi khuẩn và để lại dư lượng diệt khuẩn kéo dài 24 giờ trong đường ống",
          "UV-C oxy hóa amoni thành nitrat và làm tăng mạnh độ mặn đầu ra",
          "UV-C kết tủa kim loại nặng khỏi nước nên có thể bỏ hoàn toàn cụm lọc bậc ba",
          "UV-C phá hủy DNA/RNA vi sinh (tạo dimer thymine) mà không sinh sản phẩm phụ clo hóa (DBP), nhưng KHÔNG để lại dư lượng khử trùng trong đường ống nên mạng cấp nước tái sử dụng vẫn phải châm thêm ít Clo/Chloramine"
        ],
        "ans": 3,
        "exp": "Tia UV-C (254 nm) xuyên qua màng tế bào làm biến dạng chuỗi DNA/RNA khiến vi sinh vật mất khả năng nhân đôi mà không phát sinh chất phụ THM độc hại. Tuy nhiên, UV không duy trì tác dụng bảo vệ sau khi rời buồng đèn — nên mạng đường ống tái sử dụng vẫn cần châm bổ sung dư lượng Clo nhẹ để chống tái nhiễm màng sinh học."
      }
    },
    {
      "id": "Q141",
      "tier": "t2",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "An operator feeds 41.7 lbs/day of pure chlorine gas into a wastewater effluent flow of 1.25 MGD. Using the standard 8.34 lbs/gal conversion factor, what is the applied chlorine dosage in mg/L?",
        "opts": [
          "2.0 mg/L",
          "4.0 mg/L",
          "5.0 mg/L",
          "33.4 mg/L"
        ],
        "ans": 1,
        "exp": "Rearrange the Davidson Pie loading equation: Load (lbs/d) = Flow (MGD) × Dose (mg/L) × 8.34 ⇒ Dose = Load / (Flow × 8.34) = 41.7 / (1.25 × 8.34) = 41.7 / 10.425 = 4.0 mg/L. (Exam trap: forgetting 8.34 gives 33.4 mg/L!)"
      },
      "vi": {
        "q": "Một trạm xử lý (dùng hệ đơn vị Mỹ) châm 41,7 lbs/ngày khí Clo tinh khiết vào lưu lượng nước thải đầu ra 1,25 MGD. Áp dụng hằng số quy đổi chuẩn 8,34 lbs/gal, liều lượng Clo đang châm (mg/L) là bao nhiêu?",
        "opts": [
          "2,0 mg/L",
          "4,0 mg/L",
          "5,0 mg/L",
          "33,4 mg/L"
        ],
        "ans": 1,
        "exp": "Từ công thức tải lượng chuẩn Load (lbs/ngày) = Q (MGD) × C (mg/L) × 8,34 ⇒ C = 41,7 / (1,25 × 8,34) = 41,7 / 10,425 = 4,0 mg/L. (Bẫy thi kinh điển: quên chia hệ số 8,34 sẽ ra sai 33,4 mg/L!)"
      }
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
          "630 kg/day",
          "756 kg/day",
          "1,512 kg/day"
        ],
        "ans": 3,
        "exp": "First convert hourly flow to daily flow: Q = 180 m³/h × 24 h/d = 4,320 m³/d. Then apply the SI mass-loading formula (1 mg/L = 1 g/m³): Load = (4,320 m³/d × 350 g/m³) / 1,000 g/kg = 1,512 kg COD/day. (Trap: forgetting × 24 h/d gives 63 kg/h, not kg/day!)"
      },
      "vi": {
        "q": "Một tuyến nước thải công nghiệp chảy liên tục 24 giờ/ngày với lưu lượng 180 m³/h và nồng độ COD trung bình 350 mg/L. Tải lượng khối lượng COD hàng ngày (kg/ngày) bằng bao nhiêu?",
        "opts": [
          "63 kg/ngày",
          "630 kg/ngày",
          "756 kg/ngày",
          "1.512 kg/ngày"
        ],
        "ans": 3,
        "exp": "Bước 1 đổi lưu lượng giờ sang ngày: Q = 180 × 24 = 4.320 m³/ngày. Bước 2 tính tải lượng SI (1 mg/L = 1 g/m³): L = (4.320 × 350) / 1.000 = 1.512 kg COD/ngày. (Bẫy thường gặp: quên nhân 24 giờ sẽ ra 63 kg/h thay vì kg/ngày!)"
      }
    },
    {
      "id": "Q143",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A 2.4 MGD plant disinfects effluent at 5.0 mg/L Cl₂ using commercial 12.5% (by weight) liquid sodium hypochlorite bleach having Specific Gravity SG = 1.20. How many gallons/day of bleach must be pumped?",
        "opts": [
          "80.0 gal/day",
          "96.0 gal/day",
          "100.1 gal/day",
          "120.0 gal/day"
        ],
        "ans": 0,
        "exp": "Step 1 — Pure Cl₂ needed: 2.4 MGD × 5.0 mg/L × 8.34 = 100.08 lbs Cl₂/day. Step 2 — Active Cl₂ per gallon of heavy bleach: 8.34 lb/gal × 1.20 (SG) × 0.125 = 1.251 lbs Cl₂/gal. Step 3 — Bleach volume: 100.08 / 1.251 = 80.0 gal/day. (Grade 2 trap: ignoring SG = 1.20 yields 96.0 gal/day — a 20% overdose!)"
      },
      "vi": {
        "q": "Một trạm công suất 2,4 MGD khử trùng ở liều 5,0 mg/L Cl₂ bằng dung dịch Javen NaOCl thương mại 12,5% (theo khối lượng) có tỷ trọng SG = 1,20. Cần bơm bao nhiêu gallon/ngày dung dịch Javen?",
        "opts": [
          "80,0 gal/ngày",
          "96,0 gal/ngày",
          "100,1 gal/ngày",
          "120,0 gal/ngày"
        ],
        "ans": 0,
        "exp": "Bước 1 — Lượng Cl₂ tinh khiết: 2,4 × 5,0 × 8,34 = 100,08 lbs/ngày. Bước 2 — Lượng Cl₂ hoạt tính trong 1 gallon Javen: 8,34 × 1,20 (SG) × 0,125 = 1,251 lbs Cl₂/gal. Bước 3 — Lưu lượng Javen: 100,08 / 1,251 = 80,0 gal/ngày. (Bẫy thi vận hành: bỏ quên tỷ trọng SG = 1,20 sẽ tính ra 96,0 gal/ngày, gây châm dư 20%!)"
      }
    },
    {
      "id": "Q144",
      "tier": "t2",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A standard 150-lb chlorine gas cylinder has a maximum safe withdrawal rate of ~40 lbs/day at 20 °C (68 °F). If a plant requires 100 lbs/day of chlorine gas, what is the minimum number of 150-lb cylinders that must be manifolded online simultaneously, and why?",
        "opts": [
          "1 cylinder, because a single cylinder holds 150 lbs which exceeds 100 lbs/day",
          "2 cylinders, because 40 lbs/day is only a winter guideline",
          "3 cylinders, because drawing > 40 lbs/day per cylinder causes evaporative cooling, frosting, pressure collapse, and chlorinator failure",
          "5 cylinders, because chlorine cylinders may never be withdrawn faster than 20 lbs/day"
        ],
        "ans": 2,
        "exp": "Required online cylinders = 100 lbs/day ÷ 40 lbs/day per cylinder = 2.5 ⇒ round UP to 3 cylinders manifolded in service. Drawing gaseous Cl₂ too fast from liquid chlorine steals latent heat of vaporization, frosting the cylinder and dropping vapor pressure until the vacuum regulator starves."
      },
      "vi": {
        "q": "Một bình khí Clo tiêu chuẩn loại 150 lb (~68 kg) có tốc độ xả khí an toàn tối đa khoảng 40 lbs/ngày (~18 kg/ngày) ở 20 °C. Nếu trạm cần 100 lbs/ngày khí Clo, phải đấu song song ít nhất bao nhiêu bình đang cấp đồng thời và vì sao?",
        "opts": [
          "1 bình, vì sức chứa 1 bình là 150 lb lớn hơn nhu cầu 100 lbs/ngày",
          "2 bình, vì giới hạn 40 lbs/ngày chỉ áp dụng vào mùa đông",
          "3 bình, vì xả vượt 40 lbs/ngày mỗi bình sẽ gây thu nhiệt hóa hơi mạnh làm đóng băng vỏ bình, tụt áp suất và nghẽn bộ điều áp Clo",
          "5 bình, vì mỗi bình Clo không bao giờ được xả quá 20 lbs/ngày"
        ],
        "ans": 2,
        "exp": "Số bình cấp đồng thời = 100 / 40 = 2,5 ⇒ làm tròn LÊN tối thiểu 3 bình đấu chung ống góp. Rút khí Clo quá nhanh làm Clo lỏng bay hơi thu nhiệt mạnh, gây đóng tuyết thân bình, tụt áp suất hơi và làm gián đoạn hệ thống định lượng khử trùng."
      }
    },
    {
      "id": "Q145",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular primary clarifier has a diameter D = 20 m and side-water depth H = 4.0 m. If it receives a steady flow Q = 15,080 m³/d, what is its Hydraulic Retention Time (HRT)?",
        "opts": [
          "1.0 hour",
          "2.0 hours",
          "4.0 hours",
          "8.0 hours"
        ],
        "ans": 1,
        "exp": "Surface area A = (π/4) × D² = 0.7854 × 20² = 314.16 m². Volume V = A × H = 314.16 × 4.0 = 1,256.6 m³. Hourly flow Q_h = 15,080 / 24 = 628.3 m³/h. Therefore HRT = V / Q_h = 1,256.6 / 628.3 = 2.0 hours — right in the ideal 1.5–2.5 h primary clarifier window."
      },
      "vi": {
        "q": "Một bể lắng sơ cấp hình tròn có đường kính D = 20 m và chiều cao cột nước H = 4,0 m, tiếp nhận lưu lượng ổn định Q = 15.080 m³/ngày. Thời gian lưu nước (HRT) của bể bằng bao nhiêu?",
        "opts": [
          "1,0 giờ",
          "2,0 giờ",
          "4,0 giờ",
          "8,0 giờ"
        ],
        "ans": 1,
        "exp": "Diện tích bề mặt A = 0,7854 × 20² = 314,16 m². Thể tích bể V = 314,16 × 4,0 = 1.256,6 m³. Lưu lượng giờ Q_h = 15.080 / 24 = 628,3 m³/h ⇒ HRT = 1.256,6 / 628,3 = 2,0 giờ (nằm đúng dải thiết kế lý tưởng 1,5–2,5 giờ của bể lắng sơ cấp)."
      }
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
          "900 gpd/ft²",
          "1,500 gpd/ft²",
          "600 gpd/ft²"
        ],
        "ans": 3,
        "exp": "Clarifier area A = 100 × 25 = 2,500 ft². CRITICAL EXAM RULE: Surface Overflow Rate uses ONLY the upward effluent flow Q (1,500,000 gpd) — NEVER Q + Q_r — because RAS exits through the bottom hopper, not over the top weir! SOR = 1,500,000 / 2,500 = 600 gpd/ft². (By contrast, Solids Loading Rate DOES use Q + Q_r.)"
      },
      "vi": {
        "q": "Một bể lắng thứ cấp hình chữ nhật (dài L = 100 ft, rộng W = 25 ft) tiếp nhận lưu lượng nước thải đầu vào Q = 1,50 MGD và bơm tuần hoàn bùn đáy RAS với Q_r = 0,75 MGD về bể hiếu khí. Tải trọng thủy lực bề mặt (SOR) đúng bằng bao nhiêu gpd/ft²?",
        "opts": [
          "300 gpd/ft²",
          "900 gpd/ft²",
          "1.500 gpd/ft²",
          "600 gpd/ft²"
        ],
        "ans": 3,
        "exp": "Diện tích bể A = 100 × 25 = 2.500 ft². QUY TẮC THI QUAN TRỌNG: Tải trọng bề mặt SOR chỉ tính theo lưu lượng nước tràn lên máng thu Q (1.500.000 gpd), TUYỆT ĐỐI KHÔNG cộng Q_r vì bùn RAS được rút ở đáy bể! Do đó SOR = 1.500.000 / 2.500 = 600 gpd/ft². (Chỉ khi tính tải trọng rắn SLR mới dùng Q + Q_r.)"
      }
    },
    {
      "id": "Q147",
      "tier": "t2",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier receives Q = 13,823 m³/d and uses an inboard DOUBLE-SIDED V-notch effluent launder with centerline diameter D_L = 22 m (water overflows both the inner and outer weir edges). What is the Weir Overflow Rate (WOR)?",
        "opts": [
          "100 m³/m·d",
          "200 m³/m·d",
          "314 m³/m·d",
          "628 m³/m·d"
        ],
        "ans": 0,
        "exp": "Because the inboard launder overflows on BOTH sides, total effective weir length is twice the circumference: L_weir = 2 × π × 22 = 138.23 m. Therefore WOR = 13,823 / 138.23 = 100.0 m³/m·d (well below the 125–250 m³/m·d guideline to prevent updraft scour of light floc). Forgetting the factor of 2 gives the trap answer 200 m³/m·d."
      },
      "vi": {
        "q": "Một bể lắng thứ cấp tròn nhận lưu lượng Q = 13.823 m³/ngày, lắp máng thu nước tràn răng cưa HAI MẶT đặt lùi vào trong với đường kính tim máng D_L = 22 m (nước tràn qua cả mép trong và mép ngoài máng). Tải trọng máng tràn (WOR) bằng bao nhiêu?",
        "opts": [
          "100 m³/m·ngày",
          "200 m³/m·ngày",
          "314 m³/m·ngày",
          "628 m³/m·ngày"
        ],
        "ans": 0,
        "exp": "Do máng thu nước tràn đồng thời cả hai mép trong và ngoài, tổng chiều dài mép tràn hiệu dụng gấp đôi chu vi: L = 2 × π × 22 = 138,23 m. Suy ra WOR = 13.823 / 138,23 = 100,0 m³/m·ngày (thấp hơn ngưỡng 125–250 m³/m·ngày nên hạn chế dòng kéo ngược cuốn bùn). Quên nhân 2 sẽ rơi vào bẫy 200 m³/m·ngày."
      }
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
          "TS = 5.0% and VS = 72.0%",
          "TS = 7.2% and VS = 50.0%"
        ],
        "ans": 2,
        "exp": "Wet sample mass = 92.00 − 42.00 = 50.00 g. Dry total solids = 44.50 − 42.00 = 2.50 g ⇒ % TS = (2.50 / 50.00) × 100% = 5.0%. Volatile solids burned off at 550 °C = 44.50 − 42.70 = 1.80 g ⇒ % VS = (1.80 / 2.50) × 100% = 72.0% (the remaining 0.70 g or 28.0% is inert fixed ash)."
      },
      "vi": {
        "q": "Trong thí nghiệm phân tích bùn: chén sứ khô cân nặng 42,00 g; chén + bùn ướt nặng 92,00 g; sau sấy khô 105 °C nặng 44,50 g; sau nung lò 550 °C còn 42,70 g. Hàm lượng chất rắn tổng (% TS) và chất rắn bay hơi (% VS trên TS) lần lượt là bao nhiêu?",
        "opts": [
          "TS = 2,5% và VS = 28,0%",
          "TS = 5,0% và VS = 28,0%",
          "TS = 5,0% và VS = 72,0%",
          "TS = 7,2% và VS = 50,0%"
        ],
        "ans": 2,
        "exp": "Khối lượng mẫu bùn ướt = 92,00 − 42,00 = 50,00 g. Chất rắn khô TS = 44,50 − 42,00 = 2,50 g ⇒ % TS = (2,50 / 50,00) × 100% = 5,0%. Phần chất hữu cơ bay hơi ở 550 °C = 44,50 − 42,70 = 1,80 g ⇒ % VS = (1,80 / 2,50) × 100% = 72,0% (còn lại 0,70 g tương ứng 28,0% là tro vô cơ)."
      }
    },
    {
      "id": "Q149",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin runs at MLSS = 5,000 mg/L and its undiluted SV₃₀ hits 950 mL/L (severe compaction interference). The operator runs a Diluted SVI (DSVI) test using 200 mL mixed liquor + 800 mL secondary effluent (1:5 dilution), and the diluted SV₃₀ settles to 240 mL/L. What is the true DSVI?",
        "opts": [
          "240 mL/g — revealing true filamentous bulking that undiluted SVI (190 mL/g) masked",
          "48 mL/g — proving the sludge is super dense and healthy",
          "190 mL/g — dilution never changes SVI results",
          "1,200 mL/g — because you multiply 240 by 5 without dividing by MLSS"
        ],
        "ans": 0,
        "exp": "With a 1:5 dilution (200 mL / 1,000 mL), diluted MLSS = 5,000 / 5 = 1,000 mg/L = 1.0 g/L. Because diluted SV₃₀ = 240 mL/L is valid (≤ 250 mL/L), DSVI = 240 / 1.0 = 240 mL/g (equivalently 240 × 5 / 5.0 = 240 mL/g). At 5,000 mg/L, undiluted SVI is physically capped at ≤ 200 mL/g and hides severe bulking!"
      },
      "vi": {
        "q": "Bể hiếu khí chạy MLSS = 5.000 mg/L có chỉ số SV₃₀ không pha loãng lên tới 950 mL/L (bị nghẽn thành ống đong). Kỹ sư làm phép đo SVI pha loãng (DSVI) tỷ lệ 1:5 (200 mL bùn + 800 mL nước trong sau lắng), đọc được SV₃₀ sau pha loãng là 240 mL/L. Giá trị DSVI thực tế bằng bao nhiêu?",
        "opts": [
          "240 mL/g — phơi bày tình trạng bùn nổi dạng sợi nặng mà SVI thô (190 mL/g) đã che giấu",
          "48 mL/g — chứng tỏ bùn rất đặc và lắng cực tốt",
          "190 mL/g — pha loãng không bao giờ làm thay đổi chỉ số SVI",
          "1.200 mL/g — vì lấy 240 nhân hệ số pha loãng 5 mà không chia MLSS"
        ],
        "ans": 0,
        "exp": "Khi pha loãng 1:5 (200 mL bùn trong 1.000 mL), MLSS pha loãng = 5.000 / 5 = 1.000 mg/L = 1,0 g/L. Do SV₃₀ pha loãng = 240 mL/L đạt chuẩn (≤ 250 mL/L), ta có DSVI = 240 / 1,0 = 240 mL/g (tức 240 × 5 / 5,0). Ở MLSS 5.000 mg/L, SVI không pha loãng bị trần vật lý ≤ 200 mL/g nên che lấp hiện tượng bulking nặng!"
      }
    },
    {
      "id": "Q150",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A municipal plant receives average influent flow Q = 4,800 m³/d and the operator sets the Return Activated Sludge (RAS) recycle ratio to 60% of Q. What is the required RAS pumping rate in m³/h, and what happens if RAS is blindly cranked up to 150% Q?",
        "opts": [
          "2,880 m³/h; higher RAS always creates thicker return sludge",
          "80 m³/h; higher RAS decreases the solids loading rate on the secondary clarifier",
          "200 m³/h; higher RAS stops all nitrification instantly",
          "120 m³/h (2,880 m³/d); excessive RAS dilutes return sludge, increases clarifier solids loading & turbulence, and risks washing out the sludge blanket"
        ],
        "ans": 3,
        "exp": "Daily RAS flow Q_r = 0.60 × 4,800 = 2,880 m³/d. Convert to hourly pumping rate: 2,880 / 24 = 120.0 m³/h. Pushing RAS blindly to 150% Q pulls thinner sludge through the hopper, raises total clarifier solids flux (Q + Q_r)·MLSS / A, and can scour solids over the weir."
      },
      "vi": {
        "q": "Một nhà máy có lưu lượng đầu vào trung bình Q = 4.800 m³/ngày, nhân viên vận hành cài tỷ lệ bơm tuần hoàn bùn hoạt tính (RAS) bằng 60% Q. Lưu lượng bơm RAS cần cài đặt theo giờ (m³/h) là bao nhiêu và chuyện gì xảy ra nếu vặn RAS quá cao lên 150% Q?",
        "opts": [
          "2.880 m³/h; tăng RAS càng cao thì bùn hoàn lưu càng đặc",
          "80 m³/h; tăng RAS giúp giảm tải trọng chất rắn lên bể lắng thứ cấp",
          "200 m³/h; tăng RAS làm ngừng hoàn toàn quá trình nitrat hóa ngay lập tức",
          "120 m³/h (2.880 m³/ngày); tăng RAS quá mức làm loãng bùn đáy, tăng tải trọng rắn & xáo trộn thủy lực bể lắng, dễ kéo cuốn bùn ra ngoài"
        ],
        "ans": 3,
        "exp": "Lưu lượng RAS ngày Q_r = 0,60 × 4.800 = 2.880 m³/ngày ⇒ lưu lượng bơm giờ = 2.880 / 24 = 120,0 m³/h. Nếu đẩy RAS bừa bãi lên 150% Q sẽ hút lẫn nước làm loãng bùn hoàn lưu, đẩy tải trọng chất rắn (Q + Q_r)·MLSS/A vượt ngưỡng và gây cuốn trôi bùn qua máng tràn."
      }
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
          "9.0 metric tons/day",
          "2.16 metric tons/day",
          "36.0 metric tons/day"
        ],
        "ans": 1,
        "exp": "Wet cake mass = Dry Solids Mass ÷ Dry Solids Fraction = 1,800 kg DS/d ÷ 0.20 = 9,000 kg/d = 9.0 metric tons/day (consisting of 1.8 t dry solids + 7.2 t trapped water). Classic operator trap: multiplying 1,800 × 0.20 instead of dividing by 0.20!"
      },
      "vi": {
        "q": "Một trạm xử lý phát sinh 1.800 kg chất rắn khô (DS)/ngày và dùng máy ép bùn băng tải ép đạt độ khô bánh bùn 20% (độ ẩm 80%). Mỗi ngày xe tải phải chở đi bao nhiêu tấn bánh bùn ƯỚT?",
        "opts": [
          "3,6 tấn/ngày",
          "9,0 tấn/ngày",
          "2,16 tấn/ngày",
          "36,0 tấn/ngày"
        ],
        "ans": 1,
        "exp": "Khối lượng bùn ướt = Khối lượng chất rắn khô ÷ Độ khô = 1.800 / 0,20 = 9.000 kg/ngày = 9,0 tấn/ngày (gồm 1,8 tấn chất khô + 7,2 tấn nước ngậm trong bánh bùn). Bẫy tính toán phổ biến là nhân 1.800 × 0,20 thay vì chia cho 0,20!"
      }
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
          "72% wire-to-water efficiency and $72.00/day (600 kWh/day)",
          "72% wire-to-water efficiency and $30.00/day (250 kWh/day)"
        ],
        "ans": 2,
        "exp": "Wire-to-water efficiency is the product (not average!) of efficiencies: η_w2w = 0.80 × 0.90 = 0.72 = 72%. Daily electrical energy = 25.0 kW × 24 h/d = 600 kWh/day. Daily electricity cost = 600 kWh/d × $0.12/kWh = $72.00/day (over $26,280/year!)."
      },
      "vi": {
        "q": "Một bơm nâng nước thải có hiệu suất thủy lực bơm η_p = 80% và hiệu suất động cơ η_m = 90%. Nếu động cơ tiêu thụ 25,0 kW điện liên tục 24 giờ/ngày với đơn giá điện $0,12/kWh, hiệu suất tổng (wire-to-water) và chi phí điện mỗi ngày là bao nhiêu?",
        "opts": [
          "Hiệu suất tổng 85% và $36,00/ngày",
          "Hiệu suất tổng 170% và $60,00/ngày",
          "Hiệu suất tổng 72% và $72,00/ngày (600 kWh/ngày)",
          "Hiệu suất tổng 72% và $30,00/ngày (250 kWh/ngày)"
        ],
        "ans": 2,
        "exp": "Hiệu suất tổng từ dây điện tới nước là TÍCH (không phải trung bình cộng) các hiệu suất thành phần: η_tổng = 0,80 × 0,90 = 0,72 (72%). Điện năng tiêu thụ mỗi ngày = 25,0 kW × 24 h = 600 kWh/ngày ⇒ Chi phí điện = 600 × $0,12 = $72,00/ngày (hơn $26.280/năm!)."
      }
    },
    {
      "id": "Q153",
      "tier": "t2",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "Under OSHA 29 CFR 1910.146 permit-required confined space entry rules for sewer wet wells and digester galleries, what is the maximum safe combustible gas threshold (% LEL) and mandatory atmospheric testing sequence?",
        "opts": [
          "< 10% LEL, testing strictly in the order: 1. Oxygen (O₂) → 2. Combustible gases (% LEL) → 3. Toxic gases (H₂S, CO) at top, middle, and bottom elevations",
          "< 50% LEL, testing Toxic gases first and Oxygen last at the manhole rim only",
          "< 25% LEL, testing Combustible gases first because methane is heavier than air",
          "< 100% LEL, since gases cannot ignite until reaching 100% LEL"
        ],
        "ans": 0,
        "exp": "OSHA mandates < 10% LEL (10× safety margin below explosion) and testing in exact order: (1) O₂ first (19.5–23.5%), because catalytic-bead LEL sensors fail and read falsely low in O₂-deficient air; (2) % LEL; (3) Toxics (H₂S < 10 ppm alarm, CO < 25 ppm). Always stratify top (CH₄ floats), middle (CO), and bottom (H₂S sinks, SG ≈ 1.19)."
      },
      "vi": {
        "q": "Theo quy định an toàn không gian hạn chế (OSHA 29 CFR 1910.146) khi xuống hầm bơm nước thải hoặc hành lang bể phân hủy bùn, ngưỡng khí dễ cháy nổ tối đa cho phép (% LEL) và thứ tự đo khí bắt buộc bằng máy đo 4 khí là gì?",
        "opts": [
          "< 10% LEL, đo đúng thứ tự: 1. Oxy (O₂) → 2. Khí cháy nổ (% LEL) → 3. Khí độc (H₂S, CO) ở cả 3 tầng trên, giữa và đáy hầm",
          "< 50% LEL, đo khí độc trước rồi mới đo Oxy tại miệng hố ga",
          "< 25% LEL, đo khí cháy nổ trước vì khí metan nặng hơn không khí",
          "< 100% LEL, vì khí chỉ cháy nổ khi vượt quá 100% LEL"
        ],
        "ans": 0,
        "exp": "Ngưỡng an toàn khí cháy nổ bắt buộc < 10% LEL (hệ số an toàn 10 lần). Phải kiểm tra đúng thứ tự: (1) O₂ (19,5–23,5%) trước vì cảm biến xúc tác đo LEL sẽ báo sai cực thấp nếu thiếu oxy; (2) % LEL; (3) Khí độc (H₂S < 10 ppm, CO < 25 ppm), thả dây đo đủ 3 tầng do CH₄ nhẹ nổi trên còn H₂S nặng (tỷ trọng ~1,19) chìm sát đáy."
      }
    },
    {
      "id": "Q154",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "During the final 10 minutes of the DECANT phase in an SBR (TWL = 5.0 m, BWL = 3.5 m), an operator observes cloudy effluent and dark floc being pulled into the floating decanter. What is the direct operational cause and immediate corrective action?",
        "opts": [
          "Influent valves are leaking; immediately turn aeration blowers ON during Decant to push floc down",
          "The decanter is too high; lower BWL by 1.0 m to increase VER and discharge faster",
          "The settled sludge blanket rose into the decant safety zone (high SVI/MLSS or short Settle time); immediately stop/shorten decant depth, check SV₃₀ & blanket depth, increase WAS wasting, and extend Settle time",
          "Nitrification is too complete; stop all WAS wasting to build higher MLSS"
        ],
        "ans": 2,
        "exp": "SBR decanters rely on a ≥ 0.4–0.6 m clear-water buffer above the settled sludge blanket at BWL. When MLSS creeps too high, SVI rises (> 160–180 mL/g), or Settle time is too short, the sludge interface reaches the decanter weir late in Decant. Never run aeration during Decant — instead check blanket depth, waste excess WAS, and extend Settle or trim VER temporarily."
      },
      "vi": {
        "q": "Trong 10 phút cuối của pha RÚT NƯỚC (Decant) ở bể SBR (mực cao TWL = 5,0 m, mực thấp BWL = 3,5 m), người vận hành thấy nước đầu ra đục hẳn và bông bùn đen bị kéo vào máng thu nước nổi (decanter). Nguyên nhân trực tiếp và thao tác xử lý ngay là gì?",
        "opts": [
          "Van nước vào bị hở; lập tức bật máy thổi khí ngay trong pha Decant để đẩy bùn xuống",
          "Máng decanter đặt quá cao; hạ sâu BWL thêm 1,0 m để tăng VER và xả nước nhanh hơn",
          "Mặt lớp bùn lắng dâng chạm vùng đệm hút nước (do MLSS/SVI tăng cao hoặc pha Settle quá ngắn); cần giới hạn mực rút sớm, kiểm tra SV₃₀ & chiều cao lớp bùn, tăng xả bùn dư WAS và kéo dài pha lắng Settle",
          "Quá trình nitrat hóa quá triệt để; cần ngừng hoàn toàn xả bùn WAS để tăng MLSS lên cao hơn"
        ],
        "ans": 2,
        "exp": "Máng decanter bể SBR cần lớp đệm nước trong an toàn tối thiểu 0,4–0,6 m phía trên mặt bùn ở mực BWL. Khi MLSS tích tụ quá cao, bùn khó lắng (SVI > 160–180 mL/g) hoặc thời gian lắng Settle quá ngắn, mặt bùn sẽ dâng vào vùng hút ở cuối pha Decant. Tuyệt đối không bật sục khí khi đang rút nước — phải kiểm tra lớp bùn, tăng xả WAS và nới thêm pha Settle hoặc giảm tạm VER."
      }
    },
    {
      "id": "Q155",
      "tier": "t2",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An SBR basin runs 4 identical cycles per day (6.0 hours total per cycle) with Fill = 1.5 h, React = 2.5 h, Settle = 1.0 h, and Decant = 0.75 h. How long is the IDLE phase per cycle, and what routine task is commonly performed during Idle (or end of Settle)?",
        "opts": [
          "60 minutes; dosing raw influent sewage at peak flow",
          "45 minutes; backwashing the fine-bubble diffusers with sulfuric acid",
          "30 minutes; draining the entire tank completely dry",
          "15 minutes (0.25 h); pumping concentrated settled Waste Activated Sludge (WAS) to sludge thickening/digestion"
        ],
        "ans": 3,
        "exp": "Total cycle = 24 h / 4 cycles = 6.0 h. Sum of active phases = 1.5 + 2.5 + 1.0 + 0.75 = 5.75 h ⇒ Idle = 6.0 − 5.75 = 0.25 h = 15 minutes. Wasting WAS during Idle (or late Settle/Decant) draws settled sludge at 2–3× higher concentration than mixed liquor, minimizing water volume sent to thickeners."
      },
      "vi": {
        "q": "Một bể SBR vận hành 4 chu kỳ giống nhau mỗi ngày (tổng 6,0 giờ/chu kỳ) gồm: Nạp nước (Fill) = 1,5 h, Phản ứng (React) = 2,5 h, Lắng (Settle) = 1,0 h và Rút nước (Decant) = 0,75 h. Pha NGHỈ (Idle) kéo dài bao lâu mỗi chu kỳ và công việc vận hành thường làm trong pha này (hoặc cuối pha lắng) là gì?",
        "opts": [
          "60 phút; bơm nạp nước thải thô ở lưu lượng đỉnh",
          "45 phút; rửa ngược đĩa thổi khí tinh bằng axit sunfuric",
          "30 phút; xả cạn khô hoàn toàn toàn bộ bể",
          "15 phút (0,25 h); bơm xả bùn dư (WAS) đã lắng đặc dưới đáy bể sang công đoạn nén/xử lý bùn"
        ],
        "ans": 3,
        "exp": "Tổng thời gian 1 chu kỳ = 24 / 4 = 6,0 giờ. Tổng 4 pha chính = 1,5 + 2,5 + 1,0 + 0,75 = 5,75 giờ ⇒ Pha Idle = 6,0 − 5,75 = 0,25 giờ = 15 phút. Bơm xả bùn dư WAS vào pha Idle (hoặc cuối Settle/Decant) giúp thu được bùn đặc hơn 2–3 lần so với hỗn hợp MLSS, tiết kiệm dung tích bể nén và máy ép bùn."
      }
    },
    {
      "id": "Q156",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Lab results from a mesophilic anaerobic digester (35 °C) show Volatile Acids (VA) = 1,260 mg/L (as acetic acid) and Total Alkalinity (Alk) = 2,800 mg/L (as CaCO₃), while pH still reads 6.9. What is the VA/Alk ratio and what does it signal?",
        "opts": [
          "VA/Alk = 0.15 — normal, rock-steady methanogenesis; increase raw sludge feed by 25%",
          "VA/Alk = 0.45 — warning of rapid VFA buildup & imminent souring before pH crashes; cut raw sludge feed, check heating/mixing, and supplement alkalinity",
          "VA/Alk = 2.22 — severe caustic overdose; inject hydrochloric acid immediately",
          "VA/Alk = 0.45 — harmless because digesters stay healthy until pH drops below 5.5"
        ],
        "ans": 1,
        "exp": "VA / Alk = 1,260 / 2,800 = 0.45. Healthy mesophilic digesters run at VA/Alk = 0.10–0.25 (Alk 2,500–4,000 mg/L). Once VA/Alk climbs past 0.30–0.40, acidogenesis is outpacing methanogenesis; pH (6.9) looks deceptively normal only because remaining bicarbonate is temporarily absorbing acid — waiting for pH to crash triggers full digester failure."
      },
      "vi": {
        "q": "Kết quả phân tích bể phân hủy kỵ khí bùn ưa ấm (35 °C) ghi nhận Axit béo bay hơi (VA) = 1.260 mg/L (theo axit axetic) và Độ kiềm tổng (Alk) = 2.800 mg/L (theo CaCO₃), trong khi pH vẫn đo được 6,9. Tỷ lệ VA/Alk bằng bao nhiêu và báo hiệu tình trạng gì?",
        "opts": [
          "VA/Alk = 0,15 — hệ phân hủy rất khỏe mạnh; có thể tăng tải nạp bùn thô thêm 25%",
          "VA/Alk = 0,45 — cảnh báo tích tụ VFA và nguy cơ chua hóa bể trước khi pH sập; cần giảm tải nạp bùn tươi, kiểm tra gia nhiệt/khuấy trộn và bổ sung độ kiềm",
          "VA/Alk = 2,22 — bể bị quá liều xút kiềm; cần châm ngay axit HCl để trung hòa",
          "VA/Alk = 0,45 — hoàn toàn vô hại vì bể kỵ khí chỉ gặp sự cố khi pH tụt dưới 5,5"
        ],
        "ans": 1,
        "exp": "VA / Alk = 1.260 / 2.800 = 0,45. Bể phân hủy kỵ khí ổn định luôn duy trì VA/Alk ở 0,10–0,25. Khi vượt 0,30–0,40, nhóm tạo axit đang lấn át nhóm metan hóa; pH = 6,9 chỉ là 'cảm giác an toàn giả' do độ kiềm còn sót lại tạm gánh axit — nếu đợi tới lúc pH sập dưới 6,6 thì bể đã bị chua nặng rất khó cứu."
      }
    },
    {
      "id": "Q157",
      "tier": "t2",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "During a 15-minute Silt Density Index (SDI₁₅) test on UF-pretreated RO feedwater (at 30 psi through a 0.45 μm filter), initial 500 mL collection takes t_i = 21 s and final 500 mL collection after 15 min takes t_f = 30 s. What is SDI₁₅ and is the feed acceptable for spiral-wound RO membranes?",
        "opts": [
          "SDI₁₅ = 2.0 — ACCEPTABLE (meets the ≤ 3.0 target and < 5.0 OEM warranty ceiling for spiral-wound RO)",
          "SDI₁₅ = 6.0 — FAILED (exceeds the 5.0 max limit; shut down RO immediately)",
          "SDI₁₅ = 0.30 — ultra-pure deionized water",
          "SDI₁₅ = 4.67 — borderline fouling failure requiring acid CIP"
        ],
        "ans": 0,
        "exp": "Using ASTM D4189: SDI₁₅ = [1 − (t_i / t_f)] / T × 100 = [1 − (21 / 30)] / 15 × 100 = (1 − 0.70) / 15 × 100 = (0.30 / 15) × 100 = 2.00. Spiral-wound RO OEMs typically require SDI₁₅ < 5.0 maximum and ≤ 3.0 preferred (healthy UF permeate normally achieves < 2.0–2.5; a sudden jump > 3.0 signals broken UF fibers)."
      },
      "vi": {
        "q": "Trong phép đo chỉ số mật độ bùn SDI₁₅ kéo dài 15 phút cho nước cấp vào màng RO sau lọc UF (áp suất 30 psi qua màng lọc 0,45 μm), thời gian hứng 500 mL ban đầu là t_i = 21 giây và sau 15 phút là t_f = 30 giây. Giá trị SDI₁₅ bằng bao nhiêu và có đạt yêu cầu cấp vào màng RO xoắn ốc không?",
        "opts": [
          "SDI₁₅ = 2,0 — ĐẠT CHUẨN (thỏa mãn mục tiêu ≤ 3,0 và dưới ngưỡng trần bảo hành < 5,0 của hãng màng RO)",
          "SDI₁₅ = 6,0 — KHÔNG ĐẠT (vượt giới hạn tối đa 5,0; phải dừng hệ RO ngay lập tức)",
          "SDI₁₅ = 0,30 — tương đương nước siêu tinh khiết khử khoáng",
          "SDI₁₅ = 4,67 — sát ngưỡng nghẹt màng nặng, cần tẩy rửa axit CIP ngay"
        ],
        "ans": 0,
        "exp": "Theo tiêu chuẩn ASTM D4189: SDI₁₅ = [1 − (t_i / t_f)] / T × 100 = [1 − (21 / 30)] / 15 × 100 = (0,30 / 15) × 100 = 2,00. Các hãng màng RO xoắn ốc yêu cầu SDI₁₅ < 5,0 tối đa và khuyến nghị ≤ 3,0 (nước sau màng UF tốt thường đạt < 2,0–2,5; nếu SDI₁₅ vọt lên > 3,0 cần kiểm tra ngay rách sợi màng UF)."
      }
    },
    {
      "id": "Q158",
      "tier": "t2",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Why must free chlorine be completely neutralized ahead of thin-film composite (TFC) polyamide RO membranes using Sodium Metabisulfite (SMBS, Na₂S₂O₅), what practical SMBS : Cl₂ dose ratio is used, and what ORP ceiling triggers RO feed shutdown?",
        "opts": [
          "Free chlorine causes benign iron staining only; operators dose 0.5 mg SMBS per mg Cl₂ and keep ORP > 650 mV",
          "Free chlorine only damages stainless steel piping; SMBS is dosed after the RO permeate tank at ORP = 500 mV",
          "Polyamide RO membranes tolerate up to 10 mg/L free chlorine continuously without ORP monitoring",
          "Free chlorine irreversibly oxidizes polyamide bonds and destroys salt rejection; operators dose ~2.5–3.0 mg SMBS per mg Cl₂ (above 1.34 stoichiometric) and interlock feed ORP < 250–300 mV"
        ],
        "ans": 3,
        "exp": "Stoichiometrically, 1.34 mg Na₂S₂O₅ neutralizes 1.0 mg Cl₂ (Na₂S₂O₅ + 2 Cl₂ + 3 H₂O → 2 NaHSO₄ + 4 HCl), but real plants dose 2.5–3.0 mg/mg to cover dissolved oxygen side-reactions and chlorine spikes. Because polyamide TFC membranes suffer permanent oxidation damage from even 0.1 mg/L free Cl₂, online ORP interlocks automatically divert/trip RO feed above 250–300 mV."
      },
      "vi": {
        "q": "Vì sao bắt buộc phải khử sạch Clo tự do trước màng RO polyamide (TFC) bằng Sodium Metabisulfite (SMBS, Na₂S₂O₅), tỷ lệ châm thực tế SMBS : Cl₂ là bao nhiêu và ngưỡng ORP nào sẽ kích hoạt liên động dừng bơm RO?",
        "opts": [
          "Clo tự do chỉ gây ố vàng nhẹ do sắt; chỉ cần châm 0,5 mg SMBS/mg Cl₂ và giữ ORP > 650 mV",
          "Clo tự do chỉ ăn mòn ống inox; SMBS được châm sau bồn nước thành phẩm RO ở ORP = 500 mV",
          "Màng RO polyamide chịu được liên tục tới 10 mg/L Clo tự do nên không cần giám sát ORP",
          "Clo tự do oxy hóa phá hủy vĩnh viễn lớp màng polyamide làm mất khả năng khử muối; thực tế châm ~2,5–3,0 mg SMBS/mg Cl₂ (dư trên tỷ lệ lý thuyết 1,34) và cài liên động khóa bơm RO khi ORP > 250–300 mV"
        ],
        "ans": 3,
        "exp": "Theo hóa lượng (Na₂S₂O₅ + 2 Cl₂ + 3 H₂O → 2 NaHSO₄ + 4 HCl), 1,34 mg SMBS khử 1,0 mg Cl₂; thực tế vận hành châm 2,5–3,0 mg/mg để bù phản ứng phụ với oxy hòa tan và biến động nồng độ. Do màng RO TFC bị cháy thủng không thể phục hồi ngay cả ở 0,1 mg/L Clo tự do, cảm biến ORP liên động cắt hệ thống khi ORP vượt 250–300 mV."
      }
    },
    {
      "id": "Q159",
      "tier": "t2",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "A rectangular horizontal-flow grit channel is 1.2 m wide with a water depth of 0.5 m and carries a flow of Q = 648 m³/h. Using the continuity equation (Q = A · v), what is the horizontal flow velocity v, and is it on target?",
        "opts": [
          "0.15 m/s — too slow; heavy putrescible organics will settle with the grit",
          "0.30 m/s — right on the classic horizontal grit-chamber target (~0.30 m/s / 1.0 ft/s) to settle sand while scouring organics",
          "0.60 m/s — too fast; sand grit will be washed through to downstream pumps",
          "1.08 m/s — extreme scour velocity requiring immediate channel widening"
        ],
        "ans": 1,
        "exp": "Cross-sectional flow area A = 1.2 m × 0.5 m = 0.60 m². Convert flow to m³/s: Q = 648 / 3,600 = 0.180 m³/s. Velocity v = Q / A = 0.180 / 0.60 = 0.30 m/s (≈ 1.0 ft/s), matching the textbook horizontal grit channel velocity that traps ≥ 0.21 mm sand while keeping lighter organic solids in suspension."
      },
      "vi": {
        "q": "Một kênh lắng cát chảy ngang tiết diện chữ nhật rộng 1,2 m, chiều sâu nước 0,5 m đang dẫn lưu lượng Q = 648 m³/h. Áp dụng phương trình liên tục (Q = A · v), vận tốc dòng chảy ngang v bằng bao nhiêu và có đạt chuẩn thiết kế không?",
        "opts": [
          "0,15 m/s — quá chậm, cặn hữu cơ dễ thối rữa sẽ lắng lẫn cùng cát",
          "0,30 m/s — đạt đúng vận tốc chuẩn kinh điển (~0,30 m/s) để cát lắng sạch trong khi cặn hữu cơ vẫn trôi tiếp",
          "0,60 m/s — quá nhanh, hạt cát sẽ bị cuốn thẳng sang làm mòn cánh bơm phía sau",
          "1,08 m/s — vận tốc xói cực lớn, buộc phải mở rộng kênh ngay lập tức"
        ],
        "ans": 1,
        "exp": "Tiết diện ướt A = 1,2 × 0,5 = 0,60 m². Đổi lưu lượng sang m³/s: Q = 648 / 3.600 = 0,180 m³/s ⇒ Vận tốc v = 0,180 / 0,60 = 0,30 m/s — khớp chính xác mục tiêu thiết kế bể lắng cát ngang (~0,30 m/s) giúp tách cát vô cơ mà không kéo lắng rác hữu cơ."
      }
    },
    {
      "id": "Q160",
      "tier": "t2",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A completely mixed mesophilic anaerobic digester (35 °C, no sludge recycle) has an active liquid volume of 1,500 m³ and is fed 60 m³/day of thickened raw sludge (4.5% TS). What is its detention time (HRT = SRT), and does it satisfy standard design?",
        "opts": [
          "10.0 days — dangerously short; slow-growing methanogens will wash out",
          "15.0 days — right at the bare minimum with zero safety margin",
          "25.0 days — meets and exceeds the standard 15–20 day mesophilic minimum for stable digestion and US EPA 503 Class B reduction",
          "40.0 days — excessive retention time causing immediate sulfide explosion"
        ],
        "ans": 2,
        "exp": "In a completely mixed digester without solids recycle, SRT equals HRT: SRT = V / Q = 1,500 m³ / 60 m³/d = 25.0 days. Standard high-rate mesophilic digesters (35 °C) require ≥ 15 days minimum (commonly designed for 20–30 days) so slow-growing methanogens do not wash out and volatile solids reduction achieves ≥ 38% (EPA 503 Class B)."
      },
      "vi": {
        "q": "Một bể phân hủy bùn kỵ khí khuấy trộn hoàn toàn ở chế độ ưa ấm (35 °C, không tuần hoàn bùn) có thể tích hữu ích 1.500 m³ và tiếp nhận 60 m³/ngày bùn tươi đã nén (4,5% TS). Thời gian lưu bùn (HRT = SRT) của bể bằng bao nhiêu và có đạt chuẩn thiết kế không?",
        "opts": [
          "10,0 ngày — quá ngắn nguy hiểm, vi sinh metan hóa sinh trưởng chậm sẽ bị rửa trôi",
          "15,0 ngày — chạm đúng ngưỡng tối thiểu, không còn biên dự phòng an toàn",
          "25,0 ngày — đạt và vượt ngưỡng tối thiểu 15–20 ngày của phân hủy kỵ khí ưa ấm (ổn định sinh khí và đáp ứng mức khử chất rắn bay hơi chuẩn)",
          "40,0 ngày — lưu quá lâu gây nổ khí sunfua tức thì"
        ],
        "ans": 2,
        "exp": "Trong bể phân hủy kỵ khí khuấy trộn hoàn toàn không tuần hoàn bùn, SRT = HRT = V / Q = 1.500 / 60 = 25,0 ngày. Bể phân hủy ưa ấm (35 °C) yêu cầu tối thiểu ≥ 15 ngày (thường thiết kế 20–30 ngày) để tránh rửa trôi cổ khuẩn metan và đạt hiệu suất khử chất rắn bay hơi ≥ 38%."
      }
    },
    {
      "id": "Q161",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "In a mesophilic anaerobic digester, raw feed sludge has 75% volatile solids (VS_in = 0.75) and digested sludge exits at 58% VS (VS_out = 0.58). Using the Van Kleeck equation, what is the true Volatile Solids Reduction (VSR%), and does it meet US EPA 40 CFR 503 Class B vector attraction reduction (≥ 38%)?",
        "opts": [
          "17.0% — fails EPA 503 because simple percentage-point subtraction is below 38%",
          "22.7% — fails EPA 503 because (75 − 58) / 75 = 22.7%",
          "54.0% — passes EPA 503 comfortably; fixed ash stays constant while VS mass shrinks!",
          "68.4% — passes EPA 503 because ash also digests at 35 °C"
        ],
        "ans": 2,
        "exp": "Van Kleeck equation: VSR = (VS_in − VS_out) / [VS_in × (1 − VS_out)] = (0.75 − 0.58) / [0.75 × (1 − 0.58)] = 0.17 / 0.315 = 53.97% ≈ 54.0% (well above the 38% EPA 40 CFR 503 Class B requirement). Naive subtraction (22.7%) is wrong because the 25% inert fixed ash never digests, inflating the ash percentage in digested sludge."
      },
      "vi": {
        "q": "Tại bể phân hủy kỵ khí ưa ấm, bùn tươi đầu vào có 75% chất hữu cơ bay hơi (VS_in = 0,75) và bùn sau phân hủy còn 58% VS (VS_out = 0,58). Theo công thức Van Kleeck, hiệu suất phân hủy chất hữu cơ thực (VSR%) là bao nhiêu và có đạt chuẩn giảm mùi/ruồi bọ Class B của US EPA 40 CFR 503 (≥ 38%) không?",
        "opts": [
          "17,0% — không đạt chuẩn EPA 503 vì lấy 75% − 58% = 17%",
          "22,7% — không đạt chuẩn EPA 503 vì tính đơn giản (75 − 58) / 75 = 22,7%",
          "54,0% — đạt vượt chuẩn EPA 503; lượng tro trơ giữ nguyên trong khi khối lượng VS giảm mạnh!",
          "68,4% — đạt chuẩn EPA 503 vì tro vô cơ cũng bị phân hủy ở 35 °C"
        ],
        "ans": 2,
        "exp": "Công thức Van Kleeck: VSR = (VS_in − VS_out) / [VS_in × (1 − VS_out)] = (0,75 − 0,58) / [0,75 × (1 − 0,58)] = 0,17 / 0,315 = 53,97% ≈ 54,0% (vượt xa ngưỡng 38% của EPA 40 CFR 503 Class B). Tính trừ đơn giản (22,7%) sai vì 25% tro vô cơ không bị phân hủy nên tổng khối lượng chất khô giảm theo."
      }
    },
    {
      "id": "Q162",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "Lab titration of an anaerobic digester shows Volatile Acids (VA) = 1,050 mg/L as acetic acid and Total Alkalinity (Alk) = 2,500 mg/L as CaCO₃, while pH still reads a seemingly normal 6.95. What is the VA/Alk ratio and the immediate operator response?",
        "opts": [
          "VA/Alk = 0.21 — completely healthy; increase raw sludge feed rate by 25%",
          "VA/Alk = 0.42 — early souring alarm (0.35–0.50 warning zone); reduce sludge feed shock, verify 35 °C heating/mixing, and buffer with NaHCO₃ before pH crashes!",
          "VA/Alk = 2.38 — digester is over-alkaline; inject hydrochloric acid immediately",
          "Ignore VA/Alk because pH 6.95 proves methanogens are completely unaffected"
        ],
        "ans": 1,
        "exp": "VA/Alk = 1,050 / 2,500 = 0.42. Healthy digesters operate at 0.10–0.25; ratios of 0.35–0.50 trigger a 3–5 day early warning BEFORE bicarbonate alkalinity collapses and pH dives below 6.6 (> 0.50–0.80 = sour crash). Cutting overload and adding sodium bicarbonate (NaHCO₃) rescues methanogens in time."
      },
      "vi": {
        "q": "Kết quả chuẩn độ mẫu bể phân hủy kỵ khí cho thấy Axit bay hơi (VA) = 1.050 mg/L (theo axit axetic) và Độ kiềm tổng (Alk) = 2.500 mg/L (theo CaCO₃), trong khi pH vẫn đọc 6,95 tưởng như bình thường. Tỷ số VA/Alk là bao nhiêu và người vận hành cần làm gì ngay?",
        "opts": [
          "VA/Alk = 0,21 — hoàn toàn khỏe mạnh; tăng ngay lưu lượng nạp bùn thêm 25%",
          "VA/Alk = 0,42 — cảnh báo chua bể sớm (vùng nguy hiểm 0,35–0,50); giảm sốc tải nạp bùn, kiểm tra gia nhiệt 35 °C/khuấy trộn và châm đệm NaHCO₃ trước khi pH sập!",
          "VA/Alk = 2,38 — bể quá kiềm; phải châm ngay axit HCl để hạ pH",
          "Bỏ qua VA/Alk vì pH 6,95 chứng tỏ vi khuẩn sinh metan vẫn ổn định hoàn toàn"
        ],
        "ans": 1,
        "exp": "VA/Alk = 1.050 / 2.500 = 0,42. Bể khỏe mạnh chạy ở 0,10–0,25; khi vượt 0,35–0,50 là cảnh báo sớm trước 3–5 ngày trước khi hệ đệm bicacbonat kiệt quệ làm pH tụt dưới 6,6 (> 0,50 là chua bể nặng). Giảm tải nạp và bổ sung NaHCO₃ sẽ cứu kịp hệ vi sinh sinh metan."
      }
    },
    {
      "id": "Q163",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A plant plans to convert a mesophilic anaerobic digester (35 °C, Class B) to thermophilic operation (55 °C, Class A pathogen kill). Why must operators avoid parking the digester in the 42–48 °C temperature band, and what daily temperature drift limit applies?",
        "opts": [
          "42–48 °C is a biological 'dead zone'—too hot for mesophiles yet too cool for thermophiles—causing VFA spikes and gas collapse; keep steady-state drift within ±0.5–1.0 °C/day!",
          "42–48 °C causes methane to liquefy inside the digester dome",
          "42–48 °C is actually the fastest dual-species optimum with zero foaming risk",
          "Digester microbes tolerate ±8 °C daily swings with no loss in VSR"
        ],
        "ans": 0,
        "exp": "Anaerobic kinetics have two distinct optima: mesophilic (~35–37 °C) and thermophilic (~54–56 °C). Between 42 and 48 °C lies a thermal dead zone where mesophilic methanogens die off before thermophiles establish, triggering souring and foam. Thermophilic systems also demand tighter thermal control (±0.5 °C/d) than mesophilic (±1.0 °C/d)."
      },
      "vi": {
        "q": "Nhà máy dự định chuyển đổi bể phân hủy kỵ khí từ chế độ ưa ấm (35 °C, bùn Class B) sang ưa nhiệt (55 °C, diệt mầm bệnh Class A). Vì sao vận hành tuyệt đối không được để nhiệt độ dừng lại trong vùng 42–48 °C và giới hạn dao động nhiệt hàng ngày là bao nhiêu?",
        "opts": [
          "Vùng 42–48 °C là 'vùng chết sinh học' — quá nóng với vi sinh ưa ấm nhưng quá nguội với ưa nhiệt — làm tăng vọt VFA và tụt khí biogas; cần giữ dao động ổn định ≤ ±0,5–1,0 °C/ngày!",
          "Ở 42–48 °C khí metan sẽ hóa lỏng ngay bên trong vòm chứa khí",
          "42–48 °C thực chất là vùng tối ưu kép cho tốc độ sinh khí nhanh nhất mà không tạo bọt",
          "Vi sinh kỵ khí chịu được sốc nhiệt ±8 °C mỗi ngày mà không ảnh hưởng VSR"
        ],
        "ans": 0,
        "exp": "Động học kỵ khí có hai đỉnh riêng biệt: ưa ấm (~35–37 °C) và ưa nhiệt (~54–56 °C). Giữa 42–48 °C là vùng chết nhiệt khiến hệ ưa ấm suy kiệt trong khi hệ ưa nhiệt chưa kịp phát triển, dẫn tới chua bể và trào bọt. Chế độ ưa nhiệt đòi hỏi kiểm soát nhiệt chặt hơn (±0,5 °C/ngày) so với ưa ấm (±1,0 °C/ngày)."
      }
    },
    {
      "id": "Q164",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A mesophilic anaerobic digester suddenly erupts with thick, stable dark foam clogging gas lines and lifting pressure relief valves after the plant raised the Waste Activated Sludge (WAS) fraction in feed sludge from 30% to 70% during an aeration-basin scum bloom. What is the root cause and best control strategy?",
        "opts": [
          "Excess dissolved oxygen from primary sludge; fix by injecting pure air into the digester",
          "Low organic loading; fix by doubling raw grease trap trucked-in waste overnight",
          "Excess iron salts; fix by shutting down digester heating for 72 hours",
          "Hydrophobic mycolic-acid filaments (Nocardia/Gordonia & Microthrix) in WAS act as biosurfactants stabilizing biogas bubbles; mitigate by wasting/disposing aeration scum separately, steadying feed/WAS ratio, and avoiding gas-mixing surges!"
        ],
        "ans": 3,
        "exp": "Filamentous actinomycetes (Gordonia/Nocardia) and Microthrix parvicella carry hydrophobic mycolic acids that survive anaerobically and trap rising CH₄/CO₂ bubbles into persistent foam—especially when WAS share exceeds ~50% or feed/temperature fluctuates. Control begins upstream (selective scum removal, anoxic selector) plus steady feeding and lower gas-recirculation shear."
      },
      "vi": {
        "q": "Bể phân hủy kỵ khí ưa ấm đột ngột bùng phát lớp bọt đen dày đặc làm nghẹt đường ống biogas và bật van xả áp sau khi nhà máy tăng tỷ lệ bùn hoạt tính dư (WAS) nạp vào từ 30% lên 70% đúng đợt bể hiếu khí đang nổi váng. Nguyên nhân gốc và biện pháp xử lý hiệu quả nhất là gì?",
        "opts": [
          "Do dư oxy hòa tan từ bùn sơ cấp; xử lý bằng cách sục thêm không khí vào bể kỵ khí",
          "Do tải hữu cơ quá thấp; xử lý bằng cách đổ gấp đôi bùn dầu mỡ từ xe bồn trong một đêm",
          "Do dư muối sắt; xử lý bằng cách tắt hệ thống gia nhiệt bể kỵ khí trong 72 giờ",
          "Vi khuẩn sợi kỵ nước (Nocardia/Gordonia & Microthrix) trong WAS đóng vai trò chất hoạt động bề mặt giữ chặt bọt khí biogas; xử lý bằng cách vớt/thải bỏ váng bể hiếu khí riêng, ổn định tỷ lệ WAS nạp và tránh sốc khuấy trộn khí!"
        ],
        "ans": 3,
        "exp": "Các vi khuẩn sợi (Gordonia/Nocardia) và Microthrix có thành tế bào chứa axit mycolic kỵ nước không phân hủy nhanh trong môi trường kỵ khí, tạo màng bền bọc lấy bọt CH₄/CO₂ gây trào bọt — nhất là khi tỷ lệ WAS vượt ~50% hoặc tải nạp/nhiệt độ dao động. Phải tách váng từ bể hiếu khí, giữ nạp bùn đều và giảm cường độ sục khí tuần hoàn."
      }
    },
    {
      "id": "Q165",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A healthy mesophilic anaerobic digester receives 4,000 kg VS/day and achieves 55% Volatile Solids Reduction (VSR). Using a typical specific biogas yield of 0.90 m³ biogas/kg VS destroyed (range 0.8–1.1 m³/kg) with 65% CH₄ content, how much total biogas and pure methane (CH₄) are produced daily?",
        "opts": [
          "1,080 m³/d biogas and 702 m³/d CH₄",
          "3,600 m³/d biogas and 2,340 m³/d CH₄",
          "1,980 m³/d biogas and 1,287 m³/d CH₄",
          "4,000 m³/d biogas and 2,600 m³/d CH₄"
        ],
        "ans": 2,
        "exp": "Step 1: VS destroyed = 4,000 kg/d × 0.55 = 2,200 kg VS/d. Step 2: Total biogas = 2,200 × 0.90 = 1,980 m³/d. Step 3: Pure CH₄ = 1,980 × 0.65 = 1,287 m³/d. (At ~9.97 kWh_th/Nm³ CH₄ and 35% CHP electrical efficiency, this produces ~4,490 kWh/d of renewable plant electricity!)"
      },
      "vi": {
        "q": "Một bể phân hủy kỵ khí ưa ấm khỏe mạnh tiếp nhận 4.000 kg VS/ngày và đạt hiệu suất phân hủy VSR = 55%. Với suất sinh khí biogas tiêu biểu 0,90 m³/kg VS bị phân hủy (dải 0,8–1,1 m³/kg) và hàm lượng 65% CH₄, lượng biogas tổng và khí metan (CH₄) tinh khiết sinh ra mỗi ngày là bao nhiêu?",
        "opts": [
          "1.080 m³/ngày biogas và 702 m³/ngày CH₄",
          "3.600 m³/ngày biogas và 2.340 m³/ngày CH₄",
          "1.980 m³/ngày biogas và 1.287 m³/ngày CH₄",
          "4.000 m³/ngày biogas và 2.600 m³/ngày CH₄"
        ],
        "ans": 2,
        "exp": "Bước 1: Lượng VS bị phân hủy = 4.000 × 0,55 = 2.200 kg VS/ngày. Bước 2: Tổng biogas = 2.200 × 0,90 = 1.980 m³/ngày. Bước 3: Khí CH₄ nguyên chất = 1.980 × 0,65 = 1.287 m³/ngày (đủ phát ~4.490 kWh điện/ngày qua tổ máy phát điện CHP hiệu suất 35%)."
      }
    },
    {
      "id": "Q166",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A 2-basin Sequencing Batch Reactor (SBR) runs a 6.0-hour dry-weather cycle (Fill 1.5 h, React 2.5 h, Settle 1.0 h, Decant 0.75 h, Idle 0.25 h). When heavy storm inflow forces PLC Storm Mode (4.0-hour cycle), which phase adjustment is operationally sound without causing effluent TSS washout?",
        "opts": [
          "Eliminate Idle (0 min) and compress React/Fill duration while strictly protecting a minimum Settle time (≥ 40–50 min) so the sludge blanket clears the decanter",
          "Cut Settle time to 10 minutes while keeping Idle at 45 minutes",
          "Run aeration blowers continuously during Decant to keep DO above 4 mg/L",
          "Eliminate Decant completely and allow mixed liquor to overflow the emergency weir"
        ],
        "ans": 0,
        "exp": "In SBR Storm Mode, Idle is purely hydraulic buffer and is dropped first, followed by shortening React (storm sewage is diluted, needing less oxidation time). Settle time MUST be protected (typically ≥ 40–50 min minimum) because cutting Settle causes the floating decanter to draw straight from the rising sludge blanket."
      },
      "vi": {
        "q": "Hệ thống bể SBR gồm 2 đơn nguyên chạy chu kỳ mùa khô 6,0 giờ (Nạp 1,5 h, Phản ứng 2,5 h, Lắng 1,0 h, Xả nước 0,75 h, Chờ 0,25 h). Khi mưa bão buộc PLC chuyển sang Chế độ Mưa (chu kỳ 4,0 giờ), cách cắt giảm thời gian pha nào đúng kỹ thuật để không gây trôi bùn đầu ra?",
        "opts": [
          "Cắt bỏ hoàn toàn pha Chờ (0 phút) và rút ngắn pha Phản ứng/Nạp, đồng thời bảo vệ nghiêm ngặt thời gian pha Lắng tối thiểu (≥ 40–50 phút) để lớp bùn hạ thấp dưới máng thu nước",
          "Rút pha Lắng xuống còn 10 phút nhưng giữ pha Chờ 45 phút",
          "Bật máy thổi khí liên tục trong lúc Xả nước (Decant) để duy trì DO > 4 mg/L",
          "Bỏ pha Xả nước và để bùn hoạt tính tràn tự do qua máng xả sự cố"
        ],
        "ans": 0,
        "exp": "Trong chế độ mưa của SBR, pha Chờ (Idle) bị cắt bỏ đầu tiên, tiếp đến rút ngắn pha Phản ứng (vì nước mưa đã pha loãng tải BOD). Thời gian pha Lắng bắt buộc giữ ở mức an toàn (≥ 40–50 phút) để tránh ống decanter hút trực tiếp vào lớp bùn lơ lửng."
      }
    },
    {
      "id": "Q167",
      "tier": "t3",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 3-basin SBR treats an average flow Q_avg = 3,600 m³/d (150 m³/h). Each basin completes 4 cycles/day (12 staggered decants/day total, one basin decanting at a time), and each decant lasts 48 minutes (0.80 h). What is the instantaneous decanter discharge rate and surge factor relative to Q_avg?",
        "opts": [
          "150 m³/h (1.0× Q_avg — no post-SBR equalization required)",
          "250 m³/h (1.67× Q_avg)",
          "300 m³/h (2.0× Q_avg)",
          "375 m³/h (2.5× Q_avg — falling right in the classic 2–3× SBR decanter surge band requiring downstream equalization or oversized UV/filters!)"
        ],
        "ans": 3,
        "exp": "Volume per decant = 3,600 m³/d ÷ 12 decants/d = 300 m³/decant. Instantaneous decant flow = 300 m³ ÷ 0.80 h = 375 m³/h. Surge factor = 375 / 150 = 2.50× Q_avg. Because SBRs discharge intermittently, downstream cloth filters, UV banks, or chlorine contact basins must either include an effluent equalization basin or be sized for 2–3× (or higher in 2-basin plants) peak decant flow."
      },
      "vi": {
        "q": "Trạm SBR gồm 3 bể xử lý lưu lượng trung bình Q_tb = 3.600 m³/ngày (150 m³/h). Mỗi bể chạy 4 chu kỳ/ngày (tổng 12 lần xả lệch pha/ngày, mỗi thời điểm chỉ 1 bể xả), mỗi lần xả kéo dài 48 phút (0,80 giờ). Lưu lượng xả tức thời của decanter và hệ số xung đỉnh so với Q_tb là bao nhiêu?",
        "opts": [
          "150 m³/h (1,0× Q_tb — không cần bể điều hòa sau SBR)",
          "250 m³/h (1,67× Q_tb)",
          "300 m³/h (2,0× Q_tb)",
          "375 m³/h (2,5× Q_tb — rơi đúng vùng xung đỉnh 2–3× kinh điển của SBR, đòi hỏi bể đệm sau SBR hoặc thiết kế UV/lọc theo đỉnh xả!)"
        ],
        "ans": 3,
        "exp": "Thể tích mỗi lần xả = 3.600 ÷ 12 = 300 m³. Lưu lượng xả tức thời = 300 ÷ 0,80 = 375 m³/h. Hệ số xung đỉnh = 375 / 150 = 2,50× Q_tb. Do SBR xả theo mẻ gián đoạn, các công trình phía sau (lọc đĩa, UV, khử trùng) bắt buộc có bể điều hòa sau SBR hoặc thiết kế chịu lưu lượng đỉnh 2–3× Q_tb."
      }
    },
    {
      "id": "Q168",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An SBR operates with Top Water Level (TWL) = 5.0 m, Bottom Water Level (BWL, lowest decanter elevation) = 3.5 m, and MLSS = 3,500 mg/L (3.5 g/L). Using the settled-blanket depth estimate H_b ≈ TWL × (MLSS_g/L × SVI / 1,000), what happens to the clear-water buffer (ΔH = BWL − H_b) when filamentous bulking pushes SVI from 100 to 180 mL/g?",
        "opts": [
          "Buffer stays at 1.75 m because SVI does not change blanket height",
          "Buffer collapses from a safe 1.75 m down to 0.35 m (violating the mandatory ≥ 0.6–1.0 m clear-water margin!), creating imminent decanter sludge washout",
          "Buffer increases to 2.80 m because filamentous flocs compact tighter",
          "Blanket drops to 0.50 m, allowing the decanter to lower all the way to 1.0 m"
        ],
        "ans": 1,
        "exp": "At SVI = 100 mL/g: H_b = 5.0 × (3.5 × 100 / 1,000) = 1.75 m → ΔH = 3.50 − 1.75 = 1.75 m (safe ≥ 0.6–1.0 m). At SVI = 180 mL/g: H_b = 5.0 × (3.5 × 180 / 1,000) = 3.15 m → ΔH = 3.50 − 3.15 = 0.35 m! With < 0.6 m clearance, suction vortices pull sludge straight into the decanter. Immediate fixes: increase WAS wasting to lower MLSS, raise BWL / reduce decant depth, extend Settle, and restore anoxic selector."
      },
      "vi": {
        "q": "Một bể SBR có mực nước cao nhất TWL = 5,0 m, mực nước thấp nhất sau xả BWL = 3,5 m và MLSS = 3.500 mg/L (3,5 g/L). Ước tính chiều cao lớp bùn lắng H_b ≈ TWL × (MLSS_g/L × SVI / 1.000), lớp đệm nước trong (ΔH = BWL − H_b) biến đổi thế nào khi bùn khó lắng đẩy SVI từ 100 lên 180 mL/g?",
        "opts": [
          "Lớp đệm vẫn giữ nguyên 1,75 m vì SVI không ảnh hưởng chiều cao lớp bùn",
          "Lớp đệm sụt từ mức an toàn 1,75 m xuống chỉ còn 0,35 m (vi phạm giới hạn tối thiểu ≥ 0,6–1,0 m!), gây nguy cơ trôi bùn trực tiếp vào decanter",
          "Lớp đệm tăng lên 2,80 m vì vi khuẩn sợi giúp bùn nén chặt hơn",
          "Lớp bùn hạ xuống 0,50 m cho phép hạ decanter xuống tận cao trình 1,0 m"
        ],
        "ans": 1,
        "exp": "Ở SVI = 100 mL/g: H_b = 5,0 × (3,5 × 100 / 1.000) = 1,75 m ⇒ ΔH = 3,50 − 1,75 = 1,75 m (an toàn ≥ 0,6–1,0 m). Khi SVI = 180 mL/g: H_b = 5,0 × (3,5 × 180 / 1.000) = 3,15 m ⇒ ΔH chỉ còn 3,50 − 3,15 = 0,35 m! Dòng xoáy hút của decanter sẽ kéo thẳng bùn ra ngoài. Cần tăng xả bùn dư hạ MLSS, nâng BWL, kéo dài pha Lắng và khôi phục pha Nạp thiếu khí."
      }
    },
    {
      "id": "Q169",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a biological nutrient removal (BNR) SBR, operators convert the first 45 minutes of Fill from aerated fill to mixed, un-aerated ANOXIC Fill, denitrifying 20 mg/L of residual NO₃⁻-N using raw influent BOD. What three simultaneous benefits are achieved?",
        "opts": [
          "Higher blower kWh, zero nitrogen removal, and lower SVI",
          "Complete kill of nitrifying bacteria, 100% phosphorus precipitation, and lower pH",
          "Free denitrification without external carbon, recovery of ~71.4 mg/L CaCO₃ alkalinity (3.57 mg/mg NO₃⁻-N), and a high-F/M feast-famine selector that suppresses filamentous bulking!",
          "Elimination of the Settle phase and doubling of sludge yield"
        ],
        "ans": 2,
        "exp": "Mixed Anoxic Fill is the secret weapon of modern SBR operation: (1) heterotrophs consume raw influent readily biodegradable COD (rbCOD) to reduce residual NO₃⁻ from the previous cycle to N₂ gas (saving aeration O₂ and external methanol), (2) denitrification recovers 3.57 × 20 = 71.4 mg/L CaCO₃ alkalinity (half of nitrification's 7.14 demand), and (3) high initial substrate gradient favors dense floc-formers over low-F/M filaments."
      },
      "vi": {
        "q": "Trong bể SBR xử lý dinh dưỡng sinh học (BNR), người vận hành chuyển 45 phút đầu pha Nạp từ sục khí sang Nạp THIẾU KHÍ có khuấy trộn (tắt máy thổi khí), khử nitrat được 20 mg/L NO₃⁻-N tồn dư nhờ BOD đầu vào. Ba lợi ích đồng thời đạt được là gì?",
        "opts": [
          "Tăng điện năng máy thổi khí, không khử được Nitơ và giảm SVI",
          "Diệt sạch vi khuẩn nitrat hóa, kết tủa 100% Phốt pho và hạ thấp pH",
          "Khử Nitrat miễn phí không tốn nguồn cacbon ngoài, thu hồi ~71,4 mg/L độ kiềm CaCO₃ (3,57 mg/mg NO₃⁻-N) và tạo hiệu ứng chọn lọc 'no–đói' F/M cao giúp ức chế bùn nổi sợi!",
          "Loại bỏ hoàn toàn pha Lắng và tăng gấp đôi sản lượng bùn dư"
        ],
        "ans": 2,
        "exp": "Nạp thiếu khí khuấy trộn là kỹ thuật cốt lõi của SBR hiện đại: (1) vi khuẩn dị dưỡng dùng ngay rbCOD nước thải thô để khử NO₃⁻ chu kỳ trước thành khí N₂ (tiết kiệm oxy và methanol), (2) thu hồi 3,57 × 20 = 71,4 mg/L độ kiềm CaCO₃ (bù một nửa lượng 7,14 bị tiêu hao khi nitrat hóa), và (3) tạo gradien cơ chất cao giúp vi khuẩn tạo bông đặc thắng thế vi khuẩn sợi."
      }
    },
    {
      "id": "Q170",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "To reduce brine disposal volume, an operator proposes raising a brackish RO skid's recovery from 75% to 90% on a feed containing 35 mg/L reactive silica (SiO₂). Using Concentration Factor CF = 1 / (1 − R), how do CF and bulk brine SiO₂ change?",
        "opts": [
          "CF jumps 2.5×—from 4.0× (140 mg/L SiO₂) to 10.0× (350 mg/L SiO₂)—shattering even antiscalant limits and causing severe tail-element silica scaling!",
          "CF increases only 15%—from 4.0× to 4.6×—keeping SiO₂ safely at 161 mg/L",
          "CF rises from 1.33× to 1.11×, making brine less concentrated",
          "CF stays fixed at 5.0× regardless of recovery rate"
        ],
        "ans": 0,
        "exp": "At R = 0.75: CF = 1 / (1 − 0.75) = 4.0× → bulk brine SiO₂ = 35 × 4.0 = 140 mg/L (manageable with antiscalant). At R = 0.90: CF = 1 / (1 − 0.90) = 10.0× → bulk brine SiO₂ = 35 × 10.0 = 350 mg/L (and even higher at the membrane wall due to concentration polarization β!). A seemingly small +15% recovery gain multiplies brine scaling load by 2.5×."
      },
      "vi": {
        "q": "Để giảm lượng nước thải đậm đặc (brine), nhân viên vận hành đề xuất tăng tỷ lệ thu hồi của hệ RO nước lợ từ 75% lên 90% với nước cấp có 35 mg/L silic hòa tan (SiO₂). Theo hệ số cô đặc CF = 1 / (1 − R), CF và nồng độ SiO₂ trong dòng thải thay đổi thế nào?",
        "opts": [
          "CF tăng vọt 2,5 lần — từ 4,0× (140 mg/L SiO₂) lên 10,0× (350 mg/L SiO₂) — phá vỡ cả giới hạn hóa chất chống cáu cặn và gây đóng cặn silic nghiêm trọng ở màng cuối!",
          "CF chỉ tăng nhẹ 15% — từ 4,0× lên 4,6× — giữ SiO₂ an toàn ở 161 mg/L",
          "CF giảm từ 1,33× xuống 1,11× giúp dòng thải loãng hơn",
          "CF luôn cố định ở 5,0× bất kể tỷ lệ thu hồi"
        ],
        "ans": 0,
        "exp": "Ở R = 75%: CF = 1 / (1 − 0,75) = 4,0× ⇒ SiO₂ dòng brine = 35 × 4,0 = 140 mg/L (an toàn khi có antiscalant). Ở R = 90%: CF = 1 / (1 − 0,90) = 10,0× ⇒ SiO₂ vọt lên 35 × 10,0 = 350 mg/L (chưa kể hiệu ứng phân cực nồng độ β tại bề mặt màng!). Tăng thu hồi thêm 15% làm tải đóng cặn tăng gấp 2,5 lần."
      }
    },
    {
      "id": "Q171",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In a 2-stage (2:1 array) brackish water RO train, Stage 1 differential pressure (ΔP₁) climbs +45% over two weeks while Stage 2 ΔP₂ barely changes, and feed SDI₁₅ has drifted to 4.5. How do Stage 1 vs. Stage 2 fouling diagnostics differ?",
        "opts": [
          "Stage 1 ΔP spikes indicate CaCO₃ mineral scaling, while Stage 2 ΔP spikes indicate coarse sand",
          "Stage 1 and Stage 2 always foul identically from chlorine oxidation",
          "Stage 1 ΔP spikes only occur when permeate conductivity is zero",
          "Stage 1 lead elements suffer particulate silt and biological fouling (biofilm feeding on fresh nutrients), whereas Stage 2 tail elements suffer mineral scaling (CaCO₃, CaSO₄, SiO₂) where Concentration Factor peaks!"
        ],
        "ans": 3,
        "exp": "Always read RO differential pressure stage-by-stage: Lead elements (Stage 1) act as a mechanical/biological filter catching suspended colloids (high SDI₁₅ > 3) and growing biofilm where biodegradable nutrients enter first. Tail elements (Stage 2) experience maximum Concentration Factor (CF) and concentration polarization, so mineral scale (CaCO₃, gypsum, silica) always precipitates there first."
      },
      "vi": {
        "q": "Trong hệ RO nước lợ 2 cấp (cấu hình 2:1), độ chênh áp cấp 1 (ΔP₁) tăng vọt +45% trong hai tuần trong khi ΔP₂ cấp 2 hầu như không đổi, kèm chỉ số SDI₁₅ nước cấp trôi lên 4,5. Cách chẩn đoán tắc nghẽn giữa Cấp 1 và Cấp 2 khác nhau như thế nào?",
        "opts": [
          "Tăng ΔP cấp 1 báo hiệu cáu cặn khoáng CaCO₃, còn tăng ΔP cấp 2 báo hiệu cát thô",
          "Cấp 1 và Cấp 2 luôn tắc giống hệt nhau do oxy hóa clo",
          "Tăng ΔP cấp 1 chỉ xảy ra khi độ dẫn điện nước thấm bằng 0",
          "Các màng đầu Cấp 1 bị nghẹt cặn lơ lửng/bùn keo và màng sinh học (biofouling ăn dinh dưỡng đầu vào), còn các màng cuối Cấp 2 bị đóng cáu cặn khoáng (CaCO₃, CaSO₄, SiO₂) nơi hệ số cô đặc CF đạt đỉnh!"
        ],
        "ans": 3,
        "exp": "Chẩn đoán RO bắt buộc theo dõi ΔP từng cấp: Cấp 1 (đầu nguồn) chặn cặn keo (khi SDI₁₅ > 3) và nuôi màng vi sinh đầu tiên nên ΔP₁ tăng trước. Cấp 2 (cuối dãy) chịu hệ số cô đặc CF và phân cực nồng độ lớn nhất nên cáu cặn khoáng (CaCO₃, thạch cao, silic) luôn kết tinh ở đây trước."
      }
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
          "70% without antiscalant vs. 85% with antiscalant",
          "80% without antiscalant vs. 95% with antiscalant",
          "30% without antiscalant vs. 60% with antiscalant"
        ],
        "ans": 1,
        "exp": "Since C_brine = C_feed / (1 − R), maximum recovery R_max = 1 − (C_feed / C_limit). Without antiscalant: CF_max = 120 / 36 = 3.33× → R_max = 1 − 36/120 = 0.70 = 70.0%. With antiscalant: CF_max = 240 / 36 = 6.67× → R_max = 1 − 36/240 = 0.85 = 85.0%. (In detailed membrane projection software, wall polarization β ≈ 1.1–1.2 lowers design R by another ~2–4% margin.)"
      },
      "vi": {
        "q": "Nước cấp hệ RO tái sử dụng chứa 36 mg/L silic hòa tan (SiO₂) ở 25 °C (pH 7,5). Lấy giới hạn hòa tan SiO₂ trong dòng brine là 120 mg/L khi KHÔNG dùng antiscalant và 240 mg/L khi CÓ dùng antiscalant phân tán silic (bỏ qua β khi tính sơ bộ), tỷ lệ thu hồi RO an toàn tối đa trong hai trường hợp là bao nhiêu?",
        "opts": [
          "50% khi không dùng và 75% khi có antiscalant",
          "70% khi không dùng và 85% khi có antiscalant",
          "80% khi không dùng và 95% khi có antiscalant",
          "30% khi không dùng và 60% khi có antiscalant"
        ],
        "ans": 1,
        "exp": "Từ C_brine = C_feed / (1 − R) ⇒ R_max = 1 − (C_feed / C_giới_hạn). Không có antiscalant: R_max = 1 − 36/120 = 70,0% (CF = 3,33×). Có antiscalant: R_max = 1 − 36/240 = 85,0% (CF = 6,67×). Khi chạy phần mềm thiết kế màng thực tế, hệ số phân cực nồng độ β ≈ 1,1–1,2 sẽ trừ thêm ~2–4% biên an toàn."
      }
    },
    {
      "id": "Q173",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "In polyamide RO Clean-in-Place (CIP), what are the correct pH regimes for dissolving inorganic CaCO₃/iron scale versus stripping organic biofilm/silica—and what normalized performance shift triggers a CIP?",
        "opts": [
          "Acid CIP (pH 2–3, citric/HCl) dissolves CaCO₃ and iron hydroxides; Alkaline CIP (pH 11–12, NaOH + surfactant/EDTA) removes biofilm, organics, and silica—triggered when normalized flow drops 10–15% or ΔP climbs +15%!",
          "Alkaline CIP (pH 12) dissolves CaCO₃ scale, while Acid CIP (pH 2) dissolves biofilm and grease—triggered only after permeate flow drops 50%",
          "Free chlorine soak (50 mg/L NaOCl at pH 7) removes both scale and biofilm safely on polyamide RO",
          "Neutral distilled water at 65 °C removes all mineral scale with zero chemicals"
        ],
        "ans": 0,
        "exp": "Industry membrane guidelines (DuPont FilmTec / Hydranautics) trigger CIP at −10–15% normalized permeate flow, +15% vessel ΔP, or +10% salt passage—waiting until −30–50% causes irreversible spacer plugging. Low-pH citric/HCl (pH 2–3) dissolves inorganic CaCO₃/Fe/Mn scale; high-pH NaOH + SDS/EDTA (pH 11–12, ≤ 35 °C) saponifies and lifts organics, biofilm, and polymerized silica. Never soak polyamide RO in free chlorine!"
      },
      "vi": {
        "q": "Trong quy trình rửa hóa chất tại chỗ (CIP) cho màng RO polyamide, dải pH chuẩn để hòa tan cáu cặn vô cơ CaCO₃/sắt so với bóc tách màng vi sinh/silic là gì — và ngưỡng suy giảm hiệu suất chuẩn hóa nào báo hiệu cần rửa CIP?",
        "opts": [
          "CIP Axit (pH 2–3, axit citric/HCl) hòa tan cáu cặn CaCO₃ và sắt; CIP Kiềm (pH 11–12, NaOH + chất hoạt động bề mặt/EDTA) bóc màng vi sinh, hữu cơ và silic — kích hoạt khi lưu lượng thấm chuẩn hóa giảm 10–15% hoặc ΔP tăng +15%!",
          "CIP Kiềm (pH 12) hòa tan cặn CaCO₃, còn CIP Axit (pH 2) tẩy dầu mỡ và vi sinh — chỉ rửa khi lưu lượng giảm 50%",
          "Ngâm clo tự do (50 mg/L NaOCl ở pH 7) tẩy sạch an toàn cả cáu cặn lẫn vi sinh trên màng RO polyamide",
          "Xả nước cất trung tính ở 65 °C đánh tan toàn bộ cặn khoáng không cần hóa chất"
        ],
        "ans": 0,
        "exp": "Hướng dẫn các hãng màng (FilmTec / Hydranautics) quy định rửa CIP ngay khi lưu lượng thấm chuẩn hóa giảm 10–15%, ΔP tăng +15%, hoặc độ lọt muối tăng +10% (để muộn sẽ tắc chết lưới đệm). Axit pH 2–3 tan cặn CaCO₃/Fe; Kiềm pH 11–12 (≤ 35 °C) kèm SDS/EDTA bóc màng sinh học, hữu cơ và silic. Tuyệt đối cấm dùng clo tự do cho màng polyamide!"
      }
    },
    {
      "id": "Q174",
      "tier": "t3",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Thin-Film Composite (TFC) polyamide RO membranes have a strict free chlorine tolerance of < 0.05 mg/L (< 1,000 ppm·h lifetime exposure). If chlorinated UF filtrate enters an RO skid at 2.0 mg/L free Cl₂, what failure occurs without dechlorination, and what practical Sodium Bisulfite (NaHSO₃) dose is used?",
        "opts": [
          "Chlorine coats the membrane with reversible CaCO₃; dose 0.5 mg/L NaHSO₃",
          "Chlorine increases salt rejection to 99.99%; no dechlorination is required",
          "Free Cl₂ irreversibly oxidizes polyamide amide bonds (spiking salt passage & flux permanently!); dose ~5–6 mg/L NaHSO₃ (2.5–3.0× Cl₂ vs. 1.47 stoichiometric) and verify ORP < 250–300 mV!",
          "Chlorine only harms the fiberglass pressure vessel, never the membrane polymer"
        ],
        "ans": 2,
        "exp": "Free chlorine (HOCl/OCl⁻) attacks the aromatic amide cross-links of TFC polyamide membranes, permanently widening pores so salt passage skyrockets (permeate TDS spikes while feed pressure drops—a classic oxidation fingerprint!). Stoichiometric dechlorination needs 1.47 mg NaHSO₃ per mg Cl₂; field design uses 2.5–3.0 mg/mg (~5–6 mg/L for 2.0 mg/L Cl₂) to consume dissolved O₂ side-reactions, interlocked with redundant ORP meters."
      },
      "vi": {
        "q": "Màng RO polyamide dạng màng mỏng phức hợp (TFC) chỉ chịu được clo tự do < 0,05 mg/L (< 1.000 ppm·giờ cả vòng đời). Nếu nước sau lọc UF còn 2,0 mg/L clo tự do đi vào cụm RO mà không khử clo, hư hại gì xảy ra và liều Natri Bisunfit (NaHSO₃) thực tế cần châm là bao nhiêu?",
        "opts": [
          "Clo chỉ tạo lớp cặn CaCO₃ rửa được; châm 0,5 mg/L NaHSO₃",
          "Clo giúp tăng khả năng khử muối lên 99,99%; không cần khử clo",
          "Clo tự do oxy hóa phá hủy vĩnh viễn liên kết amit của màng polyamide (làm độ lọt muối và TDS nước thấm tăng vọt không phục hồi!); châm ~5–6 mg/L NaHSO₃ (gấp 2,5–3,0 lần Cl₂ so với lý thuyết 1,47) và khóa liên động ORP < 250–300 mV!",
          "Clo chỉ ăn mòn vỏ áp lực composite FRP chứ không ảnh hưởng vật liệu màng"
        ],
        "ans": 2,
        "exp": "Clo tự do cắt đứt liên kết chéo polyamide khiến màng bị thủng vi mô vĩnh viễn: TDS nước thấm tăng vọt trong khi áp suất chạy lại giảm (dấu hiệu điển hình của oxy hóa màng!). Tỷ lệ hóa học là 1,47 mg NaHSO₃/mg Cl₂, nhưng thực tế châm 2,5–3,0 mg/mg (~5–6 mg/L cho 2,0 mg/L Cl₂) để bù phần phản ứng với O₂ hòa tan, kèm cảm biến ORP dự phòng kép."
      }
    },
    {
      "id": "Q175",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "In a 5-Stage Bardenpho biological nutrient removal (BNR) plant targeting TN < 3 mg/L and TP < 0.5 mg/L, effluent PO₄³⁻-P suddenly climbs from 0.4 to 3.2 mg/L after RAS nitrate (NO₃⁻-N) entering the front Anaerobic zone rises to 8 mg/L. Why did EBPR fail, and what process modification resolves it?",
        "opts": [
          "PAOs need nitrate to release phosphorus, so operators should add even more nitrate",
          "High aeration DO in Stage 3 destroyed phosphorus ions chemically",
          "The second anoxic zone (Stage 4) is unnecessary and must be bypassed",
          "Denitrifiers outcompete PAOs for volatile fatty acids (VFAs) in the anaerobic zone using RAS NO₃⁻ (true anaerobic state lost!); add a RAS pre-anoxic zone (Johannesburg/UCT) or boost VFA fermentation while curbing excess aeration/recycle NO₃⁻!"
        ],
        "ans": 3,
        "exp": "Enhanced Biological Phosphorus Removal (EBPR) requires a true anaerobic zone (zero O₂ AND zero NO₃⁻) so Polyphosphate-Accumulating Organisms (PAOs) can sequester VFAs as intracellular PHA. When RAS brings 8 mg/L NO₃⁻-N into the anaerobic zone, ordinary heterotrophs burn ~35–50 mg/L of rbCOD/VFA reducing nitrate instead. Routing RAS through a dedicated pre-anoxic zone (Johannesburg or UCT layout) strips NO₃⁻ before RAS enters the anaerobic selector."
      },
      "vi": {
        "q": "Tại nhà máy Bardenpho 5 bậc (mục tiêu TN < 3 mg/L, TP < 0,5 mg/L), nồng độ PO₄³⁻-P đầu ra đột ngột vọt từ 0,4 lên 3,2 mg/L khi dòng bùn tuần hoàn RAS mang 8 mg/L NO₃⁻-N quay về ngăn Kỵ khí đầu tiên. Vì sao cơ chế khử Phốt pho sinh học (EBPR) sụp đổ và giải pháp công nghệ là gì?",
        "opts": [
          "Vi khuẩn PAO cần nitrat để nhả phốt pho nên cần châm thêm nitrat",
          "DO cao ở ngăn hiếu khí bậc 3 đã phá hủy hóa học ion phốt phát",
          "Ngăn thiếu khí bậc 2 (Bậc 4) bị dư thừa nên cần mở van đi tắt bỏ qua",
          "Vi khuẩn khử nitrat giành ăn hết axit béo bay hơi (VFA) nhờ NO₃⁻ từ RAS (mất điều kiện kỵ khí thực sự của PAO!); khắc phục bằng cách thêm ngăn tiền thiếu khí khử NO₃⁻ dòng RAS (cấu hình Johannesburg/UCT) hoặc tăng lên men tạo VFA!"
        ],
        "ans": 3,
        "exp": "Để khử Phốt pho sinh học (EBPR), ngăn Kỵ khí phải hoàn toàn không có cả O₂ lẫn NO₃⁻ thì vi khuẩn PAO mới hấp thu VFA tạo dự trữ PHA. Khi RAS mang 8 mg/L NO₃⁻-N về, vi khuẩn dị dưỡng dùng ngay nguồn VFA quý giá để khử nitrat, làm PAO mất lợi thế cạnh tranh. Đưa RAS qua ngăn tiền thiếu khí (Johannesburg hoặc UCT) giúp khử sạch NO₃⁻ trước khi vào vùng kỵ khí."
      }
    },
    {
      "id": "Q176",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A submerged hollow-fiber MBR running at constant net flux of 20 LMH experiences a rapid 'TMP jump' from 0.18 bar to 0.55 bar within 48 hours after one membrane-scour blower trips offline. What happened to membrane permeability (LMH/bar), what caused the sudden exponential jump, and what is the recovery action?",
        "opts": [
          "Permeability rose from 36 to 111 LMH/bar; simply double permeate flux to flush solids out",
          "Permeability plunged 67% (from 111 to 36 LMH/bar) due to lost coarse-bubble air scouring pushing local flux above Critical Flux and compressing a dense EPS cake layer; immediately restore air scour (SAD_m ≈ 0.3–0.5 Nm³/m²·h), lower flux, and run recovery CIP!",
          "TMP 0.55 bar is caused by low MLSS; turn off WAS wasting to raise MLSS above 18,000 mg/L",
          "Permeability is unchanged at 20 LMH/bar; replace all blowers with fine-bubble diffusers under the fibers"
        ],
        "ans": 1,
        "exp": "Permeability K = Flux / TMP. Initial K₁ = 20 / 0.18 = 111.1 LMH/bar; fouled K₂ = 20 / 0.55 = 36.4 LMH/bar — a 67.3% drop! In MBRs, coarse-bubble air scouring creates cross-flow shear to keep cake off fibers. Losing air scour collapses critical flux: uneven pore blocking forces remaining open pores above critical flux, triggering an exponential TMP jump. Restore coarse air scour immediately, reduce flux/relax, and perform NaOCl/citric recovery CIP."
      },
      "vi": {
        "q": "Hệ MBR sợi rỗng nhúng chìm chạy ở thông lượng thực không đổi 20 LMH bỗng xảy ra hiện tượng 'nhảy áp xuyên màng (TMP jump)' từ 0,18 bar lên 0,55 bar chỉ trong 48 giờ sau khi một máy thổi khí sục rửa màng bị sự cố dừng máy. Độ thấm màng (LMH/bar) đã biến đổi ra sao, nguyên nhân nào gây nhảy áp đột ngột và cách khắc phục?",
        "opts": [
          "Độ thấm tăng từ 36 lên 111 LMH/bar; chỉ cần tăng gấp đôi thông lượng hút để đẩy bùn ra",
          "Độ thấm tụt 67% (từ 111 xuống 36 LMH/bar) do mất lực cắt khí bọt thô làm thông lượng cục bộ vượt Thông lượng Tới hạn và nén chặt lớp bánh bùn EPS; cần khôi phục ngay khí sục rửa màng (SAD_m ≈ 0,3–0,5 Nm³/m²·h), giảm thông lượng và rửa CIP phục hồi!",
          "TMP 0,55 bar là do MLSS quá thấp; tắt xả bùn dư để nâng MLSS vượt 18.000 mg/L",
          "Độ thấm giữ nguyên 20 LMH/bar; thay toàn bộ ống sục bọt thô dưới màng bằng đĩa bọt mịn"
        ],
        "ans": 1,
        "exp": "Độ thấm K = Thông lượng / TMP. Ban đầu K₁ = 20 / 0,18 = 111,1 LMH/bar; sau tắc K₂ = 20 / 0,55 = 36,4 LMH/bar (giảm 67,3%!). Trong MBR, sục khí bọt thô dưới mô-đun tạo lực cắt chống bám bánh bùn. Mất sục khí làm thông lượng cục bộ tại các lỗ màng còn trống vượt ngưỡng tới hạn (Critical Flux), gây nén lớp bánh EPS và nhảy vọt TMP theo hàm mũ. Phải khôi phục sục khí thô, giảm lưu lượng hút và rửa CIP NaOCl/citric."
      }
    },
    {
      "id": "Q177",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A tertiary nitrifying MBBR tank (V = 200 m³, 50% fill with 500 m²/m³ plastic carriers = 50,000 m² protected area) receives 45 kg NH₄⁺-N/d at 15 °C. What is its Surface Area Loading Rate (SALR), and why does effluent NH₄⁺-N spike when operators reduce bulk DO from 4.5 to 1.8 mg/L?",
        "opts": [
          "SALR = 9.0 g N/m²·d; nitrification fails because 1.8 mg/L DO is too high for biofilms",
          "SALR = 0.225 g N/m²·d; lowering DO causes plastic carriers to sink permanently",
          "SALR = 0.90 g NH₄⁺-N/m²·d (healthy 0.8–1.2 design range), but nitrification in fixed biofilms is O₂-diffusion-limited—requiring bulk DO of 4–6 mg/L to drive oxygen deep past the boundary layer into autotrophic biofilm!",
          "SALR = 4.5 g N/m²·d; MBBR requires strictly anoxic conditions (DO < 0.5 mg/L) for nitrification"
        ],
        "ans": 2,
        "exp": "Protected area A = 200 m³ × 0.50 × 500 m²/m³ = 50,000 m². SALR = (45 × 1,000 g/d) / 50,000 m² = 0.90 g NH₄⁺-N/m²·d (right inside the typical 0.8–1.2 g N/m²·d tertiary nitrification window). Unlike suspended activated sludge (which nitrifies fine at DO = 2.0 mg/L), MBBR nitrification rate scales almost linearly with bulk DO up to 4–6 mg/L because oxygen must diffuse through the stagnant liquid film and outer biofilm layer."
      },
      "vi": {
        "q": "Một bể MBBR nitrat hóa bậc ba (V = 200 m³, điền đầy 50% giá thể 500 m²/m³ ⇒ tổng diện tích bảo vệ 50.000 m²) tiếp nhận tải lượng 45 kg NH₄⁺-N/ngày ở 15 °C. Tải lượng bề mặt SALR là bao nhiêu và vì sao NH₄⁺-N đầu ra tăng vọt khi vận hành hạ DO trong nước từ 4,5 xuống 1,8 mg/L?",
        "opts": [
          "SALR = 9,0 g N/m²·ngày; nitrat hóa hỏng vì DO 1,8 mg/L quá cao với màng sinh học",
          "SALR = 0,225 g N/m²·ngày; hạ DO làm giá thể nhựa chìm hoàn toàn xuống đáy",
          "SALR = 0,90 g NH₄⁺-N/m²·ngày (nằm chuẩn trong dải thiết kế 0,8–1,2), nhưng nitrat hóa trong màng sinh học cố định bị giới hạn bởi khuếch tán O₂ — bắt buộc giữ DO tổng 4–6 mg/L để đẩy oxy thấm qua lớp biên vào sâu bên trong màng!",
          "SALR = 4,5 g N/m²·ngày; MBBR cần điều kiện thiếu khí (DO < 0,5 mg/L) để nitrat hóa"
        ],
        "ans": 2,
        "exp": "Diện tích bề mặt bảo vệ A = 200 × 0,50 × 500 = 50.000 m². SALR = 45.000 / 50.000 = 0,90 g NH₄⁺-N/m²·ngày (chuẩn thiết kế). Khác với bùn hoạt tính lơ lửng (chỉ cần DO ~2,0 mg/L), tốc độ nitrat hóa trong giá thể MBBR phụ thuộc tuyến tính vào DO khối nước tới 4–6 mg/L do lực cản khuếch tán oxy qua màng biên lỏng và lớp màng sinh học dị dưỡng bên ngoài."
      }
    },
    {
      "id": "Q178",
      "tier": "t3",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "A rectangular UASB reactor (plan area 10 m × 8 m = 80 m²) treats 1,440 m³/d (60 m³/h) of food-processing wastewater. To dilute high influent COD and buffer pH, an operator opens the effluent recycle pump to R = 200% (120 m³/h, making total upflow 180 m³/h). What is the resulting upflow velocity (v_up) and operational risk?",
        "opts": [
          "v_up triples from 0.75 m/h to 2.25 m/h—exceeding the 1.0–1.5 m/h granular UASB peak limit and washing precious anaerobic granules out through the 3-phase GLS separator!",
          "v_up drops from 0.75 m/h to 0.25 m/h, causing anaerobic dead zones",
          "v_up rises to 1.50 m/h, which is completely safe with zero bed expansion",
          "Effluent recycle does not affect v_up because recycled water bypasses the sludge bed"
        ],
        "ans": 0,
        "exp": "Influent flow Q = 1,440 / 24 = 60 m³/h → base v_up = 60 / 80 = 0.75 m/h (ideal 0.5–1.0 m/h). Adding R = 200% recycle (Q_r = 120 m³/h) into the bottom distribution grid pushes Q_total = 180 m³/h → v_up = 180 / 80 = 2.25 m/h! Exceeding ~1.2–1.5 m/h in a conventional UASB lifts and shears granules past the Gas-Liquid-Solid (GLS) baffles, stripping biomass inventory. (Only tall EGSB/IC reactors are engineered for 4–10 m/h.)"
      },
      "vi": {
        "q": "Một bể UASB hình chữ nhật (diện tích mặt bằng 10 m × 8 m = 80 m²) xử lý 1.440 m³/ngày (60 m³/h) nước thải chế biến thực phẩm. Để pha loãng COD và đệm pH, nhân viên mở bơm tuần hoàn nước sau xử lý với tỷ lệ R = 200% (120 m³/h, nâng tổng lưu lượng dâng lên 180 m³/h). Vận tốc dòng dâng (v_up) mới và rủi ro vận hành là gì?",
        "opts": [
          "v_up tăng gấp 3 từ 0,75 m/h lên 2,25 m/h — vượt xa giới hạn đỉnh 1,0–1,5 m/h của UASB bùn hạt và cuốn trôi hàng loạt hạt bùn kỵ khí quý giá qua bộ tách 3 pha GLS!",
          "v_up giảm từ 0,75 m/h xuống 0,25 m/h gây vùng chết kỵ khí",
          "v_up tăng lên 1,50 m/h, hoàn toàn an toàn và không giãn nở tầng bùn",
          "Tuần hoàn nước đầu ra không ảnh hưởng v_up vì nước tuần hoàn đi vòng qua tầng bùn"
        ],
        "ans": 0,
        "exp": "Lưu lượng vào Q = 1.440 / 24 = 60 m³/h ⇒ v_up ban đầu = 60 / 80 = 0,75 m/h (lý tưởng 0,5–1,0 m/h). Cộng thêm tuần hoàn R = 200% (120 m³/h) vào giàn phân phối đáy nâng Q_tổng = 180 m³/h ⇒ v_up = 180 / 80 = 2,25 m/h! Vượt ngưỡng 1,2–1,5 m/h ở bể UASB tiêu chuẩn sẽ đẩy vỡ và rửa trôi bùn hạt qua vách tách 3 pha GLS (chỉ bể cao EGSB/IC mới chịu được 4–10 m/h)."
      }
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
          "R = 150% (1.50)",
          "R = 300% (3.00)",
          "R = 25% (0.25)"
        ],
        "ans": 1,
        "exp": "Mass balance for pressurized-recycle DAF: A/S = (C_air_released × R) / S_a, where C_air_released = 1.3 × s_a × (f·P − 1) ≈ 75 mg/L at 20 °C (s_a = 18.7 mL/L, f = 0.80, P ≈ 5.1 atm abs). Solving for R at target A/S = 0.030 (middle of optimal 0.02–0.04 band): R = (A/S × S_a) / C_air = (0.030 × 3,750) / 75 = 1.50 = 150% recycle!"
      },
      "vi": {
        "q": "Bể tuyển nổi khí hòa tan (DAF) làm đặc bùn hoạt tính dư có nồng độ đầu vào S_a = 3.750 mg/L. Bình bão hòa khí áp suất 5 bar giải phóng 75 mg vi bọt khí trên mỗi lít nước tuần hoàn có áp. Nếu nhà máy đang chạy tỷ lệ tuần hoàn R = 50% (chỉ đạt A/S = 0,010 khiến bùn bị chìm), cần đặt tỷ lệ tuần hoàn R = Q_r / Q bằng bao nhiêu để đạt mục tiêu tối ưu A/S = 0,030?",
        "opts": [
          "R = 75% (0,75)",
          "R = 150% (1,50)",
          "R = 300% (3,00)",
          "R = 25% (0,25)"
        ],
        "ans": 1,
        "exp": "Cân bằng khối lượng DAF tuần hoàn có áp: A/S = (C_khí_nhả × R) / S_a (với C_khí_nhả = 1,3 × s_a × (f·P − 1) ≈ 75 mg/L ở 20 °C). Để đạt A/S = 0,030 (giữa dải tối ưu 0,02–0,04): R = (0,030 × 3.750) / 75 = 1,50 = 150%!"
      }
    },
    {
      "id": "Q180",
      "tier": "t3",
      "cat": "sludge",
      "free": true,
      "en": {
        "q": "A dewatering centrifuge receives thickened sludge at C_feed = 3.0% TS. Normally it produces 22.0% cake with 0.04% (400 mg/L) centrate solids (98.8% solids capture). After an operator severely overdoses cationic polymer, viscous blinding drops cake to 16.0% and spikes centrate to 0.45% (4,500 mg/L). Using Capture% = [C_cake × (C_feed − C_cent)] / [C_feed × (C_cake − C_cent)] × 100, what is the degraded Solids Capture Efficiency?",
        "opts": [
          "96.5% — negligible impact on the main plant",
          "72.0% — almost one-third of all solids are lost",
          "99.2% — polymer overdose always raises capture efficiency",
          "87.5% — recirculating 12.5% of fine solids back to the headworks, driving up aeration oxygen demand and secondary clarifier load!"
        ],
        "ans": 3,
        "exp": "Capture% = [16.0 × (3.0 − 0.45)] / [3.0 × (16.0 − 0.45)] × 100 = (16.0 × 2.55) / (3.0 × 15.55) × 100 = 40.80 / 46.65 × 100 = 87.46% ≈ 87.5%! Dropping from 98.8% to 87.5% sends 12.5% of dewatered solids (fine colloids + unattached polymer) straight back to the liquid train, causing a 'solids merry-go-round' that degrades effluent clarity and wastes polymer."
      },
      "vi": {
        "q": "Máy ép bùn ly tâm nhận bùn đặc đầu vào C_feed = 3,0% chất khô (TS). Bình thường máy ép được bánh bùn 22,0% với nước tách bùn 0,04% (400 mg/L), đạt hiệu suất thu hồi rắn 98,8%. Khi vận hành châm quá liều mạnh polymer cation, hiện tượng nhớt bít lưới làm bánh bùn tụt còn 16,0% và nước tách vọt lên 0,45% (4.500 mg/L). Theo công thức Capture% = [C_cake × (C_feed − C_cent)] / [C_feed × (C_cake − C_cent)] × 100, hiệu suất thu hồi chất rắn mới còn bao nhiêu?",
        "opts": [
          "96,5% — ảnh hưởng không đáng kể tới nhà máy",
          "72,0% — mất gần một phần ba tổng lượng bùn",
          "99,2% — châm dư polymer luôn tăng hiệu suất thu hồi",
          "87,5% — hoàn lưu tới 12,5% cặn mịn quay ngược lại đầu nhà máy, làm tăng tải oxy hiếu khí và quá tải bể lắng thứ cấp!"
        ],
        "ans": 3,
        "exp": "Capture% = [16,0 × (3,0 − 0,45)] / [3,0 × (16,0 − 0,45)] × 100 = (16,0 × 2,55) / (3,0 × 15,55) × 100 = 40,80 / 46,65 × 100 = 87,46% ≈ 87,5%! Hiệu suất tụt từ 98,8% xuống 87,5% đẩy 12,5% bùn mịn quay vòng về đầu vào (vòng luẩn quẩn bùn) vừa tốn polymer vừa làm đục nước đầu ra."
      }
    },
    {
      "id": "Q181",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "Using Monod growth kinetics for autotrophic nitrifiers at 15 °C with maximum specific growth rate μ_max = 0.45 d⁻¹ and endogenous decay coefficient k_d = 0.05 d⁻¹, what are the theoretical washout minimum SRT (θ_c,min) and the required design SRT applying a Safety Factor SF = 2.5?",
        "opts": [
          "θ_c,min = 2.00 d; Design SRT = 5.00 d",
          "θ_c,min = 2.50 d; Design SRT = 6.25 d",
          "θ_c,min = 2.22 d; Design SRT = 5.56 d",
          "θ_c,min = 5.00 d; Design SRT = 12.5 d"
        ],
        "ans": 1,
        "exp": "At substrate saturation (washout boundary), 1 / θ_c,min = μ_max − k_d = 0.45 − 0.05 = 0.40 d⁻¹ → θ_c,min = 1 / 0.40 = 2.50 days. Applying the peak-load/temperature Safety Factor SF = 2.5 gives Design SRT = 2.50 × 2.5 = 6.25 days (aerobic SRT!). Operating below 2.50 days washes nitrifiers out faster than they can divide."
      },
      "vi": {
        "q": "Áp dụng động học sinh trưởng Monod cho vi khuẩn nitrat hóa tự dưỡng ở 15 °C với tốc độ sinh trưởng riêng cực đại μ_max = 0,45 ngày⁻¹ và hệ số phân hủy nội bào k_d = 0,05 ngày⁻¹, tuổi bùn rửa trôi tối thiểu lý thuyết (θ_c,min) và tuổi bùn thiết kế với hệ số an toàn SF = 2,5 là bao nhiêu?",
        "opts": [
          "θ_c,min = 2,00 ngày; SRT thiết kế = 5,00 ngày",
          "θ_c,min = 2,50 ngày; SRT thiết kế = 6,25 ngày",
          "θ_c,min = 2,22 ngày; SRT thiết kế = 5,56 ngày",
          "θ_c,min = 5,00 ngày; SRT thiết kế = 12,5 ngày"
        ],
        "ans": 1,
        "exp": "Tại ngưỡng rửa trôi (cơ chất bão hòa), 1 / θ_c,min = μ_max − k_d = 0,45 − 0,05 = 0,40 ngày⁻¹ ⇒ θ_c,min = 1 / 0,40 = 2,50 ngày. Nhân hệ số an toàn SF = 2,5 cho ra SRT thiết kế (vùng hiếu khí) = 2,50 × 2,5 = 6,25 ngày. Nếu chạy dưới 2,50 ngày, vi khuẩn nitrat hóa sẽ bị rửa trôi nhanh hơn tốc độ sinh sản."
      }
    },
    {
      "id": "Q182",
      "tier": "t4",
      "cat": "biology",
      "free": true,
      "en": {
        "q": "An aeration basin requires an Actual Oxygen Transfer Rate AOTR = 80 kg O₂/h at T = 25 °C (sea level) and operating DO C_L = 2.0 mg/L. Given α = 0.55, diffuser fouling factor F = 0.90, β = 0.95, field saturation C_s,25 = 8.26 mg/L, clean-water standard C_s,20 = 9.09 mg/L, and θ = 1.024, what clean-water SOTR must be specified?",
        "opts": [
          "80 kg O₂/h (no correction needed)",
          "125 kg O₂/h (AOTR/SOTR = 0.64)",
          "162 kg O₂/h (AOTR/SOTR = 0.495)",
          "223 kg O₂/h (AOTR/SOTR = 0.358 — nearly 2.8× the actual field oxygen demand!)"
        ],
        "ans": 3,
        "exp": "AOTR / SOTR = α · F · [(β · C_s,25 − C_L) / C_s,20] · θ^(T − 20) = 0.55 × 0.90 × [(0.95 × 8.26 − 2.0) / 9.09] × 1.024^5 = 0.495 × (5.847 / 9.09) × 1.1259 = 0.3585. Therefore SOTR = 80 / 0.3585 = 223.2 ≈ 223 kg O₂/h! (In submerged diffuser design, mid-depth submergence C_∞ replaces surface C_s using the exact same formula structure.)"
      },
      "vi": {
        "q": "Một bể hiếu khí cần tốc độ truyền oxy thực tế AOTR = 80 kg O₂/h ở nhiệt độ T = 25 °C (mực nước biển) và DO vận hành C_L = 2,0 mg/L. Cho α = 0,55, hệ số bám bẩn đĩa khí F = 0,90, β = 0,95, nồng độ bão hòa C_s,25 = 8,26 mg/L, chuẩn nước sạch C_s,20 = 9,09 mg/L và θ = 1,024. Tốc độ truyền oxy tiêu chuẩn SOTR cần đặt hàng thiết kế là bao nhiêu?",
        "opts": [
          "80 kg O₂/h (không cần hiệu chỉnh)",
          "125 kg O₂/h (AOTR/SOTR = 0,64)",
          "162 kg O₂/h (AOTR/SOTR = 0,495)",
          "223 kg O₂/h (AOTR/SOTR = 0,358 — gấp gần 2,8 lần nhu cầu oxy thực tế!)"
        ],
        "ans": 3,
        "exp": "AOTR / SOTR = α · F · [(β · C_s,25 − C_L) / C_s,20] · θ^(T − 20) = 0,55 × 0,90 × [(0,95 × 8,26 − 2,0) / 9,09] × 1,024^5 = 0,495 × 0,6432 × 1,1259 = 0,3585. Suy ra SOTR = 80 / 0,3585 = 223,2 ≈ 223 kg O₂/h! Quên hệ số α, F hoặc chênh lệch bão hòa sẽ làm thiếu hụt công suất máy thổi khí gần 3 lần."
      }
    },
    {
      "id": "Q183",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 1,200 m ductile-iron force main (Hazen-Williams C = 120) conveys Q = 0.15 m³/s. Using h_f = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87), how much friction headloss is saved by upsizing from DN 300 (D = 0.30 m) to DN 400 (D = 0.40 m)?",
        "opts": [
          "Headloss drops 75.4%—from 18.9 m down to 4.7 m (saving 14.3 m of continuous pumping head thanks to the D^4.87 exponent!)",
          "Headloss drops only 25%—from 18.9 m down to 14.2 m",
          "Headloss drops 44%—from 18.9 m down to 10.6 m (proportional to D²)",
          "Headloss stays nearly identical at 18.9 m because C = 120 is unchanged"
        ],
        "ans": 0,
        "exp": "For D₁ = 0.30 m: h_f1 = 10.67 × 1,200 × (0.15^1.852) / (120^1.852 × 0.30^4.87) = 18.93 m. Because h_f ∝ 1 / D^4.87, upsizing 33% to D₂ = 0.40 m multiplies friction loss by (0.30 / 0.40)^4.87 = 0.2464 → h_f2 = 4.66 m! Saving 14.3 m of dynamic head dramatically cuts 20-year lifecycle pumping energy."
      },
      "vi": {
        "q": "Tuyến ống áp lực gang dẻo dài 1.200 m (hệ số Hazen-Williams C = 120) dẫn lưu lượng Q = 0,15 m³/s. Theo công thức h_f = 10,67 · L · Q^1,852 / (C^1,852 · D^4,87), nâng cỡ ống từ DN 300 (0,30 m) lên DN 400 (0,40 m) giảm được bao nhiêu tổn thất cột áp ma sát?",
        "opts": [
          "Tổn thất giảm tới 75,4% — từ 18,9 m xuống còn 4,7 m (tiết kiệm 14,3 m cột áp bơm liên tục nhờ lũy thừa D^4,87!)",
          "Tổn thất chỉ giảm 25% — từ 18,9 m xuống 14,2 m",
          "Tổn thất giảm 44% — từ 18,9 m xuống 10,6 m (tỷ lệ theo D²)",
          "Tổn thất gần như không đổi ở 18,9 m vì hệ số C = 120 giữ nguyên"
        ],
        "ans": 0,
        "exp": "Với D₁ = 0,30 m: h_f1 = 10,67 × 1.200 × (0,15^1,852) / (120^1,852 × 0,30^4,87) = 18,93 m. Do h_f tỷ lệ nghịch D^4,87, nâng đường kính lên 0,40 m làm tổn thất còn (0,30/0,40)^4,87 = 0,2464 lần ⇒ h_f2 = 4,66 m, tiết kiệm 14,3 m cột áp và lượng điện bơm khổng lồ suốt vòng đời 20 năm."
      }
    },
    {
      "id": "Q184",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular concrete sanitary sewer with diameter D = 0.60 m and Manning's n = 0.013 is laid at slope S = 0.0025 m/m. Using Manning's equation V = (1/n) · R_h^(2/3) · S^(1/2), what are its full-pipe velocity (V_full), full discharge (Q_full), and velocity at exactly half-full depth (d/D = 0.50)?",
        "opts": [
          "V_full = 0.54 m/s, Q_full = 153 L/s, and V_half = 0.27 m/s",
          "V_full = 2.17 m/s, Q_full = 614 L/s, and V_half = 1.54 m/s",
          "V_full = 1.09 m/s, Q_full = 307 L/s (0.307 m³/s), and V_half = 1.09 m/s (identical to V_full because R_h = D/4 at both full and half-full!)",
          "V_full = 1.09 m/s, Q_full = 307 L/s, and V_half = 0.54 m/s"
        ],
        "ans": 2,
        "exp": "Hydraulic radius when full: R_h = A / P = (πD²/4) / (πD) = D / 4 = 0.60 / 4 = 0.150 m. V_full = (1 / 0.013) × (0.150^(2/3)) × (0.0025^0.5) = 76.923 × 0.2823 × 0.05 = 1.086 ≈ 1.09 m/s. Area A_full = π × 0.60² / 4 = 0.2827 m² → Q_full = 0.2827 × 1.086 = 0.307 m³/s (307 L/s). At half-full (d/D = 0.50), both A and P are halved so R_h = D/4 is unchanged → V_half = V_full = 1.09 m/s!"
      },
      "vi": {
        "q": "Một tuyến cống thoát nước thải bê tông tròn đường kính D = 0,60 m, độ nhám Manning n = 0,013, đặt dốc S = 0,0025 m/m. Theo công thức Manning V = (1/n) · R_h^(2/3) · S^(1/2), vận tốc chảy đầy (V_full), lưu lượng chảy đầy (Q_full) và vận tốc khi chảy đúng nửa ống (d/D = 0,50) là bao nhiêu?",
        "opts": [
          "V_full = 0,54 m/s, Q_full = 153 L/s và V_half = 0,27 m/s",
          "V_full = 2,17 m/s, Q_full = 614 L/s và V_half = 1,54 m/s",
          "V_full = 1,09 m/s, Q_full = 307 L/s (0,307 m³/s) và V_half = 1,09 m/s (bằng đúng V_full vì bán kính thủy lực R_h = D/4 ở cả hai trạng thái!)",
          "V_full = 1,09 m/s, Q_full = 307 L/s và V_half = 0,54 m/s"
        ],
        "ans": 2,
        "exp": "Bán kính thủy lực khi chảy đầy: R_h = D / 4 = 0,60 / 4 = 0,150 m. V_full = (1 / 0,013) × 0,150^(2/3) × 0,0025^(1/2) = 76,923 × 0,2823 × 0,05 = 1,086 ≈ 1,09 m/s. Tiết diện A = π × 0,60² / 4 = 0,2827 m² ⇒ Q_full = 0,307 m³/s (307 L/s). Ở mực nửa ống (d/D = 0,50), cả A và chu vi ướt P đều giảm một nửa nên R_h không đổi ⇒ V_half = V_full = 1,09 m/s!"
      }
    },
    {
      "id": "Q185",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "In a circular gravity sewer with constant Manning's n, dry-weather night flow drops to depth ratio d/D = 0.15 (where hydraulic elements give R_h / R_h,full = 0.372 and V / V_full = 0.517). What minimum V_full is required to still preserve the 0.60 m/s self-cleansing velocity at d/D = 0.15—and why does an egg-shaped sewer outperform a circular pipe here?",
        "opts": [
          "V_full ≥ 0.60 m/s; circular pipes have higher hydraulic radius at low flow than egg-shaped pipes",
          "V_full ≥ 1.16 m/s (0.60 / 0.517); an egg-shaped invert concentrates low flow into a narrow radius, keeping R_h and velocity higher so grit does not deposit and turn septic!",
          "V_full ≥ 0.31 m/s; shallow depth always speeds up gravity sewer flow",
          "V_full ≥ 3.00 m/s; egg-shaped sewers are only used to reduce concrete cost"
        ],
        "ans": 1,
        "exp": "At d/D = 0.15 in a circular pipe, V / V_full = (R_h / R_h,full)^(2/3) = 0.3715^(2/3) = 0.517 (carrying only 4.9% of Q_full!). To maintain V ≥ 0.60 m/s at night low flow, V_full must be at least 0.60 / 0.517 = 1.16 m/s (steep slope!). Egg-shaped (ovoid) profiles narrow at the invert so R_h = A/P stays significantly larger at 5–15% flow, sustaining self-cleansing velocity at flatter grades."
      },
      "vi": {
        "q": "Trong cống tròn tự chảy có hệ số nhám n không đổi, dòng chảy thấp ban đêm mùa khô hạ xuống độ đầy d/D = 0,15 (tra bảng thủy lực có R_h / R_h,full = 0,372 và V / V_full = 0,517). Cần vận tốc chảy đầy V_full tối thiểu bao nhiêu để vẫn giữ vận tốc tự làm sạch 0,60 m/s ở d/D = 0,15 — và vì sao cống hình trứng vượt trội hơn cống tròn trong tình huống này?",
        "opts": [
          "V_full ≥ 0,60 m/s; cống tròn có bán kính thủy lực lớn hơn cống hình trứng ở lưu lượng nhỏ",
          "V_full ≥ 1,16 m/s (0,60 / 0,517); đáy hình chữ V hẹp của cống trứng gom dòng chảy nhỏ dâng cao hơn, giữ R_h và vận tốc lớn hơn giúp không lắng cát và sinh khí H₂S!",
          "V_full ≥ 0,31 m/s; mực nước càng nông thì dòng chảy càng nhanh",
          "V_full ≥ 3,00 m/s; cống hình trứng chỉ dùng để giảm chi phí bê tông"
        ],
        "ans": 1,
        "exp": "Ở độ đầy d/D = 0,15 của ống tròn, V / V_full = 0,3715^(2/3) = 0,517 (lưu lượng chỉ bằng 4,9% Q_full). Để vẫn giữ vận tốc tự làm sạch ≥ 0,60 m/s, cần V_full ≥ 0,60 / 0,517 = 1,16 m/s (phải đào dốc sâu!). Tiết diện hình trứng (ovoid) thu hẹp đáy giúp duy trì R_h = A/P cao hơn hẳn khi lưu lượng nhỏ, chống lắng cặn và ăn mòn H₂S ngay cả ở độ dốc thoải."
      }
    },
    {
      "id": "Q186",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A 1,800 m ductile-iron sewage force main (wave speed a = 950 m/s, normal static head H₀ = 35 m, flow velocity v = 1.8 m/s) suffers a sudden power trip and its swing check valve slams shut in T_v = 3.0 s. Comparing T_v to critical time T_c = 2L / a, what is the peak total pressure head (H₀ + ΔH) and will a PN16 (16 bar) pipe survive?",
        "opts": [
          "T_c = 1.89 s < T_v, so surge is mild (H_max = 65 m / 6.4 bar); PN16 pipe is safe",
          "T_c = 3.79 s; ΔH = 17.4 m → H_max = 52.4 m (5.1 bar); PN16 pipe is safe",
          "T_c = 0.95 s; Joukowsky does not apply to sewage pumps",
          "T_v (3.0 s) < T_c (3.79 s), triggering FULL Joukowsky surge ΔH = 174.3 m → H_max = 209.3 m (~20.5 bar), bursting a PN16 pipe unless a surge bladder tank or slow-closing check valve is installed!"
        ],
        "ans": 3,
        "exp": "Critical wave round-trip time T_c = 2L / a = (2 × 1,800) / 950 = 3.79 s. Because valve closure T_v = 3.0 s < T_c = 3.79 s, the closure is hydraulically 'rapid' and produces full Joukowsky surge: ΔH = a · Δv / g = (950 × 1.8) / 9.81 = 174.3 m! Peak total head H_max = 35 + 174.3 = 209.3 m (209.3 × 9.81 / 100 = 20.5 bar > 16 bar PN16 rating!). Mitigation: hydro-pneumatic surge vessel, damped non-slam check valve, or VFD coast-down flywheel."
      },
      "vi": {
        "q": "Tuyến ống áp lực nước thải bằng gang dẻo dài 1.800 m (vận tốc sóng a = 950 m/s, cột áp tĩnh H₀ = 35 m, vận tốc dòng v = 1,8 m/s) gặp sự cố mất điện đột ngột làm van một chiều đóng sập trong T_v = 3,0 giây. So sánh T_v với thời gian tới hạn T_c = 2L / a, cột áp đỉnh tổng (H₀ + ΔH) là bao nhiêu và ống PN16 (16 bar) có chịu nổi không?",
        "opts": [
          "T_c = 1,89 s < T_v nên nước va nhẹ (H_max = 65 m / 6,4 bar); ống PN16 an toàn",
          "T_c = 3,79 s; ΔH = 17,4 m ⇒ H_max = 52,4 m (5,1 bar); ống PN16 an toàn",
          "T_c = 0,95 s; công thức Joukowsky không áp dụng cho bơm nước thải",
          "T_v (3,0 s) < T_c (3,79 s) gây nước va Joukowsky TOÀN PHẦN ΔH = 174,3 m ⇒ H_max = 209,3 m (~20,5 bar), phá vỡ ống PN16 nếu không lắp bình tích áp chống nước va hoặc van một chiều đóng êm!"
        ],
        "ans": 3,
        "exp": "Thời gian tới hạn T_c = 2L / a = (2 × 1.800) / 950 = 3,79 giây. Do van đóng trong 3,0 s < 3,79 s (đóng nhanh), áp suất nước va đạt cực đại Joukowsky: ΔH = a · Δv / g = (950 × 1,8) / 9,81 = 174,3 m! Tổng cột áp đỉnh = 35 + 174,3 = 209,3 m (~20,5 bar > 16 bar của ống PN16!). Cần lắp bình điều áp khí nén (surge vessel) hoặc van một chiều giảm chấn."
      }
    },
    {
      "id": "Q187",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A centrifugal pump with NPSHr = 5.5 m lifts hot 60 °C industrial effluent from an open sump with static suction lift Z_s = −2.0 m and suction friction h_f = 1.2 m. At 60 °C, water has γ = 9.65 kN/m³, atmospheric pressure head h_atm = 101.3 / 9.65 = 10.50 m, and vapor pressure head h_v = 19.9 / 9.65 = 2.06 m (vs. 0.24 m at 20 °C). What is NPSHa, and will the pump cavitate?",
        "opts": [
          "NPSHa = 9.24 m > 5.5 m — safely avoids cavitation",
          "NPSHa = 7.06 m > 5.5 m — temperature has negligible impact on NPSHa",
          "NPSHa = 5.24 m < 5.5 m — YES, it cavitates at 60 °C even though it ran safely at 20 °C (NPSHa = 6.91 m)!",
          "NPSHa = 1.24 m — vapor pressure only matters above 100 °C"
        ],
        "ans": 2,
        "exp": "NPSHa = h_atm + Z_s − h_f − h_v = 10.50 − 2.00 − 1.20 − 2.06 = 5.24 m! Because NPSHa (5.24 m) < NPSHr (5.50 m), water flashes to vapor bubbles in the impeller eye and cavitates violently. At 20 °C, h_v was only 0.24 m (NPSHa = 6.91 m, safe). Hot industrial/thermophilic sludge pumps should always use flooded suction (positive Z_s) or submersible mounting!"
      },
      "vi": {
        "q": "Một bơm ly tâm có NPSHr = 5,5 m hút nước thải công nghiệp nóng 60 °C từ bể hở với chiều cao hút tĩnh Z_s = −2,0 m và tổn thất ống hút h_f = 1,2 m. Ở 60 °C, nước có γ = 9,65 kN/m³, cột áp khí quyển h_atm = 101,3 / 9,65 = 10,50 m và cột áp hơi bão hòa h_v = 19,9 / 9,65 = 2,06 m (so với chỉ 0,24 m ở 20 °C). Giá trị NPSHa là bao nhiêu và bơm có bị xâm thực không?",
        "opts": [
          "NPSHa = 9,24 m > 5,5 m — hoàn toàn không bị xâm thực",
          "NPSHa = 7,06 m > 5,5 m — nhiệt độ hầu như không ảnh hưởng tới NPSHa",
          "NPSHa = 5,24 m < 5,5 m — CÓ, bơm bị xâm thực nặng ở 60 °C dù ở 20 °C chạy hoàn toàn an toàn (NPSHa = 6,91 m)!",
          "NPSHa = 1,24 m — áp suất hơi chỉ cần xét khi nước trên 100 °C"
        ],
        "ans": 2,
        "exp": "NPSHa = h_atm + Z_s − h_f − h_v = 10,50 − 2,00 − 1,20 − 2,06 = 5,24 m < NPSHr (5,50 m) ⇒ nước sôi hóa hơi tại tâm cánh bơm gây xâm thực rỗ cánh! Ở 20 °C, h_v chỉ 0,24 m (NPSHa = 6,91 m nên an toàn). Bơm nước thải nóng hoặc bùn kỵ khí ưa nhiệt bắt buộc đặt hút ngập dương (Z_s > 0) hoặc dùng bơm chìm."
      }
    },
    {
      "id": "Q188",
      "tier": "t4",
      "cat": "standards",
      "free": true,
      "en": {
        "q": "An underground rectangular concrete basin (outer footprint 12 m × 8 m) sits 4.5 m below design high groundwater table (γ_w = 9.81 kN/m³). When drained empty for maintenance, its structural dead weight is W = 3,800 kN. To satisfy ACI 350 buoyancy uplift Safety Factor FS ≥ 1.20, how much additional resisting downward force (e.g., perimeter toe-slab soil overburden or tension piles) is needed?",
        "opts": [
          "1,286 kN (F_b = 4,238 kN, current FS = 0.90 < 1.0 → would pop out of the ground without ballast/toe-slab overburden or piles!)",
          "438 kN (only enough to reach FS = 1.00)",
          "0 kN — empty concrete tanks never float because concrete is denser than water",
          "5,086 kN — the entire buoyancy force must be added on top of W"
        ],
        "ans": 0,
        "exp": "Hydrostatic uplift force F_b = V_displaced × γ_w = (12 × 8 × 4.5) × 9.81 = 432 × 9.81 = 4,237.9 kN. Initial FS = 3,800 / 4,237.9 = 0.90 (< 1.0 — tank floats!). For ACI 350 FS ≥ 1.20: W_req = 1.20 × 4,237.9 = 5,085.5 kN. Additional resisting force required = 5,085.5 − 3,800 = 1,285.5 ≈ 1,286 kN, economically achieved via an extended base toe-slab engaging saturated backfill weight, buoyant ballast concrete, tension micropiles, or pressure-relief flap valves."
      },
      "vi": {
        "q": "Một bể bê tông ngầm hình chữ nhật (kích thước ngoài 12 m × 8 m) nằm ngập 4,5 m dưới mực nước ngầm thiết kế cao nhất (γ_w = 9,81 kN/m³). Khi tháo cạn để bảo trì, tổng trọng lượng bản thân kết cấu là W = 3.800 kN. Để đạt hệ số an toàn chống đẩy nổi FS ≥ 1,20 theo ACI 350, cần bổ sung tối thiểu bao nhiêu lực giữ chống nổi (nhờ mở rộng bản cánh đáy gánh đất đắp hoặc cọc chịu nhổ)?",
        "opts": [
          "1.286 kN (lực đẩy nổi F_b = 4.238 kN, FS hiện tại chỉ 0,90 < 1,0 ⇒ bể sẽ bị đẩy trồi khỏi mặt đất nếu không có cánh đáy giữ đất, đối trọng hoặc cọc nhổ!)",
          "438 kN (chỉ cần đủ để đạt FS = 1,00)",
          "0 kN — bể bê tông rỗng không bao giờ nổi vì bê tông nặng hơn nước",
          "5.086 kN — phải cộng thêm toàn bộ lực đẩy nổi lên trên W"
        ],
        "ans": 0,
        "exp": "Lực đẩy nổi thủy tĩnh F_b = (12 × 8 × 4,5) × 9,81 = 432 × 9,81 = 4.237,9 kN. Hiện tại FS = 3.800 / 4.237,9 = 0,90 (< 1,0, bể bị trồi!). Để đạt FS ≥ 1,20 (ACI 350): W_yc = 1,20 × 4.237,9 = 5.085,5 kN ⇒ lực chống nổi cần bổ sung = 5.085,5 − 3.800 = 1.285,5 ≈ 1.286 kN bằng bản cánh đáy mở rộng (toe-slab) giữ cột đất đắp bão hòa, tăng dày đáy hoặc cọc chịu nhổ."
      }
    },
    {
      "id": "Q189",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A Lamella inclined-plate clarifier contains N = 120 plates, each 1.2 m wide × 2.5 m long (3.0 m²), inclined at θ = 60° to the horizontal. Applying Hazen's surface-loading theory with effective horizontal projected area A_eff = N · A_p · cos θ and a design projected overflow rate SOR_proj = 1.2 m/h, what is the maximum design flow Q_max?",
        "opts": [
          "432 m³/h (using full unprojected plate area 360 m²)",
          "216 m³/h (5,184 m³/d) based on A_eff = 180 m² — proving how stacked plates multiply settling area ~6–10× within a tiny tank footprint!",
          "374 m³/h (using sin 60° = 0.866 instead of cos 60°)",
          "90 m³/h (only the open tank plan area counts in Hazen theory)"
        ],
        "ans": 1,
        "exp": "Under Hazen's discrete settling theory, removal depends on horizontal projected settling area, not tank depth. Each plate has area A_p = 1.2 × 2.5 = 3.0 m². At θ = 60° (needed for gravity sludge self-sliding), cos 60° = 0.50 → A_eff = 120 × 3.0 × 0.50 = 180.0 m². Maximum flow Q_max = A_eff × SOR_proj = 180.0 × 1.2 = 216.0 m³/h (5,184 m³/d)! (Using sin 60° is a classic FE/PE trig trap.)"
      },
      "vi": {
        "q": "Một bể lắng tấm nghiêng Lamella gồm N = 120 tấm kích thước mỗi tấm rộng 1,2 m × dài 2,5 m (3,0 m²), đặt nghiêng góc θ = 60° so với phương ngang. Áp dụng lý thuyết lắng Hazen với diện tích chiếu ngang hữu hiệu A_eff = N · A_p · cos θ và tải trọng bề mặt thiết kế SOR_proj = 1,2 m/h, lưu lượng xử lý tối đa Q_max là bao nhiêu?",
        "opts": [
          "432 m³/h (tính theo diện tích bản tấm chưa chiếu 360 m²)",
          "216 m³/h (5.184 m³/ngày) dựa trên A_eff = 180 m² — cho thấy xếp chồng tấm nghiêng nhân diện tích lắng lên ~6–10 lần trên diện tích đất rất nhỏ!",
          "374 m³/h (dùng sin 60° = 0,866 thay vì cos 60°)",
          "90 m³/h (chỉ tính diện tích mặt bằng bể theo lý thuyết Hazen)"
        ],
        "ans": 1,
        "exp": "Theo lý thuyết Hazen, hiệu quả lắng phụ thuộc diện tích chiếu ngang chứ không phụ thuộc chiều sâu. Mỗi tấm có A_p = 1,2 × 2,5 = 3,0 m², góc nghiêng 60° (để bùn tự trượt) có cos 60° = 0,50 ⇒ A_eff = 120 × 3,0 × 0,50 = 180,0 m². Suy ra Q_max = 180,0 × 1,2 = 216,0 m³/h (5.184 m³/ngày). Dùng sin 60° là bẫy lượng giác kinh điển trong đề thi!"
      }
    },
    {
      "id": "Q190",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A textile-dyeing polishing plant uses Fenton's AOP (pH 3.0) to oxidize ΔCOD = 400 mg/L across Q = 500 m³/d (200 kg COD/d). Using practical design mass ratios H₂O₂ : ΔCOD = 1.5 : 1 and H₂O₂ : Fe²⁺ = 5 : 1, how much pure H₂O₂, Fe²⁺ catalyst, and dry Fe(OH)₃ chemical sludge (after lime neutralization to pH 7.5) are generated daily?",
        "opts": [
          "100 kg/d H₂O₂, 20 kg/d Fe²⁺, and 0 kg/d iron sludge (catalyst completely vanishes)",
          "200 kg/d H₂O₂, 100 kg/d Fe²⁺, and 100 kg/d Fe(OH)₃ sludge",
          "600 kg/d H₂O₂, 30 kg/d Fe²⁺, and 30 kg/d Fe(OH)₃ sludge",
          "300 kg/d pure H₂O₂ (~857 kg/d of 35% commercial H₂O₂), 60 kg/d Fe²⁺, and ~115 kg/d dry Fe(OH)₃ chemical sludge!"
        ],
        "ans": 3,
        "exp": "Step 1: Pure H₂O₂ = 200 kg COD/d × 1.5 = 300 kg/d (at 35% commercial strength: 300 / 0.35 = 857.1 kg/d). Step 2: Fe²⁺ catalyst = 300 / 5 = 60 kg/d. Step 3: Upon neutralizing from pH 3.0 to 7.5, Fe³⁺ precipitates as Fe(OH)₃ (MW 106.87 vs Fe 55.85 → factor 1.914): dry Fe(OH)₃ sludge = 60 × 1.914 = 114.8 ≈ 115 kg/d! Always budget this iron sludge in Fenton OPEX."
      },
      "vi": {
        "q": "Hệ xử lý đánh bóng nước thải dệt nhuộm dùng oxy hóa bậc cao Fenton (pH 3,0) khử ΔCOD = 400 mg/L cho lưu lượng Q = 500 m³/ngày (200 kg COD/ngày). Với tỷ lệ khối lượng thực tế H₂O₂ : ΔCOD = 1,5 : 1 và H₂O₂ : Fe²⁺ = 5 : 1, lượng H₂O₂ nguyên chất, xúc tác Fe²⁺ và bùn hóa lý khô Fe(OH)₃ (sau khi trung hòa vôi lên pH 7,5) phát sinh mỗi ngày là bao nhiêu?",
        "opts": [
          "100 kg/ngày H₂O₂, 20 kg/ngày Fe²⁺ và 0 kg/ngày bùn sắt (xúc tác tự biến mất)",
          "200 kg/ngày H₂O₂, 100 kg/ngày Fe²⁺ và 100 kg/ngày bùn Fe(OH)₃",
          "600 kg/ngày H₂O₂, 30 kg/ngày Fe²⁺ và 30 kg/ngày bùn Fe(OH)₃",
          "300 kg/ngày H₂O₂ nguyên chất (~857 kg/ngày dung dịch H₂O₂ 35%), 60 kg/ngày Fe²⁺ và ~115 kg/ngày bùn khô Fe(OH)₃!"
        ],
        "ans": 3,
        "exp": "Bước 1: H₂O₂ nguyên chất = 200 × 1,5 = 300 kg/ngày (dung dịch thương phẩm 35%: 300 / 0,35 = 857,1 kg/ngày). Bước 2: Fe²⁺ = 300 / 5 = 60 kg/ngày. Bước 3: Khi nâng pH từ 3,0 lên 7,5, sắt kết tủa thành Fe(OH)₃ (M = 106,87 so với Fe = 55,85 ⇒ hệ số 1,914): bùn khô Fe(OH)₃ = 60 × 1,914 = 114,8 ≈ 115 kg/ngày! Đây là khoản chi phí thải bỏ bùn lớn nhất của Fenton."
      }
    },
    {
      "id": "Q191",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "An industrial cooling tower evaporates E = 500 m³/d (drift negligible). By upgrading makeup polishing, the plant raises Cycles of Concentration from CoC = 3 to CoC = 6. Using blowdown B = E / (CoC − 1) and makeup M = E + B, how much makeup water is saved daily and by what percentage is blowdown reduced?",
        "opts": [
          "Saves 150 m³/d of makeup water (750 → 600 m³/d) and cuts blowdown discharge by 60% (250 → 100 m³/d)!",
          "Saves 300 m³/d of makeup water and cuts blowdown by 90%",
          "Saves 50 m³/d of makeup water and cuts blowdown by 25%",
          "Makeup water stays fixed at 500 m³/d because evaporation E did not change"
        ],
        "ans": 0,
        "exp": "At CoC = 3: B₃ = 500 / (3 − 1) = 250 m³/d → M₃ = 500 + 250 = 750 m³/d. At CoC = 6: B₆ = 500 / (6 − 1) = 100 m³/d → M₆ = 500 + 100 = 600 m³/d. Daily water savings = 750 − 600 = 150 m³/d, and blowdown drops from 250 to 100 m³/d (−60%!). Note the law of diminishing returns: pushing CoC from 6 to 10 saves only 44 m³/d while raising silica/corrosion risk sharply."
      },
      "vi": {
        "q": "Một tháp giải nhiệt công nghiệp bốc hơi E = 500 m³/ngày (bỏ qua lượng bay sương). Nhờ nâng cấp xử lý nước cấp, nhà máy nâng số chu kỳ cô đặc từ CoC = 3 lên CoC = 6. Theo công thức xả đáy B = E / (CoC − 1) và nước cấp bổ sung M = E + B, nhà máy tiết kiệm được bao nhiêu nước cấp mỗi ngày và giảm bao nhiêu % lưu lượng xả đáy?",
        "opts": [
          "Tiết kiệm 150 m³/ngày nước cấp (750 → 600 m³/ngày) và cắt giảm 60% lưu lượng xả đáy (250 → 100 m³/ngày)!",
          "Tiết kiệm 300 m³/ngày nước cấp và cắt giảm 90% xả đáy",
          "Tiết kiệm 50 m³/ngày nước cấp và cắt giảm 25% xả đáy",
          "Nước cấp giữ nguyên 500 m³/ngày vì lượng bốc hơi E không đổi"
        ],
        "ans": 0,
        "exp": "Ở CoC = 3: B₃ = 500 / (3 − 1) = 250 m³/ngày ⇒ M₃ = 500 + 250 = 750 m³/ngày. Ở CoC = 6: B₆ = 500 / (6 − 1) = 100 m³/ngày ⇒ M₆ = 500 + 100 = 600 m³/ngày. Tiết kiệm nước cấp = 150 m³/ngày và giảm xả đáy (250 − 100)/250 = 60%! Lưu ý quy luật hiệu quả giảm dần: tăng tiếp từ CoC 6 lên 10 chỉ tiết kiệm thêm 44 m³/ngày nhưng tăng mạnh nguy cơ cáu cặn."
      }
    },
    {
      "id": "Q192",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "During a plant Hydraulic Grade Line (HGL) backwater check at Peak Hourly Flow, the receiving river's 100-year flood elevation at the outfall is +4.20 m. Moving upstream, total headlosses are: outfall pipe + exit = 0.65 m, chlorine contact tank + weir = 0.55 m, secondary clarifier launder/weir free-fall + piping = 0.80 m, and aeration outlet weir + splitter box = 0.70 m. What minimum water surface elevation (WSEL) is required in the aeration basin?",
        "opts": [
          "+4.20 m (same as the river flood elevation)",
          "+5.40 m (only pipe friction counts, not weir free-falls)",
          "+6.90 m (summing every hydraulic loss and free-fall backwards upstream from the +4.20 m flood tailwater!)",
          "+1.50 m (subtracting losses from the outfall elevation)"
        ],
        "ans": 2,
        "exp": "HGL profiles for gravity WWTP trains MUST be computed upstream from the controlling tailwater flood elevation: WSEL_aeration = 4.20 + 0.65 + 0.55 + 0.80 + 0.70 = +6.90 m! If the aeration basin top wall is built too low, the 100-year river flood backs up, submerging secondary clarifier V-notch weirs and causing uneven flow split and solids washout."
      },
      "vi": {
        "q": "Khi tính đường mặt nước (HGL) ngược dòng cho nhà máy xử lý nước thải ở Lưu lượng Giờ cao điểm, mực nước lũ chu kỳ 100 năm tại cửa xả sông là +4,20 m. Đi ngược về thượng lưu, các tổn thất gồm: ống xả + cửa ra = 0,65 m, bể khử trùng + máng tràn = 0,55 m, máng thu/bậc rơi tự do bể lắng thứ cấp + đường ống = 0,80 m, máng tràn bể hiếu khí + hố phân phối = 0,70 m. Cao trình mực nước tối thiểu (WSEL) cần thiết tại bể hiếu khí là bao nhiêu?",
        "opts": [
          "+4,20 m (ngang bằng mực lũ sông)",
          "+5,40 m (chỉ cộng tổn thất ma sát ống, bỏ qua bậc rơi máng tràn)",
          "+6,90 m (cộng dồn toàn bộ tổn thất thủy lực và độ rơi tự do đi ngược từ cao trình lũ hạ lưu +4,20 m!)",
          "+1,50 m (lấy cao trình cửa xả trừ đi tổn thất)"
        ],
        "ans": 2,
        "exp": "Đường mặt nước HGL cho dây chuyền tự chảy bắt buộc tính ngược từ mực nước kiểm soát hạ lưu lên thượng lưu: WSEL_hiếu_khí = 4,20 + 0,65 + 0,55 + 0,80 + 0,70 = +6,90 m! Nếu đặt cao trình bể thấp hơn, lũ 100 năm sẽ dâng ngược làm ngập chìm máng răng cưa bể lắng thứ cấp và phá vỡ phân phối dòng."
      }
    },
    {
      "id": "Q193",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A centrifugal sewage lift pump operates at TDH = 25 m (20 m STATIC elevation lift + only 5 m friction head) with a 100%-speed shutoff head of 30 m. An engineer slows its VFD to 70% speed expecting cubic Affinity Law power savings (0.70³ = 34.3%). What actually happens?",
        "opts": [
          "Power cleanly drops to 34.3% while flow holds at 70%",
          "Efficiency rises to 100% because static lift disappears at lower speed",
          "Static head also scales down as N² to 9.8 m, so flow stays normal",
          "Pump shutoff head plunges as N² (30 × 0.70² = 14.7 m < 20 m static lift!), causing ZERO flow (dead-heading/churning) and overheating—the cubic law only holds for friction-dominated systems!"
        ],
        "ans": 3,
        "exp": "The cubic Affinity Law (P ∝ N³) applies ONLY when system head is almost 100% friction (e.g., blowers or closed chilled-water loops). Because gravity static lift (20 m) NEVER decreases with speed while pump head collapses as N² (0.70² = 0.49 → max head 14.7 m < 20 m), the pump dead-heads against the check valve with zero flow, churning fluid into heat! Always plot the shifted pump curve against the true static + friction system curve."
      },
      "vi": {
        "q": "Một bơm ly tâm nâng nước thải làm việc ở cột áp TDH = 25 m (gồm 20 m cột áp TĨNH hình học và chỉ 5 m tổn thất ma sát), cột áp đóng van ở 100% tốc độ là 30 m. Một kỹ sư giảm tần số biến tần VFD xuống 70% tốc độ với kỳ vọng công suất giảm theo luật lập phương (0,70³ = 34,3%). Chuyện gì thực sự xảy ra?",
        "opts": [
          "Công suất giảm đẹp về đúng 34,3% trong khi lưu lượng giữ ở 70%",
          "Hiệu suất bơm tăng lên 100% vì cột áp tĩnh biến mất khi chạy chậm",
          "Cột áp tĩnh cũng tự giảm theo N² xuống 9,8 m nên bơm vẫn đẩy bình thường",
          "Cột áp cực đại của bơm sụt theo N² (30 × 0,70² = 14,7 m < 20 m cột áp tĩnh!) khiến lưu lượng về KHÔNG (bơm quay tù đóng van) và quá nhiệt — luật lập phương chỉ đúng với hệ thống ma sát chiếm ưu thế!"
        ],
        "ans": 3,
        "exp": "Luật đồng dạng lập phương (P ∝ N³) chỉ đúng khi tổn thất hệ thống chủ yếu là ma sát (như quạt gió hoặc vòng tuần hoàn kín). Cột áp tĩnh do trọng lực (20 m) KHÔNG BAO GIỜ giảm theo tốc độ bơm, trong khi cột áp bơm tụt theo N² (còn 14,7 m < 20 m), làm bơm không thắng nổi van một chiều (chạy cụt dòng gây nóng nước). Luôn phải vẽ giao điểm đường đặc tính bơm ở tốc độ mới với đường đặc tính hệ thống!"
      }
    },
    {
      "id": "Q194",
      "tier": "t4",
      "cat": "pretreat",
      "free": true,
      "en": {
        "q": "A 1,200 m³ industrial equalization (EQ) basin uses coarse-bubble diffused air for solids suspension and odor control. Using Metcalf & Eddy's standard coarse-air mixing rate of 0.015 m³ air / (m³ basin volume · min), what total blower airflow is required—and why are coarse-bubble diffusers specified over fine-bubble discs in raw EQ basins?",
        "opts": [
          "1.8 m³/min (108 m³/h); fine-bubble discs are actually better in raw EQ basins",
          "18.0 m³/min (1,080 m³/h); coarse-bubble diffusers resist ragging, FOG fouling, and grit clogging in unclarified raw sewage while delivering vigorous mixing roll!",
          "180 m³/min (10,800 m³/h); coarse bubbles strip 100% of COD into the air",
          "9.0 m³/min (540 m³/h); mixing is only needed when the basin is completely empty"
        ],
        "ans": 1,
        "exp": "Mixing air requirement Q_air = 1,200 m³ × 0.015 m³/(m³·min) = 18.0 m³/min = 18.0 × 60 = 1,080 m³/h (typically 10–15 L/m³·min for municipal/industrial EQ basins). Coarse-bubble stainless/PVC spargers are chosen over EPDM fine-bubble membranes in raw EQ basins because raw wastewater carries fats, grit, and fibers that quickly foul fine pores, and EQ prioritizes mixing scour over high oxygen transfer efficiency."
      },
      "vi": {
        "q": "Một bể điều hòa công nghiệp (EQ) dung tích 1.200 m³ dùng hệ sục khí bọt thô để khuấy trộn chống lắng cặn và ngăn mùi hôi. Theo định mức khuấy trộn khí bọt thô tiêu chuẩn của Metcalf & Eddy là 0,015 m³ khí / (m³ bể · phút), tổng lưu lượng khí cấp cần thiết là bao nhiêu — và vì sao ưu tiên ống bọt thô thay vì đĩa bọt mịn trong bể điều hòa nước thô?",
        "opts": [
          "1,8 m³/phút (108 m³/h); thực ra đĩa bọt mịn tốt hơn trong bể điều hòa nước thô",
          "18,0 m³/phút (1.080 m³/h); ống bọt thô chống tắc rác sợi, dầu mỡ và cát trong nước thải chưa lắng trong khi tạo dòng cuộn khuấy trộn mạnh!",
          "180 m³/phút (10.800 m³/h); bọt thô thổi bay 100% COD ra không khí",
          "9,0 m³/phút (540 m³/h); chỉ cần sục khí khi bể điều hòa đã cạn nước"
        ],
        "ans": 1,
        "exp": "Lưu lượng khí khuấy trộn Q_khí = 1.200 m³ × 0,015 m³/(m³·phút) = 18,0 m³/phút = 1.080 m³/h (định mức chuẩn 10–15 L/m³·phút). Bể điều hòa tiếp nhận nước thải thô nhiều dầu mỡ, cát và sợi rác nên ống bọt thô không bị nghẹt màng EPDM như đĩa bọt mịn, ưu tiên độ bền và lực cuộn chống lắng."
      }
    },
    {
      "id": "Q195",
      "tier": "t4",
      "cat": "reuse",
      "free": true,
      "en": {
        "q": "Filtered secondary effluent exhibits a 254 nm spectrophotometer absorbance of A₂₅₄ = 0.187 cm⁻¹ (1 cm cuvette). Using the Beer-Lambert law UVT(%) = 10^(−A₂₅₄) × 100, what is its UV Transmittance (UVT%), and what UV dose (D = I_avg · t) is delivered in a reactor with average intensity I_avg = 12.0 mW/cm² and contact time t = 4.5 s?",
        "opts": [
          "UVT = 65.0% and delivered UV dose = 54.0 mJ/cm² (exceeding typical 30–40 mJ/cm² secondary discharge targets, though below California Title 22's 100 mJ/cm² media-filter reuse standard!)",
          "UVT = 81.3% and delivered UV dose = 2.67 mJ/cm²",
          "UVT = 18.7% and delivered UV dose = 54.0 mJ/cm²",
          "UVT = 65.0% and delivered UV dose = 165 mJ/cm²"
        ],
        "ans": 0,
        "exp": "Beer-Lambert law: UVT = 10^(−0.187) × 100 = 0.6501 × 100 = 65.0%. Delivered UV fluence (dose): D = I_avg × t = 12.0 mW/cm² × 4.5 s = 54.0 mJ/cm² (since 1 mW·s = 1 mJ). Note that Title 22 unrestricted reuse requires 100 mJ/cm² for granular-media filtrate (≥ 55% UVT) or 80 mJ/cm² for MF/UF filtrate (≥ 65% UVT), so lamp intensity or contact time would need scaling up for Title 22 reuse."
      },
      "vi": {
        "q": "Nước thải sau xử lý bậc hai lọc tinh có độ hấp thụ quang phổ ở bước sóng 254 nm là A₂₅₄ = 0,187 cm⁻¹ (cuvet 1 cm). Theo định luật Beer-Lambert UVT(%) = 10^(−A₂₅₄) × 100, độ truyền quang UVT% là bao nhiêu và liều bức xạ UV (D = I_avg · t) nhận được trong máng UV có cường độ trung bình I_avg = 12,0 mW/cm² và thời gian tiếp xúc t = 4,5 giây là bao nhiêu?",
        "opts": [
          "UVT = 65,0% và liều UV = 54,0 mJ/cm² (vượt yêu cầu khử trùng xả thải bậc hai 30–40 mJ/cm², nhưng chưa đạt chuẩn tái sử dụng lọc vật liệu hạt 100 mJ/cm² của California Title 22!)",
          "UVT = 81,3% và liều UV = 2,67 mJ/cm²",
          "UVT = 18,7% và liều UV = 54,0 mJ/cm²",
          "UVT = 65,0% và liều UV = 165 mJ/cm²"
        ],
        "ans": 0,
        "exp": "Định luật Beer-Lambert: UVT = 10^(−0,187) × 100 = 65,0%. Liều UV: D = I_avg × t = 12,0 mW/cm² × 4,5 s = 54,0 mJ/cm² (vì 1 mW·s = 1 mJ). Mức này đủ khử trùng xả thải tiêu chuẩn (30–40 mJ/cm²), nhưng nếu tái sử dụng theo Title 22 cần 80 mJ/cm² (sau màng UF) hoặc 100 mJ/cm² (sau lọc cát)."
      }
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
          "Y_obs = 0.375 kg VSS/kg BOD₅ and P_x,VSS = 412.5 kg VSS/d (~516 kg TSS/d at 80% VSS/TSS)",
          "Y_obs = 0.960 kg VSS/kg BOD₅ and P_x,VSS = 1,056 kg VSS/d"
        ],
        "ans": 2,
        "exp": "Observed Yield Y_obs = Y / (1 + k_d · SRT) = 0.60 / (1 + 0.06 × 10) = 0.60 / 1.60 = 0.375 kg VSS/kg BOD₅ removed. Daily biological VSS produced P_x,VSS = 1,100 × 0.375 = 412.5 kg VSS/d (converting at VSS/TSS = 0.80 yields 412.5 / 0.80 = 515.6 kg TSS/d of biological sludge, plus any unbiodegradable influent nbVSS/inert TSS)."
      },
      "vi": {
        "q": "Một nhà máy bùn hoạt tính xử lý Q = 5.000 m³/ngày, khử được ΔBOD₅ = 220 mg/L (1.100 kg BOD₅/ngày). Cho hệ số sinh trưởng thực Y = 0,60 kg VSS/kg BOD₅, hệ số phân hủy nội bào k_d = 0,06 ngày⁻¹ và tuổi bùn thiết kế SRT = 10 ngày. Hệ số sinh bùn quan sát Y_obs = Y / (1 + k_d · SRT) và lượng bùn sinh học VSS phát sinh ròng mỗi ngày (P_x,VSS) là bao nhiêu?",
        "opts": [
          "Y_obs = 0,600 kg VSS/kg BOD₅ và P_x,VSS = 660 kg VSS/ngày",
          "Y_obs = 0,250 kg VSS/kg BOD₅ và P_x,VSS = 275 kg VSS/ngày",
          "Y_obs = 0,375 kg VSS/kg BOD₅ và P_x,VSS = 412,5 kg VSS/ngày (~516 kg TSS/ngày ở tỷ lệ VSS/TSS = 80%)",
          "Y_obs = 0,960 kg VSS/kg BOD₅ và P_x,VSS = 1.056 kg VSS/ngày"
        ],
        "ans": 2,
        "exp": "Hệ số sinh bùn quan sát Y_obs = 0,60 / (1 + 0,06 × 10) = 0,60 / 1,60 = 0,375 kg VSS/kg BOD₅ khử. Lượng VSS sinh học mới = 1.100 × 0,375 = 412,5 kg VSS/ngày (chia 0,80 cho ra ~515,6 kg TSS/ngày bùn sinh học, chưa cộng cặn trơ không phân hủy từ đầu vào). Tuổi bùn càng dài, phân hủy nội bào càng lớn nên lượng bùn dư càng giảm."
      }
    },
    {
      "id": "Q197",
      "tier": "t4",
      "cat": "hydraulics",
      "free": true,
      "en": {
        "q": "A circular secondary clarifier (surface area A = 400 m²) receives influent flow Q = 6,000 m³/d plus Return Activated Sludge RAS = 50% Q (Q_r = 3,000 m³/d) at aeration MLSS = 3,600 mg/L (3.6 kg/m³). What is its true Solids Loading Rate SLR = (Q + Q_r) · MLSS / A?",
        "opts": [
          "81.0 kg TSS/m²·d (3.38 kg/m²·h) — safely within typical 100–140 kg/m²·d average design limits; always include Q_r in the numerator!",
          "54.0 kg TSS/m²·d (forgetting Q_r in the solids flux balance)",
          "27.0 kg TSS/m²·d (using only Q_r)",
          "162.0 kg TSS/m²·d — severely overloaded"
        ],
        "ans": 0,
        "exp": "Unlike hydraulic Surface Overflow Rate (SOR = Q / A, which uses only effluent flow Q), every drop of BOTH Q and Q_r enters the clarifier center feedwell carrying MLSS down into the thickening zone! Thus SLR = (Q + Q_r) × MLSS / A = (6,000 + 3,000) × 3.6 / 400 = 32,400 / 400 = 81.0 kg TSS/m²·d (3.38 kg/m²·h). Omitting Q_r underestimates clarifier solids flux by 33%!"
      },
      "vi": {
        "q": "Một bể lắng thứ cấp hình tròn (diện tích bề mặt A = 400 m²) tiếp nhận lưu lượng đầu vào Q = 6.000 m³/ngày cộng thêm bùn tuần hoàn RAS = 50% Q (Q_r = 3.000 m³/ngày) với nồng độ MLSS = 3.600 mg/L (3,6 kg/m³). Tải lượng chất rắn thực SLR = (Q + Q_r) · MLSS / A là bao nhiêu?",
        "opts": [
          "81,0 kg TSS/m²·ngày (3,38 kg/m²·h) — an toàn dưới giới hạn trung bình 100–140 kg/m²·ngày; luôn phải cộng Q_r trên tử số!",
          "54,0 kg TSS/m²·ngày (bỏ quên Q_r trong cân bằng thông lượng bùn)",
          "27,0 kg TSS/m²·ngày (chỉ tính riêng Q_r)",
          "162,0 kg TSS/m²·ngày — quá tải nghiêm trọng"
        ],
        "ans": 0,
        "exp": "Khác với tải trọng thủy lực SOR = Q / A (chỉ tính nước tràn ra), toàn bộ cả Q và Q_r đều đi qua ống trung tâm mang theo bùn MLSS xuống vùng nén bùn! Do đó SLR = (6.000 + 3.000) × 3,6 / 400 = 32.400 / 400 = 81,0 kg TSS/m²·ngày (3,38 kg/m²·h). Quên cộng Q_r là lỗi phổ biến nhất khiến tính thiếu tải bùn tới 33%!"
      }
    },
    {
      "id": "Q198",
      "tier": "t4",
      "cat": "chemical",
      "free": true,
      "en": {
        "q": "A serpentine chlorine contact basin has a theoretical hydraulic detention time T = V/Q = 40 minutes at peak flow, a tracer-verified hydraulic baffling factor BF = T₁₀ / T = 0.65 (superior baffling), and an outlet free chlorine residual C = 1.5 mg/L. What is the regulatory effective disinfection CT value (CT = C × T₁₀)?",
        "opts": [
          "60.0 mg·min/L (using theoretical detention time T = 40 min)",
          "26.0 mg·min/L (forgetting to multiply by C)",
          "92.3 mg·min/L (dividing by BF instead of multiplying)",
          "39.0 mg·min/L (using T₁₀ = 26.0 min — vs. only 6.0 mg·min/L in an unbaffled short-circuiting tank with BF = 0.10!)"
        ],
        "ans": 3,
        "exp": "Disinfection credit is governed by T₁₀ (the time for the fastest 10% of tracer fluid to exit), NOT average V/Q! T₁₀ = T × BF = 40 × 0.65 = 26.0 min → Effective CT = C × T₁₀ = 1.5 × 26.0 = 39.0 mg·min/L. Adding serpentine baffle walls (L:W ≥ 40:1) lifts BF from 0.10 (unbaffled) to 0.65–0.70, boosting disinfection credit 6.5× with zero extra concrete volume!"
      },
      "vi": {
        "q": "Một bể tiếp xúc khử trùng clo có vách ngăn zích-zắc đạt thời gian lưu lý thuyết T = V/Q = 40 phút ở lưu lượng đỉnh, hệ số vách ngăn kiểm chứng bằng chất đánh dấu BF = T₁₀ / T = 0,65 và clo dư tự do đầu ra C = 1,5 mg/L. Giá trị CT khử trùng hiệu dụng theo quy chuẩn (CT = C × T₁₀) là bao nhiêu?",
        "opts": [
          "60,0 mg·phút/L (dùng nhầm thời gian lưu lý thuyết T = 40 phút)",
          "26,0 mg·phút/L (quên nhân với nồng độ C)",
          "92,3 mg·phút/L (chia cho BF thay vì nhân)",
          "39,0 mg·phút/L (với T₁₀ = 26,0 phút — so với chỉ 6,0 mg·phút/L ở bể không vách ngăn bị chảy tắt có BF = 0,10!)"
        ],
        "ans": 3,
        "exp": "Hiệu quả khử trùng theo quy chuẩn tính theo T₁₀ (thời gian 10% dòng chảy nhanh nhất thoát ra), KHÔNG dùng V/Q trung bình! T₁₀ = 40 × 0,65 = 26,0 phút ⇒ CT hiệu dụng = 1,5 × 26,0 = 39,0 mg·phút/L. Bố trí vách hướng dòng dài (L:W ≥ 40:1) nâng BF từ 0,10 lên 0,65–0,70 giúp tăng hiệu lực khử trùng gấp 6,5 lần mà không cần mở rộng thể tích bể."
      }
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
          "1,600 m³ (SRT governs: 80 m³/d × 20 d = 1,600 m³ > VSLR's 1,200 m³ — pre-thickening sludge to 7% TS would cut this hydraulic volume!)",
          "2,800 m³ (sum of both volumes)",
          "800 m³ (average of Q_sludge and VSLR)"
        ],
        "ans": 1,
        "exp": "Dual-constraint digester sizing check: (1) Hydraulic SRT constraint: V_SRT = Q_sludge × SRT = 80 m³/d × 20 d = 1,600 m³ (giving actual VSLR = 3,000 / 1,600 = 1.88 kg VS/m³·d ≤ 2.5). (2) Organic VSLR constraint: V_VSLR = 3,000 / 2.5 = 1,200 m³ (which would give SRT = 15 d < 20 d!). Therefore, the larger volume V = 1,600 m³ (SRT) governs. Note: thickening feed from 5% to 7% TS cuts Q_sludge to 57.1 m³/d, slashing digester tank concrete & heating cost by ~25%!"
      },
      "vi": {
        "q": "Một nhà máy xử lý nước thải đô thị phát sinh 3.000 kg VS/ngày trong bùn hỗn hợp sau cô đặc ở nồng độ 5,0% TS (50 kg TS/m³) và 75% VS/TS (37,5 kg VS/m³ ⇒ Q_bùn = 80 m³/ngày). Khi thiết kế bể phân hủy kỵ khí ưa ấm cao tải (35 °C) thỏa mãn ĐỒNG THỜI tuổi bùn SRT ≥ 20 ngày VÀ tải hữu cơ VSLR ≤ 2,5 kg VS/m³·ngày, thể tích hữu ích tối thiểu nào quyết định thiết kế?",
        "opts": [
          "1.200 m³ (VSLR quyết định)",
          "1.600 m³ (SRT quyết định: 80 m³/ngày × 20 ngày = 1.600 m³ > 1.200 m³ của VSLR — cô đặc bùn lên 7% TS sẽ giúp giảm mạnh thể tích bể!)",
          "2.800 m³ (cộng tổng hai thể tích)",
          "800 m³ (trung bình của Q_bùn và VSLR)"
        ],
        "ans": 1,
        "exp": "Kiểm tra đồng thời 2 ràng buộc: (1) Theo SRT: V_SRT = 80 × 20 = 1.600 m³ (khi đó VSLR thực = 3.000 / 1.600 = 1,88 ≤ 2,5 kg VS/m³·ngày). (2) Theo VSLR: V_VSLR = 3.000 / 2,5 = 1.200 m³ (nhưng SRT chỉ đạt 15 ngày < 20 ngày!). Do đó lấy giá trị lớn hơn V = 1.600 m³ (SRT chi phối). Cô đặc bùn đầu vào từ 5% lên 7% TS giúp giảm Q_bùn còn 57,1 m³/ngày, tiết kiệm ~25% chi phí xây bể và gia nhiệt!"
      }
    },
    {
      "id": "Q200",
      "tier": "t4",
      "cat": "loading",
      "free": true,
      "en": {
        "q": "A WWTP discharges Q_w = 0.20 m³/s (ultimate BOD_u = 25.0 mg/L, DO = 4.0 mg/L) into a river flowing at Q_r = 1.80 m³/s (BOD_u = 3.0 mg/L, DO = 8.5 mg/L). Immediately after complete mixing at the outfall (x = 0), what are the initial mixed river DO₀ and BOD₀—and where does the Streeter-Phelps minimum oxygen sag (DO_min) occur?",
        "opts": [
          "DO₀ = 6.25 mg/L and BOD₀ = 14.0 mg/L; DO_min occurs right at the outfall pipe (x = 0)",
          "DO₀ = 4.00 mg/L and BOD₀ = 25.0 mg/L; DO drops continuously to zero forever",
          "DO₀ = 8.05 mg/L and BOD₀ = 5.20 mg/L; DO_min occurs hours downstream at the critical travel time t_c where deoxygenation rate equals atmospheric reaeration rate (k_d · L_t = k_r · D_c)!",
          "DO₀ = 8.50 mg/L and BOD₀ = 3.00 mg/L; river dilution eliminates all downstream oxygen sag"
        ],
        "ans": 2,
        "exp": "Complete-mix mass balance (Q_total = 0.20 + 1.80 = 2.00 m³/s): DO₀ = (0.20 × 4.0 + 1.80 × 8.5) / 2.00 = (0.80 + 15.30) / 2.00 = 8.05 mg/L. BOD₀ = (0.20 × 25.0 + 1.80 × 3.0) / 2.00 = (5.00 + 5.40) / 2.00 = 5.20 mg/L. Downstream, microbial decay (plus NBOD = 4.57 × TKN if un-nitrified!) consumes O₂ faster than surface reaeration until the critical sag point t_c where dD/dt = 0 (k_d · L_t = k_r · D_c), after which the river recovers."
      },
      "vi": {
        "q": "Một nhà máy xử lý nước thải xả Q_w = 0,20 m³/s (BOD_u = 25,0 mg/L, DO = 4,0 mg/L) vào con sông có lưu lượng Q_r = 1,80 m³/s (BOD_u = 3,0 mg/L, DO = 8,5 mg/L). Ngay sau khi xáo trộn hoàn toàn tại cửa xả (x = 0), nồng độ DO₀ và BOD₀ hỗn hợp là bao nhiêu — và điểm võng oxy cực tiểu (DO_min) theo mô hình Streeter-Phelps xuất hiện ở đâu?",
        "opts": [
          "DO₀ = 6,25 mg/L và BOD₀ = 14,0 mg/L; DO_min xuất hiện ngay tại miệng ống xả (x = 0)",
          "DO₀ = 4,00 mg/L và BOD₀ = 25,0 mg/L; DO giảm mãi xuống 0 không phục hồi",
          "DO₀ = 8,05 mg/L và BOD₀ = 5,20 mg/L; DO_min xuất hiện cách nhiều giờ về phía hạ lưu tại thời điểm tới hạn t_c nơi tốc độ tiêu thụ oxy cân bằng với tốc độ tái nạp khí từ khí quyển (k_d · L_t = k_r · D_c)!",
          "DO₀ = 8,50 mg/L và BOD₀ = 3,00 mg/L; pha loãng sông xóa bỏ hoàn toàn hiện tượng võng oxy"
        ],
        "ans": 2,
        "exp": "Cân bằng khối lượng xáo trộn hoàn toàn (Q_tổng = 2,00 m³/s): DO₀ = (0,20 × 4,0 + 1,80 × 8,5) / 2,00 = 16,10 / 2,00 = 8,05 mg/L. BOD₀ = (0,20 × 25,0 + 1,80 × 3,0) / 2,00 = 10,40 / 2,00 = 5,20 mg/L. Xuôi dòng, vi sinh tiêu thụ oxy để phân hủy BOD (và NBOD = 4,57 × TKN nếu chưa nitrat hóa!) nhanh hơn tốc độ thoáng khí mặt nước cho đến điểm võng tới hạn t_c (dD/dt = 0), sau đó sông mới dần tự làm sạch."
      }
    }
  ]
};
