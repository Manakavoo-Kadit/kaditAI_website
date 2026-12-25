/**
 * Pure deterministic local sample datasets for all five Interactive simulations.
 * ZERO live AI APIs, ZERO backend calls, ZERO real customer data.
 */

/* -------------------------------------------------------------------------- */
/* 1. Knowledge Assistant (Sample Leave Policy)                               */
/* -------------------------------------------------------------------------- */
export interface PolicyPassage {
  id: string;
  section: string;
  text: string;
}

export interface KnowledgeQA {
  id: string;
  question: string;
  answer: string;
  sourceId: string;
  limitation: string;
}

export const SAMPLE_POLICY_PASSAGES: PolicyPassage[] = [
  {
    id: "annual-leave",
    section: "Section 2.1 — Annual Leave",
    text: "Full-time employees in the sample organization accrue 20 days of paid annual leave per calendar year, prorated monthly from the start date. Up to 5 unused days may carry over into the following year if approved by a line manager before December 15.",
  },
  {
    id: "sick-leave",
    section: "Section 2.2 — Sick & Wellness Leave",
    text: "Employees are entitled to 10 paid sick days per year for personal illness or medical appointments. Absences exceeding 3 consecutive working days require a brief confirmation note uploaded to the HR portal upon return.",
  },
  {
    id: "remote-request",
    section: "Section 2.4 — Request Procedure",
    text: "Planned leave requests should be submitted at least 10 business days in advance through the internal leave calendar. Requests are routed to the direct manager for review and confirmation within 2 business days.",
  },
];

export const KNOWLEDGE_QUESTIONS: KnowledgeQA[] = [
  {
    id: "q-annual",
    question: "What is the sample company’s leave policy?",
    answer:
      "In the sample policy, full-time employees accrue 20 paid annual leave days per year (prorated monthly). Up to 5 unused days can carry over if approved before December 15.",
    sourceId: "annual-leave",
    limitation:
      "Simulated lookup over 3 sample excerpts only. Does not reflect jurisdictional statutory rules, part-time schedules, or KADIT’s own internal HR policies.",
  },
  {
    id: "q-sick",
    question: "When is documentation required for sick leave?",
    answer:
      "The sample policy provides 10 paid sick days annually. A brief confirmation note is requested only when an absence exceeds 3 consecutive working days.",
    sourceId: "sick-leave",
    limitation:
      "Based solely on predefined sample text. Actual medical privacy rules vary by region and require HR review.",
  },
  {
    id: "q-notice",
    question: "How far in advance should planned leave be requested?",
    answer:
      "Planned leave should be submitted at least 10 business days ahead via the internal leave calendar, with manager review expected within 2 business days.",
    sourceId: "remote-request",
    limitation:
      "Predefined demonstration response; emergency or exceptional leave workflows are not included in this sample.",
  },
];

/* -------------------------------------------------------------------------- */
/* 2. Document Intelligence (Sample Invoices w/ Bounding Coordinates)         */
/* -------------------------------------------------------------------------- */
export interface InvoiceField {
  id: string;
  label: string;
  value: string;
  status: "verified" | "flagged";
  note?: string;
  /** Percentage bounding box over the vector invoice sheet */
  box: { top: number; left: number; width: number; height: number };
}

export interface SampleInvoice {
  id: string;
  title: string;
  vendor: string;
  invoiceNo: string;
  date: string;
  dueDate: string;
  lineItems: { description: string; qty: number; unit: string; amount: string }[];
  subtotal: string;
  taxLabel: string;
  taxAmount: string;
  total: string;
  fields: InvoiceField[];
  reviewSummary: string;
}

