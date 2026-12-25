"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NeuroHeroCanvas } from "@/components/visual/NeuroHeroCanvas";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { CursorAura, MagneticWrap } from "@/components/editorial/HumanMotion";
import { ChapterWhatIf } from "@/components/home/ChapterWhatIf";
import { ChapterComplexityClarity } from "@/components/home/ChapterComplexityClarity";
import { ChapterIntelligenceContext } from "@/components/home/ChapterIntelligenceContext";
import { BRAND } from "@/content/site-data";

const CONTINUE_LINKS = [
  { label: "Case studies", href: "/case-studies", accent: "hover:text-[#02a5e7]" },
  { label: "Capabilities", href: "/possibilities", accent: "hover:text-[#5cb947]" },
  { label: "AI in Action", href: "/ai-in-action", accent: "hover:text-[#f89f1b]" },
  { label: "Discover KADIT", href: "/discover", accent: "hover:text-[#02a5e7]" },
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
    <div className="relative min-h-screen bg-[#080a0f] text-[#141518]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main id="main-content">
        {/* Chapter 01 — Preserved NeuroNoise Hero (approved Phase 1 composition & colors) */}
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

        {/* Chapter 02 — What if? (Signal descent → bespoke artifact transforms → alabaster expansion) */}
        <ChapterWhatIf />

        {/* Chapter 03 — From complexity to clarity (Sticky document morph → approval horizon rail) */}
        <ChapterComplexityClarity />

        {/* Chapter 04 — Intelligence in context (Industries vs Functions → depth portal to obsidian) */}
        <ChapterIntelligenceContext />

        {/* Transitional bridge strip until Chapters 05–07 are added in Phase 3 */}
        <section
          data-surface="dark"
          aria-label="Explore further"
          className="border-b border-white/10 bg-[#080a0f] text-[#f4f2ec]"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center lg:px-14">
            <p className="max-w-[38ch] text-sm leading-relaxed text-[#b9bdc4]">
              Ready to go deeper? Explore system blueprints, nine AI domains,
              or illustrative walkthroughs while Chapters 05–07 arrive next.
            </p>
            <nav aria-label="Secondary quick links" className="flex flex-wrap gap-6 text-sm text-[#f4f2ec]">
              {CONTINUE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1 transition-colors ${item.accent}`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.6} />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
