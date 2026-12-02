# Sprint B Accelerated Long-Form Roadmap (Dec 2026 – Jan 2027)

> **Objective:** Accelerate flagship Long-Form cadence to **3–4 episodes/month (7 Flagship 1080p60 Episodes in 60 Days)** to capture the **US Holiday viewing surge (Dec 15 – Jan 5)** and the **Q1 US Browse vacuum (Jan 2027)** while strictly meeting **YouTube 2026–2027 YPP originality & visual diversity standards** (`docs/YPP_COMPLIANCE_STANDARD.md`).
> **Core Edge:** Multi-discipline **Design Engineering** (Process + Civil/Structural + Hydraulics + Electrical/Automation) combined with digitized engineering textbooks & public global case studies — **100% anonymized (zero client names, zero private addresses, zero proprietary CAD files)**.

---

## 1. 60-Day Flagship Schedule (`09/12/2026 → 31/01/2027`)

| Task ID | Episode | Target Date | Working Title (Curiosity + Design Engineering) | Primary Design Disciplines | Dedicated Interactive Simulator (`simulations/`) |
| :--- | :---: | :---: | :--- | :--- | :--- |
| `W1-T3` | **EP #01** | *Live (29/11)* | *What's Buried Under a Beach Resort? (500,000L Sewage Plant Blueprint)* | Process + Compact Civil Cutaway | `monolithic_plant_v3.html` + `plant_3d_cutaway.html` |
| `W3-T1` | **EP #02** | **09–10/12** *(pull-forward after 06/12 Gate 1)* | *Why Wastewater Plants Suddenly Fail Overnight (Bulking vs. Rising Sludge)* | Biology Kinetics + Clarifier Design | `aerotank_ecosystem.html` |
| `W3-T6` | **EP #03** | **19/12 (Sat)** *(US Holiday Surge)* | *Why Empty Underground Concrete Tanks Float Out of the Ground Like Submarines* | **Civil/Structural + Geotechnical + Hydraulics** (Hydrostatic Uplift, Base Slab, Tension Piles, Pressure-Relief Valves) | `tank_buoyancy_lab.html` *(new)* |
| `W4-T6` | **EP #04** | **29/12 (Tue)** *(New Year Surge)* | *How Singapore Turns Raw Sewage Into Ultra-Pure Drinking Water (NEWater Design)* | **Multi-Barrier Process + Membrane Hydraulics** (MBR → RO → UV-AOP, `<2 NTU`, Osmotic Pressure kWh/m³) | `newater_multibarrier_lab.html` *(new)* |
| `W5-T1` | **EP #05** | **08/01 (Fri)** *(Q1 Browse Vacuum #1)* | *Why Concrete Sewer Pipes Dissolve From the Inside (H₂S Crown Corrosion)* | **Hydraulics + Materials + Microbiology** (Self-Cleaning Velocity `0.7 m/s`, Egg Sewer, H₂SO₄ Attack, HDPE T-Lock) | `egg_sewer_hydraulics.html` + H₂S corrosion upgrade |
| `W6-T1` | **EP #06** | **18/01 (Mon)** *(Q1 Browse Vacuum #2)* | *Why Wastewater Plants Waste 90% of the Air They Pump (The 10% Oxygen Tax & Blower VFD)* | **Process + Electrical / VFD Automation** (SOTE vs. Alpha Factor, Pipe Headloss, VFD + Closed-Loop DO Control) | `blower_oxygen_tax_lab.html` *(new)* |
| `W7-T1` | **EP #07** | **28/01 (Thu)** *(Q1 Browse Vacuum #3)* | *Why Every Wastewater Plant Is Designed Strictly Downhill (Hydraulic Profile Blueprint)* | **Hydraulics + Plant Layout** (Water Surface Elevation Profile, Parshall Flume, Headloss vs. 30-Year Pump Cost) | `hydraulic_profile_designer.html` *(new)* |

---

## 2. Production Workflow (90% Automated / 10% Design Engineer Review)

1. **AI Engineering Prep (90%):**
   - Research public real-world engineering incidents/standards (EPA, WEF, PUB Singapore, textbook equations) for the opening 30s curiosity hook.
   - Build a brand-new, responsive **HTML5 2D/3D interactive simulator** in `simulations/` (so every episode passes YouTube's *Same-Video Test* & drives Web Lab engagement).
   - Write an 8–11 minute English script (`Kokoro-82M` `am_michael`, `1.02×`) + JSON storyboard + `.srt` captions + high-contrast cutaway Thumbnail (`1280×720`).
   - Render `1920×1080 @ 60fps` directly on **GitHub Actions Cloud (`render_sim.yml`)** — zero laptop GPU bottleneck unless adding an optional Blender 3D hero shot.
2. **Design Engineer Review (10% — ~10 min/episode):**
   - Verify engineering constants, safety factors, and civil/process/electrical logic.
   - Inject **1–2 real-world design-office insights** (practical details found on real construction drawings that textbooks skip) — our ultimate authenticity moat!
3. **Mandatory QA Gates (`production_harness.py qa`):**
   - `confidentiality` (zero client/project identifiers) + `storyboard_schema` + `video_broadcast_long` + `packaging` + **`ypp_policy`**.
