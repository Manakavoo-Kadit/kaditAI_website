# KADIT.ai — Design System Specification (Phase C)

> Status: **Architecture proposal — awaiting Phase D Playground visual validation.**
> Dual candidates remain intentionally **open** for side-by-side Phase D review:
> - **Typography:** Candidate A (`Instrument Sans` + `IBM Plex Mono`) vs. Candidate B (`Geist` + `Geist Mono`).
> - **3D Signature Motif:** Primary (`Three-Slab Glass Prism`) vs. Secondary (`Bas-Relief Stone Surface`) + optional `Shader Field` transition backdrop.

---

## 1. Visual Language & Polarity Strategy

**Architectural Luxury Editorial — Adaptive Hybrid Polarity**
- **Entry & Framed Interactive Stages (`dark` obsidian):** Dramatic depth, precision lighting, quiet specular glass refraction, crisp alabaster typography.
- **Reading & Editorial Pages (`light` alabaster/plaster):** Generous negative space, high-contrast ink, hairline structural rules, minimal chrome.
- **Single Chromatic Accent:** One restrained cool mineral accent (`glacier slate`) reserved for active states, focus rings, interactive beam highlights, and simulation state indicators. Zero neon gradients, zero glowing purple/cyan AI clichés.

---

## 2. Color Tokens (CSS Custom Properties for Tailwind v4 `@theme inline`)

> **Contrast Verification Note:** Hex pairs below are engineered to meet **WCAG 2.2 AA** (≥4.5:1 normal text, ≥3:1 large text & UI borders/focus rings). Automated contrast audit runs in Phase H (`/a11y-debugging`).

### Dark Environment Tokens (Entry Stage, Simulation Viewports, Overlay Accent Cards)

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--surface-obsidian-950` | `#090B0E` | Deepest canvas / WebGL stage backdrop | Base for dark entry & dark simulation frame |
| `--surface-obsidian-900` | `#0F1216` | Elevated card / panel inside dark stage | Subtle 1-step separation from 950 |
| `--surface-obsidian-800` | `#171C22` | Interactive hover / control surface on dark | Paired with `#F4F3EF` ink |
| `--border-dark-subtle` | `rgba(244, 243, 239, 0.12)` | Hairline 1px architectural divider on dark | Subtle structural framing |
| `--border-dark-strong` | `rgba(244, 243, 239, 0.24)` | Active control border / focus framing | Clear visual anchor |
| `--ink-on-dark-primary` | `#F4F3EF` | Primary headline & body on obsidian | >15:1 on `#090B0E` |
| `--ink-on-dark-secondary` | `#B2B8C0` | Supporting copy on obsidian | >8.5:1 on `#090B0E` |
| `--ink-on-dark-muted` | `#848D98` | Non-critical labels / indices (≥12px uppercase) | ~5.4:1 on `#090B0E` (passes AA!) |

### Light Environment Tokens (Editorial Reading Pages, Navigation Bar, Light Footer)

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--surface-alabaster-50` | `#F7F6F2` | Primary light editorial canvas (warm architectural plaster) | Avoids sterile stark `#FFFFFF` |
| `--surface-alabaster-100` | `#EEEDE8` | Subtle secondary band / table header / recessed well | Gentle tonal shift |
| `--surface-paper-0` | `#FFFFFF` | Crisp elevated card / modular menu card / sample invoice sheet | High-clarity document surface |
| `--border-light-subtle` | `rgba(17, 20, 24, 0.10)` | Hairline 1px editorial rule & registration ticks (`+`) | Quiet Swiss grid |
| `--border-light-strong` | `rgba(17, 20, 24, 0.22)` | Input border, active tab rule, interactive outline | Tactile clarity |
| `--ink-on-light-primary` | `#111418` | Primary display & body ink on alabaster | >16:1 on `#F7F6F2` |
| `--ink-on-light-secondary` | `#4A525D` | Secondary editorial copy & captions | >7.2:1 on `#F7F6F2` |
| `--ink-on-light-muted` | `#636C78` | Eyebrow labels, metadata, inactive tabs | ~4.8:1 on `#F7F6F2` (passes AA!) |

