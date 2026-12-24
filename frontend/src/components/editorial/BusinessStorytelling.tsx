"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
} from "react-compare-slider";
import {
  BUSINESS_SCENARIOS,
  type BusinessScenario,
} from "@/content/site-data";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function StickyBusinessStorytelling({
  scenarios = BUSINESS_SCENARIOS,
}: {
  scenarios?: BusinessScenario[];
}) {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const prefersReduced = useReducedMotion();
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left column: scrollable editorial challenges */}
      <div className="space-y-4 lg:col-span-6">
        {scenarios.map((scenario) => {
          const isActive = scenario.id === active.id;
          return (
            <article
              key={scenario.id}
              onMouseEnter={() => setActiveId(scenario.id)}
              onFocus={() => setActiveId(scenario.id)}
              className={cn(
                "rounded-2xl border p-6 transition-all duration-300 sm:p-8",
                isActive
                  ? "border-[#3b627a]/35 bg-white shadow-[0_12px_36px_-18px_rgba(17,20,24,0.12)]"
                  : "border-black/10 bg-transparent hover:border-black/25"
              )}
            >
              <button
                type="button"
                onClick={() => setActiveId(scenario.id)}
                className="flex w-full items-center justify-between text-left cursor-pointer"
                aria-expanded={isActive}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
                  {scenario.index} / {scenario.stageTag}
                </span>
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    isActive ? "bg-[#3b627a]" : "bg-black/15"
                  )}
                />
              </button>

              <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#111418] sm:text-2xl">
                {scenario.title}
              </h3>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#4a525d] sm:text-[15px]">
                {scenario.description}
              </p>

              {/* Mobile inline mini flow (hidden on desktop where sticky pane shows it) */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5 lg:hidden">
                {scenario.flowSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="rounded-md border border-black/10 bg-[#f7f6f2] px-2.5 py-1 font-mono text-[10px] text-[#4a525d]">
                      {step}
                    </span>
                    {i < scenario.flowSteps.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#636c78]" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href={
                    scenario.targetDemoId
                      ? `/playground/demos#${scenario.targetDemoId}`
                      : "/playground/concept-a#closing"
                  }
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3b627a] transition-colors hover:text-[#111418]"
                >
                  <span>{scenario.actionLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Right column: sticky dark obsidian illustrative diagram viewport (desktop) */}
      <div className="hidden lg:col-span-6 lg:block">
        <div
          data-surface="dark"
          className="sticky top-24 overflow-hidden rounded-[24px] border border-white/10 bg-[#090b0e] p-8 text-[#f4f3ef]"
        >
          <DotPattern className="text-white/[0.06]" width={26} height={26} cr={0.85} />
          <div className="relative z-10 flex min-h-[420px] flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
                Illustrative flow • {active.index}
              </span>
              <Badge variant="dark">{active.stageTag}</Badge>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="my-10 space-y-6"
              >
                <h4 className="text-3xl font-normal tracking-[-0.025em]">
                  {active.title}
                </h4>

                <div className="space-y-3 pt-2">
                  {active.flowSteps.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center justify-between rounded-xl border border-white/12 bg-[#11151b]/90 px-4 py-3.5"
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="font-mono text-[11px] text-[#8baec4]">
                          0{i + 1}
                        </span>
                        <span className="text-sm font-medium text-[#f4f3ef]">
                          {step}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
                        {i === active.flowSteps.length - 1 ? "Outcome" : "Stage"}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono text-[11px] text-[#848d98]">
                Conceptual diagram — not live client data
              </span>
              <Link
                href={
                  active.targetDemoId
                    ? `/playground/demos#${active.targetDemoId}`
                    : "/playground/concept-a#closing"
                }
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.08em] text-[#f4f3ef] transition-colors hover:text-[#8baec4]"
              >
                Open
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive before-and-after business process comparison using MIT react-compare-slider.
 * Keyboard accessible (ArrowLeft/ArrowRight) and touch draggable.
 */
export function ProcessComparisonSlider() {
  return (
    <div className="overflow-hidden rounded-[22px] border border-black/10 bg-white shadow-[0_12px_40px_-20px_rgba(17,20,24,0.14)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-5 py-3.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4a525d]">
          Illustrative process comparison — Drag or use arrow keys
        </span>
        <Badge variant="simulation">Conceptual Example</Badge>
      </div>

      <ReactCompareSlider
        style={{ height: 340 }}
        handle={
          <ReactCompareSliderHandle
            buttonStyle={{
              backgroundColor: "#090b0e",
              border: "2px solid #8baec4",
              color: "#f4f3ef",
              width: 38,
              height: 38,
              boxShadow: "0 8px 24px rgba(9,11,14,0.28)",
            }}
            linesStyle={{ backgroundColor: "#3b627a", width: 2 }}
          />
        }
        itemOne={
          <div className="flex h-full w-full flex-col justify-between bg-[#eeede8] p-6 sm:p-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
              Before — Manual & Fragmented
            </span>
            <div className="max-w-sm space-y-3">
              <p className="text-xl font-medium tracking-[-0.02em] text-[#111418] sm:text-2xl">
                Scattered documents and manual cross-checking
              </p>
              <ul className="space-y-2 text-sm text-[#4a525d]">
                <li>• Searching across emails, shared folders and PDFs</li>
                <li>• Re-keying invoice line items by hand</li>
                <li>• Unclear handoffs for approvals and exceptions</li>
              </ul>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#636c78]">
              Slide right to inspect →
            </span>
          </div>
        }
        itemTwo={
          <div
            data-surface="dark"
            className="flex h-full w-full flex-col justify-between bg-[#090b0e] p-6 text-right text-[#f4f3ef] sm:p-10"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
              After — Grounded & Human-Supervised
            </span>
            <div className="ml-auto max-w-sm space-y-3">
              <p className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                Guided retrieval, structured review and clear oversight
              </p>
              <ul className="space-y-2 text-sm text-[#b2b8c0]">
                <li>Cited source passages retrieved in one view •</li>
                <li>Extracted fields with missing-data review flags •</li>
                <li>Consequential actions pause for human approval •</li>
              </ul>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
              ← Conceptual AI-assisted state
            </span>
          </div>
        }
      />
    </div>
  );
}
