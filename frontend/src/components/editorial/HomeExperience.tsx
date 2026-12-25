"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NeuroHeroCanvas } from "@/components/visual/NeuroHeroCanvas";
import { FloatingArtifact } from "@/components/visual/FloatingArtifact";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import {
  BreathReveal,
  CursorAura,
  MagneticWrap,
  PointerSheenCard,
} from "@/components/editorial/HumanMotion";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

const DOORWAYS = [
  {
    index: "01",
    label: "Work",
    title: "System blueprints & case studies",
    description:
      "Four detailed walkthroughs showing real architectures, trade-offs, and human sign-off points.",
    href: "/case-studies",
    cta: "Read case studies",
    accent: "cobalt" as const,
    artifact: "crystal-shard" as const,
    tagClass: "text-[#2d5fa8]",
    hoverBorder: "hover:border-[#2d5fa8]/50",
    dotClass: "bg-[#2d5fa8]",
  },
  {
    index: "02",
    label: "Capabilities",
    title: "Nine AI domains, framed by outcomes",
    description:
      "Filterable problem-to-solution guides linking each capability directly to real scenarios.",
    href: "/possibilities",
    cta: "Explore capabilities",
    accent: "terracotta" as const,
    artifact: "orbital-triad" as const,
    tagClass: "text-[#b8563a]",
    hoverBorder: "hover:border-[#b8563a]/50",
    dotClass: "bg-[#b8563a]",
  },
  {
    index: "03",
    label: "Demos",
    title: "Five automated visual demonstrations",
    description:
      "Watch parallel agent orchestration, 3-turn grounded chat, document scanning, and more.",
    href: "/experience",
    cta: "Watch demonstrations",
    accent: "sage" as const,
    artifact: "prism-ring" as const,
    tagClass: "text-[#3f6d54]",
    hoverBorder: "hover:border-[#3f6d54]/50",
    dotClass: "bg-[#3f6d54]",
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
        {/* 1. Ultra-Crisp Paper Shaders NeuroNoise Hero — 6 Words + 1 CTA */}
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
                  href="/experience"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ec] px-8 py-4 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#e49174]"
                >
                  <span>Explore demos</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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

        {/* 2. Serene Editorial Breath w/ Floating Interactive Optical Lens */}
        <section
          data-surface="light"
          className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-28 sm:px-8 md:py-36 lg:grid-cols-12 lg:px-14 lg:py-44"
        >
          <div className="lg:col-span-8">
            <TextReveal
              text={ENTRY_COPY.identityReveal}
              className="max-w-[24ch] text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.14] tracking-[-0.032em] text-[#141518]"
            />
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <FloatingArtifact
              variant="optical-lens"
              accent="cobalt"
              tone="light"
              drift={34}
              className="h-44 w-44 sm:h-56 sm:w-56"
            />
          </div>
        </section>

        {/* 3. Zero-Duplication Three Doorways — Domain Colored */}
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
                    className={`flex h-full min-h-[380px] flex-col justify-between rounded-[26px] border border-black/10 bg-[#fdfcfa] p-7 transition-all duration-300 hover:-translate-y-1 ${door.hoverBorder} sm:p-8`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] ${door.tagClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${door.dotClass}`} />
                        {door.index} · {door.label}
                      </span>

                      <FloatingArtifact
                        variant={door.artifact}
                        accent={door.accent}
                        tone="light"
                        drift={14}
                        className="h-24 w-24 shrink-0"
                      />
                    </div>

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

        {/* 4. Minimalist Quiet Margin Note (No repeated content!) */}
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
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-[#141518] transition-colors hover:border-[#b8563a] hover:text-[#b8563a]"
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
