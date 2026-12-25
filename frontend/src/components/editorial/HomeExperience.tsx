"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LazySceneHost } from "@/components/visual/LazySceneHost";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import {
  BreathReveal,
  CursorAura,
  MagneticWrap,
  PointerSheenCard,
  ScrollParallax,
} from "@/components/editorial/HumanMotion";
import {
  AgentMotionDemo,
  DocumentMotionDemo,
  KnowledgeMotionDemo,
} from "@/components/demos/AutomatedShowcases";
import { CaseStudyThumb } from "@/components/case-studies/CaseStudyVisual";
import { AmbientCrystal } from "@/components/visual/AmbientCrystal";
import { CASE_STUDIES } from "@/content/case-studies";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

const FOCUS_AREAS = [
  { label: "Operations", href: "/applications#coordinate-repetitive-workflows" },
  { label: "Knowledge & Docs", href: "/applications#make-knowledge-accessible" },
  { label: "Customer Care", href: "/applications#improve-customer-interactions" },
  { label: "Finance Review", href: "/applications#simplify-document-work" },
  { label: "Decision Clarity", href: "/applications#make-data-understandable" },
];

const RHYTHM = [
  {
    index: "01",
    title: "Listen first",
    body: "Before choosing a model or tool, we learn how your team actually works and where friction truly hurts.",
  },
  {
    index: "02",
    title: "Explore honestly",
    body: "We test focused ideas quickly — and tell you plainly when a simpler approach beats AI.",
  },
  {
    index: "03",
    title: "Engineer for trust",
    body: "Grounding, evaluation, and human approval gates are built into the system from day one.",
  },
  {
    index: "04",
    title: "Stand behind it",
    body: "Clear architecture, calm documentation, and ownership your engineers can comfortably evolve.",
  },
];

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroTitleY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);
  const reliefScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);

  return (
    <div className="relative min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main id="main-content">
        {/* 1. Full-Bleed Sculptural Hero — Concept B Bas-Relief + Dual Cursor Motion */}
        <section
          ref={heroRef}
          data-surface="dark"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0a0b0e] px-5 pt-28 pb-12 text-[#f4f2ec] sm:px-8 lg:px-14"
        >
          <motion.div
            style={prefersReduced ? undefined : { scale: reliefScale }}
            className="absolute inset-0 origin-center"
          >
            <LazySceneHost variant="relief" reliefTone="basalt" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b0e]/90 via-[#0a0b0e]/28 to-[#0a0b0e]/55" />
          </motion.div>

          <motion.div
            style={
              prefersReduced ? undefined : { y: heroTitleY, opacity: heroOpacity }
            }
            className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-start gap-8 py-14"
          >
            <TextEffect
              as="h1"
              per="line"
              stagger={0.11}
              className="max-w-[16ch] text-[clamp(2.5rem,6vw,5.4rem)] font-normal leading-[1.01] tracking-[-0.04em] text-[#f4f2ec]"
            >
              {`${ENTRY_COPY.openingLine1}\n${ENTRY_COPY.openingLine2}`}
            </TextEffect>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[40ch] text-base leading-relaxed text-[#c6cbd2] sm:text-lg"
            >
              {BRAND.tagline}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticWrap>
                <Link
                  href="/experience"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f2ec] px-7 py-3.5 text-sm font-medium text-[#0a0b0e] transition-colors hover:bg-[#dfe8ee]"
                >
                  <span>{ENTRY_COPY.experienceAction}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </MagneticWrap>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm text-[#c6cbd2] transition-colors hover:text-[#f4f2ec]"
              >
                <span>Case studies</span>
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/12 pt-5 text-xs text-[#9fa5ae]">
            <span>Explore · Engineer · Solve</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              Scroll
            </motion.span>
          </div>
        </section>

        {/* Quiet atmospheric Shader Field seam into warm plaster alabaster */}
        <div className="relative h-24 w-full overflow-hidden sm:h-32">
          <LazySceneHost variant="shader" shaderTone="light" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0b0e] via-transparent to-[#f5f3ee]" />
        </div>

        {/* 2. Poetic Identity Breath */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-32 lg:px-14 lg:py-40"
        >
          <TextReveal
            text={ENTRY_COPY.identityReveal}
            className="max-w-[24ch] text-[clamp(1.85rem,4vw,3.45rem)] leading-[1.14] tracking-[-0.03em] text-[#141518]"
          />

          <div className="mt-24 grid gap-12 border-t border-black/10 pt-12 md:grid-cols-3 md:gap-10">
            {ENTRY_COPY.triad.map((item, i) => (
              <ScrollParallax key={item.title} offset={16 * (i - 1) + 6}>
                <BreathReveal delay={i * 0.08} className="space-y-3">
                  <h2 className="text-[clamp(1.75rem,2.8vw,2.4rem)] font-normal tracking-[-0.025em] text-[#141518]">
                    {item.title}
                  </h2>
                  <p className="max-w-[28ch] text-[15px] leading-relaxed text-[#4c5158]">
                    {item.description}
                  </p>
                </BreathReveal>
              </ScrollParallax>
            ))}
          </div>
        </section>

        {/* 3. Full-Width Multi-Lane Agent Showcase + Pair */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-8 md:pb-36 lg:px-14"
        >
          <BreathReveal className="mb-12 flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-12 md:flex-row md:items-end">
            <div className="space-y-3">
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.03em]">
                See intelligence quietly at work.
              </h2>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-[#4c5158]">
                Automated visual demonstrations showing how reasoning, parallel
                tools, and human oversight fit together.
              </p>
            </div>
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#141518] transition-colors hover:text-[#35596e]"
            >
              <span>Watch all five</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </BreathReveal>

          <div className="space-y-6">
            <BreathReveal>
              <AgentMotionDemo compact />
            </BreathReveal>
            <div className="grid gap-6 md:grid-cols-2">
              <BreathReveal delay={0.08}>
                <KnowledgeMotionDemo />
              </BreathReveal>
              <BreathReveal delay={0.14}>
                <DocumentMotionDemo />
              </BreathReveal>
            </div>
          </div>
        </section>

        {/* 4. Featured Illustrative Case Studies */}
        <section
          data-surface="light"
          className="border-t border-black/10 bg-[#ece9e1]/55 px-5 py-24 sm:px-8 md:py-32 lg:px-14"
        >
          <div className="mx-auto max-w-[1440px]">
            <BreathReveal className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.08em] text-[#35596e]">
                  Illustrative blueprints
                </p>
                <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.03em]">
                  Architecture, explained calmly.
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#141518] transition-colors hover:text-[#35596e]"
              >
                <span>View all studies</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </BreathReveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {CASE_STUDIES.slice(0, 3).map((study, i) => (
                <BreathReveal key={study.slug} delay={i * 0.08}>
                  <Link href={`/case-studies/${study.slug}`} className="block h-full">
                    <PointerSheenCard
                      tone="light"
                      className="flex h-full flex-col justify-between rounded-[24px] border border-black/10 bg-[#fdfcfa] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#35596e]/35 sm:p-6"
                    >
                      <div>
                        <div data-surface="dark">
                          <CaseStudyThumb type={study.visualType} />
                        </div>
                        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#686d75]">
                          {study.discipline}
                        </p>
                        <h3 className="mt-2 text-xl font-normal leading-snug tracking-[-0.02em] text-[#141518]">
                          {study.title}
                        </h3>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#35596e]">
                        Read study
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                    </PointerSheenCard>
                  </Link>
                </BreathReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Serene Ambient Crystal Interlude — Mind-relieving stillness */}
        <section
          data-surface="light"
          className="relative mx-auto flex max-w-[1440px] flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-14 lg:py-28"
        >
          <AmbientCrystal variant="ripple" tone="light" className="h-44 w-44 sm:h-52 sm:w-52" />
          <BreathReveal className="mt-8 space-y-3">
            <p className="mx-auto max-w-[34ch] text-[clamp(1.5rem,3vw,2.4rem)] font-normal leading-snug tracking-[-0.025em] text-[#141518]">
              Calm systems create space for clearer human decisions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs text-[#585d66]">
              {FOCUS_AREAS.map((area) => (
                <Link
                  key={area.label}
                  href={area.href}
                  className="transition-colors hover:text-[#35596e]"
                >
                  {area.label}
                </Link>
              ))}
            </div>
          </BreathReveal>
        </section>

        {/* 6. Human Rhythm — How We Work */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] border-t border-black/10 px-5 py-24 sm:px-8 md:py-32 lg:px-14"
        >
          <BreathReveal className="max-w-[640px] space-y-4">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              Technology built with patience and judgment.
            </h2>
            <p className="text-base leading-relaxed text-[#4c5158]">
              {ENTRY_COPY.differentStartBody}
            </p>
          </BreathReveal>

          <div className="mt-16 grid gap-10 border-t border-black/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {RHYTHM.map((step, i) => (
              <BreathReveal key={step.title} delay={i * 0.08} className="space-y-3">
                <span className="font-mono text-xs text-[#35596e]">
                  {step.index}
                </span>
                <h3 className="text-xl font-medium tracking-[-0.015em] text-[#141518]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4c5158]">
                  {step.body}
                </p>
              </BreathReveal>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
