# Design Guidelines & Anti-Slop Audit

Installed and applied three design skill suites into `.agents/skills/`:

1. **UI/UX Pro Max** (`ui-ux-pro-max-cli` → `uipro init --ai antigravity`)
2. **Anthropic `frontend-design`** (`anthropics/skills --skill frontend-design`)
3. **Vercel `web-design-guidelines`** (`vercel-labs/agent-skills --skill web-design-guidelines`)

## Deliberate Decisions vs Generic Skill Defaults

- **Kept KADIT.ai's brief-defined palette:** `ui-ux-pro-max` suggested purple `#7C3AED` + `Inter`. Per `frontend-design`, the client's brief overrides generic defaults — kept monochrome obsidian (`#080a0f`) / warm alabaster (`#f5f3ee`) + signature KADIT blue (`#02a5e7` / `#006b97`) + Geist.
- **Synced `/ai-in-action` to the brand contract:** replaced legacy muted `#9db8c9`, `#35596e`, `#7ec2a4`, and `#e0a973` tokens inside `AutomatedShowcases.tsx` and `animated-beam.tsx` with `#02a5e7`, `#006b97`, `#5cb947`, and `#f89f1b`.
- **Preserved all approved site decisions:** NeuroNoise hero composition, zero shadow between Hero and `What if`, wide light rectangular cookie consent banner, `Careers` in top navbar, horizontal `6→1` `From complexity to clarity.` choreography, and `ScaledDesktopStage` strict horizontal mobile parity.

## Fixed Findings (`file:line` Summary)

- `frontend/src/app/globals.css` — added `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, `touch-action: manipulation`, and intentional `-webkit-tap-highlight-color`.
- `frontend/src/app/layout.tsx` — added `viewport.themeColor: "#080a0f"`.
- `frontend/src/components/layout/SiteHeader.tsx` — replaced `transition-all` with explicit properties, added `translate="no"` on `KADIT.ai`, added `aria-hidden="true"` on decorative menu arrows.
- `frontend/src/components/layout/SiteFooter.tsx` — added `translate="no"` on monumental `KADIT.ai` wordmark.
- `frontend/src/components/layout/BackToTop.tsx` — added `env(safe-area-inset-bottom)` clearance.
- `frontend/src/components/layout/CookieConsent.tsx` — added `env(safe-area-inset-bottom)` and `max-h` + `overscroll-contain` on modal.
- `frontend/src/components/ui/sheet.tsx` — added `overflow-y-auto overscroll-contain` on full-screen menu sheet.
- `frontend/src/app/contact/page.tsx` — added `name`, `autoComplete`, `spellCheck={false}` on email, `…` example placeholders, and `aria-live="polite"` on alerts/status.
- `frontend/src/components/home/ChapterWhatIf.tsx` — removed ALL-CAPS mono + glowing-dot template eyebrow; added pause on hover & focus (`onMouseEnter`/`onFocusCapture`); added `tabular-nums` on slide counter; replaced `transition-all`.
- `frontend/src/components/home/ChapterComplexityClarity.tsx` — removed ALL-CAPS mono + glowing-dot eyebrow; added `tabular-nums`; replaced `transition-all`.
- `frontend/src/components/home/ChapterMinimalStack.tsx` — removed ALL-CAPS mono + glowing-dot eyebrow and legend chrome; added `tabular-nums`; replaced `transition-all`.
- `frontend/src/components/home/ChapterMinimalClosing.tsx` — removed repetitive eyebrow above headline and `01 ·` dot chrome above unsequenced links; added `aria-hidden="true"` on decorative arrows; replaced `transition-all`.
- `frontend/src/components/demos/AutomatedShowcases.tsx` & `frontend/src/components/magicui/animated-beam.tsx` — synced legacy colors to KADIT brand palette; replaced `transition-all`.
- `frontend/src/app/case-studies/page.tsx` — removed ALL-CAPS mono chrome; replaced `transition-all`; escaped `&amp;`.

## Remaining Follow-Ups (Inner Pages)

- Replace remaining `transition-all` occurrences in `CapabilitiesAtlas.tsx`, `CaseStudyLayouts.tsx`, `BusinessStorytelling.tsx`, and `EditorialNav.tsx` (unused legacy nav — candidate for deletion).
- Consider removing or tightening any remaining `uppercase tracking-` eyebrows inside `CaseStudyLayouts.tsx` and `technology/page.tsx` during the next inner-page pass.
