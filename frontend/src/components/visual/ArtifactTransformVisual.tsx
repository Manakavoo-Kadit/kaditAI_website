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
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageSquare,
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
  Ticket: MessageSquare,
};

/**
 * Deliberately clumsy, unlinked initial spread across the stage for the 6 compact
 * blocks before scrolling aligns them into a tight left-hand column.
 */
const CLUMSY_POSES = [
  { x: 110, y: 18, rotate: -10 },
  { x: 420, y: 8, rotate: 9 },
  { x: 240, y: 42, rotate: -6 },
  { x: 540, y: -14, rotate: 11 },
  { x: 155, y: -18, rotate: 7 },
  { x: 390, y: -26, rotate: -9 },
];

const CURVE_START_Y = [32, 98, 164, 230, 296, 362];

function InputBlock({
  artifact,
  index,
  progress,
}: {
  artifact: MinimalArtifact;
  index: number;
  progress: MotionValue<number>;
}) {
  const Icon = ARTIFACT_ICON[artifact.type];
  const pose = CLUMSY_POSES[index] ?? { x: 0, y: 0, rotate: 0 };

  const alignStart = 0.05 + index * 0.026;
  const alignEnd = alignStart + 0.19;

  const x = useTransform(progress, [0, alignStart, alignEnd, 1], [pose.x, pose.x, 0, 0]);
  const y = useTransform(progress, [0, alignStart, alignEnd, 1], [pose.y, pose.y, 0, 0]);
  const rotate = useTransform(
    progress,
    [0, alignStart, alignEnd, 1],
    [pose.rotate, pose.rotate, 0, 0]
  );

  const borderOpacity = useTransform(progress, [alignEnd - 0.04, alignEnd + 0.05], [0, 1]);
  const tagOpacity = useTransform(progress, [alignEnd, alignEnd + 0.07], [0, 1]);
  const tagX = useTransform(progress, [alignEnd, alignEnd + 0.07], [-6, 0]);

  const isFlag = artifact.status === "amber";

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="relative flex w-full max-w-[320px] items-center justify-between gap-3 rounded-xl border border-black/12 bg-[#fdfcfa] px-3.5 py-2.5 shadow-[0_14px_34px_-22px_rgba(20,21,24,0.28)] will-change-transform"
    >
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderOpacity }}
        className={cn(
          "pointer-events-none absolute inset-0 rounded-xl border",
          isFlag ? "border-[#f89f1b]/60" : "border-[#02a5e7]/50"
        )}
      />

      <div className="relative z-10 flex min-w-0 items-center gap-2.5">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f5f3ee] text-[#006b97]">
          <Icon className="h-3.5 w-3.5" strokeWidth={1.65} />
        </span>

        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-medium leading-tight text-[#141518]">
            {artifact.type}{" "}
            <span className="font-normal text-[#4c5158]">· {artifact.code}</span>
          </p>
          {artifact.type === "Call" ? (
            <div className="mt-1 flex h-2 items-end gap-[2.5px]" aria-hidden="true">
              {[3, 8, 5, 8, 4, 7, 3, 6, 8].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px` }}
                  className="w-[2px] rounded-full bg-[#02a5e7]/65"
                />
              ))}
            </div>
          ) : artifact.type === "Sheet" ? (
            <div className="mt-1 grid w-20 grid-cols-4 gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
                <span
                  key={c}
                  className={cn(
                    "h-1 rounded-[1px]",
                    c === 5 ? "bg-[#02a5e7]/75" : "bg-black/10"
                  )}
                />
              ))}
            </div>
          ) : (
            <div className="mt-1 flex items-center gap-1" aria-hidden="true">
              <span
                className={cn(
                  "h-1 w-12 rounded-full",
                  isFlag ? "bg-[#f89f1b]/65" : "bg-[#02a5e7]/45"
                )}
              />
              <span className="h-1 w-6 rounded-full bg-black/10" />
            </div>
          )}
        </div>
      </div>

      {/* Compact extracted tag — revealed only after block aligns */}
      <motion.span
        style={{ opacity: tagOpacity, x: tagX }}
        className={cn(
          "relative z-10 shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium",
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
 * Single sequential link curve drawn one by one on scroll.
 * Zero faint pre-drawn lines or dots visible initially.
 */
function SequentialLinkCurve({
  index,
  startY,
  isFlag,
  progress,
}: {
  index: number;
  startY: number;
  isFlag: boolean;
  progress: MotionValue<number>;
}) {
  const linkStart = 0.25 + index * 0.058;
  const linkEnd = linkStart + 0.08;

  const pathLength = useTransform(progress, [linkStart, linkEnd], [0, 1]);
  const lineOpacity = useTransform(progress, [linkStart, linkStart + 0.014], [0, 1]);
  const dotScale = useTransform(progress, [linkStart, linkStart + 0.028], [0, 1]);
  const arrowOpacity = useTransform(progress, [linkEnd - 0.02, linkEnd + 0.015], [0, 1]);

  const strokeColor = isFlag ? "#f89f1b" : "#02a5e7";

  return (
    <g>
      <motion.circle
        cx="4"
        cy={startY}
        r="3.2"
        fill={strokeColor}
        style={{ scale: dotScale, opacity: lineOpacity, transformOrigin: `4px ${startY}px` }}
      />
      <motion.path
        d={`M 4 ${startY} C 82 ${startY}, 102 197, 166 197`}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.85"
        strokeLinecap="round"
        style={{ pathLength, opacity: lineOpacity }}
      />
      <motion.path
        d="M 158 191 L 166 197 L 158 203"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: arrowOpacity }}
      />
    </g>
  );
}

/**
 * 3-act desktop scroll-driven transformation (6 compact blocks -> join -> outcome):
 * 1) 0.00–0.25  Clumsy, scattered blocks — zero arrows, zero join node, zero console.
 * 2) 0.25–0.66  Blocks align -> 6 links draw ONE BY ONE -> converge at 6->1 node.
 * 3) 0.62–0.96  Output arrow fires -> Ordered system console appears -> 3 outcomes step in.
 */
export function ArtifactTransformDesktop({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const joinOpacity = useTransform(progress, [0.3, 0.42], [0, 1]);
  const joinScale = useTransform(progress, [0.3, 0.46], [0.7, 1]);

  const outArrowPath = useTransform(progress, [0.62, 0.72], [0, 1]);
  const outArrowOpacity = useTransform(progress, [0.61, 0.64], [0, 1]);
  const outHeadOpacity = useTransform(progress, [0.7, 0.74], [0, 1]);

  const consoleOpacity = useTransform(progress, [0.65, 0.76], [0, 1]);
  const consoleScale = useTransform(progress, [0.65, 0.78], [0.92, 1]);
  const consoleX = useTransform(progress, [0.65, 0.78], [24, 0]);

  const r1Opacity = useTransform(progress, [0.74, 0.82], [0, 1]);
  const r2Opacity = useTransform(progress, [0.81, 0.89], [0, 1]);
  const r3Opacity = useTransform(progress, [0.88, 0.96], [0, 1]);
  const r1Y = useTransform(progress, [0.74, 0.82], [10, 0]);
  const r2Y = useTransform(progress, [0.81, 0.89], [10, 0]);
  const r3Y = useTransform(progress, [0.88, 0.96], [10, 0]);

  return (
    <div className="relative flex w-full items-center justify-between gap-0">
      {/* LEFT — 6 tight content-hugging blocks starting clumsy & scattered */}
      <div className="relative z-20 w-[300px] shrink-0 space-y-2.5">
        {CLARITY_ARTIFACTS.map((artifact, idx) => (
          <InputBlock
            key={artifact.id}
            artifact={artifact}
            index={idx}
            progress={progress}
          />
        ))}
      </div>

      {/* CENTER — Sequential one-by-one links + 6->1 Join node + Output arrow */}
      <div
        className="relative z-10 flex h-[394px] flex-1 items-center justify-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 300 394"
          className="h-full w-full overflow-visible"
          preserveAspectRatio="none"
        >
          {CURVE_START_Y.map((startY, i) => (
            <SequentialLinkCurve
              key={startY}
              index={i}
              startY={startY}
              isFlag={CLARITY_ARTIFACTS[i]?.status === "amber"}
              progress={progress}
            />
          ))}

          <motion.path
            d="M 210 197 L 292 197"
            fill="none"
            stroke="#02a5e7"
            strokeWidth="2.1"
            strokeLinecap="round"
            style={{ pathLength: outArrowPath, opacity: outArrowOpacity }}
          />
          <motion.path
            d="M 282 190 L 292 197 L 282 204"
            fill="none"
            stroke="#02a5e7"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: outHeadOpacity }}
          />
        </svg>

        {/* Central Join Node pill — invisible until links arrive (exact midpoint between x=166 and x=210 -> 188/300 = 62.7%) */}
        <motion.div
          style={{ opacity: joinOpacity, scale: joinScale }}
          className="pointer-events-none absolute top-1/2 left-[62.7%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#02a5e7]/55 bg-[#0a0c10] shadow-[0_14px_34px_-10px_rgba(2,165,231,0.55)]"
        >
          <span className="font-mono text-[10px] font-medium tracking-[0.05em] text-[#f4f2ec]">
            6→1
          </span>
        </motion.div>
      </div>

      {/* RIGHT — Ordered system console (hidden initially, revealed on Act 3) */}
      <motion.div
        style={{ opacity: consoleOpacity, scale: consoleScale, x: consoleX }}
        className="relative z-10 w-[360px] shrink-0 rounded-[24px] border border-black/12 bg-[#0a0c10] p-6 text-[#f4f2ec] shadow-[0_32px_70px_-28px_rgba(8,10,15,0.48)] will-change-transform"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#02a5e7]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
            Ordered system
          </div>
          <span className="font-mono text-[10px] text-[#868c96]">Outcome</span>
        </div>

        <div className="mt-5 space-y-2.5">
          <motion.div
            style={{ opacity: r1Opacity, y: r1Y }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.7} />
              <span className="text-sm font-medium text-[#f4f2ec]">Context linked</span>
            </div>
            <span className="font-mono text-[10px] text-[#868c96]">6 sources</span>
          </motion.div>

          <motion.div
            style={{ opacity: r2Opacity, y: r2Y }}
            className="flex items-center justify-between rounded-xl border border-[#f89f1b]/45 bg-[#f89f1b]/[0.09] px-4 py-3"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-4 w-4 text-[#f89f1b]" strokeWidth={1.7} />
              <span className="text-sm font-medium text-[#f4f2ec]">Exception flagged</span>
            </div>
            <span className="font-mono text-[10px] text-[#f89f1b]">No PO</span>
          </motion.div>

          <motion.div
            style={{ opacity: r3Opacity, y: r3Y }}
            className="flex items-center justify-between rounded-xl border border-[#5cb947]/45 bg-[#5cb947]/[0.09] px-4 py-3"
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
          <span className="inline-flex items-center gap-1 text-[#f4f2ec]">
            Draft ready
            <ArrowRight className="h-3 w-3 text-[#02a5e7]" strokeWidth={1.6} />
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Responsive discrete visual for mobile (390px), tablet (768px), and reduced-motion.
 * Preserves the exact same 3-act meaning: scattered blocks -> 6->1 linked -> outcome console.
 */
export function ArtifactTransformDiscrete({
  stage,
}: {
  stage: "raw" | "structured" | "outcomes";
}) {
  const prefersReduced = useReducedMotion() ?? false;

  const mobileClumsy = [
    { x: 6, rotate: -3 },
    { x: -6, rotate: 2.5 },
    { x: 8, rotate: -2 },
    { x: -8, rotate: 3 },
    { x: 5, rotate: -2.5 },
    { x: -5, rotate: 2 },
  ];

  return (
    <motion.div
      key={stage}
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {stage === "raw" && (
        <div className="grid grid-cols-1 gap-2.5 px-1.5 py-2 sm:grid-cols-2 sm:gap-3">
          {CLARITY_ARTIFACTS.map((artifact, i) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            const offset = mobileClumsy[i] ?? { x: 0, rotate: 0 };
            return (
              <div
                key={artifact.id}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transform: `translateX(${offset.x}px) rotate(${offset.rotate}deg)`,
                      }
                }
                className="flex items-center justify-between gap-2 rounded-xl border border-black/12 bg-[#fdfcfa] px-3.5 py-2.5 shadow-sm"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5 text-[13px] font-medium text-[#141518]">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#006b97]" strokeWidth={1.7} />
                  <span className="truncate">
                    {artifact.type} · {artifact.code}
                  </span>
                </span>
                <span className="h-1.5 w-7 shrink-0 rounded-full bg-black/10" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      )}

      {stage === "structured" && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
            {CLARITY_ARTIFACTS.map((artifact) => {
              const Icon = ARTIFACT_ICON[artifact.type];
              const isFlag = artifact.status === "amber";
              return (
                <div
                  key={artifact.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border bg-[#fdfcfa] px-3.5 py-2.5",
                    isFlag ? "border-[#f89f1b]/55" : "border-[#02a5e7]/40"
                  )}
                >
                  <span className="inline-flex min-w-0 items-center gap-2 text-[13px] font-medium text-[#141518]">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#006b97]" strokeWidth={1.7} />
                    <span className="truncate">
                      {artifact.type} · {artifact.code}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium",
                      isFlag
                        ? "border-[#f89f1b]/50 bg-[#f89f1b]/[0.09] text-[#8f5600]"
                        : "border-[#02a5e7]/35 bg-[#02a5e7]/[0.07] text-[#006b97]"
                    )}
                  >
                    {artifact.chip}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-1 pt-1" aria-hidden="true">
            <ArrowDown className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.8} />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#02a5e7]/45 bg-[#0a0c10] px-3.5 py-1 font-mono text-[10px] font-medium text-[#f4f2ec]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              6→1 linked
            </span>
          </div>
        </div>
      )}

      {stage === "outcomes" && (
        <div className="space-y-3">
          <div className="flex flex-col items-center gap-1" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#02a5e7]/45 bg-[#0a0c10] px-3.5 py-1 font-mono text-[10px] font-medium text-[#f4f2ec]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#02a5e7]" />
              6→1 joined
            </span>
            <ArrowDown className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.8} />
          </div>

          <div className="space-y-2.5 rounded-[22px] bg-[#0a0c10] p-5 text-[#f4f2ec] sm:p-6">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="inline-flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.7} />
                Context linked
              </span>
              <span className="font-mono text-[10px] text-[#02a5e7]">6 sources</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#f89f1b]/45 bg-[#f89f1b]/[0.09] px-4 py-3">
              <span className="inline-flex items-center gap-2 text-sm font-medium">
                <AlertTriangle className="h-4 w-4 text-[#f89f1b]" strokeWidth={1.7} />
                Exception flagged
              </span>
              <span className="font-mono text-[10px] text-[#f89f1b]">No PO</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#5cb947]/45 bg-[#5cb947]/[0.09] px-4 py-3">
              <span className="inline-flex items-center gap-2 text-sm font-medium">
                <ShieldCheck className="h-4 w-4 text-[#5cb947]" strokeWidth={1.7} />
                Human sign-off
              </span>
              <span className="font-mono text-[10px] text-[#5cb947]">Armed</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
