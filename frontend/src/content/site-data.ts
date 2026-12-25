/**
 * Verbatim approved public-facing copy from docs/content.md.
 * Do NOT invent claims, customer logos, case studies, or metrics.
 */

export const BRAND = {
  name: "KADIT.ai",
  tagline: "Intelligence, engineered for what’s next.",
  positioning:
    "KADIT is an AI engineering and innovation partner. We explore emerging technologies, design intelligent systems and apply AI to the challenges that matter to your business.",
  footerLine: "KADIT.ai — AI exploration. Engineering. Business solutions.",
  ctaLabel: "Bring us a challenge",
} as const;

export const NAV_ITEMS = [
  { index: "01", label: "Discover", href: "/discover", playgroundHref: "/playground/transitions" },
  { index: "02", label: "Case Studies", href: "/case-studies", playgroundHref: "/playground/applications" },
  { index: "03", label: "AI Possibilities", href: "/possibilities", playgroundHref: "/playground/atlas" },
  { index: "04", label: "Business Applications", href: "/applications", playgroundHref: "/playground/applications" },
  { index: "05", label: "Experience AI", href: "/experience", playgroundHref: "/playground/demos" },
  { index: "06", label: "Technology & Research", href: "/technology", playgroundHref: "/playground/demos#agent" },
  { index: "07", label: "Careers", href: "/careers", playgroundHref: "/playground/navigation" },
] as const;

export const ENTRY_COPY = {
  openingLine1: "Intelligence is a possibility.",
  openingLine2: "What we build with it makes the difference.",
  identityReveal:
    "We are KADIT.ai. We bring AI exploration, engineering and business understanding together to create intelligent systems around real needs.",
  triad: [
    {
      index: "01",
      title: "Explore",
      description: "Understand what emerging AI can make possible.",
    },
    {
      index: "02",
      title: "Engineer",
      description:
        "Turn possibilities into systems designed around real requirements.",
    },
    {
      index: "03",
      title: "Solve",
      description:
        "Focus on useful outcomes, not technology for its own sake.",
    },
  ],
  differentStartTitle: "A different starting point",
  differentStartBody:
    "Every business has different challenges. We start by understanding yours, then explore where AI can help, what it takes to build, and whether it is the right approach.",
  experienceInvite:
    "See intelligence in action. Explore how AI can understand information, assist decisions and coordinate tasks through interactive examples.",
  experienceAction: "Experience AI",
  closingPrompt: "What would you like AI to help you achieve?",
  closingAction: "Bring us a challenge",
} as const;

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  relatedDemoId?: SimulationId;
  ring: "inner" | "outer";
}

export const AI_POSSIBILITIES_INTRO =
  "Intelligence takes many forms. Explore the capabilities that can turn information, interactions and business processes into new possibilities.";

