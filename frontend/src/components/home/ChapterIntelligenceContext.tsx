"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CH04_COPY } from "@/content/home";
import {
  ALL_SCENARIOS,
  FUNCTION_SCENARIOS,
  INDUSTRY_SCENARIOS,
  type ScenarioVisualId,
} from "@/content/scenarios";
import { ContextScenarioVisual } from "@/components/visual/ContextScenarioVisual";
import { cn } from "@/lib/utils";

const ACTIVE_PILL: Record<"blue" | "green" | "amber", string> = {
  blue: "bg-[#141518] text-[#f5f3ee] border-[#141518]",
  green: "bg-[#141518] text-[#f5f3ee] border-[#141518]",
  amber: "bg-[#141518] text-[#f5f3ee] border-[#141518]",
};

const ACTIVE_DOT: Record<"blue" | "green" | "amber", string> = {
  blue: "bg-[#02a5e7]",
  green: "bg-[#5cb947]",
  amber: "bg-[#f89f1b]",
};

const ACCENT_LABEL: Record<"blue" | "green" | "amber", string> = {
  blue: "text-[#006b97]",
  green: "text-[#2e721e]",
  amber: "text-[#8f5600]",
};

export function ChapterIntelligenceContext({
  embedded = false,
}: {
  embedded?: boolean;
} = {}) {
  const [selectedId, setSelectedId] = useState<ScenarioVisualId>("healthcare");
  const portalRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const selected =
    ALL_SCENARIOS.find((s) => s.id === selectedId) ?? ALL_SCENARIOS[0];

  // Ch 04 → Ch 05 depth portal transition (warm alabaster deepens into obsidian)
  const { scrollYProgress: portalProgress } = useScroll({
    target: portalRef,
    offset: ["start end", "end end"],
  });
  const lineScaleY = useTransform(portalProgress, [0, 1], [0.15, 1]);

  const handleTabKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedId(ALL_SCENARIOS[(idx + 1) % ALL_SCENARIOS.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedId(
        ALL_SCENARIOS[(idx - 1 + ALL_SCENARIOS.length) % ALL_SCENARIOS.length].id
      );
    }
  };

  return (
    <section
      id="chapter-context"
      data-surface="light"
      aria-labelledby="ch04-heading"
      className="relative bg-[#f5f3ee] text-[#141518]"
    >
      <div
        className={cn(
          "mx-auto max-w-[1440px]",
          embedded
            ? "border-t border-black/10 pt-20 pb-8 lg:pt-24"
            : "px-5 pt-20 pb-24 sm:px-8 lg:px-14 lg:pt-28 lg:pb-28"
        )}
      >
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[700px] space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#2e721e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5cb947]" />
              {embedded ? "Industries & Business Functions" : CH04_COPY.eyebrow}
            </p>
            <h2
              id="ch04-heading"
              className="text-[clamp(2.1rem,4.5vw,3.85rem)] font-normal leading-[1.04] tracking-[-0.035em] text-[#141518]"
            >
              {CH04_COPY.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">
            {CH04_COPY.lead}
          </p>
        </div>

        {/* Distinct Toggle Groups: Industries vs Business Functions */}
        <div
          role="tablist"
          aria-label="Industries and business functions"
          className="mt-12 grid gap-8 border-y border-black/10 py-6 md:grid-cols-12"
        >
          <div className="space-y-3 md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
              Industries
            </p>
            <div className="flex flex-wrap gap-2">
              {INDUSTRY_SCENARIOS.map((s) => {
                const active = s.id === selected.id;
                const globalIdx = ALL_SCENARIOS.findIndex((a) => a.id === s.id);
                return (
                  <button
                    key={s.id}
                    id={`tab-context-${s.id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls="context-scenario-panel"
                    onClick={() => setSelectedId(s.id)}
                    onKeyDown={(e) => handleTabKey(e, globalIdx)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer",
                      active
                        ? ACTIVE_PILL[s.accent]
                        : "border-black/15 bg-[#fdfcfa] text-[#4c5158] hover:border-black/40 hover:text-[#141518]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        active ? ACTIVE_DOT[s.accent] : "bg-black/20"
                      )}
                    />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 md:border-l md:border-black/10 md:pl-8 md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
              Business Functions
            </p>
            <div className="flex flex-wrap gap-2">
              {FUNCTION_SCENARIOS.map((s) => {
                const active = s.id === selected.id;
                const globalIdx = ALL_SCENARIOS.findIndex((a) => a.id === s.id);
                return (
                  <button
                    key={s.id}
                    id={`tab-context-${s.id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls="context-scenario-panel"
                    onClick={() => setSelectedId(s.id)}
                    onKeyDown={(e) => handleTabKey(e, globalIdx)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer",
                      active
                        ? ACTIVE_PILL[s.accent]
                        : "border-black/15 bg-[#fdfcfa] text-[#4c5158] hover:border-black/40 hover:text-[#141518]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        active ? ACTIVE_DOT[s.accent] : "bg-black/20"
                      )}
                    />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Open Monograph Spread: Visual (Left) ↔ 4 Hairline Editorial Beats (Right) */}
        <div
          id="context-scenario-panel"
          role="tabpanel"
          aria-labelledby={`tab-context-${selected.id}`}
          className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-6">
            <ContextScenarioVisual id={selected.id} />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.08em]",
                      ACCENT_LABEL[selected.accent]
                    )}
                  >
                    {selected.group === "industry" ? "Industry" : "Function"} ·{" "}
                    {selected.sublabel}
                  </span>
                </div>

                <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#141518]">
                  {selected.title}
                </h3>

                {/* Four hairline beats — Problem / AI / Human / Outcome */}
                <dl className="mt-7 divide-y divide-black/10 border-y border-black/10">
                  {[
                    { label: "Problem", body: selected.problem },
                    { label: "AI intervention", body: selected.aiIntervention },
                    { label: "Human involvement", body: selected.humanInvolvement },
                    { label: "Expected outcome", body: selected.expectedOutcome },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#686d75] sm:col-span-4 sm:pt-1">
                        {row.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#2d3136] sm:col-span-8">
                        {row.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href={`/case-studies/${selected.caseStudySlug}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#006b97] transition-colors hover:text-[#141518]"
                >
                  <span>Read full blueprint</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                </Link>
                <Link
                  href={`/ai-in-action#${selected.actionAnchor}`}
                  className="group inline-flex items-center gap-1.5 text-sm text-[#4c5158] transition-colors hover:text-[#141518]"
                >
                  <span>See {selected.actionLabel} in Action</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-[#686d75]">{CH04_COPY.honestyNote}</p>
      </div>

      {/* Ch 04 → Ch 05 continuity (omitted when embedded on /possibilities) */}
      {!embedded && (
        <div
          ref={portalRef}
          aria-hidden="true"
          className="relative flex h-28 w-full flex-col items-center justify-center overflow-hidden sm:h-36"
          style={{
            background:
              "linear-gradient(180deg, #f5f3ee 0%, #dedbd3 22%, #1d222b 68%, #080a0f 100%)",
          }}
        >
          <div className="relative h-full w-px bg-white/15">
            <motion.div
              style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
              className="h-full w-px origin-top bg-gradient-to-b from-[#02a5e7] via-[#02a5e7]/80 to-transparent"
            />
          </div>
        </div>
      )}
    </section>
  );
}
