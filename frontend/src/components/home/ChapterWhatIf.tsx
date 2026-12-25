"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CH02_COPY, WHAT_IF_QUESTIONS, type WhatIfId } from "@/content/home";
import { WhatIfStageVisual } from "@/components/visual/WhatIfStageVisual";
import { cn } from "@/lib/utils";

const CYCLE_MS = 4600;

const ACCENT_BG = "bg-[#02a5e7]";
const ACCENT_TEXT = "text-[#02a5e7]";

export function ChapterWhatIf() {
  const sectionRef = useRef<HTMLElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const [activeId, setActiveId] = useState<WhatIfId>(WHAT_IF_QUESTIONS[0].id);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [inView, setInView] = useState(false);

  const { scrollYProgress: exitProgress } = useScroll({
    target: handoffRef,
    offset: ["start end", "end end"],
  });
  const sheetScaleX = useTransform(exitProgress, [0, 1], [0.84, 1]);
  const sheetRadius = useTransform(exitProgress, [0, 0.85], [36, 0]);
  const sheetY = useTransform(exitProgress, [0, 1], [30, 0]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-cycles one by one across desktop list and mobile slider
  useEffect(() => {
    if (!inView || paused || prefersReduced) return;
    const timer = window.setTimeout(() => {
      setActiveId((curr) => {
        const idx = WHAT_IF_QUESTIONS.findIndex((q) => q.id === curr);
        return WHAT_IF_QUESTIONS[(idx + 1) % WHAT_IF_QUESTIONS.length].id;
      });
      setCycleKey((k) => k + 1);
    }, CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [activeId, cycleKey, inView, paused, prefersReduced]);

  const selectQuestion = (id: WhatIfId) => {
    setActiveId(id);
    setCycleKey((k) => k + 1);
  };

  const stepBy = (delta: number) => {
    const idx = WHAT_IF_QUESTIONS.findIndex((q) => q.id === activeId);
    const next =
      WHAT_IF_QUESTIONS[(idx + delta + WHAT_IF_QUESTIONS.length) % WHAT_IF_QUESTIONS.length];
    selectQuestion(next.id);
  };

  const handleKeyNav = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectQuestion(WHAT_IF_QUESTIONS[(idx + 1) % WHAT_IF_QUESTIONS.length].id);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectQuestion(
        WHAT_IF_QUESTIONS[(idx - 1 + WHAT_IF_QUESTIONS.length) % WHAT_IF_QUESTIONS.length].id
      );
    }
  };

  const activeIdx = Math.max(
    0,
    WHAT_IF_QUESTIONS.findIndex((q) => q.id === activeId)
  );
  const active = WHAT_IF_QUESTIONS[activeIdx] ?? WHAT_IF_QUESTIONS[0];

  return (
    <section
      ref={sectionRef}
      id="chapter-what-if"
      data-surface="dark"
      aria-labelledby="ch02-heading"
      className="relative overflow-x-clip bg-[#080a0f] text-[#f4f2ec]"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-20 pb-20 sm:px-8 lg:px-14 lg:pt-28 lg:pb-24">
        <div className="flex items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              {CH02_COPY.eyebrow}
            </p>
            <h2
              id="ch02-heading"
              className="text-[clamp(1.9rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              {CH02_COPY.heading}
            </h2>
          </div>

          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume auto-cycle" : "Pause auto-cycle"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#b9bdc4] transition-colors hover:border-[#02a5e7] hover:text-[#f4f2ec] cursor-pointer"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" strokeWidth={1.6} />
              ) : (
                <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
              )}
            </button>
          )}
        </div>

        {/* MOBILE / TABLET (< lg): One-by-one slider — active prompt directly above its UI */}
        <div className="mt-10 space-y-5 lg:hidden">
          <div className="relative overflow-hidden border-y border-white/10 py-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="inline-flex items-center gap-2 text-[#02a5e7]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                    {active.index} · {active.tag}
                  </span>
                  <span className="text-[#868c96]">
                    {active.index} / 0{WHAT_IF_QUESTIONS.length}
                  </span>
                </div>
                <p className="text-[1.3rem] font-normal leading-snug tracking-[-0.02em] text-[#f4f2ec]">
                  {active.question}
                </p>
              </motion.div>
            </AnimatePresence>

            {!prefersReduced && !paused && inView && (
              <motion.span
                key={`mobile-progress-${active.id}-${cycleKey}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                className={cn(
                  "absolute right-0 bottom-0 left-0 h-[1.5px] origin-left opacity-85",
                  ACCENT_BG
                )}
              />
            )}
          </div>

          <WhatIfStageVisual activeId={active.id} />

          {/* Clean slider controls */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="What if slides">
              {WHAT_IF_QUESTIONS.map((q) => {
                const selected = q.id === active.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show ${q.tag}`}
                    onClick={() => selectQuestion(q.id)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                      selected ? "w-7 bg-[#02a5e7]" : "w-2 bg-white/25 hover:bg-white/45"
                    )}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous question"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#d2d5da] transition-colors hover:border-[#02a5e7] hover:text-[#02a5e7] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next question"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#d2d5da] transition-colors hover:border-[#02a5e7] hover:text-[#02a5e7] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP (lg+): Clean side-by-side list ↔ UI Stage */}
        <div className="mt-14 hidden items-center gap-14 lg:grid lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="What if highlights"
            className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5"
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
                  onClick={() => selectQuestion(q.id)}
                  onKeyDown={(e) => handleKeyNav(e, idx)}
                  className={cn(
                    "relative block w-full py-6 text-left transition-colors duration-300 focus-visible:outline-offset-4 cursor-pointer",
                    selected ? "text-[#f4f2ec]" : "text-[#6f7580] hover:text-[#c7cbd2]"
                  )}
                >
                  <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        selected ? ACCENT_BG : "bg-white/20"
                      )}
                    />
                    <span className={selected ? ACCENT_TEXT : ""}>
                      {q.index} · {q.tag}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[clamp(1.15rem,1.8vw,1.45rem)] font-normal leading-snug tracking-[-0.02em]">
                    {q.question}
                  </p>

                  {selected && !prefersReduced && !paused && inView && (
                    <motion.span
                      key={`${q.id}-${cycleKey}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                      className={cn(
                        "absolute right-0 bottom-0 left-0 h-[1.5px] origin-left opacity-85",
                        ACCENT_BG
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="whatif-stage-panel"
            role="tabpanel"
            aria-labelledby={`tab-whatif-${active.id}`}
            className="lg:col-span-7"
          >
            <WhatIfStageVisual activeId={active.id} />
          </div>
        </div>
      </div>

      {/* Section 01 → Section 02 warm-alabaster sheet expansion */}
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
          className="flex h-full w-full origin-bottom flex-col items-center justify-start bg-[#f5f3ee] pt-6 shadow-[0_-24px_70px_-20px_rgba(2,165,231,0.16)]"
        >
          <span className="h-1 w-14 rounded-full bg-black/12" />
        </motion.div>
      </div>
    </section>
  );
}
