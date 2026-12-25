"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  CH02_COPY,
  WHAT_IF_QUESTIONS,
  type WhatIfId,
} from "@/content/home";
import { WhatIfStageVisual } from "@/components/visual/WhatIfStageVisual";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<"blue" | "amber" | "green", string> = {
  blue: "bg-[#02a5e7]",
  amber: "bg-[#f89f1b]",
  green: "bg-[#5cb947]",
};

const ACCENT_TEXT: Record<"blue" | "amber" | "green", string> = {
  blue: "text-[#02a5e7]",
  amber: "text-[#f89f1b]",
  green: "text-[#5cb947]",
};

export function ChapterWhatIf() {
  const sectionRef = useRef<HTMLElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const [activeId, setActiveId] = useState<WhatIfId>(WHAT_IF_QUESTIONS[0].id);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);

  // Ch 01 → Ch 02 Signal Descent scroll progress
  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 45%"],
  });
  const signalScaleY = useTransform(enterProgress, [0, 1], [0.1, 1]);

  // Ch 02 → Ch 03 Warm Alabaster Canvas Expansion
  const { scrollYProgress: exitProgress } = useScroll({
    target: handoffRef,
    offset: ["start end", "end end"],
  });
  const sheetScaleX = useTransform(exitProgress, [0, 1], [0.84, 1]);
  const sheetRadius = useTransform(exitProgress, [0, 0.85], [36, 0]);
  const sheetY = useTransform(exitProgress, [0, 1], [28, 0]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-advance only while in view, not paused, and motion allowed
  useEffect(() => {
    if (!inView || userPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveId((curr) => {
        const idx = WHAT_IF_QUESTIONS.findIndex((q) => q.id === curr);
        return WHAT_IF_QUESTIONS[(idx + 1) % WHAT_IF_QUESTIONS.length].id;
      });
    }, 6200);
    return () => window.clearInterval(timer);
  }, [inView, userPaused, prefersReduced]);

  const active =
    WHAT_IF_QUESTIONS.find((q) => q.id === activeId) ?? WHAT_IF_QUESTIONS[0];

  const handleKeyNav = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = WHAT_IF_QUESTIONS[(idx + 1) % WHAT_IF_QUESTIONS.length];
      setActiveId(next.id);
      setUserPaused(true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        WHAT_IF_QUESTIONS[
          (idx - 1 + WHAT_IF_QUESTIONS.length) % WHAT_IF_QUESTIONS.length
        ];
      setActiveId(prev.id);
      setUserPaused(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="chapter-what-if"
      data-surface="dark"
      aria-labelledby="ch02-heading"
      className="relative overflow-x-clip bg-[#0b0e14] text-[#f4f2ec]"
    >
      {/* Ch 01 → Ch 02 continuity: single luminous signal descending from hero edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto flex h-24 w-full max-w-[1440px] flex-col items-center justify-start sm:h-28"
      >
        <div className="relative h-full w-px bg-white/10">
          <motion.div
            style={prefersReduced ? { scaleY: 1 } : { scaleY: signalScaleY }}
            className="h-full w-px origin-top bg-gradient-to-b from-[#02a5e7] via-[#02a5e7] to-[#02a5e7]/35"
          />
        </div>
        <span className="h-2 w-2 rounded-full bg-[#02a5e7] shadow-[0_0_16px_3px_rgba(2,165,231,0.55)]" />
      </div>

      {/* Main editorial spread */}
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:px-14 lg:pt-14 lg:pb-24">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-[760px] space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              {CH02_COPY.eyebrow}
            </p>
            <h2
              id="ch02-heading"
              className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.05] tracking-[-0.035em] text-[#f4f2ec]"
            >
              {CH02_COPY.heading}
            </h2>
          </div>

          <div className="flex max-w-[40ch] flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="text-sm leading-relaxed text-[#b9bdc4] sm:text-[15px]">
              {CH02_COPY.lead}
            </p>
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#b9bdc4] transition-colors hover:border-[#02a5e7] hover:text-[#f4f2ec] cursor-pointer"
              >
                {userPaused ? (
                  <>
                    <Play className="h-3 w-3" strokeWidth={1.6} /> Play cycle
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" strokeWidth={1.6} /> Pause cycle
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Split: Engraved Index (Left) ↔ Bespoke Visual Stage (Right) */}
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div
            role="tablist"
            aria-label="What if business questions"
            className="divide-y divide-white/10 border-y border-white/10 lg:col-span-6"
          >
            {WHAT_IF_QUESTIONS.map((q, idx) => {
              const selected = q.id === active.id;
              return (
                <button
                  key={q.id}
                  id={`tab-whatif-${q.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="whatif-stage-panel"
                  onClick={() => {
                    setActiveId(q.id);
                    setUserPaused(true);
                  }}
                  onKeyDown={(e) => handleKeyNav(e, idx)}
                  className={cn(
                    "group relative block w-full rounded-lg py-6 text-left transition-colors duration-300 focus-visible:outline-offset-4 cursor-pointer sm:py-7",
                    selected ? "text-[#f4f2ec]" : "text-[#868c96] hover:text-[#d2d5da]"
                  )}
                >
                  {/* Active side rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 bottom-6 -left-4 hidden w-[2px] rounded-full transition-all duration-300 sm:block",
                      selected ? `${ACCENT_DOT[q.accent]} opacity-100` : "opacity-0"
                    )}
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          selected ? ACCENT_DOT[q.accent] : "bg-white/20"
                        )}
                      />
                      <span className={selected ? ACCENT_TEXT[q.accent] : "text-[#686d75]"}>
                        {q.index} · {q.tag}
                      </span>
                    </span>
                    <span className="hidden text-[11px] text-[#868c96] sm:inline">
                      {q.shiftLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-[clamp(1.15rem,1.9vw,1.55rem)] font-normal leading-[1.28] tracking-[-0.02em]">
                    {q.question}
                  </p>

                  {selected && (
                    <motion.p
                      initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-3 max-w-[50ch] text-sm leading-relaxed text-[#b9bdc4]"
                    >
                      {q.outcomeNote}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="whatif-stage-panel"
            role="tabpanel"
            aria-labelledby={`tab-whatif-${active.id}`}
            className="lg:col-span-6"
          >
            <WhatIfStageVisual activeId={active.id} />
          </div>
        </div>
      </div>

      {/* Ch 02 → Ch 03 continuity: warm-alabaster sheet expands smoothly to full bleed */}
      <div
        ref={handoffRef}
        aria-hidden="true"
        className="relative mx-auto flex h-24 w-full items-end justify-center overflow-hidden pt-4 sm:h-32"
      >
        <motion.div
          style={
            prefersReduced
              ? { scaleX: 1, borderTopLeftRadius: 0, borderTopRightRadius: 0, y: 0 }
              : {
                  scaleX: sheetScaleX,
                  borderTopLeftRadius: sheetRadius,
                  borderTopRightRadius: sheetRadius,
                  y: sheetY,
                }
          }
          className="flex h-full w-full origin-bottom flex-col items-center justify-start bg-[#f5f3ee] pt-6 shadow-[0_-24px_70px_-20px_rgba(2,165,231,0.18)]"
        >
          <span className="h-1 w-14 rounded-full bg-black/12" />
        </motion.div>
      </div>
    </section>
  );
}
