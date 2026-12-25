/**
 * Pure content definitions for Homepage Chapters 02–03 (and Ch 04 headings).
 * Strictly illustrative — zero fabricated clients, logos, certifications, or metrics.
 */

export type WhatIfId = "policy" | "invoice" | "handoff" | "variance";

export interface WhatIfQuestion {
  id: WhatIfId;
  index: string;
  tag: string;
  question: string;
  shiftLabel: string;
  outcomeNote: string;
  accent: "blue" | "amber" | "green";
}

export const CH02_COPY = {
  eyebrow: "02 · What if?",
  heading: "Every meaningful system starts with a better question.",
  lead: "Select any prompt below — or pause to watch how raw operational friction shifts into calm, inspectable clarity.",
} as const;

export const WHAT_IF_QUESTIONS: WhatIfQuestion[] = [
  {
    id: "policy",
    index: "01",
    tag: "Knowledge",
    question:
      "What if your team didn’t spend hours hunting for one policy answer?",
    shiftLabel: "Scattered excerpts → cited answer",
    outcomeNote:
      "Matches relevant clauses inside permission-checked documents and surfaces the exact source line.",
    accent: "blue",
  },
  {
    id: "invoice",
    index: "02",
    tag: "Documents",
    question:
      "What if routine invoices flagged their own mistakes before approval?",
    shiftLabel: "Manual line review → exception flag",
    outcomeNote:
      "Compares extracted totals against deterministic rules so reviewers only step in where something disagrees.",
    accent: "amber",
  },
  {
    id: "handoff",
    index: "03",
    tag: "Service",
    question:
      "What if support tools handled the lookups — and handed delicate moments to people?",
    shiftLabel: "Single queue → smart routing",
    outcomeNote:
      "Resolves routine checks in parallel while sensitive or disputed cases arrive at a specialist with full context.",
    accent: "green",
  },
  {
    id: "variance",
    index: "04",
    tag: "Decisions",
    question:
      "What if your leaders could see why numbers moved — not just another chart?",
    shiftLabel: "Noisy dashboard → plain-language brief",
    outcomeNote:
      "Isolates the key shift, links contributing factors, and frames a clear next question for planning teams.",
    accent: "blue",
  },
];

export interface ClarityStage {
  index: string;
  id: "raw" | "structured" | "outcomes";
  label: string;
  title: string;
  description: string;
}

export const CH03_COPY = {
  eyebrow: "03 · From complexity to clarity",
  heading: "From complexity to clarity.",
  lead: "We turn everyday operational friction into calm, inspectable systems.",
  ctaLabel: "Explore our 9 capabilities",
  ctaHref: "/possibilities",
  provenanceNote: "Illustrative workflow artifacts · No live business data",
} as const;

export const CLARITY_STAGES: ClarityStage[] = [
  {
    index: "01",
    id: "raw",
    label: "Raw inputs",
    title: "Work arrives in five formats at once.",
    description:
      "Emails, invoice PDFs, spreadsheets, call notes, and policy clauses land in separate places — forcing people to piece the story together manually.",
  },
  {
    index: "02",
    id: "structured",
    label: "Structured understanding",
    title: "Signals align into shared knowledge.",
    description:
      "Extraction and relationship mapping connect matching IDs, dates, amounts, and policy rules — showing what agrees and what needs a closer look.",
  },
  {
    index: "03",
    id: "outcomes",
    label: "Useful outcomes",
    title: "Clear next actions, with people in charge.",
    description:
      "Grounded context prepares a draft tool call, a plain-language decision brief, and a calm human approval checkpoint before anything changes.",
  },
];

export interface ClarityArtifact {
  id: string;
  type: "Email" | "PDF Invoice" | "Spreadsheet" | "Call Note" | "Policy Doc";
  title: string;
  meta: string;
  snippet: string;
  extractedKey: string;
  extractedValue: string;
  relationTag: string;
  status: "blue" | "amber" | "green";
  // Initial organic desk offset (percentages & rotation)
  rawX: number;
  rawY: number;
  rawRotate: number;
}

export const CLARITY_ARTIFACTS: ClarityArtifact[] = [
  {
    id: "email",
    type: "Email",
    title: "Re: Shipment #4109 delay",
    meta: "Ops Desk · 09:14",
    snippet: "Carrier rescheduled pallet arrival by 24h; client requested credit review.",
    extractedKey: "Reference",
    extractedValue: "Shipment #4109",
    relationTag: "Linked to INV-2088",
    status: "blue",
    rawX: -34,
    rawY: -18,
    rawRotate: -7,
  },
  {
    id: "pdf",
    type: "PDF Invoice",
    title: "INV-2088 · Regional Freight",
    meta: "2 pages · Scanned PDF",
    snippet: "Subtotal $550.00 · Tax $0.00 · PO reference field left blank.",
    extractedKey: "Exception",
    extractedValue: "Missing PO & tax check",
    relationTag: "Matches Shipment #4109",
    status: "amber",
    rawX: 28,
    rawY: -22,
    rawRotate: 6,
  },
  {
    id: "sheet",
    type: "Spreadsheet",
    title: "Q4_Freight_Ledger.xlsx",
    meta: "Tab: Approved POs",
    snippet: "Open credit ceiling $600.00 · Vendor active · Variance pending.",
    extractedKey: "Threshold",
    extractedValue: "$600.00 credit cap",
    relationTag: "Validates amount band",
    status: "blue",
    rawX: -4,
    rawY: 6,
    rawRotate: 2.5,
  },
  {
    id: "call",
    type: "Call Note",
    title: "Customer check-in · 04:12",
    meta: "Recorded note · Summary",
    snippet: "Account lead prioritized replacement delivery over invoice discount.",
    extractedKey: "Intent",
    extractedValue: "Priority reshipment",
    relationTag: "Shapes decision brief",
    status: "green",
    rawX: -28,
    rawY: 26,
    rawRotate: -4.5,
  },
  {
    id: "policy",
    type: "Policy Doc",
    title: "SLA Handbook §4.2",
    meta: "Version 2026.3 · Internal",
    snippet: "Adjustments above $250 require manager sign-off with attached ticket.",
    extractedKey: "Policy Rule",
    extractedValue: "Human sign-off > $250",
    relationTag: "Triggers approval gate",
    status: "green",
    rawX: 30,
    rawY: 22,
    rawRotate: 5.5,
  },
];

export const CLARITY_OUTCOMES = [
  {
    id: "tool-call",
    kind: "Draft tool call",
    title: "Prepare ERP adjustment & reship draft",
    detail: "Links Shipment #4109 and ledger PO check. Held in draft state until approved.",
    badge: "Scoped API",
    tone: "blue" as const,
  },
  {
    id: "decision-brief",
    kind: "Decision brief",
    title: "One-page summary with inline citations",
    detail: "Combines delay cause, $550.00 invoice exception, and SLA §4.2 rule for quick reading.",
    badge: "Grounded",
    tone: "blue" as const,
  },
  {
    id: "human-approval",
    kind: "Human approval gate",
    title: "Operations manager reviews & signs off",
    detail: "Exceeds $250 threshold — one click to approve, edit, or route back with an audit trail.",
    badge: "Approve / Return",
    tone: "green" as const,
  },
] as const;

export const CH04_COPY = {
  eyebrow: "04 · Intelligence in context",
  heading: "Intelligence in context.",
  lead: "Explore how AI adapts differently to regulated industries and everyday business functions.",
  honestyNote:
    "Illustrative scenarios showing how systems are framed — not deployed client projects or measured results.",
} as const;
