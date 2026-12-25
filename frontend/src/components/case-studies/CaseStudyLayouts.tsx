"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Lock, ShieldCheck, AlertTriangle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BreathReveal } from "@/components/editorial/HumanMotion";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function NextStudyFooter({ nextStudy }: { nextStudy: CaseStudy }) {
  return (
    <div className="flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-14 md:flex-row md:items-end">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
          Next · {nextStudy.layoutLabel} layout
        </p>
        <p className="mt-2 text-2xl font-normal tracking-[-0.025em] text-[#141518] sm:text-3xl">
          {nextStudy.title}
        </p>
      </div>
      <Link
        href={`/case-studies/${nextStudy.slug}`}
        className="group inline-flex items-center gap-2 rounded-full bg-[#141518] px-7 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#006b97]"
      >
        <span>Read next study</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Animated Bespoke Visuals per Layout Style                                  */
/* -------------------------------------------------------------------------- */
function AnimatedParallelTimeline() {
  const prefersReduced = useReducedMotion() ?? false;
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => setPhase((p) => (p + 1) % 4), 1700);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const lanes = [
    { label: "Order lookup", note: "Read-only API" },
    { label: "Policy RAG", note: "SLA §4.2" },
    { label: "Risk check", note: "Threshold check" },
  ];

  return (
    <div className="rounded-[24px] border border-white/10 bg-[#0d1118] p-6 sm:p-8 text-[#f4f2ec]">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#868c96]">
        <span>Parallel orchestration</span>
        <span className="text-[#02a5e7]">Step 0{phase + 1} / 04</span>
      </div>
      <div className="mt-6 grid items-center gap-4 md:grid-cols-12">
        <div
          className={cn(
            "rounded-2xl border p-4 text-center transition-all duration-300 md:col-span-3",
            phase === 0 ? "border-[#02a5e7] bg-[#0c1824]" : "border-white/10 bg-white/[0.03]"
          )}
        >
          <p className="text-sm font-medium">Intent Router</p>
          <p className="mt-1 font-mono text-[10px] text-[#868c96]">Classify & split</p>
        </div>

        <div className="space-y-2.5 md:col-span-5">
          {lanes.map((lane, i) => (
            <motion.div
              key={lane.label}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      borderColor: phase === 1 || phase === 2 ? "rgba(2,165,231,0.75)" : "rgba(255,255,255,0.1)",
                      backgroundColor: phase === 1 ? "rgba(2,165,231,0.12)" : "rgba(255,255,255,0.03)",
                    }
              }
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
            >
              <span className="font-medium text-[#f4f2ec]">{lane.label}</span>
              <span className="font-mono text-[10px] text-[#868c96]">{lane.note}</span>
            </motion.div>
          ))}
        </div>

        <div
          className={cn(
            "rounded-2xl border p-4 text-center transition-all duration-300 md:col-span-4",
            phase === 3 ? "border-[#5cb947]/70 bg-[#0e1d12]" : "border-white/10 bg-white/[0.03]"
          )}
        >
          <ShieldCheck
            className={cn("mx-auto h-5 w-5", phase === 3 ? "text-[#5cb947]" : "text-[#868c96]")}
            strokeWidth={1.6}
          />
          <p className="mt-2 text-sm font-medium">Human Gate</p>
          <p className="mt-1 font-mono text-[10px] text-[#868c96]">Approve / Adjust</p>
        </div>
      </div>
    </div>
  );
}

