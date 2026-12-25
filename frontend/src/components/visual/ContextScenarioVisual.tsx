"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  Check,
  FileText,
  Lock,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import type { ScenarioVisualId } from "@/content/scenarios";

const EASE = [0.22, 1, 0.36, 1] as const;

function HealthcareDiagram({ staticMode }: { staticMode: boolean }) {
  const checklist = [
    { label: "Referral PDF parsed", detail: "Administrative fields only", state: "ok" },
    { label: "Patient contact info", detail: "Verified format", state: "ok" },
    { label: "Insurance attachment", detail: "Missing page 2", state: "flag" },
    { label: "Care coordinator queue", detail: "Awaiting human confirmation", state: "human" },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[10px] font-mono uppercase tracking-[0.08em]">
        <span className="text-[#4c5158]">Referral Intake Flow</span>
        <span className="text-[#006b97]">Non-clinical admin</span>
      </div>

      <div className="my-6 space-y-2.5">
        {checklist.map((item, i) => (
          <motion.div
            key={item.label}
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: i * 0.1 + 0.08, ease: EASE }}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
              item.state === "flag"
                ? "border-[#f89f1b]/50 bg-[#fdf5e8]"
                : item.state === "human"
                  ? "border-[#5cb947]/45 bg-[#f2f8f0]"
                  : "border-black/10 bg-[#fdfcfa]"
            }`}
          >
            <div>
              <p className="text-sm font-medium text-[#141518]">{item.label}</p>
              <p className="text-[11px] text-[#4c5158]">{item.detail}</p>
            </div>
            {item.state === "ok" && <Check className="h-4 w-4 text-[#006b97]" strokeWidth={1.7} />}
            {item.state === "flag" && (
              <AlertTriangle className="h-4 w-4 text-[#8f5600]" strokeWidth={1.7} />
            )}
            {item.state === "human" && (
              <UserCheck className="h-4 w-4 text-[#2e721e]" strokeWidth={1.7} />
            )}
          </motion.div>
        ))}
      </div>

      <p className="text-[11px] text-[#686d75]">
        Zero clinical diagnosis · Coordinator validates every flagged packet
      </p>
    </div>
  );
}

function LogisticsDiagram({ staticMode }: { staticMode: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[10px] font-mono uppercase tracking-[0.08em]">
        <span className="text-[#4c5158]">Lane Exception Map</span>
        <span className="text-[#8f5600]">Delay matched</span>
      </div>

      <div className="my-6 flex flex-1 flex-col justify-center gap-6">
        <div className="relative flex items-center justify-between px-2">
          {/* Connecting lane */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 20"
            className="pointer-events-none absolute inset-x-6 top-[18px] z-0 h-[2px] w-[calc(100%-3rem)] overflow-visible"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 0 10 L 360 10"
              stroke="#02a5e7"
              strokeWidth="2"
              strokeDasharray="6 5"
              initial={staticMode ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
            />
          </svg>

          {[
            { label: "Origin", sub: "Depot A", color: "bg-[#02a5e7]" },
            { label: "Hub 04", sub: "+24h delay", color: "bg-[#f89f1b]" },
            { label: "Dispatch", sub: "Sign-off", color: "bg-[#5cb947]" },
          ].map((node, i) => (
            <motion.div
              key={node.label}
              initial={staticMode ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: i * 0.08 + 0.06, ease: EASE }}
              className="relative z-10 flex flex-col items-center gap-1.5 text-center"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f5f3ee] ${node.color} shadow-sm`}
              >
                <Truck className="h-3.5 w-3.5 text-[#080a0f]" strokeWidth={1.8} />
              </span>
              <span className="text-xs font-medium text-[#141518]">{node.label}</span>
              <span className="font-mono text-[10px] text-[#686d75]">{node.sub}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={staticMode ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.25, ease: EASE }}
          className="grid gap-3 sm:grid-cols-2"
        >
          <div className="rounded-xl border border-[#f89f1b]/45 bg-[#fdf5e8] p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#8f5600]">
              Matched signals
            </p>
            <p className="mt-1 text-xs font-medium text-[#141518]">
              Email notice + INV-2088 linked to PO ceiling
            </p>
          </div>
          <div className="rounded-xl border border-[#5cb947]/45 bg-[#f2f8f0] p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#2e721e]">
              Approval state
            </p>
            <p className="mt-1 text-xs font-medium text-[#141518]">
              Draft notice held for operations sign-off
            </p>
          </div>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#686d75]">
        No external carrier or client message leaves without human approval
      </p>
    </div>
  );
}

