# KADIT.ai — Visual, 3D, Font & Material Asset Catalogue (Phase B)

> Status: **Verified licenses and exact asset/font slugs via official documentation and search.**
> Licensing rule: **Strictly CC0 / OFL / MIT / Apache-2.0 / zero paid subscriptions / zero watermarks.**

---

## 1. Signature 3D Scene & Material Candidates

### 1.1 Procedural R3F Architectural Glass-and-Light Monolith *(Recommended)*
- **Concept / Name:** Custom procedural beveled monolith (layered glass slab + brushed inner core + dark studio lightformers) built with `@react-three/fiber` + `@react-three/drei` `MeshTransmissionMaterial`.
- **Reference Docs / Demo:**
  - `MeshTransmissionMaterial`: https://drei.docs.pmnd.rs/shaders/mesh-transmission-material
  - Glass Flower R3F example: https://r3f.docs.pmnd.rs/getting-started/examples
- **Source Repo:** https://github.com/pmndrs/drei | https://github.com/pmndrs/react-three-fiber
- **Installation:** `npm install three @react-three/fiber @react-three/drei` (+ `@types/three` dev) — pin React-compatible major versions in Phase C!
- **License:** **MIT** (Three.js, R3F, Drei) — zero watermarks, zero recurring cost, full self-hosting.
- **KADIT Section:** Entry `/` dark obsidian framed 3D stage (with static high-res WebP/PNG poster render on mobile & `prefers-reduced-motion`).
- **Customization:** Tall vertical monolith or stepped architectural prism array (evoking *Explore / Engineer / Solve* layers!), cool mineral glacier-slate chromatic aberration (`0.03`), soft directional key + rim lightformers, subtle pointer parallax + scroll tilt.
- **Complexity:** Medium (1–2 focused days in playground; zero external 3D artist dependency).
- **Mobile & A11y:** Static poster fallback on low-power mobile & reduced-motion (`<canvas aria-hidden="true">`); pause render loop when scrolled off-screen (`frameloop="demand"` or IntersectionObserver).
- **Performance:** **Watch `MeshTransmissionMaterial` resolution & samples!** Keep `resolution={256}`–`512`, `samples={4}`–`8` (instead of 16), cap `dpr={[1, 1.5]}`, dispose geometries/materials cleanly.
- **Reuse Status:** **Direct reuse** of Drei's production shader + Lightformers/Environment.
- **Verification:** `VERIFIED (Official Docs / GitHub)`

### 1.2 Alternative 3D / Visual Motifs (Communicating AI Positioning)

| Alternative Motif | How It Connects to KADIT Positioning | Implementation Option | Effort / Risk |
|---|---|---|---|
| **A. Three-Slab Architectural Prism ("Explore · Engineer · Solve")** *(Recommended variation of Monolith)* | Three precision glass/obsidian planes aligning subtly as the user scrolls — physically embodies KADIT's three-part philosophy instead of a generic cube. | R3F + Drei `MeshTransmissionMaterial` + `Environment` (`Lightformer`) | Low–Med; ultra-cohesive with brand copy |
| **B. Sculptural Bas-Relief Architectural Surface** *(Inspired by Immersive Garden)* | Serene matte stone/plaster slab with subtle moving directional light revealing geometric intelligence contours — calmest luxury feel. | R3F + Drei + Poly Haven `brushed_concrete_04` PBR texture + vertex/normal lighting | Low–Med; very fast on GPU (no transmission buffer!) |
| **C. Interactive Spatial Shader Field (`Silk` / `Prism` / `Orb`)** | Flowing atmospheric monolith/field responding softly to pointer — zero heavy 3D geometry. | React Bits `Silk` / `Prism` / `Orb` (`ogl` WebGL shader) | Very Low; lightest GPU footprint, slightly less sculptural/architectural |

### 1.3 Spline Community Scenes *(Evaluated — **Not Recommended** under free-only rule)*
- **Live URL:** https://community.spline.design/
- **License:** Most community scenes are **CC BY** (attribution required even on commercial websites; cannot resell standalone assets).
- **Free-Plan Restrictions:** **Visible Spline logo/watermark on web exports and embeds.** Removing the watermark requires a paid plan (Hobby/Pro/Max). Code/native exports require Pro+.
- **Verdict:** **Excluded for production** unless a paid plan is later approved, or used only for local lookdev/static PNG export (verify export resolution/terms before relying on it).

---

## 2. Verified CC0 Lighting (HDRI) & PBR Textures — Poly Haven

