/**
 * WaterTech Explained — Framed Multi-Discipline CAD Drawing Package PDF & Master BOQ Estimate Engine
 * Runs inside custom_process_builder.html alongside native_3d_studio.js & Rust boq.rs:
 *   1. exportDrawingSetPdf(): Renders 8 crisp A3/A4 Landscape engineering sheets inside an authentic
 *      Vietnamese Project Drawing Frame (Khung bản vẽ dự án TCVN 7285:2003) with zone grid (A-D/1-6),
 *      North arrow, scale bar, and bottom-right Title Block (Khung tên):
 *        - XLNT-00   : Cover, Drawing Index & Basis of Design (BOD) + 3D Hero Cutaway
 *        - XLNT-XD-01: Civil Structural Plan (Outer RC dims, axes 1-2-3/A-B-C) + Section A-A + 3D Civil
 *        - XLNT-XD-02: Detailed Civil BOQ & Cost Estimate (TT 12/2021/TT-BXD) — bundled with Civil!
 *        - XLNT-CN-01: Process & Hydraulic Plan (Inner Clear dims, flow arrows, V/HRT schedule) + 3D Process
 *        - XLNT-CD-01: M&E Piping & Auxiliaries (Air BL-201, Odor OC-101, Chlorine CH-201, Dewatering SD-301)
 *        - XLNT-CD-02: Detailed M&E, Piping, Odor Control & Chlorine BOQ — bundled with M&E!
 *        - XLNT-EL-01: Electrical MCC-401, Cable Tray & SCADA/ICA Instrumentation Plan + 3D Elec
 *        - XLNT-EL-02: Detailed Electrical & SCADA/ICA BOQ — bundled with Electrical!
 *   2. exportMasterEstimate(): Exports standalone Master Cost Estimate (NĐ 10/2021/NĐ-CP) as BOTH:
 *        - WaterTech_DuToan_TongHop_YYYYMMDD_HHMM.pdf (2-page Executive Master Cost Estimate)
 *        - WaterTech_DuToan_BOQ_YYYYMMDD_HHMM.csv      (UTF-8 BOM Excel / BOQ Import Sheet)
 */
