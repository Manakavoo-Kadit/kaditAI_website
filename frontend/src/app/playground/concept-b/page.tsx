"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialNav } from "@/components/layout/EditorialNav";
import { LazySceneHost } from "@/components/visual/LazySceneHost";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import { InView } from "@/components/motion-primitives/in-view";
import { CapabilitiesOrbitExplorer } from "@/components/atlas/CapabilitiesAtlas";
import { ProcessComparisonSlider } from "@/components/editorial/BusinessStorytelling";
import {
  ConversationAssistantSim,
  DecisionIntelligenceSim,
} from "@/components/demos/SimulationPreviews";
import {
  AI_POSSIBILITIES,
  BRAND,
  BUSINESS_SCENARIOS,
  ENTRY_COPY,
} from "@/content/site-data";
import { useSurfacePolarity } from "@/lib/hooks";

/**
 * CONCEPT B — "Monolithic Relief"
 * Full-bleed dark basalt Bas-Relief opening flowing across a calm Shader Field seam
 * into serene warm plaster alabaster pages (Immersive Garden spatial serenity),
 * Geist + Geist Mono, full-bleed typographic overlay menu, OrbitingCircles spatial
 * atlas, react-compare-slider process comparison, Decision + Conversation sims.
 */
export default function ConceptBPage() {
  const polarity = useSurfacePolarity("dark");

  return (
    <div
      data-font="geist"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, sans-serif",
      }}
      className="min-h-screen bg-[#f7f6f2] text-[#111418]"
    >
      <EditorialNav variant="fullbleed" polarity={polarity} activeLabel="Discover" />

      {/* Full-Bleed Dark Bas-Relief Entry */}
      <section
        data-surface="dark"
        className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-[#090b0e] px-4 pt-28 pb-12 text-[#f4f3ef] sm:px-8 md:px-12 lg:px-16"
      >
        {/* Background 3D Bas-Relief canvas */}
        <div className="absolute inset-0">
          <LazySceneHost variant="relief" reliefTone="basalt" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b0e]/85 via-[#090b0e]/25 to-[#090b0e]/55" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
              Concept B — Monolithic Relief
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#b2b8c0]">
              Geist • Bas-Relief
            </span>
          </div>

          {/* Serene midline triad inspired by Immersive Garden */}
          <div className="my-auto grid items-end gap-10 py-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <TextEffect
                as="h1"
                per="line"
                className="max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.75rem)] font-normal leading-[1.03] tracking-[-0.035em]"
              >
                {`${ENTRY_COPY.openingLine1}\n${ENTRY_COPY.openingLine2}`}
              </TextEffect>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end lg:text-right">
              <p className="max-w-[34ch] text-sm leading-relaxed text-[#d1d5db] sm:text-[15px]">
                {ENTRY_COPY.differentStartBody}
              </p>
              <a
                href="#orbit-atlas"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#090b0e]/50 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#f4f3ef] backdrop-blur-sm transition-colors hover:border-[#8baec4] hover:text-[#8baec4]"
              >
                Scroll to explore
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#b2b8c0]">
            <span>{BRAND.tagline}</span>
            <span>Explore · Engineer · Solve</span>
          </div>
        </div>
      </section>

      {/* Atmospheric Shader Field Dark → Light Seam */}
      <div className="relative h-28 w-full overflow-hidden">
        <LazySceneHost variant="shader" shaderTone="light" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090b0e] via-transparent to-[#f7f6f2]" />
      </div>

      {/* Serene Asymmetric Manifesto on Plaster Alabaster */}
      <section
        data-surface="light"
        className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8 md:px-12 lg:px-16 lg:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              01 / A Different Starting Point
            </p>
          </div>
          <div className="space-y-12 lg:col-span-8">
            <TextReveal
              text={ENTRY_COPY.identityReveal}
              className="text-[clamp(1.85rem,3.6vw,3.1rem)] text-[#111418]"
            />

            <div className="grid gap-8 border-t border-black/10 pt-10 sm:grid-cols-3">
              {ENTRY_COPY.triad.map((t, i) => (
                <InView key={t.title} delay={i * 0.08}>
                  <span className="font-mono text-[11px] text-[#636c78]">
                    {t.index}
                  </span>
                  <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em]">
                    {t.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a525d]">
                    {t.description}
                  </p>
                </InView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Possibilities (Spatial OrbitingCircles Explorer) */}
      <section
        id="orbit-atlas"
        data-surface="light"
        className="border-t border-black/10 bg-[#eeede8]/60 px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
                02 / Spatial Capability Explorer
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
                Nine connected AI capabilities.
              </h2>
            </div>
            <Link
              href="/playground/atlas"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#3b627a]"
            >
              Compare with MorphingDialog index
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <CapabilitiesOrbitExplorer items={AI_POSSIBILITIES} />
        </div>
      </section>

      {/* Business Comparison Slider + Concise Ruled Rows */}
      <section
        data-surface="light"
        className="mx-auto max-w-[1440px] px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mb-10 max-w-[58ch]">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            03 / Process Transformation
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            From fragmented steps to clear oversight.
          </h2>
        </div>

        <ProcessComparisonSlider />

        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-black/10 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_SCENARIOS.map((s) => (
            <div key={s.id} className="space-y-2 border-b border-black/10 pb-6">
              <span className="font-mono text-[11px] text-[#636c78]">
                {s.index} / {s.stageTag}
              </span>
              <h3 className="text-lg font-medium tracking-[-0.015em]">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4a525d]">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Simulations (Decision Intelligence + Conversation Assistant) */}
      <section
        data-surface="light"
        className="mx-auto max-w-[1440px] border-t border-black/10 px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[54ch]">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              04 / Experience AI
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              Try guided simulations.
            </h2>
          </div>
          <Link
            href="/playground/demos"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#111418] hover:border-[#3b627a]"
          >
            All 5 simulations
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-8">
          <DecisionIntelligenceSim />
          <ConversationAssistantSim />
        </div>
      </section>

      {/* Closing Calm Editorial Band */}
      <footer
        data-surface="dark"
        className="bg-[#090b0e] px-4 py-24 text-[#f4f3ef] sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8baec4]">
            Concept B — Closing Invitation
          </p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.5vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            {ENTRY_COPY.closingPrompt}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/playground/concept-a"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[#090b0e] hover:bg-[#dce8ef]"
            >
              Compare Concept A
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[#f4f3ef] hover:border-white/55"
            >
              Return to Hub
            </Link>
          </div>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
            <span>{BRAND.footerLine}</span>
            <span>Geist + Geist Mono • Bas-Relief Stone Surface</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
