/**
 * Deep illustrative engineering case-study blueprints.
 * Each study uses one of 4 reusable personalized editorial layout styles:
 *   "timeline" | "monograph" | "blueprint" | "brief"
 * NOTE: Strictly illustrative — NO fabricated client names, logos, or metrics.
 */

export type CaseStudyVisualType =
  | "agent-mesh"
  | "knowledge-grounding"
  | "document-pipeline"
  | "decision-synthesis";

export type CaseStudyLayoutStyle =
  | "timeline"
  | "monograph"
  | "blueprint"
  | "brief";

export interface CaseStudy {
  slug: string;
  index: string;
  discipline: string;
  layoutStyle: CaseStudyLayoutStyle;
  layoutLabel: string;
  title: string;
  subtitle: string;
  context: string;
  visualType: CaseStudyVisualType;
  challenge: string[];
  existingWorkflow: string[];
  dataFlow: { stage: string; detail: string }[];
  approach: { phase: string; title: string; detail: string }[];
  architectureNodes: {
    id: string;
    label: string;
    role: string;
    layer: "input" | "core" | "check" | "outcome";
  }[];
  aiScope: string[];
  humanOversight: string[];
  failureHandling: string[];
  privacyControls: string[];
  evaluationDimensions: string[];
  rolloutPhases: { step: string; title: string; focus: string }[];
  tradeOffs: { chose: string; avoided: string; why: string }[];
  expectedOutcomes: string[];
  capabilitiesUsed: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "multi-agent-service-operations",
    index: "01",
    discipline: "Agentic AI · Orchestration",
    layoutStyle: "timeline",
    layoutLabel: "Timeline",
    title: "Multi-agent customer operations with human sign-off",
    subtitle:
      "An auditable orchestration timeline that runs read-only checks in parallel and pauses cleanly behind people before taking action.",
    context: "Illustrative study — Service operations blueprint",
    visualType: "agent-mesh",
    challenge: [
      "Support and operations teams frequently stitch together answers across order systems, policy PDFs, billing logs, and prior ticket threads.",
      "Blind automation risks incorrect refunds or tone-deaf responses on sensitive cases. Teams need parallel investigation speed without sacrificing human accountability.",
    ],
    existingWorkflow: [
      "Agent reads incoming email or ticket manually and identifies order ID.",
      "Opens CRM, carrier tracker, and policy wiki in separate browser tabs.",
      "Checks credit eligibility thresholds and drafts reply from memory.",
      "Escalates ambiguous cases via chat with incomplete summary notes.",
    ],
    dataFlow: [
      { stage: "Intake", detail: "Sanitized message text + ticket metadata enter the router." },
      { stage: "Parallel reads", detail: "Read-only API calls pull order status, SLA terms, and history." },
      { stage: "Draft synthesis", detail: "Evidence bundle forms a proposed response and action card." },
      { stage: "Approval gate", detail: "Human reviewer approves, edits, or redirects with audit log." },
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
    aiScope: [
      "Classify request type, urgency, and missing entity references.",
      "Call read-only order, carrier, and policy retrieval endpoints.",
      "Draft a concise, cited reply and structured action summary.",
    ],
    humanOversight: [
      "No financial credit or external message executes automatically without policy threshold approval.",
      "Frustrated, ambiguous, or disputed enquiries route straight to senior specialists with full context attached.",
      "One-click edit and override preserved on every queued recommendation.",
    ],
    failureHandling: [
      "Timeout or API outage degrades gracefully to a normal ticket with partial context attached.",
      "Low-confidence classifications skip drafting and route directly to the manual queue.",
      "Schema validation catches malformed tool arguments before any external call.",
    ],
    privacyControls: [
      "Scoped API credentials limited strictly to read-only lookups during investigation.",
      "Minimum necessary ticket fields passed into model context with retention boundaries.",
      "Audit logs store references and decisions without exposing raw credentials.",
    ],
    evaluationDimensions: [
      "Task completion",
      "Tool selection accuracy",
      "Groundedness to policy",
      "Escalation recall",
      "Latency budget",
      "Regression suite",
    ],
    rolloutPhases: [
      { step: "01", title: "Shadow baseline", focus: "Log drafts alongside human replies without surfacing to customers." },
      { step: "02", title: "Assisted pilot", focus: "Enable reviewer cards for one low-risk queue with daily QA." },
      { step: "03", title: "Supervised scale", focus: "Expand across queues while retaining threshold approval gates." },
    ],
    tradeOffs: [
      {
        chose: "Read-only parallel lookups + human sign-off",
        avoided: "Fully autonomous refund execution",
        why: "Financial and reputational cost of a wrong automated credit outweighs milliseconds saved.",
      },
      {
        chose: "Explicit intent router + bounded tools",
        avoided: "Open-ended unconstrained agent loops",
        why: "Predictable latency, clearer evaluation, and far easier root-cause debugging.",
      },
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
    discipline: "Generative AI · Retrieval",
    layoutStyle: "monograph",
    layoutLabel: "Monograph",
    title: "Grounded enterprise knowledge without the guesswork",
    subtitle:
      "A calm research-monograph blueprint showing how scattered handbooks and SOPs become a permission-scoped, citation-backed workspace.",
    context: "Illustrative study — Internal knowledge blueprint",
    visualType: "knowledge-grounding",
    challenge: [
      "Critical institutional knowledge hides across shared drives, wikis, PDF manuals, and messaging threads — causing repeated questions and outdated answers.",
      "Off-the-shelf chat tools answer fluently even when evidence is missing. In real organizations, trust depends on showing the exact source line.",
    ],
    existingWorkflow: [
      "Employees search wikis, drives, and chat threads using rough keywords.",
      "Multiple draft copies appear with unclear version or owner status.",
      "People message senior teammates directly to verify which rule still applies.",
    ],
    dataFlow: [
      { stage: "Ingestion", detail: "Approved docs parsed preserving sections, tables, and ownership tags." },
      { stage: "ACL check", detail: "Requester's existing group permissions filter candidate passages first." },
      { stage: "Synthesis", detail: "Concise response generated strictly from authorized retrieved excerpts." },
      { stage: "Citation UI", detail: "Inline source chips jump directly to original paragraph and revision date." },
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
    aiScope: [
      "Re-rank authorized document chunks against natural-language questions.",
      "Synthesize direct plain-language answers bound strictly to retrieved passages.",
      "Return structured refusal when evidence is absent or contradictory.",
    ],
    humanOversight: [
      "Answers explicitly refuse speculation when supporting documents are absent or contradictory.",
      "Content owners receive quiet signals highlighting outdated or ambiguous policies.",
      "Every citation jumps directly to the original paragraph for fast verification.",
    ],
    failureHandling: [
      "Conflicting source versions trigger a side-by-side notice instead of picking silently.",
      "Missing ACL token halts retrieval completely rather than defaulting open.",
      "Zero-hit queries log anonymized topic gaps for documentation owners.",
    ],
    privacyControls: [
      "Document permissions enforced strictly before vector lookup — never post-filtered.",
      "No cross-tenant index sharing; restricted folders excluded at ingestion.",
      "Query logging avoids storing sensitive employee inputs unnecessarily.",
    ],
    evaluationDimensions: [
      "Citation precision",
      "Groundedness",
      "Hallucination detection",
      "ACL leakage tests",
      "Refusal accuracy",
      "Retrieval recall",
    ],
    rolloutPhases: [
      { step: "01", title: "Corpus curation", focus: "Verify owners, dates, and canonical versions for one department." },
      { step: "02", title: "Red-team QA", focus: "Test permission boundaries, stale docs, and unanswerable prompts." },
      { step: "03", title: "Guided launch", focus: "Open workspace with inline feedback and monthly freshness reviews." },
    ],
    tradeOffs: [
      {
        chose: "Strict refusal on missing evidence",
        avoided: "Always producing a fluent answer",
        why: "One confident wrong policy answer destroys trust across the entire organization.",
      },
      {
        chose: "Pre-retrieval ACL filtering",
        avoided: "Filtering answers after generation",
        why: "Prevents restricted snippets from ever entering model context.",
      },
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
    discipline: "Document Intelligence · Validation",
    layoutStyle: "blueprint",
    layoutLabel: "Blueprint",
    title: "Exception-first invoice and document triage",
    subtitle:
      "A split-screen architectural blueprint keeping a pinned laser document scan beside deterministic rules and human exception triage.",
    context: "Illustrative study — Finance & operations blueprint",
    visualType: "document-pipeline",
    challenge: [
      "Accounts payable and compliance teams spend hours re-keying routine fields while risking missed tax mismatches, duplicate invoices, or missing purchase orders.",
      "Replacing people entirely is brittle; formats change constantly. The strongest pattern pairs structured extraction with clear visual review flags.",
    ],
    existingWorkflow: [
      "PDFs arrive by email in dozens of vendor templates and scan qualities.",
      "Coordinators re-type vendor, invoice ID, lines, tax, and PO reference.",
      "Discrepancies get spotted late during approval cycles or month-end reconciliation.",
    ],
    dataFlow: [
      { stage: "Capture", detail: "Normalize multi-page scans, PDFs, and rotated vendor attachments." },
      { stage: "Extract", detail: "Return structured fields paired with normalized page bounding boxes." },
      { stage: "Validate", detail: "Deterministic code checks arithmetic, tax bands, POs, and duplicates." },
      { stage: "Triage", detail: "Clean records queue calmly; mismatches highlight exact boxes for review." },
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
    aiScope: [
      "Classify document type and detect page boundaries.",
      "Extract structured line items, dates, and references with bounding coordinates.",
      "Draft short exception explanations tied to triggered validation rules.",
    ],
    humanOversight: [
      "Arithmetic and policy rules execute deterministically rather than relying on probabilistic guesses.",
      "Missing PO references or tax mismatches pause records inside an uncluttered visual review queue.",
      "Approved structured payloads export only after reviewer confirmation.",
    ],
    failureHandling: [
      "Low-legibility scans bypass automated parsing directly to manual entry queue.",
      "Arithmetic mismatches never silently round or overwrite vendor totals.",
      "Duplicate hashes lock records immediately pending finance confirmation.",
    ],
    privacyControls: [
      "Temporary document artifacts expire according to defined retention policy.",
      "Role-based queues separate vendor banking metadata from general review.",
      "No invoice data leaves approved processing environments.",
    ],
    evaluationDimensions: [
      "Field-level exact match",
      "Line-item table fidelity",
      "Exception recall",
      "False-clear rate",
      "Cost per document",
      "Latency SLA",
    ],
    rolloutPhases: [
      { step: "01", title: "Historical replay", focus: "Benchmark extraction on past templates without touching live ERP." },
      { step: "02", title: "Dual-review queue", focus: "Route top vendors through visual box verification." },
      { step: "03", title: "Exception-first live", focus: "Scale to mixed streams keeping reviewer approval mandatory." },
    ],
    tradeOffs: [
      {
        chose: "Deterministic math & duplicate checks outside the model",
        avoided: "Asking an LLM to validate arithmetic",
        why: "Exact rules are faster, testable, cheaper, and never hallucinate totals.",
      },
      {
        chose: "Coordinate-linked visual review boxes",
        avoided: "Form-only extracted text tables",
        why: "Reviewers verify accuracy in seconds when the exact PDF line lights up.",
      },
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
    discipline: "Data Intelligence · Analytics",
    layoutStyle: "brief",
    layoutLabel: "Brief",
    title: "Calm decision intelligence across fragmented systems",
    subtitle:
      "An executive-brief layout pairing live signal decomposition with transparent metric definitions and human review cadences.",
    context: "Illustrative study — Operations & leadership blueprint",
    visualType: "decision-synthesis",
    challenge: [
      "Leadership teams often have dozens of charts spread across CRM, finance, and operations tools — yet still struggle to answer what changed this week and why.",
      "Generated summaries without transparent calculations erode trust. Effective decision interfaces anchor every observation to inspectable numbers.",
    ],
    existingWorkflow: [
      "Analysts export CSV snapshots from three systems every Monday morning.",
      "Conflicting definitions spark debate over which spreadsheet is accurate.",
      "Teams spend half the meeting describing charts instead of deciding next steps.",
    ],
    dataFlow: [
      { stage: "Connectors", detail: "Read-only scheduled syncs unify CRM, ERP, and ops snapshots." },
      { stage: "Metric layer", detail: "Single governed definitions calculate KPIs and variances deterministically." },
      { stage: "Decomposition", detail: "Statistical checks isolate top drivers behind notable shifts." },
      { stage: "Briefing UI", detail: "Plain-language notes link straight to inspectable rows and owners." },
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
    aiScope: [
      "Narrate validated metric shifts and top contributing dimensions in plain language.",
      "Highlight follow-up questions worth investigating inside weekly reviews.",
      "Format executive digests tailored to team roles without changing underlying math.",
    ],
    humanOversight: [
      "Every narrative note traces directly back to transparent formulas and inspectable underlying rows.",
      "Anomalies prompt investigation rather than automated strategic changes.",
      "Access controls keep sensitive departmental figures scoped to authorized roles.",
    ],
    failureHandling: [
      "Stale upstream syncs flag prominently on the brief header instead of summarizing old numbers.",
      "Numeric prose is cross-checked against computed source values before display.",
      "Missing segments are reported explicitly rather than interpolated silently.",
    ],
    privacyControls: [
      "Row- and department-level access rules respected across all briefing views.",
      "Aggregated figures passed to narrative synthesis instead of raw personal records.",
      "Read-only warehouse permissions prevent write-back side effects.",
    ],
    evaluationDimensions: [
      "Numeric faithfulness",
      "Variance driver precision",
      "Groundedness",
      "Data-freshness detection",
      "Latency",
      "Cost predictability",
    ],
    rolloutPhases: [
      { step: "01", title: "Definition sign-off", focus: "Agree core KPI formulas across ops and finance owners." },
      { step: "02", title: "Weekly brief pilot", focus: "Deliver calm digest alongside existing dashboards for one team." },
      { step: "03", title: "Org cadence", focus: "Expand with self-serve drill-downs and scheduled quality audits." },
    ],
    tradeOffs: [
      {
        chose: "Governed metric layer before natural-language prose",
        avoided: "Direct text-to-SQL over uncleaned tables",
        why: "Eliminates conflicting definitions and prevents subtle join hallucinations.",
      },
      {
        chose: "Calm weekly exception briefs",
        avoided: "Real-time alert spam across every chart",
        why: "Protects leadership attention for shifts that genuinely warrant action.",
      },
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