### Cool Mineral Accent & Semantic Simulation Tokens

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--accent-mineral-400` | `#8BAEC4` | Primary mineral highlight on **dark** surfaces (beams, active dots, focus rings) | ~8.2:1 on `#090B0E` |
| `--accent-mineral-600` | `#3B627A` | Primary mineral highlight on **light** surfaces (links, active indicator, focus rings) | ~6.0:1 on `#F7F6F2` |
| `--accent-mineral-tint-light` | `rgba(59, 98, 122, 0.08)` | Subtle citation/selection highlight on light pages | Grounding passages / active rows |
| `--accent-mineral-tint-dark` | `rgba(139, 174, 196, 0.14)` | Active node / step wash inside dark viewports | Agent workflow active state |
| `--status-review-light` | `#8A4B16` | Document review flag text on light surface (`#FDF4EC` bg) | >6.0:1 AA; restrained amber-ochre |
| `--status-review-dark` | `#E0A973` | Review / pending approval state on dark surface | >7.5:1 AA |
| `--status-ok-light` | `#235D47` | Confirmed / approved state on light surface (`#EDF5F1` bg) | >6.8:1 AA; muted forest-mineral |
| `--status-ok-dark` | `#7EC2A4` | Approved state on dark surface | >8.2:1 AA |
| `--status-error-light` | `#8E2B2B` | Validation / error / rejected state on light surface | >6.5:1 AA |
| `--status-error-dark` | `#E58B8B` | Error / rejected state on dark surface | >7.0:1 AA |

---

## 3. Typography System (Dual Candidates for Phase D Comparison)

All fonts are **SIL OFL 1.1**, self-hosted via `next/font/google` (zero external runtime CDN requests, zero FOUT/CLS).

| Role | Primary Candidate (`data-font="instrument"`) | Secondary Candidate (`data-font="geist"`) |
|---|---|---|
| **Display & Headings** | `Instrument Sans` (weights 400, 500, 600) | `Geist` (weights 400, 500, 600) |
| **Body & UI Copy** | `Instrument Sans` (400, 500) *(note: optional `Plus Jakarta Sans` check if long-form readability feels tighter)* | `Geist` (400, 500) |
| **Technical / Mono Labels** | `IBM Plex Mono` (400, 500) | `Geist Mono` (400, 500) |

### Modular Fluid Type Scale (`clamp()`)

| Token | Size (`min → max`) | Line Height | Tracking | Weight | Usage |
|---|---|---|---|---|---|
| `--text-display-xl` | `clamp(2.5rem, 5.2vw, 4.75rem)` | `1.04` | `-0.03em` | `400` / `500` | Entry statement (`Intelligence is a possibility.`), route H1s |
| `--text-display-lg` | `clamp(2rem, 3.6vw, 3.25rem)` | `1.08` | `-0.025em` | `400` / `500` | Section thesis statements (*Explore. Engineer. Solve.*) |
| `--text-heading-md` | `clamp(1.375rem, 2.2vw, 1.875rem)` | `1.2` | `-0.015em` | `500` | Domain titles, business scenario titles, overlay menu links |
| `--text-heading-sm` | `clamp(1.125rem, 1.4vw, 1.25rem)` | `1.3` | `-0.01em` | `500` | Demo titles, card headings |
| `--text-body-lg` | `clamp(1.0625rem, 1.2vw, 1.1875rem)` | `1.6` | `-0.005em` | `400` | Section intros & editorial lead copy |
| `--text-body-base` | `1rem` (`16px`) | `1.65` | `0` | `400` | Standard prose, form fields, simulation explanations |
| `--text-ui-sm` | `0.875rem` (`14px`) | `1.45` | `0` | `400` / `500` | Controls, buttons, structured invoice tables |
| `--text-mono-label` | `0.75rem` (`12px`) | `1.3` | `0.08em` | `400` / `500` | Uppercase indices (`01 / DISCOVER`), **`INTERACTIVE SIMULATION`** badge, registration marks |

> **Editorial Rule:** Limit prose measure to `max-w-[60ch]` for body paragraphs and `max-w-[18ch]`–`[24ch]` for display statements. Never use sub-12px body text.

---

## 4. Spacing, Layout Grid & Responsive Breakpoints

- **Base unit:** `4px` (`0.25rem`).
- **Outer editorial frame:** Generous gallery margins creating crisp architectural framing (`px-4 sm:px-6 md:px-10 lg:px-14`).
- **Max content container:** `max-w-[1440px] mx-auto` (dark hero stage and architectural bands can span up to `max-w-[1520px]` with rounded outer corners `rounded-[20px] md:rounded-[28px]`).
- **Grid:** 12-column desktop (`gap-6 lg:gap-8`), 8-column tablet (`gap-5`), 4-column mobile (`gap-4`).
- **Vertical section rhythm:**
  - Compact band: `py-16 md:py-20`
  - Editorial band: `py-24 md:py-32 lg:py-40`
  - Entry / transition pause: `min-h-[82svh]` (stage fits cleanly inside `1440×900` *and* `390×844` without awkward cut-offs!)

### Breakpoints (Tailwind Defaults)

