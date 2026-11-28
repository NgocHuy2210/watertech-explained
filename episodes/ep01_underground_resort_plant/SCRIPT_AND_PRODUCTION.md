# EP #01 Production Bible — Underground 500,000-Liter Resort Sewage Plant

> **Channel:** `@WaterTechExplained` (Season 1 · Flagship Launch Episode)
> **Target Runtime:** ~6.5–7.5 minutes (1080p 60fps H.264)
> **Narration Voice:** **Kokoro-82M** (Apache 2.0, Commercial OK — `am_michael` @ `speed=1.02`, `-16 LUFS`)
> **Visual Stack:** Laptop GPU Blender 5.3 v4 (`OPTIX` / `EEVEE`) + Engine v3 Living CAD (`monolithic_plant_v3.html`) + Interactive Web Lab
> **Confidentiality:** 100% anonymized engineering reference design (zero client/project/vendor identifiers).

---

## 1. YouTube Packaging (A/B Titles & Thumbnail)

### Title Options (Test CTR > 4%)
- **Option A (Primary — Curiosity + Scale):** `How a 5-Star Beach Resort Hides a 500,000-Liter Sewage Plant Underground`
- **Option B (Engineering Mystery):** `What's Really Buried Under a Luxury Beach Resort? (500 m³/Day Sewage Plant Explained)`
- **Option C (Student/Blueprint Angle):** `Inside an Underground 500,000L Wastewater Plant: Reading the Real Blueprint`

### Thumbnail Brief (Using Blender v4 Matched Camera Pair!)
- **Background Split (Diagonal Neon Cyan X-Ray Line):**
  - **Left 45%:** `output/surface_gpu_v4.png` — sunny tropical beach resort lawn, palm trees, warm terracotta pavilion.
  - **Right 55%:** `output/resort_xray_gpu_v4.png` — ghosted ground exposing glowing emerald MBBR aeration tanks, 30° concrete clarifier cone, and bright piping underground.
- **Big Text (Max 3 Words, Bold Condensed White/Yellow):** **`500,000 L / DAY`** + small red arrow pointing straight down under the grass: **`HIDDEN BELOW`**
- **Rule:** Keep zero clutter, zero paragraph text, high contrast at mobile thumbnail size (`168×94 px`).

---

## 2. Full 9-Chapter Script & Visual Cue Sheet (~1,080 Words)

*All narration strings below are 1:1 synchronized with [`storyboards/ep01_underground_resort_plant.json`](../../storyboards/ep01_underground_resort_plant.json).*

| # | Time (Est.) | Chapter | Visual Layer | Key Engineering Takeaway |
| :---: | :---: | :--- | :--- | :--- |
| **1** | `0:00 – 0:46` | The Hidden Plant | **Blender v4 GPU** (`surface` → `60fps X-Ray Wipe` → `3D Orbit`) | `500,000 L/day` monolithic plant hidden `4.5 m` under a `605 m²` lawn |
| **2** | `0:46 – 1:28` | Monolithic Layout | **Engine v3 CAD** (`Plan` → `Section A-A` → `Split`) | `34.2 × 16.2 × 4.5 m` shared walls + above-deck blower/control house |
| **3** | `1:28 – 2:18` | Zero-Power Pre-Treatment | **Engine v3 CAD** (`septic_1` → `Section -3.0m slots` → `grease`) | `27 h` passive septic (`500×400 mm` @ `-3.0 m`) + `3.2 h` FOG grease trap |
| **4** | `2:18 – 3:08` | The 7 PM Shower Surge | **Engine v3 CAD** (`eq` zoom + `2× PEAK SURGE 40 m³/h`) | `13.9 h` serpentine EQ tank + `4.2 m³/min` coarse air mixing |
| **5** | `3:08 – 3:50` | Anoxic Denitrification | **Engine v3 CAD** (`anoxic` zoom → `Split` RAS loop) | `DO < 0.5 mg/L` submersible mixing converts `NO₃⁻ → N₂` gas |
| **6** | `3:50 – 4:52` | 4-Stage MBBR Reactor | **Engine v3 CAD** (`mbbr_1` → `mbbr_2` → `mbbr_emg`) | `5×` biofilm area, `D200` tees drilled `D10`, dedicated backup cell |
| **7** | `4:52 – 5:40` | The 10% Oxygen Tax | **Engine v3 CAD** (`mbbr_3` → `Split` air header + deck house) | `>60%` O₂ for ammonia nitrification, `~10%` transfer, `2+1 × 10 HP` blowers |
| **8** | `5:40 – 6:35` | 30° Hopper & Class-A Reuse | **Engine v3 CAD** (`Section settling` → `sludge_collect` → `disinfection`) | `30°` scraper-free cone (`<0.5 m/h`), belt press `-80%` cake, sand + `7 ppm Cl₂` |
| **9** | `6:35 – 7:20` | Zero Odor & Interactive Lab | **Blender v4 GPU** (`3D Orbit` → `X-Ray Hero` + Web Lab CTA) | Negative-pressure 2-stage bio+chemical scrubber + EP #02 teaser |

