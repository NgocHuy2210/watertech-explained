# WaterTech Explained — Interactive Engineering Simulations

> Real-time 60fps interactive process simulations & deterministic video rendering studio for **[@WaterTechExplained](https://www.youtube.com/@WaterTechExplained)**.

## Interactive Labs (Live on GitHub Pages)

Try the physics simulations directly in your browser — adjust aeration, sludge residence time, and shock loads in real time:

- **[Activated Sludge & Secondary Clarifier Ecosystem](https://ngochuy2210.github.io/watertech-explained/simulations/aerotank_ecosystem.html)** — Explore why wastewater treatment plants fail via *Filamentous Bulking*, *Denitrification Rising Sludge ($N_2$)*, and *Organic Shock Loads*.

## Architecture

Each interactive HTML5 simulation serves **two purposes from a single codebase**:

1. **Interactive Web Explainer:** Hosted live on GitHub Pages so viewers can test engineering parameters themselves directly from YouTube video descriptions.
2. **Broadcast 1080p 60fps Video Pipeline:** Automated via [`.github/workflows/render_sim.yml`](.github/workflows/render_sim.yml) using deterministic virtual-time stepping (`window.__SIM__.step(1/60)`), Playwright Chromium capture, `edge-tts` narration, and `ffmpeg` encoding — zero dropped frames.

## Repository Structure

```text
simulations/     # Standalone 60fps HTML5 Canvas simulations (interactive + ?capture=1 broadcast mode)
storyboards/     # Chapter narrations, captions, and parameter transitions (JSON)
scripts/         # Deterministic Playwright + edge-tts + FFmpeg renderer
.github/workflows/render_sim.yml
```
