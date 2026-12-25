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
import { ApplicationStageVisual } from "@/components/editorial/ApplicationStageVisual";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const SCENARIO_CASE_LINK: Record<string, string> = {
  "make-knowledge-accessible": "/case-studies/enterprise-knowledge-grounding",
  "simplify-document-work": "/case-studies/human-supervised-document-triage",
  "improve-customer-interactions": "/case-studies/multi-agent-service-operations",
  "coordinate-repetitive-workflows": "/case-studies/multi-agent-service-operations",
  "make-data-understandable": "/case-studies/executive-decision-intelligence",
  "connect-fragmented-systems": "/case-studies/executive-decision-intelligence",
};

function AnimatedScenarioStage({ scenario }: { scenario: BusinessScenario }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative z-10 flex min-h-[460px] flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9db8c9]">
          Scenario • {scenario.index}
        </span>
        <Badge variant="dark">{scenario.stageTag}</Badge>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={scenario.id}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="my-6 space-y-4"
        >
          <h4 className="text-2xl font-normal tracking-[-0.025em] sm:text-3xl">
            {scenario.title}
          </h4>

          <ApplicationStageVisual scenarioId={scenario.id} />
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <Link
          href={SCENARIO_CASE_LINK[scenario.id] ?? "/case-studies"}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9db8c9] transition-colors hover:text-[#f4f2ec]"
        >
          Read illustrative study
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
        <Link
          href={
            scenario.targetDemoId
              ? `/ai-in-action#${scenario.targetDemoId}`
              : "/contact"
          }
          className="inline-flex items-center gap-1.5 text-xs text-[#f4f2ec] transition-colors hover:text-[#02a5e7]"
        >
          See in Action
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}

export function StickyBusinessStorytelling({
  scenarios = BUSINESS_SCENARIOS,
}: {
  scenarios?: BusinessScenario[];
}) {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-4 lg:col-span-6">
        {scenarios.map((scenario) => {
          const isActive = scenario.id === active.id;
          return (
            <article
              key={scenario.id}
              id={scenario.id}
              onMouseEnter={() => setActiveId(scenario.id)}
              onFocus={() => setActiveId(scenario.id)}
              className={cn(
                "scroll-mt-28 rounded-[24px] border p-6 transition-all duration-300 sm:p-8",
                isActive
                  ? "border-[#35596e]/35 bg-[#fdfcfa] shadow-[0_14px_38px_-20px_rgba(20,21,24,0.16)]"
                  : "border-black/10 bg-transparent hover:border-black/25"
              )}
            >
              <button
                type="button"
                onClick={() => setActiveId(scenario.id)}
                className="flex w-full items-center justify-between text-left cursor-pointer"
                aria-expanded={isActive}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#686d75]">
                  {scenario.index} / {scenario.stageTag}
                </span>
                <span
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    isActive ? "bg-[#35596e]" : "bg-black/15"
                  )}
                />
              </button>

              <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#141518] sm:text-2xl">
                {scenario.title}
              </h3>
              <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">
                {scenario.description}
              </p>

              {/* Mobile inline flow */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5 lg:hidden">
                {scenario.flowSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="rounded-md border border-black/10 bg-[#f5f3ee] px-2.5 py-1 text-[11px] text-[#4c5158]">
                      {step}
                    </span>
                    {i < scenario.flowSteps.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#686d75]" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href={
                    scenario.targetDemoId
                      ? `/ai-in-action#${scenario.targetDemoId}`
                      : "/contact"
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#006b97] transition-colors hover:text-[#141518]"
                >
                  <span>{scenario.actionLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href={SCENARIO_CASE_LINK[scenario.id] ?? "/case-studies"}
                  className="text-xs text-[#686d75] transition-colors hover:text-[#141518]"
                >
                  Study blueprint
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Right sticky dark AnimatedBeam stage */}
      <div className="hidden lg:col-span-6 lg:block">
        <div
          data-surface="dark"
          className="sticky top-24 overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0b0e] p-8 text-[#f4f2ec]"
        >
          <DotPattern className="text-white/[0.06]" width={26} height={26} cr={0.85} />
          <AnimatedScenarioStage scenario={active} />
        </div>
      </div>
    </div>
  );
}

export function ProcessComparisonSlider() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-black/10 bg-[#fdfcfa] shadow-[0_14px_40px_-20px_rgba(20,21,24,0.14)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-5 py-3.5">
        <span className="text-xs text-[#4c5158]">
          Illustrative process comparison — Drag or use arrow keys
        </span>
        <Badge variant="simulation">Conceptual Example</Badge>
      </div>

      <ReactCompareSlider
        style={{ height: 340 }}
        handle={
          <ReactCompareSliderHandle
            buttonStyle={{
              backgroundColor: "#0a0b0e",
              border: "2px solid #9db8c9",
              color: "#f4f2ec",
              width: 38,
              height: 38,
              boxShadow: "0 8px 24px rgba(10,11,14,0.28)",
            }}
            linesStyle={{ backgroundColor: "#35596e", width: 2 }}
          />
        }
        itemOne={
          <div className="flex h-full w-full flex-col justify-between bg-[#ece9e1] p-6 sm:p-10">
            <span className="text-xs uppercase tracking-[0.06em] text-[#686d75]">
              Before — Manual & Fragmented
            </span>
            <div className="max-w-sm space-y-3">
              <p className="text-xl font-medium tracking-[-0.02em] text-[#141518] sm:text-2xl">
                Scattered documents and manual cross-checking
              </p>
              <ul className="space-y-2 text-sm text-[#4c5158]">
                <li>• Searching across emails, shared folders and PDFs</li>
                <li>• Re-keying invoice line items by hand</li>
                <li>• Unclear handoffs for approvals and exceptions</li>
              </ul>
            </div>
            <span className="text-xs text-[#686d75]">Slide right to inspect →</span>
          </div>
        }
        itemTwo={
          <div
            data-surface="dark"
            className="flex h-full w-full flex-col justify-between bg-[#0a0b0e] p-6 text-right text-[#f4f2ec] sm:p-10"
          >
            <span className="text-xs uppercase tracking-[0.06em] text-[#9db8c9]">
              After — Grounded & Human-Supervised
            </span>
            <div className="ml-auto max-w-sm space-y-3">
              <p className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                Guided retrieval, structured review and clear oversight
              </p>
              <ul className="space-y-2 text-sm text-[#b9bdc4]">
                <li>Cited source passages retrieved in one view •</li>
                <li>Extracted fields with missing-data review flags •</li>
                <li>Consequential actions pause for human approval •</li>
              </ul>
            </div>
            <span className="text-xs text-[#868c96]">← Conceptual AI-assisted state</span>
          </div>
        }
      />
    </div>
  );
}
