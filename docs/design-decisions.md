# KADIT.ai — Design Decisions Log

> Status: **Concept B selected — complete public website built and verified locally.**
> Last updated: 2026-12-25
> Source content: [`docs/content.md`](content.md) (extracted verbatim from `KADIT_Website_Content.docx`)

---

## 1. Repository & Environment Findings

| Item | Current State |
|---|---|
| Workspace root | `d:\project\kadit.ai\website_1` |
| Version control | Git initialized at root (`main` branch; Phase A `28fa6e5`, Phase B `baeae82`) |
| Existing app directory | `frontend/` exists and is empty (0 files — not yet scaffolded) |
| Root files | `KADIT_Website_Content.docx`, `KADIT_Antigravity_Implementation_Guide.md`, `docs/*` |
| Runtime | Node `v24.24.0`, npm `12.2.3` (`pnpm` not installed) |
| Existing backend/form endpoints | None |

---

## 2. Settled Project Requirements (Non-Negotiable)

- **Source of truth:** `KADIT_Website_Content.docx` extracted verbatim into `docs/content.md`. Zero invented claims, case studies, customer logos, metrics, or testimonials.
- **Positioning:** Service-led AI engineering and innovation partner (*"Intelligence, engineered for what’s next."*). No product catalogue or fixed service catalogue.
- **Editorial format:** Distinctive opening sequence, visual-first storytelling, minimal meaningful text. No conventional corporate homepage, generic hero section, or About Us page.
- **Core routes:** `/`, `/discover`, `/possibilities` (9 domains), `/applications` (6 scenarios), `/experience` (5 simulations), `/technology`, `/careers`, `/contact`, plus placeholder `/privacy`.
- **Frontend-only scope:** No AI API keys, database, auth, or backend for demos.
- **Interactive simulations:** All 5 demos visibly display **`Interactive simulation`**, run deterministically from local sample data, include `Start experience`, `View how it works`, `Reset`, and `Discuss a similar challenge` controls, and never fake live AI responses.
- **Reuse-first & free licensing:** Reuse verified open-source/permissively licensed components & CC0/OFL assets. Zero paid subscriptions, zero Pro-only components, zero third-party watermarks.
- **Direct access & honesty:** All routes directly reachable without playing animations. Never simulate a successful form submission without a confirmed response.

---

## 3. Approved Decisions Across Phases A–C

