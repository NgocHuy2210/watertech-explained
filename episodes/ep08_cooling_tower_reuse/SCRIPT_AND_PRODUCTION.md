# EP #08 — Why "Class A" Reclaimed Water Still Destroys Data Center Cooling Towers

- **Series:** Season 2 Opener · Living CAD 60fps Interactive Engineering Deep Dive
- **Interactive Web Lab:** `https://ngochuy2210.github.io/watertech-explained/simulations/cooling_tower_reuse_lab.html`
- **Storyboard:** [`storyboards/ep08_cooling_tower_reuse.json`](../../storyboards/ep08_cooling_tower_reuse.json)
- **Simulation:** [`simulations/cooling_tower_reuse_lab.html`](../../simulations/cooling_tower_reuse_lab.html)
- **Thumbnail:** [`thumbnail_ep08_v1_1280x720.jpg`](thumbnail_ep08_v1_1280x720.jpg)
- **REV C CAD Blueprints — US Market Edition (`US Customary & US Standards`):**
  - PFD (`WTE-DC-PFD-01-US`): `https://ngochuy2210.github.io/watertech-explained/episodes/ep08_cooling_tower_reuse/WTE-DC-PFD-01-US.png`
  - Hydraulic & 4-Ceiling CTI Sheet (`WTE-DC-HYD-02-US`): `https://ngochuy2210.github.io/watertech-explained/episodes/ep08_cooling_tower_reuse/WTE-DC-HYD-02-US.png`
- **REV C CAD Blueprints — Metric / Dual-Standards Edition:**
  - PFD (`WTE-DC-PFD-01`): [`dc_blueprint_01_pid_split_ro.png`](dc_blueprint_01_pid_split_ro.png)
  - Hydraulic & Chemistry Sheet (`WTE-DC-HYD-02`): [`dc_blueprint_02_staged_campus_balance.png`](dc_blueprint_02_staged_campus_balance.png)

## Title Options (CTR Tested for US/EU Engineering & Data Center Audience)
1. **Primary:** `Why "Class A" Reclaimed Water Destroys Data Center Cooling Towers (UF vs. Split RO)`
2. **Alt B:** `Class A Water (<2 NTU) Still Scales Chillers! Data Center Cooling Reuse Explained`

## Engineering Basis (REV C — Verified Dec 2026 US Standards)
- **Governing US Standards Stack:** `CA Title 22 CCR §60306 & §60316` (rev. May 2026), `WA WAC 173-219 Class A`, `AZ A.A.C. R18-11 Class A/A+`, `US EPA 2012 Water Reuse Guidelines`, `US EPA SDWA` (Phase 0 potable), `ANSI/ASHRAE Std 188-2021 / Guideline 12-2023 / TC 9.9`, `CTI Guideline 159(20)`, `US DOE FEMP BMP #10`, `EPA WaterSense §6.3`, `40 CFR Part 403` POTW Pretreatment / `CWA NPDES`.
- **As-Built Compact Reuse WRRF (`0.132 MGD` / `500 m³/d`):** Anoxic + 4-stage MBBR → Secondary Clarifier → `2×` Pressurized Media Filters (`≤ 2 NTU`, 0% ion removal) → `Ca(OCl)₂` Disinfection (`CT ≥ 450`, `≤ 2.2 MPN/100 mL`, 5-log virus) → Title 22 purple-pipe irrigation.
- **Typical Influent Basis (`S1` Pre-Cl₂):** `SiO₂ = 35 mg/L`, `Hardness = 180 mg/L CaCO₃`, `PO₄-P = 7.5 mg/L`, `NH₃-N = 1.5 mg/L` (well-nitrified), `Cl⁻ = 140 mg/L`.
- **4 CTI / Chiller OEM Recirculating Ceilings (`S3`):** `SiO₂ ≤ 150`, `Hardness ≤ 650`, `PO₄-P ≤ 15`, `NH₃-N ≤ 5.0 mg/L` (`< 2.0` for sensitive Cu), `LSI −0.5 to +0.5`; *Legionella* `< 1,000 CFU/L` action limit (`ASHRAE G12-2023`). Direct Class A fails at `2.0×` (`PO₄-P`) and `3.3×` (`NH₃-N`).
- **Side-Stream Upgrade (`AREA 200` — `66.0 kGD` / `250 m³/d` net, `N+1` + Buffer):** Tap `TP-01` **BEFORE** `Ca(OCl)₂` → Inline Coagulant **P-Trim** (`PO₄-P: 7.5 → 0.9 mg/L`) + `ORP/SBS` guard → **UF (`0.02 μm`, `≤ 0.2 NTU`, `SDI < 2.0`)** → **`60%` Split-Stream RO Blend** (`39.6 kGD` RO perm @ `80%` rec + silica antiscalant + `26.4 kGD` UF bypass via `FCV-201`; `~4.6 kWh/kgal` / `~1.22 kWh/m³`). Operates safely at `5.0× COC` (`-75%` blowdown vs. `2×`; first limit is `NH₃-N` @ `7.0×`).
- **Thermal & Phase 0 Basis (`10–12 MW` Economizer Stage):** Steady evaporation `52.8 kGD` (`200 m³/d` ≈ `5.6 MW_th` latent / `~7.2 MW_th` total rejection) represents annualized economizer-assisted load. Pre-ops **Phase 0 Potable Slug** requires `323,500 gal` (`1,225 m³` = `2.5×` flush + `1.0×` first fill on `92,500 gal` loop) with **Air Gap / RPZ** (`22 CCR §60316 / AWWA M14`).
- **Critical Schedule Path (`S4` Outfall — `26.7 kGD` / `101 m³/d`):** Settle UF backwash `AlPO₄/FePO₄` floc first and secure `40 CFR 403` POTW TDS/`Cl⁻` (`T ≤ 104 °F`) or `CWA NPDES` (`TRC ≤ 0.1–0.2 mg/L`) permit prior to RO procurement.

## Render Commands (GitHub Actions `render_sim.yml`)
- **Full Episode (1080p60 · Kokoro-82M):** `sim_name=ep08_cooling_tower_reuse`, `mode=full_episode`, `resolution=1920x1080`, `fps=60`, `tts=kokoro`, `voice=am_michael`
- **Vertical Short v2 (9:16 60fps · Kokoro-82M):** `sim_name=ep08_cooling_tower_reuse`, `mode=short_60s`, `resolution=1080x1920`, `fps=60`, `tts=kokoro`, `voice=am_michael`