export const SAMPLE_INVOICES: SampleInvoice[] = [
  {
    id: "inv-clean",
    title: "Sample Invoice #INV-2041 (Tax Mismatch Flag)",
    vendor: "Northwind Paper Supplies (Sample)",
    invoiceNo: "INV-2041",
    date: "2026-11-12",
    dueDate: "2026-12-12",
    lineItems: [
      { description: "Architectural Paper Stock (Box)", qty: 4, unit: "$120.00", amount: "$480.00" },
      { description: "Bindery & Proofing Service", qty: 1, unit: "$320.00", amount: "$320.00" },
    ],
    subtotal: "$800.00",
    taxLabel: "Tax (10% stated)",
    taxAmount: "$96.00",
    total: "$896.00",
    reviewSummary:
      "Review flag: Stated 10% tax on $800.00 should equal $80.00, but invoice shows $96.00 (12%). Held for human validation.",
    fields: [
      {
        id: "f-vendor",
        label: "Vendor Name",
        value: "Northwind Paper Supplies (Sample)",
        status: "verified",
        box: { top: 8, left: 6, width: 52, height: 10 },
      },
      {
        id: "f-number",
        label: "Invoice Number",
        value: "INV-2041",
        status: "verified",
        box: { top: 8, left: 66, width: 28, height: 8 },
      },
      {
        id: "f-date",
        label: "Issue / Due Date",
        value: "2026-11-12 → 2026-12-12",
        status: "verified",
        box: { top: 20, left: 66, width: 28, height: 11 },
      },
      {
        id: "f-subtotal",
        label: "Subtotal",
        value: "$800.00",
        status: "verified",
        box: { top: 68, left: 60, width: 34, height: 7 },
      },
      {
        id: "f-tax",
        label: "Tax Amount",
        value: "$96.00 (Expected $80.00)",
        status: "flagged",
        note: "Mismatch: 10% of $800.00 = $80.00, not $96.00.",
        box: { top: 76, left: 60, width: 34, height: 7 },
      },
      {
        id: "f-total",
        label: "Total Payable",
        value: "$896.00",
        status: "flagged",
        note: "Dependent on tax validation prior to approval.",
        box: { top: 85, left: 60, width: 34, height: 8 },
      },
    ],
  },
  {
    id: "inv-missing",
    title: "Sample Invoice #INV-2088 (Missing PO Flag)",
    vendor: "Helios Freight Sample Co.",
    invoiceNo: "INV-2088",
    date: "2026-11-28",
    dueDate: "PO Required",
    lineItems: [
      { description: "Regional Pallet Delivery", qty: 2, unit: "$240.00", amount: "$480.00" },
      { description: "Handling Fee", qty: 1, unit: "$70.00", amount: "$70.00" },
    ],
    subtotal: "$550.00",
    taxLabel: "Tax (0% exempt)",
    taxAmount: "$0.00",
    total: "$550.00",
    reviewSummary:
      "Review flag: Due date is replaced by 'PO Required' and no Purchase Order reference was detected.",
    fields: [
      {
        id: "m-vendor",
        label: "Vendor Name",
        value: "Helios Freight Sample Co.",
        status: "verified",
        box: { top: 8, left: 6, width: 52, height: 10 },
      },
      {
        id: "m-number",
        label: "Invoice Number",
        value: "INV-2088",
        status: "verified",
        box: { top: 8, left: 66, width: 28, height: 8 },
      },
      {
        id: "m-due",
        label: "Due Date / PO",
        value: "Missing PO reference",
        status: "flagged",
        note: "Rule check: Invoices over $500 require a PO number.",
        box: { top: 20, left: 66, width: 28, height: 11 },
      },
      {
        id: "m-total",
        label: "Total Payable",
        value: "$550.00",
        status: "verified",
        box: { top: 85, left: 60, width: 34, height: 8 },
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* 3. Agent Workflow (Simulated Human-in-the-Loop Approval)                   */
/* -------------------------------------------------------------------------- */
export interface AgentStep {
  id: string;
  label: string;
  shortRole: string;
  detail: string;
  output: string;
}

export const AGENT_WORKFLOW_STEPS: AgentStep[] = [
  {
    id: "request",
    label: "Incoming Request",
    shortRole: "INPUT",
    detail:
      "Sample email received: “Order #4829 arrived with one damaged item. Can we arrange a replacement or partial refund?”",
    output: "Channel: Support inbox • Priority: Standard",
  },
  {
    id: "classify",
    label: "Classify Intent",
    shortRole: "ANALYSIS",
    detail:
      "Categorizes request using predefined rules matching order damage keywords and order reference format.",
    output: "Category: Damaged delivery • Order ID: #4829",
  },
  {
    id: "policy",
    label: "Policy Check",
    shortRole: "TOOL LOOKUP",
    detail:
      "Queries sample order record: value $140, delivered 2 days ago (inside 14-day return window).",
    output: "Eligible: Replacement or $140 credit draft",
  },
  {
    id: "draft",
    label: "Draft Action",
    shortRole: "SIMULATED TOOL",
    detail:
      "Prepares proposed replacement order #4829-R and customer reply email without sending or mutating external systems.",
    output: "Status: Awaiting human approval",
  },
];

/* -------------------------------------------------------------------------- */
/* 4. Conversation Assistant (Branching Predefined Dialogue)                  */
/* -------------------------------------------------------------------------- */
export interface ConversationChoice {
  label: string;
  nextNodeId: string;
}

export interface ConversationNode {
  id: string;
  speaker: "assistant" | "system";
  text: string;
  outcome?: "resolved" | "escalated";
  handoffSummary?: string;
  choices: ConversationChoice[];
}

export const CONVERSATION_NODES: Record<string, ConversationNode> = {
  start: {
    id: "start",
    speaker: "assistant",
    text: "Hello — this is a guided conversation simulation. What type of customer enquiry would you like to explore?",
    choices: [
      { label: "Check delivery timeline options", nextNodeId: "delivery" },
      { label: "Ask about billing discrepancy", nextNodeId: "billing" },
      { label: "Request policy exception / sensitive issue", nextNodeId: "escalate" },
    ],
  },
  delivery: {
    id: "delivery",
    speaker: "assistant",
    text: "Standard sample shipments arrive in 3–5 business days; express options arrive in 1–2 business days. Would the customer like to track an order or change delivery speed?",
    choices: [
      { label: "Share standard tracking guidance", nextNodeId: "resolved-delivery" },
      { label: "Order appears lost in transit", nextNodeId: "escalate" },
    ],
  },
  billing: {
    id: "billing",
    speaker: "assistant",
    text: "For sample billing enquiries, the assistant summarizes invoice line items and checks common causes (tax rate, prorated dates). Does this resolve the question?",
    choices: [
      { label: "Yes — show sample explanation", nextNodeId: "resolved-billing" },
      { label: "No — dispute amount / refund needed", nextNodeId: "escalate" },
    ],
  },
  "resolved-delivery": {
    id: "resolved-delivery",
    speaker: "assistant",
    text: "Suggested answer prepared: Provide the sample tracking link and expected window (3–5 business days). No escalation needed for routine status questions.",
    outcome: "resolved",
    choices: [],
  },
  "resolved-billing": {
    id: "resolved-billing",
    speaker: "assistant",
    text: "Suggested answer prepared: Explain the sample line-item breakdown and invite confirmation. Keep billing adjustments restricted to human staff.",
    outcome: "resolved",
    choices: [],
  },
  escalate: {
    id: "escalate",
    speaker: "system",
    text: "Escalated to human specialist (simulated). Consequential, disputed, or sensitive requests are routed to a person with a structured summary attached.",
    outcome: "escalated",
    handoffSummary:
      "Reason: Exception / dispute / missing shipment • Context captured: User selection path • External action taken: None (simulation only).",
    choices: [],
  },
};

/* -------------------------------------------------------------------------- */
/* 5. Decision Intelligence (Local Sample Sales Dataset)                      */
/* -------------------------------------------------------------------------- */
export interface SalesRecord {
  period: "Q1" | "Q2" | "Q3" | "Q4";
  category: "Advisory" | "Engineering" | "Automation";
  revenueK: number; // Sample illustrative units ($k)
  targetK: number;
  enquiries: number;
}

export const SAMPLE_SALES_DATA: SalesRecord[] = [
  { period: "Q1", category: "Advisory", revenueK: 82, targetK: 80, enquiries: 24 },
  { period: "Q1", category: "Engineering", revenueK: 140, targetK: 130, enquiries: 19 },
  { period: "Q1", category: "Automation", revenueK: 64, targetK: 75, enquiries: 16 },
  { period: "Q2", category: "Advisory", revenueK: 91, targetK: 85, enquiries: 29 },
  { period: "Q2", category: "Engineering", revenueK: 158, targetK: 145, enquiries: 23 },
  { period: "Q2", category: "Automation", revenueK: 79, targetK: 80, enquiries: 21 },
  { period: "Q3", category: "Advisory", revenueK: 88, targetK: 90, enquiries: 25 },
  { period: "Q3", category: "Engineering", revenueK: 172, targetK: 155, enquiries: 27 },
  { period: "Q3", category: "Automation", revenueK: 96, targetK: 85, enquiries: 26 },
  { period: "Q4", category: "Advisory", revenueK: 104, targetK: 95, enquiries: 31 },
  { period: "Q4", category: "Engineering", revenueK: 186, targetK: 170, enquiries: 29 },
  { period: "Q4", category: "Automation", revenueK: 112, targetK: 95, enquiries: 30 },
];

export function computeDecisionSummary(
  periodFilter: "ALL" | SalesRecord["period"],
  categoryFilter: "ALL" | SalesRecord["category"]
) {
  const rows = SAMPLE_SALES_DATA.filter(
    (r) =>
      (periodFilter === "ALL" || r.period === periodFilter) &&
      (categoryFilter === "ALL" || r.category === categoryFilter)
  );

  const totalRevenue = rows.reduce((sum, r) => sum + r.revenueK, 0);
  const totalTarget = rows.reduce((sum, r) => sum + r.targetK, 0);
  const totalEnquiries = rows.reduce((sum, r) => sum + r.enquiries, 0);
  const variancePct =
    totalTarget > 0 ? Math.round(((totalRevenue - totalTarget) / totalTarget) * 100) : 0;

  const byPeriod = (["Q1", "Q2", "Q3", "Q4"] as const)
    .filter((p) => periodFilter === "ALL" || p === periodFilter)
    .map((period) => {
      const slice = rows.filter((r) => r.period === period);
      return {
        period,
        revenueK: slice.reduce((s, r) => s + r.revenueK, 0),
        targetK: slice.reduce((s, r) => s + r.targetK, 0),
      };
    });

  // Deterministic rule-based observations (NOT AI generated!)
  const observations: string[] = [];
  if (variancePct >= 5) {
    observations.push(
      `Sample total exceeds the illustrative target by ${variancePct}% across the selected slice.`
    );
  } else if (variancePct <= -5) {
    observations.push(
      `Sample total trails the illustrative target by ${Math.abs(variancePct)}% — warrants review.`
    );
  } else {
    observations.push(
      `Sample total tracks closely within ±4% of the illustrative target (${variancePct >= 0 ? "+" : ""}${variancePct}%).`
    );
  }

  const belowTarget = rows.filter((r) => r.revenueK < r.targetK);
  if (belowTarget.length > 0) {
    observations.push(
      `${belowTarget.length} period/category segment(s) fell below target (e.g., ${belowTarget[0].period} ${belowTarget[0].category}).`
    );
  } else {
    observations.push("All visible sample segments met or exceeded their illustrative targets.");
  }

  const topSegment = [...rows].sort((a, b) => b.revenueK - a.revenueK)[0];
  if (topSegment) {
    observations.push(
      `Highest sample output in selection: ${topSegment.period} ${topSegment.category} (${topSegment.revenueK}k illustrative units).`
    );
  }

  return { rows, byPeriod, totalRevenue, totalTarget, totalEnquiries, variancePct, observations };
}
