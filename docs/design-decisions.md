# KADIT.ai — Phase A Design Decisions

> Status: **Phase A complete — awaiting user approval to proceed to Phase B (`/browser` reference research).**
> Last updated: 2026-12-24
> Source content: [`docs/content.md`](content.md) (extracted verbatim from `KADIT_Website_Content.docx`)

---

## 1. Repository & Environment Findings

| Item | Current State |
|---|---|
| Workspace root | `d:\project\kadit.ai\website_1` |
| Version control | Not yet a Git repository (approved to run `git init` at root after Phase A approval) |
| Existing app directory | `frontend/` exists and is empty (0 files) |
| Root files | `KADIT_Website_Content.docx`, `KADIT_Antigravity_Implementation_Guide.md`, `content.md` (untouched), `docs/content.md` (verbatim structured extract) |
| Runtime | Node `v24.24.0`, npm `12.2.3` (`pnpm` is not installed) |
| Existing routes/assets/code | None |
| Existing backend/form endpoints | None |

---

## 2. Settled Project Requirements (Non-Negotiable)

- **Source of truth:** `KADIT_Website_Content.docx` extracted verbatim into `docs/content.md`. No invented claims, case studies, customer logos, metrics, or testimonials.
- **Positioning:** Service-led AI engineering and innovation partner (*"Intelligence, engineered for what’s next."*). No product catalogue or fixed service catalogue.
- **Editorial format:** Distinctive opening sequence, not a standard SaaS hero or conventional About Us page. Short statements, meaningful visuals, and interactive scenarios.
- **Core routes:** `/` (Entry), `/discover`, `/possibilities` (9 AI domains), `/applications` (6 business scenarios), `/experience` (5 simulations), `/technology`, `/careers`, `/contact`, plus placeholder `/privacy` pending legal copy.
- **Frontend-only scope:** Apart from approved careers/contact integration, no AI API, database, authentication, or custom backend.
- **Interactive simulations:** All 5 demos must visibly display **“Interactive simulation”** beside every demo title, use deterministic local sample data only, include `Start experience`, `View how it works`, `Reset`, and `Discuss a similar challenge` controls, and never fake live AI responses.
- **Reuse-first objective:** Reuse professionally designed open-source/permissively licensed components, existing interactive implementations, and licensed assets rather than generating styling/animations from scratch.
- **No copied proprietary code/assets:** Verify commercial licensing, attribution, export restrictions, and recurring costs before adopting any candidate.
- **Direct access & honesty:** All routes must be reachable directly without waiting for animations. Never simulate a successful form submission without a confirmed response.

---

## 3. Resolved Design Decisions (Phase A Interview)

