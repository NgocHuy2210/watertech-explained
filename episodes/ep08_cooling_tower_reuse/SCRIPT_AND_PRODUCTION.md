# EP #08 — Why "Class A" Reclaimed Water Still Destroys Data Center Cooling Towers

- **Series:** Season 2 Opener · Living CAD 60fps Interactive Engineering Deep Dive
- **Interactive Web Lab:** `https://ngochuy2210.github.io/watertech-explained/simulations/cooling_tower_reuse_lab.html`
- **Storyboard:** [`storyboards/ep08_cooling_tower_reuse.json`](../../storyboards/ep08_cooling_tower_reuse.json)
- **Simulation:** [`simulations/cooling_tower_reuse_lab.html`](../../simulations/cooling_tower_reuse_lab.html)
- **Thumbnail:** [`thumbnail_ep08_v1_1280x720.jpg`](thumbnail_ep08_v1_1280x720.jpg)

## Title Options (CTR Tested for US/EU Engineering & Data Center Audience)
1. **Primary:** `Why "Class A" Reclaimed Water Destroys Data Center Cooling Towers (UF vs. Split RO)`
2. **Alt B:** `Class A Water (<2 NTU) Still Scales Chillers! Data Center Cooling Reuse Explained`

## Engineering Basis (Public Standard Benchmarks)
- **As-Built Compact Reuse Plant (500 m³/d):** Anoxic + 4-stage MBBR → Secondary Clarifier → 2× Pressurized Sand Filters (no water-line coagulation) → Ca(OCl)₂ Disinfection → Class A irrigation effluent.
- **Typical Influent Basis:** TDS ~650 mg/L, Hardness ~180 mg/L CaCO₃, Silica ~35 mg/L SiO₂, PO₄-P ~7.5–10 mg/L; NH₃/NH₄⁺ already nitrified low by Anoxic + MBBR.
- **Cooling Tower Recirculating Ceiling:** ~150 mg/L SiO₂ (at 25 mg/L makeup silica → ~6 COC max; reclaimed projects typically operate at 3–5 COC), plus Ca₃(PO₄)₂ scaling risk.
- **Upgrade Path:** Tap side-stream AFTER sand filters and BEFORE Ca(OCl)₂ → Inline coagulant P-trim (<1 mg/L PO₄-P) + UF (0.02 μm, SDI < 3) → Split-Stream RO (50–70% RO + UF blend) OR Na⁺ IX / NF if source silica < 20 mg/L.
- **Critical Schedule Path:** Permitted disposal route for 15–25% RO reject (concentrate) + tower blowdown.

## Render Commands (GitHub Actions `render_sim.yml`)
- **Full Episode (1080p60 · Kokoro-82M):** `sim_name=ep08_cooling_tower_reuse`, `mode=full_episode`, `resolution=1920x1080`, `fps=60`, `tts=kokoro`, `voice=am_michael`
- **Vertical Short v2 (9:16 60fps · Kokoro-82M):** `sim_name=ep08_cooling_tower_reuse`, `mode=short_60s`, `resolution=1080x1920`, `fps=60`, `tts=kokoro`, `voice=am_michael`
