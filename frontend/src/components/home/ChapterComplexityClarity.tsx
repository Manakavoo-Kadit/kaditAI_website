"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { CH03_COPY, CLARITY_STAGES } from "@/content/home";
import { ArtifactTransformDesktop } from "@/components/visual/ArtifactTransformVisual";
import { ScaledDesktopStage } from "@/components/visual/ScaledDesktopStage";
import { cn } from "@/lib/utils";

/**
 * Unified horizontal 3-act visual across ALL viewports (desktop, tablet, mobile).
 * On narrow screens, ScaledDesktopStage minimizes size proportionally WITHOUT
 * collapsing or altering the horizontal desktop alignment.
 */
export function ChapterComplexityClarity() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const staticProgress = useMotionValue(1);

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 92,
    damping: 26,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const idx = v < 0.28 ? 0 : v < 0.66 ? 1 : 2;
    setActiveStageIdx((prev) => (prev === idx ? prev : idx));
  });

  const jumpToStage = (idx: number) => {
    const targetFraction = idx === 0 ? 0.02 : idx === 1 ? 0.56 : 0.96;
    if (prefersReduced) {
      setActiveStageIdx(idx);
      animate(staticProgress, targetFraction, { duration: 0.01 });
      return;
    }
    const el = trackRef.current;
    if (!el) return;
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
      {!prefersReduced ? (
        <div ref={trackRef} className="relative h-[220vh] lg:h-[260vh]">
          <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-20 pb-10 sm:px-8 lg:px-14 lg:pb-12">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="flex flex-col items-start justify-between gap-5 pb-8 sm:flex-row sm:items-end lg:pb-10">
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                    {CH03_COPY.eyebrow}
                  </p>
                  <h2
                    id="ch03-heading"
                    className="mt-3 text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.03] tracking-[-0.035em] text-[#141518]"
                  >
                    {CH03_COPY.heading}
                  </h2>
                </div>

                <div className="inline-flex items-center gap-1 rounded-full border border-black/12 bg-[#fdfcfa] p-1">
                  {CLARITY_STAGES.map((s, idx) => {
                    const active = idx === activeStageIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpToStage(idx)}
                        aria-current={active ? "step" : undefined}
                        className={cn(
                          "rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer sm:px-4 sm:text-xs",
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
              </div>

              {/* Exact horizontal desktop layout proportionally scaled on tablet & mobile */}
              <ScaledDesktopStage designWidth={1044} minHeight={458} className="mx-auto">
                <div className="w-[1044px] px-3 py-8">
                  <ArtifactTransformDesktop progress={smoothProgress} />
                </div>
              </ScaledDesktopStage>

              <div className="mt-8 flex items-center justify-end lg:mt-10 lg:pr-28">
                <Link
                  href={CH03_COPY.ctaHref}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#006b97] transition-colors hover:text-[#141518]"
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
      ) : (
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-14 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-5 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                {CH03_COPY.eyebrow}
              </p>
              <h2
                id="ch03-heading"
                className="mt-3 text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.03] tracking-[-0.035em] text-[#141518]"
              >
                {CH03_COPY.heading}
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full border border-black/12 bg-[#fdfcfa] p-1">
              {CLARITY_STAGES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpToStage(idx)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    activeStageIdx === idx
                      ? "bg-[#141518] text-[#f5f3ee]"
                      : "text-[#4c5158] hover:text-[#141518]"
                  )}
                >
                  {s.index} · {s.label}
                </button>
              ))}
            </div>
          </div>

          <ScaledDesktopStage designWidth={1044} minHeight={458} className="mx-auto">
            <div className="w-[1044px] px-3 py-8">
              <ArtifactTransformDesktop progress={staticProgress} />
            </div>
          </ScaledDesktopStage>
        </div>
      )}
    </section>
  );
}
