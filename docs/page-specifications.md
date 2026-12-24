# KADIT.ai — Page & Section Specifications (Phase C)

> Every route and major section below specifies content source (`docs/content.md`), goal, desktop/mobile composition, reusable components (`C-xx` from `docs/component-mapping.md`), interactions, motion, assets, transitions, and static fallbacks.

---

## Route 1: `/` — Entry Experience

- **Content Source:** `docs/content.md` → Brand positioning, `01 / Opening statement`, `Identity reveal`, `Explore. Engineer. Solve.`, `Experience invitation`, `Closing invitation`.
- **Objective:** Establish KADIT as an architectural luxury AI engineering partner with a distinctive opening — **not** a generic SaaS hero or logo wall.
- **Composition:**
  - *Stage (Dark Obsidian):* Rounded dark viewport inside warm alabaster margin (`Concept A`) or full-bleed obsidian (`Concept B`). Houses the signature 3D motif (`Three-Slab Glass Prism` or `Bas-Relief Stone Surface`) angled asymmetrically alongside the crisp opening statement (`<h1>`). Hairline `+   +   SCROLL TO EXPLORE   +   +` registration bar at bottom edge.
  - *Identity Reveal (Light Alabaster):* Generous negative space, single centered-left thesis line transitioning to concise paragraph (`max-w-[52ch]`).
  - *Philosophy Triad (`Explore. Engineer. Solve.`):* 3 architectural columns separated by 1px vertical rules (`01 Explore`, `02 Engineer`, `03 Solve`).
  - *Experience Invitation (Framed Dark Band):* Concise invitation + single `Experience AI` CTA button bridging to `/experience`.
  - *Closing Invitation (Dark Footer Band):* *"What would you like AI to help you achieve?"* + `Bring us a challenge` pill button.
- **Desktop (1440×900):** Dark stage fits cleanly above the fold (`min-h-[82svh]`, header visible); 3D motif sits right ~45%, copy left ~55%; 3-column triad below.
- **Mobile (390×844):** Stacked vertical opening: concise `<h1>` first, crisp static poster render of the motif below (`aspect-[4/3]`), full-width primary link, single-column triad with hairline horizontal rules.
- **Components:** `C-10` (3D motif) / `StaticPoster`, `C-03` (`TextEffect`), `C-09` (`TextReveal`), `C-04` (`InView`), `C-08` (`DotPattern`), `C-01` (`Button`).
- **Interactions:** Subtle pointer parallax on desktop 3D motif; scroll gently advances prism slab alignment / light angle; direct CTAs to `/experience`, `/discover`, `/contact`.
- **Motion:** Calm opening reveal (`580ms`, `[0.22, 1, 0.36, 1]`), subtle `InView` fade lifts (`once: true`). Zero scroll hijacking or preloader lock.
- **Assets:** Self-hosted procedural R3F scene (0 KB external model) + pre-rendered `public/assets/posters/hero-motif-dark.webp` (fallback).
- **Static / Reduced-Motion Fallback:** `<StaticPoster>` renders immediately with zero Three.js chunk download; text at full opacity immediately.

---

## Route 2: `/discover` — Perspective & Approach

- **Content Source:** `docs/content.md` → `01 / Identity reveal`, `Explore. Engineer. Solve.`, `A different starting point`, `Experience invitation`, `Closing invitation`.
- **Objective:** Replace a conventional corporate "About Us" page with a crisp editorial manifesto explaining how KADIT thinks (*problem-first, honest engineering*).
- **Composition:** Light alabaster editorial layout: oversized route `<h1>` + monospace eyebrow `01 / DISCOVER`, quiet `TextReveal` manifesto, sticky dual-pane *A different starting point* section (`Understand` → `Explore` → `Architect` → `Decide`), bridging CTA band to `/possibilities` and `/experience`.
- **Desktop / Mobile:** Asymmetric 12-col editorial grid (`col-span-5` sticky heading / `col-span-7` reading sequence) collapsing cleanly to single column on `< 1024px`.
- **Components:** `C-03`, `C-09`, `C-17` (`StickyDualPane`), `C-04`, `C-01`.
- **Interactions / Motion:** Progressive word emphasis via native scroll (`TextReveal`, disabled under reduced motion), crisp link transitions.
- **Assets:** Optional CC0 subtle stone/grain CSS overlay (0 KB network).
- **Fallback:** All prose readable immediately in SSR HTML; no locked states.

---

## Route 3: `/possibilities` — AI Possibilities (9 Domains)

