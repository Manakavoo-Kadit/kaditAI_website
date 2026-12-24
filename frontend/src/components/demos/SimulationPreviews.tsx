"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Info,
  Play,
  RotateCcw,
  UserCheck,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AGENT_WORKFLOW_STEPS,
  CONVERSATION_NODES,
  KNOWLEDGE_QUESTIONS,
  SAMPLE_INVOICES,
  SAMPLE_POLICY_PASSAGES,
  computeDecisionSummary,
  type SalesRecord,
} from "@/lib/simulations/data";
import { SIMULATION_SHARED_CONTROLS } from "@/content/site-data";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { Message, PromptSuggestion } from "@/components/prompt-kit/chat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Shared Simulation Shell                                                    */
/* -------------------------------------------------------------------------- */
function SimulationShell({
  id,
  index,
  title,
  promptNote,
  howItWorksText,
  onStart,
  onReset,
  children,
}: {
  id: string;
  index: string;
  title: string;
  promptNote: string;
  howItWorksText: string;
  onStart?: () => void;
  onReset: () => void;
  children: React.ReactNode;
}) {
  const [showHow, setShowHow] = useState(false);

  return (
    <section
      id={id}
      data-surface="dark"
      className="scroll-mt-24 overflow-hidden rounded-[24px] border border-white/12 bg-[#090b0e] text-[#f4f3ef]"
    >
      {/* Header strip */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
              {index}
            </span>
            <h3 className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
              {title}
            </h3>
            <Badge variant="simulation-dark">
              {SIMULATION_SHARED_CONTROLS.badge}
            </Badge>
          </div>
          <p className="text-sm text-[#b2b8c0]">{promptNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onStart && (
            <Button
              type="button"
              variant="dark-solid"
              size="sm"
              onClick={onStart}
            >
              <Play className="h-3.5 w-3.5" />
              {SIMULATION_SHARED_CONTROLS.start}
            </Button>
          )}
          <Button
            type="button"
            variant="outline-dark"
            size="sm"
            onClick={() => setShowHow((v) => !v)}
            aria-expanded={showHow}
          >
            <Info className="h-3.5 w-3.5" />
            {SIMULATION_SHARED_CONTROLS.howItWorks}
          </Button>
          <Button
            type="button"
            variant="ghost-dark"
            size="sm"
            onClick={onReset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {SIMULATION_SHARED_CONTROLS.reset}
          </Button>
        </div>
      </div>

      {showHow && (
        <div className="border-b border-white/10 bg-[#0f1216] px-5 py-4 text-xs leading-relaxed text-[#b2b8c0] sm:px-7 sm:text-sm">
          <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8baec4]">
            How it works (deterministic sample):
          </span>
          {howItWorksText}
        </div>
      )}

      {/* Workspace */}
      <div className="p-5 sm:p-7">{children}</div>

      {/* Footer control */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0c0f13] px-5 py-3.5 sm:px-7">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
          Sample data only • No live AI API or external backend
        </span>
        <Link
          href="/playground/concept-a#closing"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8baec4] transition-colors hover:text-[#f4f3ef]"
        >
          {SIMULATION_SHARED_CONTROLS.discuss}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Knowledge Assistant                                                     */
/* -------------------------------------------------------------------------- */
export function KnowledgeAssistantSim() {
  const [selectedId, setSelectedId] = useState<string | null>(
    KNOWLEDGE_QUESTIONS[0].id
  );

  const activeQA = KNOWLEDGE_QUESTIONS.find((q) => q.id === selectedId) ?? null;

  return (
    <SimulationShell
      id="knowledge"
      index="01"
      title="Knowledge assistant"
      promptNote="Select a predefined question to reveal a prepared answer and highlight its source passage."
      howItWorksText="Matches each selectable question to a pre-authored answer and links directly to its exact excerpt inside the local sample policy document. No LLM or vector search runs."
      onStart={() => setSelectedId(KNOWLEDGE_QUESTIONS[0].id)}
      onReset={() => setSelectedId(null)}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
            Choose a sample question
          </p>
          <div className="flex flex-wrap gap-2">
            {KNOWLEDGE_QUESTIONS.map((q) => (
              <PromptSuggestion
                key={q.id}
                selected={selectedId === q.id}
                onClick={() => setSelectedId(q.id)}
              >
                {q.question}
              </PromptSuggestion>
            ))}
          </div>

          <div aria-live="polite" className="min-h-[160px] space-y-3 pt-2">
            {activeQA ? (
              <>
                <Message role="user" label="Selected question">
                  {activeQA.question}
                </Message>
                <Message role="assistant" label="Prepared answer (simulation)">
                  <p>{activeQA.answer}</p>
                  <p className="mt-3 border-t border-white/10 pt-2.5 text-xs text-[#848d98]">
                    <span className="font-mono uppercase tracking-[0.06em] text-[#e0a973]">
                      Limitation:
                    </span>{" "}
                    {activeQA.limitation}
                  </p>
                </Message>
              </>
            ) : (
              <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-white/15 text-sm text-[#848d98]">
                Select a question above or click Start experience.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
            Sample source document — Employee Handbook (Excerpt)
          </p>
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0f1216] p-4">
            {SAMPLE_POLICY_PASSAGES.map((p) => {
              const highlighted = activeQA?.sourceId === p.id;
              return (
                <div
                  key={p.id}
                  className={cn(
                    "rounded-lg border p-3.5 text-xs leading-relaxed transition-colors duration-200 sm:text-[13px]",
                    highlighted
                      ? "border-[#8baec4]/50 bg-[#8baec4]/[0.14] text-[#f4f3ef]"
                      : "border-white/[0.06] bg-transparent text-[#848d98]"
                  )}
                >
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8baec4]">
                    {p.section} {highlighted ? "• CITED SOURCE" : ""}
                  </p>
                  <p>{p.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Document Intelligence (Vector Invoice + Bidirectional Bounding Boxes)   */
/* -------------------------------------------------------------------------- */
export function DocumentIntelligenceSim() {
  const [invoiceId, setInvoiceId] = useState(SAMPLE_INVOICES[0].id);
  const [revealed, setRevealed] = useState(true);
  const [activeFieldId, setActiveFieldId] = useState<string | null>(
    SAMPLE_INVOICES[0].fields[4].id
  );

  const invoice =
    SAMPLE_INVOICES.find((inv) => inv.id === invoiceId) ?? SAMPLE_INVOICES[0];

  const selectInvoice = (id: string) => {
    const next = SAMPLE_INVOICES.find((i) => i.id === id) ?? SAMPLE_INVOICES[0];
    setInvoiceId(next.id);
    setRevealed(true);
    setActiveFieldId(
      next.fields.find((f) => f.status === "flagged")?.id ?? next.fields[0].id
    );
  };

  return (
    <SimulationShell
      id="document"
      index="02"
      title="Document intelligence"
      promptNote="Choose a sample invoice and click highlighted regions or extracted rows to inspect validation flags."
      howItWorksText="Preloaded vector invoice mocks with static coordinate bounding boxes demonstrate how extracted fields map back to their source region and flag discrepancies for human review. Arbitrary file upload/OCR is intentionally disabled."
      onStart={() => setRevealed(true)}
      onReset={() => {
        setRevealed(false);
        setActiveFieldId(null);
      }}
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {SAMPLE_INVOICES.map((inv) => (
          <PromptSuggestion
            key={inv.id}
            selected={inv.id === invoice.id}
            onClick={() => selectInvoice(inv.id)}
          >
            {inv.title}
          </PromptSuggestion>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Vector paper invoice with clickable coordinate boxes */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[1/1.15] w-full overflow-hidden rounded-xl border border-black/15 bg-[#ffffff] p-5 text-[#111418] shadow-inner sm:p-7">
            <div className="flex h-full flex-col justify-between text-[11px] sm:text-xs">
              <div className="flex justify-between gap-4 border-b border-black/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#636c78]">
                    Sample Invoice
                  </p>
                  <p className="mt-1 text-sm font-semibold sm:text-base">
                    {invoice.vendor}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-semibold">
                    {invoice.invoiceNo}
                  </p>
                  <p className="mt-2 text-[#636c78]">Issued: {invoice.date}</p>
                  <p className="font-medium text-[#111418]">
                    Due: {invoice.dueDate}
                  </p>
                </div>
              </div>

              <div className="my-auto py-4">
                <div className="grid grid-cols-12 border-b border-black/15 pb-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#636c78]">
                  <span className="col-span-6">Item</span>
                  <span className="col-span-2 text-right">Qty</span>
                  <span className="col-span-2 text-right">Unit</span>
                  <span className="col-span-2 text-right">Total</span>
                </div>
                {invoice.lineItems.map((line) => (
                  <div
                    key={line.description}
                    className="grid grid-cols-12 border-b border-black/[0.06] py-2.5 text-[11px]"
                  >
                    <span className="col-span-6 pr-2">{line.description}</span>
                    <span className="col-span-2 text-right">{line.qty}</span>
                    <span className="col-span-2 text-right">{line.unit}</span>
                    <span className="col-span-2 text-right font-medium">
                      {line.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div className="ml-auto w-[46%] space-y-1.5 border-t border-black/10 pt-3 text-right">
                <div className="flex justify-between">
                  <span className="text-[#636c78]">Subtotal</span>
                  <span>{invoice.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#636c78]">{invoice.taxLabel}</span>
                  <span>{invoice.taxAmount}</span>
                </div>
                <div className="flex justify-between border-t border-black/15 pt-1.5 text-sm font-semibold">
                  <span>Total</span>
                  <span>{invoice.total}</span>
                </div>
              </div>
            </div>

            {/* Interactive Bounding Box Overlay */}
            {revealed &&
              invoice.fields.map((f) => {
                const active = activeFieldId === f.id;
                const flagged = f.status === "flagged";
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${f.label}: ${f.value}${flagged ? " (flagged for review)" : ""}`}
                    onClick={() => setActiveFieldId(f.id)}
                    style={{
                      top: `${f.box.top}%`,
                      left: `${f.box.left}%`,
                      width: `${f.box.width}%`,
                      height: `${f.box.height}%`,
                    }}
                    className={cn(
                      "absolute rounded border-2 transition-all cursor-pointer",
                      flagged
                        ? active
                          ? "border-[#8a4b16] bg-[#e0a973]/30"
                          : "border-[#8a4b16]/65 bg-[#e0a973]/15 hover:bg-[#e0a973]/25"
                        : active
                          ? "border-[#3b627a] bg-[#8baec4]/30"
                          : "border-[#3b627a]/55 bg-[#8baec4]/12 hover:bg-[#8baec4]/22"
                    )}
                  />
                );
              })}
          </div>
        </div>

        {/* Structured extracted table */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-start gap-3 rounded-xl border border-[#e0a973]/35 bg-[#e0a973]/[0.1] p-4 text-xs leading-relaxed text-[#f0caa3] sm:text-[13px]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            <p>{invoice.reviewSummary}</p>
          </div>

          <div
            aria-live="polite"
            className="divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/10 bg-[#0f1216]"
          >
            {invoice.fields.map((f) => {
              const active = activeFieldId === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setRevealed(true);
                    setActiveFieldId(f.id);
                  }}
                  className={cn(
                    "flex w-full items-start justify-between gap-4 px-4 py-3.5 text-left transition-colors cursor-pointer",
                    active ? "bg-[#8baec4]/[0.12]" : "hover:bg-white/[0.03]"
                  )}
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
                      {f.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#f4f3ef]">
                      {revealed ? f.value : "— Hidden (click Start experience) —"}
                    </p>
                    {revealed && f.note && (
                      <p className="mt-1 text-xs text-[#e0a973]">{f.note}</p>
                    )}
                  </div>
                  <Badge
                    variant={f.status === "flagged" ? "review-dark" : "ok-dark"}
                  >
                    {f.status === "flagged" ? "Flag" : "OK"}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Agent Workflow (Magic UI AnimatedBeam + Approve / Reject Human Gate)    */
/* -------------------------------------------------------------------------- */
export function AgentWorkflowSim({
  forceReducedMotion = false,
}: {
  forceReducedMotion?: boolean;
}) {
  const [phase, setPhase] = useState<
    "idle" | "running" | "approved" | "rejected"
  >("running");
  const [activeStepIdx, setActiveStepIdx] = useState(3);

  const containerRef = useRef<HTMLDivElement>(null);
  const node0 = useRef<HTMLButtonElement>(null);
  const node1 = useRef<HTMLButtonElement>(null);
  const node2 = useRef<HTMLButtonElement>(null);
  const node3 = useRef<HTMLButtonElement>(null);
  const refs = [node0, node1, node2, node3];

  const activeStep = AGENT_WORKFLOW_STEPS[activeStepIdx];

  return (
    <SimulationShell
      id="agent"
      index="03"
      title="Agent workflow"
      promptNote="Process a sample customer request, inspect each step, then approve or reject the simulated action."
      howItWorksText="Uses Magic UI AnimatedBeam to visualize predefined orchestration steps. Consequential actions pause at a human-in-the-loop gate. Approving or rejecting updates local state only — no emails or tickets are created."
      onStart={() => {
        setPhase("running");
        setActiveStepIdx(3);
      }}
      onReset={() => {
        setPhase("idle");
        setActiveStepIdx(0);
      }}
    >
      {/* Desktop horizontal AnimatedBeam flow */}
      <div
        ref={containerRef}
        className="relative hidden items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0f1216] px-8 py-10 md:flex"
      >
        {AGENT_WORKFLOW_STEPS.map((step, i) => {
          const isSelected = i === activeStepIdx;
          const isCompleted = phase !== "idle" && i <= activeStepIdx;
          return (
            <button
              key={step.id}
              ref={refs[i]}
              type="button"
              onClick={() => setActiveStepIdx(i)}
              className={cn(
                "relative z-10 flex w-[170px] flex-col items-start rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                isSelected
                  ? "border-[#8baec4] bg-[#16212a] text-[#f4f3ef]"
                  : isCompleted
                    ? "border-white/25 bg-[#13181e] text-[#e8e7e2]"
                    : "border-white/10 bg-[#0b0e12] text-[#848d98]"
              )}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8baec4]">
                0{i + 1} • {step.shortRole}
              </span>
              <span className="mt-1.5 text-xs font-medium">{step.label}</span>
            </button>
          );
        })}

        <AnimatedBeam
          containerRef={containerRef}
          fromRef={node0}
          toRef={node1}
          active={phase !== "idle" && activeStepIdx >= 1}
          reducedMotion={forceReducedMotion}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={node1}
          toRef={node2}
          active={phase !== "idle" && activeStepIdx >= 2}
          reducedMotion={forceReducedMotion}
          delay={0.4}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={node2}
          toRef={node3}
          active={phase !== "idle" && activeStepIdx >= 3}
          reducedMotion={forceReducedMotion}
          delay={0.8}
        />
      </div>

      {/* Mobile vertical timeline stepper */}
      <div className="space-y-2 md:hidden">
        {AGENT_WORKFLOW_STEPS.map((step, i) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setActiveStepIdx(i)}
            className={cn(
              "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left cursor-pointer",
              i === activeStepIdx
                ? "border-[#8baec4] bg-[#16212a] text-[#f4f3ef]"
                : "border-white/10 bg-[#0f1216] text-[#b2b8c0]"
            )}
          >
            <span className="text-sm font-medium">{step.label}</span>
            <span className="font-mono text-[10px] text-[#8baec4]">
              0{i + 1}
            </span>
          </button>
        ))}
      </div>

      {/* Selected step detail + human approval gate */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12" aria-live="polite">
        <div className="rounded-xl border border-white/10 bg-[#0f1216] p-5 lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8baec4]">
            Step 0{activeStepIdx + 1} — {activeStep.label}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#e8e7e2]">
            {activeStep.detail}
          </p>
          <p className="mt-3 border-t border-white/10 pt-3 font-mono text-xs text-[#b2b8c0]">
            Output: {activeStep.output}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-[#12161c] p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#e0a973]">
              Human oversight gate
            </p>
            <p className="mt-2 text-sm text-[#e8e7e2]">
              {phase === "approved" && (
                <span className="inline-flex items-center gap-2 text-[#7ec2a4]">
                  <CheckCircle2 className="h-4 w-4" />
                  Approved in simulation — replacement draft marked ready (no real tool executed).
                </span>
              )}
              {phase === "rejected" && (
                <span className="inline-flex items-center gap-2 text-[#e58b8b]">
                  <XCircle className="h-4 w-4" />
                  Rejected in simulation — routed back to human review queue.
                </span>
              )}
              {(phase === "running" || phase === "idle") &&
                "Proposed action: Draft replacement order #4829-R ($140 value)."}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="dark-solid"
              size="sm"
              onClick={() => setPhase("approved")}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Approve action
            </Button>
            <Button
              type="button"
              variant="outline-dark"
              size="sm"
              onClick={() => setPhase("rejected")}
            >
              <XCircle className="h-3.5 w-3.5" />
              Reject action
            </Button>
          </div>
        </div>
      </div>
    </SimulationShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Conversation Assistant (Branching Predefined Dialogue)                  */
/* -------------------------------------------------------------------------- */
export function ConversationAssistantSim() {
  const [history, setHistory] = useState<
    { nodeId: string; pickedLabel?: string }[]
  >([{ nodeId: "start" }]);

  const currentEntry = history[history.length - 1];
  const currentNode = CONVERSATION_NODES[currentEntry.nodeId];

  const choose = (choiceLabel: string, nextNodeId: string) => {
    setHistory((prev) => [
      ...prev.slice(0, -1),
      { ...prev[prev.length - 1], pickedLabel: choiceLabel },
      { nodeId: nextNodeId },
    ]);
  };

  return (
    <SimulationShell
      id="conversation"
      index="04"
      title="Conversation assistant"
      promptNote="Choose responses in a predefined branching dialogue to reach a suggested answer or human escalation."
      howItWorksText="Finite state tree in local TypeScript data. No free-text LLM input is presented so users clearly see this is a structured simulation."
      onReset={() => setHistory([{ nodeId: "start" }])}
    >
      <div className="space-y-4 rounded-xl border border-white/10 bg-[#0f1216] p-5">
        <div aria-live="polite" className="space-y-3">
          {history.map((step, i) => {
            const node = CONVERSATION_NODES[step.nodeId];
            return (
              <React.Fragment key={`${step.nodeId}-${i}`}>
                <Message
                  role={node.speaker === "system" ? "system" : "assistant"}
                  label={
                    node.speaker === "system"
                      ? "Escalation (simulated)"
                      : "Guided assistant"
                  }
                >
                  <p>{node.text}</p>
                  {node.handoffSummary && (
                    <p className="mt-2.5 border-t border-[#e0a973]/25 pt-2 font-mono text-[11px] text-[#f0caa3]">
                      <UserCheck className="mr-1.5 inline h-3.5 w-3.5" />
                      {node.handoffSummary}
                    </p>
                  )}
                </Message>
                {step.pickedLabel && (
                  <Message role="user" label="Selected choice">
                    {step.pickedLabel}
                  </Message>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {currentNode.choices.length > 0 ? (
          <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {currentNode.choices.map((c) => (
              <PromptSuggestion
                key={c.label}
                onClick={() => choose(c.label, c.nextNodeId)}
              >
                {c.label}
              </PromptSuggestion>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <Badge
              variant={
                currentNode.outcome === "escalated" ? "review-dark" : "ok-dark"
              }
            >
              {currentNode.outcome === "escalated"
                ? "Human escalation path reached"
                : "Suggested resolution reached"}
            </Badge>
            <Button
              type="button"
              variant="outline-dark"
              size="sm"
              onClick={() => setHistory([{ nodeId: "start" }])}
            >
              Restart dialogue
            </Button>
          </div>
        )}
      </div>
    </SimulationShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Decision Intelligence (Recharts + Deterministic Rule Observations)      */
/* -------------------------------------------------------------------------- */
export function DecisionIntelligenceSim() {
  const [period, setPeriod] = useState<"ALL" | SalesRecord["period"]>("ALL");
  const [category, setCategory] = useState<"ALL" | SalesRecord["category"]>(
    "ALL"
  );

  const summary = useMemo(
    () => computeDecisionSummary(period, category),
    [period, category]
  );

  return (
    <SimulationShell
      id="decision"
      index="05"
      title="Decision intelligence"
      promptNote="Filter sample quarterly sales performance to view calculated charts and rule-based observations."
      howItWorksText="Aggregates a 12-row local sample JSON dataset using Recharts and simple deterministic threshold rules. Illustrative sample units only — not real business figures."
      onReset={() => {
        setPeriod("ALL");
        setCategory("ALL");
      }}
    >
      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs text-[#b2b8c0]">
          <span className="font-mono uppercase tracking-[0.08em] text-[#848d98]">
            Period
          </span>
          <select
            value={period}
            onChange={(e) =>
              setPeriod(e.target.value as "ALL" | SalesRecord["period"])
            }
            className="rounded-lg border border-white/15 bg-[#0f1216] px-3 py-1.5 text-xs text-[#f4f3ef]"
          >
            <option value="ALL">All quarters (Q1–Q4)</option>
            <option value="Q1">Q1</option>
            <option value="Q2">Q2</option>
            <option value="Q3">Q3</option>
            <option value="Q4">Q4</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-xs text-[#b2b8c0]">
          <span className="font-mono uppercase tracking-[0.08em] text-[#848d98]">
            Category
          </span>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "ALL" | SalesRecord["category"])
            }
            className="rounded-lg border border-white/15 bg-[#0f1216] px-3 py-1.5 text-xs text-[#f4f3ef]"
          >
            <option value="ALL">All categories</option>
            <option value="Advisory">Advisory</option>
            <option value="Engineering">Engineering</option>
            <option value="Automation">Automation</option>
          </select>
        </label>

        <Badge variant="dark">Illustrative sample dataset</Badge>
      </div>

      {/* Calculated KPI strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Sample Total", value: `${summary.totalRevenue}k` },
          { label: "Sample Target", value: `${summary.totalTarget}k` },
          {
            label: "Variance",
            value: `${summary.variancePct >= 0 ? "+" : ""}${summary.variancePct}%`,
          },
          { label: "Sample Enquiries", value: `${summary.totalEnquiries}` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-white/10 bg-[#0f1216] p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
              {kpi.label}
            </p>
            <p className="mt-1.5 text-2xl font-normal tracking-[-0.02em] text-[#f4f3ef]">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="h-[260px] rounded-xl border border-white/10 bg-[#0f1216] p-4 lg:col-span-7">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summary.byPeriod}>
              <CartesianGrid stroke="rgba(244,243,239,0.08)" vertical={false} />
              <XAxis
                dataKey="period"
                stroke="#848d98"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#848d98"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#090b0e",
                  border: "1px solid rgba(244,243,239,0.18)",
                  borderRadius: "10px",
                  color: "#f4f3ef",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="revenueK" name="Sample Actual (k)" fill="#8baec4" radius={[6, 6, 0, 0]} />
              <Bar dataKey="targetK" name="Sample Target (k)" fill="#3b4652" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3 lg:col-span-5" aria-live="polite">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
            Rule-based observations
          </p>
          <ul className="space-y-2.5">
            {summary.observations.map((obs) => (
              <li
                key={obs}
                className="rounded-xl border border-white/10 bg-[#0f1216] p-3.5 text-xs leading-relaxed text-[#e8e7e2] sm:text-[13px]"
              >
                {obs}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Accessible data summary table */}
      <details className="mt-5 rounded-xl border border-white/10 bg-[#0f1216]">
        <summary className="cursor-pointer px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#b2b8c0]">
          View accessible sample table ({summary.rows.length} rows)
        </summary>
        <div className="overflow-x-auto px-4 pb-4">
          <table className="w-full min-w-[400px] text-left text-xs text-[#b2b8c0]">
            <thead className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.06em] text-[#848d98]">
              <tr>
                <th className="py-2">Period</th>
                <th className="py-2">Category</th>
                <th className="py-2 text-right">Sample Actual</th>
                <th className="py-2 text-right">Target</th>
                <th className="py-2 text-right">Enquiries</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {summary.rows.map((r) => (
                <tr key={`${r.period}-${r.category}`}>
                  <td className="py-2">{r.period}</td>
                  <td className="py-2">{r.category}</td>
                  <td className="py-2 text-right">{r.revenueK}k</td>
                  <td className="py-2 text-right">{r.targetK}k</td>
                  <td className="py-2 text-right">{r.enquiries}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </SimulationShell>
  );
}
