"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MINIMAL_PILLARS } from "@/content/home";
import { cn } from "@/lib/utils";

const TEXT_TINT: Record<"blue" | "green" | "amber", string> = {
  blue: "text-[#006b97]",
  green: "text-[#2e721e]",
  amber: "text-[#8f5600]",
};

const DOT_TINT: Record<"blue" | "green" | "amber", string> = {
  blue: "bg-[#02a5e7]",
  green: "bg-[#5cb947]",
  amber: "bg-[#f89f1b]",
};

/**
 * Minimal Section 04 — Calm alabaster typographic breath & 3 crisp doorways.
 */
export function ChapterMinimalClosing() {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="section-principles"
      data-surface="light"
      aria-labelledby="s04-heading"
      className="bg-[#f5f3ee] text-[#141518]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="max-w-[780px] space-y-5">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#2e721e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb947]" />
            04 · KADIT.ai
          </p>
          <h2
            id="s04-heading"
            className="text-[clamp(2rem,4.6vw,3.9rem)] font-normal leading-[1.06] tracking-[-0.035em]"
          >
            Calm intelligence, built around real human work.
          </h2>
        </div>

        {/* Unboxed 3-column typographic hairline links */}
        <div className="mt-16 grid gap-10 border-t border-black/10 pt-10 md:grid-cols-3 md:gap-8">
          {MINIMAL_PILLARS.map((p, idx) => (
            <motion.div
              key={p.index}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={p.href}
                className="group flex flex-col justify-between gap-8 border-b border-black/10 pb-8 transition-colors hover:border-black/35"
              >
                <span className={cn("inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em]", TEXT_TINT[p.tone])}>
                  <span className={cn("h-1.5 w-1.5 rounded-full", DOT_TINT[p.tone])} />
                  {p.index} · {p.label}
                </span>

                <div className="flex items-end justify-between">
                  <span className="text-[clamp(1.75rem,3vw,2.6rem)] font-normal leading-none tracking-[-0.03em] text-[#141518]">
                    {p.title}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-[#686d75] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141518]"
                    strokeWidth={1.6}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