All assets on **Poly Haven** (https://polyhaven.com/) are **CC0 Public Domain** — free for commercial use, no attribution required, no watermarks, fully self-hostable.

> **Optimization Rule:** Download **1K** (or **512** for HDRIs used strictly as reflections) `.hdr` / `.webp` textures into `frontend/public/assets/` — never ship raw 4K/8K files! Even lighter option: use Drei `<Lightformer>` panels inside `<Environment>` to eliminate HDRI network downloads entirely (0 KB!).

| Asset Slug | Type | Direct URL | Visual Fit for KADIT | Self-Host Size Strategy | License | Verification |
|---|---|---|---|---|---|---|
| `ferndale_studio_09` | HDRI (Dark Infinity Cove) | https://polyhaven.com/a/ferndale_studio_09 | Dark infinity cove with high-contrast umbrella key and floor reflector — ideal crisp specular highlights on dark glass monolith. | Use 1K HDR or bake PMREM | **CC0** | `VERIFIED (Search)` |
| `ferndale_studio_12` | HDRI (Cool Indoor Studio) | https://polyhaven.com/a/ferndale_studio_12 | Cool-toned studio with tube lamps and soft key — pairs naturally with cool mineral / glacier-slate accent. | Use 1K HDR | **CC0** | `VERIFIED (Search)` |
| `poly_haven_studio` | HDRI (Clean Balanced) | https://polyhaven.com/a/poly_haven_studio | Clean balanced studio lighting for lookdev or light-mode relief renders. | Use 1K HDR | **CC0** | `VERIFIED (Search)` |
| `brushed_concrete` | PBR Texture | https://polyhaven.com/a/brushed_concrete | Subtle architectural concrete surface (circular trowel marks) for light editorial plaster/stone accents or bas-relief. | 1K JPG/WebP normal/roughness only | **CC0** | `VERIFIED (Search)` |
| `brushed_concrete_04` | PBR Texture | https://polyhaven.com/a/brushed_concrete_04 | Tight horizontal brush marks, panel joints, matte grey-brown tone — ultra architectural. | 1K JPG/WebP normal/roughness only | **CC0** | `VERIFIED (Search)` |

*Note on brushed metal:* Search returned a Poliigon asset (`dark_scratched_aluminum`), which is **not** CC0 Poly Haven — **excluded** from the free shortlist. Browse `https://polyhaven.com/textures/metal` directly if a metal normal map is desired later.

---

## 3. Commercially Usable Typography (SIL OFL 1.1)

All shortlisted fonts are **free for commercial websites**, self-hosted automatically via **`next/font/google`** or official npm packages (zero layout shift, zero external CDN requests at runtime, GDPR-friendly).

### Recommended Pairings (Neo-Grotesk Display + Clean Sans + Restrained Monospace)

| Role | Font Name | Official Source / Package | License | Character & Fit | Verification |
|---|---|---|---|---|---|
| **Option A (Display + Body)** | **Geist** (`Geist Sans`) | https://vercel.com/font / `next/font/google` (`Geist`) or `geist` npm | **SIL OFL 1.1** | Swiss neo-grotesque precision, crisp at giant display sizes and clean body sizes; engineered for tech/AI credibility. | `VERIFIED (Official Docs)` |
| **Option A (Monospace)** | **Geist Mono** | `next/font/google` (`Geist_Mono`) or `geist` npm | **SIL OFL 1.1** | Seamless optical match with Geist Sans for `Interactive simulation` badges, domain indices (`01`–`09`), and metadata. | `VERIFIED (Official Docs)` |
| **Option B (Display)** | **Instrument Sans** | https://fonts.google.com/specimen/Instrument+Sans | **SIL OFL 1.1** | Slightly warmer geometric industrial neo-grotesk — subtle luxury editorial distinction from default Inter. | `VERIFIED (Official Docs)` |
| **Option B (Body)** | **Plus Jakarta Sans** | https://fonts.google.com/specimen/Plus+Jakarta+Sans | **SIL OFL 1.1** | Smooth, contemporary readability on long editorial descriptions & demo panels. | `VERIFIED (Official Docs)` |
| **Option B (Monospace)** | **IBM Plex Mono** | https://fonts.google.com/specimen/IBM+Plex+Mono | **SIL OFL 1.1** | Classic architectural engineering monospace (also declared on Lusion!). Crisp uppercase wide-tracked eyebrows. | `VERIFIED (Official Docs)` |
| **Option C (Expressive Alt)** | **Space Grotesk** | https://fonts.google.com/specimen/Space+Grotesk | **SIL OFL 1.1** | Subtle geometric quirks for headlines; pair with `Inter`/`Geist` body and `IBM Plex Mono`. (Slightly more startup-familiar — test carefully vs Geist/Instrument Sans.) | `VERIFIED (Official Docs)` |

*All 3 pairings stay 100% within the Phase A typography direction (modern neo-grotesque + clean sans + restrained monospace) and carry zero licensing fees.*

---

## 4. Capability Motifs (9 AI Domains) & Business Scenario Diagrams (6)

Per `docs/content.md`: *"Prefer actual demo captures over generic AI stock imagery."*
- **9 AI Possibilities motifs:** Reuse a coherent SVG/CSS architectural diagram system (thin 1px hairlines, subtle dots/grids from Magic UI `DotPattern` / `GridPattern`, restrained mineral highlight node) rather than 9 unrelated stock illustrations or AI-generated art.
- **6 Business Scenario visuals:** Reuse clean interactive HTML/SVG workflow frames + actual screenshots/embeds of the 5 simulations inside rounded dark obsidian viewport containers (inspired by Lusion's framed dark viewport!).
- **Optional subtle film grain:** Pure CSS SVG `feTurbulence` data-URI overlay at `opacity: 0.025–0.04` (0 KB network cost, zero licensing risk) to give flat obsidian/alabaster surfaces subtle plaster/print warmth.
