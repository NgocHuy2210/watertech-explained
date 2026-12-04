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
- **Visual Hook (v2 Monolithic CAD):** Dramatic monolithic reinforced concrete plant cutaway resting on one continuous flat `-4.70m` base slab with uniform `+0.00m` top wall — EQ submersible lift pump raising water over the divider wall, turquoise aerated basins, 30° conical-hopper clarifier with bridge scraper & V-notch waterfall, and glowing purple UV channel discharging to river — with water surfaces stepping downhill (`-0.42m → -0.62m → -0.78m → -1.08m`) along a glowing yellow dashed HGL arrow + bold **`BUILT DOWNHILL!`** headline.

---

## 2. Full 8-Chapter Script & Visual Cue Sheet (~1,420 Words · ~9.5 min · `1920×1080 @ 60fps`)

| # | Est. Time | Chapter | Simulator Scene & Mode | Key Civil / Hydraulic / Process Design Takeaway |
| :---: | :---: | :--- | :--- | :--- |
| **1** | `00:00 – 01:15` | The Hidden Water Staircase | `sim` (`gravity_clean`, `1.0×`) | Real plants pour ONE flat monolithic slab (`-4.70 m`) & uniform wall (`+0.00 m`); EQ lifts ONCE via FM header, then pipe inverts step water strictly downhill `10–15 cm/stage` (`-0.42 → -1.65 m`) |
| **2** | `01:15 – 02:32` | Rule #1: Calculate Backwards | **`backwards_calc`** (`s1 → s5`) | Lock Outfall 100-Yr HWL (`-1.35 m`) FIRST → stack UV/Flume (`-1.00 m`) → Clarifier V-Notch (`-0.65 m`, `≥12 cm` air drop) → Aeration (`-0.50 m`) → Anoxic (`-0.38 m`, `38 cm` safe freeboard!) |
| **3** | `02:32 – 03:50` | Where Head Goes at `2.5×` Peak | `sim` (`gravity_clean`, `1.0× → 2.5×`) | EQ absorbs diurnal surge; pipe & MBBR retention-screen losses scale as `v²`; V-notch weirs keep `≥12 cm` free-fall drop at `25,000 m³/d` |
| **4** | `03:50 – 05:05` | The 15 cm Backwater Disaster | `sim` (`submerged_weir`, `2.3×`) | Flooded outfall propagates backwater upstream → drowns Parshall monitoring flume → submerges clarifier V-notch weirs → overtops `+0.00 m` coping wall |
| **5** | `05:05 – 06:28` | The Re-Pumping Floc-Shear Trap | `sim` (`double_pump`, `1.6×`) | Never put a centrifugal pump between Aeration & Clarifier (shreds flocs + `+$540k`/30 yr OPEX); pumping is ONLY valid at EQ inlet or AFTER the clarifier (clean water → pressure filters!) |
| **6** | `06:28 – 07:35` | Civil & Geotechnical Balance | `sim` (`gravity_clean`, `1.2×`) | Monolithic `-4.70 m` slab + anti-buoyancy toe flanges eliminates differential settlement & connects directly to EP #03 groundwater flotation |
| **7** | `07:35 – 08:42` | 30-Year Blueprint Matrix | **`cost_matrix`** (`gravity → error → repump`) | `10,000 m³/d` plant comparison: `$740k` monolithic gravity vs. `$1.48M` flood retrofit/fines vs. `$1.28M` pre-clarifier re-pumping & floc shear |
| **8** | `08:42 – 09:35` | Interactive CAD Hydraulic Lab | `sim` (`gravity_clean ↔ submerged_weir`) | Free CAD Hydraulic Profile Lab CTA + Season 1 Sprint B 7-Episode wrap-up |

---

## 3. Ready-to-Paste YouTube Description & Pinned Comment

```text
Walk onto a modern wastewater treatment plant and every concrete wall looks perfectly level at +0.00 m — resting on one flat monolithic slab at -4.70 m. Yet look inside the water on an engineering CAD section, and you'll find a hidden hydraulic staircase stepping strictly downhill 10–15 cm per stage!

In this Season 1 capstone episode, we step inside our interactive 60fps CAD Hydraulic Profile Lab to reveal how real design engineers pour ONE unified monolithic concrete block while stepping pipe inverts and V-notch weirs strictly downhill — why you ALWAYS calculate water elevations BACKWARDS from the 100-year outfall flood level, how a 15 cm error triggers upstream backwater flooding, and why pumping AFTER a clarifier (to pressure filters) is fine while pumping BEFORE a clarifier shreds biological flocs and wastes $540,000 over 30 years.

🧪 TEST THE FREE INTERACTIVE CAD HYDRAULIC PROFILE LAB IN YOUR BROWSER (NO LOGIN):
• WWTP Hydraulic Profile CAD Section & Backwater Simulator (60fps HTML5):
  https://ngochuy2210.github.io/watertech-explained/simulations/hydraulic_profile_lab.html
• Explore All 13 Free Interactive WaterTech Engineering Simulators:
  https://ngochuy2210.github.io/watertech-explained/

⏱ CHAPTERS:
00:00 The Hidden Water Staircase: Flat Monolithic Slab (-4.70m), Downhill Water Levels
01:15 Rule #1: Always Calculate Hydraulic Profiles BACKWARDS From Outfall Flood
02:32 Where Head Goes at 2.5× Storm Peak (EQ Surge, Pipe Inverts & V-Notch Weirs)
03:50 The 15 cm Error: Backwater Flooding, Drowned Flumes & Overtopping +0.00m Wall
05:05 The Re-Pumping Trap: Never Pump Mixed Liquor Before the Clarifier!
06:28 Civil & Geotechnical Balance: Monolithic Slab, Toe Flanges & Buoyancy
07:35 30-Year Lifecycle Cost Matrix (10,000 m³/day Plant Comparison)
08:42 Try the Free CAD Hydraulic Profile Lab & Season 1 Wrap-Up

🛠️ ENGINEERING PROVENANCE:
Scripted, calculated, and simulated by practicing water & environmental infrastructure design engineers using our custom open-source HTML5 physics engine (WaterTech Explained Web Lab). Narration uses studio neural speech synthesis for clear international English audio.

📚 Watch EP #03 (Why Empty Concrete Tanks Float Out of the Ground): https://ngochuy2210.github.io/watertech-explained/simulations/tank_buoyancy_lab.html

#CivilEngineering #HydraulicEngineering #WastewaterTreatment #ProcessEngineering #PracticalEngineering #WaterTechExplained
```

### Pinned Comment:
```text
🧪 Crank storm flow to 2.5× peak inside our monolithic CAD section and watch a 15 cm outfall flood backwater wave drown the clarifier V-notch weir & overtop the +0.00m wall (free browser Lab, no login):
https://ngochuy2210.github.io/watertech-explained/simulations/hydraulic_profile_lab.html

Question for civil & water design engineers: on compact monolithic plants, what minimum elevation drop (5 cm, 10 cm, or 15 cm) do you specify between consecutive biological compartments and across the clarifier V-notch weir?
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
