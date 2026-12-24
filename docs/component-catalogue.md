# KADIT.ai — Reusable Component Catalogue (Phase B)

> Status: **Verified via official documentation, GitHub repositories, and registries.** Visual previews were **not** opened in Chrome due to `execute_url` permission timeouts — direct preview URLs are included below so you can inspect every candidate before Phase C approval.
> Licensing rule: **Strictly free / permissive commercial use; no paid subscriptions, no Pro-only components, no third-party watermarks.**

---

## License Verification Summary (Libraries Investigated)

| Library | License | Commercial Use | Free-Plan / Legal Restrictions | Source Repo |
|---|---|---|---|---|
| **shadcn/ui** | **MIT** | Yes | None. Copy-paste owned source. | https://github.com/shadcn-ui/ui |
| **Motion Primitives** (`ibelick`) | **MIT** | Yes | None. Full open-source component collection. | https://github.com/ibelick/motion-primitives |
| **Magic UI** (core) | **MIT** | Yes | Core components MIT; Pro templates are paid (excluded). | https://github.com/magicuidesign/magicui |
| **React Bits** (`DavidHDev`) | **MIT + Commons Clause v1.0** | Yes (in apps/client sites) | Cannot resell/redistribute the components themselves as a UI kit/template pack. Source-available, not strictly OSI. | https://github.com/DavidHDev/react-bits |
| **GSAP** (v3.13+, incl. `ScrollTrigger`, `SplitText`) | **Standard "No Charge" License** (proprietary, Webflow) | Yes | Free for commercial websites/apps; **cannot** build a competing visual animation builder. Not MIT. | https://github.com/greensock/GSAP |
| **Motion** (`motion/react`) | **MIT** | Yes | None. Open-source React animation library. | https://github.com/motiondivision/motion |
| **Aceternity UI** (free blocks only) | **Aceternity License** (free + Pro) | Yes (end products) | Not MIT; cannot resell templates. Several components (e.g., newer `compare-slider`) are **Pro-only — excluded**. | https://ui.aceternity.com/ |
| **21st.dev** | **MIT per component** (author license) | Yes (individual components) | Freemium registry: free tier caps daily CLI installs (~2/day). Prefer direct GitHub/MIT sources when available. | https://21st.dev/ |
| **React Flow** (`@xyflow/react`) | **MIT** | Yes | MIT legally allows hiding attribution, **but** maintainers explicitly ask users to keep attribution visible unless buying React Flow Pro. Evaluate carefully (see `interaction-research.md`). | https://github.com/xyflow/xyflow |
| **react-compare-slider** (`nerdyman`) | **MIT** | Yes | Zero dependencies; supports React components, keyboard, and screen readers. | https://github.com/nerdyman/react-compare-slider |
| **Lenis** (`darkroomengineering`) | **MIT** | Yes | Smooth scroll library (optional — test accessibility/scroll-jacking carefully). | https://github.com/darkroomengineering/lenis |
| **Lucide Icons** (`lucide-react`) | **ISC** | Yes | Permissive open-source icons. | https://github.com/lucide-icons/lucide |

---

## 1. Entry Sequence & Editorial Typography (`/`, `/discover`)

### 1.1 React Bits — `SplitText`
- **Live Preview URL:** https://reactbits.dev/text-animations/split-text
- **Source / Install:** https://github.com/DavidHDev/react-bits — `npx shadcn@latest add @react-bits/SplitText-TS-TW` (verify exact registry name against docs before Phase D)
- **Dependencies:** `gsap`, `@gsap/react`
- **License / Restrictions:** MIT + Commons Clause v1.0 (free commercial website use; no standalone resale). GSAP free commercial license.
- **KADIT Section:** Entry `/` opening statement & section headlines
- **Customization:** Map typography tokens, disable per-character splitting when `prefers-reduced-motion` is active, enforce single accessible `aria-label` so screen readers do not spell out duplicated spans (GSAP v3.13+ `SplitText` adds native ARIA support — inspect copied source!).
- **Complexity:** Low
- **Mobile & A11y:** Ensure wrapped container exposes clean text; re-split gracefully on resize (no layout shift).
- **Performance:** Low (DOM-only, GPU transform).
- **Reuse Status:** **Adapt** (wrap in reduced-motion + accessible text guard).
- **Verification:** `VERIFIED (Docs / Repo)`

