# YouTube 2026–2027 YPP & AI Policy Compliance Standard (`@WaterTechExplained`)

> **Official Sources Verified (2026-12-02):**
> - YouTube Channel Monetization Policies (`Inauthentic / Generic or Repetitive Content` & `Reused Content`): `https://support.google.com/youtube/answer/1311392`
> - Disclosing Altered or Synthetic (GenAI) Content: `https://support.google.com/youtube/answer/14328491`
> - Changes to the YouTube Partner Program (Effective Feb 1, 2027): `https://support.google.com/youtube/answer/12843009`
> - YPP Overview & Eligibility: `https://support.google.com/youtube/answer/72851`

---

## 1. Official 2026–2027 YPP Entry Thresholds (CRITICAL UPDATE!)

YouTube officially announced (Aug 10, 2026) the first major YPP threshold increase since 2018, taking effect **February 1, 2027**:

| Tier | Until Jan 31, 2027 | Starting Feb 1, 2027 (New Applicants) | Unlocks |
| :--- | :--- | :--- | :--- |
| **Expanded YPP (Fan Funding)** | **500 subs** + **3,000h** long-form (365d) *or* 3M Shorts (90d) | **UNCHANGED** (`500 subs` + `3,000h` or `3M` Shorts) | Memberships, Supers, Shopping |
| **Full YPP (AdSense + Premium)** | **1,000 subs** + **4,000h** long-form (365d) *or* 10M Shorts (90d) | **1,000 subs** + **8,000h** long-form (365d) *or* **20M** Shorts (90d) | Watch Page Ads & YouTube Premium |

**Key Rules Confirmed by YouTube Help:**
1. **Shorts watch hours do NOT count toward the 4,000h / 8,000h long-form bar.** Only **public long-form videos** in the rolling last 365 days count (private, unlisted, deleted, and ad-campaign hours do NOT count).
2. **Long-Form > Shorts for stable monetization:** Starting Feb 1, 2027, earning from the Shorts ad pool requires maintaining **10M qualified Shorts views every rolling 90 days**, whereas **Long-Form Watch Page AdSense has NO Shorts floor** (only active-channel threshold: `>= 1,000 watch hours / year`).
3. **Strategic Implication for `@WaterTechExplained`:** Our Long-Form Engineering Flagship strategy (`8–12 min` high-AVD episodes, 2–3/month) is **100% the right architecture** under the 2027 rules. Shorts exist strictly as discovery funnels driving viewers to Long-Form episodes + Web Lab.

---

## 2. What Human YPP Reviewers Actually Inspect

Per `support.google.com/youtube/answer/1311392`, YouTube reviews the **entire channel as a whole**, focusing on 6 areas:
1. **Main theme** (Chủ đề chính của kênh)
2. **Most viewed videos** (Các video nhiều lượt xem nhất)
3. **Newest videos** (Các video mới đăng gần nhất)
4. **Biggest proportion of watch time** (Các video chiếm tỷ trọng giờ xem lớn nhất)
5. **Video metadata** (Titles, thumbnails, descriptions)
6. **Channel's "About" section** (Phần Giới thiệu kênh)

> **Action Rule:** Before applying for YPP, verify that our **top watch-time videos**, **newest 10 uploads**, and **Channel About section** all showcase 100% original animated engineering simulations, custom 3D Blender models, and transparent production notes explaining *how* each video is built.

---

## 3. Compliance Against `Inauthentic / Generic or Repetitive Content`

YouTube **DOES allow** faceless channels and AI-assisted workflows (`Kokoro-82M` narration, AI research/scripting). What YouTube **BLOCKS** from monetization:

### Strictly Banned Patterns (NEVER Produce)
- ❌ **Static image slideshows / Ken Burns 4-image reels** with minimal narrative *(Note: legacy batch-1 Shorts `#13` & `#14` are retired — NEVER publish static-image slideshows again!)*
- ❌ **Generic clickbait listicles** (*"Top 5..."*, *"6 Ways..."*, *"5 Reasons..."*) that feel interchangeable across uploads.
- ❌ **Templated mass production** where 10 consecutive videos share the exact same visual layout/storyline with only swapped keywords.
- ❌ **Reused / scraped footage** from other channels or stock compilations without substantive original engineering commentary and custom visual transformation.
- ❌ **AI personas pretending to be a real human expert** giving health, legal, financial, or political advice.

