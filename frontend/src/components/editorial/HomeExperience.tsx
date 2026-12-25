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
  ScrollParallax,
} from "@/components/editorial/HumanMotion";
import {
  AgentMotionDemo,
  DocumentMotionDemo,
  KnowledgeMotionDemo,
} from "@/components/demos/AutomatedShowcases";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle scroll-linked depth on hero (zero scroll hijacking)
  const heroTitleY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);
  const reliefScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);

  return (
    <div className="relative min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main id="main-content">
        {/* 1. Full-Bleed Sculptural Hero — Concept B Bas-Relief + Cursor Motion */}
        <section
          ref={heroRef}
          data-surface="dark"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0a0b0e] px-5 pt-28 pb-12 text-[#f4f2ec] sm:px-8 lg:px-14"
        >
          {/* Living 3D Bas-Relief canvas with gentle scroll scale */}
          <motion.div
            style={prefersReduced ? undefined : { scale: reliefScale }}
            className="absolute inset-0 origin-center"
          >
            <LazySceneHost variant="relief" reliefTone="basalt" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b0e]/90 via-[#0a0b0e]/28 to-[#0a0b0e]/55" />
          </motion.div>

          {/* Main poetic statement */}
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
                href="/discover"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm text-[#c6cbd2] transition-colors hover:text-[#f4f2ec]"
              >
                <span>Our perspective</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Quiet bottom line */}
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

        {/* 2. Poetic Identity Breath — Vast air, high emotional impact */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-14 lg:py-44"
        >
          <TextReveal
            text={ENTRY_COPY.identityReveal}
            className="max-w-[24ch] text-[clamp(1.85rem,4vw,3.45rem)] leading-[1.14] tracking-[-0.03em] text-[#141518]"
          />

          <div className="mt-24 grid gap-12 border-t border-black/10 pt-12 md:grid-cols-3 md:gap-10">
            {ENTRY_COPY.triad.map((item, i) => (
              <ScrollParallax key={item.title} offset={18 * (i - 1) + 8}>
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

        {/* 3. Automated Motion Showcase Reel — Zero Text Overload, Zero Clicks Needed */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-8 md:pb-36 lg:px-14"
        >
          <BreathReveal className="mb-12 flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-12 md:flex-row md:items-end">
            <div className="space-y-3">
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.06] tracking-[-0.03em]">
                See intelligence quietly at work.
              </h2>
              <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#4c5158]">
                {ENTRY_COPY.experienceInvite}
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

          <div className="grid gap-6 lg:grid-cols-3">
            <BreathReveal delay={0.04}>
              <KnowledgeMotionDemo />
            </BreathReveal>
            <BreathReveal delay={0.12}>
              <AgentMotionDemo />
            </BreathReveal>
            <BreathReveal delay={0.2}>
              <DocumentMotionDemo />
            </BreathReveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
