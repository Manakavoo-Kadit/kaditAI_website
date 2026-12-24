# KADIT.ai — Technology & Framework Comparisons (Phase B)

> Status: **Verified against official licenses, pricing documentation, and GitHub repositories.**
> Decision constraints: **Next.js + TypeScript + Tailwind in `frontend/` (`npm`), static-first compatible, zero paid subscriptions, zero watermarks, minimal overlapping libraries.**

---

## 1. Signature 3D Engine: Spline vs. React Three Fiber (R3F) + Drei

| Criterion | **Spline** (Free Plan) | **React Three Fiber + Drei** (Self-Hosted) |
|---|---|---|
| **License** | Proprietary SaaS; community assets usually **CC BY** (attribution required). | **MIT** (`three`, `@react-three/fiber`, `@react-three/drei`). |
| **Free-Plan Restrictions** | Limited personal files; **code/native exports locked behind Pro/Max**. | **None.** 100% free forever, unlimited scenes. |
| **Watermark** | **Visible Spline logo/watermark on web exports & embeds on Free plan** — violates our Phase B constraint! | **Zero watermarks.** |
| **Self-Hosting** | Cloud-hosted embed URL on free tier (external dependency + latency/uptime risk). | **100% self-hosted** inside Next.js bundle (`public/assets/` if any HDRI/texture is used). |
| **Bundle / Runtime Perf** | Loads `@splinetool/runtime` + remote `.splinecode` file; harder to tree-shake or tie into custom intersection pause. | Heavy base (~150–220KB gzipped lazily loaded via `next/dynamic({ ssr: false })`), **full control** over DPR, `frameloop="demand"`, `samples`, `resolution`, and WebGL disposal. |
| **Customization & Scroll Sync** | Great visual GUI tweaking for non-coders, but scroll/theme coupling requires event wiring and paid export options. | Complete TypeScript/React control: direct scroll progress sync, theme polarity shift, reduced-motion unmount, automatic static poster fallback. |
| **Development Effort** | Low to start visually; **blocked by watermark & export restrictions at launch**. | Medium for procedural beveled glass/prism monolith using Drei `MeshTransmissionMaterial` + `Lightformer` (minimal custom GLSL!). |

