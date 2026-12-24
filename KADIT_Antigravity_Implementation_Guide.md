# KADIT.ai — Antigravity implementation playbook

**Purpose:** Build a distinctive frontend-first AI services website using existing design assets and components, not AI-generated styling from scratch.

## 0. How to use this guide

Place this file and `KADIT_Website_Content.docx` in the workspace root. Open the workspace in Antigravity. Run one phase at a time in chat. Select the slash command indicated from the command picker, then paste that phase's prompt. Do not paste the whole guide into `/goal` and expect an unattended launch.

Commands below are based on the supplied Antigravity screenshots, not independently tested command syntax. If a command opens a different workflow, follow its UI and provide the prompt as the task. Keep Request Review enabled for planning, dependency installation, external assets and release changes. Use the displayed Gemini Hydrogen Medium model initially; change only if needed. No paid tool or subscription is assumed.

### Command selection

| Command | Use | When |
|---|---|---|
| `/grill-me` | Interview and resolve design choices | Before implementation |
| `/browser` | Inspect actual references and component demos | Research |
| `/plan` | Produce a reviewable implementation plan | Before each major build |
| `/goal` | Execute a bounded, approved task | Implementation |
| `/chrome-devtools` | Browser debugging and inspection | After each build |
| `/inspect-in-devtools` | Inspect a specific rendering or interaction issue | As needed |
| `/a11y-debugging` | Accessibility audit | Before release |
| `/debug-optimize-lcp` | Diagnose loading performance | Before release |
| `/memory-leak-debugging` | Diagnose persistent resource growth | Only if observed |
| `/learn` | Capture validated reusable rules | After approval |
| `/compact` | Summarize context | Between phases if needed |
| `/teamwork`, `/boost` | Optional parallel work on independent tasks | After shared design is locked |
| `/swarm` | Quota-heavy parallel agents | Avoid initially |

Do not use `/schedule`, `/automation`, Gemini API skills, `/generative_ui` or `/genie-4-live-world` for the core website. The generative UI skill described in the screenshot concerns chat widgets/artifacts, not necessarily production website design. Live model integration is outside launch scope.

## 1. Non-negotiable project requirements

- Source of truth: `KADIT_Website_Content.docx`. Extract its copy into `docs/content.md` without rewriting or inventing claims. If extraction fails, stop and request a text copy.
- Positioning: AI exploration, engineering and business problem solving. Service-led, no product catalogue, fake projects, customer logos, metrics or testimonials.
- Visual direction: 3D immersive + luxury editorial; distinctive opening sequence, not a standard hero or About page. Hybrid navigation with immediate access to content.
- Frontend-only except existing or separately approved careers/contact integrations. No AI API, database, authentication or custom backend for demos.
- Every demo is visibly labelled Interactive simulation; sample data only. No fake live AI responses.
- Reuse existing components and licensed assets; customize through shared tokens. Do not recreate working effects from scratch unless approved.
- No copying proprietary website source or assets. Check licenses, attribution, commercial use, export restrictions and recurring costs.
- Never expose secrets, invent endpoints or claim a form submitted successfully without a confirmed response.
- Preserve existing project code. Inspect repository first; do not overwrite or scaffold into a nonempty directory without approval.

## 2. Phase A — Inspect workspace and clarify design

**Run `/grill-me`. No production coding.**

```text
Read KADIT_Website_Content.docx and KADIT_Antigravity_Implementation_Guide.md. Inspect the existing repository, package manager, framework, routes and assets. Extract the approved content into docs/content.md. Ask me only consequential unresolved design questions, one at a time: reference preferences, visual tone, signature 3D motif, typography, navigation, motion intensity, mobile fallback and available assets. Confirm existing careers/contact integration status. Do not ask again about settled requirements. Do not implement UI yet. Record decisions and unresolved items in docs/design-decisions.md. Stop for approval.
```

**Gate:** Confirm content, stack, design constraints and form status. Default proposed stack is Next.js + TypeScript + Tailwind if no project exists; do not migrate an existing compatible project unnecessarily.

## 3. Phase B — Reference research

**Run `/browser`. Research first, no production implementation.**

### Live websites to inspect

| Reference | Study |
|---|---|
| https://lusion.co/ | Immersive transitions and visual storytelling |
| https://immersive-g.com/ | Editorial composition and motion |
| https://www.igloo.inc/ | Spatial interaction |
| https://devin.ai/ | AI engineering communication; product reference only |
| https://www.tribe.ai/ | Service-led applied AI positioning |
| https://faculty.ai/ | Business and engineering communication |
| https://www.artefact.com/ | AI capability organization |
| https://www.awwwards.com/ | Creative website discovery |
| https://godly.website/ | Editorial design discovery |
| https://gsap.com/showcase/ | Motion reference |
| https://tympanus.net/codrops/ | Creative demos with implementation tutorials |

