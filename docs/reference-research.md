# KADIT.ai — Website Reference Research (Phase B)

> Status: **Partial Live Chrome Inspection (2/7 sites) + Verified Secondary Documentation (5/7 pending `execute_url` approval).**
> Last updated: 2026-12-24
> Reference purpose: **Inspiration only — zero proprietary code, branding, or assets copied.**

## Verification Legend

| Badge | Meaning |
|---|---|
| `LIVE INSPECTED (Chrome)` | Directly loaded, scrolled/interacted with, and captured via screenshots/a11y snapshot in Chrome (1440×900 & 390×844 re-init). |
| `VERIFIED (Docs / Search)` | Positioning/style verified via web search & official site summaries; live interactive rendering **not** inspected in Chrome due to `execute_url` permission timeout. |
| `UNVERIFIED / BLOCKED` | Browser `execute_url` permission prompt timed out; direct visual & DOM behavior requires user-approved browser inspection. |

### Browser Session Recordings
- [`recording.mp4`](file:///C:/Users/manak/.gemini/antigravity/brain/64803fe0-edd8-4545-8ba8-c337b4e03e13/recording.mp4)
- [`recording_2.mp4`](file:///C:/Users/manak/.gemini/antigravity/brain/64803fe0-edd8-4545-8ba8-c337b4e03e13/recording_2.mp4)
- [`recording_3.mp4`](file:///C:/Users/manak/.gemini/antigravity/brain/64803fe0-edd8-4545-8ba8-c337b4e03e13/recording_3.mp4)

---

## 1. Lusion — `https://lusion.co/`

- **Verification Status:** `LIVE INSPECTED (Chrome)` — Loaded cleanly; `domContentLoaded`: 763 ms, `loadEventEnd`: 2388 ms; **0 console errors**.
- **Page Title:** `Lusion - Award Winning 3D and Interactive Web Studio`
- **Source / Live URL:** https://lusion.co/ (proprietary studio site; inspiration only)
- **Screenshots (subagent log):**
  - Hero: `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\16\media_0.png`
  - Post-wheel motion delta: `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\28\media_0.png`
  - Menu overlay: `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\46\media_0.png`
  - Mobile preloader: `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\38\media_0.png`
- **Observed Design Patterns:**
  - **Hybrid Light-Frame + Dark 3D Stage:** Crisp off-white/lavender-tinted gallery frame (`rgb(255, 255, 255)` body / `rgb(240, 241, 250)` light tone) framing a rounded-corner dark obsidian WebGL viewport containing tactile interlocking matte-white, satin-grey, glossy-black, and cobalt 3D sculptures.
  - **Minimal Opening Sequence:** Pure black preloader with centered hairline progress bar and oversized bottom-left numeric counter (`001` upward). Note: skip or keep instant under `prefers-reduced-motion`.
  - **Navigation Overlay:** Fixed single-row top bar (`LUSION` left, centered editorial statement, right pill cluster: circular toggle, dark pill CTA `LET'S TALK •`, light pill `MENU ••`). Clicking `MENU ••` rotates the dots to `CLOSE :` and opens a right-aligned stack of 3 rounded modular cards over a soft vertical scrim: (1) primary routes with active dot, (2) inline newsletter/brief card, (3) solid black secondary card (`LABS ↗`).
  - **Crosshair Registration Bar:** `+   +   SCROLL TO EXPLORE   +   +` precision bar below the WebGL stage.
  - **Typography:** `Aeonik` (400, 500 loaded); `IBMPlexMono` & `LusionMono` declared. `H1` ~36px, `H2` ~21.6px, body 16px, wide-tracked uppercase micro-UI.
  - **Rhythm & Next-Page Band:** Dark transition footer band (`#scroll-nav-section`, `rgb(18, 20, 22)`) inviting progression to the next page.
- **Accessibility & Performance Notes:**
  - Strong desktop load (~2.4s loadEventEnd) and zero console errors.
  - **Caveats to avoid:** No skip-to-content link; split-letter DOM animations duplicate characters (e.g., `O O O O r r r r y y y y`), creating screen-reader hazards unless properly wrapped with `aria-hidden` + clean `aria-label`; virtual scroll hijacks native `window.scrollY`; resizing to mobile triggered a full reload into the preloader.
- **KADIT Reuse Classification:** **Inspiration only** (especially: framed dark 3D stage inside calm light outer margin, 3-card stacked overlay menu, registration `+` ticks, dark next-section transition band).
- **Proposed KADIT Section:** Entry `/` stage, Navigation overlay, Experience AI `/experience` dark rounded simulation frame.

---

## 2. Immersive Garden — `https://immersive-g.com/`

- **Verification Status:** `LIVE INSPECTED (Chrome)` — Loaded cleanly; **0 console errors** (`evaluate_script` timed out, so exact font family names and load ms are unverified).
- **Page Title:** `Immersive Garden`
- **Source / Live URL:** https://immersive-g.com/ (proprietary studio site; inspiration only)
- **Screenshots (subagent log):**
  - Hero (relief right): `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\54\media_0.png`
  - Post-scroll (relief left): `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\64\media_0.png`
  - Mobile reload state: `C:\Users\manak\.gemini\antigravity\brain\7ec5062d-0b8c-4f65-978c-6d0cd3b3fba3\.system_generated\steps\72\media_0.png`
- **Observed Design Patterns:**
  - **Serene Plaster/Limestone Light Surface:** Warm-neutral textured architectural plaster surface with deep charcoal ink typography, zero cards, zero heavy chrome.
  - **Integrated 3D Sculptural Relief:** Monochromatic bas-relief emerging from the background canvas under soft directional light; shifts laterally from right to left on initial scroll (`ArrowDown` / `PageDown`).
  - **Midline Editorial Triad:** Brand mark + tracked uppercase wordmark (left), centered single-line positioning statement (center), muted `Scroll down` prompt (right), minimal `Menu` text link top-right, `See all projects` bottom-left.
  - **Pacing:** Extreme negative space; introduces curated work one breath at a time instead of crowded SaaS grids.
- **Accessibility & Performance Notes:**
  - Zero console errors.
  - **Caveats to avoid:** Duplicated word nodes and per-character split nodes in DOM hurt screen readers; subtle grey-on-grey `Scroll down` prompt drops contrast when passing over light 3D relief highlights; mobile resize showed a blank plaster-grey re-initialization frame.
- **KADIT Reuse Classification:** **Inspiration only** (especially: extreme negative space, sculptural object emerging calmly out of the surface tone rather than glowing neon sci-fi, quiet perimeter navigation).
- **Proposed KADIT Section:** Light editorial reading pages (`/discover`, `/possibilities`, `/applications`), architectural pacing, calm material lighting for the sculptural monolith.

---

## 3. Sites Pending Live Browser Approval (Secondary Verification Only)

The IDE `execute_url` permission prompts timed out after 60s on `igloo.inc` and `tribe.ai`. Remaining URLs were not spammed with timeouts. Below are **search-verified summaries only** — live rendering, mobile behavior, and console status remain **UNVERIFIED**.

| Site | Live URL | Verification Status | Search-Verified Design & Positioning Notes | KADIT Inspiration Fit |
|---|---|---|---|---|
| **Igloo Inc.** | https://www.igloo.inc/ | `BLOCKED (Permission Timeout)` / `VERIFIED (Search)` | Immersive WebGL/3D crystalline ice world, custom shader text & crystal-growth algorithms, particle footer, scroll-driven spatial navigation. Built for Web3 consumer community rather than enterprise AI services. | **Inspiration only** — subtle refractive/crystalline material polish for the monolith; avoid full scroll-jacking. |
| **Tribe AI** | https://www.tribe.ai/ | `BLOCKED (Permission Timeout)` / `VERIFIED (Search)` | Enterprise AI transformation partner. Minimal, typography-forward corporate editorial style, subtle grid lines, orbit/data-viz style diagrams, neutral backdrop with restrained accents, utilitarian top nav. | **Inspiration only** — enterprise credibility, calm grid structure, positioning clarity for `/possibilities` & `/applications`. |
| **Faculty AI** | https://faculty.ai/ | `UNINSPECTED` / `VERIFIED (Search)` | Safe, high-performance AI services firm. Refined light-grey and black palette, subtle structural lines, rich imagery, distinctive display typography (reported: *Inter Tight*), consultancy-level restraint. | **Inspiration only** — closest tonal match for KADIT's light editorial reading pages (`/discover`, `/technology`). |
| **Artefact** | https://www.artefact.com/ | `UNINSPECTED` / `VERIFIED (Search)` | Global data & AI consultancy. Bold oversized typography, structured engineering grids, monospaced accents, clear capability taxonomy. | **Inspiration only** — monospaced technical eyebrows + structured capability index for `/possibilities` (9 AI domains). |
| **Devin AI** | https://devin.ai/ | `UNINSPECTED` / `VERIFIED (Search)` | Autonomous AI software engineer (product reference only). Developer-native dark/high-contrast UI framing real workflow screens, terminal steps, and architecture clarity. | **Inspiration only** — clean workflow/step framing inside `/experience` dark simulation viewport (remember: no product catalogue claims for KADIT). |

### Discovery Galleries (Not Yet Opened in Chrome)
| Gallery | Live URL | Status | Intended Use |
|---|---|---|---|
| Awwwards | https://www.awwwards.com/ | `UNVERIFIED` | Optional further editorial/3D browsing |
| Godly | https://godly.website/ | `UNVERIFIED` | Optional dark-to-light layout reference browsing |
| GSAP Showcase | https://gsap.com/showcase/ | `UNVERIFIED` | Complex ScrollTrigger editorial pacing examples |
| Codrops | https://tympanus.net/codrops/ | `VERIFIED (GitHub repos indexed)` | Open-source transition & glass shader references (see `component-catalogue.md`) |

---

## Key Cross-Site Takeaways for KADIT.ai

1. **Best Combined Archetype:** *Lusion's framed dark 3D stage + modular stacked overlay menu* transitioning into *Immersive Garden's serene architectural light editorial canvas*, anchored by *Faculty / Tribe / Artefact* clarity for enterprise AI capability storytelling.
2. **Avoid Known Studio-Site Traps:** Every inspected creative site traded away accessibility basics (skip link, proper `aria-hidden` on split-text spans, contrast over moving 3D, native scroll position). KADIT can achieve equal visual distinction *with* WCAG 2.2 AA hygiene.
3. **Mobile Continuity:** Do not reload a heavy WebGL scene on viewport resize; gracefully swap to a crisp static high-res poster render below breakpoint or under `prefers-reduced-motion`.
