/**
 * Illustrative engineering case-study blueprints.
 * NOTE: Clearly labelled as "Illustrative study" — NO fabricated client names,
 * NO invented customer logos, and NO unverified performance metrics.
 */

export type CaseStudyVisualType =
  | "agent-mesh"
  | "knowledge-grounding"
  | "document-pipeline"
  | "decision-synthesis";

export interface CaseStudy {
  slug: string;
  index: string;
  discipline: string;
  title: string;
  subtitle: string;
  context: string;
  visualType: CaseStudyVisualType;
  challenge: string[];
  approach: { phase: string; title: string; detail: string }[];
  architectureNodes: {
    id: string;
    label: string;
    role: string;
    layer: "input" | "core" | "check" | "outcome";
  }[];
  humanOversight: string[];
  expectedOutcomes: string[];
  capabilitiesUsed: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "multi-agent-service-operations",
    index: "01",
    discipline: "Agentic AI • Orchestration",
    title: "Multi-agent customer operations with human sign-off",
    subtitle:
      "Designing a calm, auditable orchestration layer that investigates requests in parallel and pauses for human approval before taking action.",
    context: "Illustrative study — Service operations blueprint",
    visualType: "agent-mesh",
    challenge: [
      "Support and operations teams frequently stitch together answers across order systems, policy PDFs, billing logs, and prior ticket threads.",
      "Blind automation risks incorrect refunds or tone-deaf responses on sensitive cases. Teams need parallel investigation speed without sacrificing human accountability.",
    ],
    approach: [
      {
        phase: "01",
        title: "Decompose intent before invoking tools",
        detail:
          "An intake router classifies urgency, sentiment, and entity references, separating routine lookups from consequential policy decisions.",
      },
      {
        phase: "02",
        title: "Run parallel grounded checks",
        detail:
          "Independent read-only lookups — account history, return policy retrieval, and anomaly checks — execute concurrently to assemble one clear evidence brief.",
      },
      {
        phase: "03",
        title: "Gate consequential actions behind people",
        detail:
          "Credits, replacements, or sensitive escalations stop cleanly at a reviewer card with proposed reply, cited policy rule, and one-click override.",
      },
      {
        phase: "04",
        title: "Capture an auditable decision trail",
        detail:
          "Every tool output, draft revision, and human decision is logged structurally so teams can refine rules calmly over time.",
      },
    ],
    architectureNodes: [
      { id: "in", label: "Customer Request", role: "Email / Portal", layer: "input" },
      { id: "plan", label: "Intent Router", role: "Decompose & classify", layer: "core" },
      { id: "crm", label: "Order & Policy Tools", role: "Parallel lookups", layer: "check" },
      { id: "human", label: "Human Gate", role: "Approve / Adjust", layer: "outcome" },
    ],
    humanOversight: [
      "No financial credit or external message executes automatically without policy threshold approval.",
      "Frustrated, ambiguous, or disputed enquiries route straight to senior specialists with full context attached.",
      "Clear fallback controls keep operations running smoothly even when a tool times out.",
    ],
    expectedOutcomes: [
      "Less manual tab-switching when preparing customer resolutions.",
      "Consistent policy alignment across distributed support teams.",
      "Full visibility into why a proposed action was drafted before anything reaches a customer.",
    ],
    capabilitiesUsed: ["Agentic AI", "Intelligent automation", "Generative AI"],
  },
  {
    slug: "enterprise-knowledge-grounding",
    index: "02",
    discipline: "Generative AI • Retrieval",
    title: "Grounded enterprise knowledge without the guesswork",
    subtitle:
      "Turning scattered handbooks, technical SOPs, and internal memos into a calm, citation-backed workspace people can actually trust.",
    context: "Illustrative study — Internal knowledge blueprint",
    visualType: "knowledge-grounding",
    challenge: [
      "Critical institutional knowledge hides across shared drives, wikis, PDF manuals, and messaging threads — causing repeated questions and outdated answers.",
      "Off-the-shelf chat tools answer fluently even when evidence is missing. In real organizations, trust depends on showing the exact source line.",
    ],
    approach: [
      {
        phase: "01",
        title: "Audit source ownership & freshness",
        detail:
          "Separate authoritative living policies from superseded drafts so retrieval indexes reflect only reviewed material.",
      },
      {
        phase: "02",
        title: "Respect existing access boundaries",
        detail:
          "Filter retrieved passages using document-level permissions so people see only the guidance they are authorized to read.",
      },
      {
        phase: "03",
        title: "Pair every answer with inline citations",
        detail:
          "Synthesize short, plain-language responses alongside highlighted source excerpts and explicit refusal when the corpus lacks evidence.",
      },
      {
        phase: "04",
        title: "Evaluate with real team questions",
        detail:
          "Maintain a curated review set testing citation accuracy, stale-document handling, and graceful 'I don’t know' behavior.",
      },
    ],
    architectureNodes: [
      { id: "src", label: "Approved Sources", role: "Docs & SOPs", layer: "input" },
      { id: "idx", label: "Access-Aware Index", role: "Chunk & permission", layer: "core" },
      { id: "cite", label: "Grounded Synthesis", role: "Answer + exact lines", layer: "check" },
      { id: "rev", label: "Team Review", role: "Verify & feedback", layer: "outcome" },
    ],
    humanOversight: [
      "Answers explicitly refuse speculation when supporting documents are absent or contradictory.",
      "Content owners receive quiet signals highlighting outdated or ambiguous policies.",
      "Every citation jumps directly to the original paragraph for fast verification.",
    ],
    expectedOutcomes: [
      "Faster onboarding and calmer daily lookup across operational teams.",
      "Clearer accountability around which policy version is canonical.",
      "Higher confidence in AI-assisted answers through transparent sourcing.",
    ],
    capabilitiesUsed: ["Generative AI", "Document intelligence", "Multimodal AI"],
  },
  {
    slug: "human-supervised-document-triage",
    index: "03",
    discipline: "Document Intelligence • Validation",
    title: "Exception-first invoice and document triage",
    subtitle:
      "Extracting structure from messy PDFs and forms while focusing human reviewers strictly on discrepancies, missing fields, and judgment calls.",
    context: "Illustrative study — Finance & operations blueprint",
    visualType: "document-pipeline",
    challenge: [
      "Accounts payable and compliance teams spend hours re-keying routine fields while risking missed tax mismatches, duplicate invoices, or missing purchase orders.",
      "Replacing people entirely is brittle; formats change constantly. The strongest pattern pairs structured extraction with clear visual review flags.",
    ],
    approach: [
      {
        phase: "01",
        title: "Normalize incoming document streams",
        detail:
          "Classify invoices, receipts, forms, and supporting schedules regardless of vendor layout or scan quality.",
      },
      {
        phase: "02",
        title: "Link every field to its visual region",
        detail:
          "Store normalized bounding coordinates alongside extracted values so reviewers verify source text at a single glance.",
      },
      {
        phase: "03",
        title: "Run deterministic validation rules",
        detail:
          "Cross-check subtotal arithmetic, tax rates, PO references, and duplicate invoice hashes outside the language model.",
      },
      {
        phase: "04",
        title: "Route exceptions cleanly to reviewers",
        detail:
          "Auto-prepare clean records for sign-off while surfacing amber flags explaining exactly which rule triggered attention.",
      },
    ],
    architectureNodes: [
      { id: "doc", label: "Incoming PDF", role: "Invoice / Form", layer: "input" },
      { id: "ext", label: "Field Extraction", role: "Values + coordinates", layer: "core" },
      { id: "val", label: "Rule Validation", role: "Math & PO checks", layer: "check" },
      { id: "app", label: "Exception Queue", role: "Human confirmation", layer: "outcome" },
    ],
    humanOversight: [
      "Arithmetic and policy rules execute deterministically rather than relying on probabilistic guesses.",
      "Missing PO references or tax mismatches pause records inside an uncluttered visual review queue.",
      "Approved structured payloads export only after reviewer confirmation.",
    ],
    expectedOutcomes: [
      "Reduced repetitive manual transcription across routine documents.",
      "Earlier visibility into billing discrepancies before approval deadlines.",
      "Cleaner audit trails linking structured entries back to original pages.",
    ],
    capabilitiesUsed: ["Document intelligence", "Computer vision", "Intelligent automation"],
  },
  {
    slug: "executive-decision-intelligence",
    index: "04",
    discipline: "Data Intelligence • Analytics",
    title: "Calm decision intelligence across fragmented systems",
    subtitle:
      "Replacing noisy dashboard sprawl with unified signals, transparent trend checks, and concise narrative context tailored to human meetings.",
    context: "Illustrative study — Operations & leadership blueprint",
    visualType: "decision-synthesis",
    challenge: [
      "Leadership teams often have dozens of charts spread across CRM, finance, and operations tools — yet still struggle to answer what changed this week and why.",
      "Generated summaries without transparent calculations erode trust. Effective decision interfaces anchor every observation to inspectable numbers.",
    ],
    approach: [
      {
        phase: "01",
        title: "Harmonize core operational definitions",
        detail:
          "Align revenue, backlog, turnaround, and variance definitions across teams before layering conversational or analytical tools.",
      },
      {
        phase: "02",
        title: "Detect meaningful shifts deterministically",
        detail:
          "Use clear statistical thresholds and period-over-period comparisons to highlight segments drifting outside expected bands.",
      },
      {
        phase: "03",
        title: "Surface plain-language context",
        detail:
          "Translate validated changes into short briefing notes linking directly to underlying slices and supporting records.",
      },
      {
        phase: "04",
        title: "Fit naturally into human review cadences",
        detail:
          "Design serene weekly briefings and drill-down views focused on the few decisions that genuinely require discussion.",
      },
    ],
    architectureNodes: [
      { id: "data", label: "Connected Systems", role: "CRM / ERP / Ops", layer: "input" },
      { id: "norm", label: "Metric Layer", role: "Shared definitions", layer: "core" },
      { id: "sig", label: "Signal Checks", role: "Trends & anomalies", layer: "check" },
      { id: "brief", label: "Human Briefing", role: "Inspectable notes", layer: "outcome" },
    ],
    humanOversight: [
      "Every narrative note traces directly back to transparent formulas and inspectable underlying rows.",
      "Anomalies prompt investigation rather than automated strategic changes.",
      "Access controls keep sensitive departmental figures scoped to authorized roles.",
    ],
    expectedOutcomes: [
      "Shorter meeting prep with fewer conflicting spreadsheet versions.",
      "Clearer shared focus on emerging operational bottlenecks.",
      "Greater trust in analytical briefings through explainable calculations.",
    ],
    capabilitiesUsed: ["Data intelligence", "Machine learning", "Generative AI"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
