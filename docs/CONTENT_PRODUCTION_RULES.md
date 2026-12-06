# WaterTech Explained — Binding Content Production Rules (`v2.0 · Engine v4 Anti-Template Standard`)

> **Status:** MANDATORY PRODUCTION CONSTITUTION (Effective `2026-12-06` for all episodes from `EP #13` onward, plus calendar interleaving of existing `EP #08–#12`).
> **Applies to:** All AI agents, scripts, storyboards, thumbnails, Shorts, and Carousels targeting `@WaterTechExplained` (`YouTube`, `LinkedIn`, `Instagram`, `Reddit`, `GitHub Pages`).

---

## 1. Core Editorial Philosophy (Zero Wasted Seconds · Zero Professor Lectures)

1. **Textbooks Are Our Scientific Backbone — NEVER Our Tone of Voice:**
   - Digitized textbooks (`Metcalf & Eddy`, `WEF MOP`, `EPA Manuals`, Trần Đức Hạ, Lâm Minh Triết, Hoàng Huệ, Nguyễn Việt Anh, EPANET hydraulics) exist strictly to **guarantee scientific accuracy and prevent made-up claims**.
   - **NEVER lecture the viewer like a university textbook chapter** (*"Today we will study the 5 design parameters of..."*). Talk *with* the viewer like a sharp senior colleague explaining a counter-intuitive puzzle, a real site headache, or a clever mental shortcut over coffee.
2. **The 30-Second Value Test:**
   - Every 30–60 seconds of video MUST deliver a concrete payoff: a visual **"aha!" intuition**, a **real-world trade-off**, a **diagnostic reveal**, or an **exam/field shortcut** that saves time, money, or prevents a mistake.
   - If a paragraph only repeats definitions or pads runtime toward 10 minutes, **CUT IT**.
3. **Natural Runtime Rule (NO Artificial Padding):**
   - **Exam Intuition / Everyday Mystery:** `5:30 – 8:30` (tight, high-retention, zero filler).
   - **Real Project Dossier / Disaster Forensics:** `8:30 – 12:30` (only when the real case timeline & data genuinely earn the length).
   - Never stretch a 6-minute explanation into 11 minutes just to chase mid-roll ads — collapsed AVD kills YouTube recommendations.

---

## 2. Mandatory 4-Pillar Content Rotation (STRICT Anti-Repetition Rule)

**HARD RULE:** Never publish two consecutive Long-Form episodes from the same Pillar! Rotate deliberately across all 4 Pillars so both viewers and human YouTube YPP reviewers experience a rich, varied engineering channel:

| Pillar Code | Format Name | Target Share | Viewer Hook & Purpose | Benchmark Style |
| :--- | :--- | :---: | :--- | :--- |
| **`exam_intuition`** | **Visual Exam & Formula Intuition** | **30%** | Turns dreaded, dry operator/FE exam math & concepts (`8.34 lbs/gal`, `F/M vs. MCRT`, `C1V1=C2V2`, `CT Disinfection`, `Pump Head & 2.31 ft/PSI`, `SVI & Clarifier Quiz`) into unforgettable visual mental models + interactive 10s quiz reveals. Directly serves high-intent learners (`r/Wastewater`, ABC Grade 1–4, FE Civil/Env). | *3Blue1Brown* + *American Water College* |
| **`real_project_dossier`** | **Anonymized Real-Project Case File** | **25%** | Mined from real practicing engineering dossiers (actual footprints, basement height traps, BOQ/CAPEX cost splits, real lab effluent anomalies, commissioning fixes — **100% anonymized!**). Delivers authentic field wisdom NO AI-only channel can replicate. | *Senior Engineer Field Debrief* |
| **`failure_mystery`** | **Real-World Forensics & Everyday Mystery** | **25%** | Starts from a named historical water failure, mega-project, or everyday urban oddity (*London 130-Ton Fatberg*, *Flint Corrosion Chemistry*, *Chicago River Reversal*, *Tokyo G-Cans*, *Why Water Towers Stand on Stilts*, *Flushable Wipes Ragging*). Drives broad curiosity & high CTR. | *Practical Engineering* + *Veritasium* |
| **`process_lab`** | **Deep Unit-Process Interactive Lab** | **20%** | Deep mechanical/biological process simulator (`EP #08–#12` style). **STRICTLY CAPPED at 1 out of every 4 uploads** (spaced between Pillars 1–3, NEVER back-to-back!). | *WaterTech Living CAD Signature* |

> **Calendar Re-Balancing Rule for Existing `EP #08–#12`:** Because `EP #08–#12` are all `process_lab` episodes already scheduled (`07/02/2027 – 19/03/2027`), new `EP #13+` episodes from `exam_intuition`, `real_project_dossier`, and `failure_mystery` MUST be interleaved *ahead* of or *between* them so the public channel feed NEVER shows 5 identical `process_lab` uploads in a row.

---

## 3. `Engine v4` Multi-Scene Visual Standard (Death to the 11-Minute Single Canvas!)

**HARD RULE:** No Long-Form episode from `EP #13` onward may remain locked inside one single dark-navy 2D HTML5 canvas for the entire video!

