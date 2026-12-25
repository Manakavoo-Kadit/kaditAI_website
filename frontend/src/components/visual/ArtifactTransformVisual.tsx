"use client";

import React from "react";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Mail,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  CLARITY_ARTIFACTS,
  CLARITY_OUTCOMES,
  type MinimalArtifact,
} from "@/content/home";
import { cn } from "@/lib/utils";

const ARTIFACT_ICON: Record<
  MinimalArtifact["type"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Email: Mail,
  PDF: FileText,
  Sheet: FileSpreadsheet,
  Call: PhoneCall,
  Policy: Scale,
};

const DOT_BG: Record<"blue" | "amber" | "green", string> = {
  blue: "bg-[#02a5e7]",
  amber: "bg-[#f89f1b]",
  green: "bg-[#5cb947]",
};

const BAR_TINT: Record<"blue" | "amber" | "green", string> = {
  blue: "bg-[#02a5e7]/55",
  amber: "bg-[#f89f1b]/75",
  green: "bg-[#5cb947]/65",
};

const CHIP_STYLE: Record<"blue" | "amber" | "green", string> = {
  blue: "border-[#02a5e7]/40 bg-[#02a5e7]/[0.08] text-[#006b97]",
  amber: "border-[#f89f1b]/50 bg-[#f89f1b]/[0.12] text-[#8f5600]",
  green: "border-[#5cb947]/45 bg-[#5cb947]/[0.1] text-[#2e721e]",
};

function SuperMotionArtifactCard({
  artifact,
  index,
  progress,
}: {
  artifact: MinimalArtifact;
  index: number;
  progress: MotionValue<number>;
}) {
  const Icon = ARTIFACT_ICON[artifact.type];

  // Dramatic deck fan in center -> exact aligned 5-column row -> gentle lift for outcomes
  const x = useTransform(progress, [0, 0.42, 1], [artifact.fanX, 0, 0]);
  const y = useTransform(progress, [0, 0.42, 0.64, 0.94], [artifact.fanY, 0, 0, -24]);
  const rotate = useTransform(progress, [0, 0.42, 1], [artifact.fanRotate, 0, 0]);
  const scale = useTransform(progress, [0, 0.42, 0.64, 0.94], [0.95, 1, 1, 0.92]);
  const opacity = useTransform(progress, [0, 0.64, 0.94], [1, 1, 0.78]);

  // Extracted micro-chip glides open as the deck snaps straight
  const chipOpacity = useTransform(progress, [0.26, 0.48], [0, 1]);
  const chipScale = useTransform(progress, [0.26, 0.48], [0.9, 1]);

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity, zIndex: index === 2 ? 20 : 10 + index }}
      className="relative flex min-h-[166px] flex-col justify-between rounded-2xl border border-black/12 bg-[#fdfcfa] p-4 shadow-[0_24px_54px_-24px_rgba(20,21,24,0.28)] will-change-transform"
    >
      <div>
        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.07em] text-[#4c5158]">
            <Icon className="h-3.5 w-3.5 text-[#006b97]" strokeWidth={1.7} />
            {artifact.type}
          </span>
          <span className={cn("h-1.5 w-1.5 rounded-full", DOT_BG[artifact.status])} />
        </div>

        <p className="mt-3 text-sm font-medium tracking-[-0.015em] text-[#141518]">
          {artifact.code}
        </p>

        {/* Minimal UI abstract bars — zero prose clutter */}
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-1.5 w-4/5 rounded-full bg-black/[0.08]" />
          <div className={cn("h-1.5 w-3/5 rounded-full", BAR_TINT[artifact.status])} />
          <div className="h-1.5 w-2/5 rounded-full bg-black/[0.06]" />
        </div>
      </div>

      <motion.div style={{ opacity: chipOpacity, scale: chipScale }} className="mt-4 origin-left">
        <span
          className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium",
            CHIP_STYLE[artifact.status]
          )}
        >
          {artifact.chip}
        </span>
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-driven desktop super-motion visualization (zero dense copy).
 */