- **Content Source:** `docs/content.md` → `02 / AI Possibilities` (intro + exact 9 domains: Generative AI, Agentic AI, Machine learning, Computer vision, Voice intelligence, Document intelligence, Data intelligence, Intelligent automation, Multimodal AI).
- **Objective:** Help visitors grasp breadth of AI capabilities cleanly without generic SaaS card grids or invented metrics.
- **Composition:**
  - *Intro Band:* Clean light alabaster header (`02 / AI POSSIBILITIES`) + short intro.
  - *Primary Candidate (Atlas Index):* Full-width hairline-ruled architectural list (`01`–`09`), monospace index, large domain title, minimal subtle geometric SVG motif on right, click/Enter opens `MorphingDialog` showing exact approved description + link to matching Business Application / Experience demo.
  - *Secondary Candidate (Spatial Explorer — compare in Phase D):* Magic UI `OrbitingCircles` placing the 9 domains across 2 concentric architectural rings around a quiet `Intelligence` center, paired with a synchronized accessible list/tab toggle so keyboard & mobile users always have direct linear access.
- **Desktop / Mobile:** Desktop shows hairline 9-row editorial index (or orbital ring + side detail card); mobile shows clean stacked interactive accordion/dialog rows (orbital ring collapses to list on `< 768px`!).
- **Components:** `C-05` (`MorphingDialog`) **or** `C-06` (`OrbitingCircles`), `C-01` (`Badge`, `Button`), `C-08`, `C-15`.
- **Interactions / Motion:** Click/Enter/Space expands domain detail; Escape closes & returns focus; smooth `layoutId` morph (`320ms`). Hover never hides exclusive info.
- **Assets:** Reusable thin monochrome SVG motifs for 9 domains (no stock AI images).
- **Fallback:** Complete semantic `<section>`/`<ul>` list renders cleanly with zero motion.

---

## Route 4: `/applications` — Business Applications (6 Scenarios)

- **Content Source:** `docs/content.md` → `03 / Business Applications` (intro + 6 scenarios + exact `Explore:` & `Discuss your workflow` actions).
- **Objective:** Challenge-first storytelling linking everyday business friction directly to interactive simulations.
- **Composition:**
  - *Sticky Dual-Pane Editorial Walkthrough:* Left column scrolls through 6 concise challenge narratives (`01`–`06` with `Explore: Knowledge assistant` etc.); right column holds a **sticky rounded dark obsidian viewport** rendering an illustrative minimalist workflow diagram synced to the active challenge + direct button into `/experience?demo=<id>`.
  - *Illustrative Comparison Band:* `react-compare-slider` comparing a conceptual **Fragmented manual process** vs. **AI-assisted workflow with human oversight** (explicitly labelled *"Illustrative conceptual comparison"*).
  - *Closing Scenario (`Connect fragmented systems`):* Routes CTA `Discuss your workflow` to `/contact`.
- **Desktop / Mobile:** Sticky dual-pane on `lg+`; stacked card-above-diagram sequence on `< 1024px`. Compare slider supports touch drag + `ArrowLeft`/`ArrowRight`.
- **Components:** `C-17` (`StickyDualPane`), `C-12` (`react-compare-slider`), `C-08` (`DotPattern`), `C-01` (`Button`, `Badge`), `C-04`.
- **Interactions / Motion:** Active challenge cross-fades the right dark stage (`320ms`, `AnimatePresence`); direct deep links to `/experience?demo=...`.
- **Assets:** Lightweight inline SVG conceptual diagrams inside dark stage (zero raster bloat).
- **Fallback:** All 6 scenarios visible sequentially; compare slider remains fully accessible with static left/right summary labels under reduced motion.

---

## Route 5: `/experience` — Experience AI (5 Interactive Simulations)

- **Content Source:** `docs/content.md` → `04 / Experience AI` (intro + 5 demos + shared controls + mandatory **`Interactive simulation`** label beside every demo title).
- **Objective:** Let visitors safely experience how AI assists knowledge, documents, workflows, conversations, and data — **100% deterministic frontend sample data, zero API keys or backend**.
- **Composition:**
  - Light alabaster header with honest framing notice (*"sample data and predefined scenarios; not live AI services"*).
  - Clean horizontal pill selector (sticky sub-bar or `shadcn/ui` `Tabs`) switching between the 5 simulations (URL synced via `?demo=`).
  - **Shared Framed Dark Simulation Shell** (`SimulationShell`):
    - Header row: Demo title + **`INTERACTIVE SIMULATION`** monospace badge (`C-01` `Badge`).
    - Control strip: `Start experience` · `View how it works` (opens concise dialog explaining local rules & limitations) · `Reset` · `Discuss a similar challenge` (links to `/contact`).
    - Active dark/light hybrid workspace inside rounded viewport:
      1. **Knowledge assistant (`knowledge`):** `prompt-kit` question chips → prepared answer + linked citation chip highlighting exact passage in sample leave-policy doc + limitations note.
      2. **Document intelligence (`document`):** Choose between 2 crisp HTML/SVG sample invoices → toggle/click highlighted bounding boxes synced bidirectionally with structured extracted table + amber review flag (*"Sample mismatch flagged for human validation"*).
      3. **Agent workflow (`agent`):** Click `Start experience` → Magic UI `AnimatedBeam` progresses through `Request` → `Classify` → `Policy Check` → `Draft Action` → **Human Gate (`Approve` / `Reject` buttons)** → final recorded status. (Vertical interactive stepper on mobile!)
      4. **Conversation assistant (`conversation`):** `prompt-kit` message bubbles + selectable branching response pills (zero fake free-text AI input!) → suggested answer **or** `Escalate to human` branch with simulated handoff summary.
      5. **Decision intelligence (`decision`):** Period & Category `Select` filters on local sample sales JSON → `shadcn/ui` `recharts` bar/line charts + deterministic rule-based observations + accessible summary `<table>`.
