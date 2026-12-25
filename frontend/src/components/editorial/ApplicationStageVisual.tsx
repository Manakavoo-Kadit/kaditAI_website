"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, User } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { cn } from "@/lib/utils";

/**
 * Six genuinely distinct visual animations tailored to each Business Application scenario.
 * Zero repetitive 2x2 boxes — every visual directly expresses its operational story.
 */
export function ApplicationStageVisual({ scenarioId }: { scenarioId: string }) {
  const reduce = useReducedMotion();
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    setBeat(0);
    if (reduce) return;
    const id = window.setInterval(() => setBeat((b) => (b + 1) % 4), 1600);
    return () => window.clearInterval(id);
  }, [scenarioId, reduce]);

  const step = reduce ? 2 : beat;

  // 1. Make knowledge accessible — Floating layered doc stack + illuminated citation
  if (scenarioId === "make-knowledge-accessible") {
    return (
      <div className="relative flex h-[280px] flex-col items-center justify-center gap-6">
        <div className="relative h-36 w-full max-w-[300px]">
          {[2, 1, 0].map((layer) => {
            const front = layer === 0;
            return (
              <motion.div
                key={layer}
                animate={
                  reduce
                    ? undefined
                    : {
                        y: layer * -10 + (front && step >= 1 ? 4 : 0),
                        x: layer * 10,
                        opacity: front ? 1 : 0.45 - layer * 0.1,
                      }
                }
                transition={{ duration: 0.6 }}
                className={cn(
                  "absolute inset-x-4 top-6 h-24 rounded-2xl border p-4",
                  front
                    ? "border-[#9db8c9]/45 bg-[#141a22]"
                    : "border-white/10 bg-[#0f1318]"
                )}
              >
                {front && (
                  <div className="space-y-2.5">
                    <div className="h-2 w-2/3 rounded-full bg-white/20" />
                    <motion.div
                      animate={{
                        backgroundColor:
                          step >= 1 ? "rgba(157,184,201,0.55)" : "rgba(255,255,255,0.12)",
                      }}
                      className="h-2.5 w-full rounded-full"
                    />
                    <div className="h-2 w-4/5 rounded-full bg-white/15" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          animate={{ opacity: step >= 2 ? 1 : 0.35, y: step >= 2 ? 0 : 8 }}
          className="flex items-center gap-3 rounded-full border border-[#9db8c9]/45 bg-[#9db8c9]/[0.14] px-5 py-2.5 text-xs text-[#f4f2ec]"
        >
          <span className="h-2 w-2 rounded-full bg-[#9db8c9]" />
          <span>Cited passage retrieved with source</span>
        </motion.div>
      </div>
    );
  }

  // 2. Simplify document-heavy work — Sweeping invoice scanner + amber flag
  if (scenarioId === "simplify-document-work") {
    return (
      <div className="flex h-[280px] items-center justify-center gap-6">
        <div className="relative h-48 w-36 overflow-hidden rounded-xl bg-[#f5f3ee] p-4 shadow-xl">
          <div className="h-2 w-12 rounded bg-[#141518]/75" />
          <div className="mt-5 space-y-2">
            <div className="h-1.5 w-full rounded bg-[#141518]/15" />
            <div className="h-1.5 w-4/5 rounded bg-[#141518]/15" />
            <div className="h-2 w-full rounded bg-[#e0a973]/60" />
          </div>
          <motion.div
            animate={reduce ? { top: "50%" } : { top: ["8%", "88%", "8%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 left-0 h-0.5 bg-[#35596e]"
          />
        </div>
        <div className="space-y-3">
          {["Vendor OK", "Total Parsed", "Tax Flagged"].map((label, i) => (
            <motion.div
              key={label}
              animate={{ opacity: step >= i ? 1 : 0.25, x: step >= i ? 0 : 10 }}
              className={cn(
                "rounded-xl border px-4 py-2 text-xs",
                i === 2 && step >= 2
                  ? "border-[#e0a973]/55 bg-[#e0a973]/15 text-[#f0caa3]"
                  : "border-white/15 bg-[#12171e] text-[#e5e3dd]"
              )}
            >
              {label}
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // 3. Improve customer interactions — Branching empathy conversation → Human specialist
  if (scenarioId === "improve-customer-interactions") {
    return (
      <div className="mx-auto flex h-[280px] w-full max-w-[340px] flex-col justify-center gap-3">
        {[
          { side: "right", text: "Need help with an urgent delivery", tone: "user" },
          { side: "left", text: "Checking carrier status now…", tone: "bot" },
          { side: "left", text: "Sensitive issue — connecting specialist", tone: "human" },
        ].map((msg, i) => (
          <motion.div
            key={msg.text}
            animate={{ opacity: step >= i ? 1 : 0.16, y: step >= i ? 0 : 10 }}
            transition={{ duration: 0.45 }}
            className={cn(
              "w-fit max-w-[85%] rounded-2xl border px-4 py-2.5 text-xs",
              msg.side === "right" ? "ml-auto" : "",
              msg.tone === "user" && "border-[#9db8c9]/40 bg-[#9db8c9]/15 text-[#f4f2ec]",
              msg.tone === "bot" && "border-white/12 bg-[#141920] text-[#d6dae0]",
              msg.tone === "human" && "border-[#7ec2a4]/45 bg-[#7ec2a4]/15 text-[#bfe3d1]"
            )}
          >
            {msg.tone === "human" && <User className="mr-1.5 inline h-3 w-3" />}
            {msg.text}
          </motion.div>
        ))}
      </div>
    );
  }

  // 4. Coordinate repetitive workflows — Parallel moving rails into Human Gate
  if (scenarioId === "coordinate-repetitive-workflows") {
    return (
      <div className="mx-auto flex h-[280px] w-full max-w-[360px] flex-col justify-center gap-5">
        {["Classify request", "Verify rules", "Prepare draft"].map((lane, i) => (
          <div key={lane} className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-[#b9bdc4]">
              <span>{lane}</span>
              <span className="font-mono text-[10px] text-[#9db8c9]">
                {step >= i + 1 ? "Done" : "Queued"}
              </span>
            </div>
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ width: step >= i + 1 ? "100%" : step === i ? "55%" : "12%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#35596e] to-[#9db8c9]"
              />
            </div>
          </div>
        ))}
        <motion.div
          animate={{
            borderColor: step === 3 ? "rgba(126,194,164,0.7)" : "rgba(255,255,255,0.12)",
            backgroundColor: step === 3 ? "rgba(126,194,164,0.14)" : "#12161c",
          }}
          className="mt-2 flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
        >
          <span>Human approval gate</span>
          <Check className={cn("h-4 w-4", step === 3 ? "text-[#7ec2a4]" : "text-white/25")} />
        </motion.div>
      </div>
    );
  }

  // 5. Make data easier to understand — Morphing bars + calm trend line
  if (scenarioId === "make-data-understandable") {
    const sets = [
      [38, 60, 44, 72, 58],
      [48, 76, 52, 88, 70],
      [56, 68, 64, 94, 82],
      [44, 82, 58, 90, 74],
    ];
    const bars = sets[step];
    return (
      <div className="mx-auto flex h-[280px] w-full max-w-[360px] flex-col justify-center gap-6">
        <div className="flex h-36 items-end gap-4 border-b border-white/12 pb-1">
          {bars.map((pct, i) => (
            <motion.div
              key={i}
              animate={{ height: `${pct}%` }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "flex-1 rounded-t-xl",
                i === 3 ? "bg-gradient-to-t from-[#35596e] to-[#9db8c9]" : "bg-white/16"
              )}
            />
          ))}
        </div>
        <p className="text-center text-xs text-[#b9bdc4]">
          {step % 2 === 0 ? "Clear variance highlighted for review" : "Updated signal across active segments"}
        </p>
      </div>
    );
  }

  // 6. Connect fragmented systems — Hub-and-spoke convergence using AnimatedBeam
  return <HubConvergenceVisual step={step} reduce={Boolean(reduce)} />;
}

function HubConvergenceVisual({ step, reduce }: { step: number; reduce: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const s0 = useRef<HTMLDivElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);
  const s3 = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-[280px] w-full max-w-[380px] items-center justify-between px-2"
    >
      <div className="flex flex-col gap-12">
        <div ref={s0} className="relative z-10 rounded-xl border border-white/15 bg-[#12161d] px-3.5 py-2 text-xs">
          CRM
        </div>
        <div ref={s1} className="relative z-10 rounded-xl border border-white/15 bg-[#12161d] px-3.5 py-2 text-xs">
          Docs
        </div>
      </div>

      <motion.div
        ref={centerRef}
        animate={{ scale: step >= 2 ? 1.08 : 1 }}
        className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#9db8c9]/55 bg-[#15212b] text-center"
      >
        <span className="h-2 w-2 rounded-full bg-[#9db8c9]" />
        <span className="mt-2 text-[11px] font-medium">Unified View</span>
      </motion.div>

      <div className="flex flex-col gap-12">
        <div ref={s2} className="relative z-10 rounded-xl border border-white/15 bg-[#12161d] px-3.5 py-2 text-xs">
          ERP
        </div>
        <div ref={s3} className="relative z-10 rounded-xl border border-white/15 bg-[#12161d] px-3.5 py-2 text-xs">
          Support
        </div>
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={s0} toRef={centerRef} curvature={25} reducedMotion={reduce} />
      <AnimatedBeam containerRef={containerRef} fromRef={s1} toRef={centerRef} curvature={-25} reducedMotion={reduce} delay={0.3} />
      <AnimatedBeam containerRef={containerRef} fromRef={s2} toRef={centerRef} curvature={25} reverse reducedMotion={reduce} delay={0.6} />
      <AnimatedBeam containerRef={containerRef} fromRef={s3} toRef={centerRef} curvature={-25} reverse reducedMotion={reduce} delay={0.9} />
    </div>
  );
}
