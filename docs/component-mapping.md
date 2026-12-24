# KADIT.ai — Component Mapping & Content Traceability Matrix (Phase C)

> Every section in [`docs/content.md`](content.md) maps explicitly to a route, layout band, and **verified reusable component** (from Phase B research). Custom code is strictly reserved for domain data, KADIT composition, and deterministic simulation state machines.

---

## 1. Reusable Component Registry (Approved Free/Permissive Stack)

| ID | Exact Component | Source / Docs URL | Integration Method | License | Dependencies | Reuse Mode | Fallback Alternative |
|---|---|---|---|---|---|---|---|
| `C-01` | **`shadcn/ui` Core Primitives** (`Button`, `Badge`, `Card`, `Input`, `Textarea`, `Label`, `Select`, `Tabs`, `Accordion`, `Table`, `Separator`, `Tooltip`, `Dialog`) | https://ui.shadcn.com/docs/components | `npx shadcn@latest add <name>` (pin compatible CLI in Phase D) | **MIT** | `@radix-ui/*`, `class-variance-authority`, `clsx`, `tailwind-merge` | **Direct reuse** | Native HTML accessible equivalents |
| `C-02` | **`shadcn/ui` `Sheet`** (Radix Dialog-backed) | https://ui.shadcn.com/docs/components/sheet | `npx shadcn@latest add sheet` | **MIT** | `@radix-ui/react-dialog`, `motion` | **Adapt** (restyle into Lusion-inspired 3-card editorial overlay!) | React Bits `StaggeredMenu` (with Radix focus trap) |
| `C-03` | **Motion Primitives `TextEffect`** | https://motion-primitives.com/docs/text-effect | Copy/registry TSX from https://github.com/ibelick/motion-primitives | **MIT** | `motion` | **Direct reuse** (tune line/word granularity + reduced-motion) | Magic UI `BlurFade` / `TextReveal` |
| `C-04` | **Motion Primitives `InView` / `TransitionPanel` / `ScrollProgress`** | https://motion-primitives.com/docs/in-view | Copy/registry TSX from https://github.com/ibelick/motion-primitives | **MIT** | `motion` | **Direct reuse** | Pure `motion/react` (`whileInView` / `AnimatePresence`) |
| `C-05` | **Motion Primitives `MorphingDialog`** | https://motion-primitives.com/docs/morphing-dialog | Copy/registry TSX from https://github.com/ibelick/motion-primitives | **MIT** | `motion` | **Direct reuse** (for `/possibilities` progressive disclosure) | `shadcn/ui` `Dialog` + `motion` fade |
| `C-06` | **Magic UI `OrbitingCircles`** | https://magicui.design/docs/components/orbiting-circles | `npx shadcn@latest add @magicui/orbiting-circles` | **MIT** | Tailwind CSS, `lucide-react` | **Adapt** (candidate spatial capability explorer for 9 AI domains; pause on hover/focus/reduced-motion) | Numbered editorial index + `MorphingDialog` (`C-05`) |
| `C-07` | **Magic UI `AnimatedBeam`** | https://magicui.design/docs/components/animated-beam | `npx shadcn@latest add @magicui/animated-beam` | **MIT** | `motion` | **Adapt** (Agent workflow & `/technology` illustrative architecture) | Static SVG connectors + CSS highlight |
| `C-08` | **Magic UI `DotPattern` / `GridPattern`** | https://magicui.design/docs/components/dot-pattern | `npx shadcn@latest add @magicui/dot-pattern` | **MIT** | Tailwind CSS | **Direct reuse** (subtle architectural surface texture) | Pure CSS `radial-gradient` dots |
| `C-09` | **Magic UI `TextReveal`** | https://magicui.design/docs/components/text-reveal | `npx shadcn@latest add @magicui/text-reveal` | **MIT** | `motion` | **Adapt** (word-by-word scroll emphasis on `/discover` statements) | Motion Primitives `TextEffect` (`C-03`) |
| `C-10` | **`@react-three/fiber` + `@react-three/drei`** (`MeshTransmissionMaterial`, `Environment`, `Lightformer`, `Float`) | https://drei.docs.pmnd.rs/shaders/mesh-transmission-material | `npm install three @react-three/fiber@9 @react-three/drei@10` | **MIT** | `three`, React 19 | **Direct reuse** inside thin procedural monolith / bas-relief wrappers | React Bits `Silk`/`Prism` (`C-11`) or static poster WebP |
| `C-11` | **React Bits `Silk` / `Prism`** *(secondary shader field candidate)* | https://reactbits.dev/backgrounds/silk | Registry/source from https://github.com/DavidHDev/react-bits | **MIT + Commons Clause v1.0** | `ogl` | **Adapt** (secondary dark-to-light backdrop or lightweight fallback) | Pure CSS radial/mesh gradient + grain |
| `C-12` | **`nerdyman/react-compare-slider`** | https://github.com/nerdyman/react-compare-slider | `npm install react-compare-slider` | **MIT** | **Zero** | **Direct reuse** (before/after conceptual comparison in `/applications`) | Toggleable side-by-side `shadcn/ui` `Tabs` (`C-01`) |
| `C-13` | **`ibelick/prompt-kit`** (UI blocks: `Message`, `PromptSuggestion`, `Source`) | https://github.com/ibelick/prompt-kit | Copy/registry TSX from `prompt-kit` repo | **MIT** | `shadcn/ui`, `lucide-react` | **Adapt** (Knowledge & Conversation simulation UIs — zero LLM SDK!) | Pure `shadcn/ui` `Card` + `Button` (`C-01`) |
| `C-14` | **`shadcn/ui` Charts (`recharts`)** | https://ui.shadcn.com/charts | `npx shadcn@latest add chart` | **MIT** | `recharts` | **Direct reuse** (Decision Intelligence sales explorer) | Accessible HTML `<table>` summary (also included as companion!) |
| `C-15` | **`lucide-react` Icons** | https://lucide.dev/ | `npm install lucide-react` | **ISC** | React 19 | **Direct reuse** (strokeWidth `1.5` for architectural restraint) | Inline minimal SVG icons |
| `C-16` | **HTML/SVG Sample Invoice Overlay** | Custom thin React component over `C-01` | Local authored component (`components/demos/document/`) | **MIT (owned)** | `C-01`, `C-15` | **Custom logic** (no PDF worker bloat; razor-sharp bounding boxes) | `react-pdf` + overlay (only if real binary PDFs requested later) |
| `C-17` | **Sticky Dual-Pane Editorial Layout** | Thin React layout wrapper over `motion` `useScroll` + CSS `sticky` | Local authored component (`components/editorial/`) | **MIT (owned)** | `motion` | **Custom thin wrapper** (avoids Aceternity Pro/license risk) | Sequential alternating 2-column bands |