(function () {
  if (location.search.indexOf('capture=1') !== -1 || window.__WT_NATIVE_CAD_DOSSIER__) return;
  window.__WT_NATIVE_CAD_DOSSIER__ = true;

  var W = 1754; // ISO A4/A3 Landscape 150 DPI (exact sqrt(2):1 ratio)
  var H = 1240;

  function toast(msg) {
    if (window.__wtStudioBridge && typeof window.__wtStudioBridge.showToast === "function") {
      window.__wtStudioBridge.showToast(msg);
      return;
    }
    console.log("[WaterTechDossier]", msg);
  }

  function stampNow() {
    var d = new Date();
    return (
      d.getFullYear() +
      String(d.getMonth() + 1).padStart(2, "0") +
      String(d.getDate()).padStart(2, "0") +
      "_" +
      String(d.getHours()).padStart(2, "0") +
      String(d.getMinutes()).padStart(2, "0")
    );
  }

  function dateStr() {
    var d = new Date();
    return (
      String(d.getDate()).padStart(2, "0") +
      "/" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "/" +
      d.getFullYear()
    );
  }

  function fmtVnd(val) {
    var n = Math.round(Number(val || 0));
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function fmtNum(val, dec) {
    var n = Number(val || 0);
    return n.toFixed(dec == null ? 1 : dec);
  }

  function loadImg(dataUrl) {
    return new Promise(function (resolve) {
      if (!dataUrl) { resolve(null); return; }
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = dataUrl;
    });
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [""];
    var words = clean.split(" ");
    var lines = [];
    var cur = words[0];
    for (var i = 1; i < words.length; i++) {
      var test = cur + " " + words[i];
      if (ctx.measureText(test).width <= maxW) {
        cur = test;
      } else {
        lines.push(cur);
        cur = words[i];
        if (maxLines && lines.length >= maxLines - 1) break;
      }
    }
    if (maxLines && lines.length === maxLines - 1 && i + 1 < words.length) {
      cur = cur + " " + words.slice(i + 1).join(" ");
    }
    if (ctx.measureText(cur).width > maxW) {
      while (cur.length > 3 && ctx.measureText(cur + "…").width > maxW) {
        cur = cur.slice(0, -1);
      }
      cur += "…";
    }
    lines.push(cur);
    return lines;
  }

  function drawContain(ctx, img, x, y, w, h, pad) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    var p = pad || 0;
    var aw = w - p * 2;
    var ah = h - p * 2;
    var sc = Math.min(aw / img.naturalWidth, ah / img.naturalHeight);
    var dw = img.naturalWidth * sc;
    var dh = img.naturalHeight * sc;
    ctx.drawImage(img, x + p + (aw - dw) * 0.5, y + p + (ah - dh) * 0.5, dw, dh);
  }

  /* ── Pure-JS BOQ Fallback (1:1 mirror of Rust src-tauri/src/boq.rs for desktop Playwright testing) ── */
  function computeBoqJsFallback(req) {
    var qDay = Math.max(20, Number(req.flow_m3d || 500));
    var kh = Math.max(1.2, Math.min(3.0, Number(req.peak_factor || 1.8)));
    var qPeakH = (qDay / 24) * kh;
    var L = Math.max(6, Number(req.plant_l || 20.8));
    var B = Math.max(4, Number(req.plant_b || 11.9));
    var D = Math.max(3, Number(req.plant_h || 4.5));
    var t = Number(req.wall_t || (D >= 5.5 ? 0.30 : 0.25));
    var bio = String(req.bio_mode || "MBBR").toUpperCase();
    var ug = Boolean(req.underground);
    var slabT = D >= 5.5 ? 0.45 : 0.40;
    var blindT = 0.10;
    var roofT = ug ? 0.25 : 0.15;
    var tanks = Array.isArray(req.tanks) ? req.tanks : [];
    var outerP = 2 * (L + B);
    var sumP = tanks.length
      ? tanks.reduce(function (a, tk) { return a + 2 * (Math.max(1, tk.l_outer) + Math.max(1, tk.b_outer)); }, 0)
      : outerP + 5 * B * 0.68;
    var innerLen = Math.max(B * 1.6, (sumP - outerP) * 0.5);
    var totWall = outerP + innerLen;
    var r2 = function (v) { return Math.round(Math.max(0, v) * 100) / 100; };
    var mk = function (stt, code, name, unit, formula, qty, price, note) {
      var q = r2(qty);
      return { stt: stt, code: code, name: name, unit: unit, formula: formula, qty: q, unit_price_vnd: Math.round(price), total_vnd: Math.round(q * price), note: note };
    };

    var excH = ug ? (D + slabT + blindT + 0.35) : (1.2 + slabT + blindT);
    var eL0 = L + 2, eB0 = B + 2, eL1 = eL0 + excH, eB1 = eB0 + excH;
    var vExc = (excH / 6) * (eL0 * eB0 + eL1 * eB1 + (eL0 + eL1) * (eB0 + eB1));
    var vBlind = (L + 0.36) * (B + 0.36) * blindT;
    var vSlab = L * B * slabT;
    var vWalls = totWall * D * t;
    var rRatio = ug ? 0.88 : 0.28;
    var vRoof = L * B * rRatio * roofT;
    var rcM3 = vSlab + vWalls + vRoof;
    var rebKg = ug ? 160 : 145;
    var rebT = (rcM3 * rebKg) / 1000;
    var fwM2 = 2 * totWall * D + L * B * rRatio;
    var wpM2 = L * B + (outerP + 2 * innerLen) * D;
    var vBack = ug ? Math.max(L * B * 0.25, vExc - L * B * (D + slabT + blindT)) : Math.max(12, vExc * 0.35);
    var houseM2 = req.control_house_area >= 6 ? req.control_house_area : Math.max(16, Math.min(56, L * B * 0.16));

    var civilItems = [
      mk("1.1", "AB.11421", "Đào đất hố móng công trình bằng máy (đất cấp II, taluy 1:0.5)", "m3", "H=" + excH.toFixed(2) + "*(A0:" + eL0.toFixed(1) + "x" + eB0.toFixed(1) + "->A1:" + eL1.toFixed(1) + "x" + eB1.toFixed(1) + ")/6", vExc, 88000, "TT12/2021 · Hành lang thi công 1.0m"),
      mk("1.2", "AF.11111", "Bê tông lót móng đá 4x6 M100 dày 100mm", "m3", "(" + L.toFixed(1) + "+0.36)*(" + B.toFixed(1) + "+0.36)*0.10", vBlind, 1280000, "Đệm phẳng chống mất nước xi măng"),
      mk("1.3", "AF.11223", "Bê tông bản đáy bể BTCT chống thấm B8 M300 (đá 1x2)", "m3", L.toFixed(1) + "*" + B.toFixed(1) + "*" + slabT.toFixed(2), vSlab, 1890000, "Phụ gia chống thấm B8 toàn khối"),
      mk("1.4", "AF.12313", "Bê tông thành ngoài & vách ngăn bể BTCT chống thấm B8 M300", "m3", "(P:" + outerP.toFixed(1) + "+Vach:" + innerLen.toFixed(1) + ")*" + D.toFixed(1) + "*" + t.toFixed(2), vWalls, 2050000, "Gồm băng cản nước PVC mạch ngừng"),
      mk("1.5", "AF.12413", ug ? "Bê tông sàn nắp bể ngầm chịu tải B8 M300 dày 250mm" : "Bê tông sàn thao tác & cầu công tác M300 dày 150mm", "m3", L.toFixed(1) + "*" + B.toFixed(1) + "*" + rRatio.toFixed(2) + "*" + roofT.toFixed(2), vRoof, 2020000, ug ? "Chừa lỗ thăm & nắp gang D600" : "Kèm lan can Inox 304"),
      mk("1.6", "AF.61121", "Gia công lắp dựng cốt thép bản đáy, thành & sàn nắp (CB400-V)", "tấn", rcM3.toFixed(1) + " m3 BT * " + rebKg + " kg/m3 / 1000", rebT, 23500000, "Thép D10-D20 hai lớp chống nứt"),
      mk("1.7", "AF.81122", "Ván khuôn phủ phim thành bể, vách ngăn & sàn nắp", "m2", "2*" + totWall.toFixed(1) + "*" + D.toFixed(1) + "+" + L.toFixed(1) + "*" + B.toFixed(1) + "*" + rRatio.toFixed(2), fwM2, 245000, "Kèm ty ren chống thấm bát chuồn"),
      mk("1.8", "AK.21110", "Chống thấm tinh thể thẩm thấu mặt trong bể (2 lớp 1.5kg/m2)", "m2", "Day:" + (L * B).toFixed(1) + "+Thanh:" + ((outerP + 2 * innerLen) * D).toFixed(1), wpM2, 265000, "Sika/Penetron chống ăn mòn H2S"),
      mk("1.9", "AB.13111", "Đắp đất hoàn trả xung quanh thành bể, đầm chặt K90", "m3", "V_dao:" + vExc.toFixed(1) + "-V_be:" + (L * B * (D + slabT)).toFixed(1), vBack, 125000, "Đầm lớp 25cm sau thử kín nước"),
      mk("1.10", "XD.NHADIEUHANH", "Nhà điều hành, phòng máy thổi khí & kho hóa chất (cách âm)", "m2", "S_nha=" + houseM2.toFixed(1) + " m2 (cao 3.6m)", houseM2, 7800000, "Sàn chống axit, cửa tiêu âm")
    ];
    var civilSub = civilItems.reduce(function (a, x) { return a + x.total_vnd; }, 0);

    var sc = Math.max(0.32, Math.min(8.0, Math.pow(qDay / 500, 0.62)));
    var pumpKw = Math.max(1.5, qPeakH * 12 / 367 / 0.58);
    var airM3 = Math.max(1.2, qDay * 0.0155);
    var blowerKw = Math.max(2.2, airM3 * 1.45);
    var diffQty = Math.ceil(Math.max(18, Math.min(650, qDay * 0.24)));
    var bioVol = qDay * 0.30;
    var bioItem = bio === "MBR"
      ? mk("2.5", "TB.MBR-04", "Module màng lọc MBR sợi rỗng PVDF 0.04 µm + bơm hút N+1 & CIP", "m2", "Flux=18 LMH -> " + Math.round(qDay * 1000 / 432) + " m2 màng", Math.max(25, qDay * 1000 / 432), 1350000, "Kèm bơm hút chân không & CIP")
      : mk("2.5", "TB.MBBR-K3", "Giá thể vi sinh di động HDPE (MBBR, 40% V bể) + lưới chắn Inox", "m3", "40% x V_bio(" + bioVol.toFixed(0) + " m3)", Math.max(8, bioVol * 0.4), 3850000, "SSA >= 500 m2/m3, lưới khe 6mm");
    var odorM3h = Math.round(Math.max(1200, Math.min(18000, L * B * 1.8 * 6)));
    var pipeM = Math.max(45, outerP * 2.4 + innerLen * 1.8);

    var meItems = [
      mk("2.1", "TB.SCR-01", "Song chắn rác tinh Inox 304 (khe 3-5mm) & tách cát/dầu mỡ", "bộ", "Q_max=" + qPeakH.toFixed(1) + " m3/h (TK-01)", 1, 65000000 * Math.pow(sc, 0.85), "Kèm giỏ rác Inox 304"),
      mk("2.2", "TB.BOM-DH", "Bơm nước thải chìm điều hòa (N+1: 1 chạy + 1 dự phòng)", "bơm", "2 bơm x Q=" + qPeakH.toFixed(1) + " m3/h, H=12m, ~" + pumpKw.toFixed(1) + "kW", 2, 24000000 * Math.pow(sc, 0.7), "Khớp nối nhanh Auto-coupling"),
      mk("2.3", "TB.TK-01", "Máy thổi khí Roots / Turbo (N+1: 1 chạy + 1 dự phòng)", "máy", "2 máy x " + airM3.toFixed(1) + " m3/ph, ~" + blowerKw.toFixed(1) + "kW", 2, 58000000 * Math.pow(sc, 0.75), "Giảm thanh + van an toàn"),
      mk("2.4", "TB.DIAKHI", "Hệ thống đĩa phân phối khí tinh EPDM D270 & ống khí thô", "đĩa", "0.24 đĩa/(m3/ng) x " + qDay.toFixed(0), diffQty, 620000, "Giàn ống nhánh Inox 304"),
      bioItem,
      mk("2.6", "TB.BOM-BUN", "Bơm bùn tuần hoàn (RAS/IR) & bơm xả bùn dư (WAS) N+1", "bơm", "4 bơm (2 RAS + 2 WAS)", 4, 18500000 * Math.pow(sc, 0.65), "Chịu mài mòn + van bi"),
      mk("2.7", "TB.OC-101", "Cụm khử mùi OC-101 (Tháp than hoạt tính/Biofilter FRP + quạt + ống thu)", "hệ", "Q_khí ~ " + odorM3h + " m3/h (thu từ TK-01/02/10)", 1, 135000000 * Math.max(0.55, Math.min(4.5, Math.pow(odorM3h / 3000, 0.62))), "Vỏ FRP chống H2S/NH3"),
      mk("2.8", "TB.CH-201", "Cụm châm Clorin (NaOCl 10%) & Hóa chất (PAC/Polymer): bồn PE + bơm N+1", "hệ", "2 bồn PE + 4 bơm định lượng + khay chống tràn", 1, 78000000 * Math.pow(sc, 0.6), "Châm vào TK-09 & bể sinh học"),
      mk("2.9", "TB.SD-301", "Cụm máy ép bùn trục vít đa đĩa (SD-301) + bồn pha Polymer", "hệ", "Công suất ~" + Math.max(8, qDay * 0.045).toFixed(1) + " kgDS/h", 1, 185000000 * Math.pow(sc, 0.65), "Gọn, ít ồn, tự động rửa lưới"),
      mk("2.10", "TB.ONG-BL201", "Hệ thống đường ống công nghệ (uPVC PN10, Inox 304 tuyến khí BL-201), van", "md", "2.4*P + 1.8*Vach = " + pipeM.toFixed(1) + " md", pipeM, 1150000, "Van khóa, van 1 chiều, giá đỡ")
    ];
    var meSub = meItems.reduce(function (a, x) { return a + x.total_vnd; }, 0);

    var pKw = Math.max(12, blowerKw * 2 + pumpKw * 2 + 6.5);
    var vfdQty = qDay >= 800 ? 4 : 2;
    var cabM = Math.max(60, outerP * 2.2 + houseM2 * 1.5);
    var elecItems = [
      mk("3.1", "EL.MCC-401", "Tủ điện động lực & điều khiển MCC-401 + PLC S7-1200 + HMI 10\"", "tủ", "P_lđ ~ " + pKw.toFixed(1) + " kW, 3P-380V, IP54", 1, 115000000 * Math.pow(sc, 0.55), "Schneider/LS, Auto/Manual"),
      mk("3.2", "EL.VFD-01", "Biến tần VFD tiết kiệm điện cho máy thổi khí & bơm chính", "bộ", vfdQty + " biến tần ~" + blowerKw.toFixed(1) + "kW", vfdQty, 22000000 * Math.pow(sc, 0.55), "Tiết kiệm 18-25% điện năng"),
      mk("3.3", "EL.CAP-MANG", "Cáp động lực Cu/XLPE/PVC, cáp tín hiệu & máng cáp mạ kẽm", "md", "Tuyến máng cáp đỉnh bể = " + cabM.toFixed(1) + " md", cabM, 420000, "Ống ruột gà lõi thép chống thấm"),
      mk("3.4", "EL.ICA-01", "Bộ cảm biến tự động hóa ICA (DO, pH, siêu âm LT, lưu lượng FT)", "bộ", "1 DO + 1 pH + 3 LT + 1 FT đầu ra", 1, 92000000 * Math.pow(sc, 0.35), "4-20mA / Modbus RTU về PLC"),
      mk("3.5", "EL.TD-CHAYTHU", "Tiếp địa an toàn (R<=4 Ohm), chiếu sáng, lắp đặt & nuôi cấy vi sinh", "gói", "Chạy thử 72h & kiểm định " + (req.standard_label || "QCVN"), 1, 68000000 * Math.pow(sc, 0.65), "Hồ sơ hoàn công + O&M")
    ];
    var elecSub = elecItems.reduce(function (a, x) { return a + x.total_vnd; }, 0);

    var gXdPre = civilSub, gXdVat = Math.round(gXdPre * 0.08), gXd = gXdPre + gXdVat;
    var gTbPre = meSub + elecSub, gTbVat = Math.round(gTbPre * 0.08), gTb = gTbPre + gTbVat;
    var basePre = gXdPre + gTbPre;
    var gQlda = Math.round(basePre * 0.025);
    var gTvPre = Math.round(basePre * 0.065), gTvVat = Math.round(gTvPre * 0.08), gTv = gTvPre + gTvVat;
    var gKPre = Math.round(basePre * 0.025), gKVat = Math.round(gKPre * 0.08), gK = gKPre + gKVat;
    var subBeforeDp = gXd + gTb + gQlda + gTv + gK;
    var gDp = Math.round(subBeforeDp * 0.10);
    var totVnd = subBeforeDp + gDp;
    var masterRows = [
      { stt: "1", symbol: "G_XD", name: "Chi phí xây dựng (Hệ Kết cấu BTCT bể & Nhà điều hành)", basis: "Dự toán chi tiết Hệ Xây dựng (TT 12/2021)", pre_tax_vnd: gXdPre, vat_vnd: gXdVat, post_tax_vnd: gXd },
      { stt: "2", symbol: "G_TB", name: "Chi phí thiết bị (Công nghệ, M&E, Khử mùi OC-101, Clorin CH-201, Điện MCC)", basis: "Dự toán chi tiết Hệ Cơ điện + Điện SCADA", pre_tax_vnd: gTbPre, vat_vnd: gTbVat, post_tax_vnd: gTb },
      { stt: "3", symbol: "G_QLDA", name: "Chi phí quản lý dự án", basis: "2.5% x (G_XD + G_TB) trước thuế", pre_tax_vnd: gQlda, vat_vnd: 0, post_tax_vnd: gQlda },
      { stt: "4", symbol: "G_TV", name: "Chi phí tư vấn ĐTXD (Khảo sát, TKCS/TKBVTC, Thẩm tra, Giám sát)", basis: "6.5% x (G_XD + G_TB) trước thuế", pre_tax_vnd: gTvPre, vat_vnd: gTvVat, post_tax_vnd: gTv },
      { stt: "5", symbol: "G_K", name: "Chi phí khác (Bảo hiểm công trình, kiểm định, hồ sơ môi trường)", basis: "2.5% x (G_XD + G_TB) trước thuế", pre_tax_vnd: gKPre, vat_vnd: gKVat, post_tax_vnd: gK },
      { stt: "6", symbol: "G_DP", name: "Chi phí dự phòng khối lượng phát sinh & trượt giá", basis: "10% x (G_XD + G_TB + G_QLDA + G_TV + G_K)", pre_tax_vnd: gDp, vat_vnd: 0, post_tax_vnd: gDp }
    ];
    var csvLines = [
      "\uFEFFDỰ TOÁN TỔNG HỢP CÔNG TRÌNH XLNT (CHUẨN ĐỊNH MỨC TT 12/2021/TT-BXD)",
      "Dự án,\"" + String(req.project_name || "").replace(/"/g, '""') + "\"",
      "STT,Mã hiệu (TT12/2021),Nội dung công tác / Thiết bị,ĐVT,Diễn giải công thức,Khối lượng,Đơn giá (VNĐ),Thành tiền (VNĐ),Ghi chú"
    ];
    [civilItems, meItems, elecItems].forEach(function (arr) {
      arr.forEach(function (it) {
        csvLines.push([it.stt, it.code, '"' + it.name.replace(/"/g, '""') + '"', it.unit, '"' + it.formula.replace(/"/g, '""') + '"', it.qty, it.unit_price_vnd, it.total_vnd, '"' + it.note.replace(/"/g, '""') + '"'].join(","));
      });
    });

    return {
      project_name: req.project_name || "Trạm XLNT",
      basis_summary: "Q = " + qDay.toFixed(0) + " m³/ngày · " + bio + " · " + (req.standard_label || "QCVN") + " · Phủ bì " + L.toFixed(1) + "×" + B.toFixed(1) + "×" + D.toFixed(1) + "m (t=" + t.toFixed(2) + "m)",
      civil: { id: "XD", title: "HỆ 1: XÂY DỰNG & KẾT CẤU BỂ BTCT", standard_ref: "Định mức TT 12/2021/TT-BXD · BTCT Chống thấm B8 M300", items: civilItems, subtotal_vnd: civilSub },
      me: { id: "CD", title: "HỆ 2: CÔNG NGHỆ, CƠ ĐIỆN, ĐƯỜNG ỐNG & PHỤ TRỢ (KHỬ MÙI + CLORIN)", standard_ref: "Dự phòng N+1 · Gồm OC-101 Khử mùi & CH-201 Châm Clorin", items: meItems, subtotal_vnd: meSub },
      elec: { id: "EL", title: "HỆ 3: ĐIỆN ĐỘNG LỰC, TỦ MCC & TỰ ĐỘNG HÓA (SCADA/ICA)", standard_ref: "TCVN 9206 · PLC/HMI + VFD + Cảm biến DO/pH/LT/FT", items: elecItems, subtotal_vnd: elecSub },
      master_rows: masterRows,
      g_xd_vnd: gXd, g_tb_vnd: gTb, g_qlda_vnd: gQlda, g_tv_vnd: gTv, g_k_vnd: gK, g_dp_vnd: gDp,
      total_capex_vnd: totVnd,
      total_capex_usd: Math.round(totVnd / 25400),
      unit_capex_mvnd_m3: r2((totVnd / 1e6) / qDay),
      est_opex_vnd_m3: Math.round((bio === "MBR" ? 0.95 : 0.58) * 2450 + 2200),
      g8_csv: csvLines.join("\n")
    };
  }

  async function computeBoqData(snap) {
    if (window.WaterTechVault && typeof window.WaterTechVault.computeBoq === "function") {
      try {
        var r = await window.WaterTechVault.computeBoq(snap);
        if (r && r.civil && r.master_rows) return r;
      } catch (err) {
        console.warn("[WaterTechDossier] Rust BOQ fallback:", err);
      }
    }
    return computeBoqJsFallback(snap);
  }

  /* ── Authentic Vietnamese Project CAD Drawing Frame (Khung bản vẽ dự án TCVN 7285:2003) ── */
  function createFramedSheet(meta) {
    var c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    var ctx = c.getContext("2d");

    // Pure engineering white paper
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    var outM = 20; // Outer trim border
    var inM = 36;  // Inner drawing frame border (left 46px binding margin)
    var leftM = 48;

    // Outer thin frame + zone tick grid (1-6 top/bottom, A-D left/right)
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(outM, outM, W - outM * 2, H - outM * 2);

    // Bold inner CAD frame
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.6;
    ctx.strokeRect(leftM, inM, W - leftM - inM, H - inM * 2);

    // Zone grid labels (1..6 horizontally, A..D vertically)
    ctx.fillStyle = "#475569";
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    var cols = 6;
    var innerW = W - leftM - inM;
    for (var i = 0; i < cols; i++) {
      var zx = leftM + (i + 0.5) * (innerW / cols);
      ctx.fillText(String(i + 1), zx, outM + (inM - outM) * 0.5);
      ctx.fillText(String(i + 1), zx, H - outM - (inM - outM) * 0.5);
      if (i > 0) {
        var tx = leftM + i * (innerW / cols);
        ctx.beginPath();
        ctx.moveTo(tx, outM); ctx.lineTo(tx, inM);
        ctx.moveTo(tx, H - inM); ctx.lineTo(tx, H - outM);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    var rows = ["A", "B", "C", "D"];
    var innerH = H - inM * 2;
    for (var j = 0; j < rows.length; j++) {
      var zy = inM + (j + 0.5) * (innerH / rows.length);
      ctx.fillText(rows[j], outM + (leftM - outM) * 0.5, zy);
      ctx.fillText(rows[j], W - outM - (inM - outM) * 0.5, zy);
      if (j > 0) {
        var ty = inM + j * (innerH / rows.length);
        ctx.beginPath();
        ctx.moveTo(outM, ty); ctx.lineTo(leftM, ty);
        ctx.moveTo(W - inM, ty); ctx.lineTo(W - outM, ty);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.textAlign = "left";

    // Top-left discipline header bar inside frame
    var hdrH = 44;
    ctx.fillStyle = meta.accentBg || "#0f2744";
    ctx.fillRect(leftM + 2, inM + 2, W - leftM - inM - 4, hdrH);
    ctx.fillStyle = "#ffffff";
    ctx.font = '800 17px "Inter", "Roboto", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText(meta.sheetHeader || meta.title, leftM + 16, inM + 2 + hdrH * 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = "#bae6fd";
    ctx.font = '800 13px "JetBrains Mono", monospace';
    ctx.fillText(meta.dwgNo + "  |  " + meta.sheetIndex, W - inM - 16, inM + 2 + hdrH * 0.5);
    ctx.textAlign = "left";

    // Bottom-Right Authentic Vietnamese Engineering Title Block (Khung Tên Bản Vẽ TCVN)
    var tbW = 540;
    var tbH = 148;
    var tbX = W - inM - tbW;
    var tbY = H - inM - tbH;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(tbX, tbY, tbW, tbH);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.0;
    ctx.strokeRect(tbX, tbY, tbW, tbH);

    // Title block horizontal divisions
    var r1 = tbY + 34; // Project bar
    var r2 = tbY + 68; // System / Discipline bar
    var r3 = tbY + 110; // Drawing Title bar
    ctx.lineWidth = 1.2;
    [r1, r2, r3].forEach(function (ry) {
      ctx.beginPath(); ctx.moveTo(tbX, ry); ctx.lineTo(tbX + tbW, ry); ctx.stroke();
    });

    // Vertical splits inside title block
    var cLeft = tbX + 112;
    ctx.beginPath(); ctx.moveTo(cLeft, tbY); ctx.lineTo(cLeft, r3); ctx.stroke();

    // Bottom metadata row (4 cells: TỶ LỆ | NGÀY | KÝ HIỆU | TỜ SỐ)
    var bCols = [tbX + 120, tbX + 240, tbX + 410];
    bCols.forEach(function (bx) {
      ctx.beginPath(); ctx.moveTo(bx, r3); ctx.lineTo(bx, tbY + tbH); ctx.stroke();
    });

    // Left brand/consultant stamp strip
    ctx.fillStyle = "#0f2744";
    ctx.fillRect(tbX + 1, tbY + 1, 110, 32);
    ctx.fillStyle = "#38bdf8";
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("WATERTECH", tbX + 56, tbY + 13);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = '700 8.5px "Inter", system-ui, sans-serif';
    ctx.fillText("CAD STUDIO", tbX + 56, tbY + 25);

    ctx.fillStyle = "#334155";
    ctx.font = '800 9.5px "Inter", system-ui, sans-serif';
    ctx.fillText("HẠNG MỤC", tbX + 56, r1 + 17);
    ctx.fillText("TÊN BẢN VẼ", tbX + 56, r2 + 21);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = '800 12.5px "Inter", system-ui, sans-serif';
    ctx.fillText(wrapLines(ctx, "DỰ ÁN: " + (meta.projectName || "TRẠM XLNT"), tbW - 126, 1)[0], cLeft + 10, tbY + 18);

    ctx.fillStyle = "#0369a1";
    ctx.font = '800 11.5px "Inter", system-ui, sans-serif';
    ctx.fillText(wrapLines(ctx, meta.systemName || "HỆ THỐNG XỬ LÝ NƯỚC THẢI", tbW - 126, 1)[0], cLeft + 10, r1 + 17);

    ctx.fillStyle = "#0f172a";
    ctx.font = '900 13.5px "Inter", system-ui, sans-serif';
    var tLines = wrapLines(ctx, meta.title || "", tbW - 126, 2);
    tLines.forEach(function (ln, li) {
      ctx.fillText(ln, cLeft + 10, r2 + (tLines.length === 1 ? 21 : 13 + li * 16));
    });

    // Bottom 4 metadata cells
    var cells = [
      { x: tbX, w: 120, k: "TỶ LỆ", v: meta.scale || "1:100 / NTS" },
      { x: tbX + 120, w: 120, k: "NGÀY LẬP", v: dateStr() },
      { x: tbX + 240, w: 170, k: "KÝ HIỆU BẢN VẼ", v: meta.dwgNo || "XLNT-01", hi: true },
      { x: tbX + 410, w: 130, k: "KHỔ / TỜ", v: "A3 · " + (meta.sheetIndex || "01/08") }
    ];
    cells.forEach(function (ce) {
      ctx.fillStyle = "#64748b";
      ctx.font = '700 8.5px "Inter", system-ui, sans-serif';
      ctx.fillText(ce.k, ce.x + 8, r3 + 11);
      ctx.fillStyle = ce.hi ? "#b91c1c" : "#0f172a";
      ctx.font = '900 12px "JetBrains Mono", monospace';
      ctx.fillText(ce.v, ce.x + 8, r3 + 27);
    });

    // Bottom-left compact Notes / Sign-off strip next to Title Block
    var noteW = tbX - leftM - 16;
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(leftM + 8, tbY, noteW, tbH);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(leftM + 8, tbY, noteW, tbH);

    // 3 signature columns + General Engineering Note inside bottom-left box
    var sigSplit = leftM + 8 + Math.round(noteW * 0.52);
    ctx.beginPath(); ctx.moveTo(sigSplit, tbY); ctx.lineTo(sigSplit, tbY + tbH); ctx.stroke();

    ctx.fillStyle = "#0f2744";
    ctx.font = '800 10.5px "Inter", system-ui, sans-serif';
    ctx.fillText("GHI CHÚ KỸ THUẬT CHUNG (LOCKED BASE LAYER):", leftM + 18, tbY + 16);
    ctx.fillStyle = "#334155";
    ctx.font = '600 10px "Inter", system-ui, sans-serif';
    var notes = meta.notes || [
      "1. Kích thước trên bản vẽ tính bằng mét (m); cao độ tính theo cốt mặt đất hoàn thiện (±0.000).",
      "2. Khung bể BTCT chuẩn khóa tọa độ chung cho tất cả các hệ Xây dựng, Công nghệ, Cơ điện & Điện.",
      "3. Bê tông bể chống thấm cấp B8 M300; kiểm tra thử kín nước 72h trước khi lấp đất & lắp thiết bị.",
      "4. Hồ sơ xuất từ WaterTech 3D CAD Studio — phục vụ Thiết kế cơ sở (TKCS) & lập dự toán xây dựng."
    ];
    notes.slice(0, 4).forEach(function (n, ni) {
      ctx.fillText(wrapLines(ctx, n, (sigSplit - leftM - 28), 1)[0], leftM + 18, tbY + 38 + ni * 25);
    });

    var sBoxW = (tbX - 8 - sigSplit) / 3;
    ["CHỦ TRÌ THIẾT KẾ", "THIẾT KẾ / LẬP", "KIỂM TRA / THẨM TRA"].forEach(function (lbl, si) {
      var sx = sigSplit + si * sBoxW;
      if (si > 0) {
        ctx.beginPath(); ctx.moveTo(sx, tbY); ctx.lineTo(sx, tbY + tbH); ctx.stroke();
      }
      ctx.fillStyle = "#0f2744";
      ctx.font = '800 9.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(lbl, sx + sBoxW * 0.5, tbY + 18);
      ctx.fillStyle = "#94a3b8";
      ctx.font = '600 9px "Inter", system-ui, sans-serif';
      ctx.fillText("(Ký & ghi rõ họ tên)", sx + sBoxW * 0.5, tbY + tbH - 18);
    });
    ctx.textAlign = "left";

    return {
      canvas: c,
      ctx: ctx,
      workX: leftM + 12,
      workY: inM + hdrH + 14,
      workW: W - leftM - inM - 24,
      workH: tbY - (inM + hdrH + 24)
    };
  }

  /* ── Vector CAD Plan Renderer (Shared Locked Monolith Base + Discipline Overlay!) ── */
  function drawVectorCadPlan(ctx, snap, mode, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x, y, w, h);

    // Sub-header strip
    var subH = 28;
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x, y, w, subH);
    ctx.fillStyle = "#0f172a";
    ctx.font = '800 12px "Inter", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    var planTitles = {
      civil: "MẶT BẰNG KẾT CẤU BỂ BTCT (PHỦ BÌ · LƯỚI TRỤC ĐỊNH VỊ)",
      process: "MẶT BẰNG CÔNG NGHỆ & DÒNG CHẢY THỦY LỰC (LỌT LÒNG HỮU ÍCH)",
      me: "MẶT BẰNG CƠ ĐIỆN, ĐƯỜNG ỐNG KHÍ BL-201, KHỬ MÙI OC-101 & CLORIN CH-201",
      elec: "MẶT BẰNG ĐIỆN ĐỘNG LỰC, TỦ MCC-401, MÁNG CÁP & CẢM BIẾN SCADA"
    };
    ctx.fillText(planTitles[mode] || "MẶT BẰNG BỐ TRÍ TỔNG THỂ", x + 12, y + subH * 0.5);

    // North arrow in top-right of CAD box
    var nx = x + w - 26;
    var ny = y + subH + 28;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(nx, ny, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.moveTo(nx, ny - 11); ctx.lineTo(nx + 6, ny + 8); ctx.lineTo(nx, ny + 3); ctx.lineTo(nx - 6, ny + 8); ctx.closePath(); ctx.fill();
    ctx.font = '800 9px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("N", nx, ny - 19);
    ctx.textAlign = "left";

    var L = Math.max(6, snap.plant_l || 20);
    var B = Math.max(4, snap.plant_b || 12);
    var t = Number(snap.wall_t || 0.25);
    var padX = 115;
    var padY = 92;
    var drawW = Math.max(120, w - padX * 2);
    var drawH = Math.max(120, h - subH - padY * 2);
    var spanL = Math.max(L + 4.5, snap.land_l || 0);
    var spanB = Math.max(B + 4.8, snap.land_b || 0);
    var sc = Math.min(drawW / spanL, drawH / spanB);
    var ox = x + w * 0.5;
    var oy = y + subH + (h - subH) * 0.5 + 4;
    var px = function (mx) { return ox + mx * sc; };
    var py = function (mz) { return oy + mz * sc; };

    // 1. Optional Site Boundary (Layer 01_RANH_DAT)
    if (snap.land_l > 0 && snap.land_b > 0) {
      var fits = (L <= snap.land_l && B <= snap.land_b) || (L <= snap.land_b && B <= snap.land_l);
      ctx.save();
      ctx.setLineDash([8, 5]);
      ctx.strokeStyle = fits ? "#059669" : "#dc2626";
      ctx.lineWidth = 2;
      ctx.strokeRect(px(-snap.land_l * 0.5), py(-snap.land_b * 0.5), snap.land_l * sc, snap.land_b * sc);
      ctx.fillStyle = fits ? "#059669" : "#dc2626";
      ctx.font = '800 10.5px "JetBrains Mono", monospace';
      ctx.fillText("RANH ĐẤT: " + snap.land_l + "m × " + snap.land_b + "m", px(-snap.land_l * 0.5) + 4, py(-snap.land_b * 0.5) - 10);
      ctx.restore();
    }

    // 2. Structural Grid Axes (1, 2, 3... & A, B, C...) on Civil / Master sheets
    if (mode === "civil" || mode === "process") {
      var xStops = [-L * 0.5, 0, L * 0.5];
      var zStops = [-B * 0.5, 0, B * 0.5];
      ctx.save();
      ctx.setLineDash([10, 4, 2, 4]);
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1;
      xStops.forEach(function (xv, xi) {
        var gx = px(xv);
        ctx.beginPath(); ctx.moveTo(gx, py(-B * 0.5) - 34); ctx.lineTo(gx, py(B * 0.5) + 22); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(gx, py(-B * 0.5) - 46, 11, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "#0f2744"; ctx.font = '800 10px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(String(xi + 1), gx, py(-B * 0.5) - 46);
        ctx.setLineDash([10, 4, 2, 4]); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1;
      });
      var yNames = ["A", "B", "C"];
      zStops.forEach(function (zv, zi) {
        var gy = py(zv);
        ctx.beginPath(); ctx.moveTo(px(-L * 0.5) - 34, gy); ctx.lineTo(px(L * 0.5) + 22, gy); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(px(-L * 0.5) - 46, gy, 11, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "#0f2744"; ctx.font = '800 10px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(yNames[zi], px(-L * 0.5) - 46, gy);
        ctx.setLineDash([10, 4, 2, 4]); ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1;
      });
      ctx.restore();
      ctx.textAlign = "left";
    }

    // 3. Locked Monolith RC Base Geometry (Outer & Inner walls drawn for EVERY discipline!)
    var tanks = snap.tanks || [];
    var isBaseFaint = (mode === "me" || mode === "elec");
    tanks.forEach(function (tk) {
      var x0 = px(tk.cx - tk.l_outer * 0.5);
      var y0 = py(tk.cz - tk.b_outer * 0.5);
      var rw = tk.l_outer * sc;
      var rh = tk.b_outer * sc;
      var tPx = Math.max(2.5, t * sc);

      // Outer RC wall band
      ctx.fillStyle = isBaseFaint ? "#f1f5f9" : (mode === "civil" ? "#cbd5e1" : "#e2e8f0");
      ctx.fillRect(x0, y0, rw, rh);
      ctx.strokeStyle = isBaseFaint ? "#94a3b8" : "#0f172a";
      ctx.lineWidth = isBaseFaint ? 1.1 : 1.8;
      ctx.strokeRect(x0, y0, rw, rh);

      // Inner clear cavity (Lọt lòng)
      var ix = x0 + tPx;
      var iy = y0 + tPx;
      var iw = Math.max(4, rw - tPx * 2);
      var ih = Math.max(4, rh - tPx * 2);
      ctx.fillStyle = mode === "process" ? "#e0f2fe" : "#ffffff";
      ctx.fillRect(ix, iy, iw, ih);
      ctx.strokeStyle = mode === "process" ? "#0284c7" : (isBaseFaint ? "#cbd5e1" : "#475569");
      ctx.lineWidth = mode === "process" ? 1.4 : 0.9;
      ctx.strokeRect(ix, iy, iw, ih);

      // Tank label inside cell
      ctx.textAlign = "center";
      ctx.fillStyle = isBaseFaint ? "#64748b" : "#0f172a";
      ctx.font = '800 10.5px "JetBrains Mono", monospace';
      ctx.fillText(tk.code, x0 + rw * 0.5, y0 + rh * 0.5 - (mode === "process" ? 10 : 5));
      ctx.font = '600 9px "Inter", system-ui, sans-serif';
      ctx.fillStyle = isBaseFaint ? "#94a3b8" : "#334155";
      ctx.fillText(wrapLines(ctx, tk.name, Math.max(36, iw - 6), 1)[0], x0 + rw * 0.5, y0 + rh * 0.5 + (mode === "process" ? 2 : 7));
      if (mode === "process" && iw > 56) {
        ctx.fillStyle = "#0369a1";
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.fillText(tk.l_inner.toFixed(1) + "×" + tk.b_inner.toFixed(1) + "m", x0 + rw * 0.5, y0 + rh * 0.5 + 14);
      } else if (mode === "civil" && iw > 56) {
        ctx.fillStyle = "#b45309";
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.fillText("pb " + tk.l_outer.toFixed(1) + "×" + tk.b_outer.toFixed(1), x0 + rw * 0.5, y0 + rh * 0.5 + 17);
      }
      ctx.textAlign = "left";
    });

    // Outer monolith perimeter dims (L & B)
    function drawCadDim2D(x1, y1, x2, y2, offset, txt, col) {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.lineWidth = 1.4;
      var horiz = Math.abs(y1 - y2) < 1;
      if (horiz) {
        var dy = y1 + offset;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x1, dy + (offset > 0 ? 6 : -6));
        ctx.moveTo(x2, y2); ctx.lineTo(x2, dy + (offset > 0 ? 6 : -6));
        ctx.moveTo(x1, dy); ctx.lineTo(x2, dy);
        ctx.stroke();
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(txt, (x1 + x2) * 0.5, dy + (offset > 0 ? 13 : -10));
      } else {
        var dx = x1 + offset;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(dx + (offset > 0 ? 6 : -6), y1);
        ctx.moveTo(x2, y2); ctx.lineTo(dx + (offset > 0 ? 6 : -6), y2);
        ctx.moveTo(dx, y1); ctx.lineTo(dx, y2);
        ctx.stroke();
        ctx.translate(dx + (offset > 0 ? 13 : -13), (y1 + y2) * 0.5);
        ctx.rotate(-Math.PI * 0.5);
        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(txt, 0, 0);
      }
      ctx.restore();
    }
    drawCadDim2D(px(-L * 0.5), py(B * 0.5), px(L * 0.5), py(B * 0.5), 36, "L phủ bì = " + L.toFixed(1) + " m (t = " + t.toFixed(2) + "m)", "#0f2744");
    drawCadDim2D(px(L * 0.5), py(-B * 0.5), px(L * 0.5), py(B * 0.5), 36, "B phủ bì = " + B.toFixed(1) + " m", "#0f2744");

    // 4. Discipline-specific Overlays on top of locked monolith base!
    var findTk = function (p) {
      for (var ti = 0; ti < tanks.length; ti++) { if (p(tanks[ti])) return tanks[ti]; }
      return null;
    };
    var tk01 = findTk(function (z) { return z.parent_id === "screen" || z.code === "TK-01"; });
    var tk02 = findTk(function (z) { return z.parent_id === "eq" || z.code === "TK-02"; });
    var tk06 = findTk(function (z) { return z.parent_id === "bio" || z.parent_id === "mbbr" || z.code === "TK-06"; });
    var tk09 = findTk(function (z) { return z.parent_id === "disinf" || z.code === "TK-09"; });
    var tk10 = findTk(function (z) { return z.parent_id === "sludge_hold" || z.code === "TK-10"; });

    if (mode === "process" && tanks.length >= 2) {
      // Sort hydraulic sequence by TK code (TK-01 -> TK-02 -> TK-05 -> TK-06 -> TK-07 -> TK-09) & route neatly below text
      var seq = tanks
        .filter(function (tk) { return tk.parent_id !== "sludge_hold"; })
        .slice()
        .sort(function (a, b) {
          var na = parseInt(String(a.code || "").replace(/\D+/g, ""), 10) || 99;
          var nb = parseInt(String(b.code || "").replace(/\D+/g, ""), 10) || 99;
          return na - nb;
        });
      ctx.save();
      ctx.strokeStyle = "#0284c7";
      ctx.fillStyle = "#0284c7";
      ctx.lineWidth = 2.4;
      for (var fi = 0; fi < seq.length - 1; fi++) {
        var a = seq[fi], b = seq[fi + 1];
        var ax = px(a.cx), ay = py(a.cz + a.b_outer * 0.28);
        var bx = px(b.cx), by = py(b.cz + b.b_outer * 0.28);
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        if (Math.abs(ay - by) > 25) {
          // Orthogonal stepped bend between top row and bottom row
          var midY = (py(a.cz + a.b_outer * 0.5) + py(b.cz - b.b_outer * 0.5)) * 0.5;
          ctx.lineTo(ax, midY);
          ctx.lineTo(bx, midY);
          ctx.lineTo(bx, by);
          ctx.stroke();
          var angV = by > midY ? Math.PI * 0.5 : -Math.PI * 0.5;
          var mxV = bx, myV = (midY + by) * 0.5;
          ctx.beginPath();
          ctx.moveTo(mxV + Math.cos(angV) * 7, myV + Math.sin(angV) * 7);
          ctx.lineTo(mxV + Math.cos(angV + 2.5) * 8, myV + Math.sin(angV + 2.5) * 8);
          ctx.lineTo(mxV + Math.cos(angV - 2.5) * 8, myV + Math.sin(angV - 2.5) * 8);
          ctx.closePath(); ctx.fill();
        } else {
          ctx.lineTo(bx, by);
          ctx.stroke();
          var ang = Math.atan2(by - ay, bx - ax);
          var mx = (ax + bx) * 0.5, my = (ay + by) * 0.5;
          ctx.beginPath();
          ctx.moveTo(mx + Math.cos(ang) * 7, my + Math.sin(ang) * 7);
          ctx.lineTo(mx + Math.cos(ang + 2.5) * 8, my + Math.sin(ang + 2.5) * 8);
          ctx.lineTo(mx + Math.cos(ang - 2.5) * 8, my + Math.sin(ang - 2.5) * 8);
          ctx.closePath(); ctx.fill();
        }
      }
      ctx.restore();
    }

    if (mode === "me") {
      var aux = snap.auxPos || { ocX: L * 0.5 - 1.4, ocZ: -B * 0.5 - 1.55, chX: L * 0.25, chZ: B * 0.5 + 1.45, blowerAnchor: { x: -L * 0.34, z: -B * 0.25 } };
      // OC-101 Odor Control Scrubber + purple suction header
      var ocPx = px(aux.ocX), ocPy = py(aux.ocZ);
      ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 2.6;
      [tk01, tk02, tk10].filter(Boolean).forEach(function (src) {
        ctx.beginPath(); ctx.moveTo(px(src.cx), py(src.cz)); ctx.lineTo(px(src.cx), ocPy + 10); ctx.lineTo(ocPx, ocPy + 10); ctx.lineTo(ocPx, ocPy); ctx.stroke();
      });
      ctx.fillStyle = "#0d9488"; ctx.beginPath(); ctx.arc(ocPx, ocPy, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#0f766e"; ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.fillText("OC-101 KHỬ MÙI", ocPx + 17, ocPy);

      // CH-201 Chlorine Dosing Skid + lime feed line to TK-09
      var chPx = px(aux.chX), chPy = py(aux.chZ);
      if (tk09) {
        ctx.strokeStyle = "#65a30d"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(chPx, chPy); ctx.lineTo(px(tk09.cx), py(tk09.cz)); ctx.stroke();
      }
      ctx.fillStyle = "#fef08a"; ctx.fillRect(chPx - 28, chPy - 12, 56, 24);
      ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.8; ctx.strokeRect(chPx - 28, chPy - 12, 56, 24);
      ctx.fillStyle = "#65a30d"; ctx.beginPath(); ctx.arc(chPx - 12, chPy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(chPx + 10, chPy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3f6212"; ctx.font = '800 10px "JetBrains Mono", monospace';
      ctx.fillText("CH-201 CLORIN/HÓA CHẤT", chPx + 34, chPy);

      // BL-201 Safety-Orange Air Supply Header from Blower House to TK-02 & TK-06
      var ba = aux.blowerAnchor || { x: -L * 0.34, z: -B * 0.25 };
      ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 3.0;
      [tk02, tk06].filter(Boolean).forEach(function (dst) {
        ctx.beginPath(); ctx.moveTo(px(ba.x), py(ba.z)); ctx.lineTo(px(dst.cx), py(ba.z)); ctx.lineTo(px(dst.cx), py(dst.cz)); ctx.stroke();
      });
      ctx.fillStyle = "#ea580c"; ctx.fillRect(px(ba.x) - 18, py(ba.z) - 10, 36, 20);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 9px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      ctx.fillText("BL-201", px(ba.x), py(ba.z)); ctx.textAlign = "left";

      // SD-301 Dewatering Skid near TK-10
      if (tk10) {
        var sdPx = px(aux.ocX - 3.6), sdPy = py(aux.ocZ);
        ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(px(tk10.cx), py(tk10.cz)); ctx.lineTo(sdPx, sdPy); ctx.stroke();
        ctx.fillStyle = "#e2e8f0"; ctx.fillRect(sdPx - 20, sdPy - 10, 40, 20);
        ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6; ctx.strokeRect(sdPx - 20, sdPy - 10, 40, 20);
        ctx.fillStyle = "#78350f"; ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.fillText("SD-301 ÉP BÙN", sdPx - 42, sdPy - 18);
      }
    }

    if (mode === "elec") {
      var auxE = snap.auxPos || { mccX: -L * 0.5 + 1.4, mccZ: -B * 0.5 - 1.45 };
      var mPx = px(auxE.mccX), mPy = py(auxE.mccZ);
      // Golden Cable Tray along north & east rims
      ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(px(-L * 0.5), py(-B * 0.5) + 4);
      ctx.lineTo(px(L * 0.5) - 4, py(-B * 0.5) + 4);
      ctx.lineTo(px(L * 0.5) - 4, py(B * 0.5) + 18);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mPx, mPy); ctx.lineTo(mPx, py(-B * 0.5) + 4); ctx.stroke();

      // MCC-401 Cabinet symbol
      ctx.fillStyle = "#1e293b"; ctx.fillRect(mPx - 28, mPy - 12, 56, 24);
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 2; ctx.strokeRect(mPx - 28, mPy - 12, 56, 24);
      ctx.fillStyle = "#facc15"; ctx.font = '800 9.5px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      ctx.fillText("MCC-401", mPx, mPy); ctx.textAlign = "left";

      // ISA Instrumentation Bubbles (LT, DO/pH, FT/Cl2)
      [
        { tk: tk02, tag: "LT", col: "#ca8a04" },
        { tk: tk06, tag: "DO/pH", col: "#0284c7" },
        { tk: tk09, tag: "FT/Cl2", col: "#16a34a" }
      ].forEach(function (s) {
        if (!s.tk) return;
        var sx = px(s.tk.cx + s.tk.l_inner * 0.28);
        var sy = py(s.tk.cz - s.tk.b_inner * 0.25);
        ctx.save();
        ctx.setLineDash([4, 3]); ctx.strokeStyle = s.col; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, py(-B * 0.5) + 4); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sx, sy, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = s.col; ctx.lineWidth = 2.0; ctx.stroke();
        ctx.fillStyle = s.col; ctx.font = '800 8.5px "JetBrains Mono", monospace'; ctx.textAlign = "center";
        ctx.fillText(s.tag, sx, sy);
        ctx.restore();
      });
    }

    ctx.restore();
  }

  /* ── Vector CAD Structural Section A–A (Mặt cắt kết cấu bể BTCT) ── */
  function drawCivilSectionAA(ctx, snap, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x, y, w, h);

    var subH = 28;
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x, y, w, subH);
    ctx.fillStyle = "#0f172a";
    ctx.font = '800 12px "Inter", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText("MẶT CẮT DỌC A–A (KẾT CẤU BẢN ĐÁY, THÀNH BỂ & CAO ĐỘ MỰC NƯỚC)", x + 12, y + subH * 0.5);

    var L = Math.max(6, snap.plant_l || 20);
    var D = Math.max(3, snap.plant_h || 4.5);
    var t = Number(snap.wall_t || 0.25);
    var slabT = D >= 5.5 ? 0.45 : 0.40;
    var hw = Math.max(2.0, D - 0.40);

    var padL = 95, padR = 75, padT = 62, padB = 56;
    var aw = w - padL - padR;
    var ah = h - subH - padT - padB;
    var scX = aw / (L + 2);
    var scY = ah / (D + 2.8);
    var topY = y + subH + padT + (snap.hasControlHouse ? 44 : 14);
    var x0 = x + padL + (aw - L * scX) * 0.5;
    var bw = L * scX;
    var bh = D * scY;
    var slH = Math.max(8, slabT * scY);
    var tPx = Math.max(5, t * scX);

    // Ground grade line (±0.000)
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([7, 4]);
    ctx.beginPath(); ctx.moveTo(x + 20, topY); ctx.lineTo(x + w - 20, topY); ctx.stroke();
    ctx.setLineDash([]);

    // Blinding pad (BT lót M100 100mm)
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x0 - 8, topY + bh + slH, bw + 16, 7);
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1;
    ctx.strokeRect(x0 - 8, topY + bh + slH, bw + 16, 7);

    // RC Bottom Slab (BTCT B8 M300)
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(x0, topY + bh, bw, slH);
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
    ctx.strokeRect(x0, topY + bh, bw, slH);

    // Water fill inside tanks
    var waterTop = topY + (D - hw) * scY;
    ctx.fillStyle = "rgba(14, 165, 233, 0.22)";
    ctx.fillRect(x0 + tPx, waterTop, bw - tPx * 2, topY + bh - waterTop);
    ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x0 + tPx, waterTop); ctx.lineTo(x0 + bw - tPx, waterTop); ctx.stroke();

    // Outer walls + 4 internal partition walls
    ctx.fillStyle = "#64748b";
    var wallXs = [x0, x0 + bw * 0.22, x0 + bw * 0.48, x0 + bw * 0.74, x0 + bw - tPx];
    wallXs.forEach(function (wx) {
      ctx.fillRect(wx, topY, tPx, bh);
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
      ctx.strokeRect(wx, topY, tPx, bh);
    });

    // Optional Underground Top Slab & Control House
    if (snap.underground) {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(x0, topY - 7, bw, 7);
      ctx.strokeStyle = "#0f172a"; ctx.strokeRect(x0, topY - 7, bw, 7);
    }
    if (snap.hasControlHouse) {
      var hwBox = Math.max(bw * 0.34, 166);
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(x0 + 12, topY - 46, hwBox, 39);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.6;
      ctx.strokeRect(x0 + 12, topY - 46, hwBox, 39);
      ctx.fillStyle = "#0f2744"; ctx.font = '800 9.5px "Inter", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("NHÀ ĐIỀU HÀNH / THỔI KHÍ", x0 + 12 + hwBox * 0.5, topY - 26);
      ctx.textAlign = "left";
    }

    // Elevation Callouts (left side)
    ctx.fillStyle = "#0f172a"; ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.fillText("±0.000", x + 16, topY - 2);
    ctx.fillStyle = "#0284c7";
    ctx.fillText("-" + (D - hw).toFixed(2) + " (MN)", x + 10, waterTop);
    ctx.fillStyle = "#b45309";
    ctx.fillText("-" + D.toFixed(2) + " (Đáy)", x + 10, topY + bh);
    ctx.fillStyle = "#475569";
    ctx.fillText("-" + (D + slabT).toFixed(2), x + 16, topY + bh + slH + 6);

    // Right vertical H dimension
    var dx = x0 + bw + 26;
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0 + bw + 6, topY); ctx.lineTo(dx + 8, topY);
    ctx.moveTo(x0 + bw + 6, topY + bh); ctx.lineTo(dx + 8, topY + bh);
    ctx.moveTo(dx, topY); ctx.lineTo(dx, topY + bh);
    ctx.stroke();
    ctx.fillStyle = "#b45309"; ctx.font = '800 10.5px "JetBrains Mono", monospace';
    ctx.fillText("H=" + D.toFixed(1) + "m", dx + 4, topY + bh * 0.5);

    // Bottom annotations
    ctx.fillStyle = "#334155"; ctx.font = '700 10px "Inter", system-ui, sans-serif';
    ctx.fillText("BT lót M100 dày 100mm  ·  Bản đáy BTCT B8 M300 dày " + Math.round(slabT * 1000) + "mm  ·  Thành bể t = " + Math.round(t * 1000) + "mm  ·  Chiều sâu nước Hw = " + hw.toFixed(2) + "m", x + 14, y + h - 16);

    ctx.restore();
  }

  /* ── Crisp Vector BOQ Table Renderer (Inside Project Drawing Frame!) ── */
  function drawBoqTable(ctx, disc, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#0f2744";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x, y, w, h);

    // Banner
    var banH = 38;
    ctx.fillStyle = "#0f2744";
    ctx.fillRect(x, y, w, banH);
    ctx.fillStyle = "#ffffff";
    ctx.font = '800 14.5px "Inter", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText(disc.title, x + 14, y + banH * 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = "#7dd3fc";
    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillText(disc.standard_ref || "", x + w - 14, y + banH * 0.5);
    ctx.textAlign = "left";

    // Columns: STT | Mã hiệu | Nội dung công tác / Thiết bị | ĐVT | Diễn giải công thức khối lượng | Khối lượng | Đơn giá (VNĐ) | Thành tiền (VNĐ) | Ghi chú
    var cols = [
      { k: "STT", w: 0.042, align: "center" },
      { k: "Mã hiệu", w: 0.095, align: "left", mono: true },
      { k: "Nội dung công tác / Thiết bị", w: 0.255, align: "left", bold: true },
      { k: "ĐVT", w: 0.045, align: "center" },
      { k: "Diễn giải công thức khối lượng", w: 0.205, align: "left", mono: true },
      { k: "Khối lượng", w: 0.068, align: "right", mono: true },
      { k: "Đơn giá (VNĐ)", w: 0.092, align: "right", mono: true },
      { k: "Thành tiền (VNĐ)", w: 0.103, align: "right", mono: true, bold: true },
      { k: "Ghi chú", w: 0.095, align: "left" }
    ];
    var colX = [], colW = [], ax = x;
    cols.forEach(function (co) { colX.push(ax); colW.push(w * co.w); ax += w * co.w; });

    var cy = y + banH;
    var hdrH = 32;
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x, cy, w, hdrH);
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1;
    ctx.strokeRect(x, cy, w, hdrH);

    ctx.fillStyle = "#0f172a";
    ctx.font = '800 11px "Inter", system-ui, sans-serif';
    cols.forEach(function (co, ci) {
      if (ci > 0) {
        ctx.beginPath(); ctx.moveTo(colX[ci], cy); ctx.lineTo(colX[ci], y + h); ctx.strokeStyle = "#cbd5e1"; ctx.stroke();
      }
      ctx.textAlign = co.align === "right" ? "right" : (co.align === "center" ? "center" : "left");
      var tx = co.align === "right" ? (colX[ci] + colW[ci] - 6) : (co.align === "center" ? (colX[ci] + colW[ci] * 0.5) : (colX[ci] + 6));
      ctx.fillText(co.k, tx, cy + hdrH * 0.5);
    });
    cy += hdrH;

    var items = disc.items || [];
    var totH = 42;
    var availH = h - banH - hdrH - totH;
    var rowH = items.length ? Math.min(60, Math.max(32, availH / items.length)) : 38;

    items.forEach(function (it, idx) {
      if (idx % 2 === 1) {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(x + 1, cy, w - 2, rowH);
      }
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(x, cy + rowH); ctx.lineTo(x + w, cy + rowH); ctx.stroke();

      var vals = [
        it.stt,
        it.code,
        it.name,
        it.unit,
        it.formula,
        fmtNum(it.qty, it.unit === "tấn" ? 2 : 1),
        fmtVnd(it.unit_price_vnd),
        fmtVnd(it.total_vnd),
        it.note
      ];
      cols.forEach(function (co, ci) {
        ctx.fillStyle = ci === 7 ? "#0f2744" : (ci === 1 ? "#0369a1" : "#1e293b");
        ctx.font = (co.bold ? "700 " : "500 ") + (co.mono ? '10.5px "JetBrains Mono", monospace' : '11px "Inter", system-ui, sans-serif');
        var lines = wrapLines(ctx, vals[ci], colW[ci] - 12, rowH >= 42 ? 2 : 1);
        var lh = 13.5;
        var sy = cy + rowH * 0.5 - ((lines.length - 1) * lh) * 0.5;
        ctx.textAlign = co.align === "right" ? "right" : (co.align === "center" ? "center" : "left");
        var tx = co.align === "right" ? (colX[ci] + colW[ci] - 6) : (co.align === "center" ? (colX[ci] + colW[ci] * 0.5) : (colX[ci] + 6));
        lines.forEach(function (ln, li) { ctx.fillText(ln, tx, sy + li * lh); });
      });
      cy += rowH;
    });

    // Subtotal footer row
    var ty = y + h - totH;
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(x + 1, ty, w - 2, totH - 1);
    ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, ty); ctx.lineTo(x + w, ty); ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f2744";
    ctx.font = '900 13.5px "Inter", system-ui, sans-serif';
    ctx.fillText("CỘNG GIÁ TRỊ TRƯỚC THUẾ (" + disc.id + ") — Đưa sang Dự toán Tổng hợp:", x + 16, ty + totH * 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = "#b91c1c";
    ctx.font = '900 15px "JetBrains Mono", monospace';
    ctx.fillText(fmtVnd(disc.subtotal_vnd) + " VNĐ", colX[7] + colW[7] - 6, ty + totH * 0.5);
    ctx.textAlign = "left";

    ctx.restore();
  }

  /* ── Build Complete 8-Sheet Framed Multi-Discipline PDF Drawing Package ── */
  async function renderAllDossierSheets(snap, boq) {
    var bridge = window.__wtStudioBridge;
    var imgHero = null, imgCivil = null, imgProc = null, imgMe = null, imgElec = null;

    if (bridge && typeof bridge.captureAllPaperViews === "function") {
      var shots = bridge.captureAllPaperViews([
        { key: "hero",  vis: { site: true,  civil: true,  process: true,  me: true,  elec: true  }, cam: "iso" },
        { key: "civil", vis: { site: true,  civil: true,  process: false, me: false, elec: false }, cam: "iso" },
        { key: "proc",  vis: { site: false, civil: true,  process: true,  me: false, elec: false }, cam: "iso" },
        { key: "me",    vis: { site: false, civil: true,  process: false, me: true,  elec: false }, cam: "iso" },
        { key: "elec",  vis: { site: false, civil: true,  process: false, me: false, elec: true  }, cam: "iso" }
      ]);
      imgHero  = await loadImg(shots.hero);
      imgCivil = await loadImg(shots.civil);
      imgProc  = await loadImg(shots.proc);
      imgMe    = await loadImg(shots.me);
      imgElec  = await loadImg(shots.elec);
    } else if (bridge && typeof bridge.captureLayerView === "function") {
      imgHero  = await loadImg(bridge.captureLayerView({ site: true,  civil: true,  process: true,  me: true,  elec: true  }, "iso", "#ffffff"));
      imgCivil = await loadImg(bridge.captureLayerView({ site: true,  civil: true,  process: false, me: false, elec: false }, "iso", "#ffffff"));
      imgProc  = await loadImg(bridge.captureLayerView({ site: false, civil: true,  process: true,  me: false, elec: false }, "iso", "#ffffff"));
      imgMe    = await loadImg(bridge.captureLayerView({ site: false, civil: true,  process: false, me: true,  elec: false }, "iso", "#ffffff"));
      imgElec  = await loadImg(bridge.captureLayerView({ site: false, civil: true,  process: false, me: false, elec: true  }, "iso", "#ffffff"));
    }

    var pages = [];
    var pName = snap.project_name || "TRẠM XLNT";

    // ── SHEET 01 (XLNT-00): COVER, DRAWING INDEX & BASIS OF DESIGN ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỒ SƠ BẢN VẼ THIẾT KẾ CƠ SỞ & DỰ TOÁN CHI TIẾT",
        title: "DANH MỤC BẢN VẼ, CƠ SỞ THIẾT KẾ (BOD) & PHỐI CẢNH 3D TỔNG THỂ",
        dwgNo: "XLNT-00",
        sheetIndex: "01/08",
        scale: "NTS"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var leftW = Math.round(w * 0.56);
      var rightW = w - leftW - 14;

      // Left: Pure White Paper 3D Hero Perspective Box (print-ready!)
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, leftW, h);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.6;
      ctx.strokeRect(x, y, leftW, h);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(x, y, leftW, 32);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 12px "JetBrains Mono", monospace'; ctx.textBaseline = "middle";
      ctx.fillText("PHỐI CẢNH 3D ĐẦY ĐỦ 5 LAYER (XÂY DỰNG · CÔNG NGHỆ · KHỬ MÙI · CLORIN · ĐIỆN MCC)", x + 12, y + 16);
      if (imgHero) drawContain(ctx, imgHero, x, y + 32, leftW, h - 32, 6);

      // Right Top: Basis of Design KPIs
      var rx = x + leftW + 14;
      var bodH = Math.round(h * 0.42);
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(rx, y, rightW, bodH);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.5; ctx.strokeRect(rx, y, rightW, bodH);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(rx, y, rightW, 30);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 12px "Inter", system-ui, sans-serif';
      ctx.fillText("1. THÔNG SỐ CƠ SỞ THIẾT KẾ (BASIS OF DESIGN)", rx + 12, y + 15);

      var rows = [
        ["Công suất thiết kế (Q_avg / K_h)", snap.flow_m3d + " m³/ngày · K_h = " + snap.peak_factor + "× (" + ((snap.flow_m3d / 24) * snap.peak_factor).toFixed(1) + " m³/h)"],
        ["Công nghệ sinh học & Quy chuẩn", snap.bio_mode + " · " + snap.standard_label],
        ["Hình thức & Kích thước phủ bì", (snap.underground ? "Bể ngầm toàn khối" : "Bể nổi") + " · " + snap.plant_l + " × " + snap.plant_b + " × " + snap.plant_h + " m (t=" + snap.wall_t + "m)"],
        ["Nước thải đầu vào (COD/BOD/TSS/NH₄)", snap.influent.cod + " / " + snap.influent.bod + " / " + snap.influent.tss + " / " + snap.influent.nh4 + " mg/L (T=" + snap.influent.temp + "°C)"],
        ["Cụm phụ trợ bắt buộc", "Khử mùi OC-101 · Châm Clorin CH-201 · Ép bùn SD-301 · Tủ MCC-401"],
        ["Tổng mức đầu tư tham khảo (TMĐT)", fmtVnd(boq.total_capex_vnd) + " VNĐ (~" + fmtNum(boq.unit_capex_mvnd_m3, 2) + " Tr/m³ · OPEX " + fmtVnd(boq.est_opex_vnd_m3) + " đ/m³)"]
      ];
      var ry = y + 36;
      var rh = (bodH - 42) / rows.length;
      rows.forEach(function (rw, ri) {
        if (ri % 2 === 1) { ctx.fillStyle = "#eff6ff"; ctx.fillRect(rx + 2, ry, rightW - 4, rh); }
        ctx.fillStyle = "#475569"; ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
        ctx.fillText(rw[0], rx + 12, ry + rh * 0.5);
        ctx.fillStyle = ri === 5 ? "#b91c1c" : "#0f172a"; ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = "right";
        ctx.fillText(wrapLines(ctx, rw[1], rightW * 0.56, 1)[0], rx + rightW - 12, ry + rh * 0.5);
        ctx.textAlign = "left";
        ry += rh;
      });

      // Right Bottom: Drawing Set Index (Danh mục lô bản vẽ 8 tờ)
      var iy = y + bodH + 12;
      var ih = h - bodH - 12;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, iy, rightW, ih);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.5; ctx.strokeRect(rx, iy, rightW, ih);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(rx, iy, rightW, 30);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 12px "Inter", system-ui, sans-serif';
      ctx.fillText("2. DANH MỤC LÔ BẢN VẼ & DỰ TOÁN CHI TIẾT TỪNG HỆ", rx + 12, iy + 15);

      var idxRows = [
        ["XLNT-00", "Bìa hồ sơ, Mục lục bản vẽ & Cơ sở thiết kế (BOD)", "01/08"],
        ["XLNT-XD-01", "Hệ Xây dựng — Mặt bằng BTCT phủ bì & Mặt cắt A–A", "02/08"],
        ["XLNT-XD-02", "Dự toán chi tiết Hệ Xây dựng (TT 12/2021/TT-BXD)", "03/08"],
        ["XLNT-CN-01", "Hệ Công nghệ — Mặt bằng lọt lòng, dòng chảy & V/HRT", "04/08"],
        ["XLNT-CD-01", "Hệ Cơ điện — Ống khí BL-201, Khử mùi OC-101, Clorin CH-201", "05/08"],
        ["XLNT-CD-02", "Dự toán chi tiết Hệ Công nghệ, Cơ điện & Phụ trợ", "06/08"],
        ["XLNT-EL-01", "Hệ Điện động lực — Tủ MCC-401, Máng cáp & SCADA/ICA", "07/08"],
        ["XLNT-EL-02", "Dự toán chi tiết Hệ Điện động lực & Tự động hóa", "08/08"]
      ];
      var iry = iy + 36;
      var irh = (ih - 42) / idxRows.length;
      idxRows.forEach(function (r, ri) {
        if (ri % 2 === 1) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(rx + 2, iry, rightW - 4, irh); }
        ctx.fillStyle = "#0369a1"; ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.fillText(r[0], rx + 12, iry + irh * 0.5);
        ctx.fillStyle = "#0f172a"; ctx.font = '600 11px "Inter", system-ui, sans-serif';
        ctx.fillText(wrapLines(ctx, r[1], rightW - 165, 1)[0], rx + 104, iry + irh * 0.5);
        ctx.textAlign = "right"; ctx.fillStyle = "#475569"; ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText(r[2], rx + rightW - 12, iry + irh * 0.5); ctx.textAlign = "left";
        iry += irh;
      });
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 02 (XLNT-XD-01): CIVIL PLAN + SECTION A-A + 3D CIVIL LAYER ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 1: XÂY DỰNG & KẾT CẤU BỂ BTCT (LAYER 01 + 02)",
        title: "MẶT BẰNG KẾT CẤU PHỦ BÌ, LƯỚI TRỤC ĐỊNH VỊ & MẶT CẮT DỌC A–A",
        dwgNo: "XLNT-XD-01",
        sheetIndex: "02/08",
        scale: "1:100"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var leftW = Math.round(w * 0.58);
      var rightW = w - leftW - 12;
      drawVectorCadPlan(ctx, snap, "civil", x, y, leftW, h);

      var secH = Math.round(h * 0.48);
      drawCivilSectionAA(ctx, snap, x + leftW + 12, y, rightW, secH);

      var by = y + secH + 12;
      var bh = h - secH - 12;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(x + leftW + 12, by, rightW, bh);
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4; ctx.strokeRect(x + leftW + 12, by, rightW, bh);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(x + leftW + 12, by, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
      ctx.fillText("PHỐI CẢNH 3D LAYER 02 — KẾT CẤU BỂ BTCT PHỦ BÌ", x + leftW + 22, by + 14);
      if (imgCivil) drawContain(ctx, imgCivil, x + leftW + 12, by + 28, rightW, bh - 28, 4);
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 03 (XLNT-XD-02): DETAILED CIVIL BOQ (BUNDLED WITH CIVIL!) ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 1: XÂY DỰNG & KẾT CẤU BỂ BTCT (DỰ TOÁN CHI TIẾT HỆ)",
        title: "BẢNG BÓC TÁCH KHỐI LƯỢNG & DỰ TOÁN CHI TIẾT HỆ XÂY DỰNG (TT 12/2021)",
        dwgNo: "XLNT-XD-02",
        sheetIndex: "03/08",
        scale: "BẢNG TÍNH"
      });
      drawBoqTable(sh.ctx, boq.civil, sh.workX, sh.workY, sh.workW, sh.workH);
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 04 (XLNT-CN-01): PROCESS PLAN + TANK HYDRAULIC SCHEDULE + 3D PROCESS ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ CÔNG NGHỆ & THỦY LỰC (LAYER 03 — LỌT LÒNG HỮU ÍCH)",
        title: "MẶT BẰNG CÔNG NGHỆ, SƠ ĐỒ DÒNG CHẢY & BẢNG KÍCH THƯỚC HỮU ÍCH / HRT",
        dwgNo: "XLNT-CN-01",
        sheetIndex: "04/08",
        scale: "1:100"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var leftW = Math.round(w * 0.56);
      var rightW = w - leftW - 12;
      drawVectorCadPlan(ctx, snap, "process", x, y, leftW, h);

      // Right Top: Tank Schedule Table (Phủ bì vs Lọt lòng vs V_eff & HRT)
      var rx = x + leftW + 12;
      var tblH = Math.round(h * 0.54);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, y, rightW, tblH);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.4; ctx.strokeRect(rx, y, rightW, tblH);
      ctx.fillStyle = "#0369a1"; ctx.fillRect(rx, y, rightW, 30);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
      ctx.fillText("BẢNG THÔNG SỐ BỂ: PHỦ BÌ (XD) · LỌT LÒNG (CN) · THỂ TÍCH & HRT", rx + 10, y + 15);

      var tCols = [
        { k: "Mã bể", w: 0.13 }, { k: "Tên ngăn bể", w: 0.28 }, { k: "Phủ bì (m)", w: 0.18 },
        { k: "Lọt lòng (m)", w: 0.18 }, { k: "V_hữu ích", w: 0.12 }, { k: "HRT", w: 0.11 }
      ];
      var tcx = [], tcw = [], tax = rx;
      tCols.forEach(function (c) { tcx.push(tax); tcw.push(rightW * c.w); tax += rightW * c.w; });
      var tcy = y + 30;
      ctx.fillStyle = "#e0f2fe"; ctx.fillRect(rx, tcy, rightW, 24);
      ctx.fillStyle = "#0f2744"; ctx.font = '800 10px "Inter", system-ui, sans-serif';
      tCols.forEach(function (c, ci) { ctx.fillText(c.k, tcx[ci] + 5, tcy + 12); });
      tcy += 24;
      var tks = (snap.tanks || []).slice(0, 12);
      var trh = tks.length ? Math.min(34, (tblH - 56) / tks.length) : 28;
      tks.forEach(function (tk, ti) {
        if (ti % 2 === 1) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(rx + 1, tcy, rightW - 2, trh); }
        ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(rx, tcy + trh); ctx.lineTo(rx + rightW, tcy + trh); ctx.stroke();
        var vs = [
          tk.code,
          tk.name,
          tk.l_outer.toFixed(1) + "×" + tk.b_outer.toFixed(1),
          tk.l_inner.toFixed(1) + "×" + tk.b_inner.toFixed(1) + "×" + tk.h_water.toFixed(1),
          tk.vol_eff.toFixed(0) + "m³",
          tk.hrt_h.toFixed(1) + "h"
        ];
        vs.forEach(function (v, vi) {
          ctx.fillStyle = vi === 0 ? "#0369a1" : (vi === 3 ? "#0e7490" : "#1e293b");
          ctx.font = (vi === 0 || vi === 4 ? "800 " : "600 ") + (vi >= 2 ? '9.5px "JetBrains Mono", monospace' : '10px "Inter", system-ui, sans-serif');
          ctx.fillText(wrapLines(ctx, v, tcw[vi] - 8, 1)[0], tcx[vi] + 5, tcy + trh * 0.5);
        });
        tcy += trh;
      });

      // Right Bottom: Pure White Paper 3D Process Layer Render
      var py3 = y + tblH + 12;
      var ph3 = h - tblH - 12;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, py3, rightW, ph3);
      ctx.strokeStyle = "#0f2744"; ctx.strokeRect(rx, py3, rightW, ph3);
      ctx.fillStyle = "#0369a1"; ctx.fillRect(rx, py3, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11px "Inter", system-ui, sans-serif';
      ctx.fillText("PHỐI CẢNH 3D LAYER 03 — CÔNG NGHỆ & MỰC NƯỚC HỮU ÍCH", rx + 10, py3 + 14);
      if (imgProc) drawContain(ctx, imgProc, rx, py3 + 28, rightW, ph3 - 28, 4);
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 05 (XLNT-CD-01): M&E PIPING, ODOR CONTROL OC-101 & CHLORINE CH-201 ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 2: CƠ ĐIỆN, ĐƯỜNG ỐNG & PHỤ TRỢ (LAYER 04 — CHỒNG LỚP TRÊN BỂ CHUẨN)",
        title: "MẶT BẰNG ĐƯỜNG ỐNG KHÍ BL-201, CỤM KHỬ MÙI OC-101, CHÂM CLORIN CH-201 & ÉP BÙN SD-301",
        dwgNo: "XLNT-CD-01",
        sheetIndex: "05/08",
        scale: "1:100"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var leftW = Math.round(w * 0.58);
      var rightW = w - leftW - 12;
      drawVectorCadPlan(ctx, snap, "me", x, y, leftW, h);

      // Right Top: Pure White Paper 3D M&E Layer Render
      var rx = x + leftW + 12;
      var topH = Math.round(h * 0.58);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, y, rightW, topH);
      ctx.strokeStyle = "#0f2744"; ctx.strokeRect(rx, y, rightW, topH);
      ctx.fillStyle = "#9a3412"; ctx.fillRect(rx, y, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
      ctx.fillText("PHỐI CẢNH 3D LAYER 04 — CỤM KHỬ MÙI, CLORIN, ỐNG KHÍ & ÉP BÙN", rx + 10, y + 14);
      if (imgMe) drawContain(ctx, imgMe, rx, y + 28, rightW, topH - 28, 4);

      // Right Bottom: M&E Equipment Legend Box
      var ly = y + topH + 12;
      var lh = h - topH - 12;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, ly, rightW, lh);
      ctx.strokeStyle = "#0f2744"; ctx.strokeRect(rx, ly, rightW, lh);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(rx, ly, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif';
      ctx.fillText("CHÚ THÍCH KÝ HIỆU THIẾT BỊ & TUYẾN ỐNG (LAYER 04)", rx + 10, ly + 14);

      var leg = [
        ["#0d9488", "OC-101 · Cụm khử mùi", "Tháp hấp phụ than hoạt tính / Biofilter FRP + quạt hút + ống thu khí tím (từ TK-01/02/10)"],
        ["#65a30d", "CH-201 · Châm Clorin & Hóa chất", "Khay chống tràn + 2 bồn PE (NaOCl 10% & PAC/Polymer) + bơm định lượng N+1 vào TK-09"],
        ["#ea580c", "BL-201 · Tuyến ống khí thổi", "Ống gió chính Inox 304/uPVC từ Nhà thổi khí cấp khí cho TK-02 Điều hòa & TK-06 Sinh học"],
        ["#92400e", "SD-301 · Cụm ép bùn trục vít", "Máy ép bùn đa đĩa + bơm cấp bùn từ TK-10 Bể nén bùn + bồn pha Polymer keo tụ bùn"]
      ];
      var lry = ly + 36;
      var lrh = (lh - 42) / leg.length;
      leg.forEach(function (it) {
        ctx.fillStyle = it[0]; ctx.fillRect(rx + 12, lry + lrh * 0.5 - 7, 14, 14);
        ctx.fillStyle = "#0f172a"; ctx.font = '800 11px "Inter", system-ui, sans-serif';
        ctx.fillText(it[1], rx + 34, lry + lrh * 0.5 - 8);
        ctx.fillStyle = "#475569"; ctx.font = '600 10px "Inter", system-ui, sans-serif';
        ctx.fillText(wrapLines(ctx, it[2], rightW - 46, 1)[0], rx + 34, lry + lrh * 0.5 + 8);
        lry += lrh;
      });
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 06 (XLNT-CD-02): DETAILED M&E BOQ (BUNDLED WITH M&E!) ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 2: CÔNG NGHỆ, CƠ ĐIỆN, ĐƯỜNG ỐNG & PHỤ TRỢ (DỰ TOÁN CHI TIẾT HỆ)",
        title: "BẢNG BÓC TÁCH THIẾT BỊ & DỰ TOÁN CHI TIẾT HỆ CƠ ĐIỆN (GỒM KHỬ MÙI & CLORIN)",
        dwgNo: "XLNT-CD-02",
        sheetIndex: "06/08",
        scale: "BẢNG TÍNH"
      });
      drawBoqTable(sh.ctx, boq.me, sh.workX, sh.workY, sh.workW, sh.workH);
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 07 (XLNT-EL-01): ELECTRICAL MCC-401, CABLE TRAY & SCADA/ICA ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 3: ĐIỆN ĐỘNG LỰC & TỰ ĐỘNG HÓA SCADA/ICA (LAYER 05)",
        title: "MẶT BẰNG BỐ TRÍ TỦ ĐIỆN MCC-401, MÁNG CÁP ĐỘNG LỰC & CẢM BIẾN ĐO LƯỜNG ICA",
        dwgNo: "XLNT-EL-01",
        sheetIndex: "07/08",
        scale: "1:100"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var leftW = Math.round(w * 0.58);
      var rightW = w - leftW - 12;
      drawVectorCadPlan(ctx, snap, "elec", x, y, leftW, h);

      var rx = x + leftW + 12;
      var topH = Math.round(h * 0.56);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, y, rightW, topH);
      ctx.strokeStyle = "#0f2744"; ctx.strokeRect(rx, y, rightW, topH);
      ctx.fillStyle = "#a16207"; ctx.fillRect(rx, y, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
      ctx.fillText("PHỐI CẢNH 3D LAYER 05 — TỦ MCC-401, MÁNG CÁP & CẢM BIẾN SCADA", rx + 10, y + 14);
      if (imgElec) drawContain(ctx, imgElec, rx, y + 28, rightW, topH - 28, 4);

      var ly = y + topH + 12;
      var lh = h - topH - 12;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(rx, ly, rightW, lh);
      ctx.strokeStyle = "#0f2744"; ctx.strokeRect(rx, ly, rightW, lh);
      ctx.fillStyle = "#0f2744"; ctx.fillRect(rx, ly, rightW, 28);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif';
      ctx.fillText("CẤU HÌNH ĐIỆN ĐỘNG LỰC & ĐO LƯỜNG TỰ ĐỘNG HÓA", rx + 10, ly + 14);

      var elSpec = [
        ["MCC-401 · Tủ điện PLC/HMI", "Nguồn 3P-380V-50Hz, PLC S7-1200 + HMI 10\", luân phiên tự động bơm & thổi khí N+1"],
        ["VFD · Biến tần tiết kiệm điện", "Điều khiển tốc độ máy thổi khí theo tín hiệu DO online -> giảm 18-25% điện năng"],
        ["LT · Cảm biến mực nước", "Siêu âm / phao báo mức tại TK-02, TK-09, TK-10 chống chạy khô bơm chìm"],
        ["DO / pH / FT · Đo chất lượng", "Đầu dò DO & pH tại bể sinh học TK-06; Lưu lượng kế điện từ FT đầu ra TK-09"]
      ];
      var ery = ly + 36;
      var erh = (lh - 42) / elSpec.length;
      elSpec.forEach(function (it) {
        ctx.fillStyle = "#ca8a04"; ctx.fillRect(rx + 12, ery + erh * 0.5 - 6, 12, 12);
        ctx.fillStyle = "#0f172a"; ctx.font = '800 11px "Inter", system-ui, sans-serif';
        ctx.fillText(it[0], rx + 32, ery + erh * 0.5 - 8);
        ctx.fillStyle = "#475569"; ctx.font = '600 10px "Inter", system-ui, sans-serif';
        ctx.fillText(wrapLines(ctx, it[1], rightW - 44, 1)[0], rx + 32, ery + erh * 0.5 + 8);
        ery += erh;
      });
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // ── SHEET 08 (XLNT-EL-02): DETAILED ELECTRICAL BOQ (BUNDLED WITH ELECTRICAL!) ──
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỆ 3: ĐIỆN ĐỘNG LỰC, TỦ MCC & TỰ ĐỘNG HÓA (DỰ TOÁN CHI TIẾT HỆ)",
        title: "BẢNG BÓC TÁCH VẬT TƯ & DỰ TOÁN CHI TIẾT HỆ ĐIỆN ĐỘNG LỰC – SCADA/ICA",
        dwgNo: "XLNT-EL-02",
        sheetIndex: "08/08",
        scale: "BẢNG TÍNH"
      });
      drawBoqTable(sh.ctx, boq.elec, sh.workX, sh.workY, sh.workW, sh.workH);
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    return pages;
  }

  /* ── Standalone Master Cost Estimate PDF (2-Page Executive Summary — Separate File!) ── */
  function renderMasterEstimatePages(snap, boq) {
    var pages = [];
    var pName = snap.project_name || "TRẠM XLNT";

    // Page 1: Master CAPEX Investment Summary (NĐ 10/2021/NĐ-CP) + Proportion Bar Chart
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỒ SƠ DỰ TOÁN CHUNG — TỔNG MỨC ĐẦU TƯ (FILE RIÊNG)",
        title: "BẢNG TỔNG HỢP DỰ TOÁN XÂY DỰNG CÔNG TRÌNH (NĐ 10/2021 · TT 11/2021)",
        dwgNo: "DT-TH-01",
        sheetIndex: "01/02",
        scale: "VNĐ / USD",
        accentBg: "#9a3412"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;

      // Top 4 Executive KPI Cards
      var kpiH = 96;
      var kGap = 12;
      var kw = (w - kGap * 3) / 4;
      var kpis = [
        { lbl: "TỔNG MỨC ĐẦU TƯ (G_TMĐT)", val: fmtVnd(boq.total_capex_vnd) + " VNĐ", sub: "≈ $" + fmtVnd(boq.total_capex_usd) + " USD (đã gồm VAT & Dự phòng)", bg: "#0f2744", fg: "#fbbf24" },
        { lbl: "SUẤT ĐẦU TƯ ĐƠN VỊ", val: fmtNum(boq.unit_capex_mvnd_m3, 2) + " Tr.VNĐ / m³", sub: "Quy mô Q = " + snap.flow_m3d + " m³/ngày · " + snap.bio_mode, bg: "#0c4a6e", fg: "#7dd3fc" },
        { lbl: "TỶ TRỌNG XD / THIẾT BỊ", val: Math.round((boq.g_xd_vnd / boq.total_capex_vnd) * 100) + "% XD · " + Math.round((boq.g_tb_vnd / boq.total_capex_vnd) * 100) + "% TB", sub: "G_XD: " + fmtVnd(boq.g_xd_vnd) + " | G_TB: " + fmtVnd(boq.g_tb_vnd), bg: "#065f46", fg: "#6ee7b7" },
        { lbl: "CHI PHÍ VẬN HÀNH (OPEX)", val: fmtVnd(boq.est_opex_vnd_m3) + " VNĐ / m³", sub: "Điện thổi khí + NaOCl/Hóa chất + Bùn thải", bg: "#7c2d12", fg: "#fdba74" }
      ];
      kpis.forEach(function (kp, ki) {
        var kx = x + ki * (kw + kGap);
        ctx.fillStyle = kp.bg; ctx.fillRect(kx, y, kw, kpiH);
        ctx.fillStyle = "#e2e8f0"; ctx.font = '800 10.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "top";
        ctx.fillText(kp.lbl, kx + 14, y + 12);
        ctx.fillStyle = kp.fg; ctx.font = '900 19px "JetBrains Mono", monospace';
        ctx.fillText(wrapLines(ctx, kp.val, kw - 28, 1)[0], kx + 14, y + 36);
        ctx.fillStyle = "#cbd5e1"; ctx.font = '600 10px "Inter", system-ui, sans-serif';
        ctx.fillText(wrapLines(ctx, kp.sub, kw - 28, 1)[0], kx + 14, y + 68);
      });

      // Master Table (NĐ 10/2021)
      var ty = y + kpiH + 16;
      var th = Math.round((h - kpiH - 16) * 0.68);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(x, ty, w, th);
      ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.6; ctx.strokeRect(x, ty, w, th);

      var mCols = [
        { k: "STT", w: 0.05, align: "center" },
        { k: "Ký hiệu", w: 0.09, align: "center", mono: true },
        { k: "Khoản mục chi phí đầu tư", w: 0.34, align: "left", bold: true },
        { k: "Cơ sở tính toán", w: 0.21, align: "left" },
        { k: "Trước thuế (VNĐ)", w: 0.105, align: "right", mono: true },
        { k: "VAT 8% (VNĐ)", w: 0.095, align: "right", mono: true },
        { k: "Sau thuế (VNĐ)", w: 0.11, align: "right", mono: true, bold: true }
      ];
      var mcx = [], mcw = [], maxX = x;
      mCols.forEach(function (c) { mcx.push(maxX); mcw.push(w * c.w); maxX += w * c.w; });

      var hdrH = 34;
      ctx.fillStyle = "#0f2744"; ctx.fillRect(x, ty, w, hdrH);
      ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
      mCols.forEach(function (c, ci) {
        ctx.textAlign = c.align === "right" ? "right" : (c.align === "center" ? "center" : "left");
        var tx = c.align === "right" ? (mcx[ci] + mcw[ci] - 8) : (c.align === "center" ? (mcx[ci] + mcw[ci] * 0.5) : (mcx[ci] + 10));
        ctx.fillText(c.k, tx, ty + hdrH * 0.5);
      });

      var rows = boq.master_rows || [];
      var totRowH = 44;
      var rh = rows.length ? (th - hdrH - totRowH) / rows.length : 46;
      var rcy = ty + hdrH;
      rows.forEach(function (rw, ri) {
        if (ri % 2 === 1) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(x + 1, rcy, w - 2, rh); }
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, rcy + rh); ctx.lineTo(x + w, rcy + rh); ctx.stroke();
        var vs = [rw.stt, rw.symbol, rw.name, rw.basis, fmtVnd(rw.pre_tax_vnd), fmtVnd(rw.vat_vnd), fmtVnd(rw.post_tax_vnd)];
        mCols.forEach(function (c, ci) {
          ctx.fillStyle = ci === 6 ? "#0f2744" : (ci === 1 ? "#0369a1" : "#1e293b");
          ctx.font = (c.bold ? "800 " : "600 ") + (c.mono ? '11.5px "JetBrains Mono", monospace' : '12px "Inter", system-ui, sans-serif');
          ctx.textAlign = c.align === "right" ? "right" : (c.align === "center" ? "center" : "left");
          var tx = c.align === "right" ? (mcx[ci] + mcw[ci] - 8) : (c.align === "center" ? (mcx[ci] + mcw[ci] * 0.5) : (mcx[ci] + 10));
          ctx.fillText(wrapLines(ctx, vs[ci], mcw[ci] - 16, 1)[0], tx, rcy + rh * 0.5);
        });
        rcy += rh;
      });

      // Grand Total Row
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(x + 1, ty + th - totRowH, w - 2, totRowH - 1);
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x, ty + th - totRowH); ctx.lineTo(x + w, ty + th - totRowH); ctx.stroke();
      ctx.textAlign = "left"; ctx.fillStyle = "#78350f"; ctx.font = '900 14px "Inter", system-ui, sans-serif';
      ctx.fillText("TỔNG CỘNG TỔNG MỨC ĐẦU TƯ DỰ KIẾN (G_TMĐT = G_XD + G_TB + G_QLDA + G_TV + G_K + G_DP)", x + 16, ty + th - totRowH * 0.5);
      ctx.textAlign = "right"; ctx.fillStyle = "#b91c1c"; ctx.font = '900 16px "JetBrains Mono", monospace';
      ctx.fillText(fmtVnd(boq.total_capex_vnd) + " VNĐ", x + w - 10, ty + th - totRowH * 0.5);
      ctx.textAlign = "left";

      // Bottom visual stacked CAPEX proportion bar + BOQ CSV Export Guide
      var by = ty + th + 14;
      var bh = y + h - by;
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(x, by, w, bh);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.3; ctx.strokeRect(x, by, w, bh);
      ctx.fillStyle = "#0f2744"; ctx.font = '800 12px "Inter", system-ui, sans-serif';
      ctx.fillText("CƠ CẤU TỶ TRỌNG CHI PHÍ ĐẦU TƯ & XUẤT BẢNG KHỐI LƯỢNG DỰ TOÁN (CSV / EXCEL):", x + 14, by + 20);

      var barX = x + 14, barY = by + 40, barW = w - 28, barH = 32;
      var segs = [
        { k: "Xây dựng (G_XD)", shortK: "G_XD", v: boq.g_xd_vnd, col: "#0284c7" },
        { k: "Thiết bị & M&E (G_TB)", shortK: "G_TB", v: boq.g_tb_vnd, col: "#059669" },
        { k: "QLDA+TV+Khác", shortK: "TV+QL", v: boq.g_qlda_vnd + boq.g_tv_vnd + boq.g_k_vnd, col: "#7c3aed" },
        { k: "Dự phòng (G_DP)", shortK: "G_DP", v: boq.g_dp_vnd, col: "#d97706" }
      ];
      var bxCur = barX;
      segs.forEach(function (sg) {
        var sw = (sg.v / Math.max(1, boq.total_capex_vnd)) * barW;
        var pct = Math.round((sg.v / boq.total_capex_vnd) * 100);
        ctx.fillStyle = sg.col; ctx.fillRect(bxCur, barY, sw, barH);
        ctx.fillStyle = "#ffffff"; ctx.font = '800 10.5px "Inter", system-ui, sans-serif'; ctx.textAlign = "center";
        var fullLbl = sg.k + " (" + pct + "%)";
        var shortLbl = sg.shortK + " (" + pct + "%)";
        if (ctx.measureText(fullLbl).width < sw - 10) {
          ctx.fillText(fullLbl, bxCur + sw * 0.5, barY + barH * 0.5);
        } else if (ctx.measureText(shortLbl).width < sw - 8) {
          ctx.fillText(shortLbl, bxCur + sw * 0.5, barY + barH * 0.5);
        } else if (sw > 44) {
          ctx.fillText(pct + "%", bxCur + sw * 0.5, barY + barH * 0.5);
        }
        bxCur += sw;
      });
      ctx.textAlign = "left";
      ctx.fillStyle = "#334155"; ctx.font = '600 11px "Inter", system-ui, sans-serif';
      ctx.fillText("• File CSV bảng khối lượng (WaterTech_DuToan_BOQ_*.csv) đã được xuất song song trong Download/WaterTech/ — chứa đủ Mã hiệu TT 12/2021 + Diễn giải công thức khối lượng.", x + 14, by + 92);
      ctx.fillText("• Cách dùng nhanh: Mở trực tiếp bằng Excel hoặc nhập vào phần mềm dự toán xây dựng để áp bộ đơn giá nhân công, ca máy & giá vật liệu theo từng tỉnh/thành phố.", x + 14, by + 114);

      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    // Page 2: Consolidated Cross-Discipline Breakdown (XD + CD + EL side-by-side summary)
    (function () {
      var sh = createFramedSheet({
        projectName: pName,
        systemName: "HỒ SƠ DỰ TOÁN CHUNG — TỔNG HỢP THEO 3 HỆ CHUYÊN NGÀNH",
        title: "TỔNG HỢP KHỐI LƯỢNG CHÍNH 3 HỆ: XÂY DỰNG · CƠ ĐIỆN (KHỬ MÙI/CLORIN) · ĐIỆN SCADA",
        dwgNo: "DT-TH-02",
        sheetIndex: "02/02",
        scale: "VNĐ",
        accentBg: "#9a3412"
      });
      var ctx = sh.ctx, x = sh.workX, y = sh.workY, w = sh.workW, h = sh.workH;
      var gap = 12;
      var cw = (w - gap * 2) / 3;
      [boq.civil, boq.me, boq.elec].forEach(function (disc, di) {
        var cx = x + di * (cw + gap);
        ctx.fillStyle = "#ffffff"; ctx.fillRect(cx, y, cw, h);
        ctx.strokeStyle = "#0f2744"; ctx.lineWidth = 1.5; ctx.strokeRect(cx, y, cw, h);
        ctx.fillStyle = di === 0 ? "#0f2744" : (di === 1 ? "#065f46" : "#9a3412");
        ctx.fillRect(cx, y, cw, 38);
        ctx.fillStyle = "#ffffff"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "middle";
        ctx.fillText(wrapLines(ctx, disc.title, cw - 18, 1)[0], cx + 10, y + 19);

        var items = disc.items || [];
        var totH = 44;
        var rh = items.length ? Math.min(58, (h - 42 - totH) / items.length) : 40;
        var ry = y + 40;
        items.forEach(function (it, ii) {
          if (ii % 2 === 1) { ctx.fillStyle = "#f8fafc"; ctx.fillRect(cx + 1, ry, cw - 2, rh); }
          ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(cx, ry + rh); ctx.lineTo(cx + cw, ry + rh); ctx.stroke();
          ctx.fillStyle = "#0369a1"; ctx.font = '800 9.5px "JetBrains Mono", monospace';
          ctx.fillText(it.code + " · " + fmtNum(it.qty, 1) + " " + it.unit, cx + 10, ry + rh * 0.30);
          ctx.fillStyle = "#0f172a"; ctx.font = '600 10.5px "Inter", system-ui, sans-serif';
          ctx.fillText(wrapLines(ctx, it.name, cw - 125, 1)[0], cx + 10, ry + rh * 0.70);
          ctx.textAlign = "right"; ctx.fillStyle = "#0f2744"; ctx.font = '800 10.5px "JetBrains Mono", monospace';
          ctx.fillText(fmtVnd(it.total_vnd), cx + cw - 10, ry + rh * 0.5);
          ctx.textAlign = "left";
          ry += rh;
        });

        ctx.fillStyle = "#eff6ff"; ctx.fillRect(cx + 1, y + h - totH, cw - 2, totH - 1);
        ctx.strokeStyle = "#0f2744"; ctx.beginPath(); ctx.moveTo(cx, y + h - totH); ctx.lineTo(cx + cw, y + h - totH); ctx.stroke();
        ctx.fillStyle = "#0f2744"; ctx.font = '800 11.5px "Inter", system-ui, sans-serif';
        ctx.fillText("Cộng " + disc.id + " (trước VAT):", cx + 10, y + h - totH * 0.5);
        ctx.textAlign = "right"; ctx.fillStyle = "#b91c1c"; ctx.font = '900 12.5px "JetBrains Mono", monospace';
        ctx.fillText(fmtVnd(disc.subtotal_vnd) + " đ", cx + cw - 10, y + h - totH * 0.5);
        ctx.textAlign = "left";
      });
      pages.push(sh.canvas.toDataURL("image/jpeg", 0.90));
    })();

    return pages;
  }

  function getSnapshotSafe() {
    if (window.__wtStudioBridge && typeof window.__wtStudioBridge.getPlantSnapshot === "function") {
      return window.__wtStudioBridge.getPlantSnapshot();
    }
    return {
      project_name: (document.getElementById("plantTitle") || {}).textContent || "Trạm XLNT 500 m³/ngày",
      flow_m3d: Number((document.getElementById("slFlow") || {}).value || 500),
      peak_factor: Number((document.getElementById("slPeak") || {}).value || 1.8),
      bio_mode: ((document.querySelector("#bioRow .bio-btn.active") || {}).getAttribute && document.querySelector("#bioRow .bio-btn.active").getAttribute("data-bio")) || "MBBR",
      standard_label: "QCVN 14:2025 Cột A",
      underground: Boolean(document.getElementById("ugToggle") && document.getElementById("ugToggle").classList.contains("on")),
      plant_l: 20.8, plant_b: 11.9, plant_h: 4.5, wall_t: 0.25,
      land_l: 28, land_b: 16, power_kw: 0, kwh_m3: 0,
      has_odor_control: true, has_chlorine: true, has_dewatering: true,
      control_house_area: 28, tanks: [], hasControlHouse: true,
      influent: { cod: 480, bod: 260, tss: 220, nh4: 42, temp: 25 }
    };
  }


  /* ── Zero-Dependency Pure-JS PDF 1.4 Binary Builder (Direct Download on Desktop & Mobile Web) ── */
  function dataUrlToUint8(dataUrl) {
    var b64 = String(dataUrl || "").split(",").pop() || "";
    var bin = atob(b64);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function readJpegDims(bytes) {
    if (bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) return [1754, 1240];
    var i = 2;
    while (i + 9 < bytes.length) {
      if (bytes[i] !== 0xFF) { i++; continue; }
      var m = bytes[i + 1];
      if (m === 0xD8 || m === 0xD9 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { i += 2; continue; }
      var len = (bytes[i + 2] << 8) | bytes[i + 3];
      if (len < 2 || i + 2 + len > bytes.length) break;
      if ((m === 0xC0 || m === 0xC1 || m === 0xC2) && len >= 7) {
        var h = (bytes[i + 5] << 8) | bytes[i + 6];
        var w = (bytes[i + 7] << 8) | bytes[i + 8];
        if (w > 0 && h > 0) return [w, h];
      }
      i += 2 + len;
    }
    return [1754, 1240];
  }

  function buildPdfBlobFromJpegs(dataUrls, landscape) {
    var pageW = landscape !== false ? 841.89 : 595.28;
    var pageH = landscape !== false ? 595.28 : 841.89;
    var enc = new window.TextEncoder();
    var pages = (dataUrls || []).map(function (u) {
      var b = dataUrlToUint8(u);
      var dims = readJpegDims(b);
      return { bytes: b, w: dims[0], h: dims[1] };
    });
    var n = pages.length;
    var totalObjs = 2 + n * 3;
    var parts = [];
    var byteLen = 0;
    var offsets = new Array(totalObjs + 1).fill(0);

    function pushStr(str) {
      var u8 = enc.encode(str);
      parts.push(u8);
      byteLen += u8.length;
    }
    function pushBytes(u8) {
      parts.push(u8);
      byteLen += u8.length;
    }
    function pushObj(id, bodyStr) {
      offsets[id] = byteLen;
      pushStr(id + " 0 obj\n" + bodyStr + (bodyStr.endsWith("\n") ? "" : "\n") + "endobj\n");
    }

    pushStr("%PDF-1.4\n%");
    pushBytes(new Uint8Array([0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
    pushObj(1, "<< /Type /Catalog /Pages 2 0 R >>");

    var kids = [];
    for (var k = 0; k < n; k++) kids.push((3 + k * 3) + " 0 R");
    pushObj(2, "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + n + " >>");

    for (var i = 0; i < n; i++) {
      var p = pages[i];
      var pageId = 3 + i * 3;
      var imgId = 4 + i * 3;
      var contentId = 5 + i * 3;
      var imName = "Im" + i;

      pushObj(pageId, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + "] /Resources << /XObject << /" + imName + " " + imgId + " 0 R >> >> /Contents " + contentId + " 0 R >>");

      offsets[imgId] = byteLen;
      pushStr(imgId + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + p.w + " /Height " + p.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.bytes.length + " >>\nstream\n");
      pushBytes(p.bytes);
      pushStr("\nendstream\nendobj\n");

      var sc = Math.min(pageW / p.w, pageH / p.h);
      var dw = p.w * sc;
      var dh = p.h * sc;
      var tx = (pageW - dw) * 0.5;
      var ty = (pageH - dh) * 0.5;
      var stream = "q\n" + dw.toFixed(2) + " 0 0 " + dh.toFixed(2) + " " + tx.toFixed(2) + " " + ty.toFixed(2) + " cm\n/" + imName + " Do\nQ\n";
      pushObj(contentId, "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream");
    }

    var xrefPos = byteLen;
    pushStr("xref\n0 " + (totalObjs + 1) + "\n0000000000 65535 f \n");
    for (var oi = 1; oi <= totalObjs; oi++) {
      pushStr(String(offsets[oi]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + (totalObjs + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n");
    return new Blob(parts, { type: "application/pdf" });
  }

  function triggerBrowserDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { a.remove(); URL.revokeObjectURL(url); } catch (_) {}
    }, 1500);
    return { ok: true, bytes: blob.size, location_label: filename };
  }

  async function savePdfUnified(filename, pages, landscape) {
    if (window.WaterTechVault && typeof window.WaterTechVault.exportPdf === "function") {
      var r = await window.WaterTechVault.exportPdf(filename, pages, landscape);
      if (r && r.ok) return r;
    }
    var blob = buildPdfBlobFromJpegs(pages, landscape);
    return triggerBrowserDownload(blob, filename);
  }

  async function saveCsvUnified(filename, snap, boq) {
    if (window.WaterTechVault && typeof window.WaterTechVault.exportG8Csv === "function") {
      var r = await window.WaterTechVault.exportG8Csv(filename, snap);
      if (r && r.ok) return r;
    }
    var blob = new Blob([boq.g8_csv || ""], { type: "text/csv;charset=utf-8;" });
    return triggerBrowserDownload(blob, filename);
  }

  /* ── Verified WaterTech VIP Gate (Synced with WaterTechVIP & Cloudflare Worker HMAC verify) ── */
  function getVipApi() {
    try { if (window.WaterTechVIP) return window.WaterTechVIP; } catch (_) {}
    try { if (window.parent && window.parent !== window && window.parent.WaterTechVIP) return window.parent.WaterTechVIP; } catch (_) {}
    try { if (window.top && window.top !== window && window.top.WaterTechVIP) return window.top.WaterTechVIP; } catch (_) {}
    return null;
  }

  function isVipSync() {
    var api = getVipApi();
    if (api && typeof api.isVerifiedPro === "function" && api.isVerifiedPro()) return true;
    var badge = document.getElementById("vipModeBadge");
    if (badge && badge.classList.contains("pro")) return true;
    return false;
  }

  async function checkVerifiedVip() {
    if (isVipSync()) return true;
    var api = getVipApi();
    if (api && typeof api.verifyActiveKey === "function" && typeof api.getProKey === "function" && api.getProKey()) {
      try {
        await api.verifyActiveKey(true);
        if (api.isVerifiedPro && api.isVerifiedPro()) return true;
      } catch (_) {}
    }
    try {
      var key = (localStorage.getItem("wt_pro_key") || "").trim();
      if (key) {
        var devId = localStorage.getItem("wt_device_id") || "wt_mobile";
        var ep = window.WATERTECH_CHAT_ENDPOINT || "https://api.watertechexplained.tech";
        var r = await fetch(ep, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "verify_key", pro_key: key, device_id: devId })
        });
        var d = await r.json().catch(function () { return {}; });
        if (r.ok && d && d.valid === true) return true;
      }
    } catch (_) {}
    return false;
  }

  function getLang(overrideLang) {
    try {
      var raw = (typeof overrideLang === "string" && overrideLang) ? overrideLang : "";
      if (!raw && window.WaterTechI18n && typeof window.WaterTechI18n.getLang === "function") {
        raw = window.WaterTechI18n.getLang();
      }
      if (!raw) {
        try {
          if (window.parent && window.parent !== window && window.parent.WaterTechI18n && typeof window.parent.WaterTechI18n.getLang === "function") {
            raw = window.parent.WaterTechI18n.getLang();
          }
        } catch (_) {}
      }
      if (!raw && window.__wtStudioBridge && typeof window.__wtStudioBridge.getLang === "function") {
        raw = window.__wtStudioBridge.getLang();
      }
      if (!raw) {
        raw = new URLSearchParams(location.search).get("lang") || localStorage.getItem("wt_lang") || "en";
      }
      var base = String(raw || "en").toLowerCase().slice(0, 2);
      return ["vi", "en", "es", "ja", "zh"].indexOf(base) !== -1 ? base : "en";
    } catch (_) {
      return "en";
    }
  }

  var BTN_LABELS = {
    vi: {
      b1Vip: "📑 Lô bản vẽ PDF ★", b1Lock: "🔒 Lô bản vẽ PDF (VIP)",
      b2Vip: "💰 Dự toán (PDF/CSV) ★", b2Lock: "🔒 Dự toán PDF/CSV (VIP)",
      c1Vip: "📑 Lô bản vẽ PDF + DT hệ ★", c1Lock: "🔒 Lô bản vẽ PDF + DT hệ (VIP)",
      c2Vip: "💰 Dự toán chung (PDF/CSV) ★", c2Lock: "🔒 Dự toán chung PDF/CSV (VIP)",
    },
    en: {
      b1Vip: "📑 Drawing Set PDF ★", b1Lock: "🔒 Drawing Set (VIP)",
      b2Vip: "💰 Estimate (PDF/CSV) ★", b2Lock: "🔒 Estimate PDF/CSV (VIP)",
      c1Vip: "📑 Drawing Set PDF + BOQ ★", c1Lock: "🔒 Drawing Set PDF + BOQ (VIP)",
      c2Vip: "💰 Master BOQ (PDF/CSV) ★", c2Lock: "🔒 Master BOQ PDF/CSV (VIP)",
    },
    es: {
      b1Vip: "📑 Planos PDF ★", b1Lock: "🔒 Planos PDF (VIP)",
      b2Vip: "💰 Presupuesto PDF/CSV ★", b2Lock: "🔒 Presupuesto PDF/CSV (VIP)",
      c1Vip: "📑 Planos PDF + Metrados ★", c1Lock: "🔒 Planos PDF + Metrados (VIP)",
      c2Vip: "💰 Presupuesto PDF/CSV ★", c2Lock: "🔒 Presupuesto PDF/CSV (VIP)",
    },
    ja: {
      b1Vip: "📑 図面一式PDF ★", b1Lock: "🔒 図面一式PDF (VIP)",
      b2Vip: "💰 見積書 (PDF/CSV) ★", b2Lock: "🔒 見積書 PDF/CSV (VIP)",
      c1Vip: "📑 図面一式PDF + 数量 ★", c1Lock: "🔒 図面一式PDF + 数量 (VIP)",
      c2Vip: "💰 総括見積 PDF/CSV ★", c2Lock: "🔒 総括見積 PDF/CSV (VIP)",
    },
    zh: {
      b1Vip: "📑 成套图纸PDF ★", b1Lock: "🔒 成套图纸PDF (VIP)",
      b2Vip: "💰 总概算 (PDF/CSV) ★", b2Lock: "🔒 总概算 PDF/CSV (VIP)",
      c1Vip: "📑 成套图纸PDF + 清单 ★", c1Lock: "🔒 成套图纸PDF + 清单 (VIP)",
      c2Vip: "💰 工程总概算 PDF/CSV ★", c2Lock: "🔒 工程总概算 PDF/CSV (VIP)",
    }
  };

  var DOSSIER_UI = {
    vi: {
      vipHint: "🔑 Vào Cài đặt (⚙️ Tiện ích) → Nhập mã VIP để mở khóa trọn bộ bản vẽ & dự toán!",
      errPrefix: "⚠️ Lỗi: ",
      cadErrPrefix: "⚠️ Lỗi xuất lô bản vẽ PDF: ",
      estErrPrefix: "⚠️ Lỗi xuất dự toán tổng hợp: ",
      bundleD: "Lưu cùng lúc cả file PDF khung tên lẫn file bảng khối lượng CSV / Excel",
    },
    en: {
      vipHint: "🔑 Open VIP Hub → Enter your VIP Key to unlock the full 8-sheet CAD package & BOQ!",
      errPrefix: "⚠️ Error: ",
      cadErrPrefix: "⚠️ CAD PDF export error: ",
      estErrPrefix: "⚠️ Master estimate export error: ",
      bundleD: "Save both the framed executive PDF and itemized Excel/CSV BOQ sheet in one click",
    }
  };

  function U() { return getLang() === "vi" ? DOSSIER_UI.vi : DOSSIER_UI.en; }

  function openVipModal() {
    var api = getVipApi();
    var tab = window.__WT_PLAY_SAFE__ ? "key" : "vip";
    if (api && typeof api.openModal === "function") {
      api.openModal(tab);
      return;
    }
    toast(U().vipHint);
  }

  function syncVipExportBadges(ev) {
    var vip = isVipSync();
    var evLang = (ev && ev.detail && ev.detail.lang) ? ev.detail.lang : "";
    var lang = getLang(evLang);
    var L = BTN_LABELS[lang] || BTN_LABELS.en;
    var b1 = document.getElementById("wt3dsExportDossier");
    var b2 = document.getElementById("wt3dsExportMasterEst");
    var c1 = document.getElementById("btnExportDossierPdf");
    var c2 = document.getElementById("btnExportMasterEst");

    if (b1) b1.textContent = vip ? L.b1Vip : L.b1Lock;
    if (b2) b2.textContent = vip ? L.b2Vip : L.b2Lock;
    if (c1) c1.textContent = vip ? L.c1Vip : L.c1Lock;
    if (c2) c2.textContent = vip ? L.c2Vip : L.c2Lock;
  }

  async function renderDemoCoverSheetOnly(snap, boq) {
    var all = await renderAllDossierSheets(snap, boq);
    return all.length ? [all[0]] : [];
  }

  function showDossierVipGateModal(snap, boq) {
    var existing = document.getElementById("wt-dossier-vip-modal");
    if (existing) existing.remove();
    var vi = getLang() === "vi";

    var ov = document.createElement("div");
    ov.id = "wt-dossier-vip-modal";
    ov.style.cssText = [
      "position:fixed;inset:0;z-index:2147483100;",
      "background:rgba(2,8,18,0.74);backdrop-filter:blur(6px);",
      "display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;"
    ].join("");

    var mTitle = vi ? "🔒 Lô 8 Bản Vẽ PDF Khung Tên — WaterTech VIP" : "🔒 8-Sheet Framed CAD PDF Package — WaterTech VIP";
    var mSub = vi
      ? ('<b>' + (snap.project_name || "Trạm XLNT") + '</b> · Trọn bộ hồ sơ kỹ thuật 8 tờ A3 nền trắng chuẩn in ấn (TCVN 7285):')
      : ('<b>' + (snap.project_name || "WWTP Project") + '</b> · Complete 8-sheet A3 print-ready CAD drawing & BOQ package:');
    var mList = vi
      ? ('<div>✅ <b>XLNT-00 (01/08):</b> Bìa hồ sơ, Mục lục, BOD &amp; Phối cảnh 3D (Mở dùng thử)</div>' +
         '<div>🔒 <b>XLNT-XD-01 &amp; XD-02:</b> Mặt bằng kết cấu BTCT, Mặt cắt A–A &amp; <b>Dự toán Xây dựng</b></div>' +
         '<div>🔒 <b>XLNT-CN-01:</b> Mặt bằng Công nghệ (Lọt lòng, dòng chảy, V &amp; HRT)</div>' +
         '<div>🔒 <b>XLNT-CD-01 &amp; CD-02:</b> Cơ điện, Ống khí, Khử mùi OC-101, Clorin CH-201 &amp; <b>Dự toán M&amp;E</b></div>' +
         '<div>🔒 <b>XLNT-EL-01 &amp; EL-02:</b> Điện động lực MCC-401, Máng cáp, SCADA &amp; <b>Dự toán Điện</b></div>')
      : ('<div>✅ <b>XLNT-00 (01/08):</b> Cover Sheet, Drawing Index, BOD &amp; 3D Isometric (Free Preview)</div>' +
         '<div>🔒 <b>XLNT-XD-01 &amp; XD-02:</b> Civil RC Structural Plan, Section A–A &amp; <b>Civil BOQ</b></div>' +
         '<div>🔒 <b>XLNT-CN-01:</b> Process Layout (Clear Tank Dims, Hydraulic Flow, V &amp; HRT)</div>' +
         '<div>🔒 <b>XLNT-CD-01 &amp; CD-02:</b> M&amp;E Piping, Odor OC-101, Cl₂ CH-201 &amp; <b>M&amp;E BOQ</b></div>' +
         '<div>🔒 <b>XLNT-EL-01 &amp; EL-02:</b> MCC-401 Power, Cable Tray, SCADA &amp; <b>Electrical BOQ</b></div>');
    var mUnlock = vi ? "🔑 Mở khóa / Nhập mã VIP (Xuất đủ 8 tờ + Dự toán BOQ)" : "🔑 Unlock / Enter VIP Key (Full 8 Sheets + Master BOQ)";
    var mPreview = vi ? "📄 Xuất thử Tờ 01 (XLNT-00 · Bìa &amp; Phối cảnh 3D — Miễn phí)" : "📄 Export Free Cover Sheet 01 (XLNT-00 · Cover &amp; 3D View)";

    ov.innerHTML =
      '<div style="width:100%;max-width:450px;background:var(--card,#0b192c);color:var(--fg,#f1f5f9);border:1px solid #f59e0b;border-radius:16px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.5);font-family:system-ui,-apple-system,sans-serif;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
          '<div style="font-size:15px;font-weight:900;color:#fbbf24;">' + mTitle + '</div>' +
          '<button type="button" id="wtDosVipClose" style="border:none;background:transparent;color:var(--muted,#94a3b8);font-size:18px;font-weight:800;cursor:pointer;padding:2px 6px;">✕</button>' +
        '</div>' +
        '<div style="font-size:11.5px;color:var(--muted,#cbd5e1);margin-bottom:10px;line-height:1.45;">' + mSub + '</div>' +
        '<div style="background:rgba(15,39,68,0.55);border:1px solid var(--border,#1e3a5f);border-radius:10px;padding:9px 11px;font-size:11.2px;line-height:1.55;margin-bottom:12px;">' + mList + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          '<button type="button" id="wtDosVipUnlock" style="padding:11px 13px;border-radius:11px;border:1px solid #f59e0b;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#ffffff;font-size:13px;font-weight:900;cursor:pointer;">' + mUnlock + '</button>' +
          '<button type="button" id="wtDosVipPreview" style="padding:10px 13px;border-radius:11px;border:1px solid #0284c7;background:rgba(2,132,199,0.16);color:var(--fg,#f8fafc);font-size:12px;font-weight:800;cursor:pointer;">' + mPreview + '</button>' +
        '</div>' +
        '<div id="wtDosVipStatus" style="margin-top:9px;font-size:11.5px;font-weight:700;color:#38bdf8;min-height:14px;"></div>' +
      '</div>';

    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    ov.querySelector("#wtDosVipClose").addEventListener("click", function () { ov.remove(); });
    ov.querySelector("#wtDosVipUnlock").addEventListener("click", function () {
      ov.remove();
      openVipModal();
    });
    ov.querySelector("#wtDosVipPreview").addEventListener("click", async function () {
      var stEl = ov.querySelector("#wtDosVipStatus");
      if (stEl) stEl.textContent = vi ? "⏳ Đang xuất thử Tờ 01 (XLNT-00 nền trắng)..." : "⏳ Exporting Cover Sheet 01 (XLNT-00)...";
      try {
        var pages = await renderDemoCoverSheetOnly(snap, boq);
        var fname = "WaterTech_BanVe_DEMO_T01_" + stampNow() + ".pdf";
        var res = await savePdfUnified(fname, pages, true);
        if (res && res.ok) {
          var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
          var okTxt = vi
            ? ("✅ Đã tải Tờ 01 dùng thử: " + res.location_label + " (" + kb + " KB)")
            : ("✅ Downloaded Sheet 01 preview: " + res.location_label + " (" + kb + " KB)");
          if (stEl) { stEl.style.color = "#34d399"; stEl.textContent = okTxt; }
          toast(okTxt);
          return;
        }
      } catch (err) {
        if (stEl) { stEl.style.color = "#f87171"; stEl.textContent = U().errPrefix + String(err); }
      }
    });
  }

  async function exportDrawingSetPdf() {
    var vi = getLang() === "vi";
    var isVip = await checkVerifiedVip();
    var snap = getSnapshotSafe();
    var boq = await computeBoqData(snap);
    if (!isVip) {
      showDossierVipGateModal(snap, boq);
      return { ok: false, vipRequired: true };
    }

    toast(vi
      ? "⏳ Đang xuất Lô 8 bản vẽ PDF nền trắng có khung tên + Dự toán từng hệ..."
      : "⏳ Exporting 8-sheet framed CAD PDF package + per-system BOQ...");
    try {
      var pages = await renderAllDossierSheets(snap, boq);
      var fname = "WaterTech_HoSo_BanVe_" + stampNow() + ".pdf";
      var res = await savePdfUnified(fname, pages, true);
      if (res && res.ok) {
        var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
        toast((vi ? "✅ Đã tải Lô 8 bản vẽ PDF: " : "✅ Saved 8-sheet CAD PDF: ") + res.location_label + " (" + kb + " KB)");
        return res;
      }
      return { ok: false };
    } catch (err) {
      toast(U().cadErrPrefix + String(err));
      return null;
    }
  }

  async function runMasterEstimateExport(mode) {
    var vi = getLang() === "vi";
    var isVip = await checkVerifiedVip();
    if (!isVip) {
      openVipModal();
      return {
        ok: false,
        vipRequired: true,
        error: vi
          ? "Cần kích hoạt mã VIP để xuất Dự toán Tổng hợp (PDF/CSV)"
          : "VIP Key required to export Master Cost Estimate (PDF/CSV)"
      };
    }
    var modeName = mode === "pdf" ? "PDF" : (mode === "csv" ? "BOQ CSV" : "PDF + BOQ CSV");
    toast((vi ? "⏳ Đang xuất Dự toán Tổng hợp (" : "⏳ Exporting Master Cost Estimate (") + modeName + ")...");
    try {
      var snap = getSnapshotSafe();
      var boq = await computeBoqData(snap);
      var st = stampNow();
      var pdfName = "WaterTech_DuToan_TongHop_" + st + ".pdf";
      var csvName = "WaterTech_DuToan_BOQ_" + st + ".csv";
      var savedLabels = [];

      if (mode === "pdf" || mode === "both") {
        var pages = renderMasterEstimatePages(snap, boq);
        var resPdf = await savePdfUnified(pdfName, pages, true);
        if (resPdf && resPdf.ok) {
          var kbP = Math.max(1, Math.round((resPdf.bytes || 0) / 1024));
          savedLabels.push("📄 " + resPdf.location_label + " (" + kbP + " KB)");
        }
      }

      if (mode === "csv" || mode === "both") {
        var resCsv = await saveCsvUnified(csvName, snap, boq);
        if (resCsv && resCsv.ok) {
          var kbC = Math.max(1, Math.round((resCsv.bytes || 0) / 1024));
          savedLabels.push("📊 " + resCsv.location_label + " (" + kbC + " KB)");
        }
      }

      var msg = savedLabels.length
        ? ((vi ? "✅ Đã lưu:\n" : "✅ Saved:\n") + savedLabels.join("\n"))
        : (vi
          ? ("✅ Đã dựng Dự toán Tổng hợp (" + fmtVnd(boq.total_capex_vnd) + " VNĐ)")
          : ("✅ Built Master Cost Estimate (~$" + fmtVnd(boq.total_capex_usd) + " USD)"));
      toast(msg.replace(/\n/g, " · "));
      return { ok: true, boq: boq, saved: savedLabels };
    } catch (err) {
      toast(U().estErrPrefix + String(err));
      return { ok: false, error: String(err) };
    }
  }

  async function showMasterEstimatePicker() {
    var existing = document.getElementById("wt-est-picker-modal");
    if (existing) existing.remove();
    var vi = getLang() === "vi";

    var snap = getSnapshotSafe();
    var boq = await computeBoqData(snap);
    var isVip = await checkVerifiedVip();
    var lockTag = isVip ? "" : ' <span style="display:inline-block;padding:1px 6px;border-radius:999px;background:rgba(245,158,11,0.22);border:1px solid #f59e0b;color:#fbbf24;font-size:10px;margin-left:4px;">🔒 VIP</span>';

    var ov = document.createElement("div");
    ov.id = "wt-est-picker-modal";
    ov.style.cssText = [
      "position:fixed;inset:0;z-index:2147483100;",
      "background:rgba(2,8,18,0.72);backdrop-filter:blur(6px);",
      "display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;"
    ].join("");

    var pTitle = vi
      ? (isVip ? "💰 Xuất Dự Toán Tổng Hợp (File Riêng)" : "🔒 Dự Toán Tổng Hợp (PDF &amp; CSV) — VIP")
      : (isVip ? "💰 Export Master Cost Estimate (BOQ)" : "🔒 Master Cost Estimate (PDF &amp; CSV) — VIP");
    var pBasis = vi
      ? ('<b>' + (snap.project_name || "Trạm XLNT") + '</b> · NĐ 10/2021 &amp; TT 12/2021')
      : ('<b>' + (snap.project_name || "WWTP Project") + '</b> · Conceptual CAPEX &amp; BOQ');
    var pCapex = vi
      ? ('TMĐT ước tính: ' + fmtVnd(boq.total_capex_vnd) + ' VNĐ (~' + fmtNum(boq.unit_capex_mvnd_m3, 2) + ' Tr/m³)')
      : ('Est. CAPEX: ~$' + fmtVnd(boq.total_capex_usd) + ' USD (' + fmtVnd(boq.total_capex_vnd) + ' VND)');
    var pOpex = vi
      ? ('OPEX vận hành dự kiến: ~' + fmtVnd(boq.est_opex_vnd_m3) + ' VNĐ/m³')
      : ('Est. OPEX: ~$' + fmtNum((boq.est_opex_vnd_m3 || 0) / 25400, 2) + ' /m³');
    var bPdfT = vi ? "📄 Xuất Dự Toán Tổng Hợp — PDF (Khung tên A3)" : "📄 Export Master Estimate — Framed A3 PDF";
    var bPdfD = vi
      ? "2 tờ trình Chủ đầu tư: Tổng mức đầu tư (G_XD, G_TB, QLDA, TV, Dự phòng) + Tóm tắt 3 hệ"
      : "2 executive sheets: Total CAPEX summary (Civil, M&amp;E, Engineering, Contingency) + 3-discipline breakdown";
    var bCsvT = vi ? "📊 Xuất Bảng Khối Lượng BOQ — CSV / Excel (TT 12/2021)" : "📊 Export Detailed BOQ Sheet — CSV / Excel";
    var bCsvD = vi
      ? "Đủ mã hiệu định mức AB/AF/AK + diễn giải công thức khối lượng để mở bằng Excel hoặc nhập phần mềm dự toán"
      : "Full Civil, M&amp;E &amp; Electrical itemized quantities, formula takeoffs &amp; unit rates ready for Excel";
    var bBothT = vi ? "📦 Xuất Trọn Bộ Cả 2 (PDF + CSV / Excel)" : "📦 Export Complete Bundle (PDF + BOQ CSV)";
    var bBothD = U().bundleD;
    var bUnlock = vi ? "🔑 Mở khóa / Nhập mã VIP để tải Dự toán PDF &amp; CSV" : "🔑 Unlock / Enter VIP Key to Download BOQ PDF &amp; CSV";

    ov.innerHTML =
      '<div style="width:100%;max-width:445px;background:var(--card,#0b192c);color:var(--fg,#f1f5f9);border:1px solid ' + (isVip ? 'var(--border-hi,#2b547c)' : '#f59e0b') + ';border-radius:16px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.45);font-family:system-ui,-apple-system,sans-serif;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
          '<div style="font-size:15px;font-weight:900;color:var(--fg,#f8fafc);">' + pTitle + '</div>' +
          '<button type="button" id="wtEstClose" style="border:none;background:transparent;color:var(--muted,#94a3b8);font-size:18px;font-weight:800;cursor:pointer;padding:2px 6px;">✕</button>' +
        '</div>' +
        '<div style="background:rgba(15,39,68,0.55);border:1px solid var(--border,#1e3a5f);border-radius:10px;padding:9px 11px;margin-bottom:11px;font-size:11.5px;line-height:1.45;">' +
          '<div style="color:var(--muted,#cbd5e1);">' + pBasis + '</div>' +
          '<div style="margin-top:4px;font-family:\'JetBrains Mono\',monospace;font-weight:900;font-size:13px;color:#fbbf24;">' + pCapex + '</div>' +
          '<div style="font-size:10.5px;color:#7dd3fc;margin-top:2px;">' + pOpex + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;opacity:' + (isVip ? '1' : '0.88') + ';">' +
          '<button type="button" data-est-mode="pdf" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #0284c7;background:linear-gradient(135deg,rgba(2,132,199,0.22),rgba(14,165,233,0.12));color:var(--fg,#f8fafc);cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + bPdfT + lockTag + '</div>' +
            '<div style="font-size:11px;opacity:0.82;margin-top:2px;">' + bPdfD + '</div>' +
          '</button>' +
          '<button type="button" data-est-mode="csv" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #10b981;background:linear-gradient(135deg,rgba(16,185,129,0.22),rgba(5,150,105,0.12));color:var(--fg,#f8fafc);cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + bCsvT + lockTag + '</div>' +
            '<div style="font-size:11px;opacity:0.82;margin-top:2px;">' + bCsvD + '</div>' +
          '</button>' +
          '<button type="button" data-est-mode="both" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #f59e0b;background:linear-gradient(135deg,#d97706,#ea580c);color:#ffffff;cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + bBothT + (isVip ? "" : " 🔒") + '</div>' +
            '<div style="font-size:11px;opacity:0.92;margin-top:2px;">' + bBothD + '</div>' +
          '</button>' +
        '</div>' +
        (!isVip
          ? '<button type="button" id="wtEstUnlockBtn" style="width:100%;margin-top:10px;padding:11px 13px;border-radius:11px;border:1px solid #fbbf24;background:linear-gradient(135deg,#f59e0b,#d97706);color:#1f1302;font-size:13px;font-weight:900;cursor:pointer;">' + bUnlock + '</button>'
          : '') +
        '<div id="wtEstStatus" style="margin-top:10px;font-size:11.5px;font-weight:700;color:#38bdf8;white-space:pre-line;min-height:16px;"></div>' +
      '</div>';

    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    ov.querySelector("#wtEstClose").addEventListener("click", function () { ov.remove(); });
    var unlockBtn = ov.querySelector("#wtEstUnlockBtn");
    if (unlockBtn) {
      unlockBtn.addEventListener("click", function () {
        ov.remove();
        openVipModal();
      });
    }

    ov.querySelectorAll("[data-est-mode]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        if (!isVip) {
          ov.remove();
          openVipModal();
          return;
        }
        var mode = btn.getAttribute("data-est-mode");
        var stEl = ov.querySelector("#wtEstStatus");
        if (stEl) stEl.textContent = vi ? "⏳ Đang xuất file vào Download/WaterTech/..." : "⏳ Exporting files...";
        var res = await runMasterEstimateExport(mode);
        if (stEl) {
          if (res && res.ok) {
            stEl.style.color = "#34d399";
            stEl.textContent = (vi ? "✅ Hoàn tất!\n" : "✅ Complete!\n") + (res.saved || []).join("\n");
          } else {
            stEl.style.color = "#f87171";
            stEl.textContent = U().errPrefix + ((res && res.error) || (vi ? "không xác định" : "unknown"));
          }
        }
      });
    });
  }

  function exportMasterEstimate(directMode) {
    if (directMode === "pdf" || directMode === "csv" || directMode === "both") {
      return runMasterEstimateExport(directMode);
    }
    return showMasterEstimatePicker();
  }

  // Keep Studio Bar & #controls VIP badges synced live when user enters/revokes a VIP key
  function bindVipBadgeSync() {
    syncVipExportBadges();
    window.addEventListener("watertech:vipchange", syncVipExportBadges);
    window.addEventListener("watertech:langchange", syncVipExportBadges);
    var badge = document.getElementById("vipModeBadge");
    if (badge && typeof MutationObserver !== "undefined") {
      new MutationObserver(syncVipExportBadges).observe(badge, { attributes: true, attributeFilter: ["class"] });
    }
    setTimeout(syncVipExportBadges, 700);
    setTimeout(syncVipExportBadges, 1800);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindVipBadgeSync, { once: true });
  } else {
    bindVipBadgeSync();
  }

  window.WaterTechDossier = {
    exportDrawingSetPdf: exportDrawingSetPdf,
    exportMasterEstimate: exportMasterEstimate,
    runMasterEstimateExport: runMasterEstimateExport,
    showMasterEstimatePicker: showMasterEstimatePicker,
    syncVipExportBadges: syncVipExportBadges,
    isVipSync: isVipSync,
    buildPdfBlobFromJpegs: buildPdfBlobFromJpegs,
    // Playwright visual inspection helpers
    renderAllDossierSheetsTest: async function () {
      var snap = getSnapshotSafe();
      var boq = await computeBoqData(snap);
      return renderAllDossierSheets(snap, boq);
    },
    renderMasterEstimateTest: async function () {
      var snap = getSnapshotSafe();
      var boq = await computeBoqData(snap);
      return { boq: boq, pages: renderMasterEstimatePages(snap, boq) };
    }
  };
})();