export const AI_POSSIBILITIES: CapabilityItem[] = [
  {
    id: "generative-ai",
    index: "01",
    title: "Generative AI",
    shortTag: "CREATE • SUMMARIZE",
    description:
      "Create, summarize and transform information across text, images and other media. Build experiences that make complex information easier to work with.",
    relatedDemoId: "knowledge",
    ring: "inner",
  },
  {
    id: "agentic-ai",
    index: "02",
    title: "Agentic AI",
    shortTag: "REASON • ORCHESTRATE",
    description:
      "Connect reasoning, tools and workflows so systems can assist with multi-step tasks, with appropriate human oversight.",
    relatedDemoId: "agent",
    ring: "inner",
  },
  {
    id: "machine-learning",
    index: "03",
    title: "Machine learning",
    shortTag: "PATTERNS • PREDICT",
    description:
      "Find patterns in data to support predictions, recommendations and classification.",
    relatedDemoId: "decision",
    ring: "outer",
  },
  {
    id: "computer-vision",
    index: "04",
    title: "Computer vision",
    shortTag: "INSPECT • ANALYZE",
    description:
      "Interpret images and video to assist inspection, recognition and visual analysis.",
    ring: "outer",
  },
  {
    id: "voice-intelligence",
    index: "05",
    title: "Voice intelligence",
    shortTag: "SPEECH • TRANSCRIBE",
    description:
      "Enable natural spoken interactions, transcription and voice-assisted workflows.",
    relatedDemoId: "conversation",
    ring: "outer",
  },
  {
    id: "document-intelligence",
    index: "06",
    title: "Document intelligence",
    shortTag: "EXTRACT • VALIDATE",
    description:
      "Turn unstructured documents into usable information through extraction, classification and validation.",
    relatedDemoId: "document",
    ring: "inner",
  },
  {
    id: "data-intelligence",
    index: "07",
    title: "Data intelligence",
    shortTag: "EXPLORE • DECIDE",
    description:
      "Explore business data, surface patterns and support informed decisions.",
    relatedDemoId: "decision",
    ring: "inner",
  },
  {
    id: "intelligent-automation",
    index: "08",
    title: "Intelligent automation",
    shortTag: "COORDINATE • FLOW",
    description:
      "Connect AI with business processes to reduce repetitive work and coordinate actions.",
    relatedDemoId: "agent",
    ring: "outer",
  },
  {
    id: "multimodal-ai",
    index: "09",
    title: "Multimodal AI",
    shortTag: "TEXT • IMAGE • AUDIO",
    description:
      "Combine text, images, audio and other inputs to create richer intelligent experiences.",
    relatedDemoId: "document",
    ring: "outer",
  },
];

export type SimulationId =
  | "knowledge"
  | "document"
  | "agent"
  | "conversation"
  | "decision";

export interface BusinessScenario {
  id: string;
  index: string;
  title: string;
  description: string;
  actionLabel: string;
  targetDemoId?: SimulationId;
  stageTag: string;
  flowSteps: string[];
}

export const BUSINESS_APPLICATIONS_INTRO =
  "Start with the challenge, not the technology. Explore how AI could assist the work your business does every day.";

export const BUSINESS_SCENARIOS: BusinessScenario[] = [
  {
    id: "make-knowledge-accessible",
    index: "01",
    title: "Make knowledge accessible",
    description:
      "When information is scattered across documents and systems, finding the right answer takes time. A knowledge assistant can help people retrieve relevant information and inspect its sources.",
    actionLabel: "Explore: Knowledge assistant",
    targetDemoId: "knowledge",
    stageTag: "RETRIEVAL • CITATION",
    flowSteps: ["Scattered Docs", "Indexed Passages", "Grounded Answer", "Source Inspection"],
  },
  {
    id: "simplify-document-work",
    index: "02",
    title: "Simplify document-heavy work",
    description:
      "Invoices, forms and reports often require manual review. AI can help extract key information, flag missing fields and prepare records for human validation.",
    actionLabel: "Explore: Document intelligence",
    targetDemoId: "document",
    stageTag: "EXTRACTION • REVIEW",
    flowSteps: ["Sample Invoice", "Structured Fields", "Review Flag", "Human Validation"],
  },
  {
    id: "improve-customer-interactions",
    index: "03",
    title: "Improve customer interactions",
    description:
      "Help customers find answers, understand options and navigate routine requests. Escalate complex or sensitive situations to people.",
    actionLabel: "Explore: Conversation assistant",
    targetDemoId: "conversation",
    stageTag: "GUIDANCE • ESCALATION",
    flowSteps: ["Customer Intent", "Guided Options", "Policy Check", "Human Handoff"],
  },
  {
    id: "coordinate-repetitive-workflows",
    index: "04",
    title: "Coordinate repetitive workflows",
    description:
      "Connect requests, business rules and tools into guided processes. Keep people in control of consequential actions.",
    actionLabel: "Explore: Agent workflow",
    targetDemoId: "agent",
    stageTag: "ORCHESTRATION • OVERSIGHT",
    flowSteps: ["Incoming Request", "Rule Evaluation", "Draft Action", "Approve / Reject"],
  },
  {
    id: "make-data-understandable",
    index: "05",
    title: "Make data easier to understand",
    description:
      "Explore trends, compare performance and identify areas that need attention using accessible analytical interfaces.",
    actionLabel: "Explore: Decision intelligence",
    targetDemoId: "decision",
    stageTag: "ANALYSIS • CLARITY",
    flowSteps: ["Local Data", "Period Filter", "Calculated Chart", "Rule Observation"],
  },
  {
    id: "connect-fragmented-systems",
    index: "06",
    title: "Connect fragmented systems",
    description:
      "Bring relevant information from existing applications into a unified workflow, subject to access controls and integration requirements.",
    actionLabel: "Discuss your workflow",
    stageTag: "INTEGRATION • ACCESS",
    flowSteps: ["Existing Systems", "Access Controls", "Unified Context", "Guided Workflow"],
  },
];