> **Why no React Bits `SplitText`/`FlowingMenu`/`StaggeredMenu` in the primary stack?** All three require **GSAP**; keeping Motion as our single animation system eliminates GSAP + duplicate scroll handlers while delivering equal architectural polish. They remain documented fallbacks only if Phase D reveals a compelling interaction gap.

---

## 2. Full Content Traceability Matrix (`docs/content.md` → Routes → Components)

| `docs/content.md` Section | Route | Page Section ID | Communication Goal | Primary Component(s) | Interactive / Data Source |
|---|---|---|---|---|---|
| Brand positioning & Editorial direction | `/` | `entry-stage` | Establish positioning (*"Intelligence, engineered for what's next."*) without a generic hero | `C-10` (3D prism / bas-relief) + `C-03` + `C-08` | Static `content/site.ts` |
| Navigation (`Discover`, `AI Possibilities`, `Business Applications`, `Experience AI`, `Technology & Research`, `Careers`, `Bring us a challenge`) | Global | `site-header`, `editorial-menu` | Immediate direct access to all routes; auto-inverting dark/light contrast | `C-02` (3-card overlay `Sheet`) + `C-01` (`Button`) + `C-15` | Static `content/navigation.ts` |
| 01 / Opening statement | `/` | `entry-opening` | *"Intelligence is a possibility. What we build with it makes the difference."* | `C-03` (`TextEffect`) + `C-10` / poster fallback | Static `content/home.ts` |
| 01 / Identity reveal | `/` & `/discover` | `identity-reveal` | Who KADIT is (exploration + engineering + business understanding) | `C-09` (`TextReveal`) / `C-04` (`InView`) | Static `content/discover.ts` |
| 01 / Explore. Engineer. Solve. | `/` & `/discover` | `philosophy-triad` | Anchor the three-part operating philosophy (mirrored by 3-slab prism motif!) | `C-04` (`InView`) + hairline architectural dividers | Static `content/discover.ts` |
| 01 / A different starting point | `/discover` | `starting-point` | Problem-first engagement framing | `C-17` (subtle sticky split band) + `C-04` | Static `content/discover.ts` |
| 01 / Experience invitation | `/` & `/discover` | `experience-invite` | Bridge to `/experience` (`Experience AI` CTA) | Dark framed band (`C-08`) + `C-01` (`Button`) | Link → `/experience` |
| 01 / Closing invitation | `/` & `/discover` | `closing-invite` | *"What would you like AI to help you achieve?"* (`Bring us a challenge`) | Minimal dark footer transition band + `C-01` | Link → `/contact` |
| 02 / AI Possibilities intro + 9 domains (`Generative AI`, `Agentic AI`, `Machine learning`, `Computer vision`, `Voice intelligence`, `Document intelligence`, `Data intelligence`, `Intelligent automation`, `Multimodal AI`) | `/possibilities` | `possibilities-intro`, `capabilities-atlas` | Explore 9 capabilities cleanly without SaaS card overload | **A:** `C-05` (`MorphingDialog`) numbered index `01–09` / **B:** `C-06` (`OrbitingCircles`) spatial explorer + list fallback | Static `content/possibilities.ts` (9 items) |
| 03 / Business Applications intro + 6 scenarios (`Make knowledge accessible`, `Simplify document-heavy work`, `Improve customer interactions`, `Coordinate repetitive workflows`, `Make data easier to understand`, `Connect fragmented systems`) | `/applications` | `applications-intro`, `scenarios-sequence`, `workflow-comparison` | Challenge-first storytelling with direct links to corresponding simulations | `C-17` (sticky dual-pane) + `C-12` (`react-compare-slider` for illustrative before/after) + `C-01` links | Static `content/applications.ts` → deep-link `/experience#<demo>` |
| 04 / Experience AI intro + Shared controls (`Start experience`, `View how it works`, `Reset`, `Discuss a similar challenge`, `"Interactive simulation"` label) | `/experience` | `experience-shell` | Honest, deterministic, resettable sandbox hub | `C-01` (`Badge`, `Tabs`, `Button`, `Dialog`) + `C-04` (`TransitionPanel`) | Local `lib/simulations/types.ts` |
| 04 / Demo 1: Knowledge assistant | `/experience` (`?demo=knowledge` / `/experience#knowledge`) | `demo-knowledge` | Select leave-policy question → prepared answer + highlighted source + limitations | `C-13` (`prompt-kit` subset) + `C-01` (`Card`, `Badge`) | `lib/simulations/knowledge.ts` |
| 04 / Demo 2: Document intelligence | `/experience` (`#document`) | `demo-document` | Sample invoice → clickable bounding boxes + extracted table + review flag | `C-16` (HTML/SVG invoice overlay) + `C-01` (`Table`, `Badge`) | `lib/simulations/document.ts` |
| 04 / Demo 3: Agent workflow | `/experience` (`#agent`) | `demo-agent` | Classify customer request → step-by-step tools → **Approve/Reject** simulated action | `C-07` (`AnimatedBeam` + clickable step nodes) + mobile vertical stepper | `lib/simulations/agent.ts` |
| 04 / Demo 4: Conversation assistant | `/experience` (`#conversation`) | `demo-conversation` | Branching predefined choices → suggested answer or human escalation | `C-13` (`prompt-kit` bubbles) + `C-01` choice pills | `lib/simulations/conversation.ts` |
| 04 / Demo 5: Decision intelligence | `/experience` (`#decision`) | `demo-decision` | Filter sample sales period/category → calculated charts + rule-based observations | `C-14` (`shadcn/ui` `recharts`) + `C-01` (`Select`, `Table`) | `lib/simulations/decision.ts` |
| 05 / Technology & Research (6 topics: retrieval & grounding, agent orchestration, memory, evaluation, multimodal systems, responsible AI) | `/technology` | `tech-intro`, `tech-architecture`, `tech-topics` | Transparent engineering foundations (*illustrative*, reviewed only) | `C-07` (`AnimatedBeam` illustrative system diagram) + `C-01` (`Accordion` / `Tabs`) + `C-08` | Static `content/technology.ts` |
| 05 / Careers (`Build what comes next.`, empty state) | `/careers` | `careers-hero`, `careers-openings` | Honest hiring stance; approved empty state | `C-01` (`Card`, `Separator`, `Button`) + `C-03` | Static `content/careers.ts` (`openRoles: []`) |
| 05 / Contact (`Bring us a challenge`, 4 fields, privacy note, states) | `/contact` | `contact-intro`, `contact-form` | Validated enquiry UI without faking submission when endpoint is unset | `C-01` (`Input`, `Textarea`, `Label`, `Button`, `Alert`) | `lib/contact/config.ts` (`endpointConfigured: false`) |
| 05 / Footer (`KADIT.ai — AI exploration. Engineering. Business solutions.`, links, Privacy placeholder) | Global | `site-footer` | Persistent clean anchor & legal transparency | Custom layout using `C-01` links + `C-08` subtle rule | Static `content/navigation.ts` |
| 05 / Privacy notice (placeholder flagged as launch blocker) | `/privacy` | `privacy-placeholder` | Transparently indicate approved legal text is required before launch | `C-01` (`Card`, `Badge`) | Static `content/legal.ts` |

---

## 3. Verification Notes on Component Reuse

- Zero Pro/paid components included.
- Zero third-party watermarks (Spline excluded, React Flow excluded unless user requests pan/zoom with attribution).
- Exact `@react-bits` and `@magicui` CLI registry identifiers will be confirmed right before running installs in Phase D.
