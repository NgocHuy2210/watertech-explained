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

    var oem = (window.WaterTechEquipCatalog && typeof window.WaterTechEquipCatalog.selectPlantEquipment === "function")
      ? window.WaterTechEquipCatalog.selectPlantEquipment(req)
      : null;

    var sc = Math.max(0.32, Math.min(8.0, Math.pow(qDay / 500, 0.62)));
    var pumpKw = Math.max(1.5, qPeakH * 12 / 367 / 0.58);
    var airM3 = Math.max(1.2, qDay * 0.0155);
    var blowerKw = Math.max(2.2, airM3 * 1.45);
    var diffQty = Math.ceil(Math.max(18, Math.min(650, qDay * 0.24)));
    var bioVol = qDay * 0.30;
    var odorM3h = Math.round(Math.max(1200, Math.min(18000, L * B * 1.8 * 6)));
    var pipeM = Math.max(45, outerP * 2.4 + innerLen * 1.8);

    var meItems, elecItems, meRef, elRef, tierLabelVi;
    if (oem && oem.items) {
      var oi = oem.items;
      tierLabelVi = oem.tierMeta ? oem.tierMeta.t_vi : "Tiêu chuẩn KCN";
      meRef = "Gói " + tierLabelVi + " · Catalog 50 Hz (tham khảo TKCS)";
      elRef = "TCVN 9206 · " + oi.mcc_vfd.model.brand + " & " + oi.ica_instrumentation.model.brand;
      var bioRow = oi.bio_media_mbr.sub === "MBR"
        ? mk("2.5", "TB.MBR-04", "Module màng lọc MBR — " + oi.bio_media_mbr.model.brand + " " + oi.bio_media_mbr.model.model + " (" + oi.bio_media_mbr.model.o_vi + ")", "module", oi.bio_media_mbr.duty_str, oi.bio_media_mbr.qty, oi.bio_media_mbr.unit_price_vnd, "Kèm giàn thổi khí rửa màng & CIP")
        : mk("2.5", "TB.MBBR-K3", "Giá thể vi sinh MBBR — " + oi.bio_media_mbr.model.brand + " " + oi.bio_media_mbr.model.model + " (" + oi.bio_media_mbr.model.o_vi + ")", "m3", oi.bio_media_mbr.duty_str, oi.bio_media_mbr.qty, oi.bio_media_mbr.unit_price_vnd, "SSA >= 500 m2/m3 + lưới Inox 6mm");
      meItems = [
        mk("2.1", "TB.SCR-01", "Tách rác tinh — " + oi.fine_screen.model.brand + " " + oi.fine_screen.model.model + " (" + oi.fine_screen.model.o_vi + ")", "bộ", oi.fine_screen.duty_str, oi.fine_screen.qty, oi.fine_screen.unit_price_vnd, oi.fine_screen.model.dims + "mm · " + oi.fine_screen.model.kw + "kW"),
        mk("2.2", "TB.BOM-DH", "Bơm chìm điều hòa — " + oi.submersible_pump.model.brand + " " + oi.submersible_pump.model.model + " (" + oi.submersible_pump.model.o_vi + ")", "bơm", oi.submersible_pump.duty_str, oi.submersible_pump.qty, oi.submersible_pump.unit_price_vnd, "Khớp nối nhanh + thanh trượt Inox"),
        mk("2.3", "TB.TK-01", "Máy thổi khí Roots — " + oi.roots_blower.model.brand + " " + oi.roots_blower.model.model + " (" + oi.roots_blower.model.o_vi + ")", "máy", oi.roots_blower.duty_str, oi.roots_blower.qty, oi.roots_blower.unit_price_vnd, "Giảm thanh hút/đẩy + van an toàn"),
        mk("2.4", "TB.DIAKHI", "Đĩa phân phối khí tinh — " + oi.diffuser.model.brand + " " + oi.diffuser.model.model + " (" + oi.diffuser.model.o_vi + ")", "đĩa", oi.diffuser.duty_str, oi.diffuser.qty, oi.diffuser.unit_price_vnd, "Màng EPDM + giàn ống nhánh Inox"),
        bioRow,
        mk("2.6", "TB.KHUAY-MX", "Máy khuấy chìm Anoxic/EQ — " + oi.submersible_mixer.model.brand + " " + oi.submersible_mixer.model.model + " (" + oi.submersible_mixer.model.o_vi + ")", "máy", oi.submersible_mixer.duty_str, oi.submersible_mixer.qty, oi.submersible_mixer.unit_price_vnd, "Kèm thanh dẫn hướng & cẩu nâng"),
        mk("2.7", "TB.BOM-BUN", "Bơm bùn RAS/WAS — " + oi.sludge_pump.model.brand + " " + oi.sludge_pump.model.model + " (" + oi.sludge_pump.model.o_vi + ")", "bơm", oi.sludge_pump.duty_str, oi.sludge_pump.qty, oi.sludge_pump.unit_price_vnd, "Cánh Vortex/Cutter chống nghẹt"),
        mk("2.8", "TB.OC-101", "Hệ khử mùi OC-101 — " + oi.odor_control.model.brand + " " + oi.odor_control.model.model, "hệ", oi.odor_control.duty_str, 1, oi.odor_control.unit_price_vnd, "Vỏ FRP chống H2S/NH3 + quạt PP"),
        mk("2.9", "TB.CH-201", "Cụm châm Clorin & Hóa chất — 4× " + oi.dosing_pump.model.brand + " " + oi.dosing_pump.model.model + " (" + oi.dosing_pump.model.o_vi + ")", "hệ", oi.dosing_pump.duty_str, 1, oi.dosing_pump.total_vnd, "2 bồn PE + khay chống tràn + van"),
        mk("2.10", "TB.SD-301", "Máy ép bùn trục vít — " + oi.sludge_dewatering.model.brand + " " + oi.sludge_dewatering.model.model + " (" + oi.sludge_dewatering.model.o_vi + ")", "hệ", oi.sludge_dewatering.duty_str, oi.sludge_dewatering.qty, oi.sludge_dewatering.unit_price_vnd, oi.sludge_dewatering.model.dims + "mm + Polymer"),
        mk("2.11", "TB.ONG-BL201", "Hệ thống đường ống công nghệ (uPVC PN10, Inox 304 tuyến khí BL-201), van", "md", "2.4*P + 1.8*Vach = " + pipeM.toFixed(1) + " md", pipeM, 1150000, "Van khóa, van 1 chiều, giá đỡ")
      ];

      blowerKw = oi.roots_blower.model.kw || blowerKw;
      pumpKw = oi.submersible_pump.model.kw || pumpKw;
      var pKwOem = Math.max(12, blowerKw * oi.roots_blower.qty + pumpKw * oi.submersible_pump.qty + oi.sludge_pump.model.kw * oi.sludge_pump.qty + 6.5);
      var vfdQtyOem = oi.mcc_vfd.vfd_qty || (qDay >= 800 ? 4 : 2);
      var cabMOem = Math.max(60, outerP * 2.2 + houseM2 * 1.5);
      elecItems = [
        mk("3.1", "EL.MCC-401", "Tủ điện MCC-401 + PLC/HMI — " + oi.mcc_vfd.model.brand + " " + oi.mcc_vfd.model.model, "tủ", "P_lđ ~ " + pKwOem.toFixed(1) + " kW, 3P-380V, IP54", 1, oi.mcc_vfd.unit_price_vnd, oi.mcc_vfd.model.o_vi + " · Auto/Manual"),
        mk("3.2", "EL.VFD-01", "Biến tần VFD — " + oi.mcc_vfd.model.brand + " (cho BL-201 & bơm chính)", "bộ", vfdQtyOem + " biến tần ~" + blowerKw.toFixed(1) + "kW", vfdQtyOem, oi.mcc_vfd.vfd_unit_price, "Tiết kiệm 18-25% điện năng"),
        mk("3.3", "EL.CAP-MANG", "Cáp động lực Cu/XLPE/PVC, cáp tín hiệu & máng cáp mạ kẽm", "md", "Tuyến máng cáp đỉnh bể = " + cabMOem.toFixed(1) + " md", cabMOem, 420000, "Ống ruột gà lõi thép chống thấm"),
        mk("3.4", "EL.ICA-01", "Cảm biến đo lường ICA — " + oi.ica_instrumentation.model.brand + " " + oi.ica_instrumentation.model.model, "bộ", oi.ica_instrumentation.duty_str, 1, oi.ica_instrumentation.unit_price_vnd, oi.ica_instrumentation.model.o_vi + " · 4-20mA/Modbus"),
        mk("3.5", "EL.TD-CHAYTHU", "Tiếp địa an toàn (R<=4 Ohm), chiếu sáng, lắp đặt & nuôi cấy vi sinh", "gói", "Chạy thử 72h & kiểm định " + (req.standard_label || "QCVN"), 1, 68000000 * Math.pow(sc, 0.65), "Hồ sơ hoàn công + O&M")
      ];
    } else {
      tierLabelVi = "Tiêu chuẩn KCN";
      meRef = "Dự phòng N+1 · Gồm OC-101 Khử mùi & CH-201 Châm Clorin";
      elRef = "TCVN 9206 · PLC/HMI + VFD + Cảm biến DO/pH/LT/FT";
      var bioItem = bio === "MBR"
        ? mk("2.5", "TB.MBR-04", "Module màng lọc MBR sợi rỗng PVDF 0.04 µm + bơm hút N+1 & CIP", "m2", "Flux=18 LMH -> " + Math.round(qDay * 1000 / 432) + " m2 màng", Math.max(25, qDay * 1000 / 432), 1350000, "Kèm bơm hút chân không & CIP")
        : mk("2.5", "TB.MBBR-K3", "Giá thể vi sinh di động HDPE (MBBR, 40% V bể) + lưới chắn Inox", "m3", "40% x V_bio(" + bioVol.toFixed(0) + " m3)", Math.max(8, bioVol * 0.4), 3850000, "SSA >= 500 m2/m3, lưới khe 6mm");
      meItems = [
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
      var pKw = Math.max(12, blowerKw * 2 + pumpKw * 2 + 6.5);
      var vfdQty = qDay >= 800 ? 4 : 2;
      var cabM = Math.max(60, outerP * 2.2 + houseM2 * 1.5);
      elecItems = [
        mk("3.1", "EL.MCC-401", "Tủ điện động lực & điều khiển MCC-401 + PLC S7-1200 + HMI 10\"", "tủ", "P_lđ ~ " + pKw.toFixed(1) + " kW, 3P-380V, IP54", 1, 115000000 * Math.pow(sc, 0.55), "Schneider/LS, Auto/Manual"),
        mk("3.2", "EL.VFD-01", "Biến tần VFD tiết kiệm điện cho máy thổi khí & bơm chính", "bộ", vfdQty + " biến tần ~" + blowerKw.toFixed(1) + "kW", vfdQty, 22000000 * Math.pow(sc, 0.55), "Tiết kiệm 18-25% điện năng"),
        mk("3.3", "EL.CAP-MANG", "Cáp động lực Cu/XLPE/PVC, cáp tín hiệu & máng cáp mạ kẽm", "md", "Tuyến máng cáp đỉnh bể = " + cabM.toFixed(1) + " md", cabM, 420000, "Ống ruột gà lõi thép chống thấm"),
        mk("3.4", "EL.ICA-01", "Bộ cảm biến tự động hóa ICA (DO, pH, siêu âm LT, lưu lượng FT)", "bộ", "1 DO + 1 pH + 3 LT + 1 FT đầu ra", 1, 92000000 * Math.pow(sc, 0.35), "4-20mA / Modbus RTU về PLC"),
        mk("3.5", "EL.TD-CHAYTHU", "Tiếp địa an toàn (R<=4 Ohm), chiếu sáng, lắp đặt & nuôi cấy vi sinh", "gói", "Chạy thử 72h & kiểm định " + (req.standard_label || "QCVN"), 1, 68000000 * Math.pow(sc, 0.65), "Hồ sơ hoàn công + O&M")
      ];
    }
    var meSub = meItems.reduce(function (a, x) { return a + x.total_vnd; }, 0);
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
      basis_summary: "Q = " + qDay.toFixed(0) + " m³/ngày · " + bio + " · " + (req.standard_label || "QCVN") + " · Gói TB: " + tierLabelVi,
      oem: oem,
      civil: { id: "XD", title: "HỆ 1: XÂY DỰNG & KẾT CẤU BỂ BTCT", standard_ref: "Định mức TT 12/2021/TT-BXD · BTCT Chống thấm B8 M300", items: civilItems, subtotal_vnd: civilSub },
      me: { id: "CD", title: "HỆ 2: CÔNG NGHỆ, CƠ ĐIỆN, ĐƯỜNG ỐNG & PHỤ TRỢ (KHỬ MÙI + CLORIN)", standard_ref: meRef, items: meItems, subtotal_vnd: meSub },
      elec: { id: "EL", title: "HỆ 3: ĐIỆN ĐỘNG LỰC, TỦ MCC & TỰ ĐỘNG HÓA (SCADA/ICA)", standard_ref: elRef, items: elecItems, subtotal_vnd: elecSub },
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
    // Always use JS OEM Catalog BOQ when WaterTechEquipCatalog is loaded so 3 origin tiers & model overrides apply identically on Web + Android OTA
    if (window.WaterTechEquipCatalog && typeof window.WaterTechEquipCatalog.selectPlantEquipment === "function") {
      return computeBoqJsFallback(snap);
    }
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

  /* ── Zero-Dependency SVG Vector Canvas2D Shim (100% Vector Lines + 6-Language Unicode Text -> Print/Save PDF A3-A1!) ── */
  var _renderVectorSvgMode = false;
  var _measureCtx = null;
  function getMeasureCtx() {
    if (_measureCtx) return _measureCtx;
    var mc = document.createElement("canvas");
    mc.dataset.wtThemeNative = "1";
    mc.width = 4; mc.height = 4;
    _measureCtx = mc.getContext("2d");
    return _measureCtx;
  }

  function escSvg(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseSvgFont(fontStr) {
    var f = String(fontStr || '600 12px system-ui, sans-serif').trim();
    var mSize = f.match(/(\d+(?:\.\d+)?)px/);
    var size = mSize ? mSize[1] : "12";
    var mWeight = f.match(/\b(bold|normal|[1-9]00)\b/i);
    var weight = mWeight ? mWeight[1] : "400";
    var rawFam = f.replace(/\b(italic|oblique|normal|bold|[1-9]00)\b/gi, "").replace(/\d+(?:\.\d+)?px(?:\/[\d.]+(?:px)?)?/i, "").trim();
    // Use universal OS system fonts identical in parent measureText() and offline print iframe
    // (avoids Inter/JetBrains webfont-vs-DejaVu width mismatch & broken Vietnamese diacritics)
    var isMono = /mono|jetbrains|consolas|courier/i.test(rawFam);
    var fam = isMono
      ? '"Consolas", "Liberation Mono", "Roboto Mono", "SFMono-Regular", monospace'
      : '"Segoe UI", "Roboto", "Liberation Sans", "Helvetica Neue", Arial, sans-serif';
    return { size: size, weight: weight, family: fam };
  }

  function createSvgVectorCtx(w, h) {
    var els = [];
    var st = {
      fillStyle: "#000000",
      strokeStyle: "#000000",
      lineWidth: 1,
      font: '600 12px "Inter", system-ui, sans-serif',
      textAlign: "left",
      textBaseline: "alphabetic",
      dash: [],
      tf: ""
    };
    var stack = [];
    var pathParts = [];
    var hasPathPt = false;

    function nf(v) { return Number(v || 0).toFixed(2).replace(/\.00$/, ""); }
    function tfAttr() { return st.tf ? (' transform="' + st.tf.trim() + '"') : ""; }
    function dashAttr() { return (st.dash && st.dash.length) ? (' stroke-dasharray="' + st.dash.join(",") + '"') : ""; }

    var ctx = {
      get fillStyle() { return st.fillStyle; },
      set fillStyle(v) { st.fillStyle = String(v || "#000000"); },
      get strokeStyle() { return st.strokeStyle; },
      set strokeStyle(v) { st.strokeStyle = String(v || "#000000"); },
      get lineWidth() { return st.lineWidth; },
      set lineWidth(v) { st.lineWidth = Number(v) || 1; },
      get font() { return st.font; },
      set font(v) { st.font = String(v || st.font); },
      get textAlign() { return st.textAlign; },
      set textAlign(v) { st.textAlign = String(v || "left"); },
      get textBaseline() { return st.textBaseline; },
      set textBaseline(v) { st.textBaseline = String(v || "alphabetic"); },

      save: function () {
        stack.push({
          fillStyle: st.fillStyle,
          strokeStyle: st.strokeStyle,
          lineWidth: st.lineWidth,
          font: st.font,
          textAlign: st.textAlign,
          textBaseline: st.textBaseline,
          dash: st.dash.slice(),
          tf: st.tf
        });
      },
      restore: function () {
        if (stack.length) st = stack.pop();
      },
      translate: function (x, y) {
        st.tf += " translate(" + nf(x) + " " + nf(y) + ")";
      },
      rotate: function (rad) {
        st.tf += " rotate(" + nf((rad || 0) * 180 / Math.PI) + ")";
      },
      setLineDash: function (arr) {
        st.dash = Array.isArray(arr) ? arr.slice() : [];
      },
      fillRect: function (x, y, rw, rh) {
        if (rw <= 0 || rh <= 0) return;
        els.push('<rect x="' + nf(x) + '" y="' + nf(y) + '" width="' + nf(rw) + '" height="' + nf(rh) + '" fill="' + escSvg(st.fillStyle) + '"' + tfAttr() + '/>');
      },
      strokeRect: function (x, y, rw, rh) {
        if (rw <= 0 || rh <= 0) return;
        els.push('<rect x="' + nf(x) + '" y="' + nf(y) + '" width="' + nf(rw) + '" height="' + nf(rh) + '" fill="none" stroke="' + escSvg(st.strokeStyle) + '" stroke-width="' + nf(st.lineWidth) + '"' + dashAttr() + tfAttr() + '/>');
      },
      beginPath: function () {
        pathParts = [];
        hasPathPt = false;
      },
      moveTo: function (x, y) {
        pathParts.push("M" + nf(x) + " " + nf(y));
        hasPathPt = true;
      },
      lineTo: function (x, y) {
        pathParts.push((hasPathPt ? "L" : "M") + nf(x) + " " + nf(y));
        hasPathPt = true;
      },
      closePath: function () {
        pathParts.push("Z");
      },
      arc: function (cx, cy, r, sAng, eAng, ccw) {
        var rr = Math.max(0.01, Number(r) || 0.01);
        var span = Math.abs((eAng || 0) - (sAng || 0));
        if (span >= Math.PI * 1.999) {
          pathParts.push(
            "M" + nf(cx + rr) + " " + nf(cy) +
            " A" + nf(rr) + " " + nf(rr) + " 0 1 1 " + nf(cx - rr) + " " + nf(cy) +
            " A" + nf(rr) + " " + nf(rr) + " 0 1 1 " + nf(cx + rr) + " " + nf(cy) + " Z"
          );
          hasPathPt = true;
          return;
        }
        var sx = cx + Math.cos(sAng) * rr;
        var sy = cy + Math.sin(sAng) * rr;
        var ex = cx + Math.cos(eAng) * rr;
        var ey = cy + Math.sin(eAng) * rr;
        var largeArc = span > Math.PI ? 1 : 0;
        var sweep = ccw ? 0 : 1;
        pathParts.push((hasPathPt ? "L" : "M") + nf(sx) + " " + nf(sy) + " A" + nf(rr) + " " + nf(rr) + " 0 " + largeArc + " " + sweep + " " + nf(ex) + " " + nf(ey));
        hasPathPt = true;
      },
      fill: function () {
        if (!pathParts.length) return;
        els.push('<path d="' + pathParts.join(" ") + '" fill="' + escSvg(st.fillStyle) + '" stroke="none"' + tfAttr() + '/>');
      },
      stroke: function () {
        if (!pathParts.length) return;
        els.push('<path d="' + pathParts.join(" ") + '" fill="none" stroke="' + escSvg(st.strokeStyle) + '" stroke-width="' + nf(st.lineWidth) + '" stroke-linecap="round" stroke-linejoin="round"' + dashAttr() + tfAttr() + '/>');
      },
      measureText: function (text) {
        var mc = getMeasureCtx();
        var pf = parseSvgFont(st.font);
        mc.font = pf.weight + " " + pf.size + "px " + pf.family;
        var m = mc.measureText(String(text == null ? "" : text));
        // +6% safety margin for cross-OS PDF font kerning parity
        return { width: (m && m.width ? m.width : 0) * 1.06 };
      },
      fillText: function (text, x, y, maxWidth) {
        var txt = String(text == null ? "" : text);
        if (!txt) return;
        var pf = parseSvgFont(st.font);
        var anchorMap = { center: "middle", right: "end", end: "end", left: "start", start: "start" };
        var baseMap = { middle: "central", top: "text-before-edge", hanging: "hanging", bottom: "text-after-edge", alphabetic: "alphabetic" };
        var anchor = anchorMap[st.textAlign] || "start";
        var base = baseMap[st.textBaseline] || "alphabetic";
        var lenAttr = "";
        if (maxWidth && maxWidth > 0) {
          var mw = ctx.measureText(txt).width;
          if (mw > maxWidth) {
            lenAttr = ' textLength="' + nf(maxWidth) + '" lengthAdjust="spacingAndGlyphs"';
          }
        }
        els.push(
          '<text x="' + nf(x) + '" y="' + nf(y) + '" fill="' + escSvg(st.fillStyle) +
          '" font-family="' + escSvg(pf.family) + '" font-size="' + pf.size + '" font-weight="' + pf.weight +
          '" text-anchor="' + anchor + '" dominant-baseline="' + base + '"' + lenAttr + tfAttr() + '>' +
          escSvg(txt) + '</text>'
        );
      },
      drawImage: function (img, x, y, dw, dh) {
        if (!img || !img.src) return;
        els.push('<image href="' + escSvg(img.src) + '" x="' + nf(x) + '" y="' + nf(y) + '" width="' + nf(dw) + '" height="' + nf(dh) + '" preserveAspectRatio="none"' + tfAttr() + '/>');
      },
      toSvgString: function () {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + els.join("") + '</svg>';
      }
    };
    return ctx;
  }

  function buildVectorPrintHtml(docTitle, svgSheets) {
    var safeTitle = escSvg(docTitle || "WaterTech_HoSo_BanVe_Vector");
    var body = (svgSheets || []).map(function (svg) {
      return '<section class="wt-print-sheet">' + svg + '</section>';
    }).join("\n");
    return '<!doctype html><html><head><meta charset="utf-8"/><title>' + safeTitle + '</title>' +
      '<style>' +
      '@page{size:A3 landscape;margin:0;}' +
      '*{box-sizing:border-box;margin:0;padding:0;}' +
      'html,body{background:#ffffff;-webkit-print-color-adjust:exact;print-color-adjust:exact;font-family:"Inter","Roboto","Segoe UI",system-ui,sans-serif;}' +
      '.wt-print-sheet{width:420mm;height:297mm;page-break-after:always;break-after:page;background:#ffffff;overflow:hidden;display:flex;align-items:center;justify-content:center;}' +
      '.wt-print-sheet:last-child{page-break-after:auto;break-after:auto;}' +
      '.wt-print-sheet svg{width:100%;height:100%;display:block;}' +
      '@media screen{body{background:#e2e8f0;padding:16px;display:flex;flex-direction:column;gap:16px;align-items:center;}.wt-print-sheet{width:min(100%,1180px);height:auto;aspect-ratio:1754/1240;box-shadow:0 8px 28px rgba(15,23,42,0.18);}}' +
      '</style></head><body>' + body + '</body></html>';
  }

  function triggerVectorPrintPdf(docTitle, svgSheets) {
    var html = buildVectorPrintHtml(docTitle, svgSheets);
    var old = document.getElementById("wt-vector-print-iframe");
    if (old) old.remove();
    var ifr = document.createElement("iframe");
    ifr.id = "wt-vector-print-iframe";
    ifr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;";
    document.body.appendChild(ifr);

    return new Promise(function (resolve) {
      var done = false;
      function finish(ok) {
        if (done) return;
        done = true;
        resolve({ ok: Boolean(ok), location_label: docTitle + ".pdf (Print → Save as PDF)", bytes: html.length });
      }
      try {
        var doc = ifr.contentWindow && ifr.contentWindow.document;
        if (!doc) { finish(false); return; }
        doc.open();
        doc.write(html);
        doc.close();

        // Wait briefly for embedded 3D JPEG thumbnails to decode, then invoke native Vector PDF Print Dialog!
        setTimeout(function () {
          try {
            ifr.contentWindow.focus();
            ifr.contentWindow.print();
            finish(true);
          } catch (_) {
            // Popup fallback if iframe print is blocked
            var w = window.open("", "_blank");
            if (w && w.document) {
              w.document.open(); w.document.write(html); w.document.close();
              setTimeout(function () { try { w.focus(); w.print(); } catch (__) {} }, 350);
              finish(true);
            } else {
              finish(false);
            }
          }
          setTimeout(function () { try { ifr.remove(); } catch (_) {} }, 90000);
        }, 280);
      } catch (_) {
        finish(false);
      }
    });
  }

  /* ── Authentic Vietnamese Project CAD Drawing Frame (Khung bản vẽ dự án TCVN 7285:2003 — 100% Pure White Paper!) ── */
  function createFramedSheet(meta) {
    var c = null;
    var ctx = null;
    if (_renderVectorSvgMode) {
      ctx = createSvgVectorCtx(W, H);
      c = { toDataURL: function () { return ctx.toSvgString(); } };
    } else {
      c = document.createElement("canvas");
      c.dataset.wtThemeNative = "1"; // CRITICAL: Bypass theme.js dark-mode canvas color inversion!
      c.width = W;
      c.height = H;
      ctx = c.getContext("2d");
    }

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

    // Top-left discipline header bar inside frame (Clean White-Paper A1/A3 Plot Style — Zero dark toner waste!)
    var hdrH = 44;
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(leftM + 2, inM + 2, W - leftM - inM - 4, hdrH);
    ctx.fillStyle = meta.accentBg || "#0f2744";
    ctx.fillRect(leftM + 2, inM + 2, 7, hdrH);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(leftM + 2, inM + 2 + hdrH);
    ctx.lineTo(W - inM - 2, inM + 2 + hdrH);
    ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.font = '900 16.5px "Inter", "Roboto", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText(meta.sheetHeader || meta.title, leftM + 18, inM + 2 + hdrH * 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = "#0369a1";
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

    // Left brand/consultant stamp strip (Clean print-ready light style)
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(tbX + 1, tbY + 1, 110, 32);
    ctx.fillStyle = "#0369a1";
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("WATERTECH", tbX + 56, tbY + 13);
    ctx.fillStyle = "#334155";
    ctx.font = '800 8.5px "Inter", system-ui, sans-serif';
    ctx.fillText("CAD STUDIO", tbX + 56, tbY + 25);

    ctx.fillStyle = "#334155";
    ctx.font = '800 9.5px "Inter", system-ui, sans-serif';
    ctx.fillText("HẠNG MỤC", tbX + 56, r1 + 17);
    ctx.fillText("TÊN BẢN VẼ", tbX + 56, r2 + 21);

    ctx.textAlign = "left";
    ctx.fillStyle = "#0f172a";
    ctx.font = '800 12px "Inter", system-ui, sans-serif';
    ctx.fillText("DỰ ÁN: " + (meta.projectName || "TRẠM XLNT"), cLeft + 10, tbY + 18, tbW - 134);

    ctx.fillStyle = "#0369a1";
    ctx.font = '800 11px "Inter", system-ui, sans-serif';
    ctx.fillText(meta.systemName || "HỆ THỐNG XỬ LÝ NƯỚC THẢI", cLeft + 10, r1 + 17, tbW - 134);

    ctx.fillStyle = "#0f172a";
    ctx.font = '900 13px "Inter", system-ui, sans-serif';
    var tLines = wrapLines(ctx, meta.title || "", tbW - 136, 2);
    tLines.forEach(function (ln, li) {
      ctx.fillText(ln, cLeft + 10, r2 + (tLines.length === 1 ? 21 : 13 + li * 16), tbW - 134);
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

    // 3. Locked RC Base Geometry (Monolith Block OR Detached Industrial Master Plan with Circular Tanks, 4m Roads & Greenbelt!)
    var isDet = snap.layout_mode === "detached";
    var tanks = snap.tanks || [];
    var isBaseFaint = (mode === "me" || mode === "elec");

    if (isDet) {
      // Green campus backdrop + perimeter fence + concrete internal roads + trees + detached buildings
      ctx.save();
      ctx.fillStyle = isBaseFaint ? "#f8fafc" : "#f0fdf4";
      ctx.fillRect(px(-L * 0.5), py(-B * 0.5), L * sc, B * sc);
      ctx.strokeStyle = isBaseFaint ? "#86efac" : "#15803d";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(px(-L * 0.5), py(-B * 0.5), L * sc, B * sc);
      (snap.roads || []).forEach(function (rd) {
        var rx = px(rd.cx - rd.w * 0.5), ry = py(rd.cz - rd.h * 0.5);
        ctx.fillStyle = isBaseFaint ? "#f1f5f9" : "#e2e8f0";
        ctx.fillRect(rx, ry, rd.w * sc, rd.h * sc);
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(rx, ry, rd.w * sc, rd.h * sc);
      });
      (snap.trees || []).forEach(function (tr) {
        ctx.fillStyle = isBaseFaint ? "#dcfce7" : "#bbf7d0";
        ctx.strokeStyle = "#16a34a";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(px(tr.cx), py(tr.cz), Math.max(3, 1.0 * sc), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      (snap.auxBuildings || []).forEach(function (bld) {
        var bx = px(bld.cx - bld.w * 0.5), by = py(bld.cz - bld.h * 0.5), bw = bld.w * sc, bh = bld.h * sc;
        ctx.fillStyle = bld.kind === "pond" ? "#ccfbf1" : (isBaseFaint ? "#f1f5f9" : "#e2e8f0");
        ctx.strokeStyle = bld.kind === "pond" ? "#0d9488" : "#334155";
        ctx.lineWidth = 1.2;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);
        ctx.fillStyle = isBaseFaint ? "#64748b" : "#0f172a";
        ctx.font = '800 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(bld.code || "", bx + bw * 0.5, by + bh * 0.5);
      });
      ctx.restore();
      ctx.textAlign = "left";
    }

    tanks.forEach(function (tk) {
      var x0 = px(tk.cx - tk.l_outer * 0.5);
      var y0 = py(tk.cz - tk.b_outer * 0.5);
      var rw = tk.l_outer * sc;
      var rh = tk.b_outer * sc;
      var tPx = Math.max(2.5, t * sc);
      var isCirc = tk.shape === "circle";

      if (isCirc) {
        var ccx = px(tk.cx), ccy = py(tk.cz);
        var rOutPx = Math.max(8, Math.min(rw, rh) * 0.5);
        var rInPx = Math.max(4, rOutPx - tPx);
        ctx.beginPath(); ctx.arc(ccx, ccy, rOutPx, 0, Math.PI * 2);
        ctx.fillStyle = isBaseFaint ? "#f1f5f9" : (mode === "civil" ? "#cbd5e1" : "#e2e8f0"); ctx.fill();
        ctx.strokeStyle = isBaseFaint ? "#94a3b8" : "#0f172a"; ctx.lineWidth = isBaseFaint ? 1.1 : 1.8; ctx.stroke();
        ctx.beginPath(); ctx.arc(ccx, ccy, rInPx, 0, Math.PI * 2);
        ctx.fillStyle = mode === "process" ? "#e0f2fe" : "#ffffff"; ctx.fill();
        ctx.strokeStyle = mode === "process" ? "#0284c7" : (isBaseFaint ? "#cbd5e1" : "#475569"); ctx.lineWidth = mode === "process" ? 1.4 : 0.9; ctx.stroke();
        if (tk.parent_id === "clar" || tk.parent_id === "sludge_hold") {
          ctx.beginPath(); ctx.moveTo(ccx - rOutPx, ccy); ctx.lineTo(ccx + rOutPx, ccy);
          ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.4; ctx.stroke();
        }
      } else {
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
      }
      var iwLbl = Math.max(4, rw - tPx * 2);

      // Tank label inside cell
      ctx.textAlign = "center";
      ctx.fillStyle = isBaseFaint ? "#64748b" : "#0f172a";
      ctx.font = '800 10.5px "JetBrains Mono", monospace';
      ctx.fillText(tk.code, x0 + rw * 0.5, y0 + rh * 0.5 - (mode === "process" ? 10 : 5));
      ctx.font = '600 9px "Inter", system-ui, sans-serif';
      ctx.fillStyle = isBaseFaint ? "#94a3b8" : "#334155";
      ctx.fillText(wrapLines(ctx, tk.name, Math.max(36, iwLbl - 6), 1)[0], x0 + rw * 0.5, y0 + rh * 0.5 + (mode === "process" ? 2 : 7));
      if (mode === "process" && iwLbl > 56) {
        ctx.fillStyle = "#0369a1";
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.fillText(isCirc ? ("D=" + tk.l_outer.toFixed(1) + "m") : (tk.l_inner.toFixed(1) + "×" + tk.b_inner.toFixed(1) + "m"), x0 + rw * 0.5, y0 + rh * 0.5 + 14);
      } else if (mode === "civil" && iwLbl > 56) {
        ctx.fillStyle = "#b45309";
        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.fillText(isCirc ? ("D=" + tk.l_outer.toFixed(1) + "m") : ("pb " + tk.l_outer.toFixed(1) + "×" + tk.b_outer.toFixed(1)), x0 + rw * 0.5, y0 + rh * 0.5 + 17);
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
    drawCadDim2D(px(-L * 0.5), py(B * 0.5), px(L * 0.5), py(B * 0.5), 36, (isDet ? "L khuôn viên = " : "L phủ bì = ") + L.toFixed(1) + " m (t = " + t.toFixed(2) + "m)", "#0f2744");
    drawCadDim2D(px(L * 0.5), py(-B * 0.5), px(L * 0.5), py(B * 0.5), 36, (isDet ? "B khuôn viên = " : "B phủ bì = ") + B.toFixed(1) + " m", "#0f2744");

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

    // Banner (Clean White-Paper Submission Print Style!)
    var banH = 38;
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(x, y, w, banH);
    ctx.fillStyle = "#0f2744";
    ctx.fillRect(x, y, 6, banH);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y + banH); ctx.lineTo(x + w, y + banH); ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.font = '900 14px "Inter", system-ui, sans-serif';
    ctx.textBaseline = "middle";
    ctx.fillText(disc.title, x + 16, y + banH * 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = "#0369a1";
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
        var lines = wrapLines(ctx, vals[ci], colW[ci] - 14, rowH >= 42 ? 2 : 1);
        var lh = 13.5;
        var sy = cy + rowH * 0.5 - ((lines.length - 1) * lh) * 0.5;
        ctx.textAlign = co.align === "right" ? "right" : (co.align === "center" ? "center" : "left");
        var tx = co.align === "right" ? (colX[ci] + colW[ci] - 6) : (co.align === "center" ? (colX[ci] + colW[ci] * 0.5) : (colX[ci] + 6));
        lines.forEach(function (ln, li) { ctx.fillText(ln, tx, sy + li * lh, colW[ci] - 11); });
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

      var oemSumStr = (boq.oem && boq.oem.items)
        ? ((boq.oem.tierMeta ? boq.oem.tierMeta.short_vi + ": " : "") +
            boq.oem.items.roots_blower.model.brand + " " + boq.oem.items.roots_blower.model.model + " · " +
            boq.oem.items.submersible_pump.model.brand + " " + boq.oem.items.submersible_pump.model.model + " · " +
            boq.oem.items.sludge_dewatering.model.brand + " " + boq.oem.items.sludge_dewatering.model.model + " · " +
            boq.oem.items.dosing_pump.model.brand + " " + boq.oem.items.dosing_pump.model.model)
        : "Khử mùi OC-101 · Châm Clorin CH-201 · Ép bùn SD-301 · Tủ MCC-401";
      var rows = [
        ["Công suất thiết kế (Q_avg / K_h)", snap.flow_m3d + " m³/ngày · K_h = " + snap.peak_factor + "× (" + ((snap.flow_m3d / 24) * snap.peak_factor).toFixed(1) + " m³/h)"],
        ["Công nghệ sinh học & Quy chuẩn", snap.bio_mode + " · " + snap.standard_label],
        ["Hình thức & Kích thước phủ bì", (snap.layout_mode === "detached" ? "Cụm bể rời (KCN · đường 4m + cây xanh)" : snap.underground ? "Bể ngầm toàn khối" : "Bể nổi hợp khối") + " · " + snap.plant_l + " × " + snap.plant_b + " × " + snap.plant_h + " m (t=" + snap.wall_t + "m)"],
        ["Nước thải đầu vào (COD/BOD/TSS/NH₄)", snap.influent.cod + " / " + snap.influent.bod + " / " + snap.influent.tss + " / " + snap.influent.nh4 + " mg/L (T=" + snap.influent.temp + "°C)"],
        ["Gói thiết bị chính (OEM)", oemSumStr],
        ["Tổng mức đầu tư tham khảo (TMĐT)", fmtVnd(boq.total_capex_vnd) + " VNĐ (~" + fmtNum(boq.unit_capex_mvnd_m3, 2) + " Tr/m³ · OPEX " + fmtVnd(boq.est_opex_vnd_m3) + " đ/m³)"]
      ];
      var ry = y + 36;
      var rh = (bodH - 42) / rows.length;
      rows.forEach(function (rw, ri) {
        if (ri % 2 === 1) { ctx.fillStyle = "#eff6ff"; ctx.fillRect(rx + 2, ry, rightW - 4, rh); }
        ctx.fillStyle = "#475569"; ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
        ctx.fillText(rw[0], rx + 12, ry + rh * 0.5);
        ctx.fillStyle = ri === 5 ? "#b91c1c" : "#0f172a"; ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
        ctx.textAlign = "right";
        var valLines = wrapLines(ctx, rw[1], rightW * 0.62, 2);
        if (valLines.length === 1) {
          ctx.fillText(valLines[0], rx + rightW - 12, ry + rh * 0.5, rightW * 0.64);
        } else {
          ctx.fillText(valLines[0], rx + rightW - 12, ry + rh * 0.5 - 7, rightW * 0.64);
          ctx.fillText(valLines[1], rx + rightW - 12, ry + rh * 0.5 + 7, rightW * 0.64);
        }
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

      var oiMe = (boq.oem && boq.oem.items) ? boq.oem.items : null;
      var leg = oiMe ? [
        ["#0d9488", "OC-101 · " + oiMe.odor_control.model.brand + " " + oiMe.odor_control.model.model, "Tháp hấp phụ than hoạt tính / Biofilter FRP · " + oiMe.odor_control.duty_str + " (thu từ TK-01/02/10)"],
        ["#65a30d", "CH-201 · 4× " + oiMe.dosing_pump.model.brand + " " + oiMe.dosing_pump.model.model + " (" + oiMe.dosing_pump.model.o_vi + ")", "Khay chống tràn + 2 bồn PE (NaOCl 10% & PAC/Polymer) + " + oiMe.dosing_pump.model.q_max + " L/h @ " + oiMe.dosing_pump.model.head_max + " bar"],
        ["#ea580c", "BL-201 · " + oiMe.roots_blower.config + " " + oiMe.roots_blower.model.brand + " " + oiMe.roots_blower.model.model + " (" + oiMe.roots_blower.model.o_vi + ")", "Ống gió Inox 304/uPVC DN" + oiMe.roots_blower.model.dn + " · " + oiMe.roots_blower.model.kw + " kW + " + oiMe.diffuser.qty + " đĩa " + oiMe.diffuser.model.brand + " " + oiMe.diffuser.model.model],
        ["#92400e", "SD-301 · " + oiMe.sludge_dewatering.model.brand + " " + oiMe.sludge_dewatering.model.model + " (" + oiMe.sludge_dewatering.model.o_vi + ")", "Máy ép bùn trục vít " + oiMe.sludge_dewatering.model.dims + "mm (" + oiMe.sludge_dewatering.model.kw + " kW) + bơm " + oiMe.sludge_pump.model.brand + " " + oiMe.sludge_pump.model.model]
      ] : [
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

      var oiEl = (boq.oem && boq.oem.items) ? boq.oem.items : null;
      var elSpec = oiEl ? [
        ["MCC-401 · " + oiEl.mcc_vfd.model.brand + " " + oiEl.mcc_vfd.model.model, "Nguồn 3P-380V-50Hz (" + oiEl.mcc_vfd.model.o_vi + "), luân phiên tự động bơm " + oiEl.submersible_pump.model.brand + " & thổi khí " + oiEl.roots_blower.model.brand],
        ["VFD · " + oiEl.mcc_vfd.vfd_qty + "× Biến tần " + oiEl.mcc_vfd.model.brand + " (" + oiEl.roots_blower.model.kw + " kW)", "Điều khiển tốc độ máy thổi khí theo tín hiệu DO online -> giảm 18-25% điện năng"],
        ["LT · Cảm biến mực nước (" + oiEl.ica_instrumentation.model.brand + ")", "Siêu âm / phao báo mức tại TK-02, TK-09, TK-10 chống chạy khô bơm chìm"],
        ["DO / pH / FT · " + oiEl.ica_instrumentation.model.brand + " " + oiEl.ica_instrumentation.model.model, "Đầu dò DO & pH tại bể sinh học TK-06; Lưu lượng kế từ FT đầu ra TK-09 (" + oiEl.ica_instrumentation.model.o_vi + ")"]
      ] : [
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

      // Top 4 Executive KPI Cards (Pure White-Paper Print-Shop Style — Zero black ink blocks!)
      var kpiH = 96;
      var kGap = 12;
      var kw = (w - kGap * 3) / 4;
      var kpis = [
        { lbl: "TỔNG MỨC ĐẦU TƯ (G_TMĐT)", val: fmtVnd(boq.total_capex_vnd) + " VNĐ", sub: "≈ $" + fmtVnd(boq.total_capex_usd) + " USD (đã gồm VAT & Dự phòng)", accent: "#b91c1c", fg: "#b91c1c" },
        { lbl: "SUẤT ĐẦU TƯ ĐƠN VỊ", val: fmtNum(boq.unit_capex_mvnd_m3, 2) + " Tr.VNĐ / m³", sub: "Quy mô Q = " + snap.flow_m3d + " m³/ngày · " + snap.bio_mode, accent: "#0369a1", fg: "#0f2744" },
        { lbl: "TỶ TRỌNG XD / THIẾT BỊ", val: Math.round((boq.g_xd_vnd / boq.total_capex_vnd) * 100) + "% XD · " + Math.round((boq.g_tb_vnd / boq.total_capex_vnd) * 100) + "% TB", sub: "G_XD: " + fmtVnd(boq.g_xd_vnd) + " | G_TB: " + fmtVnd(boq.g_tb_vnd), accent: "#059669", fg: "#065f46" },
        { lbl: "CHI PHÍ VẬN HÀNH (OPEX)", val: fmtVnd(boq.est_opex_vnd_m3) + " VNĐ / m³", sub: "Điện thổi khí + NaOCl/Hóa chất + Bùn thải", accent: "#c2410c", fg: "#9a3412" }
      ];
      kpis.forEach(function (kp, ki) {
        var kx = x + ki * (kw + kGap);
        ctx.fillStyle = "#f8fafc"; ctx.fillRect(kx, y, kw, kpiH);
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.4; ctx.strokeRect(kx, y, kw, kpiH);
        ctx.fillStyle = kp.accent; ctx.fillRect(kx, y, kw, 5);
        ctx.fillStyle = "#475569"; ctx.font = '800 10.5px "Inter", system-ui, sans-serif'; ctx.textBaseline = "top";
        ctx.fillText(kp.lbl, kx + 14, y + 14);
        ctx.fillStyle = kp.fg; ctx.font = '900 19px "JetBrains Mono", monospace';
        ctx.fillText(wrapLines(ctx, kp.val, kw - 28, 1)[0], kx + 14, y + 36);
        ctx.fillStyle = "#334155"; ctx.font = '600 10px "Inter", system-ui, sans-serif';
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

  /* ── True ∞-DPI Vector PDF 1.4 CAD Plotter (Parses AutoCAD .DXF -> Pure White A3/A1 Plotter PDF!) ── */
  function pdfEscText(s) {
    return String(s || "")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function parseDxfEntities(dxfText) {
    var lines = String(dxfText || "").split(/\r?\n/);
    var inEnts = false;
    var ents = [];
    var cur = null;
    for (var i = 0; i + 1 < lines.length; i += 2) {
      var code = lines[i].trim();
      var val = lines[i + 1].trim();
      if (code === "2" && val === "ENTITIES") { inEnts = true; continue; }
      if (!inEnts) continue;
      if (code === "0") {
        if (cur) ents.push(cur);
        if (val === "ENDSEC" || val === "EOF") { cur = null; break; }
        cur = { type: val, layer: "0" };
        continue;
      }
      if (!cur) continue;
      if (code === "8") cur.layer = val;
      else if (code === "10") cur.x1 = parseFloat(val);
      else if (code === "20") cur.y1 = parseFloat(val);
      else if (code === "11") cur.x2 = parseFloat(val);
      else if (code === "21") cur.y2 = parseFloat(val);
      else if (code === "40") cur.r = parseFloat(val);
      else if (code === "72") cur.hAlign = parseInt(val, 10);
      else if (code === "1") cur.text = val;
    }
    if (cur) ents.push(cur);
    return ents;
  }

  function buildVectorPdfStreamFromDxf(dxfText, pageW, pageH) {
    var ents = parseDxfEntities(dxfText);
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    function expand(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    ents.forEach(function (e) {
      if (e.type === "LINE") { expand(e.x1, e.y1); expand(e.x2, e.y2); }
      else if (e.type === "CIRCLE") {
        var r = Number(e.r || 0);
        expand(e.x1 - r, e.y1 - r); expand(e.x1 + r, e.y1 + r);
      } else if (e.type === "TEXT") {
        expand(e.x1, e.y1);
      }
    });
    if (!isFinite(minX) || maxX <= minX || maxY <= minY) {
      minX = -5; minY = -10; maxX = 35; maxY = 20;
    }

    var margin = 24;
    var spanX = Math.max(1, maxX - minX);
    var spanY = Math.max(1, maxY - minY);
    var sc = Math.min((pageW - margin * 2) / spanX, (pageH - margin * 2) / spanY);
    var ox = (pageW - spanX * sc) * 0.5 - minX * sc;
    var oy = (pageH - spanY * sc) * 0.5 - minY * sc;
    var tx = function (x) { return (ox + x * sc).toFixed(2); };
    var ty = function (y) { return (oy + y * sc).toFixed(2); };

    // Authentic TCVN A1-A3 White-Paper Plotter CTB Pen Table (RGB 0..1, lineWidth pt, dash)
    var CTB = {
      "KHUNG-TEN":     { rgb: "0.05 0.08 0.14", w: 1.05, dash: "[] 0 d" },
      "XD-BE-BTCT":    { rgb: "0.06 0.09 0.15", w: 0.90, dash: "[] 0 d" },
      "XD-DUONG-BT":   { rgb: "0.38 0.43 0.49", w: 0.55, dash: "[] 0 d" },
      "CX-CAY-XANH":   { rgb: "0.08 0.48 0.22", w: 0.52, dash: "[] 0 d" },
      "XD-KICH-THUOC": { rgb: "0.14 0.24 0.36", w: 0.45, dash: "[] 0 d" },
      "CN-DONG-CHAY":  { rgb: "0.01 0.41 0.63", w: 0.72, dash: "[] 0 d" },
      "CD-ONG-KHI":    { rgb: "0.78 0.28 0.05", w: 0.65, dash: "[5 3] 0 d" },
      "EL-MANG-CAP":   { rgb: "0.72 0.11 0.11", w: 0.65, dash: "[5 3] 0 d" },
      "RANH-DAT":      { rgb: "0.02 0.50 0.35", w: 0.75, dash: "[8 3 1.5 3] 0 d" }
    };
    var defPen = { rgb: "0.10 0.12 0.16", w: 0.55, dash: "[] 0 d" };

    var ops = [];
    // Pure white architectural plotting paper background!
    ops.push("q");
    ops.push("1 1 1 rg 0 0 " + pageW.toFixed(2) + " " + pageH.toFixed(2) + " re f");
    ops.push("1 J 1 j"); // round caps & joins for crisp plotter corners

    var lastKey = "";
    function useLayer(layerName, isText) {
      var pen = CTB[layerName] || defPen;
      var k = layerName + (isText ? "|T" : "|S");
      if (k === lastKey) return;
      lastKey = k;
      if (isText) {
        ops.push(pen.rgb + " rg");
      } else {
        ops.push(pen.rgb + " RG " + pen.w.toFixed(2) + " w " + pen.dash);
      }
    }

    var K = 0.55228475;
    for (var idx = 0; idx < ents.length; idx++) {
      var e = ents[idx];
      if (e.type === "LINE" && isFinite(e.x1) && isFinite(e.y1) && isFinite(e.x2) && isFinite(e.y2)) {
        useLayer(e.layer, false);
        ops.push(tx(e.x1) + " " + ty(e.y1) + " m " + tx(e.x2) + " " + ty(e.y2) + " l S");
      } else if (e.type === "CIRCLE" && isFinite(e.x1) && isFinite(e.y1) && isFinite(e.r) && e.r > 0) {
        useLayer(e.layer, false);
        var cx = ox + e.x1 * sc;
        var cy = oy + e.y1 * sc;
        var rr = e.r * sc;
        var kr = rr * K;
        ops.push(
          (cx + rr).toFixed(2) + " " + cy.toFixed(2) + " m " +
          (cx + rr).toFixed(2) + " " + (cy + kr).toFixed(2) + " " + (cx + kr).toFixed(2) + " " + (cy + rr).toFixed(2) + " " + cx.toFixed(2) + " " + (cy + rr).toFixed(2) + " c " +
          (cx - kr).toFixed(2) + " " + (cy + rr).toFixed(2) + " " + (cx - rr).toFixed(2) + " " + (cy + kr).toFixed(2) + " " + (cx - rr).toFixed(2) + " " + cy.toFixed(2) + " c " +
          (cx - rr).toFixed(2) + " " + (cy - kr).toFixed(2) + " " + (cx - kr).toFixed(2) + " " + (cy - rr).toFixed(2) + " " + cx.toFixed(2) + " " + (cy - rr).toFixed(2) + " c " +
          (cx + kr).toFixed(2) + " " + (cy - rr).toFixed(2) + " " + (cx + rr).toFixed(2) + " " + (cy - kr).toFixed(2) + " " + (cx + rr).toFixed(2) + " " + cy.toFixed(2) + " c S"
        );
      } else if (e.type === "TEXT" && e.text && isFinite(e.x1) && isFinite(e.y1)) {
        useLayer(e.layer, true);
        var fs = Math.max(4.8, Math.min(18, Number(e.r || 0.25) * sc * 1.15));
        var str = pdfEscText(e.text);
        var pxT = ox + ((e.hAlign === 1 && isFinite(e.x2)) ? e.x2 : e.x1) * sc;
        var pyT = oy + ((e.hAlign === 1 && isFinite(e.y2)) ? e.y2 : e.y1) * sc;
        if (e.hAlign === 1) pxT -= (str.length * fs * 0.52) * 0.5;
        ops.push("BT /F1 " + fs.toFixed(2) + " Tf " + pxT.toFixed(2) + " " + pyT.toFixed(2) + " Td (" + str + ") Tj ET");
      }
    }
    ops.push("Q\n");
    return ops.join("\n");
  }

  function buildPdfBlobFromJpegs(items, landscape) {
    // Supports BOTH 100% True Vector CAD pages ({type:'vector_dxf', dxf, pageW, pageH}) AND pure-white-paper JPEG sheets!
    var defW = landscape !== false ? 1190.55 : 595.28; // A3 Landscape (420x297mm) default for crisp A1-A3 plotting!
    var defH = landscape !== false ? 841.89 : 841.89;
    var enc = new window.TextEncoder();
    var pages = (items || []).map(function (it) {
      if (it && typeof it === "object" && it.type === "vector_dxf") {
        var pw = it.pageW || 1190.55;
        var ph = it.pageH || 841.89;
        return { kind: "vector", stream: buildVectorPdfStreamFromDxf(it.dxf, pw, ph), pageW: pw, pageH: ph };
      }
      var b = dataUrlToUint8(it);
      var dims = readJpegDims(b);
      return { kind: "jpeg", bytes: b, w: dims[0], h: dims[1], pageW: defW, pageH: defH };
    });

    // Allocate object IDs dynamically (1=Catalog, 2=Pages, 3=Helvetica Type1 Font)
    var nextId = 4;
    var pageMeta = pages.map(function (p) {
      if (p.kind === "vector") {
        return { pageId: nextId++, contentId: nextId++, p: p };
      }
      return { pageId: nextId++, imgId: nextId++, contentId: nextId++, p: p };
    });
    var totalObjs = nextId - 1;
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
    pushObj(2, "<< /Type /Pages /Kids [" + pageMeta.map(function (m) { return m.pageId + " 0 R"; }).join(" ") + "] /Count " + pageMeta.length + " >>");
    pushObj(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");

    for (var i = 0; i < pageMeta.length; i++) {
      var pm = pageMeta[i];
      var p = pm.p;
      if (p.kind === "vector") {
        pushObj(pm.pageId, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + p.pageW.toFixed(2) + " " + p.pageH.toFixed(2) + "] /Resources << /Font << /F1 3 0 R >> >> /Contents " + pm.contentId + " 0 R >>");
        var vBytes = enc.encode(p.stream);
        offsets[pm.contentId] = byteLen;
        pushStr(pm.contentId + " 0 obj\n<< /Length " + vBytes.length + " >>\nstream\n");
        pushBytes(vBytes);
        pushStr("\nendstream\nendobj\n");
      } else {
        var imName = "Im" + i;
        pushObj(pm.pageId, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + p.pageW.toFixed(2) + " " + p.pageH.toFixed(2) + "] /Resources << /XObject << /" + imName + " " + pm.imgId + " 0 R >> >> /Contents " + pm.contentId + " 0 R >>");
        offsets[pm.imgId] = byteLen;
        pushStr(pm.imgId + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + p.w + " /Height " + p.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.bytes.length + " >>\nstream\n");
        pushBytes(p.bytes);
        pushStr("\nendstream\nendobj\n");

        var scJ = Math.min(p.pageW / p.w, p.pageH / p.h);
        var dw = p.w * scJ;
        var dh = p.h * scJ;
        var txJ = (p.pageW - dw) * 0.5;
        var tyJ = (p.pageH - dh) * 0.5;
        var streamJ = "q\n" + dw.toFixed(2) + " 0 0 " + dh.toFixed(2) + " " + txJ.toFixed(2) + " " + tyJ.toFixed(2) + " cm\n/" + imName + " Do\nQ\n";
        pushObj(pm.contentId, "<< /Length " + streamJ.length + " >>\nstream\n" + streamJ + "endstream");
      }
    }

    var xrefPos = byteLen;
    pushStr("xref\n0 " + (totalObjs + 1) + "\n0000000000 65535 f \n");
    for (var oi = 1; oi <= totalObjs; oi++) {
      pushStr(String(offsets[oi]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + (totalObjs + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF\n");
    return new Blob(parts, { type: "application/pdf" });
  }

  function buildVectorPdfBlobFromDxf(dxfText) {
    return buildPdfBlobFromJpegs([{ type: "vector_dxf", dxf: dxfText, pageW: 1190.55, pageH: 841.89 }], true);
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

  function notifyNativeShareBar(res, mime) {
    try {
      if (res && res.ok && res.saved_path && window.WaterTechNative && typeof window.WaterTechNative.showExportBar === "function") {
        window.WaterTechNative.showExportBar(res, mime || "*/*");
      }
    } catch (_) {}
  }

  /* ── Pure-JS Multi-Layer AutoCAD R12 (AC1009) DXF Generator (Web VIP parity with Rust dxf.rs) ── */
  function dxfAscii(str) {
    var s = String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D")
      .replace(/³/g, "3").replace(/²/g, "2")
      .replace(/×/g, "x").replace(/±/g, "+-")
      .replace(/≤/g, "<=").replace(/≥/g, ">=")
      .replace(/[–—−·•]/g, "-")
      .replace(/₂/g, "2").replace(/₄/g, "4")
      .replace(/°/g, "deg")
      .replace(/[^\x20-\x7E]/g, "")
      .trim();
    return s || "N/A";
  }

  function buildMultiLayerDxfJs(snap) {
    var isDet = snap.layout_mode === "detached";
    var L = Math.max(4, Math.min(300, Number(snap.plant_l || 20.8)));
    var B = Math.max(3, Math.min(220, Number(snap.plant_b || 11.9)));
    var H = Math.max(2.5, Math.min(14, Number(snap.plant_h || 4.5)));
    var t = Math.max(0.20, Math.min(0.50, Number(snap.wall_t || 0.25)));
    var hw = Math.max(1.8, H - 0.50);
    var qDay = Math.max(10, Number(snap.flow_m3d || 500));
    var bio = String(snap.bio_mode || "MBBR").trim() || "MBBR";
    var ug = Boolean(snap.underground) && !isDet;
    var tanks = Array.isArray(snap.tanks) && snap.tanks.length ? snap.tanks : [
      { code: "TK-01", name: "Screen & Grit", parent_id: "screen", l_outer: L * 0.12, b_outer: B, h_outer: H, h_water: hw, vol_eff: L * 0.12 * B * hw, hrt_h: 0.5 },
      { code: "TK-02", name: "Equalization", parent_id: "eq", l_outer: L * 0.24, b_outer: B, h_outer: H, h_water: hw, vol_eff: L * 0.24 * B * hw, hrt_h: 6.0 },
      { code: "TK-03", name: "Anoxic", parent_id: "anoxic", l_outer: L * 0.16, b_outer: B, h_outer: H, h_water: hw, vol_eff: L * 0.16 * B * hw, hrt_h: 2.2 },
      { code: "TK-04", name: bio, parent_id: "bio", l_outer: L * 0.30, b_outer: B, h_outer: H, h_water: hw, vol_eff: L * 0.30 * B * hw, hrt_h: 5.0 },
      { code: "TK-05", name: "Clarifier & Disinf", parent_id: "clar", l_outer: L * 0.18, b_outer: B, h_outer: H, h_water: hw, vol_eff: L * 0.18 * B * hw, hrt_h: 4.0 }
    ];

    var houseW = Math.max(4, Math.min(10, Math.sqrt(Math.max(16, Number(snap.control_house_area || 24)))));
    var houseB = Math.max(3.6, Math.min(9, B * 0.65));
    var houseX = L + 1.8;
    var houseY = Math.max(0, B - houseB);

    var siteL = Number(snap.land_l || 0) > L + 1 ? Number(snap.land_l) : (L + houseW + 5.5);
    var siteB = Number(snap.land_b || 0) > B + 1 ? Number(snap.land_b) : (B + 4.5);
    var siteX = -2.2;
    var siteY = -(siteB - B) * 0.5;
    var secY0 = Math.min(siteY, -1.5) - H - 5.2;
    var slabT = 0.35;

    var minX = siteX - 3.8;
    var maxX = Math.max(siteX + siteL, houseX + houseW + 2.5) + 3.5;
    var minY = secY0 - 4.8;
    var maxY = Math.max(siteY + siteB, B + 3.8) + 3.2;

    var out = [];
    function pair(c, v) { out.push(String(c), String(v)); }
    function pf(c, v) { out.push(String(c), Number(v).toFixed(4)); }
    function line(lay, x1, y1, x2, y2) {
      pair(0, "LINE"); pair(8, lay);
      pf(10, x1); pf(20, y1); pf(30, 0);
      pf(11, x2); pf(21, y2); pf(31, 0);
    }
    function rect(lay, x, y, w, h) {
      line(lay, x, y, x + w, y);
      line(lay, x + w, y, x + w, y + h);
      line(lay, x + w, y + h, x, y + h);
      line(lay, x, y + h, x, y);
    }
    function circle(lay, cx, cy, r) {
      pair(0, "CIRCLE"); pair(8, lay);
      pf(10, cx); pf(20, cy); pf(30, 0); pf(40, r);
    }
    function text(lay, x, y, h, content) {
      var cl = dxfAscii(content);
      pair(0, "TEXT"); pair(8, lay);
      pf(10, x); pf(20, y); pf(30, 0); pf(40, Math.max(0.12, h)); pair(1, cl);
    }
    function textC(lay, cx, cy, h, content) {
      var cl = dxfAscii(content);
      var hh = Math.max(0.12, h);
      text(lay, cx - cl.length * hh * 0.31, cy - hh * 0.45, hh, cl);
    }
    function arrow(lay, x1, y1, x2, y2, head) {
      line(lay, x1, y1, x2, y2);
      var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < 1e-4) return;
      var ux = dx / len, uy = dy / len, px = -uy, py = ux;
      var bx = x2 - ux * head, by = y2 - uy * head, wing = head * 0.42;
      line(lay, x2, y2, bx + px * wing, by + py * wing);
      line(lay, x2, y2, bx - px * wing, by - py * wing);
    }
    function dimH(x1, x2, yRef, yDim, lbl) {
      var tk = 0.22;
      line("XD-KICH-THUOC", x1, yRef, x1, yDim + (yDim >= yRef ? 0.25 : -0.25));
      line("XD-KICH-THUOC", x2, yRef, x2, yDim + (yDim >= yRef ? 0.25 : -0.25));
      line("XD-KICH-THUOC", x1, yDim, x2, yDim);
      line("XD-KICH-THUOC", x1 - tk, yDim - tk, x1 + tk, yDim + tk);
      line("XD-KICH-THUOC", x2 - tk, yDim - tk, x2 + tk, yDim + tk);
      textC("XD-KICH-THUOC", (x1 + x2) * 0.5, yDim + 0.36, 0.34, lbl);
    }
    function dimV(xRef, xDim, y1, y2, lbl) {
      var tk = 0.22;
      line("XD-KICH-THUOC", xRef, y1, xDim + (xDim >= xRef ? 0.25 : -0.25), y1);
      line("XD-KICH-THUOC", xRef, y2, xDim + (xDim >= xRef ? 0.25 : -0.25), y2);
      line("XD-KICH-THUOC", xDim, y1, xDim, y2);
      line("XD-KICH-THUOC", xDim - tk, y1 - tk, xDim + tk, y1 + tk);
      line("XD-KICH-THUOC", xDim - tk, y2 - tk, xDim + tk, y2 + tk);
      text("XD-KICH-THUOC", xDim < xRef ? xDim - 2.3 : xDim + 0.3, (y1 + y2) * 0.5 - 0.16, 0.34, lbl);
    }

    // HEADER
    pair(0, "SECTION"); pair(2, "HEADER");
    pair(9, "$ACADVER"); pair(1, "AC1009");
    pair(9, "$INSUNITS"); pair(70, 6);
    pair(9, "$EXTMIN"); pf(10, minX); pf(20, minY); pf(30, 0);
    pair(9, "$EXTMAX"); pf(10, maxX); pf(20, maxY); pf(30, 0);
    pair(0, "ENDSEC");

    // TABLES
    pair(0, "SECTION"); pair(2, "TABLES");
    pair(0, "TABLE"); pair(2, "LTYPE"); pair(70, 3);
    [
      ["CONTINUOUS", "Solid line", 0, 0, []],
      ["DASHED", "Dashed __ __ __", 2, 0.75, [0.5, -0.25]],
      ["DASHDOT", "Dash dot __ . __ .", 4, 1.0, [0.5, -0.2, 0.0, -0.3]]
    ].forEach(function (lt) {
      pair(0, "LTYPE"); pair(2, lt[0]); pair(70, 0); pair(3, lt[1]);
      pair(72, 65); pair(73, lt[2]); pf(40, lt[3]);
      lt[4].forEach(function (d) { pf(49, d); });
    });
    pair(0, "ENDTAB");

    pair(0, "TABLE"); pair(2, "LAYER"); pair(70, 9);
    [
      ["XD-BE-BTCT", 7, "CONTINUOUS"],
      ["XD-DUONG-BT", 8, "CONTINUOUS"],
      ["CX-CAY-XANH", 3, "CONTINUOUS"],
      ["XD-KICH-THUOC", 3, "CONTINUOUS"],
      ["CN-DONG-CHAY", 4, "CONTINUOUS"],
      ["CD-ONG-KHI", 30, "DASHED"],
      ["EL-MANG-CAP", 1, "DASHED"],
      ["RANH-DAT", 6, "DASHDOT"],
      ["KHUNG-TEN", 2, "CONTINUOUS"]
    ].forEach(function (ly) {
      pair(0, "LAYER"); pair(2, ly[0]); pair(70, 0); pair(62, ly[1]); pair(6, ly[2]);
    });
    pair(0, "ENDTAB");
    pair(0, "ENDSEC");

    // ENTITIES
    pair(0, "SECTION"); pair(2, "ENTITIES");
    rect("KHUNG-TEN", minX, minY, maxX - minX, maxY - minY);
    rect("KHUNG-TEN", minX + 0.4, minY + 0.4, maxX - minX - 0.8, maxY - minY - 0.8);
    text("KHUNG-TEN", minX + 1.2, maxY - 1.4, 0.55, "WATERTECH CAD STUDIO - MULTI-LAYER PLAN & SECTION A-A (UNITS: METERS)");
    text("KHUNG-TEN", 0, Math.max(B + 2.1, siteY + siteB + 1.25), 0.44, "VIEW 1: GENERAL LAYOUT PLAN (CIVIL + PROCESS + M&E + ELECTRICAL)");

    rect("RANH-DAT", siteX, siteY, siteL, siteB);
    text("RANH-DAT", siteX + 0.35, siteY + siteB + 0.25, 0.30, "SITE BOUNDARY: " + siteL.toFixed(1) + "m x " + siteB.toFixed(1) + "m");
    rect("XD-BE-BTCT", 0, 0, L, B);

    var innerL = Math.max(2, L - 2 * t);
    var innerB = Math.max(2, B - 2 * t);
    var twoRows = tanks.length >= 6 && innerB >= 4.2;
    var splitIdx = twoRows ? Math.ceil(tanks.length / 2) : tanks.length;
    var tankCenters = [];
    var sectionSplits = [];

    function layoutRow(rowTanks, rowY, rowH, reverseFlow, recordSec) {
      if (!rowTanks.length) return;
      var n = rowTanks.length;
      var availL = Math.max(1, innerL - Math.max(0, n - 1) * t);
      var weights = rowTanks.map(function (tk) {
        var area = Math.max(Number(tk.l_outer || 2) * Number(tk.b_outer || 2), Number(tk.vol_eff || 0) / Math.max(1, hw), 2);
        return Math.sqrt(area);
      });
      var sumW = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
      var cursorX = t;
      var rowEntries = [];
      for (var i = 0; i < n; i++) {
        var tk = rowTanks[i];
        var cellW = Math.max(0.9, availL * (weights[i] / sumW));
        var x0 = cursorX;
        var w0 = (i + 1 === n) ? Math.max(0.8, L - t - x0) : cellW;
        rect("XD-BE-BTCT", x0, rowY, w0, rowH);
        var cx = x0 + w0 * 0.5, cy = rowY + rowH * 0.5;
        var txtH = Math.max(0.18, Math.min(0.36, Math.min(w0, rowH) * 0.14));
        textC("CN-DONG-CHAY", cx, cy + txtH * 1.45, txtH * 1.05, tk.code || ("TK-0" + (i + 1)));
        textC("CN-DONG-CHAY", cx, cy + txtH * 0.1, txtH * 0.85, dxfAscii(tk.name).slice(0, 18));
        textC("XD-KICH-THUOC", cx, cy - txtH * 1.15, txtH * 0.78, w0.toFixed(1) + "x" + rowH.toFixed(1) + "m");
        if (Number(tk.vol_eff || 0) > 0.1) {
          textC("CN-DONG-CHAY", cx, cy - txtH * 2.25, txtH * 0.72, Number(tk.vol_eff).toFixed(0) + "m3 / " + Number(tk.hrt_h || 0).toFixed(1) + "h");
        }
        if (recordSec && i + 1 < n) sectionSplits.push(x0 + w0 + t * 0.5);
        rowEntries.push({ x: cx, y: cy, pid: String(tk.parent_id || "").toLowerCase() });
        cursorX = x0 + w0 + t;
      }
      if (reverseFlow) rowEntries.reverse();
      rowEntries.forEach(function (e) { tankCenters.push(e); });
    }

    if (isDet && tanks.length && typeof tanks[0].cx === "number") {
      // Detached Industrial Master Site Plan: Roads (XD-DUONG-BT) + Greenbelt Trees (CX-CAY-XANH) + Standalone Tanks (incl. CIRCLE) + Aux Houses
      (snap.roads || []).forEach(function (rd) {
        var rx = L * 0.5 + rd.cx - rd.w * 0.5;
        var ry = B * 0.5 - rd.cz - rd.h * 0.5;
        rect("XD-DUONG-BT", rx, ry, rd.w, rd.h);
        if (rd.w >= rd.h) line("XD-DUONG-BT", rx + 0.5, ry + rd.h * 0.5, rx + rd.w - 0.5, ry + rd.h * 0.5);
        else line("XD-DUONG-BT", rx + rd.w * 0.5, ry + 0.5, rx + rd.w * 0.5, ry + rd.h - 0.5);
      });
      (snap.trees || []).forEach(function (tr) {
        var tx = L * 0.5 + tr.cx;
        var ty = B * 0.5 - tr.cz;
        circle("CX-CAY-XANH", tx, ty, 1.05);
        circle("CX-CAY-XANH", tx, ty, 0.22);
      });
      (snap.auxBuildings || []).forEach(function (bld) {
        var bx = L * 0.5 + bld.cx - bld.w * 0.5;
        var by = B * 0.5 - bld.cz - bld.h * 0.5;
        rect(bld.kind === "pond" ? "CN-DONG-CHAY" : "XD-BE-BTCT", bx, by, bld.w, bld.h);
        textC("XD-BE-BTCT", bx + bld.w * 0.5, by + bld.h * 0.58, 0.34, bld.code || "NH");
        textC("XD-KICH-THUOC", bx + bld.w * 0.5, by + bld.h * 0.30, 0.24, dxfAscii(bld.label).slice(0, 18));
      });
      tanks.forEach(function (tk, i) {
        var tcx = L * 0.5 + Number(tk.cx || 0);
        var tcy = B * 0.5 - Number(tk.cz || 0);
        var tw0 = Math.max(1.2, Number(tk.l_outer || 4));
        var th0 = Math.max(1.2, Number(tk.b_outer || 4));
        if (tk.shape === "circle") {
          var rOut = Math.min(tw0, th0) * 0.5;
          circle("XD-BE-BTCT", tcx, tcy, rOut);
          circle("XD-BE-BTCT", tcx, tcy, Math.max(0.5, rOut - t));
          line("XD-BE-BTCT", tcx - rOut, tcy, tcx + rOut, tcy);
        } else {
          rect("XD-BE-BTCT", tcx - tw0 * 0.5, tcy - th0 * 0.5, tw0, th0);
          rect("XD-BE-BTCT", tcx - tw0 * 0.5 + t, tcy - th0 * 0.5 + t, Math.max(0.5, tw0 - 2 * t), Math.max(0.5, th0 - 2 * t));
        }
        var txtH = Math.max(0.20, Math.min(0.40, Math.min(tw0, th0) * 0.12));
        textC("CN-DONG-CHAY", tcx, tcy + txtH * 1.1, txtH * 1.05, tk.code || ("TK-0" + (i + 1)));
        textC("CN-DONG-CHAY", tcx, tcy - txtH * 0.2, txtH * 0.82, dxfAscii(tk.name).slice(0, 18));
        textC("XD-KICH-THUOC", tcx, tcy - txtH * 1.45, txtH * 0.76, tk.shape === "circle" ? ("D=" + tw0.toFixed(1) + "m") : (tw0.toFixed(1) + "x" + th0.toFixed(1) + "m"));
        tankCenters.push({ x: tcx, y: tcy, pid: String(tk.parent_id || "").toLowerCase() });
      });
    } else if (twoRows) {
      var rowH = (innerB - t) * 0.5;
      layoutRow(tanks.slice(0, splitIdx), t + rowH + t, rowH, false, true);
      layoutRow(tanks.slice(splitIdx), t, rowH, true, false);
    } else {
      layoutRow(tanks, t, innerB, false, true);
    }

    if (tankCenters.length) {
      var f = tankCenters[0];
      arrow("CN-DONG-CHAY", -1.6, f.y, Math.max(0.2, f.x - 0.5), f.y, 0.35);
      text("CN-DONG-CHAY", -1.9, f.y + 0.35, 0.28, "INFLUENT");
      for (var ci = 0; ci < tankCenters.length - 1; ci++) {
        var a = tankCenters[ci], b2 = tankCenters[ci + 1];
        arrow("CN-DONG-CHAY", a.x + (b2.x - a.x) * 0.25, a.y + (b2.y - a.y) * 0.25, a.x + (b2.x - a.x) * 0.75, a.y + (b2.y - a.y) * 0.75, 0.32);
      }
      var last = tankCenters[tankCenters.length - 1];
      var outX = twoRows ? -1.6 : (L + 1.4);
      var dirS = twoRows ? Math.max(0.2, last.x - 0.4) : Math.min(L - 0.2, last.x + 0.4);
      arrow("CN-DONG-CHAY", dirS, last.y, outX, last.y, 0.35);
      text("CN-DONG-CHAY", outX - 0.3, last.y + 0.35, 0.28, "EFFLUENT");
    }

    rect("XD-BE-BTCT", houseX, houseY, houseW, houseB);
    textC("XD-BE-BTCT", houseX + houseW * 0.5, houseY + houseB * 0.62, 0.30, "CONTROL / BLOWER");
    textC("CD-ONG-KHI", houseX + houseW * 0.5, houseY + houseB * 0.32, 0.24, "BL-201 (N+1)");

    var mccW = Math.max(1.2, Math.min(2.4, houseW * 0.38));
    rect("EL-MANG-CAP", houseX + 0.35, houseY + 0.35, mccW, 0.85);
    text("EL-MANG-CAP", houseX + 0.45, houseY + 0.62, 0.22, "MCC-401");

    var airY = B + 0.45;
    line("CD-ONG-KHI", houseX, houseY + houseB * 0.5, L + 0.6, houseY + houseB * 0.5);
    line("CD-ONG-KHI", L + 0.6, houseY + houseB * 0.5, L + 0.6, airY);
    line("CD-ONG-KHI", L + 0.6, airY, t + 0.5, airY);
    text("CD-ONG-KHI", L * 0.35, airY + 0.16, 0.24, "AIR HEADER DN150 (SS304)");
    tankCenters.forEach(function (tc) {
      if (/bio|mbbr|mbr|sbr|eq/.test(tc.pid)) {
        line("CD-ONG-KHI", tc.x, airY, tc.x, tc.y);
        circle("CD-ONG-KHI", tc.x, tc.y, 0.25);
      }
    });

    var auxY = houseY - 1.9;
    function drawSkid(code, lbl) {
      rect("CD-ONG-KHI", houseX, auxY, Math.min(4.2, houseW), 1.45);
      text("CD-ONG-KHI", houseX + 0.2, auxY + 0.85, 0.24, code);
      text("CD-ONG-KHI", houseX + 0.2, auxY + 0.35, 0.20, lbl);
      auxY -= 1.85;
    }
    if (snap.has_odor_control !== false) drawSkid("OC-101", "ODOR SCRUBBER");
    if (snap.has_chlorine !== false) drawSkid("CH-201", "CL2 / UV DOSING");
    if (snap.has_dewatering !== false) drawSkid("SD-301", "SLUDGE DEWATERING");

    var trayY = -0.45;
    line("EL-MANG-CAP", houseX + 0.35, houseY + 0.35, houseX + 0.35, trayY);
    line("EL-MANG-CAP", houseX + 0.35, trayY, t + 0.5, trayY);
    text("EL-MANG-CAP", L * 0.32, trayY - 0.36, 0.24, "CABLE TRAY 200x100 + SCADA");

    dimH(0, L, B, B + 1.25, "L = " + L.toFixed(2) + " m (OUTER)");
    dimV(0, -1.05, 0, B, "B = " + B.toFixed(2) + " m");

    text("KHUNG-TEN", 0, secY0 + H + 1.35, 0.44, "VIEW 2: SECTION A-A (LONGITUDINAL RC STRUCTURAL & WATER LEVEL PROFILE)");
    rect("XD-BE-BTCT", -0.35, secY0 - slabT, L + 0.70, slabT);
    rect("XD-BE-BTCT", 0, secY0, L, H);
    rect("XD-BE-BTCT", t, secY0, L - 2 * t, H - (ug ? t : 0));
    sectionSplits.forEach(function (sx) { rect("XD-BE-BTCT", sx - t * 0.5, secY0, t, H - 0.25); });

    var glY = ug ? (secY0 + H + 0.15) : (secY0 + H * 0.35);
    line("RANH-DAT", -2.0, glY, L + 2.0, glY);
    text("RANH-DAT", L + 0.3, glY + 0.18, 0.26, ug ? "GL +-0.000 (UNDERGROUND)" : "GL +-0.000 (SEMI-BURIED)");

    var wlY = secY0 + hw;
    line("CN-DONG-CHAY", t, wlY, L - t, wlY);
    text("CN-DONG-CHAY", t + 0.4, wlY + 0.16, 0.26, "OPERATING WL (Hw = " + hw.toFixed(2) + " m - FB = " + Math.max(0.3, H - hw).toFixed(2) + " m)");

    dimV(0, -1.05, secY0, secY0 + H, "H = " + H.toFixed(2) + " m");
    dimH(0, L, secY0 - slabT, secY0 - slabT - 1.15, "RC MONOLITH L = " + L.toFixed(2) + " m - WALL t = " + t.toFixed(2) + " m - SLAB 0.35 m");

    var tbW = Math.max(11, Math.min(24, (maxX - minX) * 0.40));
    var tbH = 3.6;
    var tbX = maxX - 0.4 - tbW;
    var tbY = minY + 0.4;
    rect("KHUNG-TEN", tbX, tbY, tbW, tbH);
    line("KHUNG-TEN", tbX, tbY + 2.55, tbX + tbW, tbY + 2.55);
    line("KHUNG-TEN", tbX, tbY + 1.50, tbX + tbW, tbY + 1.50);
    line("KHUNG-TEN", tbX, tbY + 0.72, tbX + tbW, tbY + 0.72);
    text("KHUNG-TEN", tbX + 0.35, tbY + 2.90, 0.32, "PROJECT: " + dxfAscii(snap.project_name).slice(0, 40));
    var shortStd = dxfAscii(snap.standard_label).split("(")[0].trim().slice(0, 26);
    text("KHUNG-TEN", tbX + 0.35, tbY + 1.88, 0.26, "Q=" + qDay.toFixed(0) + " m3/d (Kp=" + Number(snap.peak_factor || 1.8).toFixed(1) + ") | " + bio + " | " + shortStd);
    text("KHUNG-TEN", tbX + 0.35, tbY + 0.98, 0.25, (isDet ? "CAMPUS: " : "OVERALL: ") + L.toFixed(2) + "x" + B.toFixed(2) + "x" + H.toFixed(2) + "m (t=" + t.toFixed(2) + "m)");
    text("KHUNG-TEN", tbX + 0.35, tbY + 0.24, 0.24, "DWG: XLNT-CAD-01 | SCALE 1:100 | WATERTECH EXPLAINED STUDIO");

    pair(0, "ENDSEC");
    pair(0, "EOF");
    return out.join("\n") + "\n";
  }

  async function savePdfUnified(filename, pages, landscape) {
    var hasVector = (pages || []).some(function (p) { return p && typeof p === "object" && p.type === "vector_dxf"; });
    if (!hasVector && window.WaterTechVault && typeof window.WaterTechVault.exportPdf === "function") {
      var r = await window.WaterTechVault.exportPdf(filename, pages, landscape);
      if (r && r.ok) {
        notifyNativeShareBar(r, "application/pdf");
        return r;
      }
    }
    var blob = buildPdfBlobFromJpegs(pages, landscape);
    if (window.WaterTechVault && typeof window.WaterTechVault.exportFile === "function") {
      try {
        var ab = await blob.arrayBuffer();
        var u8 = new Uint8Array(ab);
        var bin = "";
        for (var bi = 0; bi < u8.length; bi += 8192) {
          bin += String.fromCharCode.apply(null, u8.subarray(bi, bi + 8192));
        }
        var rf = await window.WaterTechVault.exportFile(filename, btoa(bin));
        if (rf && rf.ok) {
          notifyNativeShareBar(rf, "application/pdf");
          return rf;
        }
      } catch (_) {}
    }
    return triggerBrowserDownload(blob, filename);
  }

  async function exportVectorCadPdf() {
    var isVip = await checkVerifiedVip();
    var snap = getSnapshotSafe();
    if (!isVip) {
      var boq = await computeBoqData(snap);
      showDossierVipGateModal(snap, boq);
      return { ok: false, vipRequired: true };
    }
    var ui = U();
    toast(ui.vecBusy);
    try {
      var dxfText = buildMultiLayerDxfJs(snap);
      var fname = "WaterTech_CAD_Vector_A1_A3_" + stampNow() + ".pdf";
      var res = await savePdfUnified(fname, [{ type: "vector_dxf", dxf: dxfText, pageW: 1190.55, pageH: 841.89 }], true);
      if (res && res.ok) {
        var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
        toast(ui.vecOkPrefix + res.location_label + " (" + kb + " KB)");
        return res;
      }
      return { ok: false };
    } catch (err) {
      toast(ui.cadErrPrefix + String(err));
      return null;
    }
  }

  async function saveCsvUnified(filename, snap, boq) {
    if (window.WaterTechVault && typeof window.WaterTechVault.exportG8Csv === "function") {
      var r = await window.WaterTechVault.exportG8Csv(filename, snap);
      if (r && r.ok) {
        notifyNativeShareBar(r, "text/csv");
        return r;
      }
    }
    var blob = new Blob([boq.g8_csv || ""], { type: "text/csv;charset=utf-8;" });
    return triggerBrowserDownload(blob, filename);
  }

  async function saveDxfUnified(filename, snap) {
    if (window.WaterTechVault && typeof window.WaterTechVault.exportDxf === "function") {
      try {
        var r = await window.WaterTechVault.exportDxf(filename, snap);
        if (r && r.ok) {
          notifyNativeShareBar(r, "application/dxf");
          return r;
        }
      } catch (err) {
        console.warn("[WaterTechDossier] Rust DXF fallback:", err);
      }
    }
    var dxfText = buildMultiLayerDxfJs(snap);
    var blob = new Blob([dxfText], { type: "application/dxf;charset=ascii;" });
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
      return ["vi", "en", "es", "ja", "zh", "ar"].indexOf(base) !== -1 ? base : "en";
    } catch (_) {
      return "en";
    }
  }

  var BTN_LABELS = {
    vi: {
      b1Vip: "📑 Lô bản vẽ PDF ★", b1Lock: "🔒 Lô bản vẽ PDF (VIP)",
      b2Vip: "💰 Dự toán (PDF/CSV) ★", b2Lock: "🔒 Dự toán PDF/CSV (VIP)",
      b3Vip: "📐 Xuất .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 Lô bản vẽ PDF + DT hệ ★", c1Lock: "🔒 Lô bản vẽ PDF + DT hệ (VIP)",
      c2Vip: "💰 Dự toán chung (PDF/CSV) ★", c2Lock: "🔒 Dự toán chung PDF/CSV (VIP)",
    },
    en: {
      b1Vip: "📑 Drawing Set PDF ★", b1Lock: "🔒 Drawing Set (VIP)",
      b2Vip: "💰 Estimate (PDF/CSV) ★", b2Lock: "🔒 Estimate PDF/CSV (VIP)",
      b3Vip: "📐 AutoCAD .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 Drawing Set PDF + BOQ ★", c1Lock: "🔒 Drawing Set PDF + BOQ (VIP)",
      c2Vip: "💰 Master BOQ (PDF/CSV) ★", c2Lock: "🔒 Master BOQ PDF/CSV (VIP)",
    },
    es: {
      b1Vip: "📑 Planos PDF ★", b1Lock: "🔒 Planos PDF (VIP)",
      b2Vip: "💰 Presupuesto PDF/CSV ★", b2Lock: "🔒 Presupuesto PDF/CSV (VIP)",
      b3Vip: "📐 AutoCAD .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 Planos PDF + Metrados ★", c1Lock: "🔒 Planos PDF + Metrados (VIP)",
      c2Vip: "💰 Presupuesto PDF/CSV ★", c2Lock: "🔒 Presupuesto PDF/CSV (VIP)",
    },
    ja: {
      b1Vip: "📑 図面一式PDF ★", b1Lock: "🔒 図面一式PDF (VIP)",
      b2Vip: "💰 見積書 (PDF/CSV) ★", b2Lock: "🔒 見積書 PDF/CSV (VIP)",
      b3Vip: "📐 AutoCAD .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 図面一式PDF + 数量 ★", c1Lock: "🔒 図面一式PDF + 数量 (VIP)",
      c2Vip: "💰 総括見積 PDF/CSV ★", c2Lock: "🔒 総括見積 PDF/CSV (VIP)",
    },
    zh: {
      b1Vip: "📑 成套图纸PDF ★", b1Lock: "🔒 成套图纸PDF (VIP)",
      b2Vip: "💰 总概算 (PDF/CSV) ★", b2Lock: "🔒 总概算 PDF/CSV (VIP)",
      b3Vip: "📐 导出 .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 成套图纸PDF + 清单 ★", c1Lock: "🔒 成套图纸PDF + 清单 (VIP)",
      c2Vip: "💰 工程总概算 PDF/CSV ★", c2Lock: "🔒 工程总概算 PDF/CSV (VIP)",
    },
    ar: {
      b1Vip: "📑 حزمة رسومات PDF ★", b1Lock: "🔒 حزمة رسومات PDF (VIP)",
      b2Vip: "💰 جدول الكميات PDF/CSV ★", b2Lock: "🔒 جدول الكميات (VIP)",
      b3Vip: "📐 تصدير AutoCAD .DXF ★", b3Lock: "🔒 AutoCAD .DXF (VIP)",
      c1Vip: "📑 رسومات PDF + كميات ★", c1Lock: "🔒 رسومات PDF + كميات (VIP)",
      c2Vip: "💰 جدول الكميات العام PDF/CSV ★", c2Lock: "🔒 جدول الكميات العام (VIP)",
    }
  };

  var DOSSIER_UI = {
    vi: {
      vipHint: "🔑 Vào Cài đặt (⚙️ Tiện ích) → Nhập mã VIP để mở khóa trọn bộ bản vẽ & dự toán!",
      errPrefix: "⚠️ Lỗi: ",
      cadErrPrefix: "⚠️ Lỗi xuất lô bản vẽ PDF: ",
      dxfErrPrefix: "⚠️ Lỗi xuất bản vẽ AutoCAD .DXF: ",
      estErrPrefix: "⚠️ Lỗi xuất dự toán tổng hợp: ",
      bundleD: "Lưu cùng lúc cả file PDF khung tên lẫn file bảng khối lượng CSV / Excel",
      dxfBusy: "⏳ Đang xuất bản vẽ AutoCAD .DXF 9 layer (Mặt bằng + Mặt cắt A–A)...",
      dxfOkPrefix: "✅ Đã lưu AutoCAD .DXF (9 layer): ",
      vecBusy: "⏳ Đang in PDF Vector chuẩn A1–A3 trực tiếp từ .DXF (nền trắng 100%)...",
      vecOkPrefix: "✅ Đã lưu PDF Vector A1–A3 (từ DXF): ",
      vecPrintBusy: "⏳ Đang dựng 8 tờ SVG Vector 100% (chữ có dấu + nét CAD sắc lẹm) để In / Lưu PDF...",
      vecPrintOk: "✅ Đã mở khung In / Lưu PDF Vector 100% (chọn 'Lưu dưới dạng PDF / Save as PDF', khổ A3 ngang)!",
      pkgTitle: "📑 Chọn Định Dạng Xuất Bản Vẽ CAD (Nền Trắng Chuẩn In A1–A3)",
      pkgSub: "Khuyên dùng mục đầu để Lưu PDF 100% Vector đủ dấu tiếng Việt & 6 ngôn ngữ (bôi đen copy chữ được, in khổ A1–A3 không vỡ nét):",
      pkgVecPrintT: "✨ In / Lưu PDF Vector 100% — Trọn Bộ 8 Tờ (Đa Ngôn Ngữ · In A1–A3)",
      pkgVecPrintD: "Toàn bộ 8 tờ (Mặt bằng, Mặt cắt, Khung tên, Bảng BOQ tiếng Việt có dấu) là Vector thật 100%, copy chữ được, in thẳng A3–A1",
      pkgVecT: "🖨️ Tải 1-Click PDF Vector Từ .DXF (1 Tờ Mặt Bằng + Mặt Cắt A–A)",
      pkgVecD: "Tải thẳng file .pdf ~27 KB không qua hộp thoại in — 100% nét vẽ & chữ CAD Vector (không dấu) từ .DXF",
      pkgPdfT: "📄 Tải 1-Click Lô 9 Tờ PDF Nền Trắng (Tờ 1 Vector DXF + 8 Tờ Chi Tiết)",
      pkgPdfD: "Tải thẳng 1 file PDF nền giấy trắng 100% chuẩn TCVN 7285 để gửi nhanh qua Zalo / Email",
      pkgDxfT: "📐 Bản Vẽ AutoCAD .DXF Đa Layer (9 Layer chuẩn Xref)",
      pkgDxfD: "Mặt bằng + Mặt cắt A–A tách lớp XD-BE-BTCT, XD-DUONG-BT, CX-CAY-XANH, CN-DONG-CHAY, CD-ONG-KHI, EL-MANG-CAP",
      pkgBothT: "📦 Tải Trọn Bộ File (PDF Vector DXF + Lô 9 Tờ PDF + File .DXF)",
      pkgBothD: "Tải đồng thời tất cả file PDF nền trắng và file .DXF gốc mở trên AutoCAD / ZWCAD / LibreCAD",
      pkgExporting: "⏳ Đang xuất gói bản vẽ nền trắng...",
      pkgDone: "✅ Hoàn tất!\n"
    },
    en: {
      vipHint: "🔑 Open VIP Hub → Enter your VIP Key to unlock the full 8-sheet CAD package, .DXF & BOQ!",
      errPrefix: "⚠️ Error: ",
      cadErrPrefix: "⚠️ CAD PDF export error: ",
      dxfErrPrefix: "⚠️ AutoCAD .DXF export error: ",
      estErrPrefix: "⚠️ Master estimate export error: ",
      bundleD: "Save both the framed executive PDF and itemized Excel/CSV BOQ sheet in one click",
      dxfBusy: "⏳ Exporting 9-layer AutoCAD .DXF (Plan + Section A-A)...",
      dxfOkPrefix: "✅ Saved AutoCAD .DXF (9 layers): ",
      vecBusy: "⏳ Plotting true vector A1-A3 PDF directly from .DXF (white paper)...",
      vecOkPrefix: "✅ Saved Vector CAD PDF (from DXF): ",
      vecPrintBusy: "⏳ Building 8 full-vector SVG sheets (6-language Unicode text) for Print / Save as PDF...",
      vecPrintOk: "✅ Opened 100% Vector Print / Save-as-PDF (choose 'Save as PDF', A3 Landscape)!",
      pkgTitle: "📑 Choose CAD Export Format (White-Paper A1–A3 Print Ready)",
      pkgSub: "Use option 1 for 100% True Vector PDF across all 8 sheets (selectable text in all 6 languages, lossless A1–A3 print):",
      pkgVecPrintT: "✨ Print / Save 100% Vector PDF — All 8 Sheets (6 Languages · A1–A3)",
      pkgVecPrintD: "100% vector plans, sections, title blocks & selectable Unicode BOQ tables (only 3D preview box uses crisp image)",
      pkgVecT: "🖨️ 1-Click Vector CAD PDF from .DXF (Plan + Section A-A)",
      pkgVecD: "Direct ~27 KB vector .pdf download straight from .DXF entities (infinite zoom for A1–A3 plotters)",
      pkgPdfT: "📄 1-Click White-Paper Dossier PDF (Vector Sheet + 8 Framed Sheets)",
      pkgPdfD: "Direct 1-file pure white paper A3 package ready for instant email/client sharing",
      pkgDxfT: "📐 Multi-Layer AutoCAD .DXF (9 Engineering Layers)",
      pkgDxfD: "Editable Plan + Section A-A separated into Civil, Roads, Trees, Dims, Process, M&E, Electrical & Title Block",
      pkgBothT: "📦 Download Complete CAD Bundle (Vector PDF + Dossier PDF + .DXF)",
      pkgBothD: "Save the A1–A3 vector plot PDF, full white-paper dossier PDF, and editable AutoCAD .DXF together",
      pkgExporting: "⏳ Exporting print-ready CAD package...",
      pkgDone: "✅ Complete!\n"
    }
  };

  function U() { return getLang() === "vi" ? DOSSIER_UI.vi : DOSSIER_UI.en; }

  function openVipModal() {
    var api = getVipApi();
    var hasPlayBilling = Boolean(window.WaterTechPlayBilling && typeof window.WaterTechPlayBilling.isAvailable === "function" && window.WaterTechPlayBilling.isAvailable());
    var tab = (window.__WT_PLAY_SAFE__ && !hasPlayBilling) ? "key" : "vip";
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
    var b3 = document.getElementById("wt3dsExportDxf");
    var c1 = document.getElementById("btnExportDossierPdf");
    var c2 = document.getElementById("btnExportMasterEst");

    if (b1) b1.textContent = vip ? L.b1Vip : L.b1Lock;
    if (b2) b2.textContent = vip ? L.b2Vip : L.b2Lock;
    if (b3) b3.textContent = vip ? L.b3Vip : L.b3Lock;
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
         '<div>🔒 <b>XLNT-EL-01 &amp; EL-02:</b> Điện động lực MCC-401, Máng cáp, SCADA &amp; <b>Dự toán Điện</b></div>' +
         '<div>🔒 <b>AutoCAD .DXF (7 Layer):</b> File CAD tách lớp Mặt bằng + Mặt cắt A–A chỉnh sửa trực tiếp</div>')
      : ('<div>✅ <b>XLNT-00 (01/08):</b> Cover Sheet, Drawing Index, BOD &amp; 3D Isometric (Free Preview)</div>' +
         '<div>🔒 <b>XLNT-XD-01 &amp; XD-02:</b> Civil RC Structural Plan, Section A–A &amp; <b>Civil BOQ</b></div>' +
         '<div>🔒 <b>XLNT-CN-01:</b> Process Layout (Clear Tank Dims, Hydraulic Flow, V &amp; HRT)</div>' +
         '<div>🔒 <b>XLNT-CD-01 &amp; CD-02:</b> M&amp;E Piping, Odor OC-101, Cl₂ CH-201 &amp; <b>M&amp;E BOQ</b></div>' +
         '<div>🔒 <b>XLNT-EL-01 &amp; EL-02:</b> MCC-401 Power, Cable Tray, SCADA &amp; <b>Electrical BOQ</b></div>' +
         '<div>🔒 <b>AutoCAD .DXF (7 Layers):</b> Editable CAD Plan + Section A-A separated by discipline</div>');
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

  async function exportDxfCad() {
    var isVip = await checkVerifiedVip();
    var snap = getSnapshotSafe();
    if (!isVip) {
      var boq = await computeBoqData(snap);
      showDossierVipGateModal(snap, boq);
      return { ok: false, vipRequired: true };
    }
    var ui = U();
    toast(ui.dxfBusy);
    try {
      var fname = "WaterTech_CAD_MultiLayer_" + stampNow() + ".dxf";
      var res = await saveDxfUnified(fname, snap);
      if (res && res.ok) {
        var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
        toast(ui.dxfOkPrefix + res.location_label + " (" + kb + " KB)");
        return res;
      }
      return { ok: false };
    } catch (err) {
      toast(ui.dxfErrPrefix + String(err));
      return null;
    }
  }

  async function renderAllDossierSvgs(snap, boq) {
    _renderVectorSvgMode = true;
    try {
      return await renderAllDossierSheets(snap, boq);
    } finally {
      _renderVectorSvgMode = false;
    }
  }

  function renderMasterEstimateSvgs(snap, boq) {
    _renderVectorSvgMode = true;
    try {
      return renderMasterEstimatePages(snap, boq);
    } finally {
      _renderVectorSvgMode = false;
    }
  }

  async function runDrawingPackageExport(mode) {
    var vi = getLang() === "vi";
    var ui = U();
    var snap = getSnapshotSafe();
    var boq = await computeBoqData(snap);
    var saved = [];
    if (mode === "vec_print") {
      toast(ui.vecPrintBusy);
      var svgs = await renderAllDossierSvgs(snap, boq);
      var title = "WaterTech_HoSo_BanVe_Vector_A3_" + stampNow();
      var resPr = await triggerVectorPrintPdf(title, svgs);
      if (resPr && resPr.ok) {
        toast(ui.vecPrintOk);
        saved.push("✨ " + resPr.location_label);
      }
      return { ok: Boolean(saved.length), saved: saved };
    }
    if (mode === "vec_pdf" || mode === "both") {
      var resVec = await exportVectorCadPdf();
      if (resVec && resVec.ok) {
        var kbV = Math.max(1, Math.round((resVec.bytes || 0) / 1024));
        saved.push("🖨️ " + resVec.location_label + " (" + kbV + " KB)");
      }
    }
    if (mode === "pdf" || mode === "both") {
      toast(vi
        ? "⏳ Đang xuất Lô bản vẽ PDF nền giấy trắng (kèm trang Vector CAD từ DXF + 8 tờ chi tiết)..."
        : "⏳ Exporting pure white-paper CAD PDF package (Vector DXF sheet + 8 framed sheets)...");
      var pages = await renderAllDossierSheets(snap, boq);
      // Prepend 100% True Vector CAD Sheet plotted directly from .DXF!
      var dxfForVec = buildMultiLayerDxfJs(snap);
      var mixedPages = [{ type: "vector_dxf", dxf: dxfForVec, pageW: 1190.55, pageH: 841.89 }].concat(pages);
      var fname = "WaterTech_HoSo_BanVe_" + stampNow() + ".pdf";
      var res = await savePdfUnified(fname, mixedPages, true);
      if (res && res.ok) {
        var kb = Math.max(1, Math.round((res.bytes || 0) / 1024));
        saved.push("📄 " + res.location_label + " (" + kb + " KB)");
      }
    }
    if (mode === "dxf" || mode === "both") {
      var resDxf = await exportDxfCad();
      if (resDxf && resDxf.ok) {
        var kbD = Math.max(1, Math.round((resDxf.bytes || 0) / 1024));
        saved.push("📐 " + resDxf.location_label + " (" + kbD + " KB)");
      }
    }
    if (saved.length) {
      toast((vi ? "✅ Đã tải: " : "✅ Saved: ") + saved.join(" · "));
      return { ok: true, saved: saved };
    }
    return { ok: false };
  }

  function showDrawingPackagePicker(snap) {
    var existing = document.getElementById("wt-dwg-picker-modal");
    if (existing) existing.remove();
    var ui = U();

    var ov = document.createElement("div");
    ov.id = "wt-dwg-picker-modal";
    ov.style.cssText = [
      "position:fixed;inset:0;z-index:2147483100;",
      "background:rgba(2,8,18,0.72);backdrop-filter:blur(6px);",
      "display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;"
    ].join("");

    ov.innerHTML =
      '<div style="width:100%;max-width:445px;background:var(--card,#0b192c);color:var(--fg,#f1f5f9);border:1px solid var(--border-hi,#2b547c);border-radius:16px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.45);font-family:system-ui,-apple-system,sans-serif;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
          '<div style="font-size:15px;font-weight:900;color:var(--fg,#f8fafc);">' + ui.pkgTitle + '</div>' +
          '<button type="button" id="wtDwgClose" style="border:none;background:transparent;color:var(--muted,#94a3b8);font-size:18px;font-weight:800;cursor:pointer;padding:2px 6px;">✕</button>' +
        '</div>' +
        '<div style="font-size:11.5px;color:var(--muted,#cbd5e1);margin-bottom:10px;line-height:1.45;"><b>' + (snap.project_name || "WaterTech") + '</b> — ' + ui.pkgSub + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          '<button type="button" data-dwg-mode="vec_print" style="text-align:left;padding:11px 13px;border-radius:11px;border:1.5px solid #10b981;background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;cursor:pointer;box-shadow:0 4px 14px rgba(5,150,105,0.28);">' +
            '<div style="font-size:13px;font-weight:900;">' + ui.pkgVecPrintT + '</div>' +
            '<div style="font-size:11px;opacity:0.94;margin-top:2px;">' + ui.pkgVecPrintD + '</div>' +
          '</button>' +
          '<button type="button" data-dwg-mode="vec_pdf" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #06b6d4;background:linear-gradient(135deg,rgba(6,182,212,0.22),rgba(2,132,199,0.14));color:var(--fg,#f8fafc);cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + ui.pkgVecT + '</div>' +
            '<div style="font-size:11px;opacity:0.86;margin-top:2px;">' + ui.pkgVecD + '</div>' +
          '</button>' +
          '<button type="button" data-dwg-mode="pdf" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #0284c7;background:linear-gradient(135deg,rgba(2,132,199,0.22),rgba(14,165,233,0.12));color:var(--fg,#f8fafc);cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + ui.pkgPdfT + '</div>' +
            '<div style="font-size:11px;opacity:0.84;margin-top:2px;">' + ui.pkgPdfD + '</div>' +
          '</button>' +
          '<button type="button" data-dwg-mode="dxf" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #8b5cf6;background:linear-gradient(135deg,rgba(124,58,237,0.24),rgba(59,130,246,0.12));color:var(--fg,#f8fafc);cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + ui.pkgDxfT + '</div>' +
            '<div style="font-size:11px;opacity:0.84;margin-top:2px;">' + ui.pkgDxfD + '</div>' +
          '</button>' +
          '<button type="button" data-dwg-mode="both" style="text-align:left;padding:11px 13px;border-radius:11px;border:1px solid #10b981;background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + ui.pkgBothT + '</div>' +
            '<div style="font-size:11px;opacity:0.92;margin-top:2px;">' + ui.pkgBothD + '</div>' +
          '</button>' +
        '</div>' +
        '<div id="wtDwgStatus" style="margin-top:10px;font-size:11.5px;font-weight:700;color:#38bdf8;white-space:pre-line;min-height:16px;"></div>' +
      '</div>';

    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    ov.querySelector("#wtDwgClose").addEventListener("click", function () { ov.remove(); });
    ov.querySelectorAll("[data-dwg-mode]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var mode = btn.getAttribute("data-dwg-mode");
        var stEl = ov.querySelector("#wtDwgStatus");
        if (stEl) stEl.textContent = ui.pkgExporting;
        try {
          var res = await runDrawingPackageExport(mode);
          if (stEl && res && res.ok) {
            stEl.style.color = "#34d399";
            stEl.textContent = ui.pkgDone + (res.saved || []).join("\n");
          }
        } catch (err) {
          if (stEl) {
            stEl.style.color = "#f87171";
            stEl.textContent = ui.errPrefix + String(err);
          }
        }
      });
    });
  }

  async function exportDrawingSetPdf(directMode) {
    var isVip = await checkVerifiedVip();
    var snap = getSnapshotSafe();
    if (!isVip) {
      var boq = await computeBoqData(snap);
      showDossierVipGateModal(snap, boq);
      return { ok: false, vipRequired: true };
    }
    if (directMode === "vec_print" || directMode === "vec_pdf" || directMode === "pdf" || directMode === "dxf" || directMode === "both") {
      try {
        return await runDrawingPackageExport(directMode);
      } catch (err) {
        toast(U().cadErrPrefix + String(err));
        return null;
      }
    }
    showDrawingPackagePicker(snap);
    return { ok: true, picker: true };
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

      if (mode === "vec_print") {
        var estSvgs = renderMasterEstimateSvgs(snap, boq);
        var resEstPr = await triggerVectorPrintPdf("WaterTech_DuToan_TongHop_Vector_A3_" + st, estSvgs);
        if (resEstPr && resEstPr.ok) {
          savedLabels.push("✨ " + resEstPr.location_label);
          toast(U().vecPrintOk);
        }
        return { ok: Boolean(savedLabels.length), boq: boq, saved: savedLabels };
      }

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
    var bVecEstT = vi ? "✨ In / Lưu Dự Toán PDF Vector 100% (2 Tờ A3 · Đa Ngôn Ngữ)" : "✨ Print / Save 100% Vector Estimate PDF (2 A3 Sheets · 6 Languages)";
    var bVecEstD = vi
      ? "Chữ tiếng Việt có dấu & bảng biểu Vector thật 100% (bôi đen copy được, in khổ A3/A1 siêu nét)"
      : "100% vector tables & selectable Unicode text across all 6 languages (lossless A3/A1 print)";
    var bPdfT = vi ? "📄 Tải 1-Click Dự Toán Tổng Hợp — PDF (Khung tên A3)" : "📄 1-Click Master Estimate — Framed A3 PDF";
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
          '<button type="button" data-est-mode="vec_print" style="text-align:left;padding:11px 13px;border-radius:11px;border:1.5px solid #10b981;background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;cursor:pointer;">' +
            '<div style="font-size:13px;font-weight:900;">' + bVecEstT + lockTag + '</div>' +
            '<div style="font-size:11px;opacity:0.94;margin-top:2px;">' + bVecEstD + '</div>' +
          '</button>' +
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
    if (directMode === "vec_print" || directMode === "pdf" || directMode === "csv" || directMode === "both") {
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
    exportVectorCadPdf: exportVectorCadPdf,
    exportDxfCad: exportDxfCad,
    buildMultiLayerDxfJs: buildMultiLayerDxfJs,
    buildVectorPdfBlobFromDxf: buildVectorPdfBlobFromDxf,
    exportMasterEstimate: exportMasterEstimate,
    runMasterEstimateExport: runMasterEstimateExport,
    showMasterEstimatePicker: showMasterEstimatePicker,
    syncVipExportBadges: syncVipExportBadges,
    isVipSync: isVipSync,
    buildPdfBlobFromJpegs: buildPdfBlobFromJpegs,
    // Playwright visual inspection helpers
    buildVectorPrintHtmlTest: async function () {
      var snap = getSnapshotSafe();
      var boq = await computeBoqData(snap);
      var svgs = await renderAllDossierSvgs(snap, boq);
      return buildVectorPrintHtml("WaterTech_HoSo_BanVe_Vector_A3_Test", svgs);
    },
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
