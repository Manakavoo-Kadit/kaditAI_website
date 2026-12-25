"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { MINIMAL_ARCH_LAYERS } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Minimal Section 03 — 6 architectural obsidian strata + KADIT blue accent.
 * Zero mixed rainbow colors: monochrome black/silver + single signature blue.
 */
export function ChapterMinimalStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [activeIdx, setActiveIdx] = useState<number>(2);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.45,
  });

  const gapPx = useTransform(smooth, [0.1, 0.55], [4, 14]);
  const railScale = useTransform(smooth, [0.15, 0.6], [0.25, 1]);

  return (
    <section
      ref={sectionRef}
      id="section-architecture"
      data-surface="dark"
      aria-labelledby="s03-heading"
      className="relative overflow-hidden bg-[#f5f3ee] text-[#f4f2ec]"
    >
      {/* Seamless sculptural obsidian horizon emerging cleanly from alabaster (zero harsh line seam!) */}
      <div className="relative overflow-hidden rounded-t-[40px] bg-[#0a0c10] sm:rounded-t-[60px]">
        {/* Soft atmospheric blue crest glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[260px]"
          style={{
            background:
              "radial-gradient(58% 90% at 50% -12%, rgba(2,165,231,0.16) 0%, rgba(10,12,16,0) 74%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-24 pb-24 sm:px-8 lg:px-14 lg:pt-28 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              03 · Architecture
            </p>
            <h2
              id="s03-heading"
              className="text-[clamp(2.1rem,4.2vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.035em] text-[#f4f2ec]"
            >
              Simple outside.
              <br />
              Disciplined inside.
            </h2>

            {/* Stepped monochrome/blue cross-cutting legend */}
            <div className="flex flex-wrap gap-5 pt-2 font-mono text-[10px] uppercase tracking-[0.09em] text-[#868c96]">
              <span className="inline-flex items-center gap-2 text-[#d2d5da]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                Security
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]/55" />
                Observability
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f4f2ec]/40" />
                Evaluation
              </span>
            </div>

            <div className="pt-2">
              <Link
                href="/possibilities"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#02a5e7] transition-colors hover:text-[#f4f2ec]"
              >
                <span>Explore full capabilities</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </div>

          <div className="relative flex items-stretch gap-5 lg:col-span-7">
            <motion.div
              style={prefersReduced ? { gap: 10 } : { gap: gapPx }}
              className="flex flex-1 flex-col items-end"
            >
              {MINIMAL_ARCH_LAYERS.map((layer, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={layer.index}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    style={{ width: layer.width }}
                    className={cn(
                      "flex min-w-[228px] items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 cursor-pointer sm:min-w-0 sm:px-5 sm:py-4",
                      active
                        ? "border-[#02a5e7]/75 bg-[#0c1824]"
                        : "border-white/10 bg-white/[0.025] hover:border-white/25"
                    )}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="font-mono text-[10px] text-[#686d75]">
                        {layer.index}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-medium tracking-[-0.015em] sm:text-base",
                          active ? "text-[#f4f2ec]" : "text-[#b9bdc4]"
                        )}
                      >
                        {layer.name}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-all",
                        active ? "scale-125 bg-[#02a5e7]" : "bg-white/20"
                      )}
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* 3 stepped blue/silver cross-cutting guardrail threads */}
            <div aria-hidden="true" className="hidden items-stretch gap-2.5 sm:flex">
              {["bg-[#02a5e7]", "bg-[#02a5e7]/50", "bg-[#f4f2ec]/30"].map((c, i) => (
                <div key={i} className="relative h-full w-[2px] rounded-full bg-white/10">
                  <motion.div
                    style={prefersReduced ? { scaleY: 1 } : { scaleY: railScale }}
                    className={cn("h-full w-full origin-top rounded-full", c)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
