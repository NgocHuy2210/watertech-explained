# Master Plan — `@WaterTechExplained` (Season 1)

> **Status:** LOCKED (2026-11-28)
> **Cadence:** 1 Long-Form Episode (6–8 min) every **2 weeks** + 2–3 derived vertical Shorts/Reels
> **Primary Audience:** Global English-speaking environmental/civil/chemical engineering students & junior engineers (0–3 yrs)
> **Distribution Stack:** YouTube (`@WaterTechExplained`) + Interactive Web Labs (GitHub Pages) + LinkedIn + Instagram Reels + Facebook/TikTok (`node5` 1-tap studio bot)

---

## 1. Strategic Positioning & Unfair Advantage

- **Focus Discipline:** Go deep strictly on **Water & Wastewater Engineering** on `@WaterTechExplained` through all of Season 1. Do NOT split into Air / Solid Waste or multi-language channels until Gate 2 passes.
- **3-Layer Visual Signature (*Practical Engineering × Jared Owen*):**
  1. **`0:00 – 0:45` Hook & Photorealistic X-Ray Reveal (Laptop GPU · Blender 5.3 OPTIX/EEVEE):** Realistic surface landscape → 60fps X-Ray Scanner Wipe & 3D orbit revealing the hidden underground infrastructure.
  2. **`0:45 – 5:00` Living CAD & 60fps Physics (GitHub Actions Public · Engine v3 + v2):** Synchronized Plan + Cross-Section A–A + smooth 2D/3D camera pan/zoom (`2.2×`) showing exact baffles, `-3.0m` openings, `30°` hoppers, diffusers, and failure modes.
  3. **`5:00 – 7:00` Field Engineering Reality & Cost Trade-offs (100% Anonymized):** Generalized real-world lessons (power bill %, 10% O₂ transfer, N+1 redundancy, odor control) + CTA to the interactive GitHub Pages Web Lab.
- **Voice Strategy (LOCKED):**
  - **Long-Form (6–8 min):** **`Kokoro-82M`** (`am_michael` @ `1.02×`, Apache 2.0, Commercial OK, \$0/mo, broadcast `-16 LUFS` mastering via `scripts/synth_kokoro_narration.py` — runs on Laptop GPU or `kokoro-onnx` on GitHub Actions).
  - **Shorts / Reels:** `Kokoro-82M` (consistent channel voice) or `edge-tts` (`en-US-ChristopherNeural`) fallback.

---

## 2. Season 1 Curriculum (8 Progressive Long-Form Episodes)

| Ep | Module | Global English Title | Technical Focus & CAD Details | Tool Readiness |
| :---: | :--- | :--- | :--- | :---: |
| **EP #01** | **Flagship Launch** | *How a 5-Star Beach Resort Hides a 500,000-Liter Sewage Plant Underground* | `605 m²` monolithic plant, Blender v4 surface→X-ray reveal, Plan + Section A–A, 2-stage odor scrubber | ~85% ready |
| **EP #02** | **Core Biology** | *Why Wastewater Plants Suddenly Fail Overnight: Bulking vs. Rising Sludge* | DO, SVI > 200 filamentous bulking, anoxic clarifier `N₂` rising sludge, DO vs. blower power curve | ~90% ready |
| **EP #03** | **Pre-Treatment** | *Why Every Sewage Plant Starts With a Concrete Maze (Grease, Grit & -3.0m Baffles)* | FOG grease trap, 3-chamber anaerobic passive BOD cut, submerged `-3.0m` wall slots | Engine v3 CAD |
| **EP #04** | **Hydraulics** | *Why Sewage Plants Don't Flood at 7 PM: Inside Equalization Tanks* | 2× evening shower surge (`Qmax` vs `Qavg`), `14h` HRT, serpentine baffles, coarse air mixing | Engine v3 CAD |
| **EP #05** | **Energy & Aeration** | *The 10% Physics Tax Behind Every Wastewater Electricity Bill* | `~10%` diffuser transfer, >60% O₂ used for ammonia nitrification (`NH₄⁺ → NO₃⁻`), `2+1` blower sizing | Engine v2 + v3 |
| **EP #06** | **Compact Biofilm** | *How Plastic Chips Shrink a Treatment Plant by 60% (MBBR Explained)* | K1 biofilm carriers, 4-stage plug-flow MBBR + backup cell, drilled `D10` screens on `D200` tees | Engine v3 CAD + 3D |
| **EP #07** | **Separation** | *Why Settling Tanks Have 30° Concrete Cones (Clarifiers vs. MBR Membranes)* | `< 0.5 m/h` overflow rate, `30°` hopper, RAS recycle loop vs. `0.04 μm` hollow-fiber MBR | Add MBR module |
| **EP #08** | **Odor & Reuse** | *How Modern Plants Erase Sewage Smell & Make Class-A Reuse Water* | Negative-pressure bio+chemical odor scrubber, sand filtration, Chlorine vs. Ozone vs. UV | Add Scrubber + UV |

---

## 3. 90-Day Validation Roadmap & Monetization Stack

### Stage 1 (Weeks 1–4): Infrastructure Wiring + 2 Pilot Episodes
1. Connect **LinkedIn API** & **Instagram Reels API** on `node5` (parallel 1-tap studio distribution alongside YouTube, Facebook, TikTok).
2. Publish **EP #01** & **EP #02** (2-week cadence) + 4–6 derived vertical Shorts/Reels + share interactive GitHub Pages Web Labs organically on Reddit (`r/engineering`, `r/environmental_engineering`) and LinkedIn.
3. **Gate 1 Validation Targets:** Average View Duration (`AVD`) **> 40%**, Thumbnail `CTR` **> 4%**, authentic student/engineer engagement. Tune intro hooks & thumbnails if below threshold before scaling.

### Stage 2 (Weeks 5–12): Season 1 Delivery (EP #03 – EP #06)
- Maintain **1 Long-Form every 2 weeks** + 2–3 Shorts/Reels per episode + LinkedIn engineering breakdown posts linking to live Web Labs.
- Target: Cross **1,000 subscribers** and build compounding search/suggested watch hours.

### Stage 3 (Weeks 13–16): Multi-Stream Monetization & Scaling Decision
1. **YouTube Partner Program (Long-Form AdSense):** Engineering/Education tier (\$6–\$14 RPM for US/EU/AU traffic after 1,000 subs + 4,000 watch hours).
2. **Digital Product for Students & Junior Engineers (Pre-AdSense Revenue):** Package *"Interactive Wastewater Plant Blueprint & Cheat-Sheet Pack"* (\$19–\$39 on Gumroad/LemonSqueezy) linked directly inside GitHub Pages Web Labs & YouTube descriptions.
3. **B2B Sponsorships (at 5k–10k+ subs):** Equipment/instrumentation/CAD/education sponsors via LinkedIn + YouTube visibility.
4. **Gate 2 Scaling Trigger (only after ≥2 videos exceed 10,000 organic views):**
   - Multi-language dubbing (ES/DE/JP/VI) by translating JSON storyboards.
   - Vertical expansion to **Air Pollution Control** (ESP, Wet Scrubber, Cyclone, RTO) & **Solid Waste** (Waste-to-Energy, Eddy-Current Sorting) using the same modular engine.
