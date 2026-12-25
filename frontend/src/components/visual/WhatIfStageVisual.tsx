"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertTriangle, Check, FileText, ShieldCheck, UserCheck } from "lucide-react";
import { ScaledDesktopStage } from "@/components/visual/ScaledDesktopStage";
import type { WhatIfId } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

function PolicyUI({ staticMode }: { staticMode: boolean }) {
  const sheets = [
    { top: "10%", left: "2%", rot: -7, active: false },
    { top: "46%", left: "6%", rot: 5, active: false },
    { top: "16%", left: "48%", rot: 6, active: false },
    { top: "24%", left: "24%", rot: 0, active: true },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
        <span>Retrieval</span>
        <span className="text-[#02a5e7]">Cited</span>
      </div>

      <div className="relative my-4 flex-1 min-h-[240px]">
        {sheets.map((s, i) => (
          <motion.div
            key={i}
            initial={
              staticMode
                ? { opacity: s.active ? 1 : 0.22, y: 0, rotate: s.rot }
                : { opacity: 0.7, y: 18, rotate: s.rot * 2 }
            }
            animate={{
              opacity: s.active ? 1 : 0.22,
              y: s.active ? -10 : 0,
              rotate: s.rot,
              scale: s.active ? 1.04 : 0.94,
            }}
            transition={{ duration: 0.75, delay: i * 0.08, ease: EASE }}
            style={{ top: s.top, left: s.left }}
            className={`absolute h-[110px] w-[46%] rounded-2xl border p-4 ${
              s.active
                ? "z-20 border-[#02a5e7]/75 bg-[#0c1824] shadow-[0_24px_60px_-20px_rgba(2,165,231,0.5)]"
                : "z-10 border-white/10 bg-white/[0.03]"
            }`}
          >
            <div className="flex items-center gap-2">
              <FileText
                className={`h-3.5 w-3.5 ${s.active ? "text-[#02a5e7]" : "text-[#686d75]"}`}
                strokeWidth={1.6}
              />
              <span className="h-1.5 w-16 rounded-full bg-white/15" />
            </div>
            <div className="mt-4 space-y-2">
              <div className={`h-2 w-full rounded-full ${s.active ? "bg-[#02a5e7]/80" : "bg-white/10"}`} />
              <div className={`h-2 w-4/5 rounded-full ${s.active ? "bg-[#02a5e7]/40" : "bg-white/10"}`} />
              <div className="h-2 w-2/5 rounded-full bg-white/10" />
            </div>
          </motion.div>
        ))}

        {/* Clean locked answer pill */}
        <motion.div
          initial={staticMode ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
          className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between rounded-2xl border border-[#02a5e7]/40 bg-[#0d1722] px-5 py-4"
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#f4f2ec]">
            <ShieldCheck className="h-4 w-4 text-[#02a5e7]" strokeWidth={1.6} />
            §4.2 Matched
          </span>
          <span className="rounded-full bg-[#02a5e7]/15 px-3 py-1 font-mono text-[10px] text-[#02a5e7]">
            p.14
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function InvoiceUI({ staticMode }: { staticMode: boolean }) {
  const rows = [
    { w: "62%", flagged: false },
    { w: "48%", flagged: false },
    { w: "74%", flagged: false },
    { w: "54%", flagged: true },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-10">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
        <span>Validation</span>
        <span className="text-[#f89f1b]">1 Flag</span>
      </div>

      <div className="relative my-auto overflow-hidden rounded-2xl border border-white/12 bg-[#10141c] p-6">
        {!staticMode && (
          <motion.div
            aria-hidden="true"
            initial={{ top: "0%" }}
            animate={{ top: ["0%", "84%", "84%"] }}
            transition={{ duration: 1.9, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 z-20 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, #f89f1b 25%, #f89f1b 75%, transparent)",
              boxShadow: "0 0 20px 3px rgba(248,159,27,0.45)",
            }}
          />
        )}

        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
          <span className="font-mono text-xs text-[#f4f2ec]">#INV-2088</span>
          <span className="h-2 w-14 rounded-full bg-white/15" />
        </div>

        <div className="space-y-3">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              initial={staticMode ? { opacity: 1 } : { opacity: 0.4, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 + 0.1, ease: EASE }}
              className={`flex items-center justify-between rounded-xl px-4 py-3 ${
                r.flagged
                  ? "border border-[#f89f1b]/65 bg-[#f89f1b]/[0.14]"
                  : "border border-white/[0.06] bg-white/[0.03]"
              }`}
            >
              <span
                style={{ width: r.w }}
                className={`h-2 rounded-full ${r.flagged ? "bg-[#f89f1b]" : "bg-white/25"}`}
              />
              {r.flagged ? (
                <AlertTriangle className="h-3.5 w-3.5 text-[#f89f1b]" strokeWidth={1.8} />
              ) : (
                <Check className="h-3.5 w-3.5 text-[#5cb947]" strokeWidth={1.8} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HandoffUI({ staticMode }: { staticMode: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
        <span>Routing</span>
        <span className="text-[#5cb947]">Human-first</span>
      </div>

      {/* Exact desktop horizontal Bézier routing graph scaled cleanly on narrow screens */}
      <div className="my-auto mx-auto w-full max-w-[500px]">
        <ScaledDesktopStage designWidth={500} minHeight={176}>
          <div className="grid w-[500px] grid-cols-12 items-center gap-2 py-2">
        <motion.div
          initial={staticMode ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="col-span-3 rounded-2xl border border-white/15 bg-[#12161e] p-4"
        >
          <span className="block h-2 w-2 rounded-full bg-[#f89f1b]" />
          <div className="mt-3 space-y-2">
            <div className="h-1.5 w-full rounded-full bg-white/30" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
          </div>
        </motion.div>

        <div className="col-span-4">
          <svg aria-hidden="true" viewBox="0 0 140 160" className="h-[160px] w-full overflow-visible">
            <motion.path
              d="M 0 80 C 56 80, 74 28, 140 28"
              fill="none"
              stroke="#5cb947"
              strokeWidth="2.2"
              initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            />
            <motion.path
              d="M 0 80 L 140 86"
              fill="none"
              stroke="#02a5e7"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE }}
            />
            <motion.path
              d="M 0 80 C 56 80, 74 134, 140 134"
              fill="none"
              stroke="#02a5e7"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
            />
            <circle cx="0" cy="80" r="4" fill="#f4f2ec" />
          </svg>
        </div>

        <div className="col-span-5 space-y-3">
          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.42, delay: 0.28, ease: EASE }}
            className="flex items-center gap-2.5 rounded-2xl border border-[#5cb947]/65 bg-[#0f1f13] px-4 py-3.5 text-xs font-medium text-[#5cb947]"
          >
            <UserCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} />
            <span>Specialist</span>
          </motion.div>
          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.2, ease: EASE }}
            className="flex items-center justify-between rounded-xl border border-[#02a5e7]/35 bg-[#0c1620] px-4 py-2.5 text-[11px] text-[#02a5e7]"
          >
            <span>Order</span>
            <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
          </motion.div>
          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.26, ease: EASE }}
            className="flex items-center justify-between rounded-xl border border-[#02a5e7]/35 bg-[#0c1620] px-4 py-2.5 text-[11px] text-[#02a5e7]"
          >
            <span>Policy</span>
            <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
          </motion.div>
        </div>
      </div>
        </ScaledDesktopStage>
      </div>
    </div>
  );
}

