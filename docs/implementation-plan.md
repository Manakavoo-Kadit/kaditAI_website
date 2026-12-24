# KADIT.ai — Master Implementation Plan (Phase C → Phase I)

> Status: **Planning complete — awaiting user approval to begin Phase D (Design Playground).**
> Zero frontend scaffolding, zero dependency installs, and zero production code have been written yet.

---

## End-to-End Execution Roadmap

```mermaid
flowchart LR
    A["Phase A: Discovery (Done)"] --> B["Phase B: Research (Done)"]
    B --> C["Phase C: Architecture (Current)"]
    C --> D["Phase D: Design Playground"]
    D --> E["Phase E: Production Shell & P0 Routes"]
    E --> F1["Phase F1: First 3 Demos"]
    F1 --> F2["Phase F2: Final 2 Demos"]
    F2 --> G["Phase G: Careers & Contact Integration"]
    G --> H["Phase H: QA, A11y & Perf Audits"]
    H --> I["Phase I: Release Candidate Review"]
```

---

## Phase D — Isolated Design Playground (Next Phase Upon Approval)

### Goal
Build an isolated working playground inside `frontend/src/app/playground/` to compare actual reusable components, both font pairings, all 3 visual motif candidates, and **2 composed page-level concepts** (`Refractive Precision` vs `Monolithic Relief`).

### Concrete Steps
1. **Scaffold `frontend/`** using official Next.js 15 App Router + TypeScript + Tailwind v4 setup (`npm`). Pin `react@19`, `next@15`, `three`, `@react-three/fiber@9`, `@react-three/drei@10`, `motion@12`, `lucide-react`, `react-compare-slider`, `recharts`. Configure `transpilePackages: ['three', '@react-three/drei']` in `next.config.mjs`.
2. **Verify shadcn & Magic UI registry identifiers** before installing any registry component (`shadcn/ui`, `motion-primitives`, `@magicui`, `prompt-kit`, optional `ogl` for `Shader Field`).
3. **Apply shared design tokens** in `src/app/globals.css` (`@theme inline`) and load both OFL font pairings (`Instrument Sans` + `IBM Plex Mono` and `Geist` + `Geist Mono`) via `next/font/google`.
4. **Build isolated playground labs** matching [`docs/design-playground-plan.md`](design-playground-plan.md): typography, scenes (Glass Prism, Bas-Relief, Shader Field, Static Poster), transitions, navigation (`Sheet` 3-card stack vs full-bleed index), atlas (`MorphingDialog` vs `OrbitingCircles`), applications (sticky dual-pane + `react-compare-slider`), demos (`AnimatedBeam` agent preview + `prompt-kit` + invoice snippet), and fallbacks.
5. **Build Concept A (`Refractive Precision`) & Concept B (`Monolithic Relief`)** composed mini-pages.
6. **Generate static WebP poster renders** for each 3D motif so mobile & reduced-motion fallbacks look intentional and luxury-grade.
7. **Run `/chrome-devtools` review** at `1440×900`, `768×1024`, and `390×844` (testing keyboard, reduced-motion, WebGL-off fallback, console errors, FPS smoothness).
8. **Deliver `docs/playground-review.md`** and **STOP** for final visual selections.

### Phase D Acceptance Criteria
- [ ] Zero console errors or React 19 peer-dependency errors during build/runtime.
- [ ] All 3 visual motifs + both font pairings + both composed concepts visually inspected at desktop/tablet/mobile.
- [ ] Reduced-motion & non-WebGL fallbacks render immediately without blank flashes.
- [ ] User selects: final 3D motif, final font pairing, final menu style, final AI Possibilities explorer, and final Concept direction.

---

## Phase E — Production Shell & Core Content Routes (`P0`)

