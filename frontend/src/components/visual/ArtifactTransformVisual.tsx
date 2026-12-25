"use client";

import React from "react";
import { motion, useReducedMotion, type MotionValue, useTransform } from "motion/react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Mail,
  PhoneCall,
  Scale,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  CLARITY_ARTIFACTS,
  CLARITY_OUTCOMES,
  type ClarityArtifact,
} from "@/content/home";
import { cn } from "@/lib/utils";

const ARTIFACT_ICON: Record<
  ClarityArtifact["type"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Email: Mail,
  "PDF Invoice": FileText,
  Spreadsheet: FileSpreadsheet,
  "Call Note": PhoneCall,
  "Policy Doc": Scale,
};

const TONE_BADGE: Record<"blue" | "amber" | "green", string> = {
  blue: "text-[#006b97] border-[#02a5e7]/35 bg-[#02a5e7]/[0.08]",
  amber: "text-[#8f5600] border-[#f89f1b]/45 bg-[#f89f1b]/[0.11]",
  green: "text-[#2e721e] border-[#5cb947]/40 bg-[#5cb947]/[0.1]",
};

const TONE_DOT: Record<"blue" | "amber" | "green", string> = {
  blue: "bg-[#02a5e7]",
  amber: "bg-[#f89f1b]",
  green: "bg-[#5cb947]",
};

/**
 * Single recognizable business artifact card that morphs from organic desk angle
 * (raw) → crisp aligned lane w/ extracted metadata (structured) → compact provenance
 * chip (outcomes). Uses pure GPU transform + opacity for 60fps bidirectional scroll.
 */
