"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { TECHNOLOGY_COPY } from "@/content/site-data";

const NODES = [
  { title: "Sources", sub: "Documents, APIs & records" },
  { title: "Grounding", sub: "Access-aware retrieval" },
  { title: "Orchestration", sub: "Tools, memory & rules" },
  { title: "Oversight", sub: "Evaluation & people" },
];

const TOPIC_NOTES: Record<string, string> = {
  "Retrieval and grounding":
    "Connecting responses directly to authoritative sources so people can verify every claim.",
  "Agent orchestration":
    "Breaking complex goals into structured, observable steps with clear guardrails.",
  Memory:
    "Keeping useful working context without leaking sensitive data across sessions or teams.",
  Evaluation:
    "Testing systems against realistic edge cases, ambiguity, and refusal expectations.",
  "Multimodal systems":
    "Combining text, document layout, imagery, and voice into coherent interfaces.",
  "Responsible AI":
    "Designing explicit privacy boundaries, audit trails, and human sign-off points.",
};

export default function TechnologyPage() {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const r0 = useRef<HTMLDivElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const refs = [r0, r1, r2, r3];

  const STEP_DETAILS = [
    "Ingest approved documents, tickets, and API schemas with ownership and revision dates attached.",
    "Filter candidate context by user permissions before retrieval — never after generation.",
    "Coordinate bounded read-only tool calls, retries, and structured schema validation.",
    "Evaluate groundedness and pause consequential actions behind accountable human approval.",
  ];

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1900);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused]);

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

        {/* Live animated illustrative architecture */}
        <BreathReveal className="mt-16">
          <div
            data-surface="dark"
            className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0b0e] p-8 text-[#f4f2ec] sm:p-12"
          >
            <DotPattern className="text-white/[0.06]" width={26} height={26} cr={0.8} />
            <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#868c96]">
              <span>Interactive architecture · Click any stage to inspect</span>
              <span className="text-[#02a5e7]">Human-supervised by design</span>
            </div>

            <div
              ref={containerRef}
              className="relative grid gap-4 md:grid-cols-4 md:gap-6 md:py-10"
            >
              {NODES.map((node, i) => {
                const current = i === step;
                return (
                  <motion.div
                    key={node.title}
                    ref={refs[i]}
                    animate={{
                      borderColor:
                        i === 3 && current
                          ? "rgba(92,185,71,0.75)"
                          : current
                            ? "rgba(2,165,231,0.85)"
                            : i < step
                              ? "rgba(2,165,231,0.3)"
                              : "rgba(255,255,255,0.12)",
                      backgroundColor: current ? "#0d1a26" : "#101319",
                      scale: current ? 1.03 : 1,
                    }}
                    transition={{ duration: 0.35 }}
                    className="relative z-10 rounded-2xl border text-center"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setStep(i);
                        setPaused(true);
                      }}
                      className="w-full p-5 cursor-pointer"
                    >
                      <p className="font-mono text-[10px] text-[#686d75]">0{i + 1}</p>
                      <p className="mt-1 text-base font-medium tracking-[-0.015em] text-[#f4f2ec]">
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs text-[#868c96]">{node.sub}</p>
                    </button>
                  </motion.div>
                );
              })}

              <div className="hidden md:block">
                <AnimatedBeam containerRef={containerRef} fromRef={r0} toRef={r1} active={step >= 1} gradientStartColor="#02a5e7" gradientStopColor="#02a5e7" reducedMotion={Boolean(prefersReduced)} />
                <AnimatedBeam containerRef={containerRef} fromRef={r1} toRef={r2} delay={0.3} active={step >= 2} gradientStartColor="#02a5e7" gradientStopColor="#02a5e7" reducedMotion={Boolean(prefersReduced)} />
                <AnimatedBeam containerRef={containerRef} fromRef={r2} toRef={r3} delay={0.6} active={step >= 3} gradientStartColor="#02a5e7" gradientStopColor="#5cb947" reducedMotion={Boolean(prefersReduced)} />
              </div>
            </div>

            <motion.p
              key={step}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="relative z-10 mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-[#d2d5da]"
            >
              <span className="mr-2 font-mono text-[11px] text-[#02a5e7]">
                0{step + 1} · {NODES[step].title}:
              </span>
              {STEP_DETAILS[step]}
            </motion.p>
          </div>
        </BreathReveal>

        {/* Six rich engineering topics */}
        <section className="mt-20 grid gap-6 border-t border-black/10 pt-14 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_COPY.topics.map((topic, i) => (
            <BreathReveal
              key={topic}
              delay={i * 0.05}
              className="rounded-[22px] border border-black/10 bg-[#fdfcfa] p-7"
            >
              <span className="font-mono text-xs text-[#006b97]">0{i + 1}</span>
              <h2 className="mt-3 text-xl font-medium tracking-[-0.015em]">
                {topic}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4c5158]">
                {TOPIC_NOTES[topic]}
              </p>
            </BreathReveal>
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