- **Desktop / Mobile:** Spacious 2-pane simulation stage on desktop (`lg+`); clean vertical stack on mobile (`390×844`) with zero horizontal overflow.
- **Components:** `C-01`, `C-04` (`TransitionPanel`), `C-07` (`AnimatedBeam`), `C-13` (`prompt-kit`), `C-14` (`recharts`), `C-16` (invoice overlay).
- **Fallback:** Every demo handles empty/idle/active/error/reset cleanly; `aria-live="polite"` announces state changes; static beams under reduced motion.

---

## Route 6: `/technology` — Technology & Research

- **Content Source:** `docs/content.md` → `05 / Technology & Research` (6 topics: retrieval & grounding, agent orchestration, memory, evaluation, multimodal systems, responsible AI; *"Label conceptual architectures as illustrative."*).
- **Objective:** Demonstrate disciplined engineering thinking without unreviewed claims or hype.
- **Composition:** Light editorial header → framed dark rounded **Illustrative Conceptual Architecture** diagram (`AnimatedBeam` connecting `Inputs` → `Retrieval / Grounding` → `Orchestration` → `Memory & Tools` → `Evaluation & Human Oversight`, visibly labelled **`ILLUSTRATIVE ARCHITECTURE`**) → 6 expandable architectural topic notes (`Accordion` with concise placeholder/reviewed-status guidance) → note that experiments publish only when internally reviewed.
- **Desktop / Mobile:** Horizontal beam architecture on `lg+`; vertical clean node stack on mobile.
- **Components:** `C-07` (`AnimatedBeam`), `C-08`, `C-01` (`Accordion`, `Badge`), `C-04`.
- **Fallback:** Static hairline connector lines with directional arrows when reduced motion is enabled.

---

## Route 7: `/careers` — Careers

- **Content Source:** `docs/content.md` → `05 / Careers` (*"Build what comes next."* + approved empty state: *"No open roles are listed at the moment. Check back for future opportunities."*).
- **Objective:** Warm, honest recruiting presence without fabricated roles or broken application forms.
- **Composition:** Minimal light alabaster editorial page with headline, concise philosophy statement, subtle hairline divider, and clean empty-state card. `Submit an application` button intentionally **omitted** while `openRoles.length === 0`. Secondary quiet link to `/contact` (`Bring us a challenge`).
- **Components:** `C-03`, `C-01` (`Card`, `Button`, `Separator`).
- **Static Fallback:** 100% SSR static HTML; zero client state needed.

---

## Route 8: `/contact` — Bring us a challenge

- **Content Source:** `docs/content.md` → `05 / Bring us a challenge` (intro, exact 4 labels: `Name`, `Work email`, `Company (optional)`, `What would you like to achieve?`, `Send enquiry`, success/error strings, privacy note verbatim).
- **Objective:** Frictionless, trustworthy enquiry intake without ever simulating fake submission success.
- **Composition:** Asymmetric 2-column light editorial layout: left column holds concise invitation + expectations + privacy reminder; right column holds crisp paper-white form card with high-contrast borders, accessible field errors, loading/pending state, and honest unconfigured-endpoint notice when `CONTACT_ENDPOINT === null` (until approved in Phase G).
- **Desktop / Mobile:** 5/7 split on `lg+`; single column on mobile with generous `44px+` touch targets.
- **Components:** `C-01` (`Input`, `Textarea`, `Label`, `Button`, `Alert`, `Card`), `C-03`.
- **Accessibility:** Explicit `<label htmlFor>`, `aria-invalid`, `aria-describedby` linking validation messages, `role="status"` / `role="alert"` on submit feedback.

---

## Route 9: `/privacy` — Privacy Notice (Placeholder)

- **Content Source:** `docs/content.md` → Footer (*"Privacy notice (approved text required)."*).
- **Objective:** Satisfy footer link integrity without publishing invented legal text.
- **Composition:** Minimal light editorial card clearly flagged **`PENDING LEGAL APPROVAL — LAUNCH BLOCKER`**, noting that approved privacy, retention, and contact-processing text must be supplied before production deployment.
- **Components:** `C-01` (`Card`, `Badge`).
