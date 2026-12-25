"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  Check,
  User,
  Database,
  FileSearch,
  ShieldCheck,
  Sparkles,
  Inbox,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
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

  return prefersReduced ? Math.min(3, stepCount - 1) : step;
}

function ShowcaseFrame({
  title,
  caption,
  paused,
  onTogglePause,
  children,
  stageClassName,
  className,
}: {
  title: string;
  caption: string;
  paused: boolean;
  onTogglePause: () => void;
  children: React.ReactNode;
  stageClassName?: string;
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

      <div
        className={cn(
          "relative flex min-h-[290px] flex-1 items-center justify-center overflow-hidden p-7 sm:min-h-[340px] sm:p-10",
          stageClassName
        )}
      >
        {children}
      </div>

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
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="ml-auto w-fit rounded-full border border-[#9db8c9]/35 bg-[#9db8c9]/[0.12] px-4 py-2 text-xs text-[#e7eff4]"
        >
          “What is our annual leave policy?”
        </motion.div>

        <div className="relative space-y-2.5 overflow-hidden rounded-2xl border border-white/10 bg-[#14181f] p-5">
          {[0, 1, 2, 3].map((row) => {
            const active = row === 1 && step >= 1;
            return (
              <motion.div
                key={row}
                animate={{
                  backgroundColor: active
                    ? "rgba(157,184,201,0.28)"
                    : "rgba(255,255,255,0.06)",
                  scaleX: active ? 1.015 : 1,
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

          {!paused && step === 1 && (
            <motion.div
              initial={{ top: "8%", opacity: 0 }}
              animate={{ top: "78%", opacity: [0, 0.9, 0] }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="pointer-events-none absolute right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#9db8c9] to-transparent"
            />
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step >= 2 ? "ready" : "waiting"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
                step >= 3 ? "bg-[#c88d55]/60" : "bg-[#141518]/15"
              )}
            />
            <div
              className={cn(
                "h-2.5 w-20 rounded-full transition-colors duration-500",
                step >= 2 ? "bg-[#35596e]/45" : "bg-[#141518]/20"
              )}
            />
          </div>

          <motion.div
            animate={paused ? { top: "50%" } : { top: ["6%", "90%", "6%"] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-0 left-0 h-px bg-[#35596e]"
          />
        </div>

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
/* 3. Agent Workflow — Rich Multi-Lane Parallel Orchestration Studio          */
/* -------------------------------------------------------------------------- */
const AGENT_BEATS = [
  {
    label: "Intake",
    caption: "Customer request enters with order reference #4829",
    toolsActive: 0,
    state: "Listening",
  },
  {
    label: "Planner",
    caption: "Agent decomposes intent and dispatches three parallel checks",
    toolsActive: 0,
    state: "Planning",
  },
  {
    label: "Parallel Tools",
    caption: "Order history, policy rules, and risk guardrail run concurrently",
    toolsActive: 3,
    state: "Gathering",
  },
  {
    label: "Synthesis",
    caption: "Evidence combined into one concise proposed resolution draft",
    toolsActive: 3,
    state: "Drafting",
  },
  {
    label: "Human Gate",
    caption: "Consequential action pauses calmly for human confirmation",
    toolsActive: 3,
    state: "Awaiting review",
  },
  {
    label: "Approved & Logged",
    caption: "Confirmed by reviewer — resolution logged to audit trail",
    toolsActive: 3,
    state: "Complete",
  },
];

export function AgentMotionDemo({ compact = false }: { compact?: boolean }) {
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const step = useLoopStep(AGENT_BEATS.length, 1650, paused);
  const beat = AGENT_BEATS[step];

  const containerRef = useRef<HTMLDivElement>(null);
  const intakeRef = useRef<HTMLDivElement>(null);
  const routerRef = useRef<HTMLDivElement>(null);
  const toolPolicyRef = useRef<HTMLDivElement>(null);
  const toolOrderRef = useRef<HTMLDivElement>(null);
  const toolGuardRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const outcomeRef = useRef<HTMLDivElement>(null);

  const reduce = paused || Boolean(prefersReduced);

  const tools = [
    { ref: toolPolicyRef, label: "Policy RAG", detail: "Return window", Icon: FileSearch },
    { ref: toolOrderRef, label: "Order Store", detail: "Order #4829", Icon: Database },
    { ref: toolGuardRef, label: "Risk Check", detail: "Threshold OK", Icon: ShieldCheck },
  ];

  return (
    <ShowcaseFrame
      title="Agent workflow"
      caption="Parallel tool orchestration, guardrails, and accountable human sign-off"
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
      stageClassName={cn(
        "flex-col gap-6",
        compact ? "min-h-[340px] sm:min-h-[380px]" : "min-h-[380px] sm:min-h-[430px]"
      )}
    >
      {/* Subtle live orchestration status header */}
      <div className="relative z-10 flex w-full max-w-[920px] flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 text-xs">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "h-2 w-2 rounded-full transition-colors duration-300",
              step === 5
                ? "bg-[#7ec2a4]"
                : step === 4
                  ? "bg-[#e0a973]"
                  : "bg-[#9db8c9]"
            )}
          />
          <span className="font-medium text-[#f4f2ec]">{beat.label}</span>
          <span className="hidden text-[#686d75] sm:inline">·</span>
          <span className="hidden text-[#9fa5ae] sm:inline">{beat.caption}</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#868c96]">
          <span>Tools: {beat.toolsActive}/3</span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 transition-colors",
              step === 5
                ? "border-[#7ec2a4]/40 text-[#7ec2a4]"
                : step === 4
                  ? "border-[#e0a973]/40 text-[#e0a973]"
                  : "border-[#9db8c9]/35 text-[#9db8c9]"
            )}
          >
            {beat.state}
          </span>
        </div>
      </div>

      {/* Desktop Multi-Lane AnimatedBeam Graph */}
      <div
        ref={containerRef}
        className="relative hidden w-full max-w-[920px] items-center justify-between gap-4 py-6 md:flex"
      >
        {/* Column 1: Intake */}
        <motion.div
          ref={intakeRef}
          animate={{
            borderColor: step >= 0 ? "rgba(157,184,201,0.55)" : "rgba(255,255,255,0.12)",
            scale: step === 0 ? 1.05 : 1,
          }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex w-[132px] flex-col items-center rounded-2xl border bg-[#12161d] px-3 py-4 text-center"
        >
          <Inbox className="h-4 w-4 text-[#9db8c9]" strokeWidth={1.5} />
          <span className="mt-2 text-xs font-medium text-[#f4f2ec]">Request</span>
          <span className="mt-0.5 text-[10px] text-[#868c96]">Email / Portal</span>
        </motion.div>

        {/* Column 2: Planner / Router */}
        <motion.div
          ref={routerRef}
          animate={{
            borderColor: step >= 1 ? "rgba(157,184,201,0.6)" : "rgba(255,255,255,0.12)",
            backgroundColor: step === 1 ? "#17222c" : "#12161d",
            scale: step === 1 ? 1.06 : 1,
          }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex w-[142px] flex-col items-center rounded-2xl border px-3 py-4 text-center"
        >
          <Sparkles className="h-4 w-4 text-[#9db8c9]" strokeWidth={1.5} />
          <span className="mt-2 text-xs font-medium text-[#f4f2ec]">Planner</span>
          <span className="mt-0.5 text-[10px] text-[#868c96]">Route & plan</span>
        </motion.div>

        {/* Column 3: Parallel Tool Calls */}
        <div className="relative z-10 flex flex-col gap-3">
          {tools.map((tool, i) => {
            const active = step >= 2;
            const pulse = step === 2;
            return (
              <motion.div
                key={tool.label}
                ref={tool.ref}
                animate={{
                  borderColor: active
                    ? "rgba(157,184,201,0.5)"
                    : "rgba(255,255,255,0.1)",
                  backgroundColor: pulse ? "#16202a" : "#11151b",
                  x: active ? 0 : -4,
                }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex w-[166px] items-center gap-3 rounded-xl border px-3.5 py-2.5"
              >
                <tool.Icon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 transition-colors",
                    active ? "text-[#9db8c9]" : "text-[#686d75]"
                  )}
                  strokeWidth={1.5}
                />
                <div className="min-w-0 text-left">
                  <p className="truncate text-[11px] font-medium text-[#f4f2ec]">
                    {tool.label}
                  </p>
                  <p className="truncate text-[10px] text-[#868c96]">
                    {active ? tool.detail : "Standby"}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Column 4: Human Oversight Gate */}
        <motion.div
          ref={gateRef}
          animate={{
            borderColor:
              step === 5
                ? "rgba(126,194,164,0.65)"
                : step === 4
                  ? "rgba(224,169,115,0.8)"
                  : step === 3
                    ? "rgba(157,184,201,0.5)"
                    : "rgba(255,255,255,0.12)",
            backgroundColor:
              step === 5
                ? "rgba(126,194,164,0.12)"
                : step === 4
                  ? "rgba(224,169,115,0.12)"
                  : "#12161d",
            scale: step === 4 ? 1.08 : 1,
          }}
          transition={{ duration: 0.45 }}
          className="relative z-10 flex w-[136px] flex-col items-center rounded-2xl border px-3 py-4 text-center"
        >
          {step === 5 ? (
            <Check className="h-4 w-4 text-[#7ec2a4]" strokeWidth={2} />
          ) : (
            <User
              className={cn(
                "h-4 w-4",
                step === 4 ? "text-[#e0a973]" : "text-[#b9bdc4]"
              )}
              strokeWidth={1.5}
            />
          )}
          <span className="mt-2 text-xs font-medium text-[#f4f2ec]">
            {step === 5 ? "Confirmed" : "Human Gate"}
          </span>
          <span className="mt-0.5 text-[10px] text-[#868c96]">
            {step === 5 ? "Approved" : step === 4 ? "Reviewing…" : "Sign-off"}
          </span>
        </motion.div>

        {/* Column 5: Outcome / Audit Trail */}
        <motion.div
          ref={outcomeRef}
          animate={{
            borderColor: step === 5 ? "rgba(126,194,164,0.75)" : "rgba(255,255,255,0.12)",
            backgroundColor: step === 5 ? "#12211b" : "#11151b",
            scale: step === 5 ? 1.06 : 1,
          }}
          transition={{ duration: 0.45 }}
          className="relative z-10 flex w-[124px] flex-col items-center rounded-2xl border px-3 py-4 text-center"
        >
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors",
              step === 5 ? "bg-[#7ec2a4]" : "bg-white/20"
            )}
          />
          <span className="mt-2 text-xs font-medium text-[#f4f2ec]">Outcome</span>
          <span className="mt-0.5 text-[10px] text-[#868c96]">
            {step === 5 ? "Logged" : "Waiting"}
          </span>
        </motion.div>

        {/* Magic UI AnimatedBeams connecting the full multi-lane graph */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={intakeRef}
          toRef={routerRef}
          active={step >= 1}
          reducedMotion={reduce}
          duration={1.9}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={routerRef}
          toRef={toolPolicyRef}
          curvature={28}
          active={step >= 2}
          reducedMotion={reduce}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={routerRef}
          toRef={toolOrderRef}
          curvature={0}
          active={step >= 2}
          reducedMotion={reduce}
          delay={0.2}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={routerRef}
          toRef={toolGuardRef}
          curvature={-28}
          active={step >= 2}
          reducedMotion={reduce}
          delay={0.4}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={toolPolicyRef}
          toRef={gateRef}
          curvature={28}
          active={step >= 3}
          reducedMotion={reduce}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={toolOrderRef}
          toRef={gateRef}
          curvature={0}
          active={step >= 3}
          reducedMotion={reduce}
          delay={0.2}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={toolGuardRef}
          toRef={gateRef}
          curvature={-28}
          active={step >= 3}
          reducedMotion={reduce}
          delay={0.4}
          duration={2.1}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={gateRef}
          toRef={outcomeRef}
          active={step >= 5}
          reducedMotion={reduce}
          gradientStartColor="#7ec2a4"
          gradientStopColor="#f4f2ec"
          duration={1.6}
        />
      </div>

      {/* Mobile Clean Vertical Choreography */}
      <div className="relative z-10 w-full space-y-2.5 md:hidden">
        {[
          { label: "Request received", detail: "Order #4829", done: step >= 0 },
          { label: "Planner routes intent", detail: "3 parallel checks", done: step >= 1 },
          { label: "Policy · Order · Risk", detail: "Executed concurrently", done: step >= 2 },
          { label: "Human oversight gate", detail: step >= 5 ? "Approved" : "Paused for review", done: step >= 4 },
          { label: "Logged resolution", detail: "Auditable trail", done: step >= 5 },
        ].map((row, idx) => (
          <motion.div
            key={row.label}
            animate={{
              borderColor:
                idx === 3 && step === 4
                  ? "rgba(224,169,115,0.65)"
                  : row.done
                    ? "rgba(157,184,201,0.4)"
                    : "rgba(255,255,255,0.08)",
              opacity: row.done ? 1 : 0.4,
            }}
            className="flex items-center justify-between rounded-xl border bg-[#12161d] px-4 py-3 text-xs"
          >
            <span className="font-medium text-[#f4f2ec]">{row.label}</span>
            <span className="text-[#868c96]">{row.detail}</span>
          </motion.div>
        ))}
      </div>

      {/* Quiet step progress dots */}
      <div className="relative z-10 flex items-center gap-2">
        {AGENT_BEATS.map((b, i) => (
          <span
            key={b.label}
            aria-hidden="true"
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              i === step
                ? step === 5
                  ? "w-8 bg-[#7ec2a4]"
                  : step === 4
                    ? "w-8 bg-[#e0a973]"
                    : "w-8 bg-[#9db8c9]"
                : i < step
                  ? "w-3 bg-white/35"
                  : "w-3 bg-white/12"
            )}
          />
        ))}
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
