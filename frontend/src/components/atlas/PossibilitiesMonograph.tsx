"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AI_POSSIBILITIES,
  CAPABILITY_ENRICHMENT,
  type CapabilityCategory,
} from "@/content/site-data";
import { PointerSheenCard } from "@/components/editorial/HumanMotion";
import { cn } from "@/lib/utils";

const CATEGORIES: CapabilityCategory[] = [
  "All",
  "Language & Agents",
  "Documents & Data",
  "Perception & Voice",
];

/**
 * Minimal animated architectural micro-visual tailored to each AI capability.
 * Built purely with motion/react — calm, subtle, useful, zero heavy images or CSS bloat.
 */
function CapabilityVisual({ id }: { id: string }) {
  const reduce = useReducedMotion();

  if (id === "generative-ai") {
    return (
      <div className="flex h-20 w-full flex-col justify-center gap-2 px-2">
        {[0.88, 0.64, 0.94, 0.52].map((w, i) => (
          <motion.div
            key={i}
            animate={reduce ? undefined : { opacity: [0.28, 0.9, 0.28], scaleX: [0.88, 1, 0.88] }}
            transition={{ duration: 3.2, delay: i * 0.35, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: `${w * 100}%` }}
            className={cn(
              "h-1.5 rounded-full origin-left",
              i === 1 ? "bg-[#9db8c9]" : "bg-white/30"
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "agentic-ai") {
    return (
      <div className="relative flex h-20 w-full items-center justify-between px-4">
        <div className="absolute right-8 left-8 top-1/2 h-px -translate-y-1/2 bg-white/15" />
        {[0, 1, 2, 3].map((n) => (
          <motion.span
            key={n}
            animate={reduce ? undefined : { scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.6, delay: n * 0.55, repeat: Infinity }}
            className={cn(
              "relative z-10 h-3 w-3 rounded-full border",
              n === 3 ? "border-[#7ec2a4] bg-[#7ec2a4]/30" : "border-[#9db8c9] bg-[#9db8c9]/25"
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "machine-learning") {
    return (
      <svg viewBox="0 0 180 64" className="h-20 w-full" fill="none">
        <motion.path
          d="M 8 50 Q 45 48, 72 30 T 130 22 T 172 10"
          stroke="#9db8c9"
          strokeWidth="1.5"
          initial={{ pathLength: reduce ? 1 : 0.2, opacity: 0.4 }}
          animate={reduce ? undefined : { pathLength: [0.2, 1, 1], opacity: [0.4, 1, 0.5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {[
          [26, 46],
          [66, 33],
          [110, 26],
          [148, 16],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="#f4f2ec" opacity="0.65" />
        ))}
      </svg>
    );
  }

  if (id === "computer-vision") {
    return (
      <div className="relative flex h-20 w-full items-center justify-center">
        <div className="relative h-14 w-24 rounded-lg border border-white/20">
          <span className="absolute -top-0.5 -left-0.5 h-3 w-3 border-t-2 border-l-2 border-[#9db8c9]" />
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 border-t-2 border-r-2 border-[#9db8c9]" />
          <span className="absolute -bottom-0.5 -left-0.5 h-3 w-3 border-b-2 border-l-2 border-[#9db8c9]" />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 border-b-2 border-r-2 border-[#9db8c9]" />
          <motion.div
            animate={reduce ? { top: "50%" } : { top: ["12%", "84%", "12%"] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-1 left-1 h-px bg-[#9db8c9]"
          />
        </div>
      </div>
    );
  }

  if (id === "voice-intelligence") {
    const heights = [16, 34, 24, 46, 28, 38, 18, 32, 20];
    return (
      <div className="flex h-20 w-full items-center justify-center gap-1.5">
        {heights.map((h, i) => (
          <motion.span
            key={i}
            animate={reduce ? { height: h * 0.65 } : { height: [10, h, 10] }}
            transition={{
              duration: 1.9,
              delay: i * 0.12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={cn(
              "w-1 rounded-full",
              i === 3 || i === 5 ? "bg-[#9db8c9]" : "bg-white/35"
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "document-intelligence") {
    return (
      <div className="flex h-20 w-full items-center justify-center gap-4">
        <div className="relative h-14 w-11 overflow-hidden rounded border border-white/20 bg-white/[0.06] p-2">
          <div className="space-y-1.5">
            <div className="h-1 w-full rounded bg-white/30" />
            <div className="h-1 w-4/5 rounded bg-[#e0a973]/70" />
            <div className="h-1 w-full rounded bg-white/25" />
          </div>
        </div>
        <motion.div
          animate={reduce ? undefined : { x: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="h-px w-6 bg-[#9db8c9]"
        />
        <div className="space-y-1.5">
          <div className="h-2 w-12 rounded-full bg-[#9db8c9]/45" />
          <div className="h-2 w-9 rounded-full bg-[#e0a973]/60" />
          <div className="h-2 w-14 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (id === "data-intelligence") {
    const heights = [30, 56, 40, 74, 62];
    return (
      <div className="flex h-20 w-full items-end justify-center gap-2.5 pb-2">
        {heights.map((h, i) => (
          <motion.span
            key={i}
            animate={reduce ? { height: `${h * 0.7}%` } : { height: [`${h * 0.45}%`, `${h * 0.85}%`, `${h * 0.45}%`] }}
            transition={{ duration: 2.8, delay: i * 0.18, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "w-3 rounded-t-sm",
              i === 3 ? "bg-[#9db8c9]" : "bg-white/22"
            )}
          />
        ))}
      </div>
    );
  }

  if (id === "intelligent-automation") {
    return (
      <div className="flex h-20 w-full flex-col justify-center gap-2.5 px-4">
        {[0, 1].map((rail) => (
          <div key={rail} className="relative h-1 w-full overflow-hidden rounded-full bg-white/12">
            <motion.div
              animate={reduce ? { left: "35%" } : { left: ["-25%", "105%"] }}
              transition={{
                duration: 2.4,
                delay: rail * 0.9,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-0 h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#9db8c9] to-transparent"
            />
          </div>
        ))}
      </div>
    );
  }

  // Multimodal AI — overlapping planes converging
  return (
    <div className="relative flex h-20 w-full items-center justify-center">
      {[-18, 0, 18].map((offset, i) => (
        <motion.span
          key={i}
          animate={reduce ? { x: offset * 0.55 } : { x: [offset, offset * 0.35, offset] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute h-10 w-10 rounded-full border",
            i === 1 ? "border-[#9db8c9] bg-[#9db8c9]/18" : "border-white/25 bg-white/[0.04]"
          )}
        />
      ))}
    </div>
  );
}

const CATEGORY_ACCENT: Record<string, { label: string; dot: string; border: string; link: string }> = {
  "Language & Agents": {
    label: "text-[#2d5fa8]",
    dot: "bg-[#2d5fa8]",
    border: "hover:border-[#2d5fa8]/45",
    link: "text-[#2d5fa8]",
  },
  "Documents & Data": {
    label: "text-[#965c1d]",
    dot: "bg-[#965c1d]",
    border: "hover:border-[#965c1d]/45",
    link: "text-[#965c1d]",
  },
  "Perception & Voice": {
    label: "text-[#b8563a]",
    dot: "bg-[#b8563a]",
    border: "hover:border-[#b8563a]/45",
    link: "text-[#b8563a]",
  },
};

export function PossibilitiesMonograph() {
  const [category, setCategory] = useState<CapabilityCategory>("All");

  const filtered =
    category === "All"
      ? AI_POSSIBILITIES
      : AI_POSSIBILITIES.filter(
          (item) => CAPABILITY_ENRICHMENT[item.id]?.category === category
        );

  return (
    <div className="space-y-12">
      {/* Minimal category filter tabs with shared layoutId pill */}
      <div className="flex flex-wrap items-center gap-2 border-b border-black/10 pb-6">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-[13px]",
                active ? "text-[#f5f3ee]" : "text-[#4c5158] hover:text-[#141518]"
              )}
            >
              {active && (
                <motion.span
                  layoutId="possibilities-filter-pill"
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-[#141518]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Rich editorial capability grid (not generic icon cards!) */}
      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => {
            const extra = CAPABILITY_ENRICHMENT[item.id];
            const accent =
              CATEGORY_ACCENT[extra?.category ?? "Language & Agents"] ??
              CATEGORY_ACCENT["Language & Agents"];
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <PointerSheenCard
                  tone="light"
                  className={cn(
                    "flex h-full flex-col justify-between rounded-[24px] border border-black/10 bg-[#fdfcfa] p-6 transition-colors sm:p-7",
                    accent.border
                  )}
                >
                  <div>
                    {/* Dark minimalist animated visual window */}
                    <div
                      data-surface="dark"
                      className="mb-6 flex items-center justify-center overflow-hidden rounded-2xl bg-[#0d1015] px-4 py-3"
                    >
                      <CapabilityVisual id={item.id} />
                    </div>

                    <p className={cn("inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em]", accent.label)}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
                      {extra?.category}
                    </p>
                    <h2 className="mt-2 text-2xl font-normal tracking-[-0.025em] text-[#141518]">
                      {item.title}
                    </h2>

                    {/* Problem -> Solution micro-story */}
                    {extra?.problem && extra?.solution && (
                      <div className="mt-4 space-y-2.5 border-l-2 border-[#35596e]/25 pl-3.5 text-xs leading-relaxed">
                        <p className="text-[#686d75]">
                          <span className="font-medium text-[#141518]">Problem: </span>
                          {extra.problem}
                        </p>
                        <p className="text-[#35596e]">
                          <span className="font-medium text-[#141518]">Solution: </span>
                          {extra.solution}
                        </p>
                      </div>
                    )}

                    {extra?.examples && (
                      <ul className="mt-5 space-y-1.5 border-t border-black/[0.07] pt-4 text-xs text-[#4c5158]">
                        {extra.examples.map((ex) => (
                          <li key={ex} className="flex items-center gap-2">
                            <span className="h-1 w-1 rounded-full bg-[#35596e]" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] pt-4">
                    {extra?.relatedCaseSlug ? (
                      <Link
                        href={`/case-studies/${extra.relatedCaseSlug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#35596e] transition-colors hover:text-[#141518]"
                      >
                        Study blueprint
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    ) : (
                      <span className="text-xs text-[#686d75]">
                        Advisory capability
                      </span>
                    )}

                    <div className="flex items-center gap-3">
                      {extra?.relatedAppAnchor && (
                        <Link
                          href={`/applications#${extra.relatedAppAnchor}`}
                          className="text-xs text-[#686d75] transition-colors hover:text-[#141518]"
                        >
                          Scenario
                        </Link>
                      )}
                      {item.relatedDemoId && (
                        <Link
                          href={`/ai-in-action#${item.relatedDemoId}`}
                          className="text-xs font-medium text-[#141518] transition-colors hover:text-[#006b97]"
                        >
                          See in Action
                        </Link>
                      )}
                    </div>
                  </div>
                </PointerSheenCard>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
