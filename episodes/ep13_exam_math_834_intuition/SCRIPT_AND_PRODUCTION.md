# EP #13 — Stop Memorizing 8.34: The Visual Trick Behind Every Wastewater Exam Formula

- **Series:** WaterTech Explained — Engine v4 Pilot (`EP #13`, Pillar: `exam_intuition`, Thumbnail: `T1_whiteboard_shock`)
- **Format:** Engine v4 Multi-Scene (`1920×1080 @ 60fps` Kokoro-82M `am_michael`, switching seamlessly between bright `scenes/story_stage_v4.html`, interactive `simulations/exam_math_intuition_lab.html`, and dark 6s live quiz reveals) + Companion 9:16 Vertical Short (`1080×1920 @ 60fps`)
- **Interactive Lab:** `simulations/exam_math_intuition_lab.html` (`https://ngochuy2210.github.io/watertech-explained/simulations/exam_math_intuition_lab.html`)
- **Storyboard:** `storyboards/ep13_exam_math_834_intuition.json`
- **Thumbnail:** `episodes/ep13_exam_math_834_intuition/thumbnail_ep13_v1_1280x720.jpg`

---

## 1. Scientific Backbone & Exam Verification (ABC / WEF / Metcalf & Eddy)

- **Pounds Formula Derivation:** `1 US gallon water = 8.34 lbs`, `1 MGD = 1,000,000 gal/day`, `1 mg/L ≈ 1 ppm = 1 / 1,000,000` → the two `1,000,000` factors cancel exactly → `lbs/day = Flow (MGD) × Conc (mg/L) × 8.34`.
  - **Metric SI equivalent:** `kg/day = Flow (m³/d) × Conc (mg/L) ÷ 1,000` (`1 m³ = 1,000 kg`).
- **Chemical Purity / Strength Trap:** `12.5%` liquid NaOCl is `87.5%` water → `lbs liquid = lbs pure ÷ 0.125` (e.g., `83.4 ÷ 0.125 = 667.2 lbs/day` liquid bleach).
- **Hydraulic Constants (`7.48` & `2.31`):**
  - `1 ft³ = 7.48 US gallons` (`DT = V / Q`; `35%` settled sludge blanket in a `30-min` chlorine contact tank cuts effective contact time to `19.5 min`).
  - `1 ft³ water = 62.4 lbs ÷ 144 in² = 0.433 PSI/ft` → `1 / 0.433 = 2.31 ft/PSI` (`10.2 m ≈ 1 bar` metric).
- **F/M & MCRT:** Both reuse the Pounds Formula twice (`F/M = lbs BOD/d ÷ lbs MLVSS`; `MCRT = lbs MLSS in system ÷ lbs wasted/d`).
- **Time Conversion Trap:** `1,440 min/day` (`350 gpm × 1,440 ÷ 1,000,000 = 0.504 MGD`).

---

## 2. YouTube Packaging

- **Primary Title:** `Stop Memorizing 8.34: The Visual Trick Behind Every Wastewater Exam Formula`
- **Alt Title (A/B Test):** `Why 70% of Wastewater Operator Exam Math Is Literally ONE Picture (8.34 Explained)`
- **Pinned Comment Prompt:** *"Which wastewater or water operator exam formula (Grade 1–4 or FE) tripped you up the most? Drop it below and we'll build a visual mental model for it — plus practice all 3 calculators free in the interactive lab linked above!"*
