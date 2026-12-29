/**
 * WaterTech Explained — Standard WWTP OEM Equipment Library & Auto-Sizing Engine v1.0
 * 12 core wastewater treatment equipment categories (~96 verified OEM catalog models)
 * across 3 real market origin tiers (Standard Japan/Taiwan · G7 EU/USA · Economy Taiwan/VN).
 *
 * All model codes, duty envelopes (50 Hz), flange sizes (DN), dimensions, and weights
 * are grounded in published manufacturer catalogs for Basis of Design (TKCS) & BOQ sizing.
 * 100% offline, zero external CDN dependencies.
 */
(function () {
  "use strict";

  function isVi() {
    try {
      var l = (document.documentElement.getAttribute("lang") || localStorage.getItem("wt_lang") || "vi").toLowerCase();
      return l.indexOf("vi") === 0;
    } catch (_) {
      return true;
    }
  }

  function L(viStr, enStr) {
    return isVi() ? viStr : enStr;
  }

  function fmtVnd(n) {
    return Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function fmtNum(n, dec) {
    var d = dec == null ? 1 : dec;
    return Number(n || 0).toFixed(d);
  }

  /* ── 3 Real Market Origin Tiers (Gói xuất xứ thiết bị XLNT thực tế) ── */
  var TIERS = {
    standard: {
      id: "standard",
      icon: "🏭",
      t_vi: "Tiêu chuẩn KCN (Nhật / Đài Loan)",
      t_en: "Industrial Standard (Japan / Taiwan)",
      short_vi: "KCN Nhật/Đài",
      short_en: "JP/TW Std",
      sub_vi: "Longtech/Anlet · Tsurumi · SSI · OBL · Amcon · Hach · Schneider",
      sub_en: "Longtech/Anlet · Tsurumi · SSI · OBL · Amcon · Hach · Schneider",
      badge_color: "#0284c7"
    },
    g7: {
      id: "g7",
      icon: "🇪🇺",
      t_vi: "Cao cấp G7 / Châu Âu (EU / USA)",
      t_en: "Tier-1 G7 / Europe & USA",
      short_vi: "G7 / EU",
      short_en: "G7 / EU",
      sub_vi: "Kaeser · Grundfos · Flygt · Jäger · ProMinent · Huber · E+H · Siemens",
      sub_en: "Kaeser · Grundfos · Flygt · Jäger · ProMinent · Huber · E+H · Siemens",
      badge_color: "#7c3aed"
    },
    economy: {
      id: "economy",
      icon: "💰",
      t_vi: "Tối ưu CAPEX (Đài Loan / Việt Nam)",
      t_en: "CAPEX-Optimized (Taiwan / Vietnam)",
      short_vi: "Kinh tế",
      short_en: "Economy",
      sub_vi: "Longtech · HCP · Evak · Seko · DDTP · VN-SUS304 · Supmea · LS",
      sub_en: "Longtech · HCP · Evak · Seko · DDTP · VN-SUS304 · Supmea · LS",
      badge_color: "#059669"
    }
  };

  /* ── 12 Core WWTP Equipment Categories ── */
  var CATEGORIES = [
    { id: "roots_blower",        icon: "💨", tag: "BL-201",  t_vi: "Máy thổi khí Roots",               t_en: "Roots / Lobe Blowers" },
    { id: "submersible_pump",    icon: "💧", tag: "P-101",   t_vi: "Bơm nước thải chìm (EQ)",           t_en: "Submersible Sewage Pumps" },
    { id: "sludge_pump",         icon: "🔄", tag: "P-301",   t_vi: "Bơm bùn tuần hoàn & xả dư",         t_en: "RAS / WAS Sludge Pumps" },
    { id: "submersible_mixer",   icon: "🌀", tag: "MX-105",  t_vi: "Máy khuấy chìm Anoxic/EQ",          t_en: "Submersible Mixers" },
    { id: "diffuser",            icon: "🫧", tag: "DF-201",  t_vi: "Đĩa phân phối khí tinh EPDM",       t_en: "Fine Bubble Disc Diffusers" },
    { id: "dosing_pump",         icon: "🧪", tag: "CH-201",  t_vi: "Bơm định lượng hóa chất",           t_en: "Chemical Metering Pumps" },
    { id: "sludge_dewatering",   icon: "⚙️", tag: "SD-301",  t_vi: "Máy ép bùn trục vít đa đĩa",        t_en: "Multi-Disc Screw Press" },
    { id: "bio_media_mbr",       icon: "🧬", tag: "BIO-06",  t_vi: "Giá thể MBBR & Màng lọc MBR",       t_en: "MBBR Media & MBR Modules" },
    { id: "fine_screen",         icon: "🧹", tag: "SCR-01",  t_vi: "Tách rác tinh tự động",             t_en: "Mechanical Fine Screens" },
    { id: "odor_control",        icon: "🌬️", tag: "OC-101",  t_vi: "Hệ khử mùi FRP + Than hoạt tính",   t_en: "FRP Odor Control Scrubbers" },
    { id: "ica_instrumentation", icon: "📡", tag: "ICA-01",  t_vi: "Cảm biến DO / pH / LT / FT",        t_en: "ICA Online Instrumentation" },
    { id: "mcc_vfd",             icon: "⚡", tag: "MCC-401", t_vi: "Tủ điện MCC-PLC & Biến tần VFD",    t_en: "MCC-PLC Panel & VFD Drives" }
  ];

  /* ── Verified OEM Equipment Catalog (~96 models, 50 Hz catalog specs) ── */
  var MODELS = [
    /* 1. ROOTS BLOWERS (Longtech Taiwan · Anlet Japan · Kaeser Germany G7) */
    { id: "LT-050", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-050", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 50, q_min: 0.9, q_max: 2.3, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 2.2, rpm: "1000–1750", dims: "880×560×740", kg: 95, price: 32000000, h_vi: "3 thùy, DN50 (2\"), @50 kPa: 0.93–2.31 m³/ph; kèm giảm thanh hút/đẩy, van an toàn, bệ máy", h_en: "Tri-lobe, DN50 (2\"), @50 kPa: 0.93–2.31 m³/min; incl. silencers, relief valve & skid" },
    { id: "LT-065", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-065", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 65, q_min: 1.8, q_max: 3.8, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 5.5, rpm: "1000–1500", dims: "960×620×810", kg: 125, price: 42000000, h_vi: "3 thùy, DN65 (2.5\"), @50 kPa: 1.81–3.13 m³/ph (1450 RPM, 4.67 kW trục -> motor 5.5 kW)", h_en: "Tri-lobe, DN65 (2.5\"), @50 kPa: 1.81–3.13 m³/min (1450 RPM, 5.5 kW motor)" },
    { id: "LT-080", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-080", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 80, q_min: 2.8, q_max: 5.9, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 7.5, rpm: "1000–1450", dims: "1080×680×860", kg: 158, price: 54000000, h_vi: "3 thùy, DN80 (3\"), @50 kPa: 2.85–4.65 m³/ph (1300 RPM, 7.24 kW trục -> motor 7.5–11 kW)", h_en: "Tri-lobe, DN80 (3\"), @50 kPa: 2.85–4.65 m³/min (1300 RPM, 7.5–11 kW motor)" },
    { id: "LT-100", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-100", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 100, q_min: 5.5, q_max: 11.0, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 15.0, rpm: "1100–1600", dims: "1220×760×950", kg: 215, price: 74000000, h_vi: "3 thùy, DN100 (4\"), @50 kPa: 7.52–10.04 m³/ph (1300–1600 RPM, 10.1–12.5 kW trục)", h_en: "Tri-lobe, DN100 (4\"), @50 kPa: 7.52–10.04 m³/min (1300–1600 RPM, 15 kW motor)" },
    { id: "LT-125", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-125", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 125, q_min: 10.0, q_max: 20.0, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 22.0, rpm: "1000–1450", dims: "1450×860×1120", kg: 340, price: 112000000, h_vi: "3 thùy, DN125 (5\"), dải lưu lượng 10–20 m³/ph @ 50 kPa, motor 22–30 kW, vỏ chụp cách âm", h_en: "Tri-lobe, DN125 (5\"), 10–20 m³/min @ 50 kPa, 22–30 kW motor, acoustic hood ready" },
    { id: "LT-150", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-150", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 150, q_min: 15.0, q_max: 32.0, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 37.0, rpm: "950–1350", dims: "1680×980×1280", kg: 520, price: 168000000, h_vi: "3 thùy, DN150 (6\"), @1200 RPM & 50 kPa: 20.13 m³/ph (22.6 kW trục); max 32 m³/ph @ 37 kW", h_en: "Tri-lobe, DN150 (6\"), @1200 RPM & 50 kPa: 20.13 m³/min; up to 32 m³/min @ 37 kW" },
    { id: "LT-200", cat: "roots_blower", brand: "Longtech", series: "LT 3-Lobe Roots", model: "LT-200", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["standard", "economy"], dn: 200, q_min: 28.0, q_max: 62.0, q_unit: "m³/ph", head_max: 78, head_unit: "kPa", kw: 55.0, rpm: "800–1200", dims: "2050×1180×1520", kg: 860, price: 255000000, h_vi: "3 thùy công nghiệp nặng, DN200 (8\"), 28–62 m³/ph @ 50 kPa, motor 45–75 kW + VFD", h_en: "Heavy-duty tri-lobe, DN200 (8\"), 28–62 m³/min @ 50 kPa, 45–75 kW VFD ready" },

    { id: "ANLET-BS50",  cat: "roots_blower", pref: 2, brand: "Anlet", series: "BS 3-Lobe Helical", model: "BS-50",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 50,  q_min: 1.0,  q_max: 2.3,  q_unit: "m³/ph", head_max: 60, head_unit: "kPa", kw: 3.7,  rpm: "1250–1500", dims: "860×540×720",  kg: 92,  price: 58000000,  h_vi: "Vỏ xoắn kép giảm ồn Nhật Bản, DN50, @50 kPa & 1500 RPM: 1.80 m³/ph (2.9 kW trục)", h_en: "Japanese double-helical low-noise casing, DN50, @50 kPa: 1.80 m³/min (2.9 kW shaft)" },
    { id: "ANLET-BS80",  cat: "roots_blower", pref: 2, brand: "Anlet", series: "BS 3-Lobe Helical", model: "BS-80",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 80,  q_min: 3.0,  q_max: 5.5,  q_unit: "m³/ph", head_max: 60, head_unit: "kPa", kw: 7.5,  rpm: "1100–1450", dims: "1060×650×840", kg: 162, price: 88000000,  h_vi: "Anlet BS-80 Nhật Bản, DN80 (3\"), 3.0–5.5 m³/ph @ 50 kPa, kèm van 1 chiều tích hợp", h_en: "Anlet BS-80 Japan, DN80 (3\"), 3.0–5.5 m³/min @ 50 kPa, built-in check valve" },
    { id: "ANLET-BS100", cat: "roots_blower", pref: 2, brand: "Anlet", series: "BS 3-Lobe Helical", model: "BS-100", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 100, q_min: 5.5,  q_max: 10.0, q_unit: "m³/ph", head_max: 60, head_unit: "kPa", kw: 15.0, rpm: "1050–1450", dims: "1200×740×940", kg: 225, price: 118000000, h_vi: "Anlet BS-100 Nhật Bản, DN100 (4\"), 5.5–10.0 m³/ph @ 50 kPa, độ bền vòng bi cao", h_en: "Anlet BS-100 Japan, DN100 (4\"), 5.5–10.0 m³/min @ 50 kPa, heavy bearing life" },
    { id: "ANLET-BS150", cat: "roots_blower", pref: 2, brand: "Anlet", series: "BS 3-Lobe Helical", model: "BS-150", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 150, q_min: 14.0, q_max: 24.0, q_unit: "m³/ph", head_max: 60, head_unit: "kPa", kw: 30.0, rpm: "950–1300",  dims: "1620×960×1240",kg: 495, price: 235000000, h_vi: "Anlet BS-150 Nhật Bản, DN150 (6\"), 14–24 m³/ph @ 50 kPa, chạy êm 24/7", h_en: "Anlet BS-150 Japan, DN150 (6\"), 14–24 m³/min @ 50 kPa, quiet 24/7 duty" },

    { id: "KAESER-BB52C",  cat: "roots_blower", brand: "Kaeser", series: "OMEGA CompaK", model: "BB 52C",  o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 50,  q_min: 1.2,  q_max: 4.7,  q_unit: "m³/ph", head_max: 100, head_unit: "kPa", kw: 7.5,  rpm: "VFD", dims: "960×880×1150",  kg: 265, price: 195000000, h_vi: "Cụm kín cách âm CompaK Đức, biên dạng OMEGA 3 thùy, DN50, max 4.7 m³/ph @ 100 kPa", h_en: "German CompaK acoustic skid, OMEGA tri-lobe, DN50, max 4.7 m³/min @ 100 kPa" },
    { id: "KAESER-BB69C",  cat: "roots_blower", brand: "Kaeser", series: "OMEGA CompaK", model: "BB 69C",  o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 65,  q_min: 3.0,  q_max: 5.9,  q_unit: "m³/ph", head_max: 100, head_unit: "kPa", kw: 11.0, rpm: "VFD", dims: "960×880×1150",  kg: 295, price: 245000000, h_vi: "Kaeser BB 69C Đức, DN65, max 5.9 m³/ph, SIGMA CONTROL 2, tự căng dây đai", h_en: "Kaeser BB 69C Germany, DN65, max 5.9 m³/min, SIGMA CONTROL 2, auto belt tension" },
    { id: "KAESER-CB111C", cat: "roots_blower", brand: "Kaeser", series: "OMEGA CompaK", model: "CB 111C", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 80,  q_min: 4.5,  q_max: 8.8,  q_unit: "m³/ph", head_max: 80,  head_unit: "kPa", kw: 18.5, rpm: "VFD", dims: "1180×980×1320", kg: 410, price: 325000000, h_vi: "Kaeser CB 111C Đức, DN80, max 8.8 m³/ph @ 80 kPa, motor IE3 tiết kiệm điện", h_en: "Kaeser CB 111C Germany, DN80, max 8.8 m³/min @ 80 kPa, IE3 efficiency motor" },
    { id: "KAESER-DB166C", cat: "roots_blower", brand: "Kaeser", series: "OMEGA CompaK", model: "DB 166C", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 100, q_min: 8.0,  q_max: 15.6, q_unit: "m³/ph", head_max: 100, head_unit: "kPa", kw: 37.0, rpm: "VFD", dims: "1420×1150×1520",kg: 680, price: 465000000, h_vi: "Kaeser DB 166C Đức, DN100, max 15.6 m³/ph @ 100 kPa, thùng tiêu âm <72 dB(A)", h_en: "Kaeser DB 166C Germany, DN100, max 15.6 m³/min @ 100 kPa, <72 dB(A) enclosure" },
    { id: "KAESER-EB291C", cat: "roots_blower", brand: "Kaeser", series: "OMEGA CompaK", model: "EB 291C", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 150, q_min: 14.0, q_max: 28.6, q_unit: "m³/ph", head_max: 100, head_unit: "kPa", kw: 75.0, rpm: "VFD", dims: "1780×1380×1780",kg: 1120,price: 720000000, h_vi: "Kaeser EB 291C Đức, DN150, max 28.6 m³/ph @ 100 kPa, tủ điều khiển tích hợp", h_en: "Kaeser EB 291C Germany, DN150, max 28.6 m³/min @ 100 kPa, turnkey control" },

    /* 2. SUBMERSIBLE SEWAGE PUMPS (Tsurumi B Japan · Grundfos SL1 G7 · HCP AF Taiwan) */
    { id: "TSU-50B2.75",  cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "50B2.75",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 50,  q_min: 3,   q_max: 24,  q_unit: "m³/h", head_max: 12.0, head_unit: "m", kw: 0.75, rpm: "2850", dims: "285×195×445", kg: 24,  price: 16500000,  h_vi: "Cánh channel chống tắc, phớt cơ khí kép SiC + Oil Lifter độc quyền, khớp nối nhanh TOS50", h_en: "Non-clog channel impeller, dual SiC seal + Oil Lifter, TOS50 auto-coupling" },
    { id: "TSU-80B21.5",  cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "80B21.5",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 80,  q_min: 12,  q_max: 54,  q_unit: "m³/h", head_max: 16.9, head_unit: "m", kw: 1.5,  rpm: "2850", dims: "385×245×540", kg: 37,  price: 25500000,  h_vi: "Tsurumi 80B21.5 Nhật, DN80, max 60 m³/h · Hmax 16.9m, cáp chống thấm epoxy, TOS80", h_en: "Tsurumi 80B21.5 Japan, DN80, max 60 m³/h · Hmax 16.9m, anti-wicking cable, TOS80" },
    { id: "TSU-100B43.7", cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "100B43.7", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 100, q_min: 35,  q_max: 110, q_unit: "m³/h", head_max: 16.4, head_unit: "m", kw: 3.7,  rpm: "1450", dims: "530×345×680", kg: 92,  price: 48000000,  h_vi: "4 cực 1450 RPM siêu bền, DN100, max 120 m³/h · Hmax 16.4m, bảo vệ nhiệt CTP", h_en: "4-pole 1450 RPM heavy duty, DN100, max 120 m³/h · Hmax 16.4m, CTP protection" },
    { id: "TSU-150B47.5", cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "150B47.5", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 150, q_min: 80,  q_max: 240, q_unit: "m³/h", head_max: 18.0, head_unit: "m", kw: 7.5,  rpm: "1450", dims: "655×435×820", kg: 165, price: 78000000,  h_vi: "Tsurumi 150B47.5 Nhật, DN150 (6\"), dải 80–240 m³/h @ 10–15m, khớp nối nhanh TOS150", h_en: "Tsurumi 150B47.5 Japan, DN150 (6\"), 80–240 m³/h @ 10–15m, TOS150 guide rail" },
    { id: "TSU-150B411",  cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "150B411",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 150, q_min: 110, q_max: 260, q_unit: "m³/h", head_max: 24.0, head_unit: "m", kw: 11.0, rpm: "1450", dims: "690×460×885", kg: 215, price: 108000000, h_vi: "Tsurumi 150B411 Nhật, DN150, Hmax 24m · Qmax 260 m³/h, cảm biến nhiệt MTP", h_en: "Tsurumi 150B411 Japan, DN150, Hmax 24m · Qmax 260 m³/h, MTP winding sensors" },
    { id: "TSU-200B422",  cat: "submersible_pump", brand: "Tsurumi", series: "B-Series Non-Clog", model: "200B422",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 200, q_min: 200, q_max: 420, q_unit: "m³/h", head_max: 25.0, head_unit: "m", kw: 22.0, rpm: "1450", dims: "820×560×1040",kg: 385, price: 178000000, h_vi: "Tsurumi 200B422 Nhật công suất lớn, DN200 (8\"), Qmax 420 m³/h · Hmax 25m", h_en: "Tsurumi 200B422 Japan high-flow, DN200 (8\"), Qmax 420 m³/h · Hmax 25m" },

    { id: "GF-SL1-50",  cat: "submersible_pump", brand: "Grundfos", series: "SL1 S-tube®", model: "SL1.50.65.11.2",   o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 65,  q_min: 5,   q_max: 45,  q_unit: "m³/h", head_max: 16.5, head_unit: "m", kw: 1.1,  rpm: "2900", dims: "370×250×520", kg: 44,  price: 46000000,  h_vi: "Cánh S-tube® hiệu suất thủy lực cao nhất, qua rác Ø50mm, motor IE3 + cảm biến ẩm", h_en: "High-efficiency S-tube® impeller, 50mm free passage, IE3 motor + moisture sensor" },
    { id: "GF-SL1-80",  cat: "submersible_pump", brand: "Grundfos", series: "SL1 S-tube®", model: "SL1.80.80.22.4",   o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 80,  q_min: 20,  q_max: 95,  q_unit: "m³/h", head_max: 15.0, head_unit: "m", kw: 2.2,  rpm: "1450", dims: "470×320×650", kg: 78,  price: 68000000,  h_vi: "Grundfos SL1.80 Đan Mạch, qua rác Ø80mm, phớt cartridge SiC/SiC kép", h_en: "Grundfos SL1.80 Denmark, 80mm free passage, dual SiC/SiC cartridge seal" },
    { id: "GF-SL1-100", cat: "submersible_pump", brand: "Grundfos", series: "SL1 S-tube®", model: "SL1.100.100.55.4", o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 100, q_min: 55,  q_max: 180, q_unit: "m³/h", head_max: 18.0, head_unit: "m", kw: 5.5,  rpm: "1450", dims: "590×405×790", kg: 138, price: 112000000, h_vi: "Grundfos SL1.100 Đan Mạch, qua rác Ø100mm, motor IE3 tiết kiệm 15% điện năng", h_en: "Grundfos SL1.100 Denmark, 100mm solid passage, IE3 motor" },
    { id: "GF-SL1-150", cat: "submersible_pump", brand: "Grundfos", series: "SL1 S-tube®", model: "SL1.100.150.110.4",o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 150, q_min: 110, q_max: 310, q_unit: "m³/h", head_max: 19.3, head_unit: "m", kw: 11.0, rpm: "1450", dims: "710×490×920", kg: 230, price: 185000000, h_vi: "Grundfos SL1.150 Đan Mạch, DN150, Qmax 310 m³/h · Hmax 19.3m, cảm biến rò rỉ IO113", h_en: "Grundfos SL1.150 Denmark, DN150, Qmax 310 m³/h · Hmax 19.3m, IO113 monitoring" },

    { id: "HCP-AF05U",  cat: "submersible_pump", brand: "HCP", series: "AF Sewage", model: "AF-05U",  o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 50,  q_min: 3,   q_max: 20,  q_unit: "m³/h", head_max: 11.0, head_unit: "m", kw: 0.75, rpm: "2850", dims: "255×180×410", kg: 19,  price: 10500000, h_vi: "Bơm chìm Đài Loan kinh tế, cánh Vortex chống nghẹt, IP68, phớt kép SiC", h_en: "Taiwan economy sewage pump, Vortex non-clog impeller, IP68, dual SiC seal" },
    { id: "HCP-AF215",  cat: "submersible_pump", brand: "HCP", series: "AF Sewage", model: "AF-21.5", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 80,  q_min: 12,  q_max: 50,  q_unit: "m³/h", head_max: 16.0, head_unit: "m", kw: 1.5,  rpm: "2850", dims: "340×220×495", kg: 32,  price: 16800000, h_vi: "HCP AF-21.5 Đài Loan, DN80, Qmax 51 m³/h, có cảm biến quá nhiệt MTS", h_en: "HCP AF-21.5 Taiwan, DN80, Qmax 51 m³/h, built-in thermal protector" },
    { id: "HCP-AF43",   cat: "submersible_pump", brand: "HCP", series: "AF Sewage", model: "AF-43",   o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 100, q_min: 35,  q_max: 95,  q_unit: "m³/h", head_max: 20.0, head_unit: "m", kw: 3.7,  rpm: "1450", dims: "465×310×640", kg: 78,  price: 29500000, h_vi: "HCP AF-43 Đài Loan, DN100, 3.7 kW · cảm biến độ ẩm khoang dầu + thanh trượt", h_en: "HCP AF-43 Taiwan, DN100, 3.7 kW · moisture probe + auto-coupling" },
    { id: "HCP-AF675",  cat: "submersible_pump", brand: "HCP", series: "AF Sewage", model: "AF-67.5", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 150, q_min: 80,  q_max: 220, q_unit: "m³/h", head_max: 19.0, head_unit: "m", kw: 7.5,  rpm: "1450", dims: "610×405×795", kg: 145, price: 52000000, h_vi: "HCP AF-67.5 Đài Loan, DN150 (6\"), 7.5 kW, tối ưu CAPEX cho KCN vừa & nhỏ", h_en: "HCP AF-67.5 Taiwan, DN150 (6\"), 7.5 kW, CAPEX-optimized industrial pump" },
    { id: "HCP-AF615",  cat: "submersible_pump", brand: "HCP", series: "AF Sewage", model: "AF-615",  o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 150, q_min: 150, q_max: 350, q_unit: "m³/h", head_max: 26.0, head_unit: "m", kw: 11.0, rpm: "1450", dims: "670×445×860", kg: 195, price: 72000000, h_vi: "HCP AF-615 Đài Loan, DN150, Qmax 360 m³/h · Hmax 26m, 4 cực bền bỉ", h_en: "HCP AF-615 Taiwan, DN150, Qmax 360 m³/h · Hmax 26m, 4-pole heavy duty" },

    /* 3. SLUDGE PUMPS — RAS / IR / WAS (Tsurumi U/C · Grundfos SLV · HCP F) */
    { id: "TSU-50U2.75",  cat: "sludge_pump", brand: "Tsurumi", series: "U-Series Vortex", model: "50U2.75",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 50,  q_min: 2,  q_max: 22,  q_unit: "m³/h", head_max: 12.5, head_unit: "m", kw: 0.75, rpm: "2850", dims: "240×160×410", kg: 22,  price: 16200000, h_vi: "Cánh xoáy Vortex chuyên bơm bùn hoạt tính & xơ sợi, qua rác Ø35mm", h_en: "Vortex impeller for RAS/WAS biological sludge, 35mm solid passage" },
    { id: "TSU-80U21.5",  cat: "sludge_pump", brand: "Tsurumi", series: "U-Series Vortex", model: "80U21.5",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 80,  q_min: 10, q_max: 36,  q_unit: "m³/h", head_max: 16.5, head_unit: "m", kw: 1.5,  rpm: "2850", dims: "310×210×510", kg: 35,  price: 24500000, h_vi: "Tsurumi 80U21.5 Nhật, cánh Vortex, qua rác Ø46mm, không vỡ bông bùn", h_en: "Tsurumi 80U21.5 Japan, Vortex gentle shear, 46mm free passage" },
    { id: "TSU-80U23.7",  cat: "sludge_pump", brand: "Tsurumi", series: "U-Series Vortex", model: "80U23.7",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 80,  q_min: 25, q_max: 60,  q_unit: "m³/h", head_max: 23.5, head_unit: "m", kw: 3.7,  rpm: "2850", dims: "385×250×595", kg: 58,  price: 38500000, h_vi: "Tsurumi 80U23.7 Nhật, DN80, Qmax 61.8 m³/h · Hmax 23.5m, qua rác Ø56mm", h_en: "Tsurumi 80U23.7 Japan, DN80, Qmax 61.8 m³/h · Hmax 23.5m, 56mm passage" },
    { id: "TSU-100C45.5", cat: "sludge_pump", brand: "Tsurumi", series: "C-Series Cutter", model: "100C45.5", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 100, q_min: 50, q_max: 135, q_unit: "m³/h", head_max: 18.1, head_unit: "m", kw: 5.5,  rpm: "1450", dims: "560×360×745", kg: 112, price: 69000000, h_vi: "Cánh cắt Tungsten Carbide xé rác sợi dai, DN100, Qmax 137 m³/h · Hmax 18.1m", h_en: "Tungsten carbide cutter impeller for fibrous sludge, DN100, Qmax 137 m³/h" },

    { id: "GF-SLV-65",  cat: "sludge_pump", brand: "Grundfos", series: "SLV SuperVortex", model: "SLV.65.65.11.2", o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 65,  q_min: 3,  q_max: 35,  q_unit: "m³/h", head_max: 14.0, head_unit: "m", kw: 1.1, rpm: "2900", dims: "355×235×505", kg: 41,  price: 44000000,  h_vi: "Cánh SuperVortex chống nghẹt tuyệt đối cho bùn đặc & bùn khí", h_en: "SuperVortex free-flow impeller for heavy fibrous & gassy sludge" },
    { id: "GF-SLV-80",  cat: "sludge_pump", brand: "Grundfos", series: "SLV SuperVortex", model: "SLV.80.80.22.4", o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 80,  q_min: 18, q_max: 75,  q_unit: "m³/h", head_max: 14.5, head_unit: "m", kw: 2.2, rpm: "1450", dims: "450×310×625", kg: 74,  price: 66000000,  h_vi: "Grundfos SLV.80 4 cực Đan Mạch, qua rác Ø80mm, motor IE3", h_en: "Grundfos SLV.80 4-pole Denmark, 80mm free passage, IE3 motor" },
    { id: "GF-SLV-100", cat: "sludge_pump", brand: "Grundfos", series: "SLV SuperVortex", model: "SLV.100.100.75.4",o_vi: "Đan Mạch · G7", o_en: "Denmark · G7", tiers: ["g7"], dn: 100, q_min: 55, q_max: 165, q_unit: "m³/h", head_max: 18.0, head_unit: "m", kw: 7.5, rpm: "1450", dims: "610×420×810", kg: 156, price: 132000000, h_vi: "Grundfos SLV.100 Đan Mạch, DN100, Qmax 165 m³/h, phớt cartridge kép", h_en: "Grundfos SLV.100 Denmark, DN100, Qmax 165 m³/h, dual cartridge seal" },

    { id: "HCP-F05U", cat: "sludge_pump", brand: "HCP", series: "F-Series Vortex", model: "F-05U", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 50,  q_min: 2,  q_max: 20,  q_unit: "m³/h", head_max: 11.0, head_unit: "m", kw: 0.75, rpm: "2850", dims: "245×165×395", kg: 18, price: 9800000,  h_vi: "Bơm bùn cánh xoáy Đài Loan, chi phí thấp, bảo trì đơn giản", h_en: "Taiwan Vortex sludge pump, cost-effective, simple maintenance" },
    { id: "HCP-F21P", cat: "sludge_pump", brand: "HCP", series: "F-Series Vortex", model: "F-21P", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 80,  q_min: 10, q_max: 42,  q_unit: "m³/h", head_max: 15.0, head_unit: "m", kw: 1.5,  rpm: "2850", dims: "320×215×480", kg: 30, price: 15200000, h_vi: "HCP F-21P Đài Loan, DN80, 1.5 kW cho bơm hồi lưu bùn RAS", h_en: "HCP F-21P Taiwan, DN80, 1.5 kW for RAS sludge return" },
    { id: "HCP-F33P", cat: "sludge_pump", brand: "HCP", series: "F-Series Vortex", model: "F-33P", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 80,  q_min: 30, q_max: 85,  q_unit: "m³/h", head_max: 17.0, head_unit: "m", kw: 3.7,  rpm: "1450", dims: "430×285×605", kg: 64, price: 27500000, h_vi: "HCP F-33P Đài Loan, DN80, 3.7 kW 4 cực cho trạm KCN 1000–5000 m³/ng", h_en: "HCP F-33P Taiwan, DN80, 3.7 kW 4-pole for medium industrial WWTPs" },

    /* 4. SUBMERSIBLE MIXERS (Tsurumi MR Japan · Flygt SR Sweden G7 · Evak Taiwan) */
    { id: "TSU-MR21-400", cat: "submersible_mixer", brand: "Tsurumi", series: "MR Direct-Drive", model: "MR21NF400", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 200, q_min: 10,  q_max: 60,  q_unit: "m³ bể", head_max: 80,  head_unit: "N", kw: 0.4,  rpm: "1420", dims: "520×220×240", kg: 26,  price: 29000000,  h_vi: "Cánh Inox Ø200mm, lưu lượng tạo dòng 2.8 m³/ph, lực đẩy 80 N, kèm bộ nâng hạ TOMR", h_en: "SS propeller Ø200mm, 2.8 m³/min jet flow, 80 N thrust, TOMR guide rail" },
    { id: "TSU-MR21-750", cat: "submersible_mixer", brand: "Tsurumi", series: "MR Direct-Drive", model: "MR21NF750", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 200, q_min: 40,  q_max: 120, q_unit: "m³ bể", head_max: 130, head_unit: "N", kw: 0.75, rpm: "1410", dims: "545×220×245", kg: 30,  price: 36500000,  h_vi: "Cánh Inox Ø200mm, 3.6 m³/ph, lực đẩy 130 N, lọt cửa thăm 400×580mm", h_en: "SS propeller Ø200mm, 3.6 m³/min jet flow, 130 N thrust, fits 400×580mm hatch" },
    { id: "TSU-MR31-1.5", cat: "submersible_mixer", brand: "Tsurumi", series: "MR Direct-Drive", model: "MR31NF1.5", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 300, q_min: 100, q_max: 240, q_unit: "m³ bể", head_max: 195, head_unit: "N", kw: 1.5,  rpm: "910",  dims: "695×300×320", kg: 68,  price: 58000000,  h_vi: "6 cực 910 RPM, cánh Ø300mm, 7.5 m³/ph, lực đẩy 195 N, cảm biến rò nước buồng dầu", h_en: "6-pole 910 RPM, Ø300mm propeller, 7.5 m³/min, 195 N thrust, oil leak sensor" },
    { id: "TSU-MR42-3.0", cat: "submersible_mixer", brand: "Tsurumi", series: "MR Direct-Drive", model: "MR42NF3.0", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 400, q_min: 200, q_max: 480, q_unit: "m³ bể", head_max: 465, head_unit: "N", kw: 3.0,  rpm: "730",  dims: "830×400×420", kg: 112, price: 89000000,  h_vi: "8 cực 730 RPM, cánh Ø400mm, 13.0 m³/ph, lực đẩy 465 N cho bể Anoxic lớn", h_en: "8-pole 730 RPM, Ø400mm propeller, 13.0 m³/min, 465 N thrust for large Anoxic tanks" },

    { id: "FLYGT-SR4620", cat: "submersible_mixer", brand: "Xylem Flygt", series: "SR 4600 Compact", model: "SR 4620", o_vi: "Thụy Điển · G7", o_en: "Sweden · G7", tiers: ["g7"], dn: 210, q_min: 20,  q_max: 140, q_unit: "m³ bể", head_max: 300, head_unit: "N", kw: 1.5, rpm: "1450", dims: "580×210×250", kg: 36, price: 78000000,  h_vi: "Flygt SR 4620 Thụy Điển, cánh SUS316L chống bám rác, phớt Active Seal™", h_en: "Flygt SR 4620 Sweden, 316L backswept non-clog blade, Active Seal™" },
    { id: "FLYGT-SR4630", cat: "submersible_mixer", brand: "Xylem Flygt", series: "SR 4600 Compact", model: "SR 4630", o_vi: "Thụy Điển · G7", o_en: "Sweden · G7", tiers: ["g7"], dn: 368, q_min: 100, q_max: 280, q_unit: "m³ bể", head_max: 500, head_unit: "N", kw: 1.9, rpm: "950",  dims: "720×368×390", kg: 52, price: 112000000, h_vi: "Flygt SR 4630 Thụy Điển, cánh Ø368mm, lực đẩy 200–500 N, thanh dẫn hướng 50×50mm", h_en: "Flygt SR 4630 Sweden, Ø368mm blade, 200–500 N thrust, 50×50mm guide bar" },
    { id: "FLYGT-SR4640", cat: "submersible_mixer", brand: "Xylem Flygt", series: "SR 4600 Compact", model: "SR 4640", o_vi: "Thụy Điển · G7", o_en: "Sweden · G7", tiers: ["g7"], dn: 368, q_min: 220, q_max: 550, q_unit: "m³ bể", head_max: 800, head_unit: "N", kw: 3.0, rpm: "950",  dims: "760×368×390", kg: 58, price: 145000000, h_vi: "Flygt SR 4640 Thụy Điển, lực đẩy tới 800 N, cách điện Class H 180°C", h_en: "Flygt SR 4640 Sweden, up to 800 N thrust, Class H 180°C insulation" },

    { id: "EVAK-EM075", cat: "submersible_mixer", brand: "Evak", series: "EM Mixer", model: "EM-5.10 (0.75 kW)", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 210, q_min: 15,  q_max: 110, q_unit: "m³ bể", head_max: 115, head_unit: "N", kw: 0.75, rpm: "1450", dims: "510×210×230", kg: 28, price: 21500000, h_vi: "Khuấy chìm Đài Loan kinh tế, cánh Inox 304, phớt kép SiC", h_en: "Taiwan economy submersible mixer, SS304 propeller, dual SiC seal" },
    { id: "EVAK-EM150", cat: "submersible_mixer", brand: "Evak", series: "EM Mixer", model: "EM-5.20 (1.5 kW)",  o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 260, q_min: 90,  q_max: 260, q_unit: "m³ bể", head_max: 210, head_unit: "N", kw: 1.5,  rpm: "960",  dims: "620×260×285", kg: 45, price: 32500000, h_vi: "Evak 1.5 kW Đài Loan, kèm bộ nâng cáp & thanh trượt SUS304", h_en: "Evak 1.5 kW Taiwan, incl. lifting davit & SS304 guide rail" },

    /* 5. FINE BUBBLE DIFFUSERS (SSI USA · Jäger Germany G7 · Longtech Taiwan) */
    { id: "SSI-AFD270", cat: "diffuser", brand: "SSI Aeration", series: "AFD 9-Inch",  model: "AFD270 (9\")",  o_vi: "Mỹ", o_en: "USA", tiers: ["standard"], dn: 270, q_min: 2.5, q_max: 5.0, q_unit: "Nm³/h", head_max: 12, head_unit: "Nm³/h max", kw: 0, rpm: "—", dims: "Ø270×65", kg: 0.9, price: 620000,  h_vi: "Màng EPDM 6.600 khe siêu mịn, lưu lượng thiết kế 2.5–5.0 Nm³/h (max 12), ren 3/4\" NPT", h_en: "EPDM membrane 6,600 micro-slits, design 2.5–5.0 Nm³/h (max 12), 3/4\" NPT" },
    { id: "SSI-AFD350", cat: "diffuser", brand: "SSI Aeration", series: "AFD 12-Inch", model: "AFD350 (12\")", o_vi: "Mỹ", o_en: "USA", tiers: ["standard"], dn: 350, q_min: 4.2, q_max: 8.3, q_unit: "Nm³/h", head_max: 20, head_unit: "Nm³/h max", kw: 0, rpm: "—", dims: "Ø350×75", kg: 1.5, price: 980000,  h_vi: "Màng EPDM 10.155 khe, SOTE cao, 4.2–8.3 Nm³/h (max 20) — giảm 40% số đĩa cho bể lớn", h_en: "EPDM 10,155 slits, high SOTE, 4.2–8.3 Nm³/h (max 20) — cuts diffuser count 40%" },
    { id: "JAGER-HD270",cat: "diffuser", brand: "Jäger",        series: "JetFlex HD",  model: "HD 270 (9\")",  o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 270, q_min: 2.0, q_max: 6.0, q_unit: "Nm³/h", head_max: 10, head_unit: "Nm³/h max", kw: 0, rpm: "—", dims: "Ø270×62", kg: 0.9, price: 890000,  h_vi: "JetFlex HD270 Đức, màng EPDM chịu dầu/hóa chất tuổi thọ 8–10 năm, 2–6 Nm³/h", h_en: "German JetFlex HD270, long-life EPDM membrane (8–10 yrs), 2–6 Nm³/h" },
    { id: "JAGER-HD340",cat: "diffuser", brand: "Jäger",        series: "JetFlex HD",  model: "HD 340 (12\")", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 340, q_min: 5.0, q_max: 12.0,q_unit: "Nm³/h", head_max: 15, head_unit: "Nm³/h max", kw: 0, rpm: "—", dims: "Ø346×72", kg: 1.4, price: 1380000, h_vi: "JetFlex HD340 Đức, 5–12 Nm³/h (max 15), tổn thất áp thấp cho KCN lưu lượng lớn", h_en: "German JetFlex HD340, 5–12 Nm³/h (max 15), ultra-low headloss" },
    { id: "LT-LTD270",  cat: "diffuser", brand: "Longtech",     series: "LTD EPDM",    model: "LTD-270 (9\")", o_vi: "Đài Loan", o_en: "Taiwan", tiers: ["economy"], dn: 270, q_min: 2.0, q_max: 4.5, q_unit: "Nm³/h", head_max: 8,  head_unit: "Nm³/h max", kw: 0, rpm: "—", dims: "Ø270×65", kg: 0.85,price: 420000,  h_vi: "Đĩa khí tinh EPDM Đài Loan, kèm van 1 chiều chống tràn bùn vào ống khí", h_en: "Taiwan EPDM fine disc diffuser with integral anti-backflow check valve" },

    /* 6. CHEMICAL DOSING PUMPS (OBL Italy · ProMinent Germany G7 · Seko Italy) */
    { id: "OBL-M31",   cat: "dosing_pump", brand: "OBL", series: "M-Series Blackline", model: "M-31",   o_vi: "Italy", o_en: "Italy", tiers: ["standard"], dn: 15, q_min: 3,   q_max: 31,  q_unit: "L/h", head_max: 10, head_unit: "bar", kw: 0.25, rpm: "95 spm",  dims: "310×195×280", kg: 11, price: 15500000, h_vi: "Màng cơ khí PTFE đa lớp, đầu bơm PP/PVDF chịu NaOCl/PAC/NaOH, 31 L/h @ 10 bar", h_en: "Multi-layer PTFE mechanical diaphragm, PP/PVDF head, 31 L/h @ 10 bar" },
    { id: "OBL-M75",   cat: "dosing_pump", brand: "OBL", series: "M-Series Blackline", model: "M-75",   o_vi: "Italy", o_en: "Italy", tiers: ["standard"], dn: 15, q_min: 15,  q_max: 75,  q_unit: "L/h", head_max: 6,  head_unit: "bar", kw: 0.25, rpm: "70 spm",  dims: "325×205×290", kg: 12, price: 17500000, h_vi: "OBL M-75 Ý, 75 L/h @ 6 bar, màng Ø108mm, chỉnh lưu lượng tuyến tính 0–100%", h_en: "OBL M-75 Italy, 75 L/h @ 6 bar, Ø108mm diaphragm, linear stroke control" },
    { id: "OBL-M101",  cat: "dosing_pump", brand: "OBL", series: "M-Series Blackline", model: "M-101",  o_vi: "Italy", o_en: "Italy", tiers: ["standard"], dn: 15, q_min: 20,  q_max: 101, q_unit: "L/h", head_max: 6,  head_unit: "bar", kw: 0.37, rpm: "95 spm",  dims: "330×205×295", kg: 13, price: 19200000, h_vi: "OBL M-101 Ý, 101 L/h @ 6 bar, phổ biến nhất cho châm Clorin & PAC tại VN", h_en: "OBL M-101 Italy, 101 L/h @ 6 bar, industry standard for NaOCl & PAC dosing" },
    { id: "OBL-M155",  cat: "dosing_pump", brand: "OBL", series: "M-Series Blackline", model: "M-155",  o_vi: "Italy", o_en: "Italy", tiers: ["standard"], dn: 15, q_min: 40,  q_max: 155, q_unit: "L/h", head_max: 6,  head_unit: "bar", kw: 0.37, rpm: "155 spm", dims: "335×210×300", kg: 14, price: 21800000, h_vi: "OBL M-155 Ý, 155 L/h @ 6 bar, tùy chọn điều khiển tín hiệu 4–20mA về PLC", h_en: "OBL M-155 Italy, 155 L/h @ 6 bar, optional 4–20mA PLC actuator" },
    { id: "OBL-MC261", cat: "dosing_pump", brand: "OBL", series: "MC-Series",          model: "MC-261", o_vi: "Italy", o_en: "Italy", tiers: ["standard"], dn: 20, q_min: 80,  q_max: 260, q_unit: "L/h", head_max: 7,  head_unit: "bar", kw: 0.55, rpm: "95 spm",  dims: "410×250×360", kg: 22, price: 28500000, h_vi: "OBL MC-261 Ý, 260 L/h @ 7 bar, kết nối DN20 cho trạm KCN 2000–10000 m³/ng", h_en: "OBL MC-261 Italy, 260 L/h @ 7 bar, DN20 for large industrial dosing" },

    { id: "PRO-BETA1005", cat: "dosing_pump", brand: "ProMinent", series: "Beta/4b",       model: "Beta/4b 1005",      o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 10, q_min: 0.5, q_max: 4.4, q_unit: "L/h", head_max: 10, head_unit: "bar", kw: 0.02, rpm: "180 spm", dims: "215×120×175", kg: 3.5, price: 18500000, h_vi: "Định lượng điện từ thông minh Đức, 4.4 L/h @ 10 bar, đầu PVDF chịu hóa chất mạnh", h_en: "German solenoid smart dosing pump, 4.4 L/h @ 10 bar, PVDF liquid end" },
    { id: "PRO-S1CB042",  cat: "dosing_pump", brand: "ProMinent", series: "Sigma/1 S1Cb",  model: "S1Cb 07042",        o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 15, q_min: 8,   q_max: 42,  q_unit: "L/h", head_max: 7,  head_unit: "bar", kw: 0.18, rpm: "Smart",   dims: "335×200×280", kg: 11,  price: 38000000, h_vi: "ProMinent Sigma/1 S1Cb Đức, màng an toàn đa lớp + màn hình HMI + 4–20mA", h_en: "ProMinent Sigma/1 S1Cb Germany, multi-layer safety diaphragm + HMI + 4–20mA" },
    { id: "PRO-S2CB140",  cat: "dosing_pump", brand: "ProMinent", series: "Sigma/2 S2Cb",  model: "S2Cb 10140",        o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 20, q_min: 35,  q_max: 140, q_unit: "L/h", head_max: 10, head_unit: "bar", kw: 0.37, rpm: "Smart",   dims: "420×245×350", kg: 18,  price: 54000000, h_vi: "ProMinent Sigma/2 S2Cb Đức, 140 L/h @ 10 bar, bảo vệ quá tải điện tử tích hợp", h_en: "ProMinent Sigma/2 S2Cb Germany, 140 L/h @ 10 bar, electronic overload shutdown" },
    { id: "PRO-S2CB350",  cat: "dosing_pump", brand: "ProMinent", series: "Sigma/2 S2Cb",  model: "S2Cb 04350",        o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 25, q_min: 100, q_max: 353, q_unit: "L/h", head_max: 4,  head_unit: "bar", kw: 0.55, rpm: "Smart",   dims: "445×265×380", kg: 24,  price: 68000000, h_vi: "ProMinent Sigma/2 S2Cb Đức, 353 L/h @ 4 bar cho châm PAC/NaOH lưu lượng cao", h_en: "ProMinent Sigma/2 S2Cb Germany, 353 L/h @ 4 bar for high-flow chemical dosing" },

    { id: "SEKO-APG603",  cat: "dosing_pump", brand: "Seko", series: "Tekna / Spring", model: "Tekna APG603",    o_vi: "Ý / TQ", o_en: "Italy / CN", tiers: ["economy"], dn: 10, q_min: 1,  q_max: 8,   q_unit: "L/h", head_max: 12, head_unit: "bar", kw: 0.02, rpm: "160 spm", dims: "210×118×170", kg: 3.2, price: 7800000,  h_vi: "Seko Tekna đầu PVDF chuẩn, chịu hầu hết hóa chất XLNT, giá kinh tế", h_en: "Seko Tekna PVDF head standard, broad chemical compatibility, budget tier" },
    { id: "SEKO-MS1A064", cat: "dosing_pump", brand: "Seko", series: "Spring MS1",     model: "Spring MS1A064A", o_vi: "Ý / TQ", o_en: "Italy / CN", tiers: ["economy"], dn: 15, q_min: 10, q_max: 60,  q_unit: "L/h", head_max: 10, head_unit: "bar", kw: 0.25, rpm: "78 spm",  dims: "310×195×270", kg: 10,  price: 11500000, h_vi: "Seko Spring MS1 màng PTFE, 60 L/h @ 10 bar, bảo dưỡng nhanh", h_en: "Seko Spring MS1 PTFE diaphragm, 60 L/h @ 10 bar" },
    { id: "SEKO-MS1C108", cat: "dosing_pump", brand: "Seko", series: "Spring MS1",     model: "Spring MS1C108A", o_vi: "Ý / TQ", o_en: "Italy / CN", tiers: ["economy"], dn: 20, q_min: 45, q_max: 240, q_unit: "L/h", head_max: 5,  head_unit: "bar", kw: 0.37, rpm: "116 spm", dims: "365×220×310", kg: 15,  price: 16200000, h_vi: "Seko Spring MS1C 240 L/h @ 5 bar, tối ưu chi phí đầu tư trạm KCN", h_en: "Seko Spring MS1C 240 L/h @ 5 bar, CAPEX-friendly" },

    /* 7. SLUDGE DEWATERING SCREW PRESS (Amcon Volute Japan · Huber Q-PRESS G7 · DDTP VN) */
    { id: "AMCON-ES131", cat: "sludge_dewatering", brand: "AMCON", series: "Volute ES", model: "ES-131", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 130, q_min: 3,  q_max: 9,   q_unit: "kgDS/h", head_max: 20, head_unit: "%DS bánh", kw: 0.3,  rpm: "2–4", dims: "1880×720×1160",  kg: 220,  price: 215000000, h_vi: "1 trục Ø130mm, 4–9 kgDS/h, siêu tiết kiệm điện (0.3 kW), tự rửa chống nghẹt", h_en: "Single Ø130mm drum, 4–9 kg-DS/h, ultra-low 0.3 kW, self-cleaning rings" },
    { id: "AMCON-ES201", cat: "sludge_dewatering", brand: "AMCON", series: "Volute ES", model: "ES-201", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 200, q_min: 8,  q_max: 20,  q_unit: "kgDS/h", head_max: 22, head_unit: "%DS bánh", kw: 0.4,  rpm: "2–4", dims: "2501×910×1320",  kg: 420,  price: 340000000, h_vi: "1 trục Ø200mm, 8–20 kgDS/h, chạy 24h không người trực, kèm bể keo tụ tích hợp", h_en: "Single Ø200mm drum, 8–20 kg-DS/h, unmanned 24h duty, integral floc tank" },
    { id: "AMCON-ES301", cat: "sludge_dewatering", brand: "AMCON", series: "Volute ES", model: "ES-301", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 300, q_min: 18, q_max: 50,  q_unit: "kgDS/h", head_max: 22, head_unit: "%DS bánh", kw: 0.8,  rpm: "2–4", dims: "3250×990×1680",  kg: 840,  price: 540000000, h_vi: "1 trục Ø300mm, 18–50 kgDS/h, chỉ tiêu thụ 0.8 kW, ít nước rửa, không ồn", h_en: "Single Ø300mm drum, 18–50 kg-DS/h, 0.8 kW power, low washwater & noise" },
    { id: "AMCON-ES352", cat: "sludge_dewatering", brand: "AMCON", series: "Volute ES", model: "ES-352", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard"], dn: 350, q_min: 50, q_max: 180, q_unit: "kgDS/h", head_max: 23, head_unit: "%DS bánh", kw: 3.75, rpm: "2–4", dims: "4144×1550×2250", kg: 2550, price: 960000000, h_vi: "2 trục song song Ø350mm, 72–180 kgDS/h cho trạm KCN 2.000–10.000 m³/ng", h_en: "Dual Ø350mm drums, 72–180 kg-DS/h for 2,000–10,000 m³/d industrial plants" },

    { id: "HUBER-QP280", cat: "sludge_dewatering", brand: "HUBER", series: "Q-PRESS®", model: "Q-PRESS 280",   o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 280, q_min: 10, q_max: 110, q_unit: "kgDS/h", head_max: 25, head_unit: "%DS bánh", kw: 0.55, rpm: "<1.4", dims: "3100×950×1550",  kg: 740,  price: 680000000,  h_vi: "Ép vít nón khí nén kín mùi Đức SUS304/316, 15–110 kgDS/h, độ khô bánh 18–27%", h_en: "German enclosed pneumatic-cone screw press, 15–110 kg-DS/h, 18–27% cake DS" },
    { id: "HUBER-QP440", cat: "sludge_dewatering", brand: "HUBER", series: "Q-PRESS®", model: "Q-PRESS 440.2", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 440, q_min: 30, q_max: 220, q_unit: "kgDS/h", head_max: 26, head_unit: "%DS bánh", kw: 1.5,  rpm: "<1.4", dims: "4200×1250×1850", kg: 1500, price: 1180000000, h_vi: "Huber Q-PRESS 440.2 Đức, 30–220 kgDS/h (2.5–9.5 m³/h bùn), 1.5 kW", h_en: "Huber Q-PRESS 440.2 Germany, 30–220 kg-DS/h (2.5–9.5 m³/h), 1.5 kW" },
    { id: "HUBER-QP620", cat: "sludge_dewatering", brand: "HUBER", series: "Q-PRESS®", model: "Q-PRESS 620.2", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 620, q_min: 60, q_max: 440, q_unit: "kgDS/h", head_max: 27, head_unit: "%DS bánh", kw: 2.2,  rpm: "<1.4", dims: "5100×1520×2150", kg: 2700, price: 1750000000, h_vi: "Huber Q-PRESS 620.2 Đức, 60–440 kgDS/h cho nhà máy tập trung lớn", h_en: "Huber Q-PRESS 620.2 Germany, 60–440 kg-DS/h for large central WWTPs" },

    { id: "DDTP-MSP131", cat: "sludge_dewatering", brand: "DDTP", series: "Multi-Disc VN", model: "DDTP-MSP-131", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["economy"], dn: 130, q_min: 3,  q_max: 10,  q_unit: "kgDS/h", head_max: 20, head_unit: "%DS bánh", kw: 0.55, rpm: "2–5", dims: "1950×780×1220",  kg: 260,  price: 125000000, h_vi: "Đại Đồng Tiến Phát SUS304 sản xuất tại VN, phụ tùng sẵn, bảo hành nhanh", h_en: "Vietnam-built SS304 multi-disc screw press, local spares & rapid service" },
    { id: "DDTP-MSP201", cat: "sludge_dewatering", brand: "DDTP", series: "Multi-Disc VN", model: "DDTP-MSP-201", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["economy"], dn: 200, q_min: 8,  q_max: 25,  q_unit: "kgDS/h", head_max: 20, head_unit: "%DS bánh", kw: 0.75, rpm: "2–5", dims: "2600×950×1380",  kg: 460,  price: 195000000, h_vi: "DDTP-MSP-201 Việt Nam, 8–25 kgDS/h, kèm bồn pha Polymer 1000L", h_en: "DDTP-MSP-201 Vietnam, 8–25 kg-DS/h, incl. 1000L polymer skid" },
    { id: "DDTP-MSP301", cat: "sludge_dewatering", brand: "DDTP", series: "Multi-Disc VN", model: "DDTP-MSP-301", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["economy"], dn: 300, q_min: 20, q_max: 60,  q_unit: "kgDS/h", head_max: 21, head_unit: "%DS bánh", kw: 1.5,  rpm: "2–5", dims: "3350×1050×1720", kg: 890,  price: 315000000, h_vi: "DDTP-MSP-301 Việt Nam, 20–60 kgDS/h, tối ưu 40% chi phí so với hàng nhập", h_en: "DDTP-MSP-301 Vietnam, 20–60 kg-DS/h, 40% CAPEX savings" },
    { id: "DDTP-MSP352", cat: "sludge_dewatering", brand: "DDTP", series: "Multi-Disc VN", model: "DDTP-MSP-352", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["economy"], dn: 350, q_min: 55, q_max: 190, q_unit: "kgDS/h", head_max: 22, head_unit: "%DS bánh", kw: 4.0,  rpm: "2–5", dims: "4200×1580×2280", kg: 2600, price: 540000000, h_vi: "DDTP-MSP-352 đôi Việt Nam, 55–190 kgDS/h cho KCN lớn", h_en: "DDTP-MSP-352 dual-screw Vietnam, 55–190 kg-DS/h" },

    /* 8. MBBR MEDIA & MBR MEMBRANE MODULES (AnoxKaldnes · Toray · Kubota · VN-HDPE) */
    { id: "AK-K3",        cat: "bio_media_mbr", sub: "MBBR", brand: "Veolia AnoxKaldnes", series: "Kaldnes® HDPE", model: "AnoxK™3 (K3)",   o_vi: "Thụy Điển · G7", o_en: "Sweden · G7", tiers: ["g7"],       dn: 25,  q_min: 1, q_max: 5000, q_unit: "m³", head_max: 500, head_unit: "m²/m³ SSA", kw: 0, rpm: "—", dims: "Ø25×10mm", kg: 95, price: 6800000, h_vi: "Giá thể nguyên sinh chính hãng Thụy Điển, SSA bảo vệ 500 m²/m³, tuổi thọ >15 năm", h_en: "Original virgin HDPE K3 media, 500 m²/m³ protected SSA, >15 yr life" },
    { id: "MBBR-K3-STD",  cat: "bio_media_mbr", sub: "MBBR", brand: "AquaBio / Taiwan",   series: "HDPE Virgin K3",model: "MBBR-K3 (Ø25×10)",o_vi: "Đài Loan",       o_en: "Taiwan",      tiers: ["standard"], dn: 25,  q_min: 1, q_max: 5000, q_unit: "m³", head_max: 500, head_unit: "m²/m³ SSA", kw: 0, rpm: "—", dims: "Ø25×10mm", kg: 95, price: 3850000, h_vi: "Giá thể HDPE nguyên sinh Đài Loan, SSA ≥500 m²/m³, kèm lưới chắn Inox khe 6mm", h_en: "Virgin HDPE K3 media, SSA ≥500 m²/m³, incl. SS304 6mm retention screens" },
    { id: "MBBR-K3-VN",   cat: "bio_media_mbr", sub: "MBBR", brand: "VN-Polymer",         series: "HDPE K3 VN",    model: "MBBR-K3-VN",      o_vi: "Việt Nam",       o_en: "Vietnam",     tiers: ["economy"],  dn: 25,  q_min: 1, q_max: 5000, q_unit: "m³", head_max: 500, head_unit: "m²/m³ SSA", kw: 0, rpm: "—", dims: "Ø25×10mm", kg: 92, price: 2750000, h_vi: "Giá thể MBBR K3 sản xuất tại Việt Nam, tỷ trọng 0.96 g/cm³, giao ngay", h_en: "Local Vietnam HDPE K3 media, 0.96 g/cm³ density, fast delivery" },

    { id: "TORAY-TMR140-50",  cat: "bio_media_mbr", sub: "MBR", brand: "Toray",  series: "MEMBRAY™ PVDF", model: "TMR140-050S (70 m²)",  o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard", "economy"], dn: 50,  q_min: 10,  q_max: 140,  q_unit: "m² màng", head_max: 0.08, head_unit: "µm", kw: 0, rpm: "—", dims: "810×950×2100",  kg: 400,  price: 112000000, h_vi: "Màng tấm phẳng PVDF 0.08 µm Nhật Bản, 50 tấm = 70 m²/module, chịu NaOCl CIP cao", h_en: "Japanese PVDF flat-sheet 0.08 µm, 50 elements = 70 m²/module, high CIP tolerance" },
    { id: "TORAY-TMR140-100", cat: "bio_media_mbr", sub: "MBR", brand: "Toray",  series: "MEMBRAY™ PVDF", model: "TMR140-100S (140 m²)", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard", "economy"], dn: 80,  q_min: 120, q_max: 600,  q_unit: "m² màng", head_max: 0.08, head_unit: "µm", kw: 0, rpm: "—", dims: "810×1620×2100", kg: 695,  price: 205000000, h_vi: "Toray TMR140-100S Nhật, 100 tấm = 140 m²/module, đi kèm giàn thổi khí rửa màng", h_en: "Toray TMR140-100S Japan, 100 elements = 140 m²/module, incl. air scour diffuser" },
    { id: "TORAY-TMR140-200", cat: "bio_media_mbr", sub: "MBR", brand: "Toray",  series: "MEMBRAY™ PVDF", model: "TMR140-200W (280 m²)", o_vi: "Nhật Bản", o_en: "Japan", tiers: ["standard", "economy"], dn: 100, q_min: 450, q_max: 9000, q_unit: "m² màng", head_max: 0.08, head_unit: "µm", kw: 0, rpm: "—", dims: "840×3260×2100", kg: 1430, price: 385000000, h_vi: "Toray TMR140-200W Nhật, 200 tấm = 280 m²/module cho trạm MBR công suất lớn", h_en: "Toray TMR140-200W Japan, 200 elements = 280 m²/module for large MBR plants" },
    { id: "KUBOTA-EK300",     cat: "bio_media_mbr", sub: "MBR", brand: "Kubota", series: "SMU Double-Deck",model: "EK-300 (300 m²)",     o_vi: "Nhật / G7",o_en: "Japan / G7", tiers: ["g7"], dn: 100, q_min: 10,  q_max: 9000, q_unit: "m² màng", head_max: 0.2,  head_unit: "µm", kw: 0, rpm: "—", dims: "600×2201×3506", kg: 1220, price: 495000000, h_vi: "Màng tấm phẳng 2 tầng Kubota EK-300 (300 m²/module), màng Chlorinated PE siêu bền", h_en: "Kubota EK-300 double-deck SMU (300 m²/module), ultra-durable CPE flat sheet" },

    /* 9. MECHANICAL FINE SCREENS (Huber ROTAMAT Ro9 G7 · VN SUS304) */
    { id: "HUBER-RO9-300", cat: "fine_screen", brand: "HUBER", series: "ROTAMAT® Ro9", model: "Ro9 Ø300 (khe 3mm)", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 300, q_min: 5,   q_max: 90,  q_unit: "m³/h", head_max: 40, head_unit: "%DS ép rác", kw: 1.1, rpm: "Vít tải", dims: "3200×650×1850", kg: 320, price: 385000000, h_vi: "Tích hợp tách rác + rửa + ép khử nước 35–40% DS trong 1 máy, SUS304 ngâm tẩy axit", h_en: "All-in-one screening, washing & 35–40% DS compaction, acid-pickled SS304" },
    { id: "HUBER-RO9-500", cat: "fine_screen", brand: "HUBER", series: "ROTAMAT® Ro9", model: "Ro9 Ø500 (khe 3mm)", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 500, q_min: 80,  q_max: 280, q_unit: "m³/h", head_max: 40, head_unit: "%DS ép rác", kw: 1.5, rpm: "Vít tải", dims: "3900×850×2200", kg: 520, price: 540000000, h_vi: "Huber ROTAMAT Ro9 Ø500 Đức, lưu lượng đỉnh tới 280 m³/h, hoàn toàn kín mùi", h_en: "Huber ROTAMAT Ro9 Ø500 Germany, peak up to 280 m³/h, odor-enclosed" },
    { id: "HUBER-RO9-700", cat: "fine_screen", brand: "HUBER", series: "ROTAMAT® Ro9", model: "Ro9 Ø700 (khe 3mm)", o_vi: "Đức · G7", o_en: "Germany · G7", tiers: ["g7"], dn: 700, q_min: 240, q_max: 650, q_unit: "m³/h", head_max: 40, head_unit: "%DS ép rác", kw: 1.5, rpm: "Vít tải", dims: "4500×1050×2600",kg: 760, price: 720000000, h_vi: "Huber ROTAMAT Ro9 Ø700 Đức cho trạm XLNT tập trung lưu lượng lớn", h_en: "Huber ROTAMAT Ro9 Ø700 Germany for high-flow central WWTPs" },

    { id: "VN-SCR-300", cat: "fine_screen", brand: "VN-SUS304", series: "Lược rác tinh tự động", model: "SCR-TINH-300 (khe 3mm)", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["standard", "economy"], dn: 300, q_min: 5,   q_max: 90,  q_unit: "m³/h", head_max: 3, head_unit: "mm khe", kw: 0.75, rpm: "Cào xích", dims: "2100×520×1450", kg: 165, price: 68000000,  h_vi: "Gia công Inox 304 khe 3mm, động cơ giảm tốc SEW/Nord + giỏ rác Inox dự phòng", h_en: "Fabricated SS304 3mm fine screen, geared motor + manual bypass basket" },
    { id: "VN-SCR-500", cat: "fine_screen", brand: "VN-SUS304", series: "Lược rác tinh tự động", model: "SCR-TINH-500 (khe 3mm)", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["standard", "economy"], dn: 500, q_min: 80,  q_max: 260, q_unit: "m³/h", head_max: 3, head_unit: "mm khe", kw: 1.1,  rpm: "Cào xích", dims: "2600×720×1750", kg: 265, price: 118000000, h_vi: "Lược rác trống quay / cào xích Inox 304 khe 3mm, cảm biến chênh mức tự chạy", h_en: "SS304 rotary drum / step screen 3mm, level-triggered auto operation" },
    { id: "VN-SCR-800", cat: "fine_screen", brand: "VN-SUS304", series: "Lược rác tinh tự động", model: "SCR-TINH-800 (khe 3mm)", o_vi: "Việt Nam", o_en: "Vietnam", tiers: ["standard", "economy"], dn: 800, q_min: 220, q_max: 650, q_unit: "m³/h", head_max: 3, head_unit: "mm khe", kw: 1.5,  rpm: "Cào xích", dims: "3200×980×2100", kg: 420, price: 185000000, h_vi: "Lược rác tinh công suất lớn Inox 304 + vít tải ép rác đầu ra", h_en: "High-capacity SS304 fine screen with screenings compactor screw" },

    /* 10. ODOR CONTROL SCRUBBERS (FRP Carbon/Biofilter) */
    { id: "OC-FRP-1500",  cat: "odor_control", brand: "WaterTech FRP", series: "Tháp khử mùi FRP", model: "OC-FRP-1500",  o_vi: "Việt Nam / Đài", o_en: "VN / Taiwan", tiers: ["standard", "economy", "g7"], dn: 250, q_min: 500,   q_max: 1800,  q_unit: "m³/h", head_max: 1200, head_unit: "Pa", kw: 1.5,  rpm: "Quạt FRP", dims: "Ø900×2800",  kg: 240,  price: 98000000,  h_vi: "Tháp hấp phụ than hoạt tính FRP + quạt ly tâm PP chống ăn mòn H2S/NH3, 1.500 m³/h", h_en: "FRP activated-carbon tower + corrosion-proof PP centrifugal fan, 1,500 m³/h" },
    { id: "OC-FRP-3500",  cat: "odor_control", brand: "WaterTech FRP", series: "Tháp khử mùi FRP", model: "OC-FRP-3500",  o_vi: "Việt Nam / Đài", o_en: "VN / Taiwan", tiers: ["standard", "economy", "g7"], dn: 350, q_min: 1800,  q_max: 4200,  q_unit: "m³/h", head_max: 1500, head_unit: "Pa", kw: 3.0,  rpm: "Quạt FRP", dims: "Ø1200×3200", kg: 410,  price: 155000000, h_vi: "Tháp khử mùi 2 tầng (rửa kiềm + than hoạt tính) FRP 3.500 m³/h, ống thu uPVC", h_en: "2-stage caustic scrubber + carbon FRP tower 3,500 m³/h with uPVC ductwork" },
    { id: "OC-FRP-8000",  cat: "odor_control", brand: "WaterTech FRP", series: "Tháp khử mùi FRP", model: "OC-FRP-8000",  o_vi: "Việt Nam / Đài", o_en: "VN / Taiwan", tiers: ["standard", "economy", "g7"], dn: 450, q_min: 4200,  q_max: 9500,  q_unit: "m³/h", head_max: 1800, head_unit: "Pa", kw: 5.5,  rpm: "Quạt FRP", dims: "Ø1600×3800", kg: 720,  price: 265000000, h_vi: "Cụm khử mùi FRP 8.000 m³/h thu khí kín từ TK-01, TK-02 & TK-10 nén bùn", h_en: "8,000 m³/h FRP odor scrubber extracting from TK-01, TK-02 & TK-10" },
    { id: "OC-FRP-18000", cat: "odor_control", brand: "WaterTech FRP", series: "Tháp khử mùi FRP", model: "OC-FRP-18000", o_vi: "Việt Nam / Đài", o_en: "VN / Taiwan", tiers: ["standard", "economy", "g7"], dn: 600, q_min: 9500,  q_max: 24000, q_unit: "m³/h", head_max: 2200, head_unit: "Pa", kw: 11.0, rpm: "Quạt FRP", dims: "Ø2200×4600", kg: 1350, price: 415000000, h_vi: "Hệ tháp khử mùi KCN công suất lớn 18.000 m³/h (2 quạt N+1 + bồn NaOH tuần hoàn)", h_en: "Large industrial 18,000 m³/h FRP scrubber (N+1 fans + caustic recirc sump)" },

    /* 11. ICA INSTRUMENTATION SUITES (Hach · Endress+Hauser G7 · Supmea) */
    { id: "HACH-ICA-STD", cat: "ica_instrumentation", brand: "Hach",            series: "SC4500 + LDO2",       model: "SC4500 + LDO2 + pHD + FT",         o_vi: "Mỹ / Đức",      o_en: "USA / DE",      tiers: ["standard"], dn: 100, q_min: 1, q_max: 99999, q_unit: "bộ", head_max: 20, head_unit: "mA / Modbus", kw: 0.2, rpm: "Online", dims: "Tủ IP66 + 6 đầu dò", kg: 28, price: 145000000, h_vi: "Đầu dò DO quang học LDO2 không cần màng, pH vi sai pHD sc, siêu âm LT + lưu lượng kế từ FT", h_en: "Optical LDO2 DO probe, differential pHD sc, ultrasonic LT + magflow FT" },
    { id: "EH-ICA-G7",    cat: "ica_instrumentation", brand: "Endress+Hauser",  series: "Liquiline + Promag W",model: "CM442 + COS61D + CPS11D + PromagW", o_vi: "Đức / Thụy Sĩ", o_en: "DE / CH · G7",  tiers: ["g7"],       dn: 100, q_min: 1, q_max: 99999, q_unit: "bộ", head_max: 20, head_unit: "Memosens",    kw: 0.2, rpm: "Online", dims: "Tủ IP66 + 6 đầu dò", kg: 32, price: 245000000, h_vi: "Chuẩn Memosens 2.0 Đức/Thụy Sĩ: Oxymax COS61D, Orbisint CPS11D, FMU30 & Promag W 400", h_en: "Memosens 2.0 G7 suite: Oxymax COS61D, Orbisint CPS11D, FMU30 & Promag W 400" },
    { id: "SUP-ICA-ECO",  cat: "ica_instrumentation", brand: "Supmea",          series: "SUP Online",          model: "SUP-DO7000 + PH6.0 + LDG",         o_vi: "Trung Quốc",    o_en: "China",         tiers: ["economy"],  dn: 100, q_min: 1, q_max: 99999, q_unit: "bộ", head_max: 20, head_unit: "4–20mA/RS485",kw: 0.2, rpm: "Online", dims: "Tủ IP65 + 6 đầu dò", kg: 22, price: 68000000,  h_vi: "Bộ cảm biến DO quang, pH, siêu âm mực nước & đồng hồ lưu lượng từ RS485 kinh tế", h_en: "Cost-effective optical DO, pH, ultrasonic level & magflow meter with RS485" },

    /* 12. MCC-PLC & VFD DRIVES (Schneider · Siemens G7 · LS Electric) */
    { id: "SCH-MCC-STD", cat: "mcc_vfd", brand: "Schneider Electric", series: "Modicon + Altivar", model: "M241 + HMI 10\" + ATV320/630", o_vi: "Pháp / EU",  o_en: "France / EU", tiers: ["standard"], dn: 0, q_min: 1, q_max: 99999, q_unit: "hệ", head_max: 400, head_unit: "V 3P", kw: 0, rpm: "VFD", dims: "1800×800×500", kg: 145, price: 135000000, h_vi: "Thiết bị đóng cắt EasyPact/TeSys, PLC M241 + HMI 10\" + Biến tần Altivar tối ưu DO", h_en: "EasyPact/TeSys switchgear, Modicon M241 + 10\" HMI + Altivar VFD DO control" },
    { id: "SIE-MCC-G7",  cat: "mcc_vfd", brand: "Siemens",            series: "SIMATIC + SINAMICS", model: "S7-1200 + KTP1000 + G120C",   o_vi: "Đức · G7",   o_en: "Germany · G7",tiers: ["g7"],       dn: 0, q_min: 1, q_max: 99999, q_unit: "hệ", head_max: 400, head_unit: "V 3P", kw: 0, rpm: "VFD", dims: "2000×800×600", kg: 165, price: 198000000, h_vi: "Chuẩn nhà máy FDI: PLC S7-1200, màn hình KTP1000 Basic, biến tần SINAMICS G120C", h_en: "FDI factory standard: S7-1200 PLC, KTP1000 HMI, SINAMICS G120C VFD" },
    { id: "LS-MCC-ECO",  cat: "mcc_vfd", brand: "LS Electric",        series: "XGB + S100 VFD",     model: "XGB PLC + HMI 7\" + S100",    o_vi: "Hàn Quốc",   o_en: "Korea",       tiers: ["economy"],  dn: 0, q_min: 1, q_max: 99999, q_unit: "hệ", head_max: 400, head_unit: "V 3P", kw: 0, rpm: "VFD", dims: "1600×700×450", kg: 118, price: 88000000,  h_vi: "Thiết bị đóng cắt Metasol, PLC XGB & biến tần LS S100 Hàn Quốc bền bỉ, dễ thay thế", h_en: "LS Metasol switchgear, XGB PLC & S100 VFD — durable Korean budget suite" }
  ];

  /* ── Persistent User State (Origin Tier + Per-Category Overrides) ── */
  var LS_TIER_KEY = "wt_equip_origin_tier_v1";
  var LS_OVR_KEY = "wt_equip_overrides_v1";

  function loadTier() {
    try {
      var v = localStorage.getItem(LS_TIER_KEY);
      if (v && TIERS[v]) return v;
    } catch (_) {}
    return "standard";
  }

  function loadOverrides() {
    try {
      var raw = localStorage.getItem(LS_OVR_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === "object") return o;
      }
    } catch (_) {}
    return {};
  }

  var state = {
    tier: loadTier(),
    overrides: loadOverrides()
  };

  function setTier(tierId) {
    if (!TIERS[tierId]) return state.tier;
    state.tier = tierId;
    // Clear manual overrides when switching global origin tier so the new package applies cleanly
    state.overrides = {};
    try {
      localStorage.setItem(LS_TIER_KEY, tierId);
      localStorage.removeItem(LS_OVR_KEY);
    } catch (_) {}
    try {
      window.dispatchEvent(new CustomEvent("wt:equip-changed", { detail: { tier: state.tier, overrides: state.overrides } }));
    } catch (_) {}
    return state.tier;
  }

  function setOverride(catId, modelId) {
    if (!catId) return;
    if (!modelId) {
      delete state.overrides[catId];
    } else {
      state.overrides[catId] = modelId;
    }
    try {
      localStorage.setItem(LS_OVR_KEY, JSON.stringify(state.overrides));
    } catch (_) {}
    try {
      window.dispatchEvent(new CustomEvent("wt:equip-changed", { detail: { tier: state.tier, overrides: state.overrides } }));
    } catch (_) {}
  }

  function clearOverrides() {
    state.overrides = {};
    try { localStorage.removeItem(LS_OVR_KEY); } catch (_) {}
    try {
      window.dispatchEvent(new CustomEvent("wt:equip-changed", { detail: { tier: state.tier, overrides: state.overrides } }));
    } catch (_) {}
  }

  /* ── Helper: Find Best-Fit Model + Duty/Standby Count (N+1) ── */
  function pickModelForDuty(catId, requiredDuty, tierId, overrideId, subFilter) {
    var list = MODELS.filter(function (m) {
      if (m.cat !== catId) return false;
      if (subFilter && m.sub !== subFilter) return false;
      return true;
    });
    if (!list.length) return null;

    var chosen = null;
    if (overrideId) {
      chosen = list.find(function (m) { return m.id === overrideId; }) || null;
    }

    var tierPool = list.filter(function (m) { return m.tiers && m.tiers.indexOf(tierId) >= 0; });
    if (!tierPool.length) tierPool = list;

    // Sort ascending by q_max; when two models both fit, prefer Longtech/Tsurumi primary KCN brands (pref=1) over secondary alternates
    var sorted = tierPool.slice().sort(function (a, b) {
      if (a.q_max !== b.q_max) return a.q_max - b.q_max;
      return (a.pref || 1) - (b.pref || 1);
    });

    if (!chosen) {
      var target = Math.max(0.01, Number(requiredDuty) || 0.01);
      // Prefer primary tier models first (e.g. Longtech LT in standard tier) if one fits comfortably
      var primaryFit = sorted.find(function (m) { return (m.pref || 1) === 1 && m.q_max >= target * 1.05; });
      if (primaryFit) {
        chosen = primaryFit;
      } else {
        for (var i = 0; i < sorted.length; i++) {
          if (sorted[i].q_max >= target * 1.05) {
            chosen = sorted[i];
            break;
          }
        }
      }
      if (!chosen) {
        // Flow exceeds largest single model -> use largest primary model and scale working units (2W+1S, 3W+1S...)
        var prims = sorted.filter(function (m) { return (m.pref || 1) === 1; });
        chosen = prims.length ? prims[prims.length - 1] : sorted[sorted.length - 1];
      }
    }

    var dutyUnits = Math.max(1, Math.ceil((Number(requiredDuty) || 0.01) / Math.max(0.01, chosen.q_max * 0.94)));
    return {
      model: chosen,
      dutyUnits: dutyUnits,
      standbyUnits: 1,
      totalUnits: dutyUnits + 1,
      perUnitDuty: (Number(requiredDuty) || 0) / dutyUnits
    };
  }

  /* ── Main Auto-Sizing Engine: Matches Real OEM Models to Plant Operating Points ── */
  function selectPlantEquipment(snap, tierOpt, overridesOpt) {
    var s = snap || {};
    var tier = (tierOpt && TIERS[tierOpt]) ? tierOpt : state.tier;
    var ovr = overridesOpt || state.overrides || {};

    var qDay = Math.max(20, Number(s.flow_m3d || s.Q_avg || 500));
    var kh = Math.max(1.1, Number(s.peak_factor || s.K_h || 1.8));
    var qPeakH = (qDay / 24) * kh;
    var qAvgH = qDay / 24;
    var plantH = Math.max(3.0, Number(s.plant_h || 4.5));
    var bio = String(s.bio_mode || "MBBR").toUpperCase();
    var airNm3h = Number(s.air_nm3_h || s.airNm3h || 0) || Math.round(qDay * 0.0155 * 60);
    var airM3Min = Math.max(0.9, airNm3h / 60);
    var blowerKpa = Math.round((plantH - 0.4) * 9.81 + 14);
    var eqHeadM = Math.max(10, Math.round(plantH + 6.5));
    var rasFlowH = Math.max(2, qAvgH * 0.8);
    var anoxVol = Math.max(18, qDay * 0.095);
    var bioVol = Math.max(20, qDay * 0.30);
    var mbrM2 = Math.max(35, Math.round((qDay * 1000) / (18 * 24)));
    var sludgeKgDsH = Math.max(3.5, (qDay * 0.24) / 8); // 8h dewatering shift/day
    var dosingLh = Math.max(4, (qDay * 0.045) / 24 + qPeakH * 0.35);
    var L = Math.max(6, Number(s.plant_l || 18));
    var B = Math.max(4, Number(s.plant_b || 10));
    var odorM3h = Math.round(Math.max(1200, Math.min(22000, L * B * 1.8 * 6)));

    // 1. Roots Blower (N+1)
    var blPick = pickModelForDuty("roots_blower", airM3Min, tier, ovr.roots_blower);
    // 2. Submersible EQ Pump (N+1)
    var eqPick = pickModelForDuty("submersible_pump", qPeakH, tier, ovr.submersible_pump);
    // 3. RAS/WAS Sludge Pump (2 RAS + 2 WAS = N+1 each)
    var slPick = pickModelForDuty("sludge_pump", rasFlowH, tier, ovr.sludge_pump);
    // 4. Submersible Mixer for Anoxic / EQ
    var mxPick = pickModelForDuty("submersible_mixer", anoxVol, tier, ovr.submersible_mixer);
    // 5. Fine Bubble Diffusers (use 12" for large plants >= 2500 m3/d unless overridden)
    var diffPool = MODELS.filter(function (m) { return m.cat === "diffuser"; });
    var diffModel = ovr.diffuser ? diffPool.find(function (m) { return m.id === ovr.diffuser; }) : null;
    if (!diffModel) {
      var dt = diffPool.filter(function (m) { return m.tiers.indexOf(tier) >= 0; });
      if (!dt.length) dt = diffPool;
      diffModel = (qDay >= 2500 && dt.length > 1) ? dt[dt.length - 1] : dt[0];
    }
    var diffNomFlow = (diffModel.q_min + diffModel.q_max) * 0.5;
    var diffQty = Math.max(16, Math.ceil(airNm3h / Math.max(2.0, diffNomFlow)));
    // 6. Chemical Dosing Pumps (4 pumps: 2 NaOCl + 2 PAC/Polymer)
    var chPick = pickModelForDuty("dosing_pump", dosingLh, tier, ovr.dosing_pump);
    // 7. Sludge Dewatering Screw Press (1 duty unit + polymer skid)
    var sdPick = pickModelForDuty("sludge_dewatering", sludgeKgDsH, tier, ovr.sludge_dewatering);
    // 8. Bio Media (MBBR) or MBR Modules
    var bioSub = bio === "MBR" ? "MBR" : "MBBR";
    var bioPick = pickModelForDuty("bio_media_mbr", bioSub === "MBR" ? mbrM2 : bioVol * 0.4, tier, ovr.bio_media_mbr, bioSub);
    var mbrModCount = bioSub === "MBR" ? Math.max(1, Math.ceil(mbrM2 / Math.max(70, (bioPick.model.model.match(/\((\d+)/) ? Number(bioPick.model.model.match(/\((\d+)/)[1]) : 140)))) : 0;
    var mbbrM3 = Math.max(8, Math.round(bioVol * 0.4));
    // 9. Mechanical Fine Screen
    var scrPick = pickModelForDuty("fine_screen", qPeakH, tier, ovr.fine_screen);
    // 10. Odor Control FRP Tower (scale price slightly by tier)
    var ocPick = pickModelForDuty("odor_control", odorM3h, tier, ovr.odor_control);
    var ocTierMult = tier === "g7" ? 1.45 : (tier === "economy" ? 0.85 : 1.0);
    // 11. ICA Instrumentation
    var icaPick = pickModelForDuty("ica_instrumentation", 1, tier, ovr.ica_instrumentation);
    // 12. MCC + VFD
    var mccPick = pickModelForDuty("mcc_vfd", 1, tier, ovr.mcc_vfd);
    var vfdCount = blPick.totalUnits + (qDay >= 800 ? 2 : 0);
    var vfdUnitPrice = Math.round((tier === "g7" ? 28000000 : (tier === "economy" ? 14000000 : 21000000)) * Math.pow(Math.max(0.4, blPick.model.kw / 15), 0.55));
    var mccScaleMult = Math.max(0.75, Math.min(2.6, Math.pow(qDay / 1000, 0.38)));

    var selected = {
      tier: tier,
      tierMeta: TIERS[tier],
      duty: {
        qDay: qDay,
        qPeakH: qPeakH,
        eqHeadM: eqHeadM,
        airNm3h: airNm3h,
        airM3Min: airM3Min,
        blowerKpa: blowerKpa,
        rasFlowH: rasFlowH,
        anoxVol: anoxVol,
        bioMode: bio,
        mbbrM3: mbbrM3,
        mbrM2: mbrM2,
        sludgeKgDsH: sludgeKgDsH,
        dosingLh: dosingLh,
        odorM3h: odorM3h
      },
      items: {
        fine_screen: {
          tag: "SCR-01",
          model: scrPick.model,
          qty: 1,
          config: "1W",
          unit_price_vnd: scrPick.model.price,
          total_vnd: scrPick.model.price,
          duty_str: "Q_max=" + fmtNum(qPeakH, 1) + " m³/h · DN" + scrPick.model.dn
        },
        submersible_pump: {
          tag: "P-101 A/B",
          model: eqPick.model,
          qty: eqPick.totalUnits,
          config: eqPick.dutyUnits + "W+1S",
          unit_price_vnd: eqPick.model.price,
          total_vnd: eqPick.model.price * eqPick.totalUnits,
          duty_str: eqPick.totalUnits + "× (" + eqPick.dutyUnits + "W+1S) · Q=" + fmtNum(eqPick.perUnitDuty, 1) + " m³/h, H=" + eqHeadM + "m, " + eqPick.model.kw + "kW, DN" + eqPick.model.dn
        },
        roots_blower: {
          tag: "BL-201 A/B",
          model: blPick.model,
          qty: blPick.totalUnits,
          config: blPick.dutyUnits + "W+1S",
          unit_price_vnd: blPick.model.price,
          total_vnd: blPick.model.price * blPick.totalUnits,
          duty_str: blPick.totalUnits + "× (" + blPick.dutyUnits + "W+1S) · Q=" + fmtNum(blPick.perUnitDuty, 1) + " m³/ph @ " + blowerKpa + " kPa, " + blPick.model.kw + "kW, DN" + blPick.model.dn
        },
        diffuser: {
          tag: "DF-201",
          model: diffModel,
          qty: diffQty,
          config: diffQty + " pcs",
          unit_price_vnd: diffModel.price,
          total_vnd: diffModel.price * diffQty,
          duty_str: diffQty + "× " + diffModel.brand + " " + diffModel.model + " (" + fmtNum(airNm3h / diffQty, 1) + " Nm³/h/đĩa)"
        },
        submersible_mixer: {
          tag: "MX-105",
          model: mxPick.model,
          qty: Math.max(1, mxPick.dutyUnits),
          config: Math.max(1, mxPick.dutyUnits) + "W",
          unit_price_vnd: mxPick.model.price,
          total_vnd: mxPick.model.price * Math.max(1, mxPick.dutyUnits),
          duty_str: Math.max(1, mxPick.dutyUnits) + "× " + mxPick.model.kw + "kW · Ø" + mxPick.model.dn + "mm (" + mxPick.model.head_max + " N)"
        },
        bio_media_mbr: {
          tag: bioSub === "MBR" ? "MBR-401" : "MBBR-K3",
          sub: bioSub,
          model: bioPick.model,
          qty: bioSub === "MBR" ? mbrModCount : mbbrM3,
          unit_vi: bioSub === "MBR" ? "module" : "m³",
          unit_en: bioSub === "MBR" ? "mod" : "m³",
          config: bioSub === "MBR" ? (mbrModCount + " mod") : (mbbrM3 + " m³"),
          unit_price_vnd: bioPick.model.price,
          total_vnd: bioPick.model.price * (bioSub === "MBR" ? mbrModCount : mbbrM3),
          duty_str: bioSub === "MBR"
            ? (mbrModCount + " module (~" + mbrM2 + " m² @ 18 LMH)")
            : ("40% × V_bio (" + Math.round(bioVol) + " m³) = " + mbbrM3 + " m³")
        },
        sludge_pump: {
          tag: "P-301/302",
          model: slPick.model,
          qty: Math.max(4, slPick.totalUnits + 2), // 2 RAS + 2 WAS minimum
          config: "2 RAS + 2 WAS",
          unit_price_vnd: slPick.model.price,
          total_vnd: slPick.model.price * Math.max(4, slPick.totalUnits + 2),
          duty_str: Math.max(4, slPick.totalUnits + 2) + "× (" + slPick.model.kw + "kW, DN" + slPick.model.dn + " · RAS=" + fmtNum(rasFlowH, 1) + " m³/h)"
        },
        odor_control: {
          tag: "OC-101",
          model: ocPick.model,
          qty: 1,
          config: "1 hệ",
          unit_price_vnd: Math.round(ocPick.model.price * ocTierMult),
          total_vnd: Math.round(ocPick.model.price * ocTierMult),
          duty_str: "Q_khí ~ " + odorM3h + " m³/h · DN" + ocPick.model.dn + " · " + ocPick.model.kw + "kW"
        },
        dosing_pump: {
          tag: "CH-201",
          model: chPick.model,
          qty: 4, // 2 NaOCl + 2 PAC/Polymer + 2 PE tanks & bund skid
          config: "4 bơm + 2 bồn PE",
          unit_price_vnd: chPick.model.price,
          total_vnd: chPick.model.price * 4 + 26000000, // +26M for 2 PE tanks, mixers & spill bund
          duty_str: "4× " + chPick.model.brand + " " + chPick.model.model + " (" + chPick.model.q_max + " L/h @ " + chPick.model.head_max + " bar) + 2 bồn PE"
        },
        sludge_dewatering: {
          tag: "SD-301",
          model: sdPick.model,
          qty: Math.max(1, sdPick.dutyUnits),
          config: Math.max(1, sdPick.dutyUnits) + "W + bồn Polymer",
          unit_price_vnd: sdPick.model.price,
          total_vnd: sdPick.model.price * Math.max(1, sdPick.dutyUnits),
          duty_str: Math.max(1, sdPick.dutyUnits) + "× " + sdPick.model.brand + " " + sdPick.model.model + " (" + fmtNum(sludgeKgDsH, 1) + " kgDS/h, " + sdPick.model.kw + "kW)"
        },
        ica_instrumentation: {
          tag: "ICA-01",
          model: icaPick.model,
          qty: 1,
          config: "1 bộ",
          unit_price_vnd: icaPick.model.price,
          total_vnd: icaPick.model.price,
          duty_str: "1 DO + 1 pH + 3 LT + 1 FT (" + icaPick.model.brand + ")"
        },
        mcc_vfd: {
          tag: "MCC-401",
          model: mccPick.model,
          qty: 1,
          vfd_qty: vfdCount,
          vfd_unit_price: vfdUnitPrice,
          vfd_total_vnd: vfdUnitPrice * vfdCount,
          config: "1 tủ MCC + " + vfdCount + " VFD",
          unit_price_vnd: Math.round(mccPick.model.price * mccScaleMult),
          total_vnd: Math.round(mccPick.model.price * mccScaleMult),
          duty_str: mccPick.model.brand + " " + mccPick.model.model + " · " + vfdCount + " VFD (" + blPick.model.kw + "kW)"
        }
      }
    };

    var meTotal = 0;
    ["fine_screen", "submersible_pump", "roots_blower", "diffuser", "submersible_mixer", "bio_media_mbr", "sludge_pump", "odor_control", "dosing_pump", "sludge_dewatering"].forEach(function (k) {
      meTotal += selected.items[k].total_vnd;
    });
    var elecTotal = selected.items.ica_instrumentation.total_vnd + selected.items.mcc_vfd.total_vnd + selected.items.mcc_vfd.vfd_total_vnd;
    selected.equipment_subtotal_vnd = meTotal + elecTotal;
    selected.me_subtotal_vnd = meTotal;
    selected.elec_subtotal_vnd = elecTotal;
    return selected;
  }

  /* ── Compare All 3 Origin Tiers for the Current Plant ── */
  function compareTiersForPlant(snap) {
    return {
      economy: selectPlantEquipment(snap, "economy", {}),
      standard: selectPlantEquipment(snap, "standard", {}),
      g7: selectPlantEquipment(snap, "g7", {})
    };
  }

  /* ── Search & Filter Catalog ── */
  function searchCatalog(opts) {
    var o = opts || {};
    var q = String(o.query || "").trim().toLowerCase();
    var cat = o.cat || "all";
    var tier = o.tier || "all";
    return MODELS.filter(function (m) {
      if (cat !== "all" && m.cat !== cat) return false;
      if (tier !== "all" && (!m.tiers || m.tiers.indexOf(tier) < 0)) return false;
      if (q) {
        var hay = (m.brand + " " + m.series + " " + m.model + " " + m.o_vi + " " + m.o_en + " " + m.h_vi + " " + m.h_en + " " + m.cat).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }

  /* ── Interactive Equipment Library & 3-Tier Comparison Modal ── */
  function openCatalogModal(snapArg, opts) {
    var old = document.getElementById("wtEquipCatalogOverlay");
    if (old) old.remove();

    var snap = snapArg || (window.__wtStudioBridge && window.__wtStudioBridge.getSnapshot ? window.__wtStudioBridge.getSnapshot() : { flow_m3d: 500, peak_factor: 1.8, plant_h: 4.5, bio_mode: "MBBR" });
    var activeCat = (opts && opts.cat) || "all";
    var searchQ = "";
    var filterTier = "all";
    var onlyActive = false;

    var ov = document.createElement("div");
    ov.id = "wtEquipCatalogOverlay";
    ov.style.cssText = "position:fixed;inset:0;z-index:100060;background:rgba(2,6,23,0.74);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:12px;";

    var card = document.createElement("div");
    card.style.cssText = "width:min(1080px,96vw);max-height:92vh;background:var(--panel,#0f172a);color:var(--fg,#f8fafc);border:1px solid rgba(56,189,248,0.32);border-radius:16px;box-shadow:0 24px 64px rgba(0,0,0,0.55);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;";
    ov.appendChild(card);

    function esc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function render() {
      var vi = isVi();
      var sel = selectPlantEquipment(snap);
      var cmp = compareTiersForPlant(snap);
      var list = searchCatalog({ cat: activeCat, tier: filterTier, query: searchQ });
      var activeIds = {};
      Object.keys(sel.items).forEach(function (k) {
        if (sel.items[k] && sel.items[k].model) activeIds[sel.items[k].model.id] = sel.items[k];
      });
      if (onlyActive) {
        list = list.filter(function (m) { return Boolean(activeIds[m.id]); });
      } else {
        // Float currently selected/auto-matched plant models to top so engineer sees active picks immediately
        list = list.slice().sort(function (a, b) {
          var ma = activeIds[a.id] ? 0 : 1;
          var mb = activeIds[b.id] ? 0 : 1;
          return ma - mb;
        });
      }
      var ovrCount = Object.keys(state.overrides || {}).length;

      var tierHtml = ["economy", "standard", "g7"].map(function (tid) {
        var tm = TIERS[tid];
        var isCur = state.tier === tid;
        var sumVnd = cmp[tid].equipment_subtotal_vnd;
        return '<button type="button" data-eq-tier="' + tid + '" style="flex:1 1 0;min-width:180px;text-align:left;padding:8px 11px;border-radius:11px;cursor:pointer;border:1.5px solid ' +
          (isCur ? tm.badge_color : 'rgba(148,163,184,0.28)') + ';background:' +
          (isCur ? 'rgba(2,132,199,0.16)' : 'rgba(148,163,184,0.06)') + ';color:inherit;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<span style="font-size:12px;font-weight:900;white-space:nowrap;">' + tm.icon + ' ' + esc(vi ? tm.short_vi : tm.short_en) + '</span>' +
            (isCur ? '<span style="font-size:10px;font-weight:800;padding:1px 7px;border-radius:999px;background:' + tm.badge_color + ';color:#fff;white-space:nowrap;">' + L("Đang dùng", "Active") + '</span>' : '') +
          '</div>' +
          '<div style="font-size:10px;opacity:0.78;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(vi ? tm.sub_vi : tm.sub_en) + '</div>' +
          '<div style="font-family:monospace;font-size:11.5px;font-weight:800;color:#0284c7;margin-top:3px;">' + L("Gói TB:", "Equip:") + ' ~' + fmtNum(sumVnd / 1e9, 2) + ' ' + L("tỷ VNĐ", "B VND") + '</div>' +
        '</button>';
      }).join("");

      var catPills = '<button type="button" data-eq-cat="all" style="padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:700;cursor:pointer;white-space:nowrap;border:1px solid ' +
        (activeCat === "all" && !onlyActive ? "#0284c7" : "rgba(148,163,184,0.28)") + ';background:' +
        (activeCat === "all" && !onlyActive ? "#0284c7" : "transparent") + ';color:' + (activeCat === "all" && !onlyActive ? "#fff" : "inherit") + ';">' +
        L("Tất cả (" + MODELS.length + ")", "All (" + MODELS.length + ")") + '</button>' +
        '<button type="button" id="wtEqOnlyActive" style="padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;border:1px solid ' +
        (onlyActive ? "#059669" : "rgba(16,185,129,0.45)") + ';background:' +
        (onlyActive ? "#059669" : "rgba(16,185,129,0.1)") + ';color:' + (onlyActive ? "#fff" : "#059669") + ';">✓ ' +
        L("12 Thiết bị đang lắp cho trạm", "12 Active Plant Picks") + '</button>' +
        CATEGORIES.map(function (c) {
          var on = activeCat === c.id && !onlyActive;
          return '<button type="button" data-eq-cat="' + c.id + '" style="padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:700;cursor:pointer;white-space:nowrap;border:1px solid ' +
            (on ? "#0284c7" : "rgba(148,163,184,0.28)") + ';background:' +
            (on ? "#0284c7" : "transparent") + ';color:' + (on ? "#fff" : "inherit") + ';">' +
            c.icon + ' ' + esc(vi ? c.t_vi : c.t_en) + '</button>';
        }).join("");

      var cardsHtml = list.map(function (m) {
        var matched = activeIds[m.id];
        var isOvr = state.overrides[m.cat] === m.id;
        var catMeta = CATEGORIES.find(function (c) { return c.id === m.cat; }) || {};
        var tierBadges = (m.tiers || []).map(function (tid) {
          var tm = TIERS[tid];
          return tm ? '<span style="font-size:9.5px;font-weight:800;padding:1px 6px;border-radius:6px;background:rgba(148,163,184,0.16);color:' + tm.badge_color + ';white-space:nowrap;">' + esc(vi ? tm.short_vi : tm.short_en) + '</span>' : '';
        }).join(" ");
        return '<div style="border-radius:12px;padding:10px 12px;border:' + (matched ? '1.8px solid #10b981' : '1px solid rgba(148,163,184,0.24)') + ';background:' + (matched ? 'rgba(16,185,129,0.09)' : 'rgba(148,163,184,0.05)') + ';display:flex;flex-direction:column;gap:5px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">' +
            '<div style="min-width:0;">' +
              '<div style="font-size:10px;font-weight:700;opacity:0.74;">' + (catMeta.icon || "") + ' ' + esc(vi ? (catMeta.t_vi || m.cat) : (catMeta.t_en || m.cat)) + ' · ' + esc(vi ? m.o_vi : m.o_en) + '</div>' +
              '<div style="font-size:13.5px;font-weight:900;margin-top:1px;">' + esc(m.brand) + ' <span style="color:#0284c7;">' + esc(m.model) + '</span></div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0;">' +
              (matched ? '<span style="font-size:10px;font-weight:900;padding:2px 7px;border-radius:999px;background:#059669;color:#fff;white-space:nowrap;">✓ ' + (isOvr ? L("Đã chọn tay", "Pinned") : L("Auto-Sizing", "Auto-Matched")) + ' (' + esc(matched.config) + ')</span>' : '') +
              '<div style="display:flex;gap:4px;flex-wrap:nowrap;">' + tierBadges + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;font-family:monospace;font-size:10.5px;opacity:0.92;">' +
            '<span style="padding:2px 6px;border-radius:5px;background:rgba(148,163,184,0.14);">Q: ' + m.q_min + '–' + m.q_max + ' ' + esc(m.q_unit) + '</span>' +
            (m.head_max ? '<span style="padding:2px 6px;border-radius:5px;background:rgba(148,163,184,0.14);">' + m.head_max + ' ' + esc(m.head_unit) + '</span>' : '') +
            (m.kw ? '<span style="padding:2px 6px;border-radius:5px;background:rgba(148,163,184,0.14);">' + m.kw + ' kW</span>' : '') +
            (m.dn ? '<span style="padding:2px 6px;border-radius:5px;background:rgba(148,163,184,0.14);">DN' + m.dn + '</span>' : '') +
            '<span style="padding:2px 6px;border-radius:5px;background:rgba(148,163,184,0.14);">' + esc(m.dims) + ' · ' + m.kg + 'kg</span>' +
          '</div>' +
          '<div style="font-size:11px;line-height:1.4;opacity:0.84;">' + esc(vi ? m.h_vi : m.h_en) + '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:4px;border-top:1px dashed rgba(148,163,184,0.2);">' +
            '<span style="font-family:monospace;font-size:11px;font-weight:800;color:#f59e0b;">~' + fmtVnd(m.price) + ' VNĐ</span>' +
            '<button type="button" data-eq-pick="' + esc(m.id) + '" data-eq-pcat="' + esc(m.cat) + '" style="padding:4px 9px;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;border:1px solid ' + (matched ? '#10b981' : '#0284c7') + ';background:' + (matched ? 'rgba(16,185,129,0.15)' : '#0284c7') + ';color:' + (matched ? '#10b981' : '#fff') + ';">' +
              (matched ? L("✓ Đang lắp cho trạm", "✓ Active in Plant") : L("Chọn cho trạm này", "Select for Plant")) +
            '</button>' +
          '</div>' +
        '</div>';
      }).join("");

      card.innerHTML =
        '<div style="padding:12px 16px;border-bottom:1px solid rgba(148,163,184,0.22);display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div>' +
            '<div style="font-size:15px;font-weight:900;">📚 ' + L("Thư Viện Thiết Bị XLNT Chuẩn OEM (12 Nhóm · Catalog 50 Hz)", "Standard WWTP OEM Equipment Catalog (12 Groups · 50 Hz)") + '</div>' +
            '<div style="font-size:11px;opacity:0.8;margin-top:2px;">' +
              L("Điểm làm việc trạm hiện tại: ", "Current Plant Operating Point: ") +
              '<b>Q=' + Math.round(sel.duty.qDay) + ' m³/d (Q_peak ' + fmtNum(sel.duty.qPeakH, 1) + ' m³/h)</b> · ' +
              '<b>' + L("Khí", "Air") + ' ' + fmtNum(sel.duty.airM3Min, 1) + ' m³/ph @ ' + sel.duty.blowerKpa + ' kPa</b> · ' +
              '<b>' + L("Bùn", "Sludge") + ' ' + fmtNum(sel.duty.sludgeKgDsH, 1) + ' kgDS/h</b>' +
            '</div>' +
          '</div>' +
          '<button type="button" id="wtEqClose" style="border:none;background:rgba(148,163,184,0.16);color:inherit;width:32px;height:32px;border-radius:9px;font-size:16px;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div style="padding:10px 16px;border-bottom:1px solid rgba(148,163,184,0.18);display:flex;flex-direction:column;gap:9px;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' + tierHtml + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<input id="wtEqSearch" type="text" value="' + esc(searchQ) + '" placeholder="' + esc(L("Tìm hãng hoặc model: Longtech, Tsurumi, Kaeser, Grundfos, OBL, Amcon, SSI...", "Search brand or model: Longtech, Tsurumi, Kaeser, Grundfos, OBL, Amcon...")) + '" style="flex:1 1 240px;padding:7px 11px;border-radius:9px;border:1px solid rgba(148,163,184,0.34);background:rgba(15,23,42,0.15);color:inherit;font-size:12px;" />' +
            (ovrCount ? '<button type="button" id="wtEqResetOvr" style="padding:6px 10px;border-radius:9px;border:1px solid #f59e0b;background:rgba(245,158,11,0.14);color:#f59e0b;font-size:11px;font-weight:800;cursor:pointer;">↺ ' + L("Trả về Auto-Sizing (" + ovrCount + ")", "Reset Auto-Sizing (" + ovrCount + ")") + '</button>' : '') +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:5px;">' + catPills + '</div>' +
        '</div>' +
        '<div style="flex:1 1 auto;overflow-y:auto;padding:12px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;align-content:start;">' +
          (cardsHtml || '<div style="grid-column:1/-1;text-align:center;padding:28px;opacity:0.7;">' + L("Không tìm thấy model phù hợp bộ lọc.", "No matching OEM models found.") + '</div>') +
        '</div>' +
        '<div style="padding:8px 16px;border-top:1px solid rgba(148,163,184,0.2);font-size:10.5px;opacity:0.78;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span>ℹ️ ' + L("Thông số trích từ catalog công khai 50 Hz của hãng phục vụ Thiết kế cơ sở (TKCS) & dự toán tham khảo (chưa VAT). Khi đấu thầu cần xác nhận đường cong Q–H và báo giá đại lý chính thức.", "Specs compiled from published 50 Hz OEM catalogs for Basis of Design & indicative CAPEX (excl. VAT). Confirm official Q–H curves & vendor quotes prior to tender.") + '</span>' +
          '<button type="button" id="wtEqDone" style="padding:6px 14px;border-radius:9px;border:none;background:#0284c7;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">' + L("Áp dụng & Đóng", "Apply & Close") + '</button>' +
        '</div>';

      card.querySelector("#wtEqClose").addEventListener("click", function () { ov.remove(); });
      card.querySelector("#wtEqDone").addEventListener("click", function () { ov.remove(); });
      var rst = card.querySelector("#wtEqResetOvr");
      if (rst) rst.addEventListener("click", function () { clearOverrides(); render(); });

      var inp = card.querySelector("#wtEqSearch");
      if (inp) {
        inp.addEventListener("input", function () {
          searchQ = inp.value || "";
          render();
          var nextInp = card.querySelector("#wtEqSearch");
          if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(searchQ.length, searchQ.length); }
        });
      }

      card.querySelectorAll("[data-eq-tier]").forEach(function (b) {
        b.addEventListener("click", function () {
          setTier(b.getAttribute("data-eq-tier"));
          render();
        });
      });

      card.querySelectorAll("[data-eq-cat]").forEach(function (b) {
        b.addEventListener("click", function () {
          onlyActive = false;
          activeCat = b.getAttribute("data-eq-cat");
          render();
        });
      });

      var onlyBtn = card.querySelector("#wtEqOnlyActive");
      if (onlyBtn) {
        onlyBtn.addEventListener("click", function () {
          onlyActive = !onlyActive;
          if (onlyActive) activeCat = "all";
          render();
        });
      }

      card.querySelectorAll("[data-eq-pick]").forEach(function (b) {
        b.addEventListener("click", function () {
          setOverride(b.getAttribute("data-eq-pcat"), b.getAttribute("data-eq-pick"));
          render();
        });
      });
    }

    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);
    render();
  }

  window.WaterTechEquipCatalog = {
    version: "1.0.0",
    TIERS: TIERS,
    CATEGORIES: CATEGORIES,
    MODELS: MODELS,
    getTier: function () { return state.tier; },
    setTier: setTier,
    getOverrides: function () { return Object.assign({}, state.overrides); },
    setOverride: setOverride,
    clearOverrides: clearOverrides,
    selectPlantEquipment: selectPlantEquipment,
    compareTiersForPlant: compareTiersForPlant,
    searchCatalog: searchCatalog,
    openCatalogModal: openCatalogModal
  };
})();
