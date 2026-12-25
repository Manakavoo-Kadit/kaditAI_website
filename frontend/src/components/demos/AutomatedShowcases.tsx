"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, Check, User } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Automated looping motion hook that respects prefers-reduced-motion
 * and supports manual Pause for accessibility.
 */
function useLoopStep(stepCount: number, intervalMs: number, paused: boolean) {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (paused || prefersReduced) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % stepCount);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [stepCount, intervalMs, paused, prefersReduced]);

  return prefersReduced ? Math.min(2, stepCount - 1) : step;
}

function ShowcaseFrame({
  title,
  caption,
  paused,
  onTogglePause,
  children,
  className,
}: {
  title: string;
  caption: string;
  paused: boolean;
  onTogglePause: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      data-surface="dark"
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0d1015] text-[#f4f2ec]",
        className
      )}
    >
      <div className="kadit-grain absolute inset-0" />

      {/* Quiet minimal visual stage */}
      <div className="relative flex min-h-[290px] flex-1 items-center justify-center overflow-hidden p-7 sm:min-h-[340px] sm:p-10">
        {children}
      </div>

      {/* Whisper-quiet human caption bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/[0.07] px-6 py-4 sm:px-8">
        <div>
          <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#f4f2ec]">
            {title}
          </h3>
          <p className="mt-0.5 text-xs text-[#868c96]">
            {caption} · Simulated demonstration
          </p>
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? `Play ${title} animation` : `Pause ${title} animation`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#b9bdc4] transition-colors hover:border-white/40 hover:text-[#f4f2ec] cursor-pointer"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
          ) : (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Knowledge Assistant — Automated Reading & Grounding Loop                */
/* -------------------------------------------------------------------------- */
export function KnowledgeMotionDemo() {
  const [paused, setPaused] = useState(false);
  const step = useLoopStep(4, 1800, paused);

  return (
    <ShowcaseFrame
      title="Knowledge assistant"
      caption="Finds the exact passage inside your documents"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
    >
      <div className="relative w-full max-w-[380px] space-y-5">
        {/* Soft floating question */}
        <motion.div
          animate={{ opacity: step >= 0 ? 1 : 0, y: step >= 0 ? 0 : 8 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="ml-auto w-fit rounded-full border border-[#9db8c9]/35 bg-[#9db8c9]/[0.12] px-4 py-2 text-xs text-[#e7eff4]"
        >
          “What is our annual leave policy?”
        </motion.div>

        {/* Minimal abstract document sheet */}
        <div className="relative space-y-2.5 overflow-hidden rounded-2xl border border-white/10 bg-[#14181f] p-5">
          {[0, 1, 2, 3].map((row) => {
            const active = row === 1 && step >= 1;
            return (
              <motion.div
                key={row}
                animate={{
                  backgroundColor: active
                    ? "rgba(157,184,201,0.22)"
                    : "rgba(255,255,255,0.06)",
                  scaleX: active ? 1.01 : 1,
                }}
                transition={{ duration: 0.5 }}
                className={cn(
                  "h-2.5 rounded-full origin-left",
                  row === 0 && "w-[70%]",
                  row === 1 && "w-[92%]",
                  row === 2 && "w-[82%]",
                  row === 3 && "w-[55%]"
                )}
              />
            );
          })}

          {/* Gentle vertical reading beam */}
          {!paused && step === 1 && (
            <motion.div
              initial={{ top: "8%", opacity: 0 }}
              animate={{ top: "78%", opacity: [0, 0.85, 0] }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="pointer-events-none absolute right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#9db8c9] to-transparent"
            />
          )}
        </div>

        {/* Calm grounded answer pill */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step >= 2 ? "ready" : "waiting"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#11151b] px-4 py-3"
          >
            <span className="text-xs text-[#e5e3dd]">
              {step >= 2 ? "20 paid days · up to 5 carried over" : "Locating source passage…"}
            </span>
            <span
              className={cn(
                "h-2 w-2 rounded-full transition-colors duration-500",
                step >= 2 ? "bg-[#9db8c9]" : "bg-white/20"
              )}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </ShowcaseFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Document Intelligence — Automated Scan & Flag Loop                      */
/* -------------------------------------------------------------------------- */
export function DocumentMotionDemo() {
  const [paused, setPaused] = useState(false);
  const step = useLoopStep(4, 1750, paused);

  const tags = [
    { label: "Vendor", value: "Matched", flagged: false, showAt: 1 },
    { label: "Total", value: "$896.00", flagged: false, showAt: 2 },
    { label: "Tax", value: "Review flag", flagged: true, showAt: 3 },
  ];

  return (
    <ShowcaseFrame
      title="Document intelligence"
      caption="Reads structure and surfaces what needs human attention"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
    >
      <div className="flex w-full max-w-[390px] items-center justify-center gap-6">
        {/* Crisp minimalist paper invoice */}
        <div className="relative h-[196px] w-[152px] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#f6f4ef] p-4 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.6)]">
          <div className="h-2 w-14 rounded-full bg-[#141518]/70" />
          <div className="mt-5 space-y-2.5">
            <div className="h-1.5 w-full rounded-full bg-[#141518]/12" />
            <div className="h-1.5 w-[80%] rounded-full bg-[#141518]/12" />
            <div className="h-1.5 w-[90%] rounded-full bg-[#141518]/12" />
          </div>
          <div className="mt-8 space-y-2 border-t border-black/10 pt-3">
            <div
              className={cn(
                "h-2 w-16 rounded-full transition-colors duration-500",
                step >= 3 ? "bg-[#c88d55]/55" : "bg-[#141518]/15"
              )}
            />
            <div
              className={cn(
                "h-2.5 w-20 rounded-full transition-colors duration-500",
                step >= 2 ? "bg-[#35596e]/40" : "bg-[#141518]/20"
              )}
            />
          </div>

          {/* Smooth mineral scan sweep */}
          <motion.div
            animate={
              paused
                ? { top: "50%" }
                : { top: ["6%", "90%", "6%"] }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-0 left-0 h-px bg-[#35596e]"
          />
        </div>

        {/* Calm structured tags gliding into place */}
        <div className="flex flex-1 flex-col gap-3">
          {tags.map((tag) => {
            const visible = step >= tag.showAt;
            return (
              <motion.div
                key={tag.label}
                animate={{ opacity: visible ? 1 : 0.25, x: visible ? 0 : 10 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs",
                  visible && tag.flagged
                    ? "border-[#e0a973]/45 bg-[#e0a973]/[0.12] text-[#f0caa3]"
                    : visible
                      ? "border-[#9db8c9]/35 bg-[#151a22] text-[#f4f2ec]"
                      : "border-white/[0.08] bg-[#11151b] text-[#868c96]"
                )}
              >
                <span className="text-[#9fa5ae]">{tag.label}</span>
                <span className="font-medium">{tag.value}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ShowcaseFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Agent Workflow — Luminous Pulse & Human Sign-off Loop                   */
/* -------------------------------------------------------------------------- */
export function AgentMotionDemo() {
  const [paused, setPaused] = useState(false);
  const step = useLoopStep(5, 1300, paused);
  const nodes = ["Request", "Understand", "Verify", "Human"];

  return (
    <ShowcaseFrame
      title="Agent workflow"
      caption="Coordinates multi-step work while keeping people in charge"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
    >
      <div className="w-full max-w-[420px] space-y-9">
        <div className="relative flex items-center justify-between">
          {/* Hairline track */}
          <div className="absolute right-5 left-5 top-1/2 h-px -translate-y-1/2 bg-white/12" />
          {/* Progressive mineral highlight line */}
          <motion.div
            animate={{
              width: `${Math.min(100, (Math.min(step, 3) / 3) * 100)}%`,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-5 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#9db8c9]/40 to-[#9db8c9]"
            style={{ maxWidth: "calc(100% - 40px)" }}
          />

          {nodes.map((label, i) => {
            const reached = step >= i;
            const current = step === i;
            const approved = step === 4 && i === 3;
            return (
              <div
                key={label}
                className="relative z-10 flex flex-col items-center gap-3"
              >
                <motion.div
                  animate={{
                    scale: current || approved ? 1.12 : 1,
                    borderColor: approved
                      ? "#7ec2a4"
                      : reached
                        ? "#9db8c9"
                        : "rgba(255,255,255,0.18)",
                    backgroundColor: approved
                      ? "rgba(126,194,164,0.18)"
                      : current
                        ? "rgba(157,184,201,0.22)"
                        : "#111419",
                  }}
                  transition={{ duration: 0.45 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border"
                >
                  {approved ? (
                    <Check className="h-4 w-4 text-[#7ec2a4]" strokeWidth={2} />
                  ) : i === 3 ? (
                    <User className="h-4 w-4 text-[#b9bdc4]" strokeWidth={1.5} />
                  ) : (
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        reached ? "bg-[#9db8c9]" : "bg-white/25"
                      )}
                    />
                  )}
                </motion.div>
                <span
                  className={cn(
                    "text-[11px] transition-colors duration-300",
                    reached ? "text-[#f4f2ec]" : "text-[#868c96]"
                  )}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="text-center text-xs text-[#b9bdc4]"
          >
            {step === 0 && "Incoming customer request received."}
            {step === 1 && "Intent understood and structured."}
            {step === 2 && "Policy checked against sample order."}
            {step === 3 && "Draft action paused for human approval."}
            {step === 4 && "Approved — calm, accountable resolution."}
          </motion.p>
        </AnimatePresence>
      </div>
    </ShowcaseFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Conversation Assistant — Human Cadence & Escalation Loop                */
/* -------------------------------------------------------------------------- */
export function ConversationMotionDemo() {
  const [paused, setPaused] = useState(false);
  const step = useLoopStep(4, 1700, paused);

  const bubbles = [
    { role: "user", text: "My delivery feels unusually delayed." },
    { role: "assistant", text: "I can see it paused at the regional hub." },
    { role: "system", text: "Connecting you with a specialist now." },
  ];

  return (
    <ShowcaseFrame
      title="Conversation assistant"
      caption="Handles routine care, escalates sensitive moments to people"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
    >
      <div className="flex w-full max-w-[350px] flex-col gap-3">
        {bubbles.map((b, i) => {
          const shown = step >= i;
          return (
            <motion.div
              key={b.text}
              animate={{ opacity: shown ? 1 : 0.14, y: shown ? 0 : 10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "w-fit max-w-[88%] rounded-2xl border px-4 py-2.5 text-xs leading-relaxed sm:text-[13px]",
                b.role === "user" &&
                  "ml-auto border-[#9db8c9]/35 bg-[#9db8c9]/[0.14] text-[#f4f2ec]",
                b.role === "assistant" &&
                  "border-white/10 bg-[#151921] text-[#e5e3dd]",
                b.role === "system" &&
                  "border-[#7ec2a4]/35 bg-[#7ec2a4]/[0.12] text-[#bfe3d1]"
              )}
            >
              {b.text}
            </motion.div>
          );
        })}
      </div>
    </ShowcaseFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Decision Intelligence — Calm Morphing Quarterly Rhythm                  */
/* -------------------------------------------------------------------------- */
const QUARTERS = [
  { label: "Q1", note: "Baseline emerging", bars: [42, 68, 34, 52] },
  { label: "Q2", note: "Steady momentum", bars: [52, 78, 46, 61] },
  { label: "Q3", note: "Engineering leads", bars: [49, 90, 58, 70] },
  { label: "Q4", note: "Clear growth trend", bars: [62, 96, 68, 82] },
];

export function DecisionMotionDemo() {
  const [paused, setPaused] = useState(false);
  const step = useLoopStep(QUARTERS.length, 2100, paused);
  const active = QUARTERS[step];

  return (
    <ShowcaseFrame
      title="Decision intelligence"
      caption="Turns raw business movement into quiet, clear signals"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
    >
      <div className="flex w-full max-w-[360px] flex-col gap-7">
        <div className="flex items-baseline justify-between">
          <AnimatePresence mode="wait">
            <motion.span
              key={active.note}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-sm text-[#e5e3dd]"
            >
              {active.note}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono text-xs text-[#9db8c9]">
            {active.label}
          </span>
        </div>

        <div className="flex h-[150px] items-end gap-4 border-b border-white/12 pb-1">
          {active.bars.map((pct, i) => (
            <motion.div
              key={i}
              animate={{ height: `${pct}%` }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "flex-1 rounded-t-xl",
                i === 1
                  ? "bg-gradient-to-t from-[#35596e] to-[#9db8c9]"
                  : "bg-white/14"
              )}
            />
          ))}
        </div>
      </div>
    </ShowcaseFrame>
  );
}
