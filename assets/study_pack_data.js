/**
 * WaterTech Explained — Visual Study Pack & Interactive Exam Data (100% Free Student Edition)
 * - Complete 12-module formula handbook, 25 worked step-by-step trap problems,
 *   and 25-question scored mock exam — 100% free & offline-ready for students & engineers.
 */
window.WT_STUDY_PACK_DATA = {
  "meta": {
    "totalHandbook": 12,
    "totalProblems": 25,
    "totalQuiz": 25,
    "freeQuiz": 25,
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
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
      "free": true
    }
  ]
};
