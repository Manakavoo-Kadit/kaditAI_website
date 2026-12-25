"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { CH03_COPY, CLARITY_STAGES } from "@/content/home";
import {
  ArtifactTransformDesktop,
  ArtifactTransformDiscrete,
} from "@/components/visual/ArtifactTransformVisual";
import { cn } from "@/lib/utils";

export function ChapterComplexityClarity() {
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [manualMobileStage, setManualMobileStage] = useState<"raw" | "structured" | "outcomes">("raw");

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Track which narrative stage label is active during desktop scroll
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = v < 0.34 ? 0 : v < 0.66 ? 1 : 2;
    setActiveStageIdx((prev) => (prev === idx ? prev : idx));
  });

  // Ch 03 → Ch 04 continuity: subtle #5CB947 horizon rule draws outward
  const { scrollYProgress: railProgress } = useScroll({
    target: railRef,
    offset: ["start end", "end 70%"],
  });
  const railScaleX = useTransform(railProgress, [0, 1], [0.12, 1]);

  const activeStage = CLARITY_STAGES[activeStageIdx] ?? CLARITY_STAGES[0];

  const jumpToStage = (idx: number) => {
    const el = trackRef.current;
    if (!el || prefersReduced) {
      setManualMobileStage(CLARITY_STAGES[idx].id);
      return;
    }
    const targetFraction = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92;
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: absoluteTop + scrollable * targetFraction,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="chapter-clarity"
      data-surface="light"
      aria-labelledby="ch03-heading"
      className="relative bg-[#f5f3ee] text-[#141518]"
    >
      {/* Desktop Sticky Scroll Morph (compact 210vh — natural native scroll, zero hijacking) */}
      {!prefersReduced ? (
        <div ref={trackRef} className="relative hidden lg:block lg:h-[210vh]">
          <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden px-14 pt-20 pb-10">
            <div className="mx-auto w-full max-w-[1440px]">
              {/* Top editorial row */}
              <div className="flex items-end justify-between gap-8 pb-8">
                <div className="max-w-[680px]">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                    {CH03_COPY.eyebrow}
                  </p>
                  <h2
                    id="ch03-heading"
                    className="mt-3 text-[clamp(2.3rem,4.4vw,3.75rem)] font-normal leading-[1.03] tracking-[-0.035em] text-[#141518]"
                  >
                    {CH03_COPY.heading}
                  </h2>
                </div>

                {/* Live stage switcher (lets impatient / keyboard users jump directly) */}
                <div className="flex flex-col items-end gap-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-[#fdfcfa] p-1">
                    {CLARITY_STAGES.map((s, idx) => {
                      const active = idx === activeStageIdx;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => jumpToStage(idx)}
                          aria-current={active ? "step" : undefined}
                          className={cn(
                            "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                            active
                              ? "bg-[#141518] text-[#f5f3ee]"
                              : "text-[#4c5158] hover:text-[#141518]"
                          )}
                        >
                          {s.index} · {s.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="max-w-[44ch] text-right text-sm leading-relaxed text-[#4c5158]">
                    {activeStage.description}
                  </p>
                </div>
              </div>

              {/* Scroll-linked recognizable document morph */}
              <ArtifactTransformDesktop progress={scrollYProgress} />

              {/* Bottom caption + organic capabilities link */}
              <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-4 text-xs text-[#686d75] lg:pr-28">
                <span>{CH03_COPY.provenanceNote}</span>
                <Link
                  href={CH03_COPY.ctaHref}
                  className="group inline-flex items-center gap-1.5 font-medium text-[#006b97] transition-colors hover:text-[#141518]"
                >
                  <span>{CH03_COPY.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile / Tablet / Reduced-Motion clean discrete experience */}
      <div
        className={cn(
          "mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-24",
          !prefersReduced && "lg:hidden"
        )}
      >
        <div className="max-w-[680px] space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
            {CH03_COPY.eyebrow}
          </p>
          <h2
            id={prefersReduced ? "ch03-heading" : "ch03-heading-mobile"}
            className="text-[clamp(2rem,5vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.035em] text-[#141518]"
          >
            {CH03_COPY.heading}
          </h2>
          <p className="text-base leading-relaxed text-[#4c5158]">
            {CH03_COPY.lead}
          </p>
        </div>

        {/* Accessible pill tabs */}
        <div
          role="tablist"
          aria-label="Complexity to clarity stages"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CLARITY_STAGES.map((s) => {
            const active = manualMobileStage === s.id;
            return (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setManualMobileStage(s.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[#141518] bg-[#141518] text-[#f5f3ee]"
                    : "border-black/15 bg-[#fdfcfa] text-[#4c5158] hover:border-black/35"
                )}
              >
                {s.index} · {s.label}
              </button>
            );
          })}
        </div>

        <p className="mt-5 max-w-[56ch] text-sm leading-relaxed text-[#4c5158]">
          {CLARITY_STAGES.find((s) => s.id === manualMobileStage)?.description}
        </p>

        <div className="mt-7">
          <ArtifactTransformDiscrete stage={manualMobileStage} />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5 text-xs text-[#686d75]">
          <span>{CH03_COPY.provenanceNote}</span>
          <Link
            href={CH03_COPY.ctaHref}
            className="inline-flex items-center gap-1.5 font-medium text-[#006b97] hover:text-[#141518]"
          >
            <span>{CH03_COPY.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      {/* Ch 03 → Ch 04 continuity: #5CB947 approval hairline expands horizontally */}
      <div
        ref={railRef}
        aria-hidden="true"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-center px-5 py-4 sm:px-8 lg:px-14"
      >
        <div className="h-px w-full bg-black/10">
          <motion.div
            style={prefersReduced ? { scaleX: 1 } : { scaleX: railScaleX }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#5cb947] to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