| Name | Width | Primary Layout Behavior |
|---|---|---|
| Base (Mobile) | `< 640px` (`390×844` target) | Single-column editorial flow; static 3D poster fallback; stacked simulation panes; vertical workflow timeline; full-width overlay sheet |
| `sm` | `640px` | Roomier outer margins & 2-col micro metadata grids |
| `md` | `768px` (`768×1024` target) | Tablet 2-col domain/application split; compact horizontal controls; static poster or low-cost shader fallback |
| `lg` | `1024px` | Sticky dual-pane storytelling activates; live R3F canvas eligible on desktop GPUs; desktop 12-col asymmetry |
| `xl` / `2xl` | `1280px` / `1440px` | Full architectural negative space; framed dark stage + crisp `+` registration ticks |

---

## 5. Surfaces, Borders, Shadows & Depth

- **Flat architectural precision:** Rely on **tonal surface steps** (`#F7F6F2` → `#FFFFFF` → `#090B0E`) and **1px hairlines** (`--border-light-subtle` / `--border-dark-subtle`) rather than heavy drop shadows.
- **Border Radius Scale:**
  - Framed dark viewport / hero stage: `20px` (mobile) → `28px` (desktop).
  - Modular menu cards / simulation containers / dialogs: `16px`.
  - Controls, pills, badges: `9999px` (pill CTA & Menu trigger inspired by Lusion) or `8px` (form inputs & compact buttons).
  - Document invoice paper sheet: `8px` sharp architectural edge.
- **Elevation / Shadows (used sparingly):**
  - Floating modular menu cards: `0 24px 64px -16px rgba(9, 11, 14, 0.22)`
  - Light card hover / active popover: `0 8px 30px -12px rgba(17, 20, 24, 0.08)`
  - Inside dark stages: zero drop shadows; use hairline specular borders instead.
- **Optional subtle plaster/film grain:** Pure CSS inline SVG `feTurbulence` at `opacity: 0.028` (`pointer-events: none`, fixed/absolute layer) — 0 KB network overhead, adds tactile warmth to flat obsidian & alabaster surfaces.

---

## 6. Motion Tokens, Timing & Easing (Motion `motion/react`)

- **Primary Library:** `motion` (`motion/react` v12, **MIT**). Wrap app root in `<MotionConfig reducedMotion="user">`.
- **Single Responsibility:** Native browser scrolling everywhere; zero GSAP by default; zero scroll-jacking.

| Token | Value | Use |
|---|---|---|
| `--ease-editorial` | `[0.22, 1, 0.36, 1]` | Calm architectural deceleration (headlines, drawers, panels) |
| `--ease-crisp` | `[0.2, 0, 0, 1]` | Micro-controls, active indicator, hover states |
| `--dur-micro` | `180ms` | Button hover, focus ring, tab indicator |
| `--dur-ui` | `320ms` | Dialog/sheet open, simulation step transition, filter update |
| `--dur-editorial` | `580ms` | Headline entrance, section fade/rise (`y: 18 → 0`, `opacity: 0 → 1`) |
| `--stagger-tight` | `45ms` | Navigation links, badge lists |
| `--stagger-editorial` | `90ms` | Multi-line editorial statement reveals |

### Reduced-Motion & Low-Power Behavior (`prefers-reduced-motion: reduce`)
- **3D Scene:** Never mounts WebGL `<Canvas>`; displays crisp static high-resolution WebP poster render of the selected motif with subtle CSS tonal gradient.
- **Text & Layout Reveals:** Appear immediately at `opacity: 1, y: 0` with no blur/translation delay.
- **Animated Beams / Progress Indicators:** Static mineral stroke + clear directional arrow markers (no pulsing loop).
- **Transitions:** Instant opacity fade (`≤120ms`) or none; zero parallax, zero sticky scrub motion.

---

## 7. Accessibility Requirements (WCAG 2.2 AA Target)

- **Skip link:** First focusable element on every page (`Skip to main content`), jumping cleanly to `<main id="main-content">`.
- **Focus visibility:** `:focus-visible` renders a crisp `2px solid` ring in `--accent-mineral-600` (light) or `--accent-mineral-400` (dark) with `3px` offset. Never `outline: none` without replacement.
- **Split-text safety:** Every animated heading retains clean semantic text for screen readers (never expose duplicated per-character spans as seen on Lusion/Immersive Garden!).
- **Adaptive Header Contrast:** Fixed top bar detects active surface polarity (`light` vs `dark`) via intersection/data attribute so wordmark, CTA pill, and Menu pill always maintain ≥4.5:1 contrast.
- **Keyboard Operability:** Overlay menu (`Escape` closes, focus trap via Radix Dialog, focus returns to Menu trigger), `MorphingDialog` (`Escape` closes), `react-compare-slider` (`ArrowLeft`/`ArrowRight`), all 5 simulation demos (100% keyboard operable, no hover-only disclosures).
- **Live regions:** `aria-live="polite"` announces simulation state transitions (answer revealed, invoice field selected, agent approval status, conversation branch update, filter summary).
- **Canvas Semantics:** Decorative 3D canvas carries `aria-hidden="true"` and never contains essential copy.
