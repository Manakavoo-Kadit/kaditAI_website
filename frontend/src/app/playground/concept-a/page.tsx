"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { EditorialNav } from "@/components/layout/EditorialNav";
import { LazySceneHost } from "@/components/visual/LazySceneHost";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import { InView } from "@/components/motion-primitives/in-view";
import { CapabilitiesMorphingIndex } from "@/components/atlas/CapabilitiesAtlas";
import { StickyBusinessStorytelling } from "@/components/editorial/BusinessStorytelling";
import {
  AgentWorkflowSim,
  KnowledgeAssistantSim,
} from "@/components/demos/SimulationPreviews";
import { DotPattern } from "@/components/magicui/dot-pattern";
import {
  AI_POSSIBILITIES,
  BRAND,
  BUSINESS_APPLICATIONS_INTRO,
  ENTRY_COPY,
} from "@/content/site-data";
import { useSurfacePolarity } from "@/lib/hooks";

/**
 * CONCEPT A — "Refractive Precision"
 * Framed dark obsidian 3D stage inside warm alabaster gallery margin (Lusion tension),
 * Three-Slab Glass Prism, Instrument Sans + IBM Plex Mono, 3-card stacked overlay menu,
 * MorphingDialog AI atlas, sticky dual-pane business stories, Knowledge + Agent sims.
 */
export default function ConceptAPage() {
  const polarity = useSurfacePolarity("light");

  return (
    <div
      data-font="instrument"
      style={{
        fontFamily: "var(--font-instrument-sans), ui-sans-serif, sans-serif",
      }}
      className="min-h-screen bg-[#f7f6f2] text-[#111418]"
    >
      <EditorialNav variant="cards" polarity={polarity} activeLabel="Discover" />

      {/* Opening Framed Dark 3D Stage */}
      <section
        data-surface="light"
        className="mx-auto max-w-[1520px] px-4 pt-20 sm:px-6 md:px-10 lg:px-14"
      >
        <div
          data-surface="dark"
          className="relative grid min-h-[78svh] items-center overflow-hidden rounded-[22px] border border-black/10 bg-[#090b0e] text-[#f4f3ef] lg:grid-cols-12 lg:rounded-[28px]"
        >
          <DotPattern className="text-white/[0.04]" width={28} height={28} cr={0.75} />
          <div className="kadit-grain absolute inset-0" />

          {/* Copy column */}
          <div className="relative z-10 flex flex-col justify-between gap-8 px-6 py-12 sm:px-10 lg:col-span-6 lg:min-h-[72svh] lg:py-14 lg:pl-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
              Concept A — Refractive Precision
            </p>

            <div className="space-y-6">
              <TextEffect
                as="h1"
                per="line"
                className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.03em]"
              >
                {`${ENTRY_COPY.openingLine1}\n${ENTRY_COPY.openingLine2}`}
              </TextEffect>

              <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#b2b8c0] sm:text-base">
                {BRAND.positioning}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#simulations"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[#090b0e] transition-colors hover:bg-[#dce8ef]"
                >
                  {ENTRY_COPY.experienceAction}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <a
                  href="#discover"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[#f4f3ef] transition-colors hover:border-white/55"
                >
                  Explore concept
                </a>
              </div>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
              {BRAND.tagline}
            </span>
          </div>

          {/* 3D Prism column */}
          <div className="relative h-[340px] sm:h-[420px] lg:col-span-6 lg:h-full lg:min-h-[72svh]">
            <LazySceneHost variant="prism" prismPreset="mineral" />
          </div>
        </div>

        {/* Architectural crosshair registration bar (Lusion inspiration) */}
        <div className="flex items-center justify-between py-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#636c78]">
          <Plus className="h-3 w-3" strokeWidth={1.5} />
          <span className="hidden sm:inline">+</span>
          <span>Scroll to explore</span>
          <span className="hidden sm:inline">+</span>
          <Plus className="h-3 w-3" strokeWidth={1.5} />
        </div>
      </section>

      {/* Identity Reveal & Triad */}
      <section
        id="discover"
        data-surface="light"
        className="mx-auto max-w-[1380px] px-4 py-24 sm:px-8 md:px-12 lg:px-16 lg:py-32"
      >
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
          01 / Identity Reveal
        </p>
        <TextReveal
          text={ENTRY_COPY.identityReveal}
          className="max-w-[26ch] text-[clamp(1.75rem,3.6vw,3.15rem)] text-[#111418]"
        />

        <div className="mt-20 grid gap-8 border-t border-black/10 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-black/10">
          {ENTRY_COPY.triad.map((item, idx) => (
            <InView
              key={item.title}
              delay={idx * 0.08}
              className="md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-mono text-xs text-[#636c78]">
                {item.index}
              </span>
              <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                {item.title}
              </h2>
              <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-[#4a525d] sm:text-[15px]">
                {item.description}
              </p>
            </InView>
          ))}
        </div>
      </section>

      {/* AI Possibilities (MorphingDialog Numbered Index) */}
      <section
        id="possibilities"
        data-surface="light"
        className="mx-auto max-w-[1380px] border-t border-black/10 px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              02 / AI Possibilities
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              Nine domains of intelligence.
            </h2>
          </div>
          <Link
            href="/playground/atlas"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#3b627a]"
          >
            Compare with OrbitingCircles
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <CapabilitiesMorphingIndex items={AI_POSSIBILITIES} />
      </section>

      {/* Business Applications (Sticky Dual-Pane Storytelling) */}
      <section
        id="applications"
        data-surface="light"
        className="mx-auto max-w-[1380px] border-t border-black/10 px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mb-12 max-w-[58ch]">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            03 / Business Applications
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            Start with the challenge.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4a525d]">
            {BUSINESS_APPLICATIONS_INTRO}
          </p>
        </div>

        <StickyBusinessStorytelling />
      </section>

      {/* Experience AI (Two Working Simulations Embedded) */}
      <section
        id="simulations"
        data-surface="light"
        className="mx-auto max-w-[1380px] border-t border-black/10 px-4 py-24 sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[56ch]">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              04 / Experience AI
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              See intelligence in action.
            </h2>
            <p className="mt-3 text-sm text-[#4a525d] sm:text-base">
              {ENTRY_COPY.experienceInvite}
            </p>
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
          <AgentWorkflowSim />
          <KnowledgeAssistantSim />
        </div>
      </section>

      {/* Closing Dark Band */}
      <footer
        id="closing"
        data-surface="dark"
        className="bg-[#090b0e] px-4 py-24 text-[#f4f3ef] sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1380px]">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8baec4]">
            Concept A — Closing Invitation
          </p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.5vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            {ENTRY_COPY.closingPrompt}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/playground/concept-b"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[#090b0e] hover:bg-[#dce8ef]"
            >
              Compare Concept B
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
            <span>Instrument Sans + IBM Plex Mono • Three-Slab Glass Prism</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
