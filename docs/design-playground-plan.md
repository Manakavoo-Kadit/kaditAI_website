# KADIT.ai — Phase D Design Playground Plan (Phase C)

> **Purpose:** Let you visually inspect, compare, and select **actual working reusable components, 3D motifs, typography pairings, transitions, and 2 composed page-level concepts** *before* any production pages are built.
> **Isolation Rule:** Everything lives strictly under `frontend/src/app/playground/` and is excluded/removed before Phase I release.

---

## 1. Playground Shell & Interactive Variant Bar

Every playground route shares `playground/layout.tsx` featuring a compact, unobtrusive top/bottom inspection bar:
- Route navigation across all isolated labs & both composed concepts.
- Live **Typography switcher** (`Instrument Sans + IBM Plex Mono` ↔ `Geist + Geist Mono`).
- Live **Surface Polarity** toggle (`Dark Obsidian` ↔ `Light Alabaster`) where relevant.
- Live **Simulated Reduced-Motion / Fallback toggle** (forces static poster & instant reveals even if your OS doesn't have reduced-motion enabled!).
- Viewport badge showing current width (`1440px` / `768px` / `390px` quick test target).

---

## 2. Isolated Preview Routes

| Route | What You Can Inspect & Compare | Variants Included |
|---|---|---|
| `/playground` | Overview index with links, status, license tags, and quick checklist to record selections | Links to all labs + Concept A & B |
| `/playground/typography` | Real KADIT copy (*Opening statement*, *Identity reveal*, *Explore. Engineer. Solve.*, 1 capability + 1 simulation description) in both pairings | Side-by-side or instant toggle: **Instrument Sans + IBM Plex Mono** vs. **Geist + Geist Mono** |
| `/playground/scenes` | Actual interactive 3D scenes inside Lusion-style rounded dark stage + static poster & mobile fallback | **1.** Three-Slab Glass Prism (`MeshTransmissionMaterial` + `Lightformer`) · **2.** Bas-Relief Stone Surface (`brushed_concrete_04` CC0 + directional light) · **3.** Shader Field (`Silk` / `Prism`) · **4.** Static WebP Poster Fallback |
| `/playground/transitions` | Dark-to-light polarity shift and editorial reveal pacing without scroll-hijacking | Framed obsidian stage → alabaster seam (`Motion` clip/opacity shift + subtle grain) + `TextEffect` vs `TextReveal` |
| `/playground/navigation` | Full-screen editorial navigation overlay restyled on `shadcn/ui` `Sheet` | Variant 1: Lusion-inspired 3-card stacked overlay (routes, quick challenge note, dark `Experience AI ↗` card) · Variant 2: Expansive full-bleed typographic editorial index · Auto-inverting header bar demo over dark & light bands |
| `/playground/atlas` | 9 AI Possibilities exploration (avoiding generic card grids!) | Variant A: Numbered architectural index (`01–09`) + `MorphingDialog` · Variant B: Spatial `OrbitingCircles` explorer with click/keyboard detail panel & list fallback |
| `/playground/applications` | Business storytelling & before/after workflow contrast | Sticky dual-pane editorial sequence (`Explore` challenge left, dark framed illustrative diagram right) + `react-compare-slider` (`Manual fragmented` vs `AI-assisted with human review`) |
| `/playground/demos` | One complete interactive simulation lab + shared shell aesthetics | **Agent Workflow** with Magic UI `AnimatedBeam` + clickable step nodes + Approve/Reject human gate (+ mobile vertical stepper), alongside mini previews of `prompt-kit` chat bubble & HTML/SVG invoice overlay |
| `/playground/fallbacks` | Explicit verification screen for reduced-motion, WebGL-off/context-lost, and 390px mobile layout | Forced fallback states for 3D stage, static beams, static capability list, and accessible keyboard focus rings |

---

## 3. Two Composed Page-Level Design Concepts

To avoid judging disconnected widgets in a vacuum, the playground includes **two complete, scrollable mini-editorial compositions** combining real KADIT copy (Opening statement → Identity reveal → *Explore. Engineer. Solve.* → 3 sample AI Possibilities → 1 Business Application → 1 compact Agent Simulation invitation → Footer):

### Concept A — *Refractive Precision* (`/playground/concepts/concept-a`)
- **Surface Polarity:** Crisp warm alabaster outer margin framing a bold **rounded dark obsidian 3D stage** (Lusion-inspired tension) with hairline `+` registration ticks.
- **3D Motif:** **Three-Slab Glass Prism** representing *Explore · Engineer · Solve*, softly refracting cool mineral glacier-slate highlights (`#8BAEC4`).
- **Typography:** **Instrument Sans + IBM Plex Mono** (warmer architectural industrial neo-grotesk + classic engineering monospace).
- **Navigation:** Top bar with adaptive ink + **3-card stacked `Sheet` editorial overlay**.
- **AI Possibilities Sample:** Numbered editorial index (`01`–`09`) opening `MorphingDialog`.
- **Motion Feel:** Calm, weighty deceleration (`[0.22, 1, 0.36, 1]`), subtle `TextEffect` line reveals, native scroll.

### Concept B — *Monolithic Relief* (`/playground/concepts/concept-b`)
- **Surface Polarity:** Full-bleed **dark obsidian opening band** seamlessly transitioning via a calm tonal seam into full-bleed **warm plaster alabaster reading bands** (Immersive Garden spatial serenity).
- **3D Motif:** **Bas-Relief Stone Surface** lit by slowly grazing directional studio light (CC0 `brushed_concrete_04` texture, ultra-low GPU load), transitioning past subtle Shader Field accent seam.
- **Typography:** **Geist + Geist Mono** (sharper Swiss software-engineering precision).
- **Navigation:** Ultra-quiet perimeter header + **full-bleed typographic overlay index**.
- **AI Possibilities Sample:** **Spatial `OrbitingCircles` capability explorer** with centered thesis & instant keyboard list toggle.
- **Motion Feel:** Crisp minimal `TextReveal` scroll progression, subtle `InView` fade lifts.

> **Decision Output from Phase D:** You can pick **Concept A**, **Concept B**, or a deliberate mix (e.g., *Concept A's framed Three-Slab Prism + 3-card menu + Concept B's Geist typography*). We lock one coherent system before starting Phase E!

---

## 4. Phase D Review Protocol (`/chrome-devtools`)

After building the playground, inspect **every** preview route and both concepts at:
- Desktop: `1440×900`
- Tablet: `768×1024`
- Mobile: `390×844`

Verify:
1. Console errors & WebGL warnings = 0.
2. Keyboard navigation through overlay menu, `MorphingDialog`, `OrbitingCircles` fallback, `react-compare-slider`, and Agent Workflow approve/reject.
3. Forced reduced-motion & WebGL-off fallback renders clean poster instantly.
4. FPS / smoothness feels calm and lag-free on both 3D motifs.
5. Document preview URLs, exact component versions, screenshots, and selection notes in `docs/playground-review.md`.
