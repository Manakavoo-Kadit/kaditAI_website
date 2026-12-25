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

const DOT_COLOR: Record<"blue" | "green" | "amber", string> = {
  blue: "bg-[#02a5e7]",
  green: "bg-[#5cb947]",
  amber: "bg-[#f89f1b]",
};

const BORDER_ACTIVE: Record<"blue" | "green" | "amber", string> = {
  blue: "border-[#02a5e7]/70 bg-[#0d1924]",
  green: "border-[#5cb947]/65 bg-[#0f1d13]",
  amber: "border-[#f89f1b]/65 bg-[#1b160d]",
};

/**
 * Minimal Section 03 — 6 clean architectural strata separating softly on scroll.
 * Pure visual hierarchy, zero dense engineering prose on the homepage.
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

  // Subtle vertical expansion across the 6 layers as visitor scrolls through
  const gapPx = useTransform(smooth, [0.1, 0.55], [4, 14]);
  const railScale = useTransform(smooth, [0.15, 0.6], [0.25, 1]);

  return (
    <section
      ref={sectionRef}
      id="section-architecture"
      data-surface="dark"
      aria-labelledby="s03-heading"
      className="relative overflow-hidden bg-[#0a0c10] text-[#f4f2ec]"
    >
      {/* Gentle alabaster -> obsidian fade handoff at top */}
      <div
        aria-hidden="true"
        className="h-20 w-full sm:h-24"
        style={{
          background:
            "linear-gradient(180deg, #f5f3ee 0%, #dedad2 18%, #1d222b 68%, #0a0c10 100%)",
        }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-24 sm:px-8 lg:px-14 lg:pt-20 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Minimal Heading */}
          <div className="space-y-6 lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              03 · Architecture
            </p>
            <h2
              id="s03-heading"
              className="text-[clamp(2.1rem,4.2vw,3.45rem)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              Simple outside.
              <br />
              Disciplined inside.
            </h2>

            {/* 3 cross-cutting legend marks (minimal, no paragraphs) */}
            <div className="flex flex-wrap gap-4 pt-2 font-mono text-[10px] uppercase tracking-[0.09em] text-[#b9bdc4]">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
                Security
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5cb947]" />
                Observability
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f89f1b]" />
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

          {/* 6 Minimal Stacked Strata + 3 Vertical Guardrail Threads */}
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
                      "flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-300 cursor-pointer",
                      active
                        ? BORDER_ACTIVE[layer.accent]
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
                        "h-1.5 w-1.5 rounded-full transition-transform",
                        DOT_COLOR[layer.accent],
                        active ? "scale-125" : "opacity-45"
                      )}
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* 3 razor-thin vertical cross-cutting rails */}
            <div aria-hidden="true" className="hidden items-stretch gap-2.5 sm:flex">
              {["bg-[#02a5e7]", "bg-[#5cb947]", "bg-[#f89f1b]"].map((c, i) => (
                <div key={i} className="relative h-full w-[2px] rounded-full bg-white/10">
                  <motion.div
                    style={prefersReduced ? { scaleY: 1 } : { scaleY: railScale }}
                    className={cn("h-full w-full origin-top rounded-full opacity-80", c)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
