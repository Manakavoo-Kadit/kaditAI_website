# KADIT.ai — Interactive AI Demonstrations Research (Phase B)

> Status: **Verified reusable open-source implementations & libraries.**
> Scope guardrail: **Zero AI API keys, zero backend calls, zero fake live AI responses.** Every demo must display **“Interactive simulation”** beside its title, run deterministically from local TypeScript/JSON sample data, and include **`Start experience`**, **`View how it works`**, **`Reset`**, and **`Discuss a similar challenge`** controls.

---

## Shared Simulation Shell (Reused Across All 5 Demos)

- **UI Foundation:** `shadcn/ui` (**MIT**) — `Card`, `Badge` (`Interactive simulation`), `Button`, `Tabs` (for `Simulation` / `How it works` / `Limitations`), `Dialog`/`Sheet` (inspect how it works), `Accordion`, `Select`.
- **State Transitions:** `Motion Primitives` `TransitionPanel` (**MIT**) or `motion/react` `AnimatePresence` (**MIT**).
- **Visual Frame:** Rounded dark obsidian viewport stage framed inside the calm light editorial `/experience` page, accented by subtle hairline `+` registration ticks (inspired by Lusion's directly inspected hero frame).
- **Data Architecture:** Pure local JSON/TS modules inside `frontend/lib/simulations/` — 100% deterministic, unit-testable, zero network dependencies.

---

## Demo 1 — Knowledge Assistant (`P1`)

*Prompt: "What is the sample company's leave policy?" → Select question → reveal prepared answer + highlighted source passage + limitations.*

| Option | Library / Implementation | Live Demo / Repo | License | Dependencies | Complexity | Reuse |
|---|---|---|---|---|---|---|
| **A (Recommended)** | **`ibelick/prompt-kit`** building blocks (subset: `Message`, `PromptSuggestion`, `Source`) + custom split source-passage highlighter | https://github.com/ibelick/prompt-kit *(docs: prompt-kit.com)* | **MIT** | `shadcn/ui`, Tailwind CSS, `lucide-react` | Low | **Adapt** |
| **B** | Pure **`shadcn/ui`** split-pane layout (`Card` + `Tabs` + clickable `<mark>` citation scroll-to-passage) | https://ui.shadcn.com/ | **MIT** | Radix UI, Tailwind CSS | Low | **Direct reuse** |
| **C** | **Vercel AI Elements** (`vercel/ai-elements`) | https://github.com/vercel/ai-elements | Open source (verify exact LICENSE file in repo before adopting; designed for Vercel AI SDK) | AI SDK + shadcn/ui | Medium (pulls SDK expectations we don't need) | **Inspiration / Avoid SDK bloat** |

- **Accessibility & Mobile:** Keyboard-selectable sample questions; clicking a citation badge smoothly scrolls and announces the highlighted passage (`aria-live="polite"`); stacks vertically (`Answer` → `Source Document`) on 390px mobile.

---

## Demo 2 — Document Intelligence (`P1`)

*Prompt: "Explore a sample invoice." → Choose sample document → reveal annotated bounding-box fields + structured details + human review flag.*

| Option | Library / Implementation | Live Demo / Repo | License | Dependencies | Complexity | Reuse |
|---|---|---|---|---|---|---|
| **A (Recommended)** | **Static crisp HTML/SVG Sample Invoice + Absolute Coordinate Overlay** (bidirectional hover/focus sync between field list & invoice box) | Custom thin React component on `shadcn/ui` `Card`/`Badge`/`Table` | **MIT** (owned) | Zero extra PDF runtime deps! | Low | **Direct pattern** |
| **B** | **`react-pdf`** (`wojtekmaj/react-pdf`) + SVG/HTML bounding box overlay | https://github.com/wojtekmaj/react-pdf | **MIT** (wraps Mozilla `pdf.js` **Apache 2.0**) | `react-pdf`, `pdfjs-dist` worker (~300KB+ gzipped) | Medium (worker config + Next.js SSR disable + zoom coordinate scaling) | **Adapt** — only needed if rendering real binary `.pdf` files |

- **Why Option A beats Option B for launch:** For predefined sample invoices, a crisp vector HTML/SVG invoice mock renders instantaneously (~0 KB worker overhead), scales razor-sharp on retina/mobile, never drifts bounding boxes on zoom, supports native keyboard tabbing into each highlighted field, and makes it 100% transparent that this is a *sample simulation* (not arbitrary PDF upload OCR).
- **Accessibility & Mobile:** Every field box is a `<button>` with `aria-pressed` synced to its structured detail row; clear review flag badge (e.g., `"Tax total mismatch — flagged for human review"`).

---

## Demo 3 — Agent Workflow (`P1`)

*Prompt: "Process a customer request." → Start scenario → inspect step-by-step classification & tool steps → **Approve** or **Reject** simulated action → final status.*

| Option | Library / Implementation | Live Demo / Repo | License | Dependencies | Complexity | Reuse |
|---|---|---|---|---|---|---|
| **A (Recommended — Zero Attribution Issue)** | **Magic UI `AnimatedBeam` + Custom Stepper Nodes** (clickable nodes for Request → Classifier → Policy Check → Draft Action → Human Gate → Final Status) | https://magicui.design/docs/components/animated-beam | **MIT** | `motion`, Tailwind CSS, `shadcn/ui` | Low–Medium | **Adapt** |
| **B** | **React Flow (`@xyflow/react`)** interactive node graph (`computing-flows`, `custom-node`, `animating-edges`) | https://reactflow.dev/examples/interaction/computing-flows | **MIT** *(Note: maintainers request visible `"React Flow"` attribution unless buying Pro!)* | `@xyflow/react` | Medium | **Adapt** — strong if pan/zoom graph feel is wanted and keeping small attribution badge is accepted |
| **C** | **Pure CSS/Motion Vertical Timeline Stepper** (compact, effortless mobile UX, ideal beside desktop graph or as mobile view) | `shadcn/ui` + `motion` | **MIT** | `motion` | Low | **Direct reuse** |

- **Key Honest Decision:** If you want zero third-party corner attribution **and** zero paid Pro subscription, **Option A (`AnimatedBeam` + clickable custom nodes)** + **Option C (vertical timeline on mobile)** delivers a sleeker architectural look than a pan-and-zoom canvas, stays 100% MIT with zero attribution etiquette conflict, and works effortlessly on touchscreens (no accidental scroll-vs-pan trap!).
- **State Machine:** Explicit reducer (`idle` → `running` → `awaiting_approval` → `approved` / `rejected` → `reset`), with clear `Human-in-the-loop gate` highlight.

---

## Demo 4 — Conversation Assistant (`P2` / Part 2 of Phase F)

*Prompt: "Help a customer understand their options." → Branching predefined dialogue → suggested answer or human escalation.*

| Option | Library / Implementation | Live Demo / Repo | License | Dependencies | Complexity | Reuse |
|---|---|---|---|---|---|---|
| **A (Recommended)** | **`ibelick/prompt-kit` UI primitives** + local finite branching tree JSON (`nodeId` → prompt/options/outcome/escalate flag) | https://github.com/ibelick/prompt-kit | **MIT** | `shadcn/ui`, `motion`, `lucide-react` | Low | **Adapt** |
| **B** | **`assistant-ui`** (`assistant-ui/assistant-ui`) | https://github.com/assistant-ui/assistant-ui | **MIT** | Multiple `@assistant-ui/*` packages | Medium–High (built primarily for streaming LLM adapters; heavier than needed for fixed branching choices) | **Inspiration / Overkill for static branching** |

- **No fake free-text AI input:** Use explicit selectable response pills so visitors never think they're chatting with a live LLM; include a clear `Escalate to human` branch showing context handoff summary (simulated).

---

## Demo 5 — Decision Intelligence (`P2` / Part 2 of Phase F)

*Prompt: "Explore sample sales performance." → Filter period or category → calculated charts + deterministic rule-based observations.*

| Option | Library / Implementation | Live Demo / Repo | License | Dependencies | Complexity | Reuse |
|---|---|---|---|---|---|---|
| **A (Recommended)** | **`shadcn/ui` Charts (`recharts`)** + local TypeScript aggregation + deterministic rule engine (threshold comparisons, period deltas, top/bottom category notes) | https://ui.shadcn.com/charts | **MIT** (`shadcn/ui` + `recharts`) | `recharts` | Low–Medium | **Direct reuse** |
| **B** | Raw SVG charts + custom tooltips | Owned | **MIT** | Zero | Medium | **Skip** — `recharts` saves time with accessible responsive containers and tooltips |

- **Accessibility & Data Honesty:** Always display `"Sample dataset — illustrative figures only"` badge, render an accessible summary table fallback (`<table>` or screen-reader caption), and ensure chart series colors satisfy contrast + distinct patterns/markers (not color alone).

---

## Business Process Comparison & Conceptual System Architecture

- **Process Comparison (`/applications`):** **`nerdyman/react-compare-slider`** (**MIT**, zero deps, keyboard/SR support) — replaces Aceternity's Pro-only `compare-slider`.
- **Illustrative System Architecture (`/technology`):** **Magic UI `AnimatedBeam`** (**MIT**) connecting retrieval/grounding, orchestration, memory, evaluation, and human oversight nodes — always labelled **"Illustrative conceptual architecture"**.