export function ArtifactTransformDesktop({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  // Luminous horizontal scan line sweeping across the aligned deck
  const scanX = useTransform(progress, [0.22, 0.56], ["-8%", "108%"]);
  const scanOpacity = useTransform(progress, [0.18, 0.28, 0.5, 0.6], [0, 0.95, 0.95, 0]);

  // Relationship arcs draw cleanly beneath the 5 columns
  const arcDraw = useTransform(progress, [0.32, 0.58], [0, 1]);
  const arcOpacity = useTransform(progress, [0.3, 0.45, 0.72, 0.95], [0, 1, 1, 0.45]);

  // Three minimal outcome UIs surge upward with crisp depth
  const outOpacity = useTransform(progress, [0.56, 0.78], [0, 1]);
  const outY = useTransform(progress, [0.56, 0.84], [62, 0]);
  const outScale = useTransform(progress, [0.56, 0.84], [0.92, 1]);

  // Signal progress bar running right along the center rail
  const pulsePos = useTransform(progress, [0.35, 0.88], ["0%", "100%"]);

  return (
    <div className="relative hidden w-full lg:block">
      {/* Upper lane: 5 minimal UI cards + animated horizontal scan sweep */}
      <div className="relative z-10">
        <div className="grid grid-cols-5 gap-4">
          {CLARITY_ARTIFACTS.map((artifact, idx) => (
            <SuperMotionArtifactCard
              key={artifact.id}
              artifact={artifact}
              index={idx}
              progress={progress}
            />
          ))}
        </div>

        {/* Crisp electric-blue horizontal sweep beam */}
        <motion.div
          aria-hidden="true"
          style={{ left: scanX, opacity: scanOpacity }}
          className="pointer-events-none absolute -inset-y-3 z-30 w-[2px]"
        >
          <div className="h-full w-full bg-[#02a5e7] shadow-[0_0_24px_5px_rgba(2,165,231,0.5)]" />
        </motion.div>
      </div>

      {/* Animated SVG Relationship Bridges */}
      <motion.div
        style={{ opacity: arcOpacity }}
        className="relative z-0 mx-auto my-2 h-14 w-full"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1000 56" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          <motion.path
            d="M 100 0 C 100 42, 300 42, 300 0"
            fill="none"
            stroke="#02a5e7"
            strokeWidth="1.8"
            style={{ pathLength: arcDraw }}
          />
          <motion.path
            d="M 300 0 C 300 48, 500 48, 500 0"
            fill="none"
            stroke="#f89f1b"
            strokeWidth="1.6"
            strokeDasharray="6 5"
            style={{ pathLength: arcDraw }}
          />
          <motion.path
            d="M 500 0 C 500 48, 700 48, 700 0"
            fill="none"
            stroke="#02a5e7"
            strokeWidth="1.6"
            style={{ pathLength: arcDraw }}
          />
          <motion.path
            d="M 700 0 C 700 42, 900 42, 900 0"
            fill="none"
            stroke="#5cb947"
            strokeWidth="1.8"
            style={{ pathLength: arcDraw }}
          />
          <circle cx="100" cy="3" r="3.5" fill="#02a5e7" />
          <circle cx="300" cy="3" r="3.5" fill="#f89f1b" />
          <circle cx="500" cy="3" r="3.5" fill="#006b97" />
          <circle cx="700" cy="3" r="3.5" fill="#5cb947" />
          <circle cx="900" cy="3" r="3.5" fill="#5cb947" />
        </svg>

        {/* Scroll-linked traveling signal bead */}
        <div className="pointer-events-none absolute inset-x-[10%] top-[34px] h-[2px]">
          <motion.span
            style={{ left: pulsePos }}
            className="absolute -top-[4px] h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-[#02a5e7] shadow-[0_0_16px_4px_rgba(2,165,231,0.55)]"
          />
        </div>
      </motion.div>

      {/* Lower lane: 3 ultra-minimal outcome UI blocks */}
      <motion.div
        style={{ opacity: outOpacity, y: outY, scale: outScale }}
        className="grid grid-cols-3 gap-5 pt-2 will-change-transform"
      >
        {CLARITY_OUTCOMES.map((out) => {
          const Icon =
            out.id === "tool-call"
              ? Wrench
              : out.id === "decision-brief"
                ? Sparkles
                : ShieldCheck;
          const isGreen = out.tone === "green";
          return (
            <div
              key={out.id}
              className={cn(
                "flex min-h-[152px] flex-col justify-between rounded-2xl border p-6 shadow-[0_22px_50px_-26px_rgba(20,21,24,0.22)]",
                isGreen
                  ? "border-[#5cb947]/50 bg-[#f2f8f0]"
                  : "border-black/12 bg-[#fdfcfa]"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.09em]",
                    isGreen ? "text-[#2e721e]" : "text-[#006b97]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
                  {out.label}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                    CHIP_STYLE[out.tone]
                  )}
                >
                  {out.pill}
                </span>
              </div>

              <div className="flex items-end justify-between gap-4 pt-5">
                <div className="space-y-2.5">
                  <p className="text-xl font-medium tracking-[-0.025em] text-[#141518]">
                    {out.title}
                  </p>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className={cn(
                        "h-1.5 w-14 rounded-full",
                        isGreen ? "bg-[#5cb947]" : "bg-[#02a5e7]"
                      )}
                    />
                    <span className="h-1.5 w-6 rounded-full bg-black/10" />
                  </div>
                </div>
                {isGreen && (
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5cb947]/15 text-[#2e721e]">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/**
 * Crisp discrete view for mobile / tablet OR prefers-reduced-motion.
 */
export function ArtifactTransformDiscrete({
  stage,
}: {
  stage: "raw" | "structured" | "outcomes";
}) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <motion.div
      key={stage}
      initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      {stage === "raw" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CLARITY_ARTIFACTS.map((artifact, i) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            return (
              <div
                key={artifact.id}
                style={prefersReduced ? undefined : { transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.5}deg)` }}
                className="rounded-2xl border border-black/12 bg-[#fdfcfa] p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-[#006b97]" strokeWidth={1.7} />
                  <span className={cn("h-1.5 w-1.5 rounded-full", DOT_BG[artifact.status])} />
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#141518]">{artifact.code}</p>
                <div className="mt-2 space-y-1.5" aria-hidden="true">
                  <div className="h-1.5 w-4/5 rounded-full bg-black/[0.08]" />
                  <div className={cn("h-1.5 w-1/2 rounded-full", BAR_TINT[artifact.status])} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {stage === "structured" && (
        <div className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-black/12 bg-[#fdfcfa]">
          {CLARITY_ARTIFACTS.map((artifact) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            return (
              <div
                key={artifact.id}
                className="flex items-center justify-between px-4 py-3.5"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#141518]">
                  <Icon className="h-4 w-4 text-[#006b97]" strokeWidth={1.7} />
                  {artifact.code}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium",
                    CHIP_STYLE[artifact.status]
                  )}
                >
                  {artifact.chip}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {stage === "outcomes" && (
        <div className="grid gap-3 sm:grid-cols-3">
          {CLARITY_OUTCOMES.map((out) => (
            <div
              key={out.id}
              className={cn(
                "flex items-center justify-between rounded-2xl border p-5",
                out.tone === "green"
                  ? "border-[#5cb947]/50 bg-[#f2f8f0]"
                  : "border-black/12 bg-[#fdfcfa]"
              )}
            >
              <div>
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.09em]",
                    out.tone === "green" ? "text-[#2e721e]" : "text-[#006b97]"
                  )}
                >
                  {out.label}
                </span>
                <p className="mt-1 text-base font-medium text-[#141518]">{out.title}</p>
              </div>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                  CHIP_STYLE[out.tone]
                )}
              >
                {out.pill}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
