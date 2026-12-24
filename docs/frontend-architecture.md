# KADIT.ai — Frontend Technical Architecture (Phase C)

> Status: **Architecture plan — no app scaffolded, no packages installed yet.**
> Target location: `d:\project\kadit.ai\website_1\frontend\` (`npm`, `docs/` remains at repo root).

---

## 1. Stack & Pinned Major Versions

| Layer | Technology | Version Target | License |
|---|---|---|---|
| Framework | Next.js (App Router) | `15.x` | MIT |
| UI Runtime | React / React DOM | `19.x` | MIT |
| Language | TypeScript (`strict: true`) | `5.x` | Apache-2.0 |
| Styling | Tailwind CSS (CSS-first `@theme inline`) | `4.x` | MIT |
| Accessible Controls | `shadcn/ui` (Radix UI primitives) + `lucide-react` | Current compatible | MIT / ISC |
| Animation | `motion` (`motion/react`) + `Motion Primitives` | `12.x` | MIT |
| 3D Engine | `three` + `@react-three/fiber` + `@react-three/drei` | `R3F 9.x`, `Drei 10.x` | MIT |
| Charts | `recharts` (via `shadcn/ui` Charts) | Compatible w/ React 19 | MIT |
| Comparisons | `react-compare-slider` | Latest MIT | MIT |
| Optional Fallback Shader | `ogl` (only if `Shader Field` is selected in Phase D!) | Latest MIT | MIT |
| Testing | Playwright (added in Phase D/H) | Latest Apache-2.0 | Apache-2.0 |

> **Compatibility Rule (`next.config.mjs`):** Set `transpilePackages: ['three', '@react-three/drei']` and keep static-export friendliness (`images: { unoptimized: true }` if deploying statically; confirm final `output: 'export'` setting in Phase G once Contact endpoint runtime is chosen).

---

## 2. Directory Structure (`frontend/`)

```text
frontend/
├── public/
│   └── assets/
│       ├── posters/                 # Static high-res WebP/PNG renders of 3D motifs (fallback & mobile)
│       ├── textures/                # Optional 1K CC0 Poly Haven normal/roughness maps (WebP/JPG)
│       └── hdri/                    # Optional 1K CC0 HDRI (skip if Lightformers alone suffice — 0 KB!)
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout: fonts, MotionConfig, Header, EditorialMenu, Footer, SkipLink
│   │   ├── globals.css              # Tailwind v4 @import + @theme inline tokens (light, dark, accent, motion)
│   │   ├── not-found.tsx            # Minimal architectural 404 page
│   │   ├── error.tsx                # Client error boundary fallback
│   │   ├── page.tsx                 # `/` — Entry experience (Server Component shell + lazy 3D client slot)
│   │   ├── discover/page.tsx        # `/discover`
│   │   ├── possibilities/page.tsx   # `/possibilities` (9 AI domains)
│   │   ├── applications/page.tsx    # `/applications` (6 business scenarios)
│   │   ├── experience/page.tsx      # `/experience` (5 deterministic simulations)
│   │   ├── technology/page.tsx      # `/technology` (illustrative architecture + 6 topics)
│   │   ├── careers/page.tsx         # `/careers` (approved empty state)
│   │   ├── contact/page.tsx         # `/contact` (validated form UI + unconfigured endpoint state)
│   │   ├── privacy/page.tsx         # `/privacy` (explicit pending-legal-approval placeholder)
│   │   └── playground/              # Phase D isolated preview routes (excluded/removed before Phase I release!)
│   │       ├── layout.tsx           # Playground toolbar: font switcher, motif switcher, reduced-motion preview
│   │       ├── page.tsx             # Index of all isolated previews + 2 composed concepts
│   │       ├── typography/page.tsx
│   │       ├── scenes/page.tsx      # Glass Prism vs Bas-Relief vs Shader Field + fallback preview
│   │       ├── navigation/page.tsx  # Restyled Sheet editorial overlay preview
│   │       ├── transitions/page.tsx # Dark-to-light seam & polarity transition previews
│   │       ├── atlas/page.tsx       # MorphingDialog index vs OrbitingCircles spatial explorer
│   │       ├── applications/page.tsx# Sticky dual-pane + react-compare-slider
│   │       ├── demos/page.tsx       # Agent AnimatedBeam + invoice preview + prompt-kit
│   │       ├── concepts/
│   │       │   ├── concept-a/page.tsx  # Composed page-level Concept A (Obsidian Frame + Glass Prism + Instrument)
│   │       │   └── concept-b/page.tsx  # Composed page-level Concept B (Bas-Relief Plaster + Geist + Spatial Orbit)
│   ├── components/
│   │   ├── layout/                  # SiteHeader (adaptive polarity), EditorialMenu (3-card Sheet), SiteFooter, SkipLink
│   │   ├── editorial/               # OpeningSequence, StickyDualPane, RegistrationBar, SectionBand, TextReveals
│   │   ├── visual/                  # LazySceneHost, ThreeSlabPrism, BasReliefSurface, ShaderField, StaticPoster, GrainOverlay
│   │   ├── atlas/                   # PossibilitiesIndex (MorphingDialog), SpatialCapabilityOrbit (OrbitingCircles)
│   │   ├── demos/                   # SimulationShell + knowledge/, document/, agent/, conversation/, decision/
│   │   ├── magicui/                 # Adapted MIT Magic UI components (animated-beam, dot-pattern, orbiting-circles, text-reveal)
│   │   ├── motion-primitives/       # Adapted MIT Motion Primitives (text-effect, in-view, morphing-dialog, transition-panel)
│   │   ├── prompt-kit/              # Adapted MIT prompt-kit UI subset (message, prompt-suggestion, source)
│   │   └── ui/                      # shadcn/ui Radix primitives (button, sheet, badge, card, tabs, select, table, etc.)
│   ├── content/                     # Static typed copy modules mapped 1:1 to docs/content.md
│   │   ├── site.ts
│   │   ├── navigation.ts
│   │   ├── home.ts
│   │   ├── discover.ts
│   │   ├── possibilities.ts
│   │   ├── applications.ts
│   │   ├── technology.ts
│   │   ├── careers.ts
│   │   ├── contact.ts
│   │   └── legal.ts
│   ├── lib/
│   │   ├── utils.ts                 # cn() helper (clsx + tailwind-merge)
│   │   ├── hooks/                   # useReducedMotionSafe, useCanUseWebGL, useSurfacePolarity
│   │   ├── contact/                 # validation schema + endpoint integration boundary (endpointConfigured: false)
│   │   └── simulations/             # Pure deterministic state machines & JSON sample datasets
│   │       ├── types.ts
│   │       ├── knowledge.ts
│   │       ├── document.ts
│   │       ├── agent.ts
│   │       ├── conversation.ts
│   │       └── decision.ts
│   └── types/
├── tests/                           # Playwright specs (e2e/, a11y/, simulations/)
├── next.config.mjs
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## 3. Server vs. Client Component Boundaries