export const EXPERIENCE_INTRO =
  "Don’t just read about AI. Explore how it could work in everyday situations. These interactive simulations use sample data and predefined scenarios; they are not live AI services.";

export const SIMULATION_SHARED_CONTROLS = {
  badge: "Interactive simulation",
  start: "Start experience",
  howItWorks: "View how it works",
  reset: "Reset",
  discuss: "Discuss a similar challenge",
} as const;

export const TECHNOLOGY_COPY = {
  intro:
    "Behind every intelligent experience is a set of engineering decisions. Explore how models, data, tools and human oversight can work together.",
  topics: [
    "Retrieval and grounding",
    "Agent orchestration",
    "Memory",
    "Evaluation",
    "Multimodal systems",
    "Responsible AI",
  ],
  disclaimer:
    "Publish technical explainers and genuine experiments only when reviewed. Conceptual architectures are labelled as illustrative.",
} as const;

export const CAREERS_COPY = {
  heading: "Build what comes next.",
  body: "We are interested in people who are curious about AI, enjoy solving complex problems and care about how technology works in practice.",
  emptyState:
    "No open roles are listed at the moment. Check back for future opportunities.",
} as const;

export const CONTACT_COPY = {
  heading: "Bring us a challenge",
  intro:
    "Tell us what you want to improve, explore or build. Whether you have a defined requirement or an early idea, we can discuss the possibilities and what it would take to move forward.",
  fields: {
    name: "Name",
    email: "Work email",
    company: "Company (optional)",
    message: "What would you like to achieve?",
  },
  submit: "Send enquiry",
  success: "Your enquiry has been submitted.",
  error: "We couldn’t submit your enquiry. Please try again.",
  privacyNote:
    "Please do not include confidential business or personal information.",
} as const;

export type CapabilityCategory =
  | "All"
  | "Language & Agents"
  | "Documents & Data"
  | "Perception & Voice";

export interface CapabilityEnrichment {
  category: Exclude<CapabilityCategory, "All">;
  outcomeLine: string;
  problem: string;
  solution: string;
  examples: string[];
  relatedCaseSlug?: string;
  relatedAppAnchor?: string;
}