1. **Multi-Scene Mixing (`>= 2` Distinct Visual Worlds per Episode):**
   Use `render_sim_video.py` Engine v4's per-chapter `"scene_html"` switching to change visual composition every `25–50 seconds`:
   - **`scenes/story_stage_v4.html` (`stage_mode: "exam_intuition"`)** — Clean 3Blue1Brown-style visual derivation stage (physical blocks, animated balance scales, glowing formula-to-object morphs, live 10s exam countdowns).
   - **`scenes/story_stage_v4.html` (`stage_mode: "photo_callout"`)** — Verified Public Domain / Wikimedia CC photos, maps, or custom 3D cutaways (`blender/` or clean technical illustrations) with smooth Ken Burns zoom + animated callout arrows & location/date lower-thirds. *(Always tick AI disclosure ONLY if photorealistic AI imagery is used; prefer real CC0/PD photos or clearly stylized CAD/3D!)*
   - **`scenes/story_stage_v4.html` (`stage_mode: "dossier_case"`)** — Clean anonymized engineering dossier layout (blueprint constraint cards, real anonymized CAPEX/OPEX bar charts, lab spec vs. actual comparison tables).
   - **`scenes/story_stage_v4.html` (`stage_mode: "forensic_quiz"`)** — Branching operator troubleshooting tree / symptom-to-root-cause reveal (*"What valve do you touch FIRST?"*).
   - **`simulations/*_lab.html` (`live_sim`)** — Reserve our 2D interactive Living CAD physics simulator for the **2–3 climax physics-proof chapters**, where dynamic particle/fluid motion genuinely proves the point!
2. **Audio Pacing & Breath (`lead_sec` / `pause_after`):**
   - Never run 1,300 words as one flat wall of speech.
   - Use tight `0.20s` cuts for punchy hooks and deliberate `0.85–1.50s` pauses after quiz questions or plot twists so viewers actually have a beat to think!

---

## 4. Thumbnail & Title Anti-Template Matrix (YPP `Inauthentic Content` Shield)

Per YouTube's July 2025 / July 2026 `Inauthentic Content` policy (`support.google.com/youtube/answer/1311392`), reviewers inspect the **newest 5–10 thumbnails and titles side-by-side**.

1. **Rotate 4 Distinct Thumbnail Archetypes (NEVER 2 identical layouts in a row):**
   - `T1 — Whiteboard / Formula Shock:` Bright/high-contrast clean paper or dark chalkboard showing 1 giant iconic number/diagram (e.g., `8.34` on a 1-gallon water jug balancing a scale) — zero clutter!
   - `T2 — Real-World Photo / Map + Bold Arrow:` High-contrast real/CC0 photo or satellite map with 1 bold red/yellow engineering callout arrow + 2–3 words max.
   - `T3 — Anonymized Field Blueprint / Dilemma:` Isometric architectural/civil constraint cutaway (e.g., basement ceiling clearance clash, cost-bar shock) with crisp light-blueprint or daylight contrast.
   - `T4 — Dark-Navy Cutaway Split:` Reserved ONLY for `process_lab` episodes (`<= 25%` of feed!).
2. **Title Variety Rule:**
   - Ban repeating `"Why [X] ... ([Y] Explained)"` on back-to-back uploads.
   - Alternate between:
     - **Quiz / Challenge:** *"Your Clarifier Is Rising — What Do You Turn FIRST? (Grade 2 Exam Trap)"*
     - **Intuition Hack:** *"Stop Memorizing 8.34: The 60-Second Mental Model for Every Wastewater Math Formula"*
     - **Real-Project Constraint:** *"How We Fit a 450 m³/d Treatment Plant Under a 7-Story Building (Real Design Trade-Offs)"*
     - **Forensic Story:** *"The 130-Ton Concrete-Hard Fatberg That Nearly Broke London's Sewers"*

---

## 5. Strict Real-Project Dossier Anonymization Protocol (NON-NEGOTIABLE)

Real engineering project files (drawings, technical memos, BOQs, lab reports) are a massive differentiation asset — **ONLY when 100% sanitized**:

1. **NEVER include** client/owner names, developer brands, factory names, project codes, contract numbers, street addresses, ward/district/city identifiers, GPS coordinates, or author/stamp signatures in any public script, JSON, image, or commit.
2. **NEVER upload** raw `.dwg`, `.pdf`, `.docx`, `.xlsx`, or cropped screenshots of original project drawings/BOQs into `watertech-explained`. Redraw every schematic and chart from scratch as clean generic engineering diagrams.
3. **Generalize Identifying Specs:** Refer only to generic facility classes (e.g., *"a 450 m³/day basement residential plant"*, *"a 1,000 m³/day industrial park WWTP"*, *"a coastal tourist complex"*) and express costs in normalized ratios (`% of CAPEX`, `USD/m³`, `kWh/m³`) rather than traceable vendor quotes.
4. **Mandatory Confidentiality Gate:** Every dossier-derived episode MUST pass `production_harness.py qa` (including `.confidential_terms.txt` scan) before rendering or pushing to GitHub.

---

## 6. Storyboard Metadata & Automated Enforcement

Every new Long-Form storyboard (`storyboards/ep13_*.json` onward) MUST declare these top-level fields so `production_harness.py audit-ypp` automatically enforces diversity:

```json
{
  "pillar_archetype": "exam_intuition | real_project_dossier | failure_mystery | process_lab",
  "thumbnail_style": "T1_whiteboard_shock | T2_photo_map_arrow | T3_dossier_blueprint | T4_navy_cutaway",
  "engine_version": "v4_multiscene",
  "sources_backbone": ["Metcalf & Eddy 5th Ed", "ABC Operator Formula Sheet"],
  "sim_file": "scenes/story_stage_v4.html"
}
```