```mermaid
flowchart TD
    Root["app/layout.tsx (Server)"] --> Fonts["next/font/google (Server)"]
    Root --> MotionWrap["MotionProvider (Client: MotionConfig reducedMotion='user')"]
    MotionWrap --> Header["SiteHeader + EditorialMenu (Client: Sheet + polarity observer)"]
    MotionWrap --> Page["Route Page (Server: static copy + semantic HTML)"]
    MotionWrap --> Footer["SiteFooter (Server)"]
    Page --> Editorial["Editorial prose & headings (Server or thin Client reveal)"]
    Page --> Lazy3D["LazySceneHost (Client: next/dynamic ssr:false)"]
    Lazy3D --> Check{"Desktop + WebGL + !ReducedMotion?"}
    Check -- "Yes" --> R3F["R3F Canvas (suspended, IntersectionObserver pause)"]
    Check -- "No" --> Poster["StaticPoster (instant WebP/CSS fallback)"]
    Page --> Demos["ExperienceAI Simulations (Client: pure local state reducers)"]
```

- **Default to Server Components** for all route shells, semantic `<h1>`/`<h2>` typography, static `content/*.ts` copy, SEO metadata, footer, and Careers empty state.
- **Push `"use client"` strictly to leaves:** interactive menu `Sheet`, adaptive header polarity hook, motion reveal wrappers, `LazySceneHost`, `MorphingDialog` / `OrbitingCircles`, `react-compare-slider`, simulation panels, and Contact form validation.
- **Immediate HTML first:** Visible opening statement, navigation, and CTA render in SSR HTML *before* any 3D bundle downloads (protects LCP ≤2.5s!).