### Mandatory Standards for `@WaterTechExplained` (PASS Guarantee)
- ✅ **100% Custom Animated Visuals:** Every Long-Form episode & Short uses a dedicated, original HTML5 interactive engineering simulator (`simulations/*.html`) and/or custom Blender 3D cutaway model (`blender/`), rendered at `60fps`.
- ✅ **Pass the "Same-Video Test":** Across the last 10 uploads, no two consecutive Shorts/Episodes may look interchangeable if their titles are swapped — vary simulators, tank geometries, physics diagrams, and camera framing.
- ✅ **Real Engineering Substance:** Every script includes verified hydraulic/biological design constants (`0.3 m/s`, `SVI`, `F/M`, `BOD:N:P = 100:5:1`, `7.14 mg CaCO3/mg NH4-N`, etc.) written from a practicing wastewater engineer's perspective.
- ✅ **Transparent Production Provenance:** Every Long-Form video description and the Channel "About" section explicitly states:
  > *"Written and engineered by a practicing wastewater treatment engineer. Every animation is built from scratch using custom open-source HTML5 engineering simulators & Blender 3D models — explore the live interactive simulators yourself at https://ngochuy2210.github.io/watertech-explained/"*
- ✅ **Human Engineering Touch (Month 2+ Upgrade):** Include brief real-engineer touches in flagship episodes (e.g., interactive slider walkthroughs recorded live in Web Lab, engineering hand-calculations/whiteboard overlays, or sanitized field observations) so human reviewers confirm authenticity within the first 10 seconds.

---

## 4. Official AI Disclosure Decision Matrix (`answer/14328491`)

| Asset Type Used in Video | Require Studio `Altered / Synthetic Content = Yes`? | Why (Per Official YouTube Help) |
| :--- | :---: | :--- |
| Custom 2D HTML5 engineering simulators (`simulations/*.html`) | **NO** | Clearly animated schematic/simulation, not realistic footage of real people/events. |
| Custom 3D Blender cutaway models (`blender/`) | **NO** | Clearly 3D CAD/architectural visualization. |
| `Kokoro-82M` / TTS narration (synthetic voice NOT cloning a real person) | **NO** | Plain narration voice not imitating a real identifiable person does not require disclosure. |
| AI-assisted scripting, titles, captions, or clearly stylized cutaway thumbnails | **NO** | Production assistance / stylized graphics do not require disclosure. |
| **Photorealistic AI video/images depicting real-looking places, disasters, or people** | **YES (Mandatory!)** | Could be mistaken for real camera footage. Tick `AI use = Yes` in YouTube Studio! |
| **AI-generated music as the main focus of a video** | **YES (Mandatory!)** | Explicitly required by `answer/14328491`. *(Use royalty-free / YouTube Audio Library or silent engineering SFX instead!)* |

> **Note:** Disclosing realistic AI (`Yes`) does **NOT** reduce reach or block monetization, whereas hiding realistic AI can trigger manual labels or YPP suspension.

---

## 5. Pre-YPP Application & 21-Day Appeal Readiness Kit

1. **Before Clicking "Apply" in YouTube Studio (`Earn`):**
   - Enable **2-Step Verification**, **Advanced Features**, and zero active Community Guidelines strikes.
   - Run `python3 scripts/production_harness.py audit-ypp` to verify visual diversity & zero banned listicle/slideshow patterns.
   - Audit Channel **About** section + top 5 watch-time videos' descriptions for clear original-production provenance & Web Lab links.
   - Ensure no legacy static-slideshow video dominates top channel watch time (if an old slideshow Short ever represents a disproportionate share, make sure flagship Long-Form episodes clearly lead channel watch time).
2. **If Ever False-Flagged (21-Day Video Appeal Protocol):**
   - **NEVER delete videos** before appealing (deleting drops watch hours and breaks appeal review).
   - Record a concise **2–3 minute English screen-recording appeal video** showing:
     1. Your live VS Code workspace (`watertech-explained/simulations/`, `storyboards/`, `blender/`),
     2. Opening and interacting with your own HTML5 Web Lab simulator in a browser,
     3. Opening your Blender `.blend` 3D cutaway project and timeline assembly script,
     4. Showing your original engineering calculation notes & explaining your voiceover/editing workflow clearly.
