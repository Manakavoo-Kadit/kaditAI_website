/**
 * Distinct Industry (3) and Business Function (2) scenarios for Homepage Chapter 04.
 * Aligned strictly to KADIT's real capabilities.
 * Zero clinical diagnosis claims, zero fabricated clients, zero fake metrics.
 */

export type ScenarioGroup = "industry" | "function";

export type ScenarioVisualId =
  | "healthcare"
  | "logistics"
  | "financial"
  | "knowledge"
  | "customer";

export interface ContextScenario {
  id: ScenarioVisualId;
  group: ScenarioGroup;
  label: string;
  sublabel: string;
  title: string;
  problem: string;
  aiIntervention: string;
  humanInvolvement: string;
  expectedOutcome: string;
  caseStudySlug: string;
  actionAnchor: string;
  actionLabel: string;
  accent: "blue" | "green" | "amber";
}

export const INDUSTRY_SCENARIOS: ContextScenario[] = [
  {
    id: "healthcare",
    group: "industry",
    label: "Healthcare",
    sublabel: "Administrative Intake",
    title: "Structured referral packets before scheduling",
    problem:
      "Referral PDFs, faxes, and coordinator notes arrive in inconsistent formats, making missing paperwork hard to spot before intake.",
    aiIntervention:
      "Extracts non-clinical administrative fields, checks completeness against intake checklists, and highlights missing attachments.",
    humanInvolvement:
      "Care coordinators review every flagged exception and confirm patient scheduling decisions — AI makes no clinical assessments.",
    expectedOutcome:
      "Less repetitive re-keying, cleaner intake queues, and clearer handoffs across scheduling teams.",
    caseStudySlug: "human-supervised-document-triage",
    actionAnchor: "document",
    actionLabel: "Document intelligence",
    accent: "blue",
  },
  {
    id: "logistics",
    group: "industry",
    label: "Logistics",
    sublabel: "Exception Coordination",
    title: "Faster exception triage across lanes and carriers",
    problem:
      "Shipment delays, carrier emails, and freight invoices surface in separate systems, leaving dispatchers chasing status updates.",
    aiIntervention:
      "Matches delay notices to shipment IDs, validates invoice references against purchase orders, and drafts structured exception briefs.",
    humanInvolvement:
      "Operations specialists approve route changes, customer notices, or invoice credits before any external update is sent.",
    expectedOutcome:
      "Calmer exception queues, earlier visibility into stalled shipments, and documented approval history.",
    caseStudySlug: "multi-agent-service-operations",
    actionAnchor: "agent",
    actionLabel: "Agent workflow",
    accent: "amber",
  },
  {
    id: "financial",
    group: "industry",
    label: "Financial Services",
    sublabel: "Document & Policy Review",
    title: "Traceable policy checks for operations teams",
    problem:
      "Analysts cross-check onboarding documents, internal rules, and transaction memos by hand across long PDFs and policy portals.",
    aiIntervention:
      "Retrieves relevant rule clauses within access boundaries, aligns extracted fields side by side, and surfaces rule mismatches.",
    humanInvolvement:
      "Authorized reviewers hold sole sign-off authority for decisions, exceptions, and client communications with full source links.",
    expectedOutcome:
      "Inspectable audit trails, consistent checklist reviews, and lower manual search friction.",
    caseStudySlug: "enterprise-knowledge-grounding",
    actionAnchor: "knowledge",
    actionLabel: "Knowledge assistant",
    accent: "green",
  },
];

export const FUNCTION_SCENARIOS: ContextScenario[] = [
  {
    id: "knowledge",
    group: "function",
    label: "Enterprise Knowledge",
    sublabel: "Cross-Team Search",
    title: "Permission-aware answers linked to source lines",
    problem:
      "Critical procedures live across wikis, handbooks, and shared drives — people interrupt teammates just to verify which version is current.",
    aiIntervention:
      "Searches approved repositories respecting existing user permissions, synthesizes direct answers, and attaches inline source citations.",
    humanInvolvement:
      "Subject-matter owners govern source freshness and review unanswered questions to close documentation gaps.",
    expectedOutcome:
      "Faster onboarding, grounded everyday answers, and fewer outdated copies circulating across teams.",
    caseStudySlug: "enterprise-knowledge-grounding",
    actionAnchor: "knowledge",
    actionLabel: "Knowledge assistant",
    accent: "blue",
  },
  {
    id: "customer",
    group: "function",
    label: "Customer Experience",
    sublabel: "Guided Service",
    title: "Routine resolution paired with warm human escalation",
    problem:
      "Service teams repeat the same policy and order lookups while urgent or nuanced customers wait in the same flat queue.",
    aiIntervention:
      "Gathers order context, policy terms, and conversation summaries in parallel, preparing clear options or draft responses.",
    humanInvolvement:
      "Human specialists take over sensitive, disputed, or high-impact conversations immediately with structured context attached.",
    expectedOutcome:
      "More attentive support for delicate situations and consistent, grounded replies on everyday questions.",
    caseStudySlug: "multi-agent-service-operations",
    actionAnchor: "conversation",
    actionLabel: "Conversation flow",
    accent: "green",
  },
];

export const ALL_SCENARIOS: ContextScenario[] = [
  ...INDUSTRY_SCENARIOS,
  ...FUNCTION_SCENARIOS,
];