| Area | Decision | Notes / Rationale |
|---|---|---|
| **Visual tone & polarity** | **Adaptive hybrid** | Dramatic dark obsidian 3D entry sequence transitioning smoothly into calm, high-contrast light editorial pages for reading and interactive demos. |
| **Reference balance** | **Architectural luxury editorial + one restrained 3D focal point** | Guided by Immersive Garden composition + Tribe/Faculty business/engineering clarity — elevated, calm, credible to enterprise buyers rather than theatrical WebGL overload. |
| **Signature 3D motif** | **Sculptural architectural geometry / glass-and-light monolith** | Evokes precision engineering, structure, and clarity; avoids cliché glowing brains, sci-fi wireframes, or stock AI imagery. |
| **Accent color direction** | **Monochrome architectural neutrals + one restrained cool mineral accent** | Obsidian, alabaster, stone/graphite neutrals paired with a subtle glacier blue-slate / brushed silver accent for focus states and interactive highlights. Exact tokens locked in Phase C. |
| **Typography direction** | **Modern neo-grotesque display + clean sans + restrained monospace** | Sharp AI-engineering luxury; monospace reserved for technical tags, coordinates, and `Interactive simulation` labels. Exact open-licensed font names selected in Phase C. |
| **Navigation pattern** | **Minimal fixed top bar + full-screen staggered editorial overlay** | Wordmark (`KADIT.ai`) left returning to `/`; persistent `Bring us a challenge` action + editorial Menu trigger right opening a full-screen overlay covering all routes; auto-inverting ink across dark vs. light surfaces; keyboard and mobile accessible. |
| **Motion intensity** | **Restrained editorial choreography** | Gently paced scroll-linked opening sequence (subtle pin on desktop only, zero scroll-hijacking, instant route/skip access) + crisp, short transitions on content and demo routes. |
| **3D approach & fallbacks** | **Static high-res poster fallback on reduced-motion & low-power mobile; live 3D on capable desktop** | Subtle CSS gradient/grain behind poster fallback. Evaluate **Spline vs. React Three Fiber/Drei** in Phase B (checking free-tier export/watermark limits). |
| **Stack & repo layout** | **Next.js + TypeScript + Tailwind CSS inside `frontend/` using `npm`** | `docs/` remains at workspace root (`d:\project\kadit.ai\website_1\docs`). Clean separation between specs/research and app source. |
| **Available brand assets** | **None finalized yet** | Start with a refined typographic `KADIT.ai` wordmark, open-licensed Google Fonts (OFL), and clearly-labelled fictional sample data/documents for demos. |
| **Licensing & budget** | **Strictly free, open-source / permissive commercial licenses only** | MIT / Apache-2.0 / CC0 / OFL only; zero paid subscriptions, recurring fees, or watermarks. |
| **Careers & contact status** | **No existing backend/endpoint yet** | Build accessible UI, validation, and unconfigured-endpoint state; defer choosing Formspree/Resend/custom API until Phase G. Careers uses the approved empty state (`No open roles are listed at the moment. Check back for future opportunities.`). |
| **Hosting target** | **Keep flexible (static-first compatible)** | Avoid unnecessary runtime lock-in so static export (`output: 'export'`), Vercel, or Cloudflare Pages all remain viable; finalize in Phase G if a server endpoint is approved. |
| **Privacy notice** | **Placeholder route/link clearly flagged as launch blocker** | Footer includes `Privacy notice` pointing to a clear pending-legal-approval notice (no invented legal copy). Contact form displays the approved note: *“Please do not include confidential business or personal information.”* |
| **Version control** | **Initialize Git at workspace root after Phase A approval** | Keeps Phase A–I changes cleanly tracked. |

---

## 4. Unresolved & Deferred Items (Tracked by Phase)

### To resolve in Phase B (`/browser` Reference Research)
- Specific reference shortlist (inspecting live desktop/mobile demos from Lusion, Immersive Garden, Igloo, Devin, Tribe, Faculty, Artefact, Awwwards, Godly, GSAP, Codrops).
- **Spline vs. React Three Fiber / Drei** for the sculptural glass-and-light monolith (verify whether Spline free tier has watermarks, runtime weight, or export restrictions under our zero-paid-tool constraint).
- Concrete reusable component shortlist (2–3 alternatives each for entry sequence, navigation overlay, AI Atlas, business scenario storytelling, and demo shells) with verified live demo URLs, install URLs, licenses, dependencies, and a11y/perf notes.

### To resolve in Phase C (`/plan` Design System & Architecture)
- Exact open-licensed font pairing (display neo-grotesque, body sans, monospace) via `next/font`.
- Exact color tokens (dark obsidian scale, light alabaster/paper scale, borders, focus rings, cool mineral accent) meeting WCAG 2.2 AA contrast.
- Two distinct visual composition proposals mapped to every content section in `docs/content.md`.
- Single animation-responsibility rule (e.g., Motion for UI/route/state transitions vs. GSAP ScrollTrigger only if needed for desktop entry timeline) to avoid overlapping libraries.
- Version pinning strategy for Next.js, Tailwind, shadcn, and React Flow.

### Launch Blockers / Pre-Publish Approvals (Phases G & I)
- Internal approval of all public-facing copy and actual engineering capability claims in `docs/content.md`.
- Confirm real Careers openings (if any) and application flow.
- Choose and approve Contact form delivery endpoint, spam protection, and retention policy.
- Supply approved legal **Privacy notice** text.
- Supply final brand logo SVG / guidelines if created later (current plan uses typographic wordmark).
- Confirm open decision: future live AI model integration remains **out of launch scope** (requires separate security and cost design).

---

## 5. Phase A Exit Gate Check

- [x] `KADIT_Website_Content.docx` and `KADIT_Antigravity_Implementation_Guide.md` read in full.
- [x] Workspace, runtime tools, `frontend/`, and existing files inspected.
- [x] Verbatim content extracted into [`docs/content.md`](content.md).
- [x] Unresolved Phase A design decisions resolved with user.
- [x] Decisions, constraints, and deferred items documented in `docs/design-decisions.md`.
- [x] Zero production code written.
- [ ] **Awaiting user approval** to initialize Git (optional) and begin **Phase B (`/browser` — Reference research)**.
