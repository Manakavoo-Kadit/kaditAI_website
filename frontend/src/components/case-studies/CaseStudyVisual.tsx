"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { DotPattern } from "@/components/magicui/dot-pattern";
import type { CaseStudy, CaseStudyVisualType } from "@/content/case-studies";
import { cn } from "@/lib/utils";

/**
 * Compact animated visual thumbnail used on /case-studies index & Home cards.
 */
export function CaseStudyThumb({ type }: { type: CaseStudyVisualType }) {
  const reduce = useReducedMotion();

  if (type === "agent-mesh") {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0d1015] px-6">
        <DotPattern className="text-white/[0.06]" width={20} height={20} cr={0.7} />
        <div className="relative z-10 flex w-full max-w-[260px] items-center justify-between">
          <span className="h-3 w-3 rounded-full border border-[#9db8c9] bg-[#9db8c9]/30" />
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={reduce ? undefined : { opacity: [0.35, 1, 0.35], scaleX: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity }}
                className="h-1.5 w-14 rounded-full bg-[#9db8c9]/65"
              />
            ))}
          </div>
          <motion.span
            animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
            transition={{ duration: 2.8, repeat: Infinity }}
            className="h-4 w-4 rounded-full border border-[#7ec2a4] bg-[#7ec2a4]/30"
          />
        </div>
      </div>
    );
  }

  if (type === "knowledge-grounding") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-center gap-2 overflow-hidden rounded-2xl bg-[#0d1015] px-8">
        <DotPattern className="text-white/[0.06]" width={20} height={20} cr={0.7} />
        {[0.82, 0.94, 0.68, 0.78].map((w, i) => (
          <motion.div
            key={i}
            animate={
              reduce
                ? undefined
                : i === 1
                  ? { backgroundColor: ["rgba(157,184,201,0.18)", "rgba(157,184,201,0.7)", "rgba(157,184,201,0.18)"] }
                  : { opacity: [0.3, 0.5, 0.3] }
            }
            transition={{ duration: 2.8, delay: i * 0.2, repeat: Infinity }}
            style={{ width: `${w * 100}%` }}
            className={cn(
              "relative z-10 h-2 rounded-full",
              i === 1 ? "bg-[#9db8c9]/50" : "bg-white/20"
            )}
          />
        ))}
      </div>
    );
  }

  if (type === "document-pipeline") {
    return (
      <div className="relative flex h-36 w-full items-center justify-center gap-5 overflow-hidden rounded-2xl bg-[#0d1015] px-6">
        <DotPattern className="text-white/[0.06]" width={20} height={20} cr={0.7} />
        <div className="relative z-10 h-20 w-16 overflow-hidden rounded-lg bg-[#f5f3ee] p-2.5">
          <div className="space-y-1.5">
            <div className="h-1.5 w-8 rounded bg-[#141518]/60" />
            <div className="h-1 w-full rounded bg-[#141518]/15" />
            <div className="h-1 w-4/5 rounded bg-[#c88d55]/65" />
          </div>
          <motion.div
            animate={reduce ? { top: "50%" } : { top: ["8%", "88%", "8%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 left-0 h-px bg-[#35596e]"
          />
        </div>
        <div className="relative z-10 space-y-2">
          <div className="h-2.5 w-16 rounded-full bg-[#9db8c9]/50" />
          <div className="h-2.5 w-12 rounded-full bg-[#e0a973]/65" />
          <div className="h-2.5 w-14 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 w-full items-end justify-center gap-3 overflow-hidden rounded-2xl bg-[#0d1015] px-8 pb-6">
      <DotPattern className="text-white/[0.06]" width={20} height={20} cr={0.7} />
      {[42, 72, 54, 88, 66].map((h, i) => (
        <motion.span
          key={i}
          animate={
            reduce
              ? { height: `${h * 0.7}%` }
              : { height: [`${h * 0.45}%`, `${h * 0.9}%`, `${h * 0.45}%`] }
          }
          transition={{ duration: 3.0, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "relative z-10 w-4 rounded-t-md",
            i === 3 ? "bg-gradient-to-t from-[#35596e] to-[#9db8c9]" : "bg-white/20"
          )}
        />
      ))}
    </div>
  );
}

/**
 * Full-width animated architecture diagram for a Case Study detail page.
 */
export function CaseStudyArchitecture({ study }: { study: CaseStudy }) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const r0 = useRef<HTMLDivElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const refs = [r0, r1, r2, r3];

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1700);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  return (
    <div
      data-surface="dark"
      className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0b0e] p-7 text-[#f4f2ec] sm:p-12"
    >
      <DotPattern className="text-white/[0.06]" width={26} height={26} cr={0.8} />
      <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#868c96]">
        <span>Illustrative system architecture</span>
        <span className="font-mono uppercase tracking-[0.08em] text-[#9db8c9]">
          {study.discipline}
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative grid gap-4 md:grid-cols-4 md:gap-6 md:py-8"
      >
        {study.architectureNodes.map((node, i) => {
          const active = i <= step;
          const current = i === step;
          return (
            <motion.div
              key={node.id}
              ref={refs[i]}
              animate={{
                borderColor:
                  i === 3 && current
                    ? "rgba(126,194,164,0.7)"
                    : current
                      ? "rgba(157,184,201,0.8)"
                      : active
                        ? "rgba(157,184,201,0.35)"
                        : "rgba(255,255,255,0.12)",
                backgroundColor: current ? "#15202a" : "#11151b",
                scale: current ? 1.03 : 1,
              }}
              transition={{ duration: 0.4 }}
              className="relative z-10 rounded-2xl border p-5"
            >
              <span className="font-mono text-[10px] text-[#9db8c9]">
                0{i + 1}
              </span>
              <p className="mt-2 text-sm font-medium text-[#f4f2ec]">
                {node.label}
              </p>
              <p className="mt-1 text-xs text-[#9fa5ae]">{node.role}</p>
            </motion.div>
          );
        })}

        <div className="hidden md:block">
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={r0}
            toRef={r1}
            active={step >= 1}
            reducedMotion={Boolean(prefersReduced)}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={r1}
            toRef={r2}
            active={step >= 2}
            reducedMotion={Boolean(prefersReduced)}
            delay={0.3}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={r2}
            toRef={r3}
            active={step >= 3}
            reducedMotion={Boolean(prefersReduced)}
            gradientStartColor="#7ec2a4"
            gradientStopColor="#f4f2ec"
            delay={0.6}
          />
        </div>
      </div>
    </div>
  );
}
