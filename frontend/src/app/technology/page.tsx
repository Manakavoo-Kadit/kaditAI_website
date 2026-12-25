"use client";

import React, { useRef } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { TECHNOLOGY_COPY } from "@/content/site-data";

const NODES = [
  { title: "Sources", sub: "Documents & context" },
  { title: "Grounding", sub: "Retrieval & memory" },
  { title: "Reasoning", sub: "Orchestrated steps" },
  { title: "Oversight", sub: "Evaluation & people" },
];

export default function TechnologyPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const r0 = useRef<HTMLDivElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const refs = [r0, r1, r2, r3];

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[780px] space-y-6">
          <h1 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            Engineering decisions behind calm systems.
          </h1>
          <p className="max-w-[54ch] text-lg leading-relaxed text-[#4c5158]">
            {TECHNOLOGY_COPY.intro}
          </p>
        </div>

        {/* Minimal animated illustrative architecture */}
        <BreathReveal className="mt-16">
          <div
            data-surface="dark"
            className="overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0b0e] p-8 text-[#f4f2ec] sm:p-12"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#868c96]">
              <span>Illustrative conceptual architecture</span>
              <span>Human-supervised by design</span>
            </div>

            <div
              ref={containerRef}
              className="relative grid gap-4 md:grid-cols-4 md:gap-6 md:py-10"
            >
              {NODES.map((node, i) => (
                <div
                  key={node.title}
                  ref={refs[i]}
                  className="relative z-10 rounded-2xl border border-white/12 bg-[#11151b] p-5 text-center"
                >
                  <p className="text-base font-medium tracking-[-0.015em]">
                    {node.title}
                  </p>
                  <p className="mt-1 text-xs text-[#9fa5ae]">{node.sub}</p>
                </div>
              ))}

              <div className="hidden md:block">
                <AnimatedBeam containerRef={containerRef} fromRef={r0} toRef={r1} />
                <AnimatedBeam containerRef={containerRef} fromRef={r1} toRef={r2} delay={0.5} />
                <AnimatedBeam containerRef={containerRef} fromRef={r2} toRef={r3} delay={1.0} />
              </div>
            </div>
          </div>
        </BreathReveal>

        {/* Six quiet topics */}
        <section className="mt-20 grid gap-x-12 gap-y-8 border-t border-black/10 pt-14 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_COPY.topics.map((topic) => (
            <div key={topic} className="border-b border-black/10 pb-6">
              <h2 className="text-xl font-normal tracking-[-0.02em]">{topic}</h2>
            </div>
          ))}
        </section>

        <p className="mt-10 max-w-[60ch] text-sm text-[#686d75]">
          {TECHNOLOGY_COPY.disclaimer}
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