function VarianceUI({ staticMode }: { staticMode: boolean }) {
  const bars = [
    { h: 74, hi: false },
    { h: 80, hi: false },
    { h: 72, hi: false },
    { h: 82, hi: false },
    { h: 42, hi: true },
    { h: 70, hi: false },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-10">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#686d75]">
        <span>Signal</span>
        <span className="text-[#02a5e7]">Explained</span>
      </div>

      <div className="my-auto space-y-6">
        <div className="grid h-[180px] grid-cols-6 items-end gap-3 border-b border-white/12 pb-2">
          {bars.map((b, i) => (
            <motion.div
              key={i}
              initial={staticMode ? { height: `${b.h}%`, opacity: b.hi ? 1 : 0.2 } : { height: "30%", opacity: 0.65 }}
              animate={{ height: `${b.h}%`, opacity: b.hi ? 1 : 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.06 + 0.08, ease: EASE }}
              className={`rounded-t-lg ${
                b.hi
                  ? "bg-[#02a5e7] shadow-[0_0_28px_-2px_rgba(2,165,231,0.65)]"
                  : "bg-white/40"
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={staticMode ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.3, ease: EASE }}
          className="flex items-center justify-between rounded-2xl border border-[#02a5e7]/40 bg-[#0d1722] px-5 py-3.5"
        >
          <span className="text-sm text-[#f4f2ec]">Week 6 · Restock pause</span>
          <span className="h-2 w-2 rounded-full bg-[#02a5e7]" />
        </motion.div>
      </div>
    </div>
  );
}

export function WhatIfStageVisual({ activeId }: { activeId: WhatIfId }) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div
      data-surface="dark"
      className="relative h-[320px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0d1118] sm:h-[380px] lg:h-[420px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f4f2ec 1px, transparent 1px), linear-gradient(to bottom, #f4f2ec 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="relative z-10 h-full w-full"
        >
          {activeId === "policy" && <PolicyUI staticMode={prefersReduced} />}
          {activeId === "invoice" && <InvoiceUI staticMode={prefersReduced} />}
          {activeId === "handoff" && <HandoffUI staticMode={prefersReduced} />}
          {activeId === "variance" && <VarianceUI staticMode={prefersReduced} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