### Reusable implementation sources

| Source | Candidate use |
|---|---|
| https://reactbits.dev/ | Split Text, Scroll Reveal, Staggered Menu, Circular Gallery, Orb, Grainient |
| https://github.com/DavidHDev/react-bits | Source and installation instructions |
| https://ui.aceternity.com/components | Compare, Tracing Beam, selected effects |
| https://magicui.design/ | Animated Beam and system visuals |
| https://21st.dev/ | Alternative sections and component designs |
| https://motion-primitives.com/ | Restrained micro-interactions |
| https://ui.shadcn.com/ | Accessible functional controls |
| https://community.spline.design/ | Editable 3D scenes |
| https://spline.design/ | Visual 3D authoring and embedding |
| https://polyhaven.com/ | Lighting, textures, models |
| https://sketchfab.com/ | Licensed 3D models |
| https://rive.app/community/ | Stateful vector animations |
| https://threejs.org/examples/ | Advanced 3D examples |
| https://reactflow.dev/examples | Interactive diagrams |
| https://gsap.com/demos/ | Scroll and timeline examples |
| https://motion.dev/examples | React motion examples |
| https://stitch.withgoogle.com/ | Optional layout ideation |

```text
Use browser research to inspect the reference websites and reusable component sources in the guide. Do not merely summarize their marketing pages. Open actual demos, inspect desktop/mobile behavior where possible, and identify specific layout, motion, typography, navigation and interaction patterns suitable for KADIT. Find 2–3 alternatives for the entry experience, navigation, AI Atlas, business application storytelling and demo interfaces. For each reusable candidate record exact live demo URL, source/install URL, framework compatibility, license, free/paid limitations, dependencies, accessibility and performance risks. Mark inaccessible or unverified links. Capture reference screenshots locally if supported; use them for inspiration only, not as production assets. Create docs/reference-research.md and docs/component-catalog.md. Recommend a small coherent shortlist, not every effect. Stop for my selection.
```

**Gate:** Approve reference shortlist and individual components. Do not install unreviewed third-party code. The URLs are research starting points, not a guarantee of current availability or license.

## 4. Phase C — Design system and implementation plan

**Run `/plan`.**

```text
Using the approved reference research, content and design decisions, plan a cohesive visual system and website architecture. Propose two distinct visual compositions using the selected references, not a generic SaaS landing page. Specify color tokens, typography and licensed fonts, spacing, grid, surfaces, focus states, motion durations, easing, 3D art direction, image treatment, mobile and reduced-motion behavior. Map every content section to a concrete layout and selected reusable components with source links. Define routes, reusable components, local data schemas, asset loading, dependencies and test strategy. Choose the smallest compatible stack. Prefer one animation system for each responsibility; do not install overlapping libraries without a reason. Write docs/design-system.md, docs/architecture.md and docs/implementation-plan.md with acceptance criteria. No production implementation until approval.
```

### Proposed route and component map

| Route | Content / interaction | Candidate implementation |
|---|---|---|
| `/` | Editorial opening sequence, identity, explore/engineer/solve, invitation | One signature scene; Split Text; scroll reveals |
| `/discover` | KADIT perspective | Editorial typography and restrained motion |
| `/possibilities` | Nine AI domains | Interactive atlas with accessible list fallback |
| `/applications` | Six business scenarios | Editorial panels, Flowing Menu or Compare |
| `/experience` | Five simulations | Local state, React Flow where useful, accessible controls |
| `/technology` | Reviewed explainers and illustrative architecture | Animated Beam or static diagrams |
| `/careers` | Open roles or approved empty state | Existing integration or static content |
| `/contact` | Bring us a challenge | Existing/approved endpoint, form validation |

Navigation: fixed logo, full-screen editorial menu, persistent collaboration action, keyboard and mobile support. All routes must be directly reachable without playing animations.

### Proposed stack (subject to approval)

Next.js + TypeScript + Tailwind; shadcn for controls; selected React Bits components; Motion for UI transitions; GSAP/ScrollTrigger only for complex editorial timelines; React Flow for graph demos; Spline OR React Three Fiber/Drei for the signature scene; Playwright for testing. Use static TypeScript/JSON/MDX content. No CMS required initially.

## 5. Phase D — Build isolated design playground

