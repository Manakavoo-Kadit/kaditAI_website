"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  Check,
  FileText,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { WhatIfId } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* Q1 — Scattered policy excerpts → single cited answer (#02A5E7 dominant)    */
/* -------------------------------------------------------------------------- */
function PolicyTransform({ staticMode }: { staticMode: boolean }) {
  const fragments = [
    { label: "Travel-2025.pdf", top: "14%", left: "8%", rot: -6, active: false },
    { label: "Expense-Memo.docx", top: "62%", left: "6%", rot: 5, active: false },
    { label: "HR-Handbook.pdf · §4.2", top: "30%", left: "34%", rot: -1, active: true },
    { label: "Finance-FAQ.md", top: "16%", left: "58%", rot: 4, active: false },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[#868c96]">
        <span>Source retrieval</span>
        <span className="text-[#02a5e7]">Access-checked</span>
      </div>

      <div className="relative my-4 flex-1 min-h-[250px]">
        {/* Background scattered documents */}
        {fragments.map((f, i) => (
          <motion.div
            key={f.label}
            initial={
              staticMode
                ? { opacity: f.active ? 1 : 0.32, y: 0, rotate: f.active ? 0 : f.rot }
                : { opacity: 0.9, y: 12, rotate: f.rot * 2 }
            }
            animate={
              staticMode
                ? undefined
                : {
                    opacity: f.active ? 1 : 0.28,
                    y: f.active ? -18 : 0,
                    rotate: f.active ? 0 : f.rot,
                    scale: f.active ? 1.03 : 0.95,
                  }
            }
            transition={{ duration: 0.9, delay: i * 0.1 + 0.12, ease: EASE }}
            style={{ top: f.top, left: f.left }}
            className={`absolute w-[44%] min-w-[140px] rounded-xl border p-3 backdrop-blur-sm ${
              f.active
                ? "z-20 border-[#02a5e7]/70 bg-[#0d1620]/95 shadow-[0_20px_50px_-18px_rgba(2,165,231,0.4)]"
                : "z-10 border-white/10 bg-white/[0.03]"
            }`}
          >
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#b9bdc4]">
              <FileText
                className={`h-3 w-3 shrink-0 ${f.active ? "text-[#02a5e7]" : "text-[#686d75]"}`}
                strokeWidth={1.5}
              />
              <span className="truncate">{f.label}</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className={`h-1.5 w-4/5 rounded-full ${f.active ? "bg-[#02a5e7]/65" : "bg-white/12"}`} />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
            </div>
          </motion.div>
        ))}

        {/* Focused citation beam */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 400 220"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 210 104 L 210 162"
            stroke="#02a5e7"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          />
          <motion.circle
            cx="210"
            cy="104"
            r="3.5"
            fill="#02a5e7"
            initial={staticMode ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          />
        </motion.svg>

        {/* Locked cited answer brief */}
        <motion.div
          initial={staticMode ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.62, ease: EASE }}
          className="absolute inset-x-0 bottom-0 z-30 rounded-2xl border border-[#02a5e7]/35 bg-[#0e151d]/95 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#02a5e7]">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
              Cited policy answer
            </span>
            <span className="font-mono text-[10px] text-[#868c96]">
              HR-Handbook.pdf · p.14
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#f4f2ec]">
            Standard regional adjustments under $250 may be processed directly;
            amounts above $250 pause for manager approval.
          </p>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#868c96]">
        Illustrative excerpt · Verified inside user permissions
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Q2 — Invoice sweep isolates tax/PO exception (#F89F1B selective emphasis)  */
/* -------------------------------------------------------------------------- */
function InvoiceTransform({ staticMode }: { staticMode: boolean }) {
  const rows = [
    { label: "Vendor ID", value: "Helios Freight Sample Co.", flagged: false },
    { label: "Line total", value: "2 pallets · $480.00", flagged: false },
    { label: "Handling", value: "Standard fee · $70.00", flagged: false },
    { label: "Tax & PO Ref", value: "$0.00 · PO missing", flagged: true },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[#868c96]">
        <span>Deterministic check</span>
        <span className="text-[#f89f1b]">1 exception flagged</span>
      </div>

      <div className="relative my-5 flex-1">
        <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#10141c] p-5 sm:p-6">
          {/* Amber inspection beam */}
          {!staticMode && (
            <motion.div
              aria-hidden="true"
              initial={{ top: "-6%" }}
              animate={{ top: ["0%", "78%", "78%"] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 z-20 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #f89f1b 24%, #f89f1b 76%, transparent 100%)",
                boxShadow: "0 0 18px 2px rgba(248,159,27,0.45)",
              }}
            />
          )}

          <div className="flex items-baseline justify-between border-b border-white/10 pb-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#868c96]">
                Invoice
              </p>
              <p className="mt-0.5 text-base font-medium text-[#f4f2ec]">
                #INV-2088
              </p>
            </div>
            <p className="font-mono text-sm text-[#b9bdc4]">$550.00</p>
          </div>

          <div className="mt-4 space-y-2.5">
            {rows.map((r, i) => (
              <motion.div
                key={r.label}
                initial={staticMode ? { opacity: 1 } : { opacity: 0.45, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.14 + 0.15, ease: EASE }}
                className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs ${
                  r.flagged
                    ? "border border-[#f89f1b]/55 bg-[#f89f1b]/[0.11] text-[#f4f2ec]"
                    : "border border-white/[0.06] bg-white/[0.025] text-[#b9bdc4]"
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#868c96]">
                  {r.label}
                </span>
                <span className="flex items-center gap-2 font-medium">
                  {r.value}
                  {r.flagged ? (
                    <AlertTriangle className="h-3.5 w-3.5 text-[#f89f1b]" strokeWidth={1.75} />
                  ) : (
                    <Check className="h-3.5 w-3.5 text-[#5cb947]" strokeWidth={1.75} />
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Review callout */}
        <motion.div
          initial={staticMode ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
          className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#f89f1b]/30 bg-[#1a150e] px-4 py-3 text-xs"
        >
          <span className="text-[#f4f2ec]">
            Paused before approval — reviewer confirms exemption code.
          </span>
          <span className="shrink-0 rounded-full border border-[#f89f1b]/45 px-2.5 py-0.5 font-mono text-[10px] text-[#f89f1b]">
            Flagged
          </span>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#868c96]">
        Rule-based check · Never posts without human sign-off
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Q3 — Routine lookups (#02A5E7) + delicate moment → human (#5CB947)         */
/* -------------------------------------------------------------------------- */
function HandoffTransform({ staticMode }: { staticMode: boolean }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[#868c96]">
        <span>Parallel triage & handoff</span>
        <span className="text-[#5cb947]">Human-first routing</span>
      </div>

      <div className="relative my-5 flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-12 items-center gap-3">
          {/* Incoming request */}
          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="col-span-4 rounded-xl border border-white/15 bg-[#11151d] p-3.5"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#868c96]">
              Incoming
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#f4f2ec]">
              Delayed order & billing dispute
            </p>
            <p className="mt-2 text-[10px] text-[#f89f1b]">Sensitivity: High</p>
          </motion.div>

          {/* Animated branching SVG paths */}
          <div className="col-span-3 flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 180"
              className="h-[168px] w-full overflow-visible"
            >
              {/* Sensitive human escalation path (#5CB947) */}
              <motion.path
                d="M 0 90 C 46 90, 62 30, 120 30"
                fill="none"
                stroke="#5cb947"
                strokeWidth="2"
                initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              />
              {/* Routine lookup 1 (#02A5E7) */}
              <motion.path
                d="M 0 90 L 120 98"
                fill="none"
                stroke="#02a5e7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
              />
              {/* Routine lookup 2 (#02A5E7) */}
              <motion.path
                d="M 0 90 C 46 90, 64 152, 120 152"
                fill="none"
                stroke="#02a5e7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
              />
              <circle cx="0" cy="90" r="3.5" fill="#f4f2ec" />
            </svg>
          </div>

          {/* Right destinations */}
          <div className="col-span-5 space-y-3">
            <motion.div
              initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.42, delay: 0.34, ease: EASE }}
              className="rounded-xl border border-[#5cb947]/55 bg-[#101c13] p-3.5"
            >
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#5cb947]">
                <UserCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Human specialist</span>
              </div>
              <p className="mt-1 text-[11px] text-[#d2d5da]">
                Takes over with full summary attached
              </p>
            </motion.div>

            <motion.div
              initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.24, ease: EASE }}
              className="rounded-xl border border-[#02a5e7]/30 bg-[#0d151e] px-3.5 py-2.5"
            >
              <p className="text-[11px] font-medium text-[#02a5e7]">
                Order lookup · Done
              </p>
              <p className="text-[10px] text-[#868c96]">Shipment #4109 status pulled</p>
            </motion.div>

            <motion.div
              initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
              className="rounded-xl border border-[#02a5e7]/30 bg-[#0d151e] px-3.5 py-2.5"
            >
              <p className="text-[11px] font-medium text-[#02a5e7]">
                Policy check · Done
              </p>
              <p className="text-[10px] text-[#868c96]">SLA §4.2 credit options attached</p>
            </motion.div>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#868c96]">
        AI prepares context · People handle judgment and empathy
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Q4 — Noisy bars calm down → highlighted variance + plain explanation       */
/* -------------------------------------------------------------------------- */
function VarianceTransform({ staticMode }: { staticMode: boolean }) {
  const bars = [
    { wk: "W2", h: 72, highlight: false },
    { wk: "W3", h: 78, highlight: false },
    { wk: "W4", h: 74, highlight: false },
    { wk: "W5", h: 81, highlight: false },
    { wk: "W6", h: 42, highlight: true },
    { wk: "W7", h: 68, highlight: false },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9">
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[#868c96]">
        <span>Variance explanation</span>
        <span className="text-[#02a5e7]">Plain-language brief</span>
      </div>

      <div className="my-5 flex flex-1 flex-col justify-end gap-5">
        {/* Minimal architectural chart */}
        <div className="relative grid grid-cols-6 items-end gap-3 px-2 pt-8 h-[168px] border-b border-white/12 pb-2">
          {/* Quiet baseline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[30%] border-t border-dashed border-white/15"
          />
          {bars.map((b, i) => (
            <div key={b.wk} className="flex h-full flex-col items-center justify-end gap-2">
              <motion.div
                initial={
                  staticMode
                    ? { height: `${b.h}%`, opacity: b.highlight ? 1 : 0.25 }
                    : { height: `${Math.max(40, b.h - 10)}%`, opacity: 0.7 }
                }
                animate={{
                  height: `${b.h}%`,
                  opacity: b.highlight ? 1 : 0.24,
                }}
                transition={{ duration: 0.85, delay: i * 0.08 + 0.15, ease: EASE }}
                className={`w-full rounded-t-md ${
                  b.highlight
                    ? "bg-[#02a5e7] shadow-[0_0_24px_-4px_rgba(2,165,231,0.55)]"
                    : "bg-white/45"
                }`}
              />
              <span
                className={`font-mono text-[10px] ${
                  b.highlight ? "text-[#02a5e7]" : "text-[#686d75]"
                }`}
              >
                {b.wk}
              </span>
            </div>
          ))}
        </div>

        {/* Explained cause brief */}
        <motion.div
          initial={staticMode ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
          className="rounded-2xl border border-[#02a5e7]/35 bg-[#0e151d] p-4 sm:p-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#02a5e7]">
            Week 6 shift explained · Illustrative
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#f4f2ec]">
            Fulfillment volume dipped primarily because a single top-selling SKU
            paused for restocking mid-week, while all other regions stayed steady.
          </p>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#868c96]">
        Illustrative signal data · Deterministic breakdown before prose
      </p>
    </div>
  );
}

export function WhatIfStageVisual({
  activeId,
}: {
  activeId: WhatIfId;
}) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div
      data-surface="dark"
      className="relative h-[430px] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0d1118] sm:h-[460px]"
    >
      {/* Subtle hairline coordinate backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f4f2ec 1px, transparent 1px), linear-gradient(to bottom, #f4f2ec 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="relative z-10 h-full w-full"
        >
          {activeId === "policy" && <PolicyTransform staticMode={prefersReduced} />}
          {activeId === "invoice" && <InvoiceTransform staticMode={prefersReduced} />}
          {activeId === "handoff" && <HandoffTransform staticMode={prefersReduced} />}
          {activeId === "variance" && <VarianceTransform staticMode={prefersReduced} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
