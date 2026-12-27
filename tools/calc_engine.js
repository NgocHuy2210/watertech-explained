/**
 * WaterTech Explained — Engineering Calculators & QCVN 2025 Runtime Engine
 * Verified against Metcalf & Eddy 5th Ed, WEF MOP 8, AWWA M11/M37, Hydraulic Institute,
 * TCVN 7957:2023, QCVN 14:2025/BTNMT (TT 05/2025), and QCVN 40:2025/BTNMT (TT 06/2025).
 */
(function () {
  "use strict";

  const QCVN_DB = {
    "14_lte2000": {
      title: "QCVN 14:2025/BTNMT (F ≤ 2.000 m³/d — TT 05/2025, bỏ hệ số K)",
      A: { pH: "6.0–9.0", BOD5: 30, COD: 80, TOC: 40, TSS: 50, NH4_N: 4.0, TN: 25, TP_lake: 2.0, TP_river: 4.0, FOG: 10, Surfactant: 3.0, Coliform: 3000 },
      B: { pH: "6.0–9.0", BOD5: 40, COD: 90, TOC: 45, TSS: 60, NH4_N: 8.0, TN: 30, TP_lake: 2.5, TP_river: 6.0, FOG: 15, Surfactant: 5.0, Coliform: 5000 },
      C: { pH: "6.0–9.0", BOD5: 50, COD: 110, TOC: 55, TSS: 70, NH4_N: 10.0, TN: 30, TP_lake: 3.0, TP_river: 10.0, FOG: 20, Surfactant: 10.0, Coliform: 5000 }
    },
    "14_gt2000": {
      title: "QCVN 14:2025/BTNMT (2.000 < F ≤ 20.000 m³/d — TT 05/2025, bỏ hệ số K)",
      A: { pH: "6.0–9.0", BOD5: 25, COD: 60, TOC: 30, TSS: 40, NH4_N: 4.0, TN: 25, TP_lake: 2.0, TP_river: 3.0, FOG: 10, Surfactant: 3.0, Coliform: 3000 },
      B: { pH: "6.0–9.0", BOD5: 30, COD: 80, TOC: 40, TSS: 50, NH4_N: 8.0, TN: 30, TP_lake: 2.5, TP_river: 5.0, FOG: 15, Surfactant: 5.0, Coliform: 5000 },
      C: { pH: "6.0–9.0", BOD5: 35, COD: 90, TOC: 45, TSS: 60, NH4_N: 10.0, TN: 30, TP_lake: 3.0, TP_river: 7.0, FOG: 20, Surfactant: 10.0, Coliform: 5000 }
    },
    "40_lte2000": {
      title: "QCVN 40:2025/BTNMT (F ≤ 2.000 m³/d — TT 06/2025, bỏ hệ số Kq/Kf)",
      A: { pH: "6.0–9.0", Temp_C: 40, BOD5: 40, COD: 65, TOC: 35, TSS: 40, NH4_N: 5.0, TN: 20, TP_lake: 2.0, TP_river: 4.0, Free_Cl2: 1.0, Cu: 1.0, Zn: 1.0, Coliform: 3000 },
      B: { pH: "6.0–9.0", Temp_C: 40, BOD5: 60, COD: 90, TOC: 50, TSS: 80, NH4_N: 10.0, TN: 40, TP_lake: 2.5, TP_river: 6.0, Free_Cl2: 2.0, Cu: 3.0, Zn: 5.0, Coliform: 5000 },
      C: { pH: "6.0–9.0", Temp_C: 40, BOD5: 80, COD: 130, TOC: 75, TSS: 120, NH4_N: 12.0, TN: 60, TP_lake: 3.0, TP_river: 10.0, Free_Cl2: 2.0, Cu: 3.0, Zn: 5.0, Coliform: 5000 }
    },
    "40_gt2000": {
      title: "QCVN 40:2025/BTNMT (F > 2.000 m³/d — TT 06/2025, bỏ hệ số Kq/Kf)",
      A: { pH: "6.0–9.0", Temp_C: 40, BOD5: 30, COD: 60, TOC: 25, TSS: 30, NH4_N: 5.0, TN: 20, TP_lake: 2.0, TP_river: 4.0, Free_Cl2: 1.0, Cu: 1.0, Zn: 1.0, Coliform: 3000 },
      B: { pH: "6.0–9.0", Temp_C: 40, BOD5: 50, COD: 70, TOC: 40, TSS: 60, NH4_N: 10.0, TN: 40, TP_lake: 2.5, TP_river: 6.0, Free_Cl2: 2.0, Cu: 3.0, Zn: 5.0, Coliform: 5000 },
      C: { pH: "6.0–9.0", Temp_C: 40, BOD5: 60, COD: 90, TOC: 50, TSS: 80, NH4_N: 12.0, TN: 60, TP_lake: 3.0, TP_river: 10.0, Free_Cl2: 2.0, Cu: 3.0, Zn: 5.0, Coliform: 5000 }
    }
  };

  function num(form, name, fallback) {
    const el = form.elements[name];
    if (!el) return fallback;
    const v = parseFloat(String(el.value).replace(",", "."));
    return Number.isFinite(v) ? v : fallback;
  }

  function str(form, name, fallback) {
    const el = form.elements[name];
    return el ? String(el.value) : fallback;
  }

  function fmt(v, d = 2) {
    if (!Number.isFinite(v)) return "—";
    if (Math.abs(v) >= 10000) return Math.round(v).toLocaleString("en-US");
    return Number(v.toFixed(d)).toLocaleString("en-US", { maximumFractionDigits: d });
  }

  function isVi() {
    return document.documentElement.getAttribute("data-calc-lang") === "vi";
  }

  function L(en, vi) {
    return isVi() ? vi : en;
  }

  function kpi(label, val, sub, tone) {
    return { label, val, sub: sub || "", tone: tone || "" };
  }

  const CALCULATORS = {
    lbs_day_834(form) {
      const unit = str(form, "unit", "us");
      const q = Math.max(0, num(form, "flow", 2.5));
      const c = Math.max(0, num(form, "conc", 220));
      const purity = Math.max(0.1, Math.min(100, num(form, "purity", 100)));
      const qMgd = unit === "us" ? q : q / 3785.411784;
      const qM3d = unit === "us" ? q * 3785.411784 : q;
      const lbsPure = qMgd * c * 8.34;
      const kgPure = (qM3d * c) / 1000;
      const lbsComm = lbsPure / (purity / 100);
      const kgComm = kgPure / (purity / 100);
      const tone = purity < 100 ? "warn" : "ok";
      const banner = purity < 100
        ? L(`Pure mass = ${fmt(lbsPure, 1)} lb/d (${fmt(kgPure, 1)} kg/d) → At ${fmt(purity, 1)}% purity you must feed ${fmt(lbsComm, 1)} lb/d (${fmt(kgComm, 1)} kg/d) commercial product!`,
            `Khối lượng nguyên chất = ${fmt(kgPure, 1)} kg/ngày (${fmt(lbsPure, 1)} lb/ngày) → Ở nồng độ ${fmt(purity, 1)}%, cần châm ${fmt(kgComm, 1)} kg/ngày sản phẩm thương mại!`)
        : L(`Exact loading: ${fmt(lbsPure, 1)} lbs/day (${fmt(kgPure, 1)} kg/day) across ${fmt(qM3d, 0)} m³/d (${fmt(qMgd, 3)} MGD).`,
            `Tải lượng chính xác: ${fmt(kgPure, 1)} kg/ngày (${fmt(lbsPure, 1)} lb/ngày) với lưu lượng ${fmt(qM3d, 0)} m³/ngày (${fmt(qMgd, 3)} MGD).`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Pure Mass (lbs/day)", "Khối lượng (lbs/day)"), `${fmt(lbsPure, 1)} lb/d`, "Q(MGD) × C × 8.34", "ok"),
          kpi(L("Pure Mass (kg/day)", "Khối lượng (kg/ngày)"), `${fmt(kgPure, 1)} kg/d`, "Q(m³/d) × C / 1000", "ok"),
          kpi(L("Commercial Feed", "Lượng hóa chất thương mại"), `${fmt(kgComm, 1)} kg/d`, `${fmt(lbsComm, 1)} lb/d @ ${fmt(purity, 1)}%`, tone),
          kpi(L("Hourly Feed Rate", "Lưu lượng châm theo giờ"), `${fmt(kgComm / 24, 2)} kg/h`, `${fmt(lbsComm / 24, 2)} lb/h`)
        ]
      };
    },

    svi_fm_srt(form) {
      const sv30 = Math.max(0, Math.min(1000, num(form, "sv30", 360)));
      const mlss = Math.max(100, num(form, "mlss", 3000));
      const mlvssRatio = Math.max(0.4, Math.min(0.95, num(form, "mlvss_ratio", 0.78)));
      const q = Math.max(1, num(form, "flow", 1000));
      const bod = Math.max(1, num(form, "bod", 220));
      const vol = Math.max(1, num(form, "vol", 250));
      const qWas = Math.max(0.1, num(form, "q_was", 15));
      const rasSs = Math.max(500, num(form, "ras_ss", 7500));

      const svi = (sv30 * 1000) / mlss;
      const mlvss = mlss * mlvssRatio;
      const bodLoadKg = (q * bod) / 1000;
      const bioKg = (vol * mlvss) / 1000;
      const fm = bodLoadKg / Math.max(0.01, bioKg);
      const totalMlssKg = (vol * mlss) / 1000;
      const wasKg = (qWas * rasSs) / 1000;
      const srt = totalMlssKg / Math.max(0.01, wasKg);
      const hrt = (vol / q) * 24;

      let tone = "ok";
      let banner = L(`Healthy Activated Sludge: SVI ${fmt(svi, 0)} mL/g (target 80–150), F/M ${fmt(fm, 2)}, SRT ${fmt(srt, 1)} d.`,
        `Bùn hoạt tính ổn định: SVI ${fmt(svi, 0)} mL/g (chuẩn 80–150), F/M ${fmt(fm, 2)}, SRT ${fmt(srt, 1)} ngày.`);
      if (svi > 150) {
        tone = "err";
        banner = L(`⚠️ BULKING ALERT: SVI = ${fmt(svi, 0)} mL/g (> 150 mL/g) — check low DO, low F/M (${fmt(fm, 2)}), or nutrient deficiency!`,
          `⚠️ CẢNH BÁO TRƯƠNG NỞ BÙN: SVI = ${fmt(svi, 0)} mL/g (> 150) — kiểm tra DO thấp, F/M (${fmt(fm, 2)}) hoặc thiếu dinh dưỡng N/P!`);
      } else if (svi < 70) {
        tone = "warn";
        banner = L(`⚠️ PIN-FLOC / OLD SLUDGE: SVI = ${fmt(svi, 0)} mL/g (< 70) & SRT = ${fmt(srt, 1)} d — risk of turbid effluent.`,
          `⚠️ BÙN GIÀ / VỠ BÔNG (PIN-FLOC): SVI = ${fmt(svi, 0)} mL/g (< 70) & SRT = ${fmt(srt, 1)} ngày — dễ đục nước đầu ra.`);
      }
      return {
        tone, banner,
        kpis: [
          kpi("SVI (mL/g)", `${fmt(svi, 0)} mL/g`, L("Optimal: 80–150", "Chuẩn: 80–150"), svi > 150 ? "err" : svi < 70 ? "warn" : "ok"),
          kpi("F/M Ratio", `${fmt(fm, 2)} d⁻¹`, L("CAS: 0.2–0.4 · EA: 0.05–0.15", "CAS: 0.2–0.4 · EA: 0.05–0.15"), fm > 0.6 ? "warn" : "ok"),
          kpi("SRT / MCRT", `${fmt(srt, 1)} d`, `WAS = ${fmt(wasKg, 1)} kg/d`, srt < 4 ? "warn" : "ok"),
          kpi("HRT (Aeration)", `${fmt(hrt, 1)} h`, `BOD = ${fmt(bodLoadKg, 1)} kg/d`)
        ]
      };
    },

    qcvn_2025(form) {
      const std = str(form, "std", "14");
      const flowBand = str(form, "flow_band", "lte2000");
      const col = str(form, "col", "A");
      const bodyType = str(form, "body_type", "river");
      const key = `${std}_${flowBand}`;
      const rec = QCVN_DB[key];
      const lim = rec[col];

      const sample = {
        BOD5: num(form, "bod5", 28),
        COD: num(form, "cod", 62),
        TSS: num(form, "tss", 35),
        NH4_N: num(form, "nh4", 3.5),
        TN: num(form, "tn", 18),
        TP: num(form, "tp", 2.8)
      };
      const tpLimit = bodyType === "lake" ? lim.TP_lake : lim.TP_river;
      const checks = [
        ["BOD₅ (mg/L)", sample.BOD5, lim.BOD5],
        ["COD (mg/L)", sample.COD, lim.COD],
        ["TSS (mg/L)", sample.TSS, lim.TSS],
        ["NH₄⁺-N (mg/L)", sample.NH4_N, lim.NH4_N],
        ["Total N (mg/L)", sample.TN, lim.TN],
        [bodyType === "lake" ? "Total P — Hồ/Đầm (mg/L)" : "Total P — Sông/Suối (mg/L)", sample.TP, tpLimit]
      ];
      const fails = checks.filter((c) => c[1] > c[2]);
      const tableBody = document.getElementById("qcvn-live-tbody");
      if (tableBody) {
        tableBody.innerHTML = checks.map(([name, val, max]) => {
          const ok = val <= max;
          return `<tr>
            <th>${name}</th>
            <td class="mono" data-label="${L("Your Sample", "Mẫu đo")}">${fmt(val, 2)}</td>
            <td class="mono" data-label="${L("Limit Col " + col, "Giới hạn Cột " + col)}">≤ ${fmt(max, 2)}</td>
            <td data-label="${L("Status", "Kết luận")}"><span class="${ok ? "badge-pass" : "badge-fail"}">${ok ? L("PASS", "ĐẠT") : L("EXCEED +" + fmt(((val - max) / max) * 100, 0) + "%", "VƯỢT +" + fmt(((val - max) / max) * 100, 0) + "%")}</span></td>
          </tr>`;
        }).join("") + `<tr><th>Coliform (MPN/100mL)</th><td class="mono" data-label="Sample">—</td><td class="mono" data-label="Limit">≤ ${fmt(lim.Coliform, 0)}</td><td data-label="Note">pH ${lim.pH} · TOC ≤ ${lim.TOC} mg/L</td></tr>`;
      }
      const tone = fails.length === 0 ? "ok" : "err";
      const banner = fails.length === 0
        ? L(`✅ COMPLIANT with ${rec.title} — Column ${col} (0 exceedances across 6 core parameters).`,
            `✅ ĐẠT CHUẨN ${rec.title} — Cột ${col} (6/6 chỉ tiêu chính đều đạt; không còn nhân hệ số Kq/Kf).`)
        : L(`❌ ${fails.length} EXCEEDANCE(S) vs ${rec.title} — Col ${col}: ${fails.map(f => f[0]).join(", ")}.`,
            `❌ VƯỢT NGƯỠNG ${fails.length} CHỈ TIÊU theo ${rec.title} — Cột ${col}: ${fails.map(f => f[0]).join(", ")}.`);
      return {
        tone, banner,
        kpis: [
          kpi("BOD₅ / COD", `≤ ${lim.BOD5} / ${lim.COD}`, "mg/L", sample.BOD5 <= lim.BOD5 && sample.COD <= lim.COD ? "ok" : "err"),
          kpi("TSS / NH₄⁺-N", `≤ ${lim.TSS} / ${lim.NH4_N}`, "mg/L", sample.TSS <= lim.TSS && sample.NH4_N <= lim.NH4_N ? "ok" : "err"),
          kpi("Total N / Total P", `≤ ${lim.TN} / ${tpLimit}`, bodyType === "lake" ? L("Lake/Pond", "Hồ/Ao/Đầm") : L("River/Stream", "Sông/Suối"), sample.TN <= lim.TN && sample.TP <= tpLimit ? "ok" : "err"),
          kpi("Coliform / pH", `≤ ${fmt(lim.Coliform, 0)}`, `pH ${lim.pH} · TOC ≤ ${lim.TOC}`)
        ]
      };
    },

    breakpoint_ct(form) {
      const nh3 = Math.max(0, num(form, "nh3", 2.0));
      const dose = Math.max(0, num(form, "dose", 18.0));
      const ph = Math.max(5.0, Math.min(10.0, num(form, "ph", 7.2)));
      const hrtMin = Math.max(1, num(form, "hrt", 45));
      const bf = Math.max(0.1, Math.min(1.0, num(form, "bf", 0.5)));

      const bpTheo = 7.6 * nh3;
      const bpField = 10.0 * nh3;
      const hoclFrac = 100 / (1 + Math.pow(10, ph - 7.5));
      const oclFrac = 100 - hoclFrac;
      let freeCl = 0, combCl = 0, zone = "";
      if (dose <= 5.0 * nh3) {
        combCl = dose * 0.85;
        zone = L("Zone 2: Combined Chloramines Forming", "Vùng 2: Tạo Chloramine kết hợp");
      } else if (dose < bpTheo) {
        const fracLeft = Math.max(0, (bpTheo - dose) / Math.max(0.1, bpTheo - 5.0 * nh3));
        combCl = (5.0 * nh3 * 0.85) * fracLeft;
        zone = L("Zone 3: BREAKPOINT DIP (Residual Drops!)", "Vùng 3: VÙNG TỤT DƯ CLO (Đang phá hủy NH₃!)");
      } else {
        freeCl = Math.max(0, dose - bpTheo);
        combCl = 0.2 * nh3;
        zone = L("Zone 4: Free Chlorine Residual Active", "Vùng 4: Sau điểm gãy — Clo tự do hoạt động!");
      }
      const t10 = hrtMin * bf;
      const ct = freeCl * t10;
      const tone = freeCl < 0.5 ? "err" : (ph > 8.0 || ct < 30 ? "warn" : "ok");
      const banner = `${zone} · HOCl = ${fmt(hoclFrac, 1)}% @ pH ${fmt(ph, 1)} · CT(T₁₀) = ${fmt(ct, 1)} mg·min/L.`;
      return {
        tone, banner,
        kpis: [
          kpi(L("Breakpoint (7.6:1)", "Điểm gãy (7.6:1)"), `${fmt(bpTheo, 1)} mg/L`, L(`Field: ~${fmt(bpField, 1)} mg/L`, `Thực tế: ~${fmt(bpField, 1)} mg/L`)),
          kpi(L("Free Cl₂ Residual", "Clo tự do đầu ra"), `${fmt(freeCl, 2)} mg/L`, `Combined: ${fmt(combCl, 2)} mg/L`, freeCl >= 0.5 ? "ok" : "err"),
          kpi("HOCl Active %", `${fmt(hoclFrac, 1)}%`, `OCl⁻ = ${fmt(oclFrac, 1)}% (pKa 7.5)`, hoclFrac >= 50 ? "ok" : "warn"),
          kpi("CT = C × T₁₀", `${fmt(ct, 1)}`, `T₁₀ = ${fmt(t10, 1)} min (BF ${fmt(bf, 2)})`, ct >= 30 ? "ok" : "warn")
        ]
      };
    },

    pump_npsh_hammer(form) {
      const hs = num(form, "hs", 1.5);
      const hf = Math.max(0, num(form, "hf", 0.5));
      const npshr = Math.max(0.5, num(form, "npshr", 4.0));
      const pipeL = Math.max(10, num(form, "pipe_l", 600));
      const v = Math.max(0.1, num(form, "vel", 1.85));
      const waveA = Math.max(250, num(form, "wave_a", 1050));
      const tc = Math.max(0.1, num(form, "tc", 0.5));
      const hz = Math.max(20, Math.min(60, num(form, "hz", 40)));

      const npsha = 10.33 + hs - hf - 0.32;
      const margin = npsha - npshr;
      const tCrit = (2 * pipeL) / waveA;
      const dHFull = (waveA * v) / 9.81;
      const dH = tc <= tCrit ? dHFull : dHFull * (tCrit / tc);
      const dBar = dH * 0.0981;
      const vfdPowerPct = Math.pow(hz / 50, 3) * 100;

      const cavRisk = margin < 0.6;
      const surgeRisk = dBar > 10;
      const tone = (cavRisk || surgeRisk) ? "err" : (dBar > 5 ? "warn" : "ok");
      const banner = cavRisk
        ? L(`🚨 CAVITATION DANGER: NPSHa (${fmt(npsha, 2)} m) < NPSHr + 0.6 m (${fmt(npshr + 0.6, 2)} m)!`, `🚨 NGUY CƠ XÂM THỰC BƠM: NPSHa (${fmt(npsha, 2)} m) < NPSHr + 0.6 m!`)
        : surgeRisk
          ? L(`🚨 WATER HAMMER SURGE: +${fmt(dBar, 1)} bar (+${fmt(dH, 0)} m) because Tc (${fmt(tc, 2)} s) ≤ 2L/a (${fmt(tCrit, 2)} s)!`, `🚨 XUNG ÁP BÚA NƯỚC NGUY HIỂM: +${fmt(dBar, 1)} bar (+${fmt(dH, 0)} m) vì Tc ≤ 2L/a (${fmt(tCrit, 2)} s)!`)
          : L(`✅ SAFE HYDRAULICS: NPSH margin +${fmt(margin, 2)} m · Surge +${fmt(dBar, 1)} bar · VFD ${fmt(hz, 0)} Hz uses ${fmt(vfdPowerPct, 1)}% power.`,
              `✅ THỦY LỰC AN TOÀN: Biên NPSH +${fmt(margin, 2)} m · Xung áp +${fmt(dBar, 1)} bar · Biến tần ${fmt(hz, 0)} Hz ăn ${fmt(vfdPowerPct, 1)}% điện.`);
      return {
        tone, banner,
        kpis: [
          kpi("NPSHa vs NPSHr", `${fmt(npsha, 2)} m`, L(`Margin: ${margin >= 0 ? "+" : ""}${fmt(margin, 2)} m (need ≥0.6)`, `Biên dự trữ: ${fmt(margin, 2)} m (≥0.6)`), cavRisk ? "err" : "ok"),
          kpi(L("Joukowsky Surge ΔP", "Xung áp Búa nước ΔP"), `+${fmt(dBar, 1)} bar`, `+${fmt(dH, 0)} m head`, surgeRisk ? "err" : dBar > 5 ? "warn" : "ok"),
          kpi("Critical Time Tc", `${fmt(tCrit, 2)} s`, tc <= tCrit ? L("RAPID CLOSURE (Full Shock!)", "ĐÓNG NHANH (Full Shock!)") : L("Slow Closure (Damped)", "Đóng chậm (Giảm xung)"), tc <= tCrit ? "err" : "ok"),
          kpi(`VFD Power (${fmt(hz, 0)}/50 Hz)`, `${fmt(vfdPowerPct, 1)}%`, L(`Saves ${fmt(100 - vfdPowerPct, 1)}% kW`, `Tiết kiệm ${fmt(100 - vfdPowerPct, 1)}% điện`), "ok")
        ]
      };
    },

    alkalinity_714(form) {
      const q = Math.max(1, num(form, "flow", 500));
      const nh4Rem = Math.max(0, num(form, "nh4_rem", 35));
      const no3Denit = Math.max(0, num(form, "no3_denit", 22));
      const alkIn = Math.max(0, num(form, "alk_in", 180));
      const alkTarget = Math.max(50, num(form, "alk_target", 80));

      const alkConsumed = 7.14 * nh4Rem;
      const alkRecovered = 3.57 * no3Denit;
      const netUsed = alkConsumed - alkRecovered;
      const alkOut = alkIn - netUsed;
      const deficit = Math.max(0, alkTarget - alkOut);
      const sodaAshKg = (q * deficit * 1.06) / 1000;
      const bicarbKg = (q * deficit * 1.68) / 1000;
      const limeKg = (q * deficit * 0.74) / 1000;

      const tone = alkOut < 50 ? "err" : (deficit > 0 ? "warn" : "ok");
      const banner = alkOut < 50
        ? L(`🚨 pH CRASH RISK: Effluent alkalinity plunges to ${fmt(alkOut, 0)} mg/L CaCO₃ (< 50) — nitrification stalls! Dose ${fmt(sodaAshKg, 1)} kg/d Soda Ash.`,
            `🚨 NGUY CƠ TỤT pH ĐỨNG NITRAT HÓA: Độ kiềm đầu ra chỉ còn ${fmt(alkOut, 0)} mg/L CaCO₃ (< 50)! Cần châm ${fmt(sodaAshKg, 1)} kg/ngày Na₂CO₃.`)
        : deficit > 0
          ? L(`⚠️ Low buffer (${fmt(alkOut, 0)} mg/L < target ${fmt(alkTarget, 0)}): supplement ${fmt(sodaAshKg, 1)} kg/d Na₂CO₃ or improve anoxic denitrification.`,
              `⚠️ Độ kiềm hơi sát (${fmt(alkOut, 0)} < mục tiêu ${fmt(alkTarget, 0)} mg/L): bổ sung ${fmt(sodaAshKg, 1)} kg/ngày Soda Ash hoặc tăng khử Nitrat thiếu khí.`)
          : L(`✅ SAFE BUFFER: Residual alkalinity = ${fmt(alkOut, 0)} mg/L CaCO₃ (Anoxic denitrification recovers ${fmt(alkRecovered, 0)} mg/L!).`,
              `✅ ĐỆM pH AN TOÀN: Độ kiềm dư = ${fmt(alkOut, 0)} mg/L CaCO₃ (Bể Anoxic hồi lại tới ${fmt(alkRecovered, 0)} mg/L!).`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Alkalinity Used (7.14×)", "Kiềm tiêu thụ (7.14×)"), `${fmt(alkConsumed, 0)} mg/L`, L(`Recovered (3.57×): +${fmt(alkRecovered, 0)}`, `Hồi lại từ Anoxic: +${fmt(alkRecovered, 0)}`)),
          kpi(L("Effluent Alkalinity", "Độ kiềm đầu ra"), `${fmt(alkOut, 0)} mg/L`, L("Safe floor: ≥ 70–100 mg/L", "Ngưỡng an toàn ≥ 70–100"), tone),
          kpi("Soda Ash (Na₂CO₃)", `${fmt(sodaAshKg, 1)} kg/d`, `Deficit: ${fmt(deficit, 0)} mg/L`, deficit > 0 ? "warn" : "ok"),
          kpi("NaHCO₃ / Ca(OH)₂", `${fmt(bicarbKg, 1)} / ${fmt(limeKg, 1)}`, "kg/d (Bicarb / Hydrated Lime)")
        ]
      };
    },

    mbbr_sizing(form) {
      const q = Math.max(1, num(form, "flow", 500));
      const bodIn = Math.max(1, num(form, "bod_in", 250));
      const bodOut = Math.max(0, num(form, "bod_out", 25));
      const ssa = Math.max(200, num(form, "ssa", 500));
      const fillPct = Math.max(15, Math.min(70, num(form, "fill", 50)));
      const salr = Math.max(1, num(form, "salr", 10));

      const bodRemKg = (q * Math.max(0, bodIn - bodOut)) / 1000;
      const reqAreaM2 = (bodRemKg * 1000) / salr;
      const mediaVolM3 = reqAreaM2 / ssa;
      const tankVolM3 = mediaVolM3 / (fillPct / 100);
      const hrt = (tankVolM3 / q) * 24;

      const tone = fillPct > 65 ? "err" : (fillPct > 60 ? "warn" : "ok");
      const banner = fillPct > 65
        ? L(`⚠️ FILL TOO HIGH (${fmt(fillPct, 0)}% > 65%): Media cannot roll freely — clogging & dead zones! Keep fill ≤ 60–65%.`,
            `⚠️ ĐỘ ĐẦY GIÁ THỂ QUÁ CAO (${fmt(fillPct, 0)}% > 65%): Giá thể kẹt không đảo trộn được! Nên giữ ≤ 60–65%.`)
        : L(`✅ MBBR Sized: ${fmt(mediaVolM3, 1)} m³ carriers (${fmt(fillPct, 0)}% fill) inside ${fmt(tankVolM3, 1)} m³ reactor (HRT ${fmt(hrt, 1)} h).`,
            `✅ Đã định cỡ MBBR: Cần ${fmt(mediaVolM3, 1)} m³ giá thể (độ đầy ${fmt(fillPct, 0)}%) trong bể ${fmt(tankVolM3, 1)} m³ (HRT ${fmt(hrt, 1)} giờ).`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Required Biofilm Area", "Diện tích màng sinh học"), `${fmt(reqAreaM2, 0)} m²`, `BOD rem = ${fmt(bodRemKg, 1)} kg/d`),
          kpi(L("Media Volume", "Thể tích giá thể MBBR"), `${fmt(mediaVolM3, 1)} m³`, `SSA = ${fmt(ssa, 0)} m²/m³`, "ok"),
          kpi(L("Reactor Tank Volume", "Thể tích bể MBBR"), `${fmt(tankVolM3, 1)} m³`, `Fill = ${fmt(fillPct, 0)}%`, tone),
          kpi("Hydraulic HRT", `${fmt(hrt, 1)} h`, `SALR = ${fmt(salr, 1)} g/m²·d`)
        ]
      };
    },

    lamella_sizing(form) {
      const q = Math.max(1, num(form, "flow", 700));
      const nPlates = Math.max(4, num(form, "n_plates", 24));
      const plateW = Math.max(0.3, num(form, "plate_w", 1.5));
      const plateL = Math.max(0.4, num(form, "plate_l", 1.2));
      const ang = Math.max(30, Math.min(70, num(form, "ang", 60)));
      const pac = Math.max(0, num(form, "pac", 85));

      const rad = (ang * Math.PI) / 180;
      const aProjOne = plateW * plateL * Math.cos(rad);
      const aEff = nPlates * aProjOne;
      const qM3h = q / 24;
      const sor = qM3h / Math.max(0.01, aEff);
      const planArea = (nPlates * 0.055 / Math.sin(rad)) * plateW;
      const pacKgD = (q * pac) / 1000;

      let tone = "ok";
      let banner = L(`✅ SELF-CLEANING 60° LAMELLA: A_eff = ${fmt(aEff, 1)} m², Hazen SOR = ${fmt(sor, 2)} m³/m²·h (target 0.5–1.5).`,
        `✅ TẤM LẮNG LAMELLA TỰ LÀM SẠCH: A_eff = ${fmt(aEff, 1)} m², tải bề mặt SOR = ${fmt(sor, 2)} m³/m²·h (chuẩn 0.5–1.5).`);
      if (ang < 55) {
        tone = "err";
        banner = L(`🚨 SLUDGE PLUGGING RISK: Angle ${fmt(ang, 0)}° < 55° — hydroxide flocs stop sliding and choke channels solid!`,
          `🚨 NGUY CƠ NGHẸT BÙN LAMELLA: Góc nghiêng ${fmt(ang, 0)}° < 55° — bùn keo tụ không tự trượt xuống phễu được!`);
      } else if (pac > 150) {
        tone = "warn";
        banner = L(`⚠️ CHARGE REVERSAL RISK: PAC = ${fmt(pac, 0)} mg/L (> 150) — run Jar Test before overdosing into +mV milky haze!`,
          `⚠️ NGUY CƠ ĐẢO ĐIỆN TÍCH (+mV): PAC = ${fmt(pac, 0)} mg/L quá cao — chạy Jar Test kiểm tra ngay tránh đục trắng!`);
      } else if (sor > 1.8) {
        tone = "warn";
        banner = L(`⚠️ HIGH SOR (${fmt(sor, 2)} m³/m²·h > 1.8): Add more plates or widen pack to prevent floc carryover.`,
          `⚠️ TẢI BỀ MẶT CAO (${fmt(sor, 2)} > 1.8 m³/m²·h): Tăng số tấm lắng hoặc bề rộng để tránh trôi bông bùn.`);
      }
      return {
        tone, banner,
        kpis: [
          kpi("Effective Area A_eff", `${fmt(aEff, 1)} m²`, `N·W·L·cos(${fmt(ang, 0)}°)`, "ok"),
          kpi("Hazen SOR", `${fmt(sor, 2)} m/h`, L("Target: 0.5–1.5 m³/m²·h", "Chuẩn: 0.5–1.5 m³/m²·h"), sor > 1.8 ? "warn" : "ok"),
          kpi(L("Self-Clean Angle", "Góc tự làm sạch"), `${fmt(ang, 0)}°`, ang >= 55 ? L("OK (≥ 55°–60°)", "ĐẠT (≥ 55°–60°)") : L("CLOGS (< 55°!)", "NGHẸT BÙN (< 55°!)"), ang < 55 ? "err" : "ok"),
          kpi("PAC Demand", `${fmt(pacKgD, 1)} kg/d`, L(`Pack plan ≈ ${fmt(planArea, 1)} m²`, `Mặt bằng tấm ≈ ${fmt(planArea, 1)} m²`), pac > 150 ? "warn" : "ok")
        ]
      };
    },

    blower_aeration(form) {
      const q = Math.max(1, num(form, "flow", 500));
      const bodRem = Math.max(1, num(form, "bod_rem", 220));
      const nh4Rem = Math.max(0, num(form, "nh4_rem", 30));
      const depth = Math.max(2, Math.min(8, num(form, "depth", 4.5)));
      const sotePerM = Math.max(2, Math.min(9, num(form, "sote_m", 5.5)));
      const alpha = Math.max(0.3, Math.min(0.9, num(form, "alpha", 0.55)));
      const blowerEff = Math.max(0.4, Math.min(0.85, num(form, "eff", 0.68)));

      const aotrKgD = (q * (1.15 * bodRem + 4.57 * nh4Rem)) / 1000;
      const sotrKgD = aotrKgD / alpha;
      const soteFrac = Math.min(0.45, (sotePerM * depth) / 100);
      const airNm3D = sotrKgD / (0.28 * soteFrac);
      const airNm3H = airNm3D / 24;
      const p1 = 101.325;
      const p2 = p1 + depth * 9.81 + 6.0;
      const mAirKgS = (airNm3H * 1.293) / 3600;
      const kwShaft = (mAirKgS * 1.005 * 298 / (0.283 * blowerEff)) * (Math.pow(p2 / p1, 0.283) - 1);
      const kwhPerM3 = (kwShaft * 24) / q;

      const tone = kwhPerM3 > 0.8 ? "warn" : "ok";
      const banner = L(`AOTR = ${fmt(aotrKgD, 0)} kg O₂/d → SOTR = ${fmt(sotrKgD, 0)} kg/d → Airflow ${fmt(airNm3H, 0)} Nm³/h (${fmt(kwShaft, 1)} kW shaft, ${fmt(kwhPerM3, 2)} kWh/m³).`,
        `Nhu cầu AOTR = ${fmt(aotrKgD, 0)} kg O₂/ngày → SOTR = ${fmt(sotrKgD, 0)} kg/ngày → Lưu lượng khí ${fmt(airNm3H, 0)} Nm³/h (${fmt(kwShaft, 1)} kW, ${fmt(kwhPerM3, 2)} kWh/m³).`);
      return {
        tone, banner,
        kpis: [
          kpi("AOTR / SOTR", `${fmt(aotrKgD, 0)} / ${fmt(sotrKgD, 0)}`, `kg O₂/d (α = ${fmt(alpha, 2)})`, "ok"),
          kpi(L("Design Airflow", "Lưu lượng máy thổi khí"), `${fmt(airNm3H, 0)} Nm³/h`, `${fmt(airNm3H / 60, 1)} Nm³/min · SOTE ${fmt(soteFrac * 100, 1)}%`, "ok"),
          kpi(L("Blower Shaft Power", "Công suất trục thổi khí"), `${fmt(kwShaft, 1)} kW`, `ΔP = ${fmt(p2 - p1, 1)} kPa (H=${fmt(depth, 1)} m)`, tone),
          kpi("Specific Energy", `${fmt(kwhPerM3, 2)} kWh/m³`, L(`${fmt(kwShaft * 24, 0)} kWh/day`, `${fmt(kwShaft * 24, 0)} kWh/ngày`))
        ]
      };
    },

    clarifier_sor_slr(form) {
      const q = Math.max(1, num(form, "flow", 1000));
      const qPeak = Math.max(q, num(form, "flow_peak", 1800));
      const dia = Math.max(2, num(form, "dia", 10));
      const mlss = Math.max(500, num(form, "mlss", 3200));
      const rasPct = Math.max(20, Math.min(200, num(form, "ras_pct", 75)));

      const area = Math.PI * Math.pow(dia / 2, 2);
      const weirLen = Math.PI * (dia - 0.6);
      const sorAvg = q / area;
      const sorPeak = qPeak / area;
      const worPeak = qPeak / weirLen;
      const qTotalPeak = qPeak * (1 + rasPct / 100);
      const slrPeak = (qTotalPeak * (mlss / 1000)) / area;

      const bad = sorPeak > 40 || slrPeak > 180 || worPeak > 300;
      const warn = !bad && (sorAvg > 24 || slrPeak > 140);
      const tone = bad ? "err" : warn ? "warn" : "ok";
      const banner = bad
        ? L(`🚨 WASHOUT RISK AT PEAK FLOW: SOR_peak = ${fmt(sorPeak, 1)} m/d (>40) or SLR = ${fmt(slrPeak, 0)} kg/m²·d (>180)! Increase diameter.`,
            `🚨 NGUY CƠ TRÔI BÙN GIỜ CAO ĐIỂM: SOR đỉnh = ${fmt(sorPeak, 1)} m/d hoặc tải bùn SLR = ${fmt(slrPeak, 0)} kg/m²·d quá cao! Cần tăng đường kính bể.`)
        : L(`✅ CLARIFIER BALANCED (Ø${fmt(dia, 1)} m, A = ${fmt(area, 1)} m²): SOR avg ${fmt(sorAvg, 1)} m/d · Peak SLR ${fmt(slrPeak, 0)} kg/m²·d.`,
            `✅ BỂ LẮNG ĐẠT CHUẨN (Ø${fmt(dia, 1)} m, A = ${fmt(area, 1)} m²): SOR TB ${fmt(sorAvg, 1)} m/d · SLR đỉnh ${fmt(slrPeak, 0)} kg/m²·d.`);
      return {
        tone, banner,
        kpis: [
          kpi("SOR Avg / Peak", `${fmt(sorAvg, 1)} / ${fmt(sorPeak, 1)}`, "m³/m²·d (≤24 avg / ≤40 peak)", sorPeak > 40 ? "err" : "ok"),
          kpi("SLR Peak", `${fmt(slrPeak, 0)} kg/m²·d`, L("Limit: ≤ 150–180 kg/m²·d", "Chuẩn: ≤ 150–180 kg/m²·d"), slrPeak > 180 ? "err" : slrPeak > 140 ? "warn" : "ok"),
          kpi("Weir Loading WOR", `${fmt(worPeak, 0)} m³/m·d`, L("Limit: ≤ 250–300 m³/m·d", "Chuẩn: ≤ 250–300 m³/m·d"), worPeak > 300 ? "err" : "ok"),
          kpi("Surface Area", `${fmt(area, 1)} m²`, `Weir L = ${fmt(weirLen, 1)} m`)
        ]
      };
    },

    uasb_biogas(form) {
      const q = Math.max(1, num(form, "flow", 1200));
      const codIn = Math.max(500, num(form, "cod_in", 4500));
      const effPct = Math.max(40, Math.min(92, num(form, "eff", 80)));
      const olr = Math.max(2, Math.min(20, num(form, "olr", 8)));
      const height = Math.max(4, Math.min(8, num(form, "height", 6.0)));

      const codLoad = (q * codIn) / 1000;
      const codRem = codLoad * (effPct / 100);
      const vol = codLoad / olr;
      const area = vol / height;
      const vUp = (q / 24) / area;
      const ch4Nm3D = codRem * 0.35;
      const biogasNm3D = ch4Nm3D / 0.70;
      const thermalKwhD = ch4Nm3D * 9.97;
      const elecKw = (thermalKwhD * 0.35) / 24;

      const tone = vUp > 1.0 ? "err" : (vUp < 0.3 ? "warn" : "ok");
      const banner = vUp > 1.0
        ? L(`🚨 GRANULE WASHOUT RISK: Upflow velocity ${fmt(vUp, 2)} m/h > 1.0 m/h! Lower reactor height or widen plan area.`,
            `🚨 NGUY CƠ TRÔI BÙN HẠT: Vận tốc dâng ${fmt(vUp, 2)} m/h > 1.0 m/h! Cần giảm chiều cao bể hoặc mở rộng diện tích đáy.`)
        : L(`✅ UASB ENERGY GAIN: ${fmt(biogasNm3D, 0)} Nm³/d biogas (${fmt(ch4Nm3D, 0)} Nm³ CH₄/d ≈ ${fmt(elecKw, 1)} kW continuous CHP power!).`,
            `✅ HIỆU QUẢ NĂNG LƯỢNG UASB: Thu ${fmt(biogasNm3D, 0)} Nm³/ngày Biogas (${fmt(ch4Nm3D, 0)} Nm³ CH₄ ≈ ${fmt(elecKw, 1)} kW điện liên tục!).`);
      return {
        tone, banner,
        kpis: [
          kpi("Reactor Volume", `${fmt(vol, 0)} m³`, `Area = ${fmt(area, 1)} m² @ H=${fmt(height, 1)} m`, "ok"),
          kpi(L("Upflow Velocity", "Vận tốc nước dâng"), `${fmt(vUp, 2)} m/h`, L("Optimal: 0.5–0.9 m/h", "Chuẩn: 0.5–0.9 m/h"), tone),
          kpi("Methane CH₄", `${fmt(ch4Nm3D, 0)} Nm³/d`, `Biogas (70%): ${fmt(biogasNm3D, 0)} Nm³/d`, "ok"),
          kpi(L("CHP Electricity", "Công suất phát điện CHP"), `${fmt(elecKw, 1)} kW`, `${fmt(thermalKwhD, 0)} kWh_th/d`, "ok")
        ]
      };
    },

    ro_flux_lsi(form) {
      const qFeed = Math.max(1, num(form, "q_feed", 40));
      const qPerm = Math.max(0.5, num(form, "q_perm", 30));
      const areaM2 = Math.max(10, num(form, "area", 1480));
      const tdsFeed = Math.max(50, num(form, "tds_feed", 2000));
      const tdsPerm = Math.max(1, num(form, "tds_perm", 35));
      const ph = Math.max(5.5, Math.min(9.5, num(form, "ph", 7.6)));
      const caHard = Math.max(10, num(form, "ca_hard", 180));
      const alk = Math.max(10, num(form, "alk", 140));
      const tempC = Math.max(5, Math.min(45, num(form, "temp", 25)));

      const recPct = Math.min(95, (qPerm / qFeed) * 100);
      const cf = 1 / Math.max(0.05, 1 - recPct / 100);
      const fluxLmh = (qPerm * 1000) / areaM2;
      const fluxGfd = fluxLmh * 0.589;
      const rejPct = (1 - tdsPerm / tdsFeed) * 100;
      const tdsBrine = tdsFeed * cf;

      // Standard Langelier Saturation Index (LSI) on feed water
      const A = (Math.log10(Math.max(10, tdsFeed)) - 1) / 10;
      const B = -13.12 * Math.log10(tempC + 273) + 34.55;
      const C = Math.log10(Math.max(1, caHard)) - 0.4;
      const D = Math.log10(Math.max(1, alk));
      const phs = (9.3 + A + B) - (C + D);
      const lsi = ph - phs;
      const lsiBrine = lsi + Math.log10(cf) * 1.4;

      const tone = (fluxLmh > 25 || lsiBrine > 1.8) ? "err" : (recPct > 82 || lsi > 0.5 ? "warn" : "ok");
      const banner = fluxLmh > 25
        ? L(`🚨 HIGH MEMBRANE FLUX (${fmt(fluxLmh, 1)} LMH > 25): Rapid biofouling & scaling! Add elements or lower recovery.`,
            `🚨 THÔNG LƯỢNG MÀNG QUÁ CAO (${fmt(fluxLmh, 1)} LMH > 25): Nhanh tắc màng! Cần tăng số màng RO hoặc hạ thu hồi.`)
        : L(`Recovery ${fmt(recPct, 1)}% (CF ${fmt(cf, 2)}×) · Flux ${fmt(fluxLmh, 1)} LMH (${fmt(fluxGfd, 1)} GFD) · Feed LSI ${lsi >= 0 ? "+" : ""}${fmt(lsi, 2)} (Brine ~${lsiBrine >= 0 ? "+" : ""}${fmt(lsiBrine, 2)}).`,
            `Thu hồi ${fmt(recPct, 1)}% (CF ${fmt(cf, 2)}×) · Flux ${fmt(fluxLmh, 1)} LMH · LSI nước cấp ${lsi >= 0 ? "+" : ""}${fmt(lsi, 2)} (Nước thải đậm đặc ~${lsiBrine >= 0 ? "+" : ""}${fmt(lsiBrine, 2)}).`);
      return {
        tone, banner,
        kpis: [
          kpi("Recovery / CF", `${fmt(recPct, 1)}%`, `Conc Factor = ${fmt(cf, 2)}×`, recPct > 85 ? "warn" : "ok"),
          kpi("Membrane Flux", `${fmt(fluxLmh, 1)} LMH`, `${fmt(fluxGfd, 1)} GFD (Reuse 14–20 LMH)`, fluxLmh > 25 ? "err" : "ok"),
          kpi("Salt Rejection", `${fmt(rejPct, 2)}%`, `Brine TDS ≈ ${fmt(tdsBrine, 0)} mg/L`, rejPct >= 97 ? "ok" : "warn"),
          kpi("LSI (Feed / Brine)", `${lsi >= 0 ? "+" : ""}${fmt(lsi, 2)}`, `pHs=${fmt(phs, 2)} · Brine ${lsiBrine >= 0 ? "+" : ""}${fmt(lsiBrine, 2)}`, lsiBrine > 1.8 ? "err" : lsi > 0.5 ? "warn" : "ok")
        ]
      };
    },

    pipe_0785d2(form) {
      const diaMm = Math.max(25, num(form, "dia_mm", 200));
      const lenM = Math.max(1, num(form, "len_m", 100));
      const qM3h = Math.max(0.5, num(form, "q_m3h", 120));
      const headM = Math.max(0, num(form, "head_m", 25));

      const dM = diaMm / 1000;
      const areaM2 = 0.785398 * dM * dM;
      const volM3 = areaM2 * lenM;
      const volGal = volM3 * 264.172;
      const vel = (qM3h / 3600) / areaM2;
      const bar = headM / 10.197;
      const psi = (headM * 3.28084) / 2.31;

      const tone = vel > 2.5 ? "err" : (vel < 0.6 ? "warn" : "ok");
      const banner = vel > 2.5
        ? L(`🚨 EXCESSIVE VELOCITY (${fmt(vel, 2)} m/s > 2.5 m/s): High friction loss & water hammer risk — upsize DN pipe!`,
            `🚨 VẬN TỐC TRONG ỐNG QUÁ LỚN (${fmt(vel, 2)} m/s > 2.5 m/s): Tổn thất cao & dễ búa nước — tăng cỡ ống DN!`)
        : vel < 0.6
          ? L(`⚠️ LOW SELF-CLEANSING VELOCITY (${fmt(vel, 2)} m/s < 0.6 m/s): Grit & solids will settle in pipe invert!`,
              `⚠️ VẬN TỐC QUÁ THẤP (${fmt(vel, 2)} m/s < 0.6 m/s): Cát & cặn sẽ lắng đọng gây tắc ống!`)
          : L(`✅ OPTIMAL PIPE HYDRAULICS: v = ${fmt(vel, 2)} m/s (0.7–2.0 m/s target) · ${fmt(headM, 1)} m head = ${fmt(bar, 2)} bar (${fmt(psi, 1)} PSI).`,
              `✅ THỦY LỰC ỐNG TỐI ƯU: v = ${fmt(vel, 2)} m/s (chuẩn 0.7–2.0 m/s) · Cột áp ${fmt(headM, 1)} m = ${fmt(bar, 2)} bar (${fmt(psi, 1)} PSI).`);
      return {
        tone, banner,
        kpis: [
          kpi("Area (0.785·D²)", `${fmt(areaM2 * 10000, 1)} cm²`, `DN${fmt(diaMm, 0)} (${fmt(diaMm / 25.4, 1)}")`),
          kpi("Flow Velocity v", `${fmt(vel, 2)} m/s`, L("Self-clean: 0.6–2.0 m/s", "Tự làm sạch: 0.6–2.0 m/s"), tone),
          kpi("Pipe Volume", `${fmt(volM3, 2)} m³`, `${fmt(volGal, 0)} US gal`),
          kpi("Hydrostatic Pressure", `${fmt(bar, 2)} bar`, `${fmt(psi, 1)} PSI (${fmt(headM * 3.28084, 1)} ft)`)
        ]
      };
    },

    bod_nutrient_100_5_1(form) {
      const q = Math.max(1, num(form, "flow", 500));
      const bod = Math.max(10, num(form, "bod", 600));
      const cod = Math.max(10, num(form, "cod", 1000));
      const nIn = Math.max(0, num(form, "n_in", 12));
      const pIn = Math.max(0, num(form, "p_in", 2));

      const nReq = bod * 0.05;
      const pReq = bod * 0.01;
      const nDef = Math.max(0, nReq - nIn);
      const pDef = Math.max(0, pReq - pIn);
      const ureaKgD = ((q * nDef) / 1000) / 0.46;
      const dapKgD = ((q * pDef) / 1000) / 0.20;
      const ratio = bod / cod;
      const actN = (nIn / bod) * 100;
      const actP = (pIn / bod) * 100;

      const tone = (nDef > 0 || pDef > 0) ? "warn" : "ok";
      const banner = (nDef > 0 || pDef > 0)
        ? L(`⚠️ NUTRIENT DEFICIT (BOD:N:P = 100:${fmt(actN, 1)}:${fmt(actP, 1)}): Filamentous bulking risk! Dose ${fmt(ureaKgD, 1)} kg/d Urea & ${fmt(dapKgD, 1)} kg/d DAP.`,
            `⚠️ THIẾU DINH DƯỠNG (BOD:N:P = 100:${fmt(actN, 1)}:${fmt(actP, 1)}): Dễ bùng phát vi khuẩn sợi! Cần châm ${fmt(ureaKgD, 1)} kg/ngày Urê & ${fmt(dapKgD, 1)} kg/ngày DAP.`)
        : L(`✅ BALANCED NUTRIENTS (100:${fmt(actN, 1)}:${fmt(actP, 1)}) · BOD/COD = ${fmt(ratio, 2)} (${ratio >= 0.45 ? "Easily biodegradable" : "Moderate/refractory"}).`,
            `✅ CÂN BẰNG DINH DƯỠNG (100:${fmt(actN, 1)}:${fmt(actP, 1)}) · Tỷ lệ BOD/COD = ${fmt(ratio, 2)} (${ratio >= 0.45 ? "Dễ xử lý sinh học" : "Khó phân hủy, cân nhắc AOP/Fenton"}).`);
      return {
        tone, banner,
        kpis: [
          kpi("Actual BOD:N:P", `100 : ${fmt(actN, 1)} : ${fmt(actP, 1)}`, "Target aerobic: 100 : 5 : 1", tone),
          kpi("BOD₅ / COD Ratio", fmt(ratio, 2), ratio >= 0.45 ? L("Good biological fit", "Dễ phân hủy sinh học") : L("Refractory (< 0.35)", "Khó phân hủy sinh học"), ratio < 0.35 ? "warn" : "ok"),
          kpi("Urea (46% N)", `${fmt(ureaKgD, 1)} kg/d`, `N deficit: ${fmt(nDef, 1)} mg/L`, nDef > 0 ? "warn" : "ok"),
          kpi("DAP (~20% P)", `${fmt(dapKgD, 1)} kg/d`, `P deficit: ${fmt(pDef, 1)} mg/L`, pDef > 0 ? "warn" : "ok")
        ]
      };
    },

    tank_buoyancy(form) {
      const L_m = Math.max(2, num(form, "len", 12));
      const W_m = Math.max(2, num(form, "wid", 8));
      const H_m = Math.max(1.5, num(form, "dep", 4.5));
      const tWall = Math.max(0.15, num(form, "twall", 0.30));
      const tSlab = Math.max(0.20, num(form, "tslab", 0.40));
      const gwtDepth = Math.max(0, num(form, "gwt_sub", 4.0));
      const toeExt = Math.max(0, num(form, "toe", 0.40));

      const extL = L_m + 2 * tWall;
      const extW = W_m + 2 * tWall;
      const slabL = extL + 2 * toeExt;
      const slabW = extW + 2 * toeExt;
      const volWall = (extL * extW - L_m * W_m) * H_m;
      const volSlab = slabL * slabW * tSlab;
      const wtConcKn = (volWall + volSlab) * 24.5;
      const toeSoilArea = slabL * slabW - extL * extW;
      const soilWeightKn = toeSoilArea * Math.max(0, H_m - tSlab) * 10.0; // submerged soil ~10 kN/m³
      const totalDownKn = wtConcKn + soilWeightKn;
      const upliftKn = slabL * slabW * (gwtDepth + tSlab) * 9.81;
      const fs = totalDownKn / Math.max(1, upliftKn);

      const tone = fs < 1.15 ? "err" : (fs < 1.25 ? "warn" : "ok");
      const banner = fs < 1.15
        ? L(`🚨 FLOATATION DANGER (EMPTY TANK): FS = ${fmt(fs, 2)} < 1.15! Concrete tank will pop out of groundwater during dewatering — add toe slab, thicker base, or tension piles!`,
            `🚨 NGUY CƠ TRỒI BỂ KHI HÚT CẠN BẢO TRÌ: Hệ số an toàn FS = ${fmt(fs, 2)} < 1.15! Cần mở rộng mũi bản đáy (toe), tăng dày đáy hoặc cọc neo chống nhổ!`)
        : L(`✅ ANTI-FLOATATION SAFE: Empty-tank FS = ${fmt(fs, 2)} (≥ 1.15 required) · Downward ${fmt(totalDownKn, 0)} kN vs Uplift ${fmt(upliftKn, 0)} kN.`,
            `✅ CHỐNG ĐẨY NỔI AN TOÀN: Khi bể rỗng FS = ${fmt(fs, 2)} (đạt ≥ 1.15) · Tổng lực giữ ${fmt(totalDownKn, 0)} kN vs Lực đẩy nổi ${fmt(upliftKn, 0)} kN.`);
      return {
        tone, banner,
        kpis: [
          kpi("Safety Factor FS", fmt(fs, 2), L("Required empty: ≥ 1.15", "Chuẩn khi bể rỗng ≥ 1.15"), tone),
          kpi(L("Uplift Force", "Lực đẩy nổi Archimedes"), `${fmt(upliftKn, 0)} kN`, `${fmt(upliftKn / 9.81, 0)} tons`),
          kpi(L("Concrete Dead Weight", "Trọng lượng bê tông"), `${fmt(wtConcKn, 0)} kN`, `${fmt(volWall + volSlab, 1)} m³ RC`),
          kpi(L("Toe Soil Ballast", "Trọng lượng đất đè mũi đáy"), `${fmt(soilWeightKn, 0)} kN`, `Toe = ${fmt(toeExt, 2)} m`)
        ]
      };
    },

    sbr_sizing(form) {
      const q = Math.max(10, num(form, "flow", 500));
      const nTanks = Math.max(1, Math.round(num(form, "n_tanks", 2)));
      const cycleH = Math.max(2, num(form, "cycle_h", 6));
      const decantH = Math.max(0.25, num(form, "decant_h", 1.0));
      const mlss = Math.max(1000, num(form, "mlss", 3500));
      const svi = Math.max(50, num(form, "svi", 120));
      const fillRatio = Math.max(0.15, Math.min(0.65, num(form, "fill_ratio", 0.35)));
      const depth = Math.max(2.5, num(form, "depth", 4.5));

      const cyclesPerDay = 24 / cycleH;
      const vFillPerTank = q / (nTanks * cyclesPerDay);
      const vTotalPerTank = vFillPerTank / fillRatio;
      const vSettledMin = vTotalPerTank * (mlss * svi / 1e6) * 1.2; // 20% clear-water safety buffer above settled blanket
      const vResidual = vTotalPerTank - vFillPerTank;
      const decantFlowM3h = vFillPerTank / decantH;
      const areaPerTank = vTotalPerTank / depth;
      const drawDepth = vFillPerTank / areaPerTank;
      const blanketDepth = (vSettledMin / vTotalPerTank) * depth;
      const clearBuffer = (depth - drawDepth) - blanketDepth;

      const tone = clearBuffer < 0.45 ? "err" : (clearBuffer < 0.75 ? "warn" : "ok");
      const banner = clearBuffer < 0.45
        ? L(`🚨 DECANT SLUDGE CARRYOVER RISK: Clear buffer above settled blanket is only ${fmt(clearBuffer, 2)} m (< 0.45 m) — lower Fill Ratio, lower MLSS, or add a tank!`,
            `🚨 NGUY CƠ HÚT TRÔI BÙN KHI DECANT: Lớp nước trong phía trên mặt bùn chỉ còn ${fmt(clearBuffer, 2)} m (< 0.45 m) — giảm tỷ lệ nạp, giảm MLSS hoặc tăng số bể!`)
        : L(`✅ SAFE SBR CYCLE: ${nTanks} tanks × ${fmt(vTotalPerTank, 0)} m³ (${fmt(cyclesPerDay, 1)} cycles/d) · Decanter ${fmt(decantFlowM3h, 1)} m³/h · Clear buffer ${fmt(clearBuffer, 2)} m.`,
            `✅ CHU KỲ SBR AN TOÀN: ${nTanks} bể × ${fmt(vTotalPerTank, 0)} m³ (${fmt(cyclesPerDay, 1)} mẻ/ngày) · Lưu lượng Decanter ${fmt(decantFlowM3h, 1)} m³/h · Đệm nước trong ${fmt(clearBuffer, 2)} m.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Volume / Tank", "Thể tích mỗi bể"), `${fmt(vTotalPerTank, 0)} m³`, `${nTanks} × ${fmt(areaPerTank, 1)} m² (H=${fmt(depth, 1)}m)`, "ok"),
          kpi(L("Decanter Peak Flow", "Lưu lượng xả Decanter"), `${fmt(decantFlowM3h, 1)} m³/h`, `Draw ${fmt(drawDepth, 2)} m in ${fmt(decantH, 1)} h`),
          kpi(L("Clear Zone Buffer", "Lớp đệm nước trong"), `${fmt(clearBuffer, 2)} m`, L("Min safe: ≥ 0.60 m", "An toàn tối thiểu ≥ 0.60 m"), tone),
          kpi(L("Total Plant Volume", "Tổng thể tích cụm SBR"), `${fmt(vTotalPerTank * nTanks, 0)} m³`, `HRT = ${fmt((vTotalPerTank * nTanks / q) * 24, 1)} h`)
        ]
      };
    },

    sludge_dewatering(form) {
      const vIn = Math.max(1, num(form, "vol_in", 100));
      const dsIn = Math.max(0.2, Math.min(10, num(form, "ds_in", 1.0)));
      const dsOut = Math.max(dsIn + 0.5, Math.min(50, num(form, "ds_out", 20.0)));
      const polyKgTds = Math.max(0, num(form, "poly_dose", 6.5));
      const haulCost = Math.max(0, num(form, "haul_cost", 65));

      const dryKg = vIn * (dsIn / 100) * 1000;
      const dryTons = dryKg / 1000;
      const wetCakeTons = dryKg / (dsOut / 100) / 1000;
      const volRatio = dsOut / dsIn;
      const filtrateM3 = Math.max(0, vIn - wetCakeTons);
      const polyKgDay = dryTons * polyKgTds;
      const dailyHaul = wetCakeTons * haulCost;

      const tone = polyKgTds > 12 ? "warn" : (dsOut < 15 ? "warn" : "ok");
      const banner = polyKgTds > 12
        ? L(`⚠️ POLYMER OVERDOSE RISK (${fmt(polyKgTds, 1)} kg/tDS): Excess polymer causes belt blinding & slippery squeeze-out; target 4–10 kg/tDS!`,
            `⚠️ CẢNH BÁO DƯ POLYMER (${fmt(polyKgTds, 1)} kg/tấn khô): Dư polymer gây dính bít băng tải & trượt bùn; tối ưu 4–10 kg/tấn bùn khô!`)
        : L(`✅ ${fmt(volRatio, 1)}× VOLUME CUT: ${fmt(vIn, 1)} m³/d (${fmt(100 - dsIn, 1)}% water) shrinks to ${fmt(wetCakeTons, 2)} t/d cake (${fmt(100 - dsOut, 0)}% water) — ${fmt(filtrateM3, 1)} m³/d filtrate recycles to headworks.`,
            `✅ GIẢM THỂ TÍCH GẤP ${fmt(volRatio, 1)} LẦN: ${fmt(vIn, 1)} m³/ngày (${fmt(100 - dsIn, 1)}% nước) ép còn ${fmt(wetCakeTons, 2)} tấn bánh bùn/ngày (${fmt(100 - dsOut, 0)}% nước).`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Wet Cake Output", "Khối lượng bánh bùn ướt"), `${fmt(wetCakeTons, 2)} t/d`, `${fmt(dsOut, 1)}% DS (${fmt(volRatio, 1)}× smaller)`, "ok"),
          kpi(L("Dry Solids Mass", "Bùn khô tuyệt đối (DS)"), `${fmt(dryKg, 0)} kg/d`, `${fmt(dryTons, 2)} tDS/d`),
          kpi(L("Polymer Required", "Lượng Polymer keo tụ"), `${fmt(polyKgDay, 2)} kg/d`, `@ ${fmt(polyKgTds, 1)} kg/tDS`, polyKgTds > 12 ? "warn" : "ok"),
          kpi(L("Filtrate Recycle / Haul", "Nước tách bùn / Chi phí"), `${fmt(filtrateM3, 1)} m³/d`, `$${fmt(dailyHaul, 0)}/d haul`)
        ]
      };
    },

    uv_disinfection(form) {
      const uvt = Math.max(15, Math.min(99.5, num(form, "uvt", 65)));
      const intensity = Math.max(1, num(form, "intensity", 14)); // mW/cm2 at quartz sleeve
      const pathCm = Math.max(0.5, num(form, "path_cm", 2.5));
      const contactS = Math.max(1, num(form, "contact_s", 12));
      const targetDose = Math.max(10, num(form, "target_dose", 40));

      const abs254 = -Math.log10(uvt / 100);
      const avgIntensity = intensity * ((1 - Math.pow(10, -abs254 * pathCm)) / Math.max(1e-6, Math.LN10 * abs254 * pathCm));
      const dose = avgIntensity * contactS; // mJ/cm2
      const ratio = dose / targetDose;

      const tone = dose < targetDose ? "err" : (uvt < 55 ? "warn" : "ok");
      const banner = dose < targetDose
        ? L(`🚨 UNDER-DOSED UV: Effective dose = ${fmt(dose, 1)} mJ/cm² < target ${fmt(targetDose, 0)} mJ/cm² (UVT ${fmt(uvt, 0)}% absorbs ${fmt((1 - avgIntensity / intensity) * 100, 0)}% of light!). Improve upstream filtration.`,
            `🚨 THIẾU LIỀU CHIẾU XẠ UV: Liều hữu hiệu = ${fmt(dose, 1)} mJ/cm² < mục tiêu ${fmt(targetDose, 0)} mJ/cm² (UVT ${fmt(uvt, 0)}% hấp thụ mạnh tia UV!). Cần cải thiện lọc TSS đầu vào.`)
        : L(`✅ UV DISINFECTION PASS: Effective dose = ${fmt(dose, 1)} mJ/cm² (≥ ${fmt(targetDose, 0)} mJ/cm²) · Absorbance A₂₅₄ = ${fmt(abs254, 3)} cm⁻¹.`,
            `✅ KHỬ TRÙNG UV ĐẠT CHUẨN: Liều hữu hiệu = ${fmt(dose, 1)} mJ/cm² (≥ ${fmt(targetDose, 0)} mJ/cm²) · Độ hấp thụ A₂₅₄ = ${fmt(abs254, 3)} cm⁻¹.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Effective UV Dose", "Liều UV hữu hiệu"), `${fmt(dose, 1)} mJ/cm²`, `Target: ${fmt(targetDose, 0)} mJ/cm²`, tone),
          kpi(L("Avg Intensity (Beer-Lambert)", "Cường độ trung bình"), `${fmt(avgIntensity, 2)} mW/cm²`, `Sleeve: ${fmt(intensity, 1)} mW/cm²`),
          kpi("UV Absorbance A₂₅₄", `${fmt(abs254, 3)} cm⁻¹`, `UVT = ${fmt(uvt, 1)}%`, uvt < 55 ? "warn" : "ok"),
          kpi(L("Safety Margin", "Hệ số dự phòng"), `${fmt(ratio, 2)}×`, L("Title 22 reuse: ≥ 100 mJ/cm²", "Tái sử dụng Title 22 ≥ 100"))
        ]
      };
    },

    manning_sewer(form) {
      const dMm = Math.max(100, num(form, "diam_mm", 300));
      const slopePct = Math.max(0.02, num(form, "slope_pct", 0.5));
      const nMan = Math.max(0.008, Math.min(0.035, num(form, "n_manning", 0.013)));
      const fillPct = Math.max(5, Math.min(99, num(form, "fill_pct", 50)));

      const D = dMm / 1000;
      const S = slopePct / 100;
      const yD = fillPct / 100;
      const theta = 2 * Math.acos(1 - 2 * yD); // central angle rad
      const area = (D * D / 8) * (theta - Math.sin(theta));
      const wp = (D / 2) * theta;
      const rh = area / Math.max(1e-6, wp);
      const vel = (1 / nMan) * Math.pow(rh, 2 / 3) * Math.sqrt(S);
      const qM3s = area * vel;
      const qM3d = qM3s * 86400;
      const topW = D * Math.sin(theta / 2);
      const froude = vel / Math.sqrt(9.81 * (area / Math.max(1e-6, topW)));

      const tone = vel < 0.60 ? "err" : (vel > 3.0 ? "warn" : "ok");
      const banner = vel < 0.60
        ? L(`🚨 SILTING & H₂S SEPTICITY RISK: Velocity = ${fmt(vel, 2)} m/s < 0.60 m/s self-cleansing minimum! Increase slope or reduce pipe diameter.`,
            `🚨 NGUY CƠ LẮNG CẶN & SINH KHÍ H₂S: Vận tốc chảy = ${fmt(vel, 2)} m/s < 0.60 m/s (tự làm sạch)! Cần tăng độ dốc hoặc thu nhỏ đường kính ống.`)
        : vel > 3.0
          ? L(`⚠️ ABRASION / TURBULENCE WARNING: Velocity = ${fmt(vel, 2)} m/s (> 3.0 m/s) — risk of pipe scour and H₂S stripping.`,
              `⚠️ CẢNH BÁO MÀI MÒN ỐNG: Vận tốc = ${fmt(vel, 2)} m/s (> 3.0 m/s) — dễ mài mòn đáy cống & phát tán mùi H₂S.`)
          : L(`✅ SELF-CLEANSING SEWER FLOW: v = ${fmt(vel, 2)} m/s (0.60–3.0 m/s) · Q = ${fmt(qM3s * 1000, 1)} L/s (${fmt(qM3d, 0)} m³/d) at ${fmt(fillPct, 0)}% fill.`,
              `✅ VẬN TỐC TỰ LÀM SẠCH ĐẠT CHUẨN: v = ${fmt(vel, 2)} m/s (0.60–3.0 m/s) · Q = ${fmt(qM3s * 1000, 1)} L/s (${fmt(qM3d, 0)} m³/ngày) tại độ đầy ${fmt(fillPct, 0)}%.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Flow Velocity v", "Vận tốc chảy v"), `${fmt(vel, 2)} m/s`, L("Self-cleansing: ≥ 0.60 m/s", "Tự làm sạch ≥ 0.60 m/s"), tone),
          kpi(L("Discharge Q", "Lưu lượng chảy Q"), `${fmt(qM3s * 1000, 1)} L/s`, `${fmt(qM3d, 0)} m³/d`),
          kpi(L("Hydraulic Radius Rh", "Bán kính thủy lực Rh"), `${fmt(rh * 1000, 1)} mm`, `Fill y/D = ${fmt(yD, 2)}`),
          kpi(L("Froude Number Fr", "Số Froude Fr"), fmt(froude, 2), froude < 1 ? L("Subcritical flow", "Chảy êm (dưới tới hạn)") : L("Supercritical flow", "Chảy xiết"))
        ]
      };
    },

    hazen_williams(form) {
      const qM3h = Math.max(0.5, num(form, "flow_m3h", 120));
      const dMm = Math.max(25, num(form, "diam_mm", 200));
      const lenM = Math.max(1, num(form, "len_m", 450));
      const cVal = Math.max(60, Math.min(160, num(form, "c_hw", 130)));
      const staticH = Math.max(0, num(form, "static_h", 12));
      const minorH = Math.max(0, num(form, "minor_h", 1.5));
      const effPct = Math.max(20, Math.min(92, num(form, "eff_pct", 68)));

      const qM3s = qM3h / 3600;
      const D = dMm / 1000;
      const vel = qM3s / (0.785398 * D * D);
      const hf = 10.67 * lenM * Math.pow(qM3s, 1.852) / (Math.pow(cVal, 1.852) * Math.pow(D, 4.8704));
      const tdh = staticH + hf + minorH;
      const whpKw = (1000 * 9.81 * qM3s * tdh) / 1000;
      const wireKw = whpKw / (effPct / 100);
      const specKwh = wireKw / Math.max(0.1, qM3h);

      const tone = vel > 2.5 ? "warn" : (vel < 0.7 ? "warn" : "ok");
      const banner = vel > 2.5
        ? L(`⚠️ HIGH FRICTION VELOCITY (${fmt(vel, 2)} m/s): Friction loss hf = ${fmt(hf, 1)} m wastes pumping power — upsize pipe DN!`,
            `⚠️ VẬN TỐC ĐẨY QUÁ CAO (${fmt(vel, 2)} m/s): Tổn thất ma sát hf = ${fmt(hf, 1)} m gây tốn điện bơm — nên tăng cỡ ống DN!`)
        : L(`✅ HYDRAULIC TDH = ${fmt(tdh, 1)} m (${fmt(tdh / 10.2, 2)} bar) · Velocity ${fmt(vel, 2)} m/s · Wire-to-Water Power = ${fmt(wireKw, 2)} kW.`,
            `✅ TỔNG CỘT ÁP BƠM TDH = ${fmt(tdh, 1)} m (${fmt(tdh / 10.2, 2)} bar) · Vận tốc ${fmt(vel, 2)} m/s · Công suất điện thực = ${fmt(wireKw, 2)} kW.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Total Dynamic Head", "Tổng cột áp TDH"), `${fmt(tdh, 1)} m`, `Static ${fmt(staticH, 1)} + hf ${fmt(hf, 1)} + minor ${fmt(minorH, 1)}`, "ok"),
          kpi(L("Friction Loss hf", "Tổn thất dọc đường hf"), `${fmt(hf, 2)} m`, `${fmt((hf / lenM) * 1000, 1)} m/km (C=${fmt(cVal, 0)})`),
          kpi(L("Pipe Velocity v", "Vận tốc trong ống v"), `${fmt(vel, 2)} m/s`, L("Force main target: 0.8–2.2 m/s", "Ống đẩy chuẩn: 0.8–2.2 m/s"), tone),
          kpi(L("Wire-to-Water Power", "Công suất điện bơm"), `${fmt(wireKw, 2)} kW`, `${fmt(wireKw * 1.341, 1)} HP · ${fmt(specKwh, 3)} kWh/m³`)
        ]
      };
    },

    daf_sizing(form) {
      const q = Math.max(10, num(form, "flow", 500));
      const tss = Math.max(50, num(form, "tss", 800));
      const recyclePct = Math.max(5, Math.min(100, num(form, "recycle_pct", 30)));
      const pressBar = Math.max(2, Math.min(8, num(form, "press_bar", 5.0)));
      const tempC = Math.max(5, Math.min(45, num(form, "temp_c", 25)));
      const sor = Math.max(2, num(form, "sor", 6.0));

      const sa = 29.2 * Math.exp(-0.021 * tempC); // mL air / L water at 1 atm
      const fSat = 0.70; // saturator efficiency
      const rRatio = recyclePct / 100;
      const airMgL = 1.3 * sa * (fSat * (pressBar + 1) - 1); // mg air released per L of recycle
      const asRatio = (airMgL * rRatio) / Math.max(1, tss);
      const qTotM3h = (q * (1 + rRatio)) / 24;
      const areaM2 = qTotM3h / sor;
      const airKgDay = (q * rRatio * airMgL) / 1000;

      const tone = asRatio < 0.01 ? "err" : (asRatio > 0.08 ? "warn" : "ok");
      const banner = asRatio < 0.01
        ? L(`🚨 INSUFFICIENT MICROBUBBLES: A/S = ${fmt(asRatio, 3)} (< 0.010) — solids will sink instead of floating! Raise recycle % or saturator pressure to 5–6 bar.`,
            `🚨 THIẾU VI BỌT KHÍ TUYỂN NỔI: Tỷ lệ A/S = ${fmt(asRatio, 3)} (< 0.010) — cặn sẽ chìm thay vì nổi! Tăng tỷ lệ tuần hoàn hoặc áp lực bình bão hòa lên 5–6 bar.`)
        : L(`✅ OPTIMAL DAF FLOTATION: A/S = ${fmt(asRatio, 3)} (target 0.01–0.06) at ${fmt(pressBar, 1)} bar · Surface area = ${fmt(areaM2, 1)} m² (incl. ${fmt(recyclePct, 0)}% recycle).`,
            `✅ TUYỂN NỔI DAF TỐI ƯU: Tỷ lệ khí/cặn A/S = ${fmt(asRatio, 3)} (chuẩn 0.01–0.06) ở ${fmt(pressBar, 1)} bar · Diện tích bể = ${fmt(areaM2, 1)} m².`);
      return {
        tone, banner,
        kpis: [
          kpi("Air-to-Solids (A/S)", fmt(asRatio, 3), L("Optimal: 0.010 – 0.060", "Chuẩn: 0.010 – 0.060"), tone),
          kpi(L("DAF Surface Area", "Diện tích bể DAF"), `${fmt(areaM2, 1)} m²`, `Q+R = ${fmt(qTotM3h, 1)} m³/h @ SOR ${fmt(sor, 1)}`),
          kpi(L("Recycle Flow R", "Lưu lượng tuần hoàn R"), `${fmt((q * rRatio) / 24, 1)} m³/h`, `${fmt(recyclePct, 0)}% @ ${fmt(pressBar, 1)} bar`),
          kpi(L("Microbubble Air Released", "Khí vi bọt giải phóng"), `${fmt(airKgDay, 1)} kg/d`, `${fmt(airMgL, 1)} mg/L in recycle`)
        ]
      };
    },

    mbr_sizing(form) {
      const q = Math.max(10, num(form, "flow", 500));
      const netFlux = Math.max(5, Math.min(40, num(form, "net_flux", 18)));
      const runMin = Math.max(4, num(form, "run_min", 9));
      const relaxMin = Math.max(0.5, num(form, "relax_min", 1));
      const tmpBar = Math.max(0.05, num(form, "tmp_bar", 0.25));
      const sadm = Math.max(0.1, num(form, "sadm", 0.30)); // Nm3/h per m2 membrane

      const dutyFrac = runMin / (runMin + relaxMin);
      const grossFlux = netFlux / dutyFrac;
      const areaM2 = (q * 1000 / 24) / netFlux;
      const perm = grossFlux / tmpBar; // LMH/bar
      const scourAir = areaM2 * sadm;

      const tone = netFlux > 25 ? "err" : (tmpBar > 0.45 ? "warn" : "ok");
      const banner = netFlux > 25
        ? L(`🚨 RAPID FOULING RISK: Net flux = ${fmt(netFlux, 1)} LMH (Gross ${fmt(grossFlux, 1)} LMH) exceeds sustainable 15–22 LMH — expect steep TMP climb!`,
            `🚨 NGUY CƠ TẮC NGHẼN MÀNG NHANH: Thông lượng thực = ${fmt(netFlux, 1)} LMH (tức thời ${fmt(grossFlux, 1)} LMH) vượt ngưỡng bền vững 15–22 LMH!`)
        : tmpBar > 0.45
          ? L(`⚠️ HIGH TMP (${fmt(tmpBar, 2)} bar): Permeability dropped to ${fmt(perm, 0)} LMH/bar — schedule CIP recovery clean (NaOCl + Citric Acid)!`,
              `⚠️ ÁP SUẤT XUYÊN MÀNG TMP CAO (${fmt(tmpBar, 2)} bar): Độ thấm còn ${fmt(perm, 0)} LMH/bar — cần rửa hóa chất CIP (NaOCl + Axit Citric)!`)
          : L(`✅ SUSTAINABLE MBR DESIGN: ${fmt(areaM2, 0)} m² membrane area · Gross flux ${fmt(grossFlux, 1)} LMH · Scour air ${fmt(scourAir, 0)} Nm³/h.`,
              `✅ THIẾT KẾ MBR BỀN VỮNG: Cần ${fmt(areaM2, 0)} m² diện tích màng · Flux tức thời ${fmt(grossFlux, 1)} LMH · Khí sục rửa màng ${fmt(scourAir, 0)} Nm³/h.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Membrane Area", "Tổng diện tích màng"), `${fmt(areaM2, 0)} m²`, `Net ${fmt(netFlux, 1)} LMH (${fmt(netFlux / 1.699, 1)} GFD)`, "ok"),
          kpi(L("Gross Instant Flux", "Thông lượng tức thời"), `${fmt(grossFlux, 1)} LMH`, `Duty cycle ${fmt(dutyFrac * 100, 1)}%`, tone),
          kpi(L("Permeability", "Độ thấm màng"), `${fmt(perm, 0)} LMH/bar`, `TMP = ${fmt(tmpBar, 2)} bar (${fmt(tmpBar * 100, 0)} kPa)`, tmpBar > 0.45 ? "warn" : "ok"),
          kpi(L("Air Scour Demand", "Lưu lượng khí sục màng"), `${fmt(scourAir, 0)} Nm³/h`, `SADm = ${fmt(sadm, 2)} Nm³/m²·h`)
        ]
      };
    },

    grit_vortex(form) {
      const qPeakM3h = Math.max(10, num(form, "q_peak", 250));
      const dGritMm = Math.max(0.08, Math.min(1.0, num(form, "d_grit", 0.21)));
      const sg = Math.max(1.5, Math.min(3.5, num(form, "sg", 2.65)));
      const tempC = Math.max(5, Math.min(40, num(form, "temp_c", 20)));
      const sorM3m2h = Math.max(20, num(form, "sor", 60));

      const nu = 1.787e-6 / (1 + 0.03368 * tempC + 0.000221 * tempC * tempC); // m2/s kinematic viscosity
      const dM = dGritMm / 1000;
      const vsStokes = (9.81 * (sg - 1) * dM * dM) / (18 * nu);
      // Transition drag correction for sand > 0.15 mm
      const vsEff = vsStokes / (1 + 0.15 * Math.pow((vsStokes * dM) / nu, 0.687));
      const vsMph = vsEff * 3600;
      const areaM2 = qPeakM3h / sorM3m2h;
      const diamM = Math.sqrt((4 * areaM2) / Math.PI);
      const gritM3d = (qPeakM3h * 24 / 1.8) * 0.000035; // typical ~35 mL grit / m3 avg sewage

      const tone = sorM3m2h > vsMph ? "err" : (vsEff < 0.015 ? "warn" : "ok");
      const banner = sorM3m2h > vsMph
        ? L(`🚨 GRIT WASHOUT: Surface loading (${fmt(sorM3m2h, 0)} m/h) exceeds ${fmt(dGritMm, 2)} mm particle settling speed (${fmt(vsMph, 1)} m/h) — enlarge vortex chamber!`,
            `🚨 TRÔI CÁT QUA BỂ LẮNG CÁT: Tải bề mặt (${fmt(sorM3m2h, 0)} m/h) vượt tốc độ lắng hạt cát ${fmt(dGritMm, 2)} mm (${fmt(vsMph, 1)} m/h) — cần tăng đường kính bể xoáy!`)
        : L(`✅ GRIT CAPTURE OK: ${fmt(dGritMm, 2)} mm sand settles at ${fmt(vsEff * 100, 2)} cm/s (${fmt(vsMph, 1)} m/h) · Recommended Vortex Ø = ${fmt(diamM, 2)} m.`,
            `✅ TÁCH CÁT ĐẠT CHUẨN: Hạt cát ${fmt(dGritMm, 2)} mm lắng với tốc độ ${fmt(vsEff * 100, 2)} cm/s (${fmt(vsMph, 1)} m/h) · Đường kính bể lắng cát xoáy Ø = ${fmt(diamM, 2)} m.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Grit Settling Speed", "Vận tốc lắng cát vs"), `${fmt(vsEff * 100, 2)} cm/s`, `${fmt(vsMph, 1)} m/h (${fmt(dGritMm, 2)} mm)`, tone),
          kpi(L("Vortex Chamber Ø", "Đường kính bể xoáy Ø"), `${fmt(diamM, 2)} m`, `Area = ${fmt(areaM2, 2)} m² @ SOR ${fmt(sorM3m2h, 0)}`),
          kpi(L("Horiz. Channel Rule", "Chuẩn mương lắng cát"), "0.30 m/s", L("Keeps organics suspended!", "Giữ cặn hữu cơ không lắng")),
          kpi(L("Est. Daily Grit Volume", "Lượng cát thu gom/ngày"), `${fmt(gritM3d * 1000, 0)} L/d`, `~35 mL/m³ municipal sewage`)
        ]
      };
    },

    anaerobic_digester(form) {
      const qSludge = Math.max(1, num(form, "q_sludge", 40));
      const tsPct = Math.max(1, Math.min(12, num(form, "ts_pct", 5.0)));
      const vsPctIn = Math.max(40, Math.min(90, num(form, "vs_in", 75)));
      const vsPctOut = Math.max(20, Math.min(vsPctIn - 5, num(form, "vs_out", 55)));
      const srtDays = Math.max(10, num(form, "srt_d", 20));
      const tFeed = Math.max(5, Math.min(34, num(form, "t_feed", 20)));

      const volM3 = qSludge * srtDays;
      const vsLoadKg = qSludge * (tsPct / 100) * (vsPctIn / 100) * 1000;
      const vslr = vsLoadKg / volM3;
      // Van Kleeck volatile solids destruction equation
      const fIn = vsPctIn / 100;
      const fOut = vsPctOut / 100;
      const vsRedPct = ((fIn - fOut) / (fIn * (1 - fOut))) * 100;
      const vsDestroyedKg = vsLoadKg * (vsRedPct / 100);
      const biogasM3d = vsDestroyedKg * 0.90; // typical 0.8–1.1 m3 biogas/kg VS destroyed
      const ch4M3d = biogasM3d * 0.65;
      const heatKw = (qSludge * 1000 * 4.186 * (35 - tFeed)) / 86400; // raw sludge heating to 35 C
      const gasThermalKw = (ch4M3d * 9.97) / 24;

      const tone = srtDays < 15 || vslr > 4.8 ? "err" : (vsRedPct < 38 ? "warn" : "ok");
      const banner = srtDays < 15 || vslr > 4.8
        ? L(`🚨 DIGESTER ACIDIFICATION / WASH-OUT: SRT ${fmt(srtDays, 0)} d or VSLR ${fmt(vslr, 2)} kg VS/m³·d exceeds mesophilic limit (SRT ≥ 15 d, VSLR ≤ 4.8)!`,
            `🚨 NGUY CƠ AXIT HÓA / RỬA TRÔI BỂ PHÂN HỦY: SRT ${fmt(srtDays, 0)} ngày hoặc VSLR ${fmt(vslr, 2)} kg VS/m³·d vượt ngưỡng ưa ấm (SRT ≥ 15 ngày, VSLR ≤ 4.8)!`)
        : L(`✅ CLASS-B STABILIZATION (≥38% VS): Van Kleeck VS reduction = ${fmt(vsRedPct, 1)}% · Biogas ${fmt(biogasM3d, 0)} m³/d (${fmt(gasThermalKw, 0)} kWth vs ${fmt(heatKw, 1)} kW heating).`,
            `✅ PHÂN HỦY ỔN ĐỊNH BÙN ĐẠT CHUẨN (≥38% VS): Hiệu suất phân hủy Van Kleeck = ${fmt(vsRedPct, 1)}% · Biogas ${fmt(biogasM3d, 0)} m³/ngày (${fmt(gasThermalKw, 0)} kW nhiệt).`);
      return {
        tone, banner,
        kpis: [
          kpi("Van Kleeck VS Reduction", `${fmt(vsRedPct, 1)}%`, L("EPA 503 Class B: ≥ 38%", "Chuẩn ổn định bùn ≥ 38%"), vsRedPct >= 38 ? "ok" : "warn"),
          kpi(L("Digester Volume & VSLR", "Thể tích bể & Tải VSLR"), `${fmt(volM3, 0)} m³`, `VSLR = ${fmt(vslr, 2)} kg VS/m³·d`, tone),
          kpi(L("Biogas Yield (65% CH₄)", "Sản lượng Biogas"), `${fmt(biogasM3d, 0)} m³/d`, `CH₄ = ${fmt(ch4M3d, 0)} m³/d`),
          kpi(L("Heating vs Gas Energy", "Nhiệt gia nhiệt vs Biogas"), `${fmt(heatKw, 1)} kW`, `Biogas = ${fmt(gasThermalKw, 0)} kWth`)
        ]
      };
    },

    chem_p_removal(form) {
      const q = Math.max(10, num(form, "flow", 1000));
      const pIn = Math.max(0.5, num(form, "p_in", 7.0));
      const pOut = Math.max(0.05, Math.min(pIn - 0.1, num(form, "p_out", 0.8)));
      const chem = str(form, "chem", "fecl3");

      const pRem = pIn - pOut;
      // Molar ratio rises sharply when pushing TP below 1.0 mg/L
      const molarRatio = pOut <= 0.5 ? 2.4 : (pOut <= 1.0 ? 1.8 : 1.4);
      const pLoadKg = (q * pRem) / 1000;
      const molP = (pLoadKg * 1000) / 30.97; // mol P/day
      const molMe = molP * molarRatio;

      let pureDoseMgL = 0, commKgDay = 0, commLabel = "", alkConsumed = 0, sludgeKgDay = 0;
      if (chem === "fecl3") {
        // FeCl3 MW=162.2, commercial 40% solution; 1 mol FeCl3 consumes 1.5 mol CaCO3 eq (150 g)
        const pureKg = (molMe * 162.2) / 1000;
        pureDoseMgL = (pureKg * 1000) / q;
        commKgDay = pureKg / 0.40;
        commLabel = "FeCl₃ 40% liq";
        alkConsumed = (molMe * 150) / (q * 1000);
        // FePO4 (150.8) + excess Fe(OH)3 (106.9)
        sludgeKgDay = ((molP * 150.8) + (Math.max(0, molMe - molP) * 106.9)) / 1000;
      } else {
        // Alum Al2(SO4)3·14H2O MW=594 (2 mol Al per mol alum), commercial 48% liquid
        const molAlum = molMe / 2;
        const pureKg = (molAlum * 594.0) / 1000;
        pureDoseMgL = (pureKg * 1000) / q;
        commKgDay = pureKg / 0.48;
        commLabel = "Alum 48% liq";
        alkConsumed = (molAlum * 300) / (q * 1000);
        sludgeKgDay = ((molP * 122.0) + (Math.max(0, molMe - molP) * 78.0)) / 1000;
      }

      const tone = pOut <= 0.5 ? "warn" : "ok";
      const banner = L(`✅ Me:P = ${fmt(molarRatio, 1)} mol/mol to cut TP ${fmt(pIn, 1)} → ${fmt(pOut, 2)} mg/L: Feed ${fmt(commKgDay, 0)} kg/d ${commLabel}, generating +${fmt(sludgeKgDay, 0)} kg/d chemical sludge.`,
        `✅ Tỷ lệ mol Me:P = ${fmt(molarRatio, 1)} để hạ TP ${fmt(pIn, 1)} → ${fmt(pOut, 2)} mg/L: Châm ${fmt(commKgDay, 0)} kg/ngày ${commLabel}, sinh thêm +${fmt(sludgeKgDay, 0)} kg/ngày bùn hóa lý.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Commercial Feed", "Hóa chất thương mại"), `${fmt(commKgDay, 1)} kg/d`, `${commLabel} (pure ${fmt(pureDoseMgL, 1)} mg/L)`, "ok"),
          kpi(L("Design Molar Ratio", "Tỷ lệ mol Me:P"), `${fmt(molarRatio, 1)} : 1`, `P removed = ${fmt(pLoadKg, 1)} kg/d`, tone),
          kpi(L("Extra Chemical Sludge", "Bùn hóa lý phát sinh"), `+${fmt(sludgeKgDay, 1)} kg DS/d`, L("Size dewatering for this!", "Cộng thêm vào tải máy ép bùn")),
          kpi(L("Alkalinity Consumed", "Độ kiềm tiêu thụ"), `${fmt(alkConsumed, 1)} mg/L`, "as CaCO₃")
        ]
      };
    },

    cr6_reduction(form) {
      const q = Math.max(1, num(form, "flow", 60));
      const cr6 = Math.max(1, num(form, "cr6", 45));
      const doMgL = Math.max(0, num(form, "do_mgl", 6.0));
      const phRed = Math.max(1.0, Math.min(7.0, num(form, "ph_red", 2.3)));

      // Stoichiometry: 1 mg Cr(VI) requires 2.74 mg Na2S2O5 + 5.94 mg Na2S2O5 per mg DO + 15% safety excess
      const crLoadKg = (q * cr6) / 1000;
      const smbsDoseMgL = (2.74 * cr6 + 5.94 * doMgL) * 1.15;
      const smbsKgDay = (q * smbsDoseMgL) / 1000;
      // Step 2: Cr(OH)3 precipitation at pH 8.5-9.0 (1 mg Cr -> 1.98 mg Cr(OH)3 dry solid)
      const crOh3KgDay = crLoadKg * 1.98;
      const hrtMin = phRed <= 2.5 ? 25 : (phRed <= 3.0 ? 60 : 180);

      const tone = phRed > 2.5 ? "err" : (phRed < 1.8 ? "warn" : "ok");
      const banner = phRed > 2.5
        ? L(`🚨 SLOW REDUCTION TRAP (pH ${fmt(phRed, 1)} > 2.5): Cr(VI) reaction time explodes to >${hrtMin} min and hexavalent chrome leaks past precipitation! Acidify to pH 2.0–2.5 (NEVER mix Cyanide streams!).`,
            `🚨 BẪY PHẢN ỨNG CHẬM (pH ${fmt(phRed, 1)} > 2.5): Thời gian khử Cr(VI) kéo dài >${hrtMin} phút gây lọt Cr⁶⁺ ra nước thải! Giữ pH 2.0–2.5 và TUYỆT ĐỐI tách riêng dòng Xyanua (CN⁻)!`)
        : L(`✅ FAST Cr(VI) → Cr(III) REDUCTION: pH ${fmt(phRed, 1)}, ORP +200..+250 mV, HRT 20–30 min · Dose ${fmt(smbsDoseMgL, 0)} mg/L Na₂S₂O₅ (${fmt(smbsKgDay, 1)} kg/d), then raise pH to 8.5–9.0.`,
            `✅ KHỬ Cr(VI) → Cr(III) ĐẠT CHUẨN: pH ${fmt(phRed, 1)}, ORP +200..+250 mV, HRT 20–30 phút · Châm ${fmt(smbsDoseMgL, 0)} mg/L Na₂S₂O₅ (${fmt(smbsKgDay, 1)} kg/ngày), sau đó nâng pH 8.5–9.0 kết tủa Cr(OH)₃.`);
      return {
        tone, banner,
        kpis: [
          kpi("Na₂S₂O₅ (SMBS) Dose", `${fmt(smbsDoseMgL, 0)} mg/L`, `${fmt(smbsKgDay, 1)} kg/d (incl. DO & +15%)`, "ok"),
          kpi(L("Reduction Control", "Kiểm soát phản ứng"), `pH ${fmt(phRed, 1)}`, `ORP +200..+250 mV · ~${hrtMin} min`, tone),
          kpi(L("Cr(OH)₃ Dry Sludge", "Bùn kết tủa Cr(OH)₃"), `${fmt(crOh3KgDay, 1)} kg DS/d`, L("Step 2 pH 8.5–9.0 (amphoteric >10!)", "Bước 2 pH 8.5–9.0 (tránh >10 tan lại)")),
          kpi(L("Cyanide Safety Rule", "Cảnh báo an toàn CN⁻"), L("SEGREGATE!", "TÁCH DÒNG!"), L("CN⁻ at pH 2 releases lethal HCN gas", "CN⁻ ở pH 2 sinh khí HCN cực độc"), "warn")
        ]
      };
    },

    h2s_odor_control(form) {
      const airM3h = Math.max(100, num(form, "air_m3h", 3600));
      const h2sPpm = Math.max(1, num(form, "h2s_ppm", 35));
      const mediaM3 = Math.max(0.5, num(form, "media_m3", 3.5));
      const capPct = Math.max(5, Math.min(35, num(form, "cap_pct", 18))); // g H2S / 100 g carbon

      // 1 ppmv H2S at 25 C = 1.39 mg/m3
      const h2sMgM3 = h2sPpm * 1.39;
      const h2sKgDay = (airM3h * 24 * h2sMgM3) / 1e6;
      const ebctSec = (mediaM3 / (airM3h / 3600));
      const carbonKg = mediaM3 * 480; // ~480 kg/m3 pelletized activated carbon
      const totalCapKg = carbonKg * (capPct / 100);
      const lifeDays = totalCapKg / Math.max(0.001, h2sKgDay);
      // Chemical scrubber alternative (NaOH + NaOCl oxidation to SO4): ~2.35 kg NaOH + 8.75 kg pure Cl2 per kg H2S
      const naohKgDay = h2sKgDay * 2.35;
      const naocl12KgDay = (h2sKgDay * 8.75) / 0.125;

      const tone = ebctSec < 2.0 ? "err" : (lifeDays < 180 ? "warn" : "ok");
      const banner = ebctSec < 2.0
        ? L(`🚨 SHORT CONTACT TIME: EBCT = ${fmt(ebctSec, 1)} s (< 2.0–3.0 s minimum) — H₂S will break through immediately! Increase carbon bed volume.`,
            `🚨 THỜI GIAN TIẾP XÚC QUÁ NGẮN: EBCT = ${fmt(ebctSec, 1)} giây (< 2.0–3.0 giây) — khí mùi H₂S sẽ xuyên thủng lớp than! Cần tăng thể tích lớp vật liệu.`)
        : lifeDays < 180
          ? L(`⚠️ HIGH CARBON BURN RATE: Carbon bed exhausts in ${fmt(lifeDays / 30, 1)} months (${fmt(h2sKgDay, 2)} kg H₂S/d) — consider a caustic/bleach wet scrubber or biotrickling filter upstream!`,
              `⚠️ THAN HOẠT TÍNH NHANH BÃO HÒA (${fmt(lifeDays / 30, 1)} tháng ở tải ${fmt(h2sKgDay, 2)} kg H₂S/ngày) — nên lắp tháp hấp thụ NaOH/Javen hoặc lọc sinh học phía trước!`)
          : L(`✅ ODOR BED SIZED CLEANLY: EBCT = ${fmt(ebctSec, 1)} s · Est. carbon media life = ${fmt(lifeDays / 30, 1)} months (${fmt(h2sKgDay, 2)} kg H₂S/d).`,
              `✅ THÁP KHỬ MÙI ĐẠT CHUẨN: EBCT = ${fmt(ebctSec, 1)} giây · Tuổi thọ than ước tính = ${fmt(lifeDays / 30, 1)} tháng (${fmt(h2sKgDay, 2)} kg H₂S/ngày).`);
      return {
        tone, banner,
        kpis: [
          kpi(L("H₂S Mass Load", "Tải lượng khí H₂S"), `${fmt(h2sKgDay, 2)} kg/d`, `${fmt(h2sMgM3, 1)} mg/m³ (${fmt(h2sPpm, 0)} ppm)`),
          kpi(L("Empty Bed Contact EBCT", "Thời gian lưu EBCT"), `${fmt(ebctSec, 1)} s`, L("Target: ≥ 2.5–4.0 s", "Chuẩn: ≥ 2.5–4.0 giây"), ebctSec < 2 ? "err" : "ok"),
          kpi(L("Carbon Media Life", "Tuổi thọ than hoạt tính"), `${fmt(lifeDays / 30, 1)} mo`, `${fmt(carbonKg, 0)} kg @ ${fmt(capPct, 0)}% cap`, lifeDays < 180 ? "warn" : "ok"),
          kpi(L("Wet Scrubber Alt.", "Nếu dùng tháp NaOH+Javen"), `${fmt(naohKgDay, 1)} kg NaOH`, `+ ${fmt(naocl12KgDay, 0)} kg NaOCl 12.5%/d`)
        ]
      };
    },

    cooling_tower_coc(form) {
      const qCirc = Math.max(10, num(form, "q_circ", 1500)); // m3/h circulation
      const deltaT = Math.max(1, num(form, "delta_t", 6.0)); // C
      const coc = Math.max(1.2, Math.min(15, num(form, "coc", 5.0)));
      const sio2In = Math.max(1, num(form, "sio2_in", 32)); // mg/L makeup silica

      const evap = 0.00153 * qCirc * deltaT; // m3/h (SI equivalent of 0.00085 * GPM * dF)
      const blowdown = evap / (coc - 1);
      const makeup = evap + blowdown;
      const basinSio2 = sio2In * coc;
      const maxSafeCoc = 150 / sio2In;

      const tone = basinSio2 > 150 ? "err" : (basinSio2 > 130 ? "warn" : "ok");
      const banner = basinSio2 > 150
        ? L(`🚨 SILICA SCALING CEILING BREACHED: Basin SiO₂ = ${fmt(basinSio2, 0)} mg/L (> 150 mg/L limit)! Drop Cycles of Concentration to ≤ ${fmt(maxSafeCoc, 1)} or add RO silica polish!`,
            `🚨 VƯỢT NGƯỠNG CÁU CẶN SILICA: SiO₂ trong tháp đạt ${fmt(basinSio2, 0)} mg/L (> 150 mg/L)! Hạ chu kỳ cô đặc CoC ≤ ${fmt(maxSafeCoc, 1)} hoặc lắp màng RO tách Silica!`)
        : L(`✅ SAFE COOLING LOOP: CoC = ${fmt(coc, 1)}× (max ${fmt(maxSafeCoc, 1)}×) · Basin SiO₂ = ${fmt(basinSio2, 0)} mg/L · Makeup = ${fmt(makeup, 1)} m³/h (Blowdown ${fmt(blowdown, 1)} m³/h).`,
            `✅ THÁP GIẢI NHIỆT AN TOÀN: CoC = ${fmt(coc, 1)}× (tối đa ${fmt(maxSafeCoc, 1)}×) · SiO₂ tháp = ${fmt(basinSio2, 0)} mg/L · Nước cấp bù = ${fmt(makeup, 1)} m³/h.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Basin Silica SiO₂", "Silica trong tháp giải nhiệt"), `${fmt(basinSio2, 0)} mg/L`, L("Hard ceiling: ≤ 150 mg/L", "Trần an toàn ≤ 150 mg/L"), tone),
          kpi(L("Max Safe CoC", "Chu kỳ CoC tối đa"), `${fmt(maxSafeCoc, 1)}×`, `Makeup SiO₂ = ${fmt(sio2In, 0)} mg/L`, "ok"),
          kpi(L("Evaporation / Blowdown", "Bay hơi / Xả đáy"), `${fmt(evap, 1)} / ${fmt(blowdown, 1)} m³/h`, `Total Makeup = ${fmt(makeup, 1)} m³/h`),
          kpi(L("Daily Makeup Water", "Nước cấp bù mỗi ngày"), `${fmt(makeup * 24, 0)} m³/d`, `Blowdown = ${fmt(blowdown * 24, 0)} m³/d`)
        ]
      };
    },

    fenton_aop(form) {
      const q = Math.max(1, num(form, "flow", 500));
      const codRem = Math.max(10, num(form, "cod_rem", 250));
      const h2o2CodRatio = Math.max(0.5, num(form, "h2o2_ratio", 2.125)); // stoichiometric 2.125 g H2O2 / g COD
      const h2o2FeRatio = Math.max(1, num(form, "fe_ratio", 8.0)); // mass ratio H2O2 : Fe2+ (5:1 to 10:1)
      const h2o2Conc = Math.max(10, Math.min(70, num(form, "h2o2_pct", 50)));

      const h2o2PureMgL = codRem * h2o2CodRatio;
      const fe2MgL = h2o2PureMgL / h2o2FeRatio;
      const h2o2CommKgD = ((q * h2o2PureMgL) / 1000) / (h2o2Conc / 100);
      // FeSO4·7H2O MW 278.0 vs Fe 55.85 -> 4.98 g heptahydrate per g Fe2+
      const feso4KgD = ((q * fe2MgL) / 1000) * 4.98;
      // Post-neutralization Fe(OH)3 sludge (MW 106.9 / 55.85 = 1.91 g per g Fe2+)
      const feSludgeKgD = ((q * fe2MgL) / 1000) * 1.91;

      const tone = h2o2FeRatio < 3 || h2o2FeRatio > 15 ? "warn" : "ok";
      const banner = L(`✅ FENTON AOP (pH 2.8–3.2): Feed ${fmt(h2o2CommKgD, 0)} kg/d H₂O₂ (${fmt(h2o2Conc, 0)}%) + ${fmt(feso4KgD, 0)} kg/d FeSO₄·7H₂O → generates ~${fmt(feSludgeKgD, 0)} kg/d Fe(OH)₃ sludge after neutralization.`,
        `✅ FENTON AOP (pH 2.8–3.2): Châm ${fmt(h2o2CommKgD, 0)} kg/ngày H₂O₂ (${fmt(h2o2Conc, 0)}%) + ${fmt(feso4KgD, 0)} kg/ngày phèn sắt FeSO₄·7H₂O → sinh ~${fmt(feSludgeKgD, 0)} kg/ngày bùn Fe(OH)₃ sau trung hòa.`);
      return {
        tone, banner,
        kpis: [
          kpi(`H₂O₂ (${fmt(h2o2Conc, 0)}%) Feed`, `${fmt(h2o2CommKgD, 1)} kg/d`, `Pure ${fmt(h2o2PureMgL, 0)} mg/L`, "ok"),
          kpi("FeSO₄·7H₂O Feed", `${fmt(feso4KgD, 1)} kg/d`, `Fe²⁺ = ${fmt(fe2MgL, 1)} mg/L (H₂O₂:Fe ${fmt(h2o2FeRatio, 1)}:1)`, tone),
          kpi(L("Fe(OH)₃ Dry Sludge", "Bùn sắt Fe(OH)₃"), `${fmt(feSludgeKgD, 1)} kg DS/d`, L("Neutralize to pH 7.5–8.5", "Trung hòa pH 7.5–8.5 để kết tủa")),
          kpi(L("COD Interference Alert", "Cảnh báo dư H₂O₂"), L("False +COD!", "Dương tính giả COD!"), L("1 mg/L residual H₂O₂ adds ~0.47 mg/L COD", "1 mg/L H₂O₂ dư làm tăng ảo ~0.47 mg/L COD"), "warn")
        ]
      };
    },

    global_standards(form) {
      const reg = str(form, "regime", "us_epa_sec");
      const REGIMES = {
        us_epa_sec: { name: "US EPA Secondary Treatment (40 CFR 133)", BOD5: 30, COD: 125, TSS: 30, NH4_N: 15, TN: 30, TP: 5.0, Turb: 10 },
        ca_title22: { name: "California Title 22 Unrestricted Urban Reuse", BOD5: 10, COD: 40, TSS: 5, NH4_N: 2.0, TN: 10, TP: 1.0, Turb: 2.0 },
        eu_uwwtd: { name: "EU UWWTD Sensitive Area (>100k PE)", BOD5: 25, COD: 125, TSS: 35, NH4_N: 5.0, TN: 10, TP: 1.0, Turb: 5.0 },
        who_agri: { name: "WHO Unrestricted Agricultural Reuse Benchmark", BOD5: 20, COD: 80, TSS: 20, NH4_N: 10, TN: 15, TP: 5.0, Turb: 5.0 }
      };
      const lim = REGIMES[reg] || REGIMES.us_epa_sec;
      const sample = {
        BOD5: num(form, "bod5", 18),
        COD: num(form, "cod", 55),
        TSS: num(form, "tss", 15),
        NH4_N: num(form, "nh4", 3.0),
        TN: num(form, "tn", 12),
        TP: num(form, "tp", 1.2),
        Turb: num(form, "turb", 2.5)
      };
      const checks = [
        ["BOD₅ (mg/L)", sample.BOD5, lim.BOD5],
        ["COD (mg/L)", sample.COD, lim.COD],
        ["TSS (mg/L)", sample.TSS, lim.TSS],
        ["NH₄⁺-N (mg/L)", sample.NH4_N, lim.NH4_N],
        ["Total N (mg/L)", sample.TN, lim.TN],
        ["Total P (mg/L)", sample.TP, lim.TP],
        ["Turbidity (NTU)", sample.Turb, lim.Turb]
      ];
      const fails = checks.filter((c) => c[1] > c[2]);
      const tb = document.getElementById("global-std-tbody");
      if (tb) {
        tb.innerHTML = checks.map(([nm, v, m]) => {
          const ok = v <= m;
          return `<tr><th>${nm}</th><td class="mono" data-label="Sample">${fmt(v, 2)}</td><td class="mono" data-label="Limit">≤ ${fmt(m, 2)}</td><td data-label="Status"><span class="${ok ? "badge-pass" : "badge-fail"}">${ok ? L("PASS", "ĐẠT") : L("EXCEED", "VƯỢT")}</span></td></tr>`;
        }).join("");
      }
      const tone = fails.length === 0 ? "ok" : "err";
      const banner = fails.length === 0
        ? L(`✅ COMPLIANT with ${lim.name} — 7/7 parameters within limit.`,
            `✅ ĐẠT CHUẨN ${lim.name} — 7/7 chỉ tiêu đều đạt ngưỡng quốc tế.`)
        : L(`🚨 ${fails.length} EXCEEDANCE(S) vs ${lim.name}: ${fails.map((f) => f[0].split(" ")[0]).join(", ")}!`,
            `🚨 VƯỢT ${fails.length} CHỈ TIÊU so với ${lim.name}: ${fails.map((f) => f[0].split(" ")[0]).join(", ")}!`);
      return {
        tone, banner,
        kpis: [
          kpi("BOD₅ / TSS Limit", `≤ ${lim.BOD5} / ${lim.TSS} mg/L`, `Sample: ${fmt(sample.BOD5, 1)} / ${fmt(sample.TSS, 1)}`, sample.BOD5 <= lim.BOD5 && sample.TSS <= lim.TSS ? "ok" : "err"),
          kpi("Total N / Total P", `≤ ${lim.TN} / ${lim.TP} mg/L`, `Sample: ${fmt(sample.TN, 1)} / ${fmt(sample.TP, 2)}`, sample.TN <= lim.TN && sample.TP <= lim.TP ? "ok" : "err"),
          kpi("Turbidity Target", `≤ ${lim.Turb} NTU`, `Sample: ${fmt(sample.Turb, 1)} NTU`, sample.Turb <= lim.Turb ? "ok" : "err"),
          kpi(L("Checks Passed", "Số chỉ tiêu đạt"), `${7 - fails.length} / 7`, lim.name.split("(")[0].trim(), tone)
        ]
      };
    },

    eq_basin_sizing(form) {
      const qAvg = Math.max(10, num(form, "flow", 500));
      const hrtH = Math.max(1, num(form, "hrt_h", 6.0));
      const peakFactor = Math.max(1.1, num(form, "pf", 2.2));
      const mixRate = Math.max(0.008, num(form, "mix_rate", 0.015)); // m3 air / m3 tank · min
      const depth = Math.max(1.5, num(form, "depth", 4.0));

      const volM3 = (qAvg / 24) * hrtH;
      const areaM2 = volM3 / depth;
      const airM3min = volM3 * mixRate;
      const airNm3h = airM3min * 60;
      const qPeakM3h = (qAvg / 24) * peakFactor;
      const eqFeedM3h = (qAvg / 24) * 1.15;

      const tone = hrtH < 4 ? "warn" : (mixRate < 0.01 ? "err" : "ok");
      const banner = mixRate < 0.01
        ? L(`🚨 SEPTIC SETTLING RISK: Air mixing (${fmt(mixRate, 3)} m³/m³·min) is below 0.010 minimum — solids will settle and go anaerobic!`,
            `🚨 NGUY CƠ LẮNG CẶN & PHÁT SINH MÙI: Cường độ sục khuấy (${fmt(mixRate, 3)} m³/m³·phút) < 0.010 tối thiểu — bùn sẽ lắng và phân hủy kỵ khí!`)
        : L(`✅ EQUALIZATION BASIN SIZED: V = ${fmt(volM3, 0)} m³ (HRT ${fmt(hrtH, 1)} h) shaves peak ${fmt(qPeakM3h, 1)} → steady ${fmt(eqFeedM3h, 1)} m³/h · Coarse air = ${fmt(airNm3h, 0)} Nm³/h.`,
            `✅ BỂ ĐIỀU HÒA ĐẠT CHUẨN: V = ${fmt(volM3, 0)} m³ (HRT ${fmt(hrtH, 1)} giờ) cắt đỉnh ${fmt(qPeakM3h, 1)} → bơm đều ${fmt(eqFeedM3h, 1)} m³/h · Khí khuấy trộn = ${fmt(airNm3h, 0)} Nm³/h.`);
      return {
        tone, banner,
        kpis: [
          kpi(L("Active EQ Volume", "Thể tích bể điều hòa"), `${fmt(volM3, 0)} m³`, `Area ${fmt(areaM2, 1)} m² (H=${fmt(depth, 1)}m)`, "ok"),
          kpi(L("Peak Shaving", "Hiệu quả cắt đỉnh lưu lượng"), `${fmt(qPeakM3h, 1)} → ${fmt(eqFeedM3h, 1)}`, "m³/h (in → downstream)", "ok"),
          kpi(L("Coarse-Bubble Mixing", "Khí sục khuấy trộn"), `${fmt(airNm3h, 0)} Nm³/h`, `${fmt(airM3min, 2)} m³/min (${fmt(mixRate, 3)})`, tone),
          kpi(L("Min Heel Volume", "Dung tích chết tối thiểu"), `${fmt(volM3 * 0.15, 0)} m³`, L("Keep ≥15% submergence for pump NPSH", "Giữ ≥15% mực nước bảo vệ bơm"))
        ]
      };
    }
  };

  const SUPPORTED_LANGS = ["en", "vi", "es", "ja", "zh", "ar"];
  const EXTRA_TOOL_LANGS = { es: 1, ja: 1, zh: 1, ar: 1 };
  const TOOL_FONTS = {
    ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;800&display=swap",
    zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700;800&display=swap",
    ar: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@500;700;800&display=swap"
  };
  let currentToolLang = "en";
  let activeToolPack = null;
  const toolPackCache = {};

  function normToolLang(raw) {
    const c = String(raw || "").trim().toLowerCase().slice(0, 2);
    return SUPPORTED_LANGS.includes(c) ? c : "";
  }

  function ensureToolFont(lang) {
    const href = TOOL_FONTS[lang];
    if (!href) return;
    const id = "wt-tfont-" + lang;
    if (document.getElementById(id)) return;
    const lk = document.createElement("link");
    lk.id = id; lk.rel = "stylesheet"; lk.href = href;
    document.head.appendChild(lk);
  }

  async function loadToolPack(lang) {
    if (!EXTRA_TOOL_LANGS[lang]) return null;
    if (toolPackCache[lang]) return toolPackCache[lang];
    try {
      const prefix = document.body.getAttribute("data-i18n-prefix") || "i18n/";
      const r = await fetch(`${prefix}tools_${lang}.json?v=1`, { cache: "force-cache" });
      if (!r.ok) return null;
      const d = await r.json();
      toolPackCache[lang] = d;
      return d;
    } catch (_) {
      return null;
    }
  }

  function stashText(el, val) {
    if (!el) return;
    if (el.__wtEnTxt === undefined) el.__wtEnTxt = el.textContent;
    el.textContent = val == null ? el.__wtEnTxt : String(val);
  }

  function stashHtml(el, val) {
    if (!el) return;
    if (el.__wtEnHtml === undefined) el.__wtEnHtml = el.innerHTML;
    el.innerHTML = val == null ? el.__wtEnHtml : String(val);
  }

  function escT(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, (c) => (
      c === "&" ? "&amp;" : (c === "<" ? "&lt;" : (c === ">" ? "&gt;" : "&quot;"))
    ));
  }

  function restoreToolEnglish() {
    document.querySelectorAll("[data-i18n], [data-t-card], [data-t-detail], [data-t-rel], [data-t-preset], [data-t-field-lbl], [data-t-field-hint], [data-t-opt]").forEach((el) => {
      if (el.__wtEnHtml !== undefined) el.innerHTML = el.__wtEnHtml;
      else if (el.__wtEnTxt !== undefined) el.textContent = el.__wtEnTxt;
    });
    const trapsUl = document.querySelector("ul.t-en[data-t-traps]");
    if (trapsUl && trapsUl.__wtEnHtml !== undefined) trapsUl.innerHTML = trapsUl.__wtEnHtml;
  }

  function applyToolPackToDom(pack) {
    if (!pack || !pack.ui) return;
    const ui = pack.ui;
    const tMap = pack.tools || {};
    const slug = document.body.getAttribute("data-tool-slug") || "";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && Object.prototype.hasOwnProperty.call(ui, k)) stashText(el, ui[k]);
    });

    // Hub cards
    document.querySelectorAll(".hub-card[data-slug]").forEach((card) => {
      const s = card.getAttribute("data-slug");
      const td = s && tMap[s];
      if (!td) return;
      stashText(card.querySelector('[data-t-card="cat"]'), td.cat);
      stashText(card.querySelector('[data-t-card="title"]'), td.title);
      stashText(card.querySelector('[data-t-card="desc"]'), td.desc);
      stashText(card.querySelector('[data-t-card="open"]'), ui.open_calc);
    });

    // Detail tool page
    if (slug && tMap[slug]) {
      const td = tMap[slug];
      stashText(document.querySelector('[data-t-detail="crumb_cat"]'), td.cat);
      stashText(document.querySelector('[data-t-detail="badge"]'), (ui.tool_badge_prefix || "● ") + td.cat);
      stashText(document.querySelector('[data-t-detail="title"]'), td.title);
      stashText(document.querySelector('[data-t-detail="desc"]'), td.desc);

      if (Array.isArray(td.presets)) {
        document.querySelectorAll("[data-t-preset]").forEach((el) => {
          const i = parseInt(el.getAttribute("data-t-preset"), 10);
          if (td.presets[i]) stashText(el, td.presets[i]);
        });
      }
      if (td.fields) {
        Object.keys(td.fields).forEach((fname) => {
          const fd = td.fields[fname];
          if (!fd) return;
          if (fd.label) stashText(document.querySelector(`[data-t-field-lbl="${fname}"]`), fd.label);
          if (fd.hint) stashText(document.querySelector(`[data-t-field-hint="${fname}"]`), fd.hint);
          if (Array.isArray(fd.options)) {
            fd.options.forEach((olbl, oi) => {
              stashText(document.querySelector(`[data-t-opt="${fname}:${oi}"]`), olbl);
            });
          }
        });
      }
      const ctaP = document.querySelector('[data-t-detail="cta_p"]');
      if (ctaP && ui.cta_p_tpl) {
        stashHtml(ctaP, escT(ui.cta_p_tpl).replace("{lab}", `<strong>${escT(td.lab_name || "")}</strong>`));
      }
      if (td.example) stashText(document.querySelector('[data-t-detail="example"]'), td.example);
      if (Array.isArray(td.benchmarks)) {
        td.benchmarks.forEach((row, i) => {
          if (!Array.isArray(row)) return;
          stashText(document.querySelector(`[data-t-detail="bm_p_${i}"]`), row[0]);
          stashText(document.querySelector(`[data-t-detail="bm_n_${i}"]`), row[2]);
        });
      }
      const trapsUl = document.querySelector("ul.t-en[data-t-traps]");
      if (trapsUl && Array.isArray(td.traps)) {
        stashHtml(trapsUl, td.traps.map((x) => `<li>${escT(x)}</li>`).join(""));
      }
      if (Array.isArray(td.faqs)) {
        td.faqs.forEach((pair, i) => {
          if (!Array.isArray(pair)) return;
          stashText(document.querySelector(`[data-t-detail="faq_q_${i}"]`), pair[0]);
          stashText(document.querySelector(`[data-t-detail="faq_a_${i}"]`), pair[1]);
        });
      }
      document.querySelectorAll("[data-t-rel]").forEach((el) => {
        const rs = el.getAttribute("data-t-rel");
        if (rs && tMap[rs] && tMap[rs].title) stashText(el, tMap[rs].title + " →");
      });
    }
  }

  function updateToolHubFilter() {
    const hubSearch = document.getElementById("hub-search-input");
    const cards = Array.from(document.querySelectorAll(".hub-card[data-slug]"));
    if (!cards.length) return;
    const isVi = currentToolLang === "vi";
    const q = (hubSearch ? hubSearch.value : "").trim().toLowerCase();
    let avail = 0, shown = 0;
    cards.forEach((card) => {
      if (!isVi && card.classList.contains("vi-only-card")) {
        card.hidden = true;
        return;
      }
      avail++;
      const hay = (card.textContent + " " + (card.getAttribute("data-tags") || "")).toLowerCase();
      const vis = !q || hay.includes(q);
      card.hidden = !vis;
      if (vis) shown++;
    });
    const badge = document.getElementById("tools-visible-count");
    if (badge) {
      const staticShow = document.body.getAttribute("data-show-tpl") || "";
      if (activeToolPack && activeToolPack.ui && activeToolPack.ui.showing_tpl) {
        badge.textContent = activeToolPack.ui.showing_tpl.replace("{shown}", shown).replace("{total}", avail);
      } else if (staticShow) {
        badge.textContent = staticShow.replace("{shown}", shown).replace("{total}", avail);
      } else {
        badge.textContent = isVi ? `Hiển thị ${shown} / ${avail} công cụ` : `Showing ${shown} / ${avail} calculators`;
      }
    }
  }

  function updateToolLocalizedAttrs(lang, pack) {
    const isVi = lang === "vi";
    const hubSearch = document.getElementById("hub-search-input");
    if (hubSearch) {
      if (pack && pack.ui && pack.ui.search_ph) hubSearch.placeholder = pack.ui.search_ph;
      else {
        const ph = hubSearch.getAttribute(isVi ? "data-ph-vi" : "data-ph-en");
        if (ph) hubSearch.placeholder = ph;
      }
    }
    document.querySelectorAll("td[data-label-vi]").forEach((td) => {
      if (pack && pack.ui) {
        const kind = td.getAttribute("data-col-kind");
        td.setAttribute("data-label", kind === "range" ? (pack.ui.th_range || "Design Range") : (pack.ui.th_note || "Engineering Note"));
      } else {
        td.setAttribute("data-label", td.getAttribute(isVi ? "data-label-vi" : "data-label-en") || "");
      }
    });
  }

  async function setLang(lang) {
    const clean = normToolLang(lang) || "en";
    const staticLang = normToolLang(document.body.getAttribute("data-static-lang"));
    const slug = document.body.getAttribute("data-tool-slug") || "";
    currentToolLang = clean;
    try { localStorage.setItem("wt_lang", clean); } catch (_) {}
    document.querySelectorAll("[data-set-lang]").forEach((b) => {
      const act = b.getAttribute("data-set-lang") === clean;
      b.classList.toggle("active-lang", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });

    if (staticLang && clean !== staticLang) {
      const isTop15 = document.body.getAttribute("data-in-top15") === "1";
      if (clean === "vi") {
        window.location.href = slug ? `../vi/${slug}.html` : "../vi/index.html";
      } else if (EXTRA_TOOL_LANGS[clean]) {
        window.location.href = !slug ? `../${clean}/index.html` : (isTop15 ? `../${clean}/${slug}.html` : `../${slug}.html?lang=${clean}`);
      } else {
        window.location.href = slug ? `../${slug}.html?lang=${clean}` : `../index.html?lang=${clean}`;
      }
      return;
    }
    if (staticLang && clean === staticLang) {
      document.documentElement.lang = clean;
      document.documentElement.dir = clean === "ar" ? "rtl" : "ltr";
      document.documentElement.setAttribute("data-calc-lang", clean === "vi" ? "vi" : "en");
      updateToolHubFilter();
      runActiveCalc();
      return;
    }

    document.documentElement.lang = clean;
    document.documentElement.dir = clean === "ar" ? "rtl" : "ltr";

    if (clean === "vi") {
      activeToolPack = null;
      restoreToolEnglish();
      document.documentElement.setAttribute("data-calc-lang", "vi");
      updateToolLocalizedAttrs("vi", null);
    } else if (clean === "en") {
      activeToolPack = null;
      restoreToolEnglish();
      document.documentElement.setAttribute("data-calc-lang", "en");
      updateToolLocalizedAttrs("en", null);
    } else {
      ensureToolFont(clean);
      document.documentElement.setAttribute("data-calc-lang", "en"); // hides .vi-only-card (QCVN)
      const pack = await loadToolPack(clean);
      if (currentToolLang !== clean) return;
      activeToolPack = pack;
      if (pack) {
        applyToolPackToDom(pack);
        updateToolLocalizedAttrs(clean, pack);
      } else {
        restoreToolEnglish();
        updateToolLocalizedAttrs("en", null);
      }
    }
    updateToolHubFilter();
    runActiveCalc();
  }

  let activeCalcFn = null;
  let activeForm = null;
  let lastResultText = "";

  function renderResult(res) {
    const bannerEl = document.getElementById("calc-status");
    const gridEl = document.getElementById("calc-kpis");
    if (bannerEl) {
      bannerEl.className = `status-banner ${res.tone || ""}`;
      bannerEl.textContent = res.banner || "";
    }
    if (gridEl && Array.isArray(res.kpis)) {
      gridEl.innerHTML = res.kpis.map((k) =>
        `<div class="kpi ${k.tone || ""}">
           <div class="k-lbl">${k.label}</div>
           <div class="k-val">${k.val}</div>
           ${k.sub ? `<div class="k-sub">${k.sub}</div>` : ""}
         </div>`
      ).join("");
      lastResultText = `${document.title}\n${res.banner}\n` + res.kpis.map((k) => `- ${k.label}: ${k.val} (${k.sub})`).join("\n") + `\nSource: ${window.location.href}`;
    }
  }

  function runActiveCalc() {
    if (!activeCalcFn || !activeForm) return;
    try {
      const res = activeCalcFn(activeForm);
      if (res) renderResult(res);
    } catch (err) {
      console.error("Calc error:", err);
    }
  }

  function init() {
    // 1. Language bootstrap (URL ?lang= > staticLang > localStorage wt_lang > default)
    const params = new URLSearchParams(window.location.search);
    const staticLang = normToolLang(document.body.getAttribute("data-static-lang"));
    const defaultLang = normToolLang(document.body.getAttribute("data-default-lang")) || "en";
    let initLang = normToolLang(params.get("lang"));
    if (!initLang && staticLang) initLang = staticLang;
    if (!initLang && defaultLang !== "vi") {
      try {
        initLang = normToolLang(localStorage.getItem("wt_lang"));
      } catch (_) {}
    }
    if (!initLang) initLang = defaultLang;

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-set-lang")));
    });

    const themeBtn = document.getElementById("calc-theme-btn");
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

    // 2. Bind Calculator Form
    const form = document.getElementById("wt-calc-form");
    const calcId = form ? form.getAttribute("data-calc") : "";
    if (form && calcId && CALCULATORS[calcId]) {
      activeForm = form;
      activeCalcFn = CALCULATORS[calcId];
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        runActiveCalc();
      });
      form.addEventListener("input", () => runActiveCalc());
      form.addEventListener("change", () => runActiveCalc());

      document.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          try {
            const vals = JSON.parse(btn.getAttribute("data-preset") || "{}");
            Object.keys(vals).forEach((k) => {
              const el = form.elements[k];
              if (el) el.value = String(vals[k]);
            });
            document.querySelectorAll("[data-preset]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            runActiveCalc();
          } catch (_) {}
        });
      });

      const copyBtn = document.getElementById("calc-copy-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          if (!lastResultText || !navigator.clipboard) return;
          navigator.clipboard.writeText(lastResultText).then(() => {
            const orig = copyBtn.innerHTML;
            const staticCopied = document.body.getAttribute("data-copied-msg");
            const okMsg = staticCopied || ((activeToolPack && activeToolPack.ui && activeToolPack.ui.btn_copied)
              ? activeToolPack.ui.btn_copied
              : L("✓ Copied Summary!", "✓ Đã sao chép kết quả!"));
            copyBtn.textContent = okMsg;
            setTimeout(() => { copyBtn.innerHTML = orig; }, 1800);
          }).catch(() => {});
        });
      }
    }

    // 3. Hub page live search filter
    const hubSearch = document.getElementById("hub-search-input");
    if (hubSearch) {
      hubSearch.addEventListener("input", updateToolHubFilter);
    }

    setLang(initLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