function FinancialDiagram({ staticMode }: { staticMode: boolean }) {
  const pairs = [
    { doc: "Onboarding pack", clause: "Clause 3.1", match: "Aligned" },
    { doc: "Authorized signer", clause: "Clause 5.2", match: "Aligned" },
    { doc: "Supporting memo", clause: "Clause 7.4", match: "Review" },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[10px] font-mono uppercase tracking-[0.08em]">
        <span className="text-[#4c5158]">Side-by-Side Policy Trace</span>
        <span className="text-[#2e721e]">Audit-ready</span>
      </div>

      <div className="my-6 space-y-2.5">
        {pairs.map((p, i) => (
          <motion.div
            key={p.clause}
            initial={staticMode ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.12 + 0.1, ease: EASE }}
            className="grid grid-cols-12 items-center gap-2 rounded-xl border border-black/10 bg-[#fdfcfa] px-4 py-3 text-xs"
          >
            <span className="col-span-5 font-medium text-[#141518]">{p.doc}</span>
            <span className="col-span-4 font-mono text-[10px] text-[#006b97]">
              ↔ {p.clause}
            </span>
            <span
              className={`col-span-3 text-right font-mono text-[10px] font-medium ${
                p.match === "Review" ? "text-[#8f5600]" : "text-[#2e721e]"
              }`}
            >
              {p.match}
            </span>
          </motion.div>
        ))}

        <motion.div
          initial={staticMode ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.28 }}
          className="mt-3 flex items-center justify-between rounded-xl border border-[#5cb947]/45 bg-[#f2f8f0] px-4 py-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#2e721e]">
            <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
            Authorized reviewer holds final sign-off
          </span>
          <span className="font-mono text-[10px] text-[#2e721e]">Logged</span>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#686d75]">
        Every highlighted check preserves exact document and clause links
      </p>
    </div>
  );
}

function KnowledgeDiagram({ staticMode }: { staticMode: boolean }) {
  const repos = [
    { name: "Operations Wiki", status: "Allowed", allowed: true },
    { name: "Approved SOPs", status: "Allowed", allowed: true },
    { name: "Restricted HR Vault", status: "Blocked by role", allowed: false },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[10px] font-mono uppercase tracking-[0.08em]">
        <span className="text-[#4c5158]">Permission-Scoped Retrieval</span>
        <span className="text-[#006b97]">Role-enforced</span>
      </div>

      <div className="my-6 space-y-3">
        <div className="grid gap-2.5 sm:grid-cols-3">
          {repos.map((r, i) => (
            <motion.div
              key={r.name}
              initial={staticMode ? { opacity: r.allowed ? 1 : 0.45 } : { opacity: 0, y: 10 }}
              animate={{ opacity: r.allowed ? 1 : 0.45, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.1 + 0.08, ease: EASE }}
              className={`rounded-xl border p-3 ${
                r.allowed
                  ? "border-[#02a5e7]/35 bg-[#fdfcfa]"
                  : "border-dashed border-black/20 bg-black/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between">
                {r.allowed ? (
                  <FileText className="h-3.5 w-3.5 text-[#006b97]" strokeWidth={1.6} />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-[#686d75]" strokeWidth={1.6} />
                )}
              </div>
              <p className="mt-2 text-xs font-medium text-[#141518]">{r.name}</p>
              <p className="mt-0.5 font-mono text-[10px] text-[#686d75]">{r.status}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={staticMode ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
          className="rounded-xl border border-[#02a5e7]/40 bg-[#eef7fc] p-4"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#006b97]">
            Synthesized answer · 2 sources cited
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#141518]">
            Answers are composed only from documents the requester is already
            permitted to view, with direct passage links attached.
          </p>
        </motion.div>
      </div>

      <p className="text-[11px] text-[#686d75]">
        Access permissions apply before retrieval — never filtered afterward
      </p>
    </div>
  );
}

function CustomerDiagram({ staticMode }: { staticMode: boolean }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between border-b border-black/10 pb-3 text-[10px] font-mono uppercase tracking-[0.08em]">
        <span className="text-[#4c5158]">Service Triage Split</span>
        <span className="text-[#2e721e]">Warm escalation</span>
      </div>

      <div className="my-6 flex flex-1 flex-col justify-center gap-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="rounded-xl border border-[#02a5e7]/35 bg-[#fdfcfa] p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#006b97]">
              Routine path
            </p>
            <p className="mt-2 text-sm font-medium text-[#141518]">
              Status, hours & policy guidance
            </p>
            <p className="mt-1 text-[11px] text-[#4c5158]">
              Instant draft tied to current knowledge base.
            </p>
          </motion.div>

          <motion.div
            initial={staticMode ? { opacity: 1 } : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            className="rounded-xl border border-[#5cb947]/50 bg-[#f2f8f0] p-4"
          >
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2e721e]">
              <UserCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
              Delicate path
            </p>
            <p className="mt-2 text-sm font-medium text-[#141518]">
              Disputes & sensitive requests
            </p>
            <p className="mt-1 text-[11px] text-[#4c5158]">
              Routed directly to people with summary attached.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={staticMode ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45, ease: EASE }}
          className="rounded-xl border border-black/10 bg-[#fdfcfa] px-4 py-3 text-xs text-[#4c5158]"
        >
          Customers never repeat themselves — context carries cleanly into the human reply.
        </motion.div>
      </div>

      <p className="text-[11px] text-[#686d75]">
        Supports service teams without removing human care or accountability
      </p>
    </div>
  );
}

export function ContextScenarioVisual({ id }: { id: ScenarioVisualId }) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div className="flex min-h-[360px] flex-col rounded-[26px] border border-black/10 bg-[#ece9e1] p-6 sm:min-h-[390px] sm:p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={id}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="flex flex-1 flex-col"
        >
          {id === "healthcare" && <HealthcareDiagram staticMode={prefersReduced} />}
          {id === "logistics" && <LogisticsDiagram staticMode={prefersReduced} />}
          {id === "financial" && <FinancialDiagram staticMode={prefersReduced} />}
          {id === "knowledge" && <KnowledgeDiagram staticMode={prefersReduced} />}
          {id === "customer" && <CustomerDiagram staticMode={prefersReduced} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