function DesktopArtifactCard({
  artifact,
  index,
  progress,
}: {
  artifact: ClarityArtifact;
  index: number;
  progress: MotionValue<number>;
}) {
  const Icon = ARTIFACT_ICON[artifact.type];

  // Raw askew scatter -> aligned row (0..0.46) -> compact top rail (0.64..0.92)
  const scatterOffsetX = (index - 2) * -18 + artifact.rawX * 0.9;
  const scatterOffsetY = artifact.rawY * 2.1;

  const x = useTransform(progress, [0, 0.42, 1], [scatterOffsetX, 0, 0]);
  const y = useTransform(progress, [0, 0.42, 0.64, 0.92], [scatterOffsetY, 0, 0, -28]);
  const rotate = useTransform(progress, [0, 0.4, 1], [artifact.rawRotate, 0, 0]);
  const scale = useTransform(progress, [0, 0.42, 0.64, 0.92], [1, 1, 1, 0.92]);
  const cardOpacity = useTransform(progress, [0, 0.64, 0.92], [1, 1, 0.78]);

  // Extracted metadata slides in during Stage 02
  const extractOpacity = useTransform(progress, [0.26, 0.48, 0.66, 0.85], [0, 1, 1, 0.9]);
  const extractY = useTransform(progress, [0.26, 0.48], [8, 0]);

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity: cardOpacity }}
      className="relative flex flex-col justify-between rounded-2xl border border-black/12 bg-[#fdfcfa] p-4 shadow-[0_16px_42px_-24px_rgba(20,21,24,0.22)] will-change-transform"
    >
      {/* Paper header */}
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-black/[0.07] pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#4c5158]">
            <Icon className="h-3.5 w-3.5 text-[#006b97]" strokeWidth={1.6} />
            {artifact.type}
          </span>
          <span className={cn("h-1.5 w-1.5 rounded-full", TONE_DOT[artifact.status])} />
        </div>

        <p className="mt-3 text-[13px] font-medium leading-snug text-[#141518]">
          {artifact.title}
        </p>
        <p className="mt-1 font-mono text-[10px] text-[#686d75]">{artifact.meta}</p>
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#4c5158]">
          {artifact.snippet}
        </p>
      </div>

      {/* Extracted structured strip (appears smoothly in Stage 02) */}
      <motion.div
        style={{ opacity: extractOpacity, y: extractY }}
        className="mt-3.5 rounded-xl border border-dashed border-black/12 bg-[#f5f3ee] px-2.5 py-2"
      >
        <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#686d75]">
          {artifact.extractedKey}
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-[#141518]">
          {artifact.extractedValue}
        </p>
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-driven desktop visualization (Ch 03).
 */
export function ArtifactTransformDesktop({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const relationOpacity = useTransform(progress, [0.3, 0.48, 0.72, 0.9], [0, 1, 1, 0.35]);
  const relationDraw = useTransform(progress, [0.28, 0.56], [0, 1]);

  const outcomesOpacity = useTransform(progress, [0.58, 0.8], [0, 1]);
  const outcomesY = useTransform(progress, [0.58, 0.82], [32, 0]);

  return (
    <div className="relative hidden w-full lg:block">
      {/* Upper lane: 5 recognizable documents */}
      <div className="relative z-10 grid grid-cols-5 gap-4">
        {CLARITY_ARTIFACTS.map((artifact, idx) => (
          <DesktopArtifactCard
            key={artifact.id}
            artifact={artifact}
            index={idx}
            progress={progress}
          />
        ))}
      </div>

      {/* Knowledge relationship bridges (appear in Stage 02) */}
      <motion.div
        style={{ opacity: relationOpacity }}
        className="relative z-0 mx-auto my-2 h-14 w-full"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1000 56" className="h-full w-full overflow-visible" preserveAspectRatio="none">
          {/* Email (100) <-> PDF Invoice (300) */}
          <motion.path
            d="M 100 0 C 100 40, 300 40, 300 0"
            fill="none"
            stroke="#02a5e7"
            strokeWidth="1.6"
            style={{ pathLength: relationDraw }}
          />
          {/* PDF Invoice (300) <-> Spreadsheet (500) */}
          <motion.path
            d="M 300 0 C 300 46, 500 46, 500 0"
            fill="none"
            stroke="#f89f1b"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            style={{ pathLength: relationDraw }}
          />
          {/* Spreadsheet (500) -> Policy Doc (900) */}
          <motion.path
            d="M 500 0 C 500 50, 900 50, 900 0"
            fill="none"
            stroke="#5cb947"
            strokeWidth="1.6"
            style={{ pathLength: relationDraw }}
          />
          <circle cx="100" cy="4" r="3" fill="#02a5e7" />
          <circle cx="300" cy="4" r="3" fill="#f89f1b" />
          <circle cx="500" cy="4" r="3" fill="#006b97" />
          <circle cx="700" cy="4" r="3" fill="#5cb947" />
          <circle cx="900" cy="4" r="3" fill="#5cb947" />
        </svg>

        <div className="pointer-events-none absolute inset-x-0 top-5 grid grid-cols-5 text-center text-[10px] font-mono uppercase tracking-[0.06em]">
          <span className="col-span-2 mx-auto w-fit rounded-full bg-[#f5f3ee] px-2.5 py-0.5 text-[#006b97]">
            Shipment #4109 ↔ INV-2088
          </span>
          <span className="col-span-1 mx-auto w-fit rounded-full bg-[#f5f3ee] px-2.5 py-0.5 text-[#8f5600]">
            Tax / PO check
          </span>
          <span className="col-span-2 mx-auto w-fit rounded-full bg-[#f5f3ee] px-2.5 py-0.5 text-[#2e721e]">
            SLA §4.2 threshold
          </span>
        </div>
      </motion.div>

      {/* Lower lane: 3 useful action outcomes (rise cleanly in Stage 03) */}
      <motion.div
        style={{ opacity: outcomesOpacity, y: outcomesY }}
        className="grid grid-cols-3 gap-5 pt-2"
      >
        {CLARITY_OUTCOMES.map((out) => {
          const Icon =
            out.id === "tool-call"
              ? Wrench
              : out.id === "decision-brief"
                ? FileText
                : ShieldCheck;
          return (
            <div
              key={out.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-6 shadow-[0_18px_46px_-26px_rgba(20,21,24,0.22)]",
                out.tone === "green"
                  ? "border-[#5cb947]/45 bg-[#f2f8f0]"
                  : "border-black/12 bg-[#fdfcfa]"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em]",
                      out.tone === "green" ? "text-[#2e721e]" : "text-[#006b97]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {out.kind}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                      TONE_BADGE[out.tone]
                    )}
                  >
                    {out.badge}
                  </span>
                </div>

                <h4 className="mt-4 text-lg font-medium leading-snug tracking-[-0.02em] text-[#141518]">
                  {out.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#4c5158]">
                  {out.detail}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-black/[0.07] pt-3 text-[11px] font-mono">
                <span className="text-[#686d75]">
                  {out.id === "human-approval" ? "Decision owner assigned" : "Traceable to 5 sources"}
                </span>
                {out.id === "human-approval" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2e721e]" strokeWidth={1.6} />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#006b97]" strokeWidth={1.6} />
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
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      {stage === "raw" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CLARITY_ARTIFACTS.map((artifact) => {
            const Icon = ARTIFACT_ICON[artifact.type];
            return (
              <div
                key={artifact.id}
                className="rounded-2xl border border-black/12 bg-[#fdfcfa] p-4"
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#4c5158]">
                  <Icon className="h-3.5 w-3.5 text-[#006b97]" strokeWidth={1.6} />
                  {artifact.type}
                </div>
                <p className="mt-2 text-sm font-medium text-[#141518]">{artifact.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4c5158]">
                  {artifact.snippet}
                </p>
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
                className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-[#006b97]" strokeWidth={1.6} />
                  <div>
                    <p className="text-sm font-medium text-[#141518]">{artifact.title}</p>
                    <p className="font-mono text-[10px] text-[#686d75]">{artifact.relationTag}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px]",
                    TONE_BADGE[artifact.status]
                  )}
                >
                  {artifact.status === "amber" && (
                    <AlertTriangle className="h-3 w-3" strokeWidth={1.6} />
                  )}
                  {artifact.extractedKey}: {artifact.extractedValue}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {stage === "outcomes" && (
        <div className="grid gap-4 md:grid-cols-3">
          {CLARITY_OUTCOMES.map((out) => (
            <div
              key={out.id}
              className={cn(
                "rounded-2xl border p-5",
                out.tone === "green"
                  ? "border-[#5cb947]/45 bg-[#f2f8f0]"
                  : "border-black/12 bg-[#fdfcfa]"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.08em]",
                  out.tone === "green" ? "text-[#2e721e]" : "text-[#006b97]"
                )}
              >
                {out.kind}
              </span>
              <h4 className="mt-2 text-base font-medium text-[#141518]">{out.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4c5158]">{out.detail}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