---

## 3. Ready-to-Paste YouTube Description & Pinned Comment

```text
Walk across a 5-star beach resort lawn, and you'd never guess a 500,000-liter-per-day monolithic wastewater treatment plant is humming 4.5 meters beneath your feet.

In this episode, we strip away the grass and walk through the real engineering blueprint — from passive -3.0m submerged septic slots and 14-hour surge tanks to tumbling plastic MBBR biofilm carriers, the 10% diffuser oxygen tax, and 30° scraper-free concrete settling cones.

🔬 EXPLORE THIS EXACT PLANT IN YOUR BROWSER (FREE INTERACTIVE 2D/3D LAB):
• Living CAD Blueprint (Plan + Cross-Section A–A + 2× Surge Toggle):
  https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_v3.html
• Interactive 3D Cutaway Model (Orbit, Roof Lift & X-Ray Concrete):
  https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_3d.html

⏱ CHAPTERS:
00:00 Hidden 500,000 L/Day Plant Under a Resort Lawn
00:46 Monolithic Shared-Wall Concrete Layout (34.2m × 16.2m)
01:28 Zero-Power Pre-Treatment (-3.0m Submerged Slots & Grease Trap)
02:18 Surviving the 7 PM Shower Surge (13.9h Serpentine EQ Tank)
03:08 Anoxic Denitrification (Removing Nitrogen Without Oxygen)
03:50 Inside the 4-Stage MBBR Biofilm Reactor & D10 Retention Screens
04:52 The 10% Physics Tax Behind Blower Electricity Bills
05:40 30° Gravity Settling Cone, Sand Filters & Class-A Reuse Water
06:35 How Negative-Pressure Scrubbers Erase Sewage Odor

📚 Next Episode (EP #02): Why healthy wastewater plants suddenly fail overnight — Filamentous Bulking vs. Rising Sludge.

#WastewaterEngineering #CivilEngineering #EnvironmentalEngineering #MBBR #WaterTreatment #PracticalEngineering
```
*(Remember to adjust exact chapter timestamps from `output/ep01_cad_60fps_timing.json` after rendering!)*

---

## 4. Three Derived Vertical Shorts / Reels (IG `@huycan2210` · YT Shorts · TikTok · FB Reels)

