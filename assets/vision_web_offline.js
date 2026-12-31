/* global Worker, WebAssembly, caches, Float32Array, Image, URL */
/**
 * WaterTech Explained — Browser / iPhone PWA 100% Offline Photo Diagnosis Engine
 *
 * Exposes `window.WaterTechWebOfflineVision` for iPhone/iPad PWAs & desktop browsers
 * (leaves Android APK's native Rust `WaterTechVision` / `tract-onnx` untouched).
 *
 * - Runs `assets/models/watertech_vision_v2.onnx` (6-class RegNetY-008 v7, 5-Seed BN Soup) via
 *   self-hosted single-threaded ONNX Runtime WASM inside a dedicated Module Worker.
 * - Zero external CDN requests, zero COOP/COEP headers required.
 * - Permanent CacheStorage (`watertech-vision-v1`) on demand (~12.5 MB transfer).
 * - Identical preprocessing to Rust `vision.rs`: center-crop square -> 224x224 RGB
 *   -> ImageNet mean/std NCHW `[1, 3, 224, 224]`.
 */
(function () {
  "use strict";

  if (window.WaterTechWebOfflineVision) return;

  const PACK_INFO = {
    version: "v7-regnety-008",
    dlMb: 12.5,
    rawMb: 21.2,
    classes: 6,
    confidenceGate: 0.75,
  };

  const IMAGENET_MEAN = [0.485, 0.456, 0.406];
  const IMAGENET_STD = [0.229, 0.224, 0.225];

  const CLASS_DB = {
    healthy_aerobic: {
      vi: {
        name: "Bể hiếu khí khỏe mạnh (Bùn ổn định)",
        obs: "Mặt bể sục khí màu nâu nhạt/nâu đất đồng đều, bọt khí mịn, không thấy váng dầu hay bọt bất thường.",
        imm: [
          "Duy trì DO cuối bể hiếu khí ở mức 2,0–3,0 mg/L (tránh thổi thừa > 4 mg/L gây tốn điện & vỡ bông).",
          "Đo kiểm SV30 định kỳ (mục tiêu SVI 80–150 mL/g) cùng MLSS, pH, nhiệt độ vào nhật ký ca.",
        ],
        avoid: ["Không thay đổi đột ngột tốc độ xả bùn dư (WAS) hoặc lưu lượng tuần hoàn RAS khi bể đang ổn định."],
        stab: ["Giữ tuổi bùn SRT ổn định theo tải lượng COD/BOD đầu vào."],
      },
      en: {
        name: "Healthy Aerobic Mixed Liquor",
        obs: "Uniform light-brown aerobic mixed liquor with healthy fine-bubble distribution and no abnormal foam crust.",
        imm: [
          "Maintain aeration tail DO at 2.0–3.0 mg/L (avoid over-aeration > 4 mg/L).",
          "Log routine SV30 (target SVI 80–150 mL/g), MLSS, pH, and temperature.",
        ],
        avoid: ["Avoid sudden WAS wasting or RAS flow swings while mixed liquor is healthy."],
        stab: ["Hold steady SRT aligned with influent BOD/COD loading."],
      },
      es: {
        name: "Licor mixto aerobio saludable",
        obs: "Color marrón claro uniforme con burbuja fina saludable y sin espumas anormales.",
        imm: ["Mantener OD al final del reactor entre 2.0 y 3.0 mg/L.", "Registrar SV30 (objetivo IVL 80–150 mL/g), SSVLM y pH."],
        avoid: ["No cambiar bruscamente la purga WAS ni el caudal RAS."],
        stab: ["Mantener estable la edad del lodo (TRS)."],
      },
      ja: {
        name: "健全な好気性活性汚泥",
        obs: "均一な薄茶色の混合液で微細気泡が安定しており、異常な発泡は見られません。",
        imm: ["曝気槽末端の DO を 2.0〜3.0 mg/L に維持。", "SV30（目標 SVI 80〜150 mL/g）・MLSS・pH を定期記録。"],
        avoid: ["安定運転中の急激な余剰汚泥引抜（WAS）変更を避ける。"],
        stab: ["流入負荷に合わせて SRT を一定に維持。"],
      },
      zh: {
        name: "健康好氧活性污泥",
        obs: "曝气池混合液呈均匀浅棕色，微气泡分布良好，未见异常浮渣或泡沫。",
        imm: ["维持好氧段末端 DO 在 2.0–3.0 mg/L。", "常规记录 SV30（目标 SVI 80–150 mL/g）、MLSS 与 pH。"],
        avoid: ["稳定期避免大幅调整排泥（WAS）或回流比（RAS）。"],
        stab: ["按进水负荷维持稳定泥龄（SRT）。"],
      },
      ar: {
        name: "حمأة هوائية صحية ومستقرة",
        obs: "لون بني فاتح متجانس مع توزيع فقاعات دقيقة منتظم ودون رغوة غير طبيعية.",
        imm: ["الحفاظ على الأكسجين المذاب DO بين 2.0–3.0 ملغ/ل.", "تسجيل SV30 (هدف SVI بين 80–150 مل/غ) و MLSS و pH."],
        avoid: ["تجنب التغيير المفاجئ في تصريف الحمأة الزائدة WAS."],
        stab: ["الحفاظ على عمر الحمأة SRT مستقراً."],
      },
    },
    white_foam: {
      vi: {
        name: "Bọt trắng xốp bồng bềnh (Bùn non / Chất tẩy rửa)",
        obs: "Bọt trắng bông, xốp nhẹ phủ mặt bể sục khí — đặc trưng của bùn non (SRT thấp, tải F/M cao) hoặc sốc chất hoạt động bề mặt (xà phòng/tẩy rửa).",
        imm: [
          "Giảm hoặc tạm dừng xả bùn dư (WAS) để nâng MLSS và kéo dài tuổi bùn SRT.",
          "Kiểm tra nước thải đầu vào có sốc COD hay hóa chất tẩy rửa; bật vòi phun sương dập bọt (water spray) nếu có.",
          "Kiểm tra lại cường độ thổi khí (giảm nhẹ nếu DO > 3,5 mg/L để tránh đánh tung bọt) và làm phép đo SV30.",
        ],
        avoid: ["Tuyệt đối không tăng xả bùn WAS vì sẽ làm hệ vi sinh càng non và bọt càng dày thêm.", "Tránh lạm dụng chất phá bọt chứa silicone nếu trạm có màng MBR."],
        stab: ["Theo dõi MLSS tăng dần về ngưỡng thiết kế trong 5–10 ngày; giữ F/M ổn định 0,15–0,35 kg BOD/kg MLVSS·ngày."],
      },
      en: {
        name: "White Billowing Foam (Young Sludge / Surfactants)",
        obs: "Crisp white frothy/billowing foam across the aeration basin — classic sign of young sludge (low SRT, high F/M) or a detergent/surfactant surge.",
        imm: [
          "Reduce or pause WAS wasting to build MLSS and raise SRT.",
          "Inspect influent for COD/detergent surges and run surface water sprays to knock down foam.",
          "Check DO (trim over-aeration if DO > 3.5 mg/L) and run an SV30 jar test.",
        ],
        avoid: ["Do NOT increase WAS wasting (worsens young-sludge foaming).", "Avoid silicone-based antifoams on MBR membranes."],
        stab: ["Build MLSS back toward design target over 5–10 days and hold F/M around 0.15–0.35."],
      },
      es: {
        name: "Espuma blanca abundante (Lodo joven / Detergentes)",
        obs: "Espuma blanca esponjosa típica de lodo joven (TRS bajo, F/M alto) o pico de tensioactivos.",
        imm: ["Reducir o pausar purga WAS para elevar SSVLM y TRS.", "Revisar entrada por detergentes/DQO y activar rociadores de agua.", "Medir SV30 y verificar OD."],
        avoid: ["No aumentar la purga WAS.", "Evitar antiespumantes de silicona en plantas MBR."],
        stab: ["Estabilizar SSVLM y F/M en 5–10 días."],
      },
      ja: {
        name: "白色の膨張性発泡（若い汚泥・界面活性剤）",
        obs: "若い汚泥（低SRT・高F/M）または洗剤・界面活性剤の流入ショックに典型的な白色発泡。",
        imm: ["余剰汚泥引抜（WAS）を減量または一時停止し MLSS・SRT を回復。", "流入水の洗剤・COD 急変を確認し、消泡散水を実施。", "DO と SV30 を確認。"],
        avoid: ["WAS 増量は悪化するため禁止。", "MBR 膜ではシリコーン系消泡剤を避ける。"],
        stab: ["5〜10日かけて MLSS を設計値へ戻す。"],
      },
      zh: {
        name: "白色蓬松泡沫（污泥年轻 / 表面活性剂冲击）",
        obs: "曝气池表面出现白色蓬松泡沫，常见于泥龄过短（低 SRT、高 F/M）或洗涤剂/表面活性剂冲击。",
        imm: ["减少或暂停排泥（WAS），逐步提高 MLSS 与 SRT。", "排查进水 COD 或洗涤剂波动，开启表面喷淋消泡。", "校核 DO 并做 SV30 沉降比。"],
        avoid: ["切勿加大排泥量。", "MBR 工艺避免使用含硅消泡剂。"],
        stab: ["5–10 天内逐步恢复设计 MLSS 浓度。"],
      },
      ar: {
        name: "رغوة بيضاء كثيفة (حمأة شابة / منظفات)",
        obs: "رغوة بيضاء خفيفة تشير عادةً إلى عمر حمأة منخفض (F/M مرتفع) أو صدمة منظفات.",
        imm: ["تقليل أو إيقاف تصريف الحمأة WAS لرفع MLSS و SRT.", "فحص مياه الدخول ورش سطح الحوض بالماء لكسر الرغوة.", "فحص DO وإجراء اختبار SV30."],
        avoid: ["لا ترفع تصريف WAS الآن.", "تجنب مزيلات الرغوة السيليكونية مع أغشية MBR."],
        stab: ["إعادة تركيز MLSS تدريجياً خلال 5–10 أيام."],
      },
    },
    brown_greasy_foam: {
      vi: {
        name: "Bọt nâu đặc nhờn (Nocardia · Bùn già · Dầu mỡ)",
        obs: "Lớp bọt/váng nâu sẫm, đặc và nhờn như sô-cô-la — dấu hiệu điển hình của vi khuẩn dạng sợi kỵ nước (Nocardia / Microthrix) do tuổi bùn SRT quá cao kết hợp dầu mỡ (FOG).",
        imm: [
          "Tăng xả bùn dư (WAS) từ từ 10–15%/ngày để hạ SRT và trẻ hóa hệ vi sinh.",
          "Vớt/tách bỏ vật lý lớp váng bọt nâu ra khỏi hệ thống xử lý.",
          "Kiểm tra bể tách dầu mỡ đầu nguồn và đảm bảo DO ≥ 2,0 mg/L không có vùng chết.",
        ],
        avoid: ["TUYỆT ĐỐI không bơm hoàn lưu váng bọt đã vớt quay lại bể điều hòa hoặc đầu trạm (sẽ gieo lại Nocardia toàn hệ thống!)."],
        stab: ["Hạ dần SRT trong 7–14 ngày và xử lý triệt để nguồn dầu mỡ đầu vào."],
      },
      en: {
        name: "Thick Brown Greasy Foam (Nocardia / Old Sludge)",
        obs: "Thick dark-brown, chocolate-like greasy scum — classic Nocardia / Microthrix filamentous foaming caused by high SRT and fats, oils & grease (FOG).",
        imm: [
          "Increase WAS wasting gradually (10–15%/day) to reduce SRT.",
          "Physically skim and remove brown foam completely out of the plant.",
          "Inspect upstream grease traps and maintain DO ≥ 2.0 mg/L with zero dead zones.",
        ],
        avoid: ["NEVER recycle skimmed brown foam back to headworks or equalization tanks (re-seeds Nocardia!)."],
        stab: ["Step down SRT over 7–14 days and control influent FOG."],
      },
      es: {
        name: "Espuma marrón grasosa (Nocardia / Lodo viejo)",
        obs: "Espuma marrón oscura y grasosa típica de Nocardia/Microthrix por TRS excesivo y grasas (FOG).",
        imm: ["Aumentar purga WAS 10–15%/día para bajar el TRS.", "Retirar físicamente la espuma fuera del proceso.", "Revisar trampas de grasa y mantener OD ≥ 2.0 mg/L."],
        avoid: ["NUNCA recircular la espuma retirada al cárcamo o cabecera."],
        stab: ["Reducir TRS gradualmente durante 7–14 días."],
      },
      ja: {
        name: "茶色の粘性スカム・発泡（ノカルジア・高SRT）",
        obs: "高SRTと油脂（FOG）により発生するノカルジア・マイクロトリックス特有の濃厚な茶色発泡。",
        imm: ["余剰汚泥引抜（WAS）を1日10〜15%ずつ増やし SRT を低下。", "茶色スカムを物理的に系外へ除去。", "グリストラップと DO ≥ 2.0 mg/L を確認。"],
        avoid: ["すくい取ったスカムを絶対に調整槽や原水側へ返送しないこと。"],
        stab: ["7〜14日かけて SRT を適正化し油脂負荷を抑制。"],
      },
      zh: {
        name: "厚重棕色油腻泡沫（诺卡氏菌 / 泥龄过长）",
        obs: "深棕色粘稠油腻浮渣，为高泥龄（SRT 过高）叠加动植物油脂（FOG）诱发的诺卡氏菌/微丝菌泡沫。",
        imm: ["每日逐步增加 10–15% 排泥量（WAS）以降低 SRT。", "物理撇除棕色浮渣并彻底移出系统。", "检查前端隔油池，保持 DO ≥ 2.0 mg/L 消除死角。"],
        avoid: ["严禁将撇除的浮渣回流至调节池或进水端！"],
        stab: ["7–14 天内逐步降低 SRT 并控制油脂进水。"],
      },
      ar: {
        name: "رغوة بنية دهنية سميكة (نوكارديا / حمأة قديمة)",
        obs: "رغوة بنية داكنة دهنية ناتجة عن بكتيريا Nocardia بسبب ارتفاع SRT والزيوت والشحوم.",
        imm: ["زيادة تصريف WAS تدريجياً 10–15% يومياً لخفض SRT.", "كشط وإزالة الرغوة البنية خارج النظام تماماً.", "فحص مصائد الشحوم والحفاظ على DO ≥ 2.0 ملغ/ل."],
        avoid: ["يُمنع منعاً باتاً إعادة الرغوة المكشوطة إلى حوض الموازنة أو المدخل."],
        stab: ["خفض SRT تدريجياً خلال 7–14 يوماً."],
      },
    },
    rising_sludge: {
      vi: {
        name: "Bùn nổi từng mảng ở bể lắng (Khử Nitrat N₂ / Tích bùn)",
        obs: "Các mảng bùn nâu nổi thành từng đám kèm bọt khí nhỏ trên mặt bể lắng thứ cấp — điển hình của hiện tượng khử nitrat sinh khí N₂ (Rising Sludge) khi tầng bùn đáy bể lắng lưu quá lâu.",
        imm: [
          "Tăng ngay lưu lượng bơm tuần hoàn bùn RAS (20–30%) để rút nhanh lớp bùn đáy bể lắng.",
          "Đo độ dày tầng bùn (Sludge Blanket Depth, mục tiêu < 0,6–0,9 m) và kiểm tra tốc độ gạt bùn đáy.",
          "Kiểm tra Nitrat (NO₃⁻) đầu ra và tăng cường hiệu suất khử nitrat ở bể thiếu khí Anoxic.",
        ],
        avoid: ["Không giảm bơm RAS hay để tầng bùn đáy bể lắng dâng cao qua đêm."],
        stab: ["Tối ưu tuần hoàn nội bộ (IR) về bể Anoxic và giữ DO cuối bể hiếu khí vừa đủ (1,8–2,5 mg/L) để tránh kéo quá nhiều oxy về Anoxic."],
      },
      en: {
        name: "Rising Clarifier Sludge (Denitrification N₂)",
        obs: "Brown sludge clumps/mats floating to the secondary clarifier surface with tiny gas bubbles — classic rising sludge from anoxic denitrification (N₂ gas) in a deep sludge blanket.",
        imm: [
          "Increase RAS return pumping rate by 20–30% immediately to lower the clarifier sludge blanket.",
          "Measure Sludge Blanket Depth (target < 0.6–0.9 m / 2–3 ft) and verify scraper mechanism.",
          "Check effluent NO₃⁻ and verify anoxic zone denitrification performance.",
        ],
        avoid: ["Do NOT throttle back RAS or allow a deep sludge blanket to sit overnight."],
        stab: ["Optimize internal mixed-liquor recycle (IR) to Anoxic zone and trim aeration-tail DO to 1.8–2.5 mg/L."],
      },
      es: {
        name: "Lodo flotante en sedimentador (Desnitrificación N₂)",
        obs: "Placas de lodo marrón flotando en el clarificador por gas N₂ al retenerse demasiado tiempo el manto de lodo.",
        imm: ["Aumentar caudal RAS 20–30% para bajar el manto de lodo.", "Medir altura del manto (< 0.6–0.9 m) y revisar rasquetas.", "Verificar NO₃⁻ y zona anóxica."],
        avoid: ["No reducir el RAS mientras exista manto alto."],
        stab: ["Ajustar recirculación interna (IR) hacia la zona anóxica."],
      },
      ja: {
        name: "最終沈殿池の汚泥浮上（脱窒 N₂ ガス）",
        obs: "沈殿池底部の滞留過多により脱窒（N₂気泡）が起き、茶色の汚泥塊が浮上する現象。",
        imm: ["返送汚泥（RAS）を直ちに 20〜30% 増量して汚泥界面を下げる。", "汚泥界面深さ（目標 0.6〜0.9 m 未満）と掻寄機を確認。", "処理水 NO₃⁻ と無酸素槽を確認。"],
        avoid: ["汚泥界面が高い状態で RAS を絞らないこと。"],
        stab: ["無酸素槽への循環比と曝気末端 DO（1.8〜2.5 mg/L）を最適化。"],
      },
      zh: {
        name: "二沉池浮泥（反硝化产 N₂ 气体）",
        obs: "二沉池表面出现成片棕褐色浮泥及细小气泡，系池底泥层过厚发生反硝化产生氮气顶托所致。",
        imm: ["立即提高回流污泥量（RAS）20–30%，尽快降低二沉池泥位。", "实测泥层厚度（目标 < 0.6–0.9 m）并检查刮泥机运行。", "检测出水硝态氮并检查缺氧段反硝化效率。"],
        avoid: ["切勿降低 RAS 或让泥层长时间积压。"],
        stab: ["优化内回流比并控制好氧末端 DO 在 1.8–2.5 mg/L。"],
      },
      ar: {
        name: "طفو الحمأة في حوض الترسيب (نزع النترات N₂)",
        obs: "كتل حمأة بنية تطفو على سطح حوض الترسيب الثانوي بسبب تكون غاز النيتروجين N₂ في طبقة الحمأة.",
        imm: ["زيادة ضخ الحمأة الراجعة RAS فوراً بنسبة 20–30% لخفض طبقة الحمأة.", "قياس عمق طبقة الحمأة (< 0.6–0.9 م) وفحص الكاشطات.", "فحص النترات وأداء المنطقة اللاهوائية Anoxic."],
        avoid: ["لا تقلل RAS أثناء ارتفاع طبقة الحمأة."],
        stab: ["تحسين التدوير الداخلي وضبط DO عند 1.8–2.5 ملغ/ل."],
      },
    },
    septic_black: {
      vi: {
        name: "Nước / Bùn đen kỵ khí (Thiếu oxy nghiêm trọng · Nguy cơ H₂S)",
        obs: "Nước thải hoặc bùn chuyển màu đen sẫm, đục nặng — dấu hiệu thiếu oxy nghiêm trọng (DO ≈ 0 mg/L), chuyển sang phân hủy kỵ khí sinh khí H₂S.",
        imm: [
          "CẢNH BÁO AN TOÀN: Nguy cơ khí độc H₂S trong bể kín/hầm bơm — thông gió cưỡng bức và đo khí trước khi tiếp cận!",
          "Kiểm tra khẩn cấp máy thổi khí (blower), biến tần VFD, van cấp khí và đĩa phân phối khí có bị tắc/vỡ.",
          "Tăng sục khí tối đa và rà soát tải sốc COD/hóa chất kỵ khí từ đầu nguồn.",
        ],
        avoid: ["TUYỆT ĐỐI không xuống hầm bơm hoặc bể kín khi chưa đo nồng độ H₂S/O₂ và chưa thông gió."],
        stab: ["Khôi phục DO về ≥ 2,0 mg/L liên tục 24–48h, đo ORP (> +50 mV) và theo dõi hồi phục màu nâu bùn."],
      },
      en: {
        name: "Septic Black Water / Sludge (Severe DO Crash · H₂S Hazard)",
        obs: "Very dark/black septic wastewater or sludge — severe oxygen depletion (DO ≈ 0 mg/L) with anaerobic H₂S formation.",
        imm: [
          "SAFETY ALERT: Toxic H₂S gas hazard in covered tanks/wet wells — ventilate and test atmosphere before entry!",
          "Immediately inspect blowers, VFD faults, air headers, and clogged/broken diffusers.",
          "Maximize aeration output and check for sudden high-COD influent shock loads.",
        ],
        avoid: ["NEVER enter confined spaces or covered wet wells without ventilation and a calibrated gas detector."],
        stab: ["Hold DO ≥ 2.0 mg/L for 24–48h, monitor ORP (> +50 mV), and track return to brown floc."],
      },
      es: {
        name: "Agua/lodo negro séptico (Falta severa de OD · Riesgo H₂S)",
        obs: "Coloración negra séptica por agotamiento severo de oxígeno (OD ≈ 0) y generación de H₂S.",
        imm: ["ALERTA DE SEGURIDAD: Riesgo de gas tóxico H₂S — ventilar y medir gases antes de entrar.", "Revisar sopladores, variadores VFD y difusores.", "Maximizar aireación y revisar sobrecarga de DQO."],
        avoid: ["NUNCA entrar a espacios confinados sin detector de gases."],
        stab: ["Restaurar OD ≥ 2.0 mg/L por 24–48 h."],
      },
      ja: {
        name: "黒色腐敗汚泥（深刻な DO 欠乏・H₂S 危険）",
        obs: "DO ≈ 0 mg/L による嫌気腐敗・硫化水素（H₂S）発生を示す黒色化。",
        imm: ["安全警告：密閉槽・ポンプ井では硫化水素（H₂S）中毒の危険あり — 換気とガス検知を最優先！", "ブロワ・インバータ・散気管の異常を直ちに点検。", "曝気量を最大化し流入 COD ショックを確認。"],
        avoid: ["ガス検知・換気なしでの立入り厳禁。"],
        stab: ["24〜48時間 DO ≥ 2.0 mg/L を維持し回復を監視。"],
      },
      zh: {
        name: "水体/污泥发黑厌氧（严重缺氧 · H₂S 风险）",
        obs: "混合液发黑发臭，表明溶解氧严重不足（DO ≈ 0 mg/L）并已发生厌氧产硫化氢（H₂S）。",
        imm: ["安全警示：密闭池体/泵房存在 H₂S 中毒风险，务必先强制通风并检测气体！", "立即检查鼓风机、变频器、风阀及曝气盘是否堵塞或破裂。", "满负荷曝气并排查进水高 COD 冲击。"],
        avoid: ["未经通风与气体检测严禁进入有限空间！"],
        stab: ["连续 24–48h 维持 DO ≥ 2.0 mg/L 并监测 ORP 恢复。"],
      },
      ar: {
        name: "مياه/حمأة سوداء متعفنة (نقص أكسجين حاد · خطر H₂S)",
        obs: "لون أسود داكن يشير إلى انعدام الأكسجين (DO ≈ 0) وتكوّن غاز H₂S السام.",
        imm: ["تحذير سلامة: خطر غاز H₂S السام — قم بالتهوية وفحص الغاز قبل الاقتراب!", "افحص النوافيخ والعاكس VFD والناشرات فوراً.", "ارفع التهوية للحد الأقصى وافحص صدمة COD."],
        avoid: ["يُمنع دخول الأماكن المغلقة دون تهوية وجهاز كشف غاز."],
        stab: ["استعادة DO ≥ 2.0 ملغ/ل لمدة 24–48 ساعة."],
      },
    },
    other_non_basin: {
      vi: {
        name: "Ảnh ngoài phạm vi mặt bể sinh học (Thiết bị / SV30 / Khác)",
        obs: "Ảnh này có vẻ là thiết bị, tủ điện, ống đong SV30, tài liệu hoặc ngoại cảnh — không phải mặt nước/bọt bể sinh học.",
        imm: [
          "Nếu muốn chẩn đoán bọt/bùn offline: chụp cận cảnh thẳng xuống mặt nước bể rõ sáng hơn.",
          "Nếu muốn đọc tủ điện MCC / bơm / lỗi thiết bị chi tiết: bật mạng 4G/Wi-Fi để dùng Bác sĩ Ảnh AI Online (hội chẩn 2 vòng).",
        ],
        avoid: ["Không áp dụng phác đồ xử lý sinh học nếu ảnh chụp không phải mặt bể."],
        stab: ["Dùng thêm Máy tính SVI/QCVN & 438 thẻ KB offline ngay trong app."],
      },
      en: {
        name: "Non-Basin Photo (Equipment / SV30 / Other)",
        obs: "This photo appears to show equipment, an MCC panel, SV30 jar, or surroundings rather than a biological basin surface.",
        imm: [
          "For offline foam/sludge screening: retake a closer, well-lit top-down shot of the basin surface.",
          "For MCC panels, pumps, or detailed multi-criteria troubleshooting: connect to run Online AI Field Doctor.",
        ],
        avoid: ["Do not apply biological sludge interventions based on a non-basin photo."],
        stab: ["Use the built-in offline SVI calculator and 438 verified KB cards anytime."],
      },
      es: {
        name: "Foto fuera de reactor biológico (Equipo / SV30 / Otro)",
        obs: "La foto parece mostrar equipos, tableros o entorno, no la superficie de un tanque biológico.",
        imm: ["Tome una foto cercana y bien iluminada de la superficie del tanque para el análisis offline.", "Para tableros/equipos use el Doctor IA Online al tener conexión."],
        avoid: ["No aplique medidas biológicas si la foto no es del reactor."],
        stab: ["Consulte las calculadoras y fichas técnicas offline."],
      },
      ja: {
        name: "反応槽水面以外の画像（設備・SV30・その他）",
        obs: "生物反応槽の水面ではなく、設備・制御盤・SV30メスシリンダー・周囲の風景と判定されました。",
        imm: ["オフライン診断には反応槽の水面を明るく近接撮影してください。", "制御盤・機器診断はオンライン時に AI ドクターをご利用ください。"],
        avoid: ["槽外画像に基づく運転変更は行わないでください。"],
        stab: ["オフライン計算ツールと 438 枚のナレッジカードも活用できます。"],
      },
      zh: {
        name: "非生物池液面照片（设备 / SV30 / 其他）",
        obs: "照片内容更像设备、电控柜、SV30 量筒或周边环境，而非生物反应池水面。",
        imm: ["离线识病请近距离清晰俯拍曝气池或二沉池水面。", "排查电控柜/机电故障请在联网时使用在线 AI 影像医生。"],
        avoid: ["非池面照片请勿直接执行工艺干预。"],
        stab: ["可结合离线 SVI 计算器与 438 张知识卡辅助判断。"],
      },
      ar: {
        name: "صورة خارج نطاق سطح الحوض البيولوجي",
        obs: "تبدو الصورة لمعدات أو لوحة كهربائية أو بيئة محيطة وليست لسطح حوض معالجة.",
        imm: ["للفحص الأوفلاين التقط صورة قريبة وواضحة لسطح الماء.", "لفحص المعدات واللوحات استخدم الطبيب الذكي أونلاين عند توفر الإنترنت."],
        avoid: ["لا تطبق إجراءات تشغيل بيولوجي على صورة غير مخصصة للحوض."],
        stab: ["استخدم الحاسبات و438 بطاقة معرفية أوفلاين."],
      },
    },
  };

  function resolveAssetsBase() {
    try {
      const sc = document.currentScript || document.querySelector('script[src*="vision_web_offline.js"]');
      if (sc && sc.src) {
        return sc.src.replace(/vision_web_offline\.js(?:\?.*)?$/i, "");
      }
    } catch (_) {}
    const p = location.pathname || "/";
    if (/\/(?:guides|tools)\/(?:vi|es|ja|zh|ar)\//.test(p)) return new URL("../../assets/", location.href).href;
    if (/\/(?:simulations|guides|tools)\//.test(p)) return new URL("../assets/", location.href).href;
    return new URL("assets/", location.href).href;
  }

  const ASSETS_BASE = resolveAssetsBase();
  const WORKER_URL = ASSETS_BASE + "vision_web_worker.js?v=3";
  const URLS = {
    ortMjs: ASSETS_BASE + "wasm/ort.wasm.min.mjs?v=1",
    ortGlue: ASSETS_BASE + "wasm/ort-wasm-simd-threaded.mjs?v=1",
    ortWasm: ASSETS_BASE + "wasm/ort-wasm-simd-threaded.wasm?v=1",
    model: ASSETS_BASE + "models/watertech_vision_v2.onnx?v=4",
  };

  let worker = null;
  let seq = 1;
  const pending = new Map();
  let activeDownload = null;
  let bgRefreshStarted = false;

  function isSupported() {
    return (
      typeof Worker === "function" &&
      typeof WebAssembly === "object" &&
      typeof caches !== "undefined"
    );
  }

  function ensureWorker() {
    if (!isSupported()) {
      throw new Error("Offline WASM Vision requires WebAssembly + Web Workers + CacheStorage.");
    }
    if (worker) return worker;
    worker = new Worker(WORKER_URL, { type: "module" });
    worker.addEventListener("message", (ev) => {
      const d = ev.data || {};
      const entry = pending.get(d.id);
      if (!entry) return;
      if (d.type === "progress") {
        if (typeof entry.onProgress === "function") {
          try { entry.onProgress(d); } catch (_) {}
        }
        return;
      }
      pending.delete(d.id);
      if (d.type === "result") entry.resolve(d.result);
      else entry.reject(new Error(d.error || "Vision worker error"));
    });
    worker.addEventListener("error", (ev) => {
      const msg = (ev && ev.message) || "Vision worker crashed";
      pending.forEach((entry) => entry.reject(new Error(msg)));
      pending.clear();
      try { worker.terminate(); } catch (_) {}
      worker = null;
    });
    return worker;
  }

  function rpc(payload, transferList, onProgress) {
    return new Promise((resolve, reject) => {
      let w;
      try {
        w = ensureWorker();
      } catch (err) {
        reject(err);
        return;
      }
      const id = seq++;
      pending.set(id, { resolve, reject, onProgress });
      try {
        w.postMessage(Object.assign({ id, urls: URLS }, payload), transferList || []);
      } catch (err) {
        pending.delete(id);
        reject(err);
      }
    });
  }

  function preprocessDataUrlToTensor(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          const w = img.naturalWidth || img.width || 224;
          const h = img.naturalHeight || img.height || 224;
          const side = Math.min(w, h);
          const x0 = Math.floor((w - side) / 2);
          const y0 = Math.floor((h - side) / 2);
          const canvas = document.createElement("canvas");
          canvas.width = 224;
          canvas.height = 224;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(img, x0, y0, side, side, 0, 0, 224, 224);
          const rgba = ctx.getImageData(0, 0, 224, 224).data;
          const plane = 224 * 224;
          const out = new Float32Array(3 * plane);
          for (let i = 0; i < plane; i++) {
            const p = i * 4;
            out[i] = (rgba[p] / 255.0 - IMAGENET_MEAN[0]) / IMAGENET_STD[0];
            out[plane + i] = (rgba[p + 1] / 255.0 - IMAGENET_MEAN[1]) / IMAGENET_STD[1];
            out[2 * plane + i] = (rgba[p + 2] / 255.0 - IMAGENET_MEAN[2]) / IMAGENET_STD[2];
          }
          resolve(out);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error("Could not decode photo for offline vision."));
      img.src = dataUrl;
    });
  }

  async function hasPack() {
    if (!isSupported()) return false;
    try {
      const cache = await caches.open("watertech-vision-v1");
      const [m, w, g, o] = await Promise.all([
        cache.match(URLS.model),
        cache.match(URLS.ortWasm),
        cache.match(URLS.ortGlue),
        cache.match(URLS.ortMjs),
      ]);
      if (m && w && g && o) return true;
      if (!w || !g || !o) return false;
      // Graceful fallback for users who already cached an older model version before going offline
      const keys = await cache.keys();
      const hasLegacyModel = keys.some((k) => /\/models\/watertech_vision_v2\.onnx(?:\?|$)/i.test(k.url));
      if (!hasLegacyModel) return false;
      // Silently refresh only the 7.7 MB ONNX weights in the background when online
      if (!bgRefreshStarted && typeof navigator !== "undefined" && navigator.onLine !== false) {
        bgRefreshStarted = true;
        downloadPack().catch(() => { bgRefreshStarted = false; });
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  async function downloadPack(onProgress) {
    if (activeDownload) return activeDownload;
    activeDownload = rpc({ type: "download" }, [], onProgress).finally(() => {
      activeDownload = null;
    });
    return activeDownload;
  }

  async function deletePack() {
    const res = await rpc({ type: "delete" });
    if (worker) {
      try { worker.terminate(); } catch (_) {}
      worker = null;
    }
    return res;
  }

  async function diagnoseDataUrl(dataUrl) {
    const tensor = await preprocessDataUrlToTensor(dataUrl);
    return await rpc({ type: "infer", tensor }, [tensor.buffer]);
  }

  async function diagnoseTensor(float32Array) {
    const f32 = float32Array instanceof Float32Array ? float32Array : new Float32Array(float32Array);
    return await rpc({ type: "infer", tensor: f32 }, [f32.buffer]);
  }

  function getClassInfo(classId, lang) {
    const entry = CLASS_DB[classId] || CLASS_DB.other_non_basin;
    const code = String(lang || "en").toLowerCase().slice(0, 2);
    return entry[code] || entry.en;
  }

  async function diagnoseMany(photos, lang) {
    const list = Array.isArray(photos) ? photos.slice(0, 6) : [];
    if (!list.length) throw new Error("No photos attached.");
    const perPhoto = [];
    let totalMs = 0;
    for (let i = 0; i < list.length; i++) {
      const ph = list[i];
      const res = await diagnoseDataUrl(ph.dataUrl || ph);
      totalMs += res.inference_ms || 0;
      perPhoto.push({
        index: i + 1,
        label: ph.label || `Photo ${i + 1}`,
        result: res,
        info: getClassInfo(res.top_class, lang),
      });
    }
    // Prioritize highest-confidence real basin photo when multiple photos are sent
    const basinShots = perPhoto.filter((p) => p.result.top_class !== "other_non_basin");
    const primary = (basinShots.length ? basinShots : perPhoto)
      .slice()
      .sort((a, b) => b.result.confidence - a.result.confidence)[0];

    return {
      ok: true,
      mode: "offline_wasm_onnx",
      model_version: primary.result.model_version,
      total_inference_ms: totalMs,
      photo_count: perPhoto.length,
      primary_class: primary.result.top_class,
      primary_confidence: primary.result.confidence,
      passed_gate: primary.result.passed_gate,
      primary_info: primary.info,
      per_photo: perPhoto,
    };
  }

  window.WaterTechWebOfflineVision = {
    getPackInfo: () => Object.assign({}, PACK_INFO),
    isSupported,
    hasPack,
    downloadPack,
    deletePack,
    diagnoseDataUrl,
    diagnoseTensor,
    diagnoseMany,
    getClassInfo,
  };
})();
