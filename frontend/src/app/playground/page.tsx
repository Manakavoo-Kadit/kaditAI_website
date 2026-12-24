import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";

const PREVIEWS = [
  {
    index: "01",
    title: "3D Signature Experiences",
    href: "/playground/scenes",
    desc: "Compare Three-Slab Glass Prism, Bas-Relief Stone Surface, Shader Field, material presets, and static/reduced-motion fallbacks.",
    stack: "R3F v9 • Drei v10 • MIT",
  },
  {
    index: "02",
    title: "Typography & Editorial Layouts",
    href: "/playground/typography",
    desc: "Side-by-side comparison of Instrument Sans + IBM Plex Mono vs. Geist + Geist Mono using real KADIT copy.",
    stack: "SIL OFL 1.1 • next/font",
  },
  {
    index: "03",
    title: "Navigation Alternatives",
    href: "/playground/navigation",
    desc: "Test the Lusion-inspired 3-card editorial stack vs. the full-bleed typographic index (accessible Radix Sheet).",
    stack: "shadcn/ui Sheet • MIT",
  },
  {
    index: "04",
    title: "AI Possibilities (9 Domains)",
    href: "/playground/atlas",
    desc: "Compare MorphingDialog numbered editorial index vs. OrbitingCircles spatial capability explorer.",
    stack: "Motion Primitives • Magic UI",
  },
  {
    index: "05",
    title: "Business Applications (6 Scenarios)",
    href: "/playground/applications",
    desc: "Sticky dual-pane storytelling paired with interactive before/after process comparison slider.",
    stack: "react-compare-slider • MIT",
  },
  {
    index: "06",
    title: "Interactive AI Simulations (All 5)",
    href: "/playground/demos",
    desc: "Working previews for Knowledge, Document, Agent Workflow (AnimatedBeam), Conversation, and Decision Intelligence.",
    stack: "prompt-kit • Recharts • MIT",
  },
  {
    index: "07",
    title: "Motion & Transitions",
    href: "/playground/transitions",
    desc: "Dark-to-light transitions, TextEffect vs. TextReveal, section reveals, and reduced-motion comparison.",
    stack: "Motion v12 • MIT",
  },
  {
    index: "08",
    title: "Fallbacks & Mobile Resilience",
    href: "/playground/fallbacks",
    desc: "Inspect forced static posters, WebGL-off fallback states, reduced-motion behavior, and WCAG focus rings.",
    stack: "Zero WebGL fallback",
  },
];

export default function PlaygroundHubPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-12 text-[#111418] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1380px]">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="text-[15px] font-semibold uppercase tracking-[0.06em]">
              KADIT<span className="text-[#3b627a]">.ai</span>
            </span>
            <Badge variant="simulation">Phase D — Design Playground</Badge>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
            Isolated Evaluation • Not Production Routes
          </span>
        </header>

        {/* Intro */}
        <section className="py-12 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            Visual Approval Workspace
          </p>
          <h1 className="mt-4 max-w-[18ch] text-[clamp(2.25rem,5vw,4.25rem)] font-normal leading-[1.04] tracking-[-0.03em]">
            Evaluate both concepts before production.
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#4a525d] sm:text-lg">
            {BRAND.positioning} Start with the two composed mini-website
            experiences below, then drill into individual component labs using
            the floating toolbar.
          </p>
        </section>

        {/* Primary Highlight: Two Composed Page-Level Concepts */}
        <section className="mb-16 grid gap-6 lg:grid-cols-2">
          <Link
            href="/playground/concept-a"
            data-surface="dark"
            className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 bg-[#090b0e] p-8 text-[#f4f3ef] transition-transform duration-300 hover:-translate-y-0.5 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
                Concept A — Primary
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#8baec4] group-hover:bg-[#8baec4] group-hover:text-[#090b0e]">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>
            <div className="my-8 space-y-3">
              <h2 className="text-3xl font-normal tracking-[-0.03em] sm:text-4xl">
                Refractive Precision
              </h2>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#b2b8c0]">
                Framed dark obsidian 3D viewport on warm alabaster margin •
                Three-Slab Glass Prism • Instrument Sans + IBM Plex Mono •
                3-card stacked overlay menu • MorphingDialog AI atlas • Sticky
                business scenarios • Agent Workflow + Knowledge simulations.
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
              Open /playground/concept-a →
            </span>
          </Link>

          <Link
            href="/playground/concept-b"
            className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-black/15 bg-[#eeede8] p-8 text-[#111418] transition-transform duration-300 hover:-translate-y-0.5 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#3b627a]">
                Concept B — Alternative
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:border-[#111418] group-hover:bg-[#111418] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>
            <div className="my-8 space-y-3">
              <h2 className="text-3xl font-normal tracking-[-0.03em] sm:text-4xl">
                Monolithic Relief
              </h2>
              <p className="max-w-[44ch] text-sm leading-relaxed text-[#4a525d]">
                Full-bleed obsidian opening flowing into calm plaster alabaster
                • Bas-Relief Stone Surface + Shader Field seam • Geist + Geist
                Mono • Full-bleed typographic overlay menu • OrbitingCircles
                spatial atlas • Compare slider • Decision + Conversation demos.
              </p>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
              Open /playground/concept-b →
            </span>
          </Link>
        </section>

        {/* Isolated Component Labs */}
        <section>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.08em] text-[#636c78]">
            Isolated Comparison Labs
          </p>
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {PREVIEWS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group grid grid-cols-12 items-center gap-4 py-5 transition-colors hover:bg-black/[0.02] sm:py-6"
                >
                  <span className="col-span-2 font-mono text-xs text-[#636c78] sm:col-span-1">
                    {item.index}
                  </span>
                  <div className="col-span-8 space-y-1 sm:col-span-7">
                    <h3 className="text-lg font-medium tracking-[-0.015em] text-[#111418] transition-colors group-hover:text-[#3b627a] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4a525d]">{item.desc}</p>
                  </div>
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.06em] text-[#636c78] sm:col-span-3 sm:block">
                    {item.stack}
                  </span>
                  <span className="col-span-2 flex justify-end sm:col-span-1">
                    <ArrowUpRight
                      className="h-5 w-5 text-[#636c78] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3b627a]"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