| Area | Approved Decision | Phase Locked |
|---|---|---|
| **Visual tone & polarity** | **Adaptive hybrid** — dark obsidian immersive entry transitioning into calm, high-contrast light editorial pages | A (confirmed C) |
| **Design language** | **Architectural luxury editorial** + one restrained 3D focal point | A (confirmed C) |
| **Color direction** | **Monochrome architectural neutrals + one restrained cool mineral accent** (`#8BAEC4` dark / `#3B627A` light) | A → tokens in C |
| **3D Engine** | **React Three Fiber + Drei** (self-hosted procedural geometry + verified CC0 assets). **Spline excluded** (free-plan watermark & paid export wall) | B / C |
| **3D Motif Candidates (Phase D)** | **Primary:** Three-Slab Glass Prism (*Explore · Engineer · Solve*) · **Secondary:** Bas-Relief Stone Surface · **Optional backdrop/transition:** Shader Field (`Silk`/`Prism`) | C *(select final in D)* |
| **Typography Candidates (Phase D)** | **Primary:** `Instrument Sans` + `IBM Plex Mono` · **Secondary:** `Geist` + `Geist Mono` (both SIL OFL 1.1, self-hosted via `next/font/google`) | C *(select final in D)* |
| **Animation & Scroll** | **Motion (`motion/react`) + Motion Primitives** as primary system; **native browser scrolling**; no scroll hijacking; **avoid GSAP** unless a specific approved interaction cannot reasonably be achieved with Motion | C |
| **Navigation** | **Customized accessible `shadcn/ui` `Sheet`** full-screen editorial overlay (no generic drawer look!) + fixed wordmark, Menu trigger, and persistent `Bring us a challenge` action; adaptive dark/light ink contrast | C *(compare 3-card stack vs full-bleed index in D)* |
| **AI Possibilities (9 domains)** | Avoid generic card grids. Evaluate **`MorphingDialog`** numbered index vs. **spatial `OrbitingCircles` capability explorer** (with accessible list fallback) | C *(select final in D)* |
| **Business Applications (6)** | **Sticky dual-pane editorial storytelling** + **`react-compare-slider`** (MIT free replacement for Aceternity Pro slider) | C |
| **AI Simulations & Architecture** | **Magic UI `AnimatedBeam` + custom interactive step nodes** (zero React Flow attribution etiquette conflict), `prompt-kit` UI subset, HTML/SVG sample invoice overlay, `shadcn/ui` Charts (`recharts`) | C |
| **Stack & layout** | **Next.js 15 + React 19 + TypeScript + Tailwind v4** in `frontend/` using `npm`; `docs/` at workspace root; static-first compatible | A → pinned in C |
| **Careers & Contact status** | No existing backend yet. Careers uses approved empty state; Contact uses validated UI with honest unconfigured-endpoint state until Phase G | A (confirmed C) |
| **Privacy notice** | Placeholder `/privacy` route clearly flagged as pending legal approval (launch blocker) | A (confirmed C) |
| **Version control** | Git initialized at workspace root (`main`) tracking each phase | A → done in B |

---

## 4. Phase E Public Website Decisions (User Feedback Applied 2026-12-25)

- **Selected Visual Direction:** **Concept B — *Monolithic Relief*** (full-bleed dark basalt `Bas-Relief` hero flowing through a calm `Shader Field` atmospheric seam into warm alabaster plaster `#f5f3ee` reading pages).
- **Typography:** **`Geist` + `Geist Mono`** (SIL OFL 1.1, self-hosted via `next/font/google`).
- **Navigation:** Luxury minimalist fixed single-row top bar (`KADIT.ai`, quiet inline links on desktop, `Bring us a challenge` pill, and `Menu` pill opening the expansive full-bleed dark overlay; auto-inverting ink over dark vs. light bands).
- **Home Page Density & Human Tone:** Intentionally less text, higher emotional resonance — stripped robotic monospace/eyebrow clutter. Added ambient desktop cursor halo (`CursorAura`), magnetic CTA pulls (`MagneticWrap`), scroll-linked hero depth (`useScroll`/`useTransform`), hairline top scroll progress thread, and gentle breathing reveals (`BreathReveal`).
- **Experience AI Pivot (Automated Visual Demonstrations):** Replaced dense text-heavy interactive form demos with **5 serene, looping, automated visual motion demonstrations** (`Knowledge`, `Document`, `Agent`, `Conversation`, `Decision`) requiring zero UI interaction, with accessible Play/Pause toggle, `prefers-reduced-motion` static snapshot, and quiet `Simulated demonstration` caption.
- **Public Routes Built:** `/`, `/discover`, `/possibilities`, `/applications`, `/experience`, `/technology`, `/careers`, `/contact`, `/privacy` (plus custom `not-found.tsx`). Previous `/playground/*` routes remain temporarily available for reference and should be removed before final release (Phase I).

### Launch Blockers / Pre-Publish Approvals (Phases G & I)
- Internal approval of all public-facing copy and actual engineering capability claims in `docs/content.md`.
- Confirm real Careers openings (if any) and application flow.
- Choose & approve Contact endpoint (Formspree / Resend API / serverless webhook), spam protection, and retention policy.
- Supply approved legal **Privacy notice** text.
- Supply final brand logo SVG / guidelines if created later (currently typographic `KADIT.ai` wordmark).
- Confirm live AI model integration remains **out of launch scope**.