export const CAPABILITY_ENRICHMENT: Record<string, CapabilityEnrichment> = {
  "generative-ai": {
    category: "Language & Agents",
    outcomeLine: "Turn dense information into clear, grounded answers and drafts.",
    problem: "Teams lose hours rewriting notes and digging through scattered handbooks.",
    solution: "Synthesizes concise, plain-language responses tied directly to approved sources.",
    examples: [
      "Cited policy & SOP assistants",
      "Executive briefing synthesis",
      "Plain-language customer explanations",
    ],
    relatedCaseSlug: "enterprise-knowledge-grounding",
    relatedAppAnchor: "make-knowledge-accessible",
  },
  "agentic-ai": {
    category: "Language & Agents",
    outcomeLine: "Coordinate multi-step tasks across tools while keeping people in charge.",
    problem: "Simple requests bounce across five separate apps before anyone acts.",
    solution: "Runs parallel lookups and checks, pausing cleanly for human approval.",
    examples: [
      "Parallel research & triage agents",
      "Draft actions with human approval gates",
      "Policy-aware workflow routing",
    ],
    relatedCaseSlug: "multi-agent-service-operations",
    relatedAppAnchor: "coordinate-repetitive-workflows",
  },
  "machine-learning": {
    category: "Documents & Data",
    outcomeLine: "Spot reliable patterns inside historical records and signals.",
    problem: "Subtle anomalies and shifting trends stay hidden until quarters end.",
    solution: "Flags unusual movement early using transparent statistical signals.",
    examples: [
      "Anomaly & exception detection",
      "Priority & demand forecasting",
      "Intelligent ticket categorization",
    ],
    relatedCaseSlug: "executive-decision-intelligence",
    relatedAppAnchor: "make-data-understandable",
  },
  "computer-vision": {
    category: "Perception & Voice",
    outcomeLine: "Interpret visual details to support inspection and review.",
    problem: "Manual inspection of scans, layouts, and images slows quality teams.",
    solution: "Highlights regions needing a closer look before human sign-off.",
    examples: [
      "Layout-aware scan inspection",
      "Quality check assistance",
      "Visual asset tagging & indexing",
    ],
    relatedCaseSlug: "human-supervised-document-triage",
    relatedAppAnchor: "simplify-document-work",
  },
  "voice-intelligence": {
    category: "Perception & Voice",
    outcomeLine: "Bring natural speech into workflows with clarity and empathy.",
    problem: "Spoken requests and calls vanish unless someone types detailed notes.",
    solution: "Transcribes, summarizes intent, and routes sensitive callers to specialists.",
    examples: [
      "Call transcription & concise summaries",
      "Voice-assisted field logging",
      "Multilingual customer intake",
    ],
    relatedCaseSlug: "multi-agent-service-operations",
    relatedAppAnchor: "improve-customer-interactions",
  },
  "document-intelligence": {
    category: "Documents & Data",
    outcomeLine: "Transform unstructured invoices, forms, and reports into trusted records.",
    problem: "Re-keying PDFs invites silent arithmetic and missing-field errors.",
    solution: "Extracts structured values with visual boxes and deterministic math checks.",
    examples: [
      "Invoice extraction w/ math checks",
      "Contract clause highlighting",
      "Missing-field exception triage",
    ],
    relatedCaseSlug: "human-supervised-document-triage",
    relatedAppAnchor: "simplify-document-work",
  },
  "data-intelligence": {
    category: "Documents & Data",
    outcomeLine: "Replace scattered spreadsheets with explainable operational clarity.",
    problem: "Conflicting dashboards make weekly planning slow and uncertain.",
    solution: "Aligns core metrics and translates changes into inspectable takeaways.",
    examples: [
      "Cross-system trend briefings",
      "Target variance explanations",
      "Self-serve analytical questions",
    ],
    relatedCaseSlug: "executive-decision-intelligence",
    relatedAppAnchor: "make-data-understandable",
  },
  "intelligent-automation": {
    category: "Language & Agents",
    outcomeLine: "Remove repetitive handoffs across the tools teams already use.",
    problem: "Skilled people spend days copying updates between disconnected tools.",
    solution: "Connects intake, checks, and routing into one calm, traceable flow.",
    examples: [
      "Intake-to-approval orchestration",
      "Cross-app status synchronization",
      "Structured escalation summaries",
    ],
    relatedCaseSlug: "multi-agent-service-operations",
    relatedAppAnchor: "connect-fragmented-systems",
  },
  "multimodal-ai": {
    category: "Perception & Voice",
    outcomeLine: "Reason smoothly across text, images, tables, and audio together.",
    problem: "Real problems rarely live inside just one text box or single file.",
    solution: "Unifies diagrams, photos, transcripts, and documents in one context.",
    examples: [
      "Visual + text troubleshooting guides",
      "Diagram & slide deck comprehension",
      "Rich meeting & document review",
    ],
    relatedCaseSlug: "enterprise-knowledge-grounding",
    relatedAppAnchor: "connect-fragmented-systems",
  },
};
