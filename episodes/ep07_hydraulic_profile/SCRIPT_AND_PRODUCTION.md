# EP #07 Production Bible — Why Every Wastewater Plant Is Designed Strictly Downhill (Hydraulic Profile Blueprint)

> **Channel:** `@WaterTechExplained` (Season 1 · Sprint B Capstone Flagship Episode #07 · `W7-T1`)
> **Target Publish Date:** Thursday `28/01/2027` (Q1 Push #3 — Completes 7-Episode Sprint B Library!)
> **Target Runtime:** ~9.2–10.0 minutes (`1920×1080 @ 60fps` H.264)
> **Narration Voice:** **Kokoro-82M** (Apache 2.0, Commercial OK — `am_michael` @ `speed=1.02`, `-16 LUFS`)
> **Visual Stack:** Custom 60fps HTML5 Hydraulic Grade Line Simulator ([`simulations/hydraulic_profile_lab.html`](../../simulations/hydraulic_profile_lab.html) — 6-Stage Plant Elevation Cutaway + Backwards Calculation Schematic + 30-Year Cost Matrix)
> **Interactive Web Lab:** https://ngochuy2210.github.io/watertech-explained/simulations/hydraulic_profile_lab.html
> **YPP 2026–2027 Compliance & Confidentiality:** 100% original hydraulic, process, and civil design synthesis. Zero proprietary client files, zero static slideshows.

---

## 1. YouTube Packaging (A/B/C Titles & Thumbnail)

### Title Options (Target Gate 1: CTR ≥ 4.0%, AVD ≥ 40%)
- **Option A (Primary — Design Blueprint Hook):** `Why Every Wastewater Plant Is Designed Strictly Downhill (Hydraulic Profile Blueprint)`
- **Option B (High-Stakes Mistake):** `How a 15 cm Elevation Mistake Floods an Entire Wastewater Treatment Plant`
- **Option C (Civil / Process Search):** `WWTP Hydraulic Profile Design Explained: Headloss, V-Notch Weirs & Why You Never Re-Pump MLSS`

### Verified Thumbnail (`1280×720`)
- **File:** [`episodes/ep07_hydraulic_profile/thumbnail_ep07_v1_1280x720.jpg`](thumbnail_ep07_v1_1280x720.jpg)
- **Visual Hook:** Dramatic concrete plant cutaway stepping strictly downhill like giant turquoise terraces from elevated Headworks (`+4.0m`) down to the river (`+1.2m`) with glowing yellow dashed Hydraulic Grade Line arrow + bold **`BUILT DOWNHILL!`** headline.

---

## 2. Full 8-Chapter Script & Visual Cue Sheet (~1,320 Words · ~9.5 min · `1920×1080 @ 60fps`)

| # | Est. Time | Chapter | Simulator Scene & Mode | Key Civil / Hydraulic / Process Design Takeaway |
| :---: | :---: | :--- | :--- | :--- |
| **1** | `00:00 – 01:12` | The Giant Staircase | `sim` (`gravity_clean`, `1.0×`) | Lift raw sewage ONCE from `-4.50 m` → `+4.00 m` Headworks; gravity drives all 6 stages downhill (`ΔH = 2.80 m`) for 30 years |
| **2** | `01:12 – 02:28` | Rule #1: Calculate Backwards | **`backwards_calc`** (`s1 → s5`) | Lock River 100-Yr Flood HWL (`+1.20 m`) FIRST → stack Outfall (`+0.40 m`) → UV/Flume (`+0.35 m`) → Clarifier V-Notch (`+0.65 m`) → Aero/Grit/Screens (`+1.40 m`) = `+4.00 m` |
| **3** | `02:28 – 03:45` | Where Head Goes at `2.5×` Peak | `sim` (`gravity_clean`, `1.0× → 2.5×`) | Friction scales as `v²`; design for `50%` rag-blinded bar screens at 2 AM peak storm (`25,000 m³/d`) & keep `≥ 10 cm` free-fall drop below V-notch weirs |
| **4** | `03:45 – 05:00` | The 15 cm Backwater Disaster | `sim` (`submerged_weir`, `2.3×`) | Under-designing by 15–50 cm lets monsoon river floods back up upstream → drowns Parshall flow meter → submerges clarifier weirs → sludge washout |
| **5** | `05:00 – 06:22` | The Re-Pumping Floc-Shear Trap | `sim` (`double_pump`, `1.6×`) | Flat layout forcing an intermediate centrifugal pump between Aerotank & Clarifier burns `+65%` pump power (`+$540k`/30 yr) AND shreds biological flocs before settling! |
| **6** | `06:22 – 07:30` | Civil & Geotechnical Balance | `sim` (`gravity_clean`, `1.2×`) | Three-way tug-of-war: lift head OPEX vs. deep shoring/excavation CAPEX vs. groundwater tank buoyancy (callback to EP #03!) |
| **7** | `07:30 – 08:38` | 30-Year Blueprint Matrix | **`cost_matrix`** (`gravity → error → repump`) | `10,000 m³/d` plant comparison: `$780k` baseline gravity vs. `$1.48M` flood retrofit/fines vs. `$1.32M` re-pumping & floc shear |
| **8** | `08:38 – 09:30` | Interactive Hydraulic Lab | `sim` (`gravity_clean ↔ submerged_weir`) | Free Hydraulic Profile Lab CTA + Season 1 Sprint B 7-Episode wrap-up & community engineering prompt |

---

## 3. Ready-to-Paste YouTube Description & Pinned Comment

```text
Walk onto any municipal wastewater treatment plant and check the concrete water elevations: the entire plant is engineered like a giant concrete staircase stepping strictly downhill!

In this Season 1 capstone episode, we step inside our interactive 60fps WWTP Hydraulic Profile Blueprint Lab to break down Rule #1 of hydraulic design (why engineers ALWAYS calculate elevations BACKWARDS from the 100-year river flood level), how 50% rag-blinded bar screens steal head at 2.5× storm peak, how a 15 cm error triggers upstream backwater flooding, and why putting a centrifugal pump between an aeration tank and secondary clarifier shreds biological flocs AND wastes $540,000 over 30 years.

🧪 TEST THE FREE INTERACTIVE HYDRAULIC PROFILE LAB IN YOUR BROWSER (NO LOGIN):
• WWTP Hydraulic Profile & Backwater Simulator (60fps HTML5):
  https://ngochuy2210.github.io/watertech-explained/simulations/hydraulic_profile_lab.html
• Explore All 13 Free Interactive WaterTech Engineering Simulators:
  https://ngochuy2210.github.io/watertech-explained/

⏱ CHAPTERS:
00:00 The Giant Concrete Staircase: Lift Once, Flow by Gravity for 30 Years
01:12 Rule #1: Always Calculate Hydraulic Profiles BACKWARDS From River Flood
02:28 Where Head Goes at 2.5× Storm Peak (50% Blinded Screens & V-Notch Weirs)
03:45 The 15 cm Error: Backwater Flooding, Drowned Flumes & Sludge Washout
05:00 The Re-Pumping Trap: Why Centrifugal Pumps Shred Biological Flocs
06:22 Civil & Geotechnical Balance: Pump Head vs. Excavation & Buoyancy
07:30 30-Year Lifecycle Cost Matrix (10,000 m³/day Plant Comparison)
08:38 Try the Free Hydraulic Profile Lab & Season 1 Wrap-Up

🛠️ ENGINEERING PROVENANCE:
Scripted, calculated, and simulated by practicing water & environmental infrastructure design engineers using our custom open-source HTML5 physics engine (WaterTech Explained Web Lab). Narration uses studio neural speech synthesis for clear international English audio.

📚 Watch EP #03 (Why Empty Concrete Tanks Float Out of the Ground): https://ngochuy2210.github.io/watertech-explained/simulations/tank_buoyancy_lab.html

#CivilEngineering #HydraulicEngineering #WastewaterTreatment #ProcessEngineering #PracticalEngineering #WaterTechExplained
```

### Pinned Comment:
```text
🧪 Crank storm flow to 2.5× peak and watch a 15 cm river flood backwater wave drown the Parshall flume and clarifier weirs yourself (free browser Lab, no login):
https://ngochuy2210.github.io/watertech-explained/simulations/hydraulic_profile_lab.html

Question for civil & water engineers: on flat coastal sites with a high water table, how high above finished grade do you typically set your aerotanks and clarifiers to balance excavation, buoyancy, and influent pump head?
```

---

## 4. One-Command Cloud Render Runbook (GitHub Actions · Free `0đ`)

```bash
gh workflow run render_sim.yml -R NgocHuy2210/watertech-explained \
  -f sim_name=ep07_hydraulic_profile \
  -f mode=full_episode \
  -f resolution=1920x1080 \
  -f fps=60 \
  -f tts=kokoro \
  -f voice=am_michael \
  -f send_telegram=true
```