1. **Short 1A (Flagship Teaser — `short_60s` mode already in JSON!):**
   - *Hook:* "What's buried 4.5 meters under a 5-star beach resort lawn?" (Blender X-Ray Wipe → 3 key CAD tricks → CTA to full EP #01).
2. **Short 1B (Hydraulic Detail — 35s):**
   - *Hook:* "Why sewage tanks NEVER overflow over the top wall." (Zoom into `-3.00 m` submerged `500×400 mm` septic slots + grease trap blocking candle-wax diffuser fouling).
3. **Short 1C (Energy Shock Stat — 40s):**
   - *Hook:* "90% of the air pumped into a sewage plant is wasted." (Explain `~10%` fine-bubble O₂ transfer efficiency + `>60%` oxygen spent on ammonia nitrification → why `2+1 × 10 HP` blowers eat half the power bill).

---

## 5. LinkedIn Engineering Breakdown Draft (Ready for `/lipost` on Telegram Studio!)

```text
/lipost Most textbooks draw wastewater treatment plants as separate round basins spread across acres of land.

Real coastal & urban projects rarely have that luxury.

I just built an open-source interactive 2D Living CAD & 3D Cutaway lab showing how engineers pack a 500 m³/day (500,000 L/day) MBBR treatment plant into ONE buried 34.2 m × 16.2 m × 4.5 m concrete monolith — with the blower & control room mounted directly on the deck slab:

• 27h passive anaerobic septic pre-treatment using submerged -3.00 m wall slots (trapping floating scum with zero electricity)
• 13.9h serpentine equalization tank absorbing 2× evening shower peaks (20 → 40 m³/h)
• 4-stage plug-flow MBBR + emergency backup cell retained by drilled D10 holes on D200 PVC tees
• >60% of aeration O₂ dedicated to ammonia nitrification (~10% diffuser transfer efficiency → 2+1 × 10 HP blowers)
• 30° concrete settling cone (zero underwater scrapers) + 2-stage negative-pressure odor scrubber

You can click every tank, toggle CAD layers, trigger the 2× evening surge, and inspect Plan + Section A–A right in your browser (free, no login):
https://ngochuy2210.github.io/watertech-explained/simulations/monolithic_plant_v3.html
```

---

## 6. Exact Production Runbook (Laptop GPU + Kokoro-82M)

Run inside your local `watertech-explained` repo on your MSI laptop (NVIDIA GTX 1650 Max-Q):

```bash
# 0. One-time install for Kokoro-82M + Playwright (skip if already installed)
pip install kokoro-onnx soundfile playwright
playwright install chromium

# 1. Generate broadcast Kokoro-82M narration + SRT subtitles + timing.json (~15–30s!)
python scripts/synth_kokoro_narration.py \
  --storyboard storyboards/ep01_underground_resort_plant.json \
  --mode full_episode \
  --voice am_michael \
  --speed 1.02 \
  --out-dir output/ep01_audio

# 2. Render 1080p 60fps Engine v3 Living CAD synced frame-for-frame to Kokoro audio
python scripts/render_sim_video.py \
  --storyboard storyboards/ep01_underground_resort_plant.json \
  --mode full_episode \
  --audio-dir output/ep01_audio \
  --resolution 1920x1080 \
  --fps 60 \
  --out output/ep01_cad_60fps.mp4

# 3. (If not already rendered) Render Blender v4 GPU Hero Pack (~8 min total on GTX 1650 Max-Q)
python scripts/fetch_cc0_assets.py
blender --background --python scripts/blender_render_plant.py -- --gpu --mode surface --samples 128 --res 1920x1080 --out output/surface_gpu_v4.png
blender --background --python scripts/blender_render_plant.py -- --gpu --mode resort_xray --samples 160 --res 1920x1080 --out output/resort_xray_gpu_v4.png
blender --background --python scripts/make_xray_reveal_video.py -- --surface output/surface_gpu_v4.png --xray output/resort_xray_gpu_v4.png --out output/resort_xray_reveal_60fps.mp4 --fps 60 --seconds 6
blender --background --python scripts/blender_render_plant.py -- --gpu --engine EEVEE --mode anim_reveal --samples 24 --frames 96 --res 1920x1080 --out output/eevee_3d_orbit_v4.mp4

# 4. Assemble final YouTube Master (Blender v4 Hook + Living CAD Core + Blender v4 Outro + Kokoro Master Audio)
python scripts/assemble_ep01_master.py \
  --cad-video output/ep01_cad_60fps.mp4 \
  --timing output/ep01_cad_60fps_timing.json \
  --surface output/surface_gpu_v4.png \
  --xray-wipe output/resort_xray_reveal_60fps.mp4 \
  --orbit-3d output/eevee_3d_orbit_v4.mp4 \
  --xray-still output/resort_xray_gpu_v4.png \
  --out output/EP01_Underground_Resort_Plant_MASTER_1080p60.mp4
```

> **Bonus — Render the 55s Derived Teaser Short in 1 Command:**
> ```bash
> python scripts/render_sim_video.py \
>   --storyboard storyboards/ep01_underground_resort_plant.json \
>   --mode short_60s \
>   --tts kokoro --voice am_michael --kokoro-speed 1.05 \
>   --resolution 1920x1080 --fps 60 \
>   --out output/ep01_short_teaser_60fps.mp4
> ```