function AnimatedLaserBlueprint() {
  const prefersReduced = useReducedMotion() ?? false;
  const rows = [
    { k: "Vendor", v: "Helios Freight Sample Co.", flagged: false },
    { k: "Invoice ID", v: "INV-2088", flagged: false },
    { k: "Subtotal", v: "$550.00", flagged: false },
    { k: "PO Ref", v: "Missing attachment", flagged: true },
  ];

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0c10] p-6 sm:p-7 text-[#f4f2ec]">
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ top: "10%" }}
          animate={{ top: ["14%", "82%", "14%"] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-x-0 z-20 h-[2px]"
          style={{
            background: "linear-gradient(90deg, transparent, #02a5e7 25%, #02a5e7 75%, transparent)",
            boxShadow: "0 0 20px 3px rgba(2,165,231,0.5)",
          }}
        />
      )}
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#868c96]">
        <span>Bounding-box scan</span>
        <span className="text-[#02a5e7]">Deterministic checks</span>
      </div>
      <div className="mt-5 space-y-2.5">
        {rows.map((r) => (
          <div
            key={r.k}
            className={cn(
              "flex items-center justify-between rounded-xl border px-4 py-3 text-xs",
              r.flagged ? "border-[#f89f1b]/55 bg-[#f89f1b]/[0.1]" : "border-white/10 bg-white/[0.03]"
            )}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#868c96]">
              {r.k}
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-[#f4f2ec]">
              {r.v}
              {r.flagged ? (
                <AlertTriangle className="h-3.5 w-3.5 text-[#f89f1b]" strokeWidth={1.7} />
              ) : (
                <Check className="h-3.5 w-3.5 text-[#5cb947]" strokeWidth={1.7} />
              )}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-5 font-mono text-[10px] text-[#868c96]">
        Illustrative sample document · Math runs outside LLM
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLE A — Timeline Layout (multi-agent-service-operations)                 */
/* -------------------------------------------------------------------------- */
function TimelineLayout({ study, nextStudy }: { study: CaseStudy; nextStudy: CaseStudy }) {
  return (
    <>
      <section data-surface="dark" className="bg-[#0a0c10] px-5 pt-32 pb-20 text-[#f4f2ec] sm:px-8 lg:px-14 lg:pt-40">
        <div className="mx-auto max-w-[1440px]">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-[#868c96] hover:text-[#f4f2ec]">
            <ArrowLeft className="h-3.5 w-3.5" /> All case studies
          </Link>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
            {study.index} · {study.layoutLabel} · {study.discipline}
          </p>
          <h1 className="mt-4 max-w-[18ch] text-[clamp(2.3rem,5vw,4.4rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            {study.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#b9bdc4] sm:text-lg">
            {study.subtitle}
          </p>

          <div className="mt-12">
            <AnimatedParallelTimeline />
          </div>
        </div>
      </section>

      <div data-surface="light" className="mx-auto max-w-[1440px] space-y-20 px-5 py-24 sm:px-8 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Vertical milestone timeline */}
          <div className="space-y-12 lg:col-span-7">
            <BreathReveal>
              <h2 className="text-2xl font-normal tracking-[-0.025em]">Execution timeline</h2>
              <ol className="mt-8 space-y-8 border-l border-black/15 pl-7">
                {study.approach.map((step) => (
                  <li key={step.phase} className="relative">
                    <span className="absolute top-1.5 -left-[33px] h-2.5 w-2.5 rounded-full bg-[#02a5e7] ring-4 ring-[#f5f3ee]" />
                    <span className="font-mono text-xs text-[#006b97]">{step.phase}</span>
                    <h3 className="mt-1 text-xl font-medium tracking-[-0.015em]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </BreathReveal>

            <BreathReveal className="border-t border-black/10 pt-12">
              <h2 className="text-2xl font-normal tracking-[-0.025em]">Failure handling</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4c5158]">
                {study.failureHandling.map((f) => (
                  <li key={f} className="flex gap-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#8f5600]" strokeWidth={1.6} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </BreathReveal>
          </div>

          {/* Right: Sticky Engineering Ledger */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6 rounded-[24px] border border-black/10 bg-[#fdfcfa] p-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#006b97]">AI responsibilities</p>
                <ul className="mt-3 space-y-2 text-sm text-[#2d3136]">
                  {study.aiScope.map((s) => <li key={s}>— {s}</li>)}
                </ul>
              </div>
              <div className="border-t border-black/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#2e721e]">Human gates</p>
                <ul className="mt-3 space-y-2 text-sm text-[#2d3136]">
                  {study.humanOversight.map((s) => <li key={s}>— {s}</li>)}
                </ul>
              </div>
              <div className="border-t border-black/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">Evaluation checks</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {study.evaluationDimensions.map((d) => (
                    <span key={d} className="rounded-full border border-[#02a5e7]/35 bg-[#02a5e7]/[0.06] px-3 py-1 font-mono text-[10px] text-[#006b97]">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Trade-offs diptych */}
        <BreathReveal className="grid gap-5 border-t border-black/10 pt-16 md:grid-cols-2">
          {study.tradeOffs.map((t) => (
            <div key={t.chose} className="rounded-[24px] border border-black/10 bg-[#fdfcfa] p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#006b97]">Chose</p>
              <p className="mt-1.5 text-lg font-medium text-[#141518]">{t.chose}</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.09em] text-[#686d75]">Avoided</p>
              <p className="mt-1 text-sm text-[#4c5158]">{t.avoided}</p>
              <p className="mt-4 border-t border-black/[0.07] pt-3 text-sm leading-relaxed text-[#2d3136]">{t.why}</p>
            </div>
          ))}
        </BreathReveal>

        <NextStudyFooter nextStudy={nextStudy} />
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLE B — Calm Light Monograph (enterprise-knowledge-grounding)            */
/* -------------------------------------------------------------------------- */
function MonographLayout({ study, nextStudy }: { study: CaseStudy; nextStudy: CaseStudy }) {
  const prefersReduced = useReducedMotion() ?? false;
  return (
    <div data-surface="light" className="mx-auto max-w-[1440px] px-5 pt-36 pb-24 sm:px-8 lg:px-14 lg:pt-44">
      <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-[#686d75] hover:text-[#141518]">
        <ArrowLeft className="h-3.5 w-3.5" /> All case studies
      </Link>

      {/* Oversized Paper Editorial Opening (no dark header!) */}
      <div className="mt-10 grid items-end gap-8 border-b border-black/12 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <span className="text-[clamp(4rem,8vw,6.5rem)] font-normal leading-none tracking-[-0.05em] text-[#006b97]/25">
            {study.index}
          </span>
        </div>
        <div className="space-y-5 lg:col-span-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
            {study.layoutLabel} · {study.discipline}
          </p>
          <h1 className="max-w-[20ch] text-[clamp(2.3rem,5vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.035em] text-[#141518]">
            {study.title}
          </h1>
          <p className="max-w-[58ch] text-lg leading-relaxed text-[#4c5158]">{study.subtitle}</p>
        </div>
      </div>

      {/* Animated Permission-Filtered Retrieval Strip */}
      <div className="my-16 grid gap-4 md:grid-cols-3">
        {[
          { name: "Approved SOPs", note: "Role allowed", allowed: true },
          { name: "Product Handbook", note: "Role allowed", allowed: true },
          { name: "Restricted HR Vault", note: "Blocked pre-retrieval", allowed: false },
        ].map((src, i) => (
          <motion.div
            key={src.name}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            className={cn(
              "flex items-center justify-between rounded-2xl border p-5",
              src.allowed ? "border-[#02a5e7]/35 bg-[#fdfcfa]" : "border-dashed border-black/20 bg-black/[0.025] opacity-60"
            )}
          >
            <div>
              <p className="text-sm font-medium text-[#141518]">{src.name}</p>
              <p className="mt-1 font-mono text-[10px] text-[#686d75]">{src.note}</p>
            </div>
            {src.allowed ? <Check className="h-4 w-4 text-[#006b97]" /> : <Lock className="h-4 w-4 text-[#686d75]" />}
          </motion.div>
        ))}
      </div>

      {/* Academic Spread: Main Prose + Margin Source Notes */}
      <div className="grid gap-14 border-b border-black/10 pb-20 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-normal tracking-[-0.025em]">Context & friction</h2>
            {study.challenge.map((c) => (
              <p key={c} className="max-w-[62ch] text-base leading-relaxed text-[#2d3136] sm:text-lg">{c}</p>
            ))}
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {study.dataFlow.map((row, idx) => (
              <div key={row.stage} className="grid gap-2 py-5 sm:grid-cols-12">
                <span className="font-mono text-xs text-[#006b97] sm:col-span-3">0{idx + 1} · {row.stage}</span>
                <p className="text-sm leading-relaxed text-[#2d3136] sm:col-span-9">{row.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4 lg:border-l lg:border-black/10 lg:pl-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">Privacy margin note</p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4c5158]">
              {study.privacyControls.map((p) => <li key={p}>• {p}</li>)}
            </ul>
          </div>
          <div className="border-t border-black/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">Rollout cadence</p>
            <div className="mt-3 space-y-3">
              {study.rolloutPhases.map((r) => (
                <div key={r.step}>
                  <p className="text-xs font-medium text-[#141518]">{r.step} · {r.title}</p>
                  <p className="text-xs text-[#686d75]">{r.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Eval checklist */}
      <div className="grid gap-8 py-16 md:grid-cols-3">
        {study.evaluationDimensions.map((dim) => (
          <div key={dim} className="border-b border-black/12 pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-[#006b97]">Verified dimension</p>
            <p className="mt-1.5 text-base font-medium text-[#141518]">{dim}</p>
          </div>
        ))}
      </div>

      <NextStudyFooter nextStudy={nextStudy} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLE C — Split-Screen Blueprint Workbench (document-triage)               */
/* -------------------------------------------------------------------------- */
function BlueprintLayout({ study, nextStudy }: { study: CaseStudy; nextStudy: CaseStudy }) {
  return (
    <div data-surface="light" className="mx-auto max-w-[1440px] px-5 pt-36 pb-24 sm:px-8 lg:px-14 lg:pt-44">
      <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-[#686d75] hover:text-[#141518]">
        <ArrowLeft className="h-3.5 w-3.5" /> All case studies
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Sticky Dark Blueprint Workbench (Left) */}
        <div className="lg:col-span-5">
          <div className="space-y-6 lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#006b97]">
              {study.index} · {study.layoutLabel} · {study.discipline}
            </p>
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#141518]">
              {study.title}
            </h1>
            <div data-surface="dark">
              <AnimatedLaserBlueprint />
            </div>
          </div>
        </div>

        {/* Scrolling Engineering Spec (Right) */}
        <div className="space-y-16 lg:col-span-7">
          <section className="space-y-4">
            <p className="text-lg leading-relaxed text-[#2d3136]">{study.subtitle}</p>
            {study.challenge.map((c) => (
              <p key={c} className="text-base leading-relaxed text-[#4c5158]">{c}</p>
            ))}
          </section>

          <section className="border-t border-black/10 pt-10">
            <h2 className="text-xl font-medium tracking-[-0.02em]">Deterministic vs AI boundary</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {study.approach.map((s) => (
                <div key={s.phase} className="rounded-2xl border border-black/10 bg-[#fdfcfa] p-5">
                  <span className="font-mono text-xs text-[#006b97]">{s.phase}</span>
                  <h3 className="mt-2 text-base font-medium text-[#141518]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4c5158]">{s.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-black/10 pt-10">
            <h2 className="text-xl font-medium tracking-[-0.02em]">Failure handling & safety</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4c5158]">
              {study.failureHandling.map((f) => (
                <li key={f} className="flex gap-3 rounded-xl border border-[#f89f1b]/35 bg-[#fdf8ef] px-4 py-3 text-[#2d3136]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#8f5600]" strokeWidth={1.6} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-black/10 pt-10">
            <h2 className="text-xl font-medium tracking-[-0.02em]">Architectural trade-offs</h2>
            <div className="mt-5 space-y-4">
              {study.tradeOffs.map((t) => (
                <div key={t.chose} className="border-b border-black/10 pb-4">
                  <p className="text-sm font-medium text-[#141518]">{t.chose}</p>
                  <p className="mt-1 text-xs text-[#686d75]">Over: {t.avoided}</p>
                  <p className="mt-2 text-sm text-[#4c5158]">{t.why}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="mt-20">
        <NextStudyFooter nextStudy={nextStudy} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLE D — Executive Boardroom Brief (decision-intelligence)                */
/* -------------------------------------------------------------------------- */
function BriefLayout({ study, nextStudy }: { study: CaseStudy; nextStudy: CaseStudy }) {
  const prefersReduced = useReducedMotion() ?? false;
  const bars = [
    { wk: "W1", h: 74, hi: false },
    { wk: "W2", h: 80, hi: false },
    { wk: "W3", h: 72, hi: false },
    { wk: "W4", h: 84, hi: false },
    { wk: "W5", h: 42, hi: true },
    { wk: "W6", h: 78, hi: false },
  ];

  return (
    <>
      <section data-surface="dark" className="bg-[#080a0f] px-5 pt-32 pb-20 text-[#f4f2ec] sm:px-8 lg:px-14 lg:pt-40">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-[#868c96] hover:text-[#f4f2ec]">
              <ArrowLeft className="h-3.5 w-3.5" /> All case studies
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#02a5e7]">
              {study.index} · {study.layoutLabel} · {study.discipline}
            </p>
            <h1 className="text-[clamp(2.25rem,4.6vw,4.1rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              {study.title}
            </h1>
            <p className="max-w-[54ch] text-base leading-relaxed text-[#b9bdc4] sm:text-lg">
              {study.subtitle}
            </p>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-[#0d1118] p-6 lg:col-span-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#868c96]">
              <span>Signal decomposition</span>
              <span className="text-[#02a5e7]">Illustrative</span>
            </div>
            <div className="mt-6 grid h-[170px] grid-cols-6 items-end gap-2.5 border-b border-white/10 pb-2">
              {bars.map((b, i) => (
                <div key={b.wk} className="flex h-full flex-col items-center justify-end gap-2">
                  <motion.div
                    initial={prefersReduced ? { height: `${b.h}%` } : { height: "18%" }}
                    animate={{ height: `${b.h}%` }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                    className={cn(
                      "w-full rounded-t-md",
                      b.hi ? "bg-[#02a5e7] shadow-[0_0_24px_-4px_rgba(2,165,231,0.55)]" : "bg-white/25"
                    )}
                  />
                  <span className={cn("font-mono text-[10px]", b.hi ? "text-[#02a5e7]" : "text-[#686d75]")}>
                    {b.wk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div data-surface="light" className="mx-auto max-w-[1440px] space-y-20 px-5 py-24 sm:px-8 lg:px-14">
        {/* Before / After Decision Cadence */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[24px] border border-black/10 bg-[#ece9e1] p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">Before · Manual</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#4c5158]">
              {study.existingWorkflow.map((w) => <li key={w}>• {w}</li>)}
            </ul>
          </div>
          <div className="rounded-[24px] border border-[#02a5e7]/35 bg-[#fdfcfa] p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#006b97]">After · Governed Brief</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2d3136]">
              {study.expectedOutcomes.map((o) => <li key={o}>• {o}</li>)}
            </ul>
          </div>
        </div>

        {/* 4-column Data Flow Rail */}
        <div className="border-y border-black/10 py-14">
          <h2 className="text-2xl font-normal tracking-[-0.025em]">Data-to-briefing pipeline</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {study.dataFlow.map((d, i) => (
              <div key={d.stage} className="space-y-2 border-l border-[#02a5e7]/40 pl-4">
                <span className="font-mono text-[10px] text-[#006b97]">0{i + 1}</span>
                <p className="text-base font-medium text-[#141518]">{d.stage}</p>
                <p className="text-sm leading-relaxed text-[#4c5158]">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rollout Strip */}
        <div className="grid gap-6 md:grid-cols-3">
          {study.rolloutPhases.map((r) => (
            <div key={r.step} className="rounded-2xl border border-black/10 bg-[#fdfcfa] p-6">
              <span className="font-mono text-xs text-[#006b97]">Phase {r.step}</span>
              <h3 className="mt-2 text-lg font-medium text-[#141518]">{r.title}</h3>
              <p className="mt-2 text-sm text-[#4c5158]">{r.focus}</p>
            </div>
          ))}
        </div>

        <NextStudyFooter nextStudy={nextStudy} />
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Dispatcher                                                                 */
/* -------------------------------------------------------------------------- */
export function CaseStudyRenderer({
  study,
  nextStudy,
}: {
  study: CaseStudy;
  nextStudy: CaseStudy;
}) {
  switch (study.layoutStyle) {
    case "timeline":
      return <TimelineLayout study={study} nextStudy={nextStudy} />;
    case "monograph":
      return <MonographLayout study={study} nextStudy={nextStudy} />;
    case "blueprint":
      return <BlueprintLayout study={study} nextStudy={nextStudy} />;
    case "brief":
      return <BriefLayout study={study} nextStudy={nextStudy} />;
  }
}