### **Recommendation: React Three Fiber + Drei** (lazy-loaded client-only, static poster fallback on mobile & `prefers-reduced-motion`).
*Do **not** use Spline free embeds in production because of the mandatory visible watermark and paid export wall.*
*Lightweight alternative to compare in Phase D Playground:* React Bits `Silk`/`Prism` (`ogl` shader, ~10–30KB vs R3F's ~180KB) if ultra-fast LCP matters more than true 3D glass refraction.

---

## 2. Animation System: Motion (`motion/react`) vs. GSAP (+ ScrollTrigger / SplitText)

| Criterion | **Motion (`motion/react`)** | **GSAP (v3.13+ w/ ScrollTrigger & SplitText)** |
|---|---|---|
| **License** | **MIT** (open source, permanent guarantee). | **Standard No-Charge License** (proprietary Webflow; free for commercial sites, cannot build competing visual builder). |
| **React Ergonomics** | Native declarative JSX (`initial`, `animate`, `exit`, `whileInView`, `layoutId`). | Imperative refs + `useGSAP()` cleanup hook. |
| **UI & State Transitions** | **Best-in-class** (tabs, simulation steps, morphing dialogs, overlay stagger, `AnimatePresence`, `<MotionConfig reducedMotion="user">`). | Possible, more verbose for React state transitions. |
| **Complex Scroll Choreography** | Good (`useScroll` + `useTransform` + CSS `sticky`). | **Best-in-class** for pinned multi-stage scrubbing timelines, React Bits `SplitText`/`StaggeredMenu`/`FlowingMenu`. |
| **Bundle Impact** | ~25–35KB gzipped (smaller with `LazyMotion`). | ~25–45KB gzipped core + plugins. |

### **Recommendation: Single Primary Responsibility per Library**
- **Primary (UI, state transitions, reveals, demos, navigation fallback):** **`Motion` (`motion/react`, MIT)**.
- **Optional Secondary (only if Phase C approves a React Bits GSAP component like `SplitText`/`FlowingMenu` or a complex pinned `/` opening timeline):** **`GSAP` + `@gsap/react`**.
- **Rule:** Do *not* run both Motion scroll listeners and GSAP ScrollTrigger on the same DOM elements. If Phase C chooses Motion Primitives `TextEffect` + `shadcn/ui` `Sheet` + R3F scroll progress, we can ship with **zero GSAP dependency** and stay 100% MIT!

---

## 3. Smooth Scrolling: Native CSS/Browser Scroll vs. Lenis

| Criterion | **Native Scroll** | **Lenis** (`darkroomengineering/lenis`, **MIT**) |
|---|---|---|
| **Accessibility** | **Perfect** (native keyboard, find-in-page, scrollbar, trackpad momentum, anchor links). | Can interfere with scroll restoration, native anchor jumps, and `prefers-reduced-motion` if misconfigured. |
| **LCP / INP / Complexity** | 0 KB, zero scroll-hijacking risk. | Small footprint (~4–6KB), needs careful GSAP/R3F sync. |
| **Editorial Feel** | Crisp & reliable (matches Tribe/Faculty/modern Next.js sites). | Luxurious damped inertia (used by Lusion/Codrops). |

### **Recommendation: Native Scroll by default.**
Revisit Lenis only in Phase D playground if desktop testing feels noticeably choppy — always disable under `prefers-reduced-motion` and mobile touch devices.

---

## 4. Workflow Graph Demos: React Flow (`@xyflow/react`) vs. Magic UI `AnimatedBeam`

| Criterion | **Magic UI `AnimatedBeam` + Custom Nodes** | **React Flow (`@xyflow/react`)** |
|---|---|---|
| **License / Attribution** | **MIT** — zero attribution badge required. | **MIT** — legally free to hide badge, **but** maintainers explicitly ask users to keep `"React Flow"` attribution unless buying Pro. |
| **Mobile Touch UX** | **Excellent** (no pan/zoom scroll trap; cleanly switches to vertical stepper). | Can trap vertical page scrolling inside canvas on touchscreens. |
| **Interactive Pan/Zoom** | Fixed architectural diagram (cleaner for narrative walkthroughs). | True draggable/zoomable node canvas (overkill for a 5-step guided approval demo). |

### **Recommendation: Magic UI `AnimatedBeam` + `shadcn/ui` interactive nodes (desktop) / Vertical Timeline (mobile).**

---

## 5. Document Intelligence Demo: HTML/SVG Overlay vs. `react-pdf`

| Criterion | **HTML/SVG Sample Invoice + Coordinate Overlay** | **`react-pdf` (`pdf.js` worker)** |
|---|---|---|
| **Bundle Cost** | ~0 KB extra. | Heavy (`pdfjs-dist` worker + SSR exclusions). |
| **Precision & A11y** | Razor-sharp vector scaling, zero bounding-box drift, native `<button>`/`aria-pressed` focus per field. | Canvas-first; text/bbox alignment drifts across zoom levels. |
| **Honesty** | Unmistakably a predefined sample invoice simulation. | Appropriate only if real binary `.pdf` viewing is later required. |

### **Recommendation: HTML/SVG Sample Invoice + Absolute Coordinate Overlay** (pure React/MIT).

---

## 6. Recommended Minimal Launch Stack (Proposed for Phase C)

| Responsibility | Chosen Tool | License | Reason |
|---|---|---|---|
| Framework & Styling | Next.js (App Router) + TypeScript + Tailwind CSS (`frontend/`, `npm`) | MIT | Phase A locked, static-first compatible |
| Accessible UI Primitives | `shadcn/ui` (Radix) + `lucide-react` | MIT / ISC | WCAG 2.2 AA dialogs, sheets, tabs, forms |
| UI & Editorial Motion | `motion` (`motion/react`) + `Motion Primitives` | MIT | Declarative, clean reduced-motion support |
| Conditional Scroll/Text | `GSAP` (`@gsap/react`) — *only if selected in Phase C shortlist* | Free Commercial | Needed only for React Bits `SplitText`/`StaggeredMenu`/`FlowingMenu` |
| Signature 3D Visual | `three` + `@react-three/fiber` + `@react-three/drei` *(lazily loaded)* + static poster | MIT | Zero watermark, full control, Poly Haven CC0 optional |
| Architecture & Agent Diagrams | `Magic UI` `AnimatedBeam` + `DotPattern`/`GridPattern` | MIT | Zero attribution conflict, sharp architectural aesthetic |
| Before/After Comparisons | `react-compare-slider` | MIT | Free replacement for Aceternity Pro slider |
| Data Simulation Charts | `recharts` via `shadcn/ui` Charts | MIT | Accessible responsive sales demo charts |
| Fonts | `Geist` + `Geist Mono` OR `Instrument Sans` + `Plus Jakarta Sans` + `IBM Plex Mono` | SIL OFL 1.1 | Self-hosted via `next/font/google`, 0 runtime CDN cost |
| Testing | Playwright (Phase D–H) | Apache-2.0 | Cross-viewport & a11y/simulation verification |

*Notice: **Zero paid tools, zero watermarks, zero unnecessary backend/AI SDKs**, and nearly 100% permissive MIT/OFL/CC0/ISC.*