**Run `/goal` only after Phase C approval.**

```text
Implement only a design playground using the approved stack and component shortlist. If the repo is empty, scaffold the approved framework using its official current instructions; otherwise preserve the existing setup. Verify component registry installation instructions against official docs before running commands. Add isolated previews for typography, signature background/3D scene, navigation, editorial sequence, AI Atlas, business scenario and one demo interface. Build 2 variants where approved. Use actual reusable component source or licensed assets, not invented replacements. Apply shared design tokens. Include mobile and reduced-motion fallbacks. Run the dev server and document preview URLs, sources, licenses and known limitations in docs/playground-review.md. Do not build production pages yet. Stop for visual approval.
```

Suggested preview paths: `/playground/typography`, `/playground/scenes`, `/playground/navigation`, `/playground/editorial`, `/playground/atlas`, `/playground/demos`. Exclude playground from production output or remove it before release.

### Optional component registry setup

If using shadcn, consult https://ui.shadcn.com/docs/mcp and React Bits official installation docs. Example registry configuration to merge (verify current format):

```json
{"registries":{"@react-bits":"https://reactbits.dev/r/{name}.json"}}
```

Example candidate command, verify exact component identifier first:

```powershell
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

Do not blindly run `@latest` in an existing project. Use compatible versions, retain lockfile, inspect copied source and record dependencies. MCP is optional; the agent can use registry CLI and documentation directly.

**Run `/chrome-devtools` after playground build:**

```text
Inspect each playground preview at desktop 1440x900, tablet 768x1024 and mobile 390x844. Capture screenshots, test navigation, pointer/touch, keyboard, reduced motion and console errors. Compare against approved references without copying their branding. Report visual inconsistencies and performance risks. Fix only approved issues and stop for my selection of final variants.
```

**Gate:** Select one visual direction, one signature scene, one navigation pattern and shared tokens. Do not combine every effect.

## 6. Phase E — Production shell and content

**Run `/plan` for the integration plan, then `/goal` with this prompt after approval.**

```text
Integrate only approved playground variants into production routes. Implement shared layout, navigation, footer, tokens, responsive typography and the unconventional entry sequence. Build Discover, AI Possibilities, Business Applications and Technology pages using docs/content.md. Preserve approved copy and avoid invented claims. Use progressive disclosure, direct links between business challenges and relevant demos, accessible navigation and static content. Implement Careers and Contact UI using approved integration status; do not invent endpoints. Ensure metadata, semantic headings, loading fallbacks, error states and mobile behavior. Keep the playground isolated. Run lint, typecheck, build and browser smoke tests. Update docs/progress.md and stop for review.
```

### Suggested structure (adapt to existing framework)

```text
app/                       # routes, layouts
components/
  layout/                  # navigation, footer
  editorial/               # opening and content sequences
  visual/                  # approved 3D and motion wrappers
  atlas/                   # domain exploration
  demos/                   # simulation components
  ui/                      # reusable accessible controls