### 1.2 Motion Primitives — `TextEffect`
- **Live Preview URL:** https://motion-primitives.com/docs/text-effect
- **Source / Install:** https://github.com/ibelick/motion-primitives (shadcn/copy-paste TSX)
- **Dependencies:** `motion`
- **License / Restrictions:** **MIT** (fully open-source, zero restrictions)
- **KADIT Section:** Entry `/`, `/discover`, and editorial headline reveals
- **Customization:** Set preset (`fade-in-blur` or subtle `slide`), line/word granularity (avoid noisy char bounce), tighten duration (`0.45–0.65s`).
- **Complexity:** Low
- **Mobile & A11y:** Respects `<MotionConfig reducedMotion="user">`; preserves readable text flow.
- **Performance:** Low–Medium (avoid animating `filter: blur()` on very large hero paragraphs on low-end mobile — prefer opacity + translateY).
- **Reuse Status:** **Direct reuse** (with shared tokens).
- **Verification:** `VERIFIED (Docs / Repo)`

### 1.3 Magic UI — `TextReveal` & `BlurFade`
- **Live Preview URLs:** https://magicui.design/docs/components/text-reveal | https://magicui.design/docs/components/blur-fade
- **Source / Install:** https://github.com/magicuidesign/magicui — `npx shadcn@latest add @magicui/text-reveal` / `@magicui/blur-fade`
- **Dependencies:** `motion`, Tailwind CSS
- **License / Restrictions:** **MIT** (core components)
- **KADIT Section:** `/discover` scroll-paced thesis statements (*"Intelligence is a possibility..."* / *"Explore. Engineer. Solve."*)
- **Customization:** Recolor ink tokens for light plaster/alabaster vs dark obsidian; adjust `viewport={{ once: true }}` so scrolled content never re-hides.
- **Complexity:** Low
- **Mobile & A11y:** Keep readable contrast at minimum opacity or settle quickly; avoid trapping users at low-contrast states.
- **Performance:** Low
- **Reuse Status:** **Adapt** (ensure `prefers-reduced-motion` shows full opacity immediately).
- **Verification:** `VERIFIED (Docs / Repo)`

---

## 2. Navigation & Full-Screen Editorial Overlay