---

## 4. Lazy-Loaded 3D Rendering & Resource Lifecycle

1. **Dynamic import:** `const ThreeSlabPrism = dynamic(() => import('./ThreeSlabPrism'), { ssr: false, loading: () => <StaticPoster /> })`.
2. **Gating hook (`useCanUseWebGL`):** Checks `window.matchMedia('(min-width: 1024px)')`, `!(prefers-reduced-motion: reduce)`, WebGL context availability, and `navigator.hardwareConcurrency` (optional soft floor ≥4 cores). Otherwise renders `<StaticPoster />` with zero Three.js chunk download!
3. **Viewport pause:** Attach `IntersectionObserver` to the dark stage wrapper so `useFrame` stops advancing (or canvas unmounts/pauses via `frameloop="demand"`) when scrolled out of sight.
4. **GPU budget:** `dpr={[1, 1.5]}`, `MeshTransmissionMaterial` capped at `resolution={256}`–`384` and `samples={4}`–`6`, procedural geometries + Drei `<Lightformer>` studio rig (0 KB HDRI download unless CC0 HDRI improves refraction meaningfully in Phase D!).
5. **WebGL Context Loss & Cleanup:** Listen for `webglcontextlost` inside `onCreated` to switch gracefully to `<StaticPoster />`. Dispose custom geometries/materials/textures on unmount. Zero React error crash if GPU driver resets.

---

## 5. Static-First Content & Simulation Data Architecture

- **Zero CMS, zero database, zero AI API keys.**
- All public copy lives in typed `src/content/*.ts` objects derived verbatim from `docs/content.md`.
- All 5 simulations separate **UI rendering** (`src/components/demos/*`) from **pure deterministic logic & data** (`src/lib/simulations/*`) so calculations (decision charts, rule-based observations, agent approval reducer, branching dialogue paths) can be unit-tested cleanly without DOM flakiness.
- **URL deep-linking:** `/applications` links directly to `/experience?demo=knowledge`, `?demo=document`, `?demo=agent`, `?demo=conversation`, `?demo=decision` (wrapped in `<Suspense>` for static-export compatibility with `useSearchParams()`!).

---

## 6. Careers & Contact Integration Boundaries

- **Careers (`/careers`):** Static array `openRoles: CareerRole[] = []` in `src/content/careers.ts`. Renders approved empty state verbatim: *"No open roles are listed at the moment. Check back for future opportunities."* Application button appears **only** when a real role has a supported `applyUrl`/flow.
- **Contact (`/contact`):** Decoupled behind `src/lib/contact/config.ts`:
  - `CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? null`
  - **When `null` (current launch-prep state):** Client validation works fully (Name, Work email, Company optional, Challenge message), displays the required privacy note verbatim, and **honestly** shows an informational unconfigured-submission banner rather than simulating success!
  - **When approved in Phase G:** Wire to chosen endpoint (Formspree, Resend via Next API route, or serverless webhook) returning confirmed HTTP 2xx before showing *"Your enquiry has been submitted."*

---

## 7. Asset Loading, Error Boundaries & Playground Isolation

- **Fonts:** Self-hosted via `next/font/google` (`display: 'swap'`, `variable: '--font-display'`, `'--font-mono'`).
- **Images/Posters:** Static optimized WebP (`<Image priority>` on hero poster fallback only), explicit `width`/`height` to guarantee `CLS <= 0.1`.
- **Error boundaries:** Route-level `app/error.tsx`, `app/not-found.tsx`, plus a dedicated `SceneErrorBoundary` wrapping `<Canvas>` so any WebGL crash seamlessly shows `<StaticPoster />`.
- **Playground Exclusion (Phase I):** In Phase I, either delete `src/app/playground/` after graduating approved variants or guard it behind build-time exclusion so zero playground code, alternate font loads, or test harnesses ship to production.