content/                   # approved static content
lib/simulations/           # deterministic scenario logic
public/assets/             # licensed media and sample documents
docs/                      # decisions, sources, plans, progress
tests/                     # browser and simulation tests
```

**Gate:** All content routes work, approved copy is present, no generic template layout has replaced the selected design, no broken navigation or console errors.

## 7. Phase F — Interactive AI experiences

**Run `/plan`, then `/goal` for the first three demos.**

```text
Implement three deterministic frontend simulations from the content document: knowledge assistant, document intelligence and agent workflow. Use local sample data and explicit state transitions. Every demo title must show Interactive simulation. Knowledge assistant: selectable sample questions, prepared answers and highlighted source passages. Document intelligence: select preloaded sample invoice, reveal annotated fields and review flags; do not imply arbitrary document extraction. Agent workflow: inspect steps, approve/reject simulated action, show final status; no real tool execution. Add Start, View how it works, Reset and Discuss a similar challenge controls. Use approved visual components and accessible keyboard controls. Include empty/error/reset states and automated tests. No API keys, model calls, backend or external data. Stop for review.
```

After approval, **run `/goal` again**:

```text
Implement conversation assistant with branching predefined dialogue and human escalation, and decision intelligence with local sample sales data, filters, calculated charts and rule-based observations. Reuse shared simulation shell and approved tokens. Add tests for branches, calculations, resets and mobile behavior. Do not generate fake live AI responses or measured business claims. Update content links and progress documentation. Stop for review.
```

**Gate:** All five simulations are honest, deterministic, resettable and usable without network AI services. Architecture views are labelled illustrative. No sensitive data input required.

## 8. Phase G — Careers and contact

**Run `/plan` before any integration, then `/goal` after approval.**

```text
Inspect existing careers/contact functionality and approved endpoints. Preserve existing integrations. If none exist, present options and stop before adding a service or backend. Implement approved form fields, validation, accessible errors, pending state, confirmed success and retry behavior. Do not simulate a successful submission. Careers must show real approved openings or the approved empty state; application action only if supported. Do not collect unnecessary personal information. Confirm privacy notice, retention and spam protection with me. Test integrations in a safe environment without sending real enquiries unless authorized. Document configuration and remaining launch blockers.
```

## 9. Phase H — Quality, accessibility and performance

Run these separately, in order.

### `/chrome-devtools`

```text
Audit all production routes and five simulations using browser tools. Test desktop/tablet/mobile, direct route loading, menu, back navigation, touch, keyboard, forms, reset and approval/rejection branches. Check console, network failures, layout overflow, broken links and screenshots. Run Playwright tests, lint, typecheck and production build. Record failures with reproduction steps, fix within scope and rerun. Do not claim tests passed without evidence.
```

### `/a11y-debugging`

```text
Audit keyboard access, focus order and visibility, menu focus management, headings, labels, contrast, screen-reader semantics, reduced-motion and non-WebGL fallbacks. Target WCAG 2.2 AA where applicable. Use automated checks plus manual keyboard testing. Fix issues and document remaining limitations; automated checks alone do not prove compliance.
```

### `/debug-optimize-lcp`

```text
Measure production-build loading performance on representative desktop and throttled mobile profiles. Inspect LCP, CLS, interaction responsiveness, bundle size, fonts, media and WebGL costs. Prioritize visible HTML and navigation before loading 3D. Lazy-load noncritical scenes, use optimized assets and static fallbacks, dispose WebGL resources and avoid scroll hijacking. Target LCP <=2.5s, CLS <=0.1 and INP <=200ms where measurable; distinguish lab measurements from field metrics. Record before/after evidence and tradeoffs. Do not remove approved design features without review.
```

If resource growth is observed, use `/memory-leak-debugging` to investigate animation cleanup, listeners, timers and WebGL disposal. Do not run it speculatively.

## 10. Phase I — Release review

**Run `/plan`, then `/goal` only for approved release preparation.**

```text
Prepare a release candidate, not an automatic production deployment. Verify approved content, all routes, five simulations, responsive behavior, accessibility, production build, asset licenses, metadata, sitemap, robots, privacy notice and form configuration. Remove or exclude playground routes and debug artifacts. Check that no secrets, confidential data or unapproved claims are shipped. Determine whether static export is compatible with the approved contact/careers architecture; otherwise document the required hosting runtime. Produce docs/release-checklist.md with pass/fail evidence, blockers, deployment steps and rollback instructions. Stop for final human approval before deploying.
```

## 11. Context and agent management

After each approved phase, update `docs/progress.md` with completed tasks, files changed, decisions, test results, open issues and next phase. Use `/learn` to capture only validated project rules (review generated rules before keeping them). Use `/compact` when context grows; in the next turn ask the agent to read the guide, content, design decisions, architecture and progress files before continuing. Commit approved changes if Git is available and authorized; never commit secrets.

Optional `/teamwork` or `/boost` after shell/design approval: assign independent routes or demos to separate agents with nonoverlapping file ownership, shared tokens and a single integration reviewer. Do not parallelize initial design direction. Avoid `/swarm` on a limited quota.

## 12. Final acceptance checklist

- [ ] Approved reference-driven design, consistent typography, motion and colors.
- [ ] Distinctive entry experience; no conventional hero or About page.
- [ ] Nine capability descriptions and six business scenarios from the content document.
- [ ] Five clearly labelled frontend simulations, no live AI dependency.
- [ ] Reviewed technical content, no fabricated proof or product claims.
- [ ] Working direct navigation, mobile and reduced-motion fallbacks.
- [ ] Careers/contact behavior confirmed or explicitly blocked from launch.
- [ ] Privacy notice and commercial asset licenses approved.
- [ ] Lint, typecheck, production build and browser tests pass with evidence.
- [ ] Accessibility and performance issues documented and resolved or accepted.
- [ ] Human approval before deployment.

## Start now

Open Antigravity, select `/grill-me`, paste Phase A's prompt, and answer the design questions. Next use `/browser` for Phase B. Do not start production coding until reference and design approval. The first implementation milestone is the isolated playground, not the complete website.
