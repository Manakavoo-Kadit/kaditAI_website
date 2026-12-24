# KADIT.ai — Website Experience Architecture (Phase C)

> Status: **Architecture proposal — awaiting Phase D visual selection.**
> Guiding principle: **Lead with what AI enables, then reveal how it works.** Visual-first storytelling, short editorial statements, dark obsidian opening transitioning calmly into light alabaster reading surfaces, immediate access to every route.

---

## 1. Site Map & Navigation Architecture

```mermaid
flowchart LR
    Entry["/ — Entry Experience (Dark Stage → Light Editorial)"]
    Discover["/discover — Perspective & Philosophy"]
    Poss["/possibilities — 9 AI Domains Atlas"]
    Apps["/applications — 6 Business Scenarios"]
    Exp["/experience — 5 Interactive Simulations"]
    Tech["/technology — Illustrative Architecture & 6 Topics"]
    Careers["/careers — Empty State (Approved Copy)"]
    Contact["/contact — Bring Us a Challenge"]
    Privacy["/privacy — Pending Legal Placeholder"]

    Entry --> Discover
    Entry --> Exp
    Entry --> Contact
    Apps -- "deep link ?demo=" --> Exp
    Exp -- "Discuss a similar challenge" --> Contact
    Poss --> Apps
    Tech --> Exp
```

### Persistent Hybrid Navigation Bar
- **Left:** `KADIT.ai` typographic wordmark (links to `/`, returns to entry experience).
- **Right:** Two high-clarity pill controls (inspired by directly inspected `lusion.co`):
  1. Primary CTA pill: **`Bring us a challenge`** (routes to `/contact`).
  2. Editorial menu trigger pill: **`Menu ••`** (toggles to **`Close :`** when open).
- **Adaptive Polarity:** Uses `useSurfacePolarity` (`IntersectionObserver` watching `data-surface="dark" | "light"` bands) so ink, borders, and pill fills seamlessly invert to maintain ≥4.5:1 contrast over both obsidian and alabaster surfaces.
- **Full-Screen Editorial Menu Overlay (`shadcn/ui` `Sheet` restyled):**
  - *Primary Variant (Concept A):* Right-aligned floating 3-card modular stack over a subtle frosted scrim — **Card 1:** Primary routes (`Discover`, `AI Possibilities`, `Business Applications`, `Experience AI`, `Technology & Research`, `Careers`) with active mineral dot & monospace index (`01`–`06`); **Card 2:** Short positioning prompt + direct `Bring us a challenge` action; **Card 3:** High-contrast dark obsidian shortcut card (`Experience AI ↗` — 5 interactive simulations).
  - *Secondary Variant (Concept B):* Expansive full-bleed typographic editorial index for Phase D comparison.
- **Direct Reachability:** Every route loads independently via URL with full SSR HTML; zero animation gates or mandatory intro sequences.

---

## 2. Dark-to-Light Hybrid Journey

1. **Opening Breath (`/` dark obsidian stage):** Minimal distraction, sculptural 3D motif communicating *intelligence, interconnected systems, or transformation* (Three-Slab Glass Prism or Bas-Relief Stone Surface), single sharp opening statement, scroll cue with ≥4.5:1 contrast.
2. **Threshold Transition:** Calm tonal shift (`#090B0E` obsidian stage → `#F7F6F2` warm alabaster reading canvas) — framed rounded viewport boundary (Concept A) or seamless full-bleed tonal seam / subtle Shader Field accent (Concept B).
3. **Editorial Exploration (`/` continuation, `/discover`, `/possibilities`, `/applications`):** Light architectural plaster canvas, generous negative space, crisp 1px hairlines, numbered monospace eyebrows (`01 / DISCOVER`), zero cluttered SaaS cards.
4. **Framed Dark Interactive Windows (`/experience`, `/technology`, selected `/applications` diagrams):** Whenever the user shifts from *reading* to *seeing intelligence work*, content sits inside a **rounded dark obsidian viewport stage** with subtle `+` registration ticks (inspired by Lusion). This keeps the site calm while making simulations feel focused and tactile.
5. **Closing Transition Band (`site-footer` threshold):** Dark `#090B0E` closing invitation band (*"What would you like AI to help you achieve?"* + `Bring us a challenge`), followed by the clean minimal footer.

---

## 3. Progressive Disclosure & Narrative Flow

| User Intent | First Glance (Scannable) | On Interaction (Depth) | Next Action |
|---|---|---|---|
| **Understand KADIT** | Opening statement + *"Explore. Engineer. Solve."* | `/discover` narrative & engagement starting point | `Experience AI` or `Bring us a challenge` |
| **Explore Capabilities** | 9 numbered AI domains (or spatial orbital atlas) | Click/Enter opens `MorphingDialog` / detail drawer with concise summary | Jump to related Business Application |
| **Connect to Business** | 6 challenge-first scenarios (*"Start with the challenge, not the technology."*) | Sticky dual-pane illustrative visual + optional before/after slider | Deep-link to matching simulation (`/experience?demo=...`) |
| **See How It Works** | 5 clearly labelled **Interactive simulation** workspaces | `Start experience`, interact with sample data, `View how it works`, `Reset` | `Discuss a similar challenge` → `/contact` |
| **Inspect Engineering** | Conceptual dark-framed architecture (*"Illustrative"*) | Expandable 6 reviewed topic areas (`retrieval`, `orchestration`, `memory`, `evaluation`, `multimodal`, `responsible AI`) | `Bring us a challenge` |

---

## 4. Cross-Device & Reduced-Motion Experience Principles

- **No Scroll Hijacking:** Native browser scroll across all routes; `window.scrollY`, anchor links, browser back/forward, and keyboard PageDown/Space work naturally.
- **No Resize Reloads:** Unlike `lusion.co` and `immersive-g.com` (observed reloading on mobile viewport resize), KADIT smoothly swaps between `<Canvas>` and `<StaticPoster>` via React media/capability state without flickering or blanking.
- **Single Canvas Rule:** Never mount more than **one** active WebGL `<Canvas>` per route; dispose cleanly when off-screen or switching pages.
- **Mobile First Clarity (`390×844`):** Editorial typography scales smoothly (`clamp()`); simulations stack vertically (`Prompt/Controls` → `Visual Output/Source`); Agent Workflow automatically switches from horizontal `AnimatedBeam` nodes to a crisp vertical interactive stepper.
- **Honesty & Trust Signals:** Every demo displays **`INTERACTIVE SIMULATION`** visibly beside its title; every sample dataset notes illustrative/sample figures; Careers displays the approved empty state; Contact never fakes submission success.

---

## 5. Pending Reference Checks (Optional Non-Blocking)

A brief targeted Chrome check of `igloo.inc`, `tribe.ai`, and `faculty.ai` could not run because Chrome remote debugging (`DevToolsActivePort`) was unavailable at execution time. Findings from `lusion.co` and `immersive-g.com` (both `LIVE INSPECTED`) plus secondary documentation remain our active reference foundation; those 3 optional visual checks can be run anytime Chrome debugging is enabled.
