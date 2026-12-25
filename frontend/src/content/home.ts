/**
 * Ultra-minimal copy for the Homepage visual storytelling sections.
 * Zero dense paragraphs — minimal UI visuals speak first.
 */

export type WhatIfId = "policy" | "invoice" | "handoff" | "variance";

export interface WhatIfQuestion {
  id: WhatIfId;
  index: string;
  tag: string;
  question: string;
  accent: "blue" | "amber" | "green";
}

export const CH02_COPY = {
  eyebrow: "01 · What if?",
  heading: "Better questions. Calmer systems.",
} as const;

export const WHAT_IF_QUESTIONS: WhatIfQuestion[] = [
  {
    id: "policy",
    index: "01",
    tag: "Knowledge",
    question: "Instant policy answers with exact sources.",
    accent: "blue",
  },
  {
    id: "invoice",
    index: "02",
    tag: "Documents",
    question: "Invoices that flag their own mistakes.",
    accent: "amber",
  },
  {
    id: "handoff",
    index: "03",
    tag: "Service",
    question: "Routine checks automated. People handle care.",
    accent: "green",
  },
  {
    id: "variance",
    index: "04",
    tag: "Decisions",
    question: "Clear reasons why numbers moved.",
    accent: "blue",
  },
];

export interface ClarityStage {
  index: string;
  id: "raw" | "structured" | "outcomes";
  label: string;
}

export const CH03_COPY = {
  eyebrow: "02 · Complexity to clarity",
  heading: "From complexity to clarity.",
  ctaLabel: "Explore capabilities",
  ctaHref: "/possibilities",
} as const;

export const CLARITY_STAGES: ClarityStage[] = [
  { index: "01", id: "raw", label: "Raw" },
  { index: "02", id: "structured", label: "Linked" },
  { index: "03", id: "outcomes", label: "Action" },
];

export interface MinimalArtifact {
  id: string;
  type: "Email" | "PDF" | "Sheet" | "Call" | "Policy" | "Ticket";
  code: string;
  chip: string;
  status: "blue" | "amber" | "green";
  fanX: number;
  fanY: number;
  fanRotate: number;
}

export const CLARITY_ARTIFACTS: MinimalArtifact[] = [
  {
    id: "email",
    type: "Email",
    code: "#4109",
    chip: "Delay",
    status: "blue",
    fanX: 165,
    fanY: 36,
    fanRotate: -14,
  },
  {
    id: "pdf",
    type: "PDF",
    code: "INV-2088",
    chip: "No PO",
    status: "amber",
    fanX: 85,
    fanY: -18,
    fanRotate: -6,
  },
  {
    id: "sheet",
    type: "Sheet",
    code: "Q4 Ledger",
    chip: "Cap $600",
    status: "blue",
    fanX: 0,
    fanY: 22,
    fanRotate: 2,
  },
  {
    id: "call",
    type: "Call",
    code: "04:12",
    chip: "Reship",
    status: "green",
    fanX: -85,
    fanY: -14,
    fanRotate: 8,
  },
  {
    id: "policy",
    type: "Policy",
    code: "SLA §4.2",
    chip: "> $250",
    status: "green",
    fanX: -165,
    fanY: 34,
    fanRotate: 15,
  },
  {
    id: "ticket",
    type: "Ticket",
    code: "SR-892",
    chip: "Tier 2",
    status: "blue",
    fanX: 40,
    fanY: -26,
    fanRotate: -10,
  },
];

export const CLARITY_OUTCOMES = [
  {
    id: "tool-call",
    label: "Tool call",
    title: "Draft update",
    pill: "Queued",
    tone: "blue" as const,
  },
  {
    id: "decision-brief",
    label: "Brief",
    title: "Cited summary",
    pill: "Grounded",
    tone: "blue" as const,
  },
  {
    id: "human-approval",
    label: "Approval",
    title: "Human sign-off",
    pill: "Ready",
    tone: "green" as const,
  },
] as const;

export const CH04_COPY = {
  eyebrow: "04 · Intelligence in context",
  heading: "Intelligence in context.",
  lead: "Explore how AI adapts differently to regulated industries and everyday business functions.",
  honestyNote:
    "",
} as const;

export const MINIMAL_ARCH_LAYERS = [
  { index: "01", name: "Experience", accent: "blue" as const, width: "68%" },
  { index: "02", name: "Reasoning", accent: "blue" as const, width: "76%" },
  { index: "03", name: "Knowledge", accent: "blue" as const, width: "84%" },
  { index: "04", name: "Agents", accent: "amber" as const, width: "90%" },
  { index: "05", name: "Integrations", accent: "green" as const, width: "95%" },
  { index: "06", name: "Infrastructure", accent: "green" as const, width: "100%" },
];

export const MINIMAL_PILLARS = [
  {
    index: "01",
    title: "Explore",
    label: "AI possibilities",
    href: "/possibilities",
    tone: "blue" as const,
  },
  {
    index: "02",
    title: "Engineer",
    label: "System blueprints",
    href: "/case-studies",
    tone: "green" as const,
  },
  {
    index: "03",
    title: "Solve",
    label: "AI in Action",
    href: "/ai-in-action",
    tone: "amber" as const,
  },
];