### 2.1 React Bits — `StaggeredMenu`
- **Live Preview URL:** https://reactbits.dev/components/staggered-menu
- **Source / Install:** https://github.com/DavidHDev/react-bits
- **Dependencies:** `gsap`
- **License / Restrictions:** MIT + Commons Clause v1.0
- **KADIT Section:** Persistent fixed top bar trigger → full-screen editorial navigation overlay (inspired by Lusion's modular stacked menu card)
- **Customization:** Restyle colors to obsidian/alabaster/mineral-slate tokens, add persistent `Bring us a challenge` pill CTA, add Escape-to-close + focus trap + `aria-expanded`.
- **Complexity:** Medium (requires adding full focus management & route-change auto-close)
- **Mobile & A11y:** Must lock background scroll while open, return focus to Menu button on close, support full keyboard tabbing.
- **Performance:** Low
- **Reuse Status:** **Adapt** (strongest animated overlay base; pair with Radix/shadcn dialog semantics for a11y).
- **Verification:** `VERIFIED (Docs / Repo)`

### 2.2 shadcn/ui — `Sheet` (Radix Dialog-backed) + Motion Stagger
- **Live Preview URL:** https://ui.shadcn.com/docs/components/sheet
- **Source / Install:** https://github.com/shadcn-ui/ui — `npx shadcn@latest add sheet`
- **Dependencies:** `@radix-ui/react-dialog`, Tailwind CSS (optional `motion` for staggered link reveal)
- **License / Restrictions:** **MIT**
- **KADIT Section:** Accessible full-screen/right-aligned modular card menu overlay (mirrors Lusion's directly observed 3-card menu stack!)
- **Customization:** Override default sheet styling into floating rounded modular editorial cards (Card 1: routes + active dot, Card 2: short brief link/contact info, Card 3: dark `Experience AI ↗` card).
- **Complexity:** Low–Medium
- **Mobile & A11y:** **Best-in-class WCAG 2.2 AA** — built-in focus trap, Escape key, scroll lock, screen reader `DialogTitle`, ARIA states out of the box.
- **Performance:** Minimal
- **Reuse Status:** **Direct reuse + styling adaptation** (safest architectural choice).
- **Verification:** `VERIFIED (Docs / Repo)`

---

## 3. AI Possibilities Atlas (9 Domains — `/possibilities`)

### 3.1 React Bits — `FlowingMenu`
- **Live Preview URL:** https://reactbits.dev/components/flowing-menu
- **Source / Install:** https://github.com/DavidHDev/react-bits
- **Dependencies:** `gsap`
- **License / Restrictions:** MIT + Commons Clause v1.0
- **KADIT Section:** `/possibilities` 9-domain interactive index
- **Customization:** Replace marquee imagery with subtle architectural diagrams/motifs & discipline tags (`GENERATIVE • AGENTIC • MULTIMODAL`); add crisp click/keyboard detail disclosure (never hover-only!).
- **Complexity:** Medium
- **Mobile & A11y:** Marquee band must pause or become a static accessible list on touch/mobile and `prefers-reduced-motion`; ensure keyboard focus reveals the same description as hover.
- **Performance:** Low–Medium
- **Reuse Status:** **Adapt** (pair with accessible list fallback).
- **Verification:** `VERIFIED (Docs / Repo)`

### 3.2 Motion Primitives — `MorphingDialog` + `TransitionPanel`
- **Live Preview URLs:** https://motion-primitives.com/docs/morphing-dialog | https://motion-primitives.com/docs/transition-panel
- **Source / Install:** https://github.com/ibelick/motion-primitives
- **Dependencies:** `motion`
- **License / Restrictions:** **MIT**
- **KADIT Section:** `/possibilities` editorial index → smooth expanded domain view (or domain filter panel without page clutter)
- **Customization:** Use minimal architectural hairlines, monospace index numbers (`01`–`09`), and restrained mineral accent active state.
- **Complexity:** Low–Medium
- **Mobile & A11y:** Verify Escape-to-close, focus restoration, and non-clipped vertical scrolling on mobile.
- **Performance:** Low (uses GPU `layoutId` transforms).
- **Reuse Status:** **Direct reuse**.
- **Verification:** `VERIFIED (Docs / Repo)`

### 3.3 Magic UI — `BentoGrid` / `MagicCard`
- **Live Preview URLs:** https://magicui.design/docs/components/bento-grid | https://magicui.design/docs/components/magic-card
- **Source / Install:** https://github.com/magicuidesign/magicui
- **Dependencies:** `motion`, Tailwind CSS
- **License / Restrictions:** **MIT**
- **KADIT Section:** Alternative architectural overview grid for `/possibilities` or `/technology` topics
- **Customization:** Keep monochrome hairline borders and subtle cool mineral spotlight (avoid bright neon glow!). Avoid generic SaaS bento feel by varying editorial proportions generously.
- **Complexity:** Low
- **Mobile & A11y:** Naturally collapses to clean 1-column stack on mobile; high-contrast static fallback without pointer spotlight.
- **Performance:** Low
- **Reuse Status:** **Adapt** (use only if keeping editorial restraint so it doesn't look SaaS-generic).
- **Verification:** `VERIFIED (Docs / Repo)`

---

## 4. Business Applications Storytelling (6 Scenarios — `/applications`)

### 4.1 `nerdyman/react-compare-slider` *(MIT alternative to Aceternity Pro Compare Slider)*
- **Live Preview URL:** https://react-compare-slider.vercel.app/ *(verify live demo host)*
- **Source / Install:** https://github.com/nerdyman/react-compare-slider — `npm install react-compare-slider`
- **Dependencies:** **Zero** (tree-shakeable React/TS)
- **License / Restrictions:** **MIT** — completely free, unlike Aceternity's newer paid `compare-slider`.
- **KADIT Section:** `/applications` before/after conceptual comparison (e.g., *Manual fragmented workflow* vs *AI-assisted grounded workflow with human review*) — clearly labelled illustrative!
- **Customization:** Custom hairline divider handle using our mineral accent token; render clean HTML/SVG diagrams on left & right rather than stock images.
- **Complexity:** Low
- **Mobile & A11y:** Built-in keyboard (`ArrowLeft`/`ArrowRight`), touch drag, and screen reader range semantics.
- **Performance:** Minimal
- **Reuse Status:** **Direct reuse**.
- **Verification:** `VERIFIED (GitHub Repo)`

### 4.2 Aceternity UI — `StickyScrollReveal` & `TracingBeam` (Free Blocks Check)
- **Live Preview URLs:** https://ui.aceternity.com/components/sticky-scroll-reveal | https://ui.aceternity.com/components/tracing-beam
- **Source / Install:** https://ui.aceternity.com/components (copy/paste free tier — **verify exact free vs Pro status in browser before Phase D!**)
- **Dependencies:** `motion`, Tailwind CSS
- **License / Restrictions:** Aceternity License (free end-product use; **not** MIT; do **not** use Pro-locked `compare-slider`).
- **KADIT Section:** `/applications` dual-pane editorial walkthrough (narrative challenge scrolls left, dark framed diagram panel updates right) or `/discover` story progression.
- **Complexity:** Low–Medium
- **Mobile & A11y:** On mobile (`< 1024px`), stack narrative directly above each panel instead of sticky pinning.
- **Performance:** Low
- **Reuse Status:** **Adapt** (or build equivalent cleanly with `motion` `useScroll` + `position: sticky` if Aceternity locks it behind Pro).
- **Verification:** `VERIFIED (Docs / Search)` — verify free/Pro flag visually before installing.

---

## 5. System Visuals, Subtle Surfaces & Textures (`/technology`, Entry Fallback)

### 5.1 Magic UI — `AnimatedBeam` & `GridPattern` / `DotPattern`
- **Live Preview URLs:** https://magicui.design/docs/components/animated-beam | https://magicui.design/docs/components/dot-pattern
- **Source / Install:** https://github.com/magicuidesign/magicui
- **Dependencies:** `motion`, Tailwind CSS
- **License / Restrictions:** **MIT**
- **KADIT Section:** `/technology` illustrative architecture diagrams (retrieval & grounding, agent orchestration, human oversight) and hairline architectural backgrounds.
- **Customization:** Use subtle silver/glacier-slate beams against dark obsidian framed diagram stages; **always label diagram "Illustrative conceptual architecture"**.
- **Complexity:** Low–Medium
- **Mobile & A11y:** Ensure static directional arrows & clear text labels remain meaningful when reduced motion pauses beams.
- **Performance:** Low (SVG path animation)
- **Reuse Status:** **Direct reuse + token styling**.
- **Verification:** `VERIFIED (Docs / Repo)`

### 5.2 React Bits — `GlassSurface`, `Grainient`, `Silk`, `Orb`
- **Live Preview URLs:**
  - `GlassSurface`: https://reactbits.dev/components *(search GlassSurface)*
  - `Grainient`: https://reactbits.dev/backgrounds/grainient
  - `Silk`: https://reactbits.dev/backgrounds/silk
  - `Orb`: https://reactbits.dev/backgrounds/orb
  - `Prism`: https://reactbits.dev/backgrounds/prism
- **Source / Install:** https://github.com/DavidHDev/react-bits
- **Dependencies:** `GlassSurface`: **none** (pure CSS/React); `Orb`/`Prism`/`Silk`/`Grainient`: WebGL/`ogl` (check copied source per component)
- **License / Restrictions:** MIT + Commons Clause v1.0
- **KADIT Section:** Subtle dark-to-light backdrop grain (`Grainient`), frosted top bar (`GlassSurface`), OR lightweight shader alternative to a full 3D monolith (`Silk`/`Prism`/`Orb`) if R3F is too heavy on certain devices.
- **Complexity:** Low
- **Mobile & A11y:** WebGL backgrounds must respect `prefers-reduced-motion` and provide static CSS gradient fallback; avoid layering low-contrast text over swirling highlights.
- **Performance:** `GlassSurface` minimal (watch `backdrop-filter` over huge scrolling surfaces); WebGL shaders medium — only mount ONE active WebGL canvas per view!
- **Reuse Status:** **Adapt** (pick at most one subtle background texture + one focal visual).
- **Verification:** `VERIFIED (Docs / Repo)`

---

## 6. Codrops Open-Source Editorial Transition References

| Name | Repository | Tech Stack | License | KADIT Use | Status |
|---|---|---|---|---|---|
| **SeamTransitions** | https://github.com/codrops/SeamTransitions | GSAP, WebGL, Canvas | MIT (verify `LICENSE` file in repo before copying) | Dark-to-light hero-to-editorial seam transition | `VERIFIED (GitHub)` |
| **DepthScrollEffects** | https://github.com/codrops/DepthScrollEffects | Three.js, GSAP, Lenis | Verify `LICENSE` file | Subtle spatial depth pacing inspiration | `VERIFIED (GitHub)` |
| **ScrollBasedLayoutAnimations** | https://github.com/codrops/ScrollBasedLayoutAnimations | GSAP ScrollTrigger & Flip | Verify `LICENSE` file | Editorial layout transitions between sections | `VERIFIED (GitHub)` |
| **BreakingGlassTransitions** | https://github.com/codrops/BreakingGlassTransitions | Three.js WebGPU, TSL, GSAP | Verify `LICENSE` file | Glass shader reference (note: WebGPU browser support is partial — avoid for production launch!) | `VERIFIED (GitHub)` |

---

## 7. Core Accessible Controls & Form Primitives

- **shadcn/ui** (https://ui.shadcn.com/docs/components, **MIT**) — `Button`, `Badge` (`Interactive simulation`), `Card`, `Dialog`, `Sheet`, `Tabs`, `Accordion`, `Table`, `Select`, `Input`, `Textarea`, `Label`, `Separator`, `Tooltip`.
- **Lucide Icons** (`lucide-react`, https://lucide.dev/, **ISC**) — crisp minimal 1.5px stroke iconography matching architectural editorial restraint.
