"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NeuroHeroCanvas } from "@/components/visual/NeuroHeroCanvas";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import {
  BreathReveal,
  CursorAura,
  MagneticWrap,
  PointerSheenCard,
} from "@/components/editorial/HumanMotion";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

// Phase 1 preserves existing chapter layout structure (Phases 2 & 3 replace these!)
// Only updated brand colors, removed random FloatingArtifact objects, and renamed Demos → AI in Action.
const DOORWAYS = [
  {
    index: "01",
    label: "Work",
    title: "System blueprints & case studies",
    description:
      "Four detailed walkthroughs showing real architectures, trade-offs, and human sign-off points.",
    href: "/case-studies",
    cta: "Read case studies",
    tagClass: "text-[#006b97]",
    hoverBorder: "hover:border-[#02a5e7]/55",
    dotClass: "bg-[#02a5e7]",
  },
  {
    index: "02",
    label: "Capabilities",
    title: "Nine AI domains, framed by outcomes",
    description:
      "Filterable problem-to-solution guides linking each capability directly to real scenarios.",
    href: "/possibilities",
    cta: "Explore capabilities",
    tagClass: "text-[#2e721e]",
    hoverBorder: "hover:border-[#5cb947]/55",
    dotClass: "bg-[#5cb947]",
  },
  {
    index: "03",
    label: "AI in Action",
    title: "Five automated visual illustrations",
    description:
      "Explore parallel agent orchestration, 3-turn grounded chat, document scanning, and more.",
    href: "/ai-in-action",
    cta: "Explore AI in Action",
    tagClass: "text-[#8f5600]",
    hoverBorder: "hover:border-[#f89f1b]/55",
    dotClass: "bg-[#f89f1b]",
  },
];

export function HomeExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroTitleY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.14]);

  return (
    <div className="relative min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main id="main-content">
        {/* 1. Preserved NeuroNoise Hero — exact composition, Phase 1 brand recoloring & CTA */}
        <section
          ref={heroRef}
          data-surface="dark"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#080a0f] px-5 pt-28 pb-12 text-[#f4f2ec] sm:px-8 lg:px-14"
        >
          <NeuroHeroCanvas />

          <motion.div
            style={
              prefersReduced ? undefined : { y: heroTitleY, opacity: heroOpacity }
            }
            className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-start gap-9 py-14"
          >
            <TextEffect
              as="h1"
              per="word"
              stagger={0.075}
              className="max-w-[14ch] text-[clamp(2.65rem,6.4vw,5.75rem)] font-normal leading-[1.01] tracking-[-0.042em] text-[#f4f2ec]"
            >
              {BRAND.tagline}
            </TextEffect>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticWrap>
                <Link
                  href="/ai-in-action"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ec] px-8 py-4 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#02a5e7]"
                >
                  <span>Explore AI in Action</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </MagneticWrap>
            </motion.div>
          </motion.div>

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/12 pt-5 text-xs text-[#b9bdc4]">
            <span>Explore · Engineer · Solve</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              Scroll
            </motion.span>
          </div>
        </section>

        {/* 2. Editorial identity breath (random decorative object removed) */}
        <section
          data-surface="light"
          className="relative mx-auto max-w-[1440px] px-5 py-28 sm:px-8 md:py-36 lg:px-14 lg:py-44"
        >
          <TextReveal
            text={ENTRY_COPY.identityReveal}
            className="max-w-[24ch] text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.14] tracking-[-0.032em] text-[#141518]"
          />
        </section>

        {/* 3. Three Doorways (preserved structure for Phase 1; redesigned in Phases 2–3) */}
        <section
          data-surface="light"
          className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-8 md:pb-36 lg:px-14"
        >
          <div className="grid gap-6 border-t border-black/10 pt-14 lg:grid-cols-3">
            {DOORWAYS.map((door, i) => (
              <BreathReveal key={door.href} delay={i * 0.08}>
                <Link href={door.href} className="block h-full">
                  <PointerSheenCard
                    tone="light"
                    className={`flex h-full min-h-[300px] flex-col justify-between rounded-[26px] border border-black/10 bg-[#fdfcfa] p-7 transition-all duration-300 hover:-translate-y-1 ${door.hoverBorder} sm:p-8`}
                  >
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] ${door.tagClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${door.dotClass}`} />
                      {door.index} · {door.label}
                    </span>

                    <div className="mt-10 space-y-3">
                      <h2 className="text-2xl font-normal leading-snug tracking-[-0.025em] text-[#141518] sm:text-[28px]">
                        {door.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#4c5158]">
                        {door.description}
                      </p>
                    </div>

                    <div
                      className={`mt-8 flex items-center justify-between border-t border-black/[0.08] pt-4 text-sm font-medium ${door.tagClass}`}
                    >
                      <span>{door.cta}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </div>
                  </PointerSheenCard>
                </Link>
              </BreathReveal>
            ))}
          </div>
        </section>

        <section
          data-surface="light"
          className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-10 border-t border-black/10 px-5 py-20 sm:flex-row sm:px-8 lg:px-14 lg:py-24"
        >
          <p className="max-w-[36ch] text-xl font-normal leading-snug tracking-[-0.02em] text-[#141518] sm:text-2xl">
            Every system starts by understanding your real requirements — never
            technology for its own sake.
          </p>
          <Link
            href="/discover"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-[#141518] transition-colors hover:border-[#006b97] hover:text-[#006b97]"
          >
            <span>Our perspective</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
