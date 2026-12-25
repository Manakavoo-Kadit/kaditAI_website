"use client";

import React from "react";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Mail,
  PhoneCall,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { CLARITY_ARTIFACTS, type MinimalArtifact } from "@/content/home";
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

const INPUT_ANGLES = [-7, 4, -3, 6, -5];
const INPUT_X_OFFSETS = [-14, 18, -8, 14, -12];

function InputRow({
  artifact,
  index,
  progress,
}: {
  artifact: MinimalArtifact;
  index: number;
  progress: MotionValue<number>;
}) {
  const Icon = ARTIFACT_ICON[artifact.type];

  // Scattered organic angles straighten cleanly as the optical lens passes through
  const start = 0.08 + index * 0.055;
  const end = start + 0.28;

  const rotate = useTransform(progress, [0, start, end, 1], [INPUT_ANGLES[index], INPUT_ANGLES[index] * 0.85, 0, 0]);
  const x = useTransform(progress, [0, start, end, 1], [INPUT_X_OFFSETS[index], INPUT_X_OFFSETS[index], 0, 0]);
  const borderOpacity = useTransform(progress, [start, end], [0, 1]);
  const tagOpacity = useTransform(progress, [start + 0.1, end + 0.06], [0, 1]);
  const tagX = useTransform(progress, [start + 0.1, end + 0.06], [-10, 0]);

  const isFlag = artifact.status === "amber";

  return (
    <motion.div
      style={{ rotate, x }}
      className="relative flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-[#fdfcfa] px-4 py-3.5 shadow-[0_14px_34px_-22px_rgba(20,21,24,0.22)] will-change-transform"
    >
      {/* Active blue lock border revealed after lens pass */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderOpacity }}
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl border",
          isFlag ? "border-[#f89f1b]/55" : "border-[#02a5e7]/45"
        )}
      />

      <div className="relative z-10 flex items-center gap-3 min-w-0">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f5f3ee] text-[#006b97]">
          <Icon className="h-4 w-4" strokeWidth={1.6} />
        </span>

        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-[#141518]">
            {artifact.type} · <span className="text-[#4c5158] font-normal">{artifact.code}</span>
          </p>
          {/* Distinct realistic miniature graphic per input type */}
          {artifact.type === "Call" ? (
            <div className="mt-1.5 flex items-end gap-[3px] h-2.5" aria-hidden="true">
              {[4, 9, 6, 10, 5, 8, 4, 7, 10, 6, 4].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px` }}
                  className="w-[2.5px] rounded-full bg-[#02a5e7]/65"
                />
              ))}
            </div>
          ) : artifact.type === "Sheet" ? (
            <div className="mt-1.5 grid grid-cols-4 gap-1 w-28" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
                <span
                  key={c}
                  className={cn("h-1 rounded-[2px]", c === 5 ? "bg-[#02a5e7]/75" : "bg-black/10")}
                />
              ))}
            </div>
          ) : (
            <div className="mt-1.5 flex items-center gap-1.5" aria-hidden="true">
              <span className={cn("h-1.5 w-16 rounded-full", isFlag ? "bg-[#f89f1b]/60" : "bg-[#02a5e7]/40")} />
              <span className="h-1.5 w-8 rounded-full bg-black/10" />
            </div>
          )}
        </div>
      </div>

      {/* Extracted typed chip locked in after optical pass */}
      <motion.span
        style={{ opacity: tagOpacity, x: tagX }}
        className={cn(
          "relative z-10 shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-medium",
          isFlag
            ? "border-[#f89f1b]/50 bg-[#f89f1b]/[0.09] text-[#8f5600]"
            : "border-[#02a5e7]/35 bg-[#02a5e7]/[0.07] text-[#006b97]"
        )}
      >
        {artifact.chip}
      </motion.span>
    </motion.div>
  );
}

/**
 * Reimagined "Optical Convergence Lens" visualization for desktop (scroll-linked).
 * Messy tilted inputs (left) → sweeping glass prism & convergence curves (center) →
 * unified ordered action console (right).
 */
export function ArtifactTransformDesktop({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  // Optical convergence curves draw inward from all 5 inputs into the single console
  const pathDraw = useTransform(progress, [0.22, 0.62], [0, 1]);
  const lensPulse = useTransform(progress, [0.16, 0.56, 0.85], [0.35, 1, 0.65]);
  const lensY = useTransform(progress, [0.12, 0.68], ["8%", "92%"]);

  // Unified console items assemble sequentially
  const consoleScale = useTransform(progress, [0.36, 0.72], [0.94, 1]);
  const consoleOpacity = useTransform(progress, [0.34, 0.62], [0.38, 1]);
  const r1Opacity = useTransform(progress, [0.44, 0.62], [0.2, 1]);
  const r2Opacity = useTransform(progress, [0.56, 0.74], [0.2, 1]);
  const r3Opacity = useTransform(progress, [0.68, 0.86], [0.2, 1]);
  const r1Y = useTransform(progress, [0.44, 0.62], [12, 0]);
  const r2Y = useTransform(progress, [0.56, 0.74], [12, 0]);
  const r3Y = useTransform(progress, [0.68, 0.86], [12, 0]);

  return (
    <div className="relative hidden w-full grid-cols-12 items-center gap-0 lg:grid">
      {/* LEFT — 5 real messy operational inputs */}
      <div className="relative z-10 col-span-5 space-y-3">
        {CLARITY_ARTIFACTS.map((artifact, idx) => (
          <InputRow
            key={artifact.id}
            artifact={artifact}
            index={idx}
            progress={progress}
          />
        ))}
      </div>

      {/* CENTER — Optical Prism Lens + Smooth Cubic Bézier Convergence Funnel */}
      <div className="relative col-span-3 flex h-[360px] items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 260 360" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          {[36, 108, 180, 252, 324].map((startY, i) => (
            <g key={startY}>
              <path
                d={`M 0 ${startY} C 95 ${startY}, 115 180, 260 180`}
                fill="none"
                stroke="rgba(20,21,24,0.08)"
                strokeWidth="1.25"
              />
              <motion.path
                d={`M 0 ${startY} C 95 ${startY}, 115 180, 260 180`}
                fill="none"
                stroke="#02a5e7"
                strokeWidth="1.75"
                style={{ pathLength: pathDraw }}
              />
              <circle cx="0" cy={startY} r="3" fill={i === 1 ? "#f89f1b" : "#02a5e7"} />
            </g>
          ))}
        </svg>

        {/* Central glass Optical Lens bar */}
        <motion.div
          style={{ opacity: lensPulse }}
          className="pointer-events-none absolute inset-y-4 left-1/2 flex w-[38px] -translate-x-1/2 flex-col items-center justify-center rounded-full border border-[#02a5e7]/40 bg-[#fdfcfa]/80 backdrop-blur-md shadow-[0_18px_46px_-18px_rgba(2,165,231,0.42)]"
        >
          {/* Traveling lens focus node */}
          <motion.span
            style={{ top: lensY }}
            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#02a5e7] shadow-[0_0_16px_4px_rgba(2,165,231,0.65)]"
          />
          <span className="-rotate-90 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-[#006b97]">
            Structure
          </span>
        </motion.div>
      </div>

      {/* RIGHT — Single Unified Action Console assembling piece by piece */}
      <motion.div
        style={{ scale: consoleScale, opacity: consoleOpacity }}
        className="relative z-10 col-span-4 rounded-[26px] border border-black/12 bg-[#0a0c10] p-6 text-[#f4f2ec] shadow-[0_32px_70px_-28px_rgba(8,10,15,0.48)] will-change-transform"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#02a5e7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
            Ordered system
          </div>
          <span className="font-mono text-[10px] text-[#868c96]">5 → 1</span>
        </div>

        <div className="mt-5 space-y-3">
          <motion.div
            style={{ opacity: r1Opacity, y: r1Y }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.7} />
              <span className="text-sm font-medium text-[#f4f2ec]">Context linked</span>
            </div>
            <span className="font-mono text-[10px] text-[#868c96]">5 sources</span>
          </motion.div>

          <motion.div
            style={{ opacity: r2Opacity, y: r2Y }}
            className="flex items-center justify-between rounded-xl border border-[#f89f1b]/45 bg-[#f89f1b]/[0.09] px-4 py-3.5"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 text-[#f89f1b]" strokeWidth={1.7} />
              <span className="text-sm font-medium text-[#f4f2ec]">Exception flagged</span>
            </div>
            <span className="font-mono text-[10px] text-[#f89f1b]">PO missing</span>
          </motion.div>

          <motion.div
            style={{ opacity: r3Opacity, y: r3Y }}
            className="flex items-center justify-between rounded-xl border border-[#5cb947]/45 bg-[#5cb947]/[0.09] px-4 py-3.5"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#5cb947]" strokeWidth={1.7} />
              <span className="text-sm font-medium text-[#f4f2ec]">Human sign-off</span>
            </div>
            <span className="font-mono text-[10px] text-[#5cb947]">Armed</span>
          </motion.div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[10px] text-[#868c96]">
          <span>Audit trail preserved</span>
          <span className="text-[#f4f2ec]">Draft ready</span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Clean discrete view for mobile / tablet OR prefers-reduced-motion.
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
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      {stage === "raw" && (
        <div className="space-y-2.5">
          {CLARITY_ARTIFACTS.map((artifact, i) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            return (
              <div
                key={artifact.id}
                style={
                  prefersReduced
                    ? undefined
                    : { transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.2}deg)` }
                }
                className="flex items-center justify-between rounded-2xl border border-black/12 bg-[#fdfcfa] px-4 py-3 shadow-sm"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#141518]">
                  <Icon className="h-4 w-4 text-[#006b97]" strokeWidth={1.7} />
                  {artifact.type} · {artifact.code}
                </span>
                <span className="h-1.5 w-10 rounded-full bg-black/10" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      )}

      {stage === "structured" && (
        <div className="divide-y divide-black/10 overflow-hidden rounded-2xl border border-[#02a5e7]/35 bg-[#fdfcfa]">
          {CLARITY_ARTIFACTS.map((artifact) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            const isFlag = artifact.status === "amber";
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
                    isFlag
                      ? "border-[#f89f1b]/45 bg-[#f89f1b]/[0.09] text-[#8f5600]"
                      : "border-[#02a5e7]/35 bg-[#02a5e7]/[0.07] text-[#006b97]"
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
        <div className="space-y-2.5 rounded-[22px] bg-[#0a0c10] p-5 text-[#f4f2ec]">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="text-sm font-medium">Context linked</span>
            <span className="font-mono text-[10px] text-[#02a5e7]">5 sources</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#f89f1b]/45 bg-[#f89f1b]/[0.09] px-4 py-3">
            <span className="text-sm font-medium">Exception flagged</span>
            <span className="font-mono text-[10px] text-[#f89f1b]">PO missing</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#5cb947]/45 bg-[#5cb947]/[0.09] px-4 py-3">
            <span className="text-sm font-medium">Human sign-off</span>
            <span className="font-mono text-[10px] text-[#5cb947]">Armed</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