- **Scope:** Graduate **only** the approved Phase D variants into production routes (`/`, `/discover`, `/possibilities`, `/applications`, `/technology`, `/careers`, `/contact`, `/privacy`), preserving playground isolation.
- **Data:** Populate typed `src/content/*.ts` verbatim from `docs/content.md`.
- **Quality checks:** `npm run lint`, `npx tsc --noEmit`, `npm run build`, and smoke test all direct route loads, back navigation, adaptive dark/light header contrast, mobile menu, keyboard focus, and zero broken links.
- **Deliverable:** Updated `docs/progress.md` + stop for review.

---

## Phase F — Interactive AI Simulations (`P1` → `P2`)

### Batch F1 (First 3 Demos)
1. **Knowledge assistant** (`prompt-kit` subset + leave-policy source passage highlighter + limitations).
2. **Document intelligence** (crisp HTML/SVG sample invoice + bidirectional bounding boxes + review flag).
3. **Agent workflow** (`AnimatedBeam` clickable nodes + **Approve / Reject** simulated human gate + mobile vertical stepper).
- Shared `SimulationShell` with mandatory **`INTERACTIVE SIMULATION`** badge, `Start experience`, `View how it works`, `Reset`, and `Discuss a similar challenge`.
- Automated unit tests for state machines + Playwright tests for interactions & resets. Stop for review.

### Batch F2 (Final 2 Demos)
4. **Conversation assistant** (`prompt-kit` branching predefined choices + human escalation handoff summary).
5. **Decision intelligence** (`shadcn/ui` `recharts` + period/category filters + deterministic rule-based observations + accessible table).
- Automated unit tests for calculations, branches, and resets. Stop for review.

---

## Phase G — Careers & Contact Integration

- Preserve approved Careers empty state unless real openings + application flow are provided.
- Present Contact endpoint options (static-compatible Formspree/Web3Forms vs Next.js API route w/ Resend/SMTP + spam protection + retention/privacy notice) and **stop for approval** before installing any service or backend dependency.
- Test validation, pending, confirmed 2xx success, and error/retry states safely without sending real enquiries unless authorized.

---

## Phase H — Quality, Accessibility & Performance Audits

Run sequentially:
1. **`/chrome-devtools`:** Full E2E audit across all routes & 5 simulations at `1440×900`, `768×1024`, `390×844`; Playwright suite, lint, typecheck, production build.
2. **`/a11y-debugging`:** WCAG 2.2 AA audit — keyboard order, skip link, focus visibility, contrast (including adaptive dark/light header & overlays), screen-reader semantics, reduced-motion, non-WebGL fallbacks.
3. **`/debug-optimize-lcp`:** Production build Lighthouse/DevTools trace on desktop & throttled mobile — target `LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms` (lab vs field clearly distinguished). Verify HTML renders before lazy 3D chunk.

---

## Phase I — Release Candidate Review

- Remove/exclude `src/app/playground/` and any unused alternate font/shader assets from production bundle.
- Verify asset licenses, metadata, `sitemap.xml`, `robots.txt`, Privacy Notice legal sign-off, approved Contact endpoint, zero secrets/API keys, and static-export vs server-runtime hosting decision.
- Deliver `docs/release-checklist.md` with pass/fail evidence, rollback instructions, and **STOP for human approval before deploying**.

---

## Risk Register & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| R3F v9 / Drei v10 / React 19 peer dependency conflict | Medium | Medium | Pin tested versions in Phase D; use `transpilePackages` and verify clean `npm run build` early |
| `MeshTransmissionMaterial` GPU drop on laptops/mobile | Medium | High | Cap `dpr={[1,1.5]}`, `resolution={256–384}`, `samples={4–6}`, pause off-screen, static WebP poster fallback on `<1024px` or weak GPUs |
| Generic SaaS appearance creeping in from UI libraries | High | High | Enforce architectural tokens, generous negative space, hairline borders, and review 2 composed concepts in Phase D before committing |
| Unverified free-vs-Pro component registry drift | Low | Medium | Inspect every registry item before installing; keep MIT fallbacks listed in `component-mapping.md` |
| Unconfigured Contact form / missing Privacy Notice at launch | High (known blocker) | High | Explicitly tracked as Phase G/I launch blockers; never fake submission success or invent legal text |
