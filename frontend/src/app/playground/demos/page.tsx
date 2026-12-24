import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  AgentWorkflowSim,
  ConversationAssistantSim,
  DecisionIntelligenceSim,
  DocumentIntelligenceSim,
  KnowledgeAssistantSim,
} from "@/components/demos/SimulationPreviews";
import { EXPERIENCE_INTRO } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";

export default function DemosPlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 text-[#111418] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1380px]">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#111418]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Playground Hub
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              06 / Experience AI — All Five Previews
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Interactive Simulations
            </h1>
          </div>
          <Badge variant="simulation">Zero Live AI APIs • Local Sample Data</Badge>
        </div>

        <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[#4a525d] sm:text-lg">
          {EXPERIENCE_INTRO}
        </p>

        {/* Jump links */}
        <div className="my-6 flex flex-wrap gap-2">
          {[
            { id: "knowledge", label: "01 Knowledge" },
            { id: "document", label: "02 Document" },
            { id: "agent", label: "03 Agent Workflow" },
            { id: "conversation", label: "04 Conversation" },
            { id: "decision", label: "05 Decision Intelligence" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-black/15 bg-white px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#4a525d] hover:border-[#3b627a] hover:text-[#111418]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="mt-8 space-y-10">
          <KnowledgeAssistantSim />
          <DocumentIntelligenceSim />
          <AgentWorkflowSim />
          <ConversationAssistantSim />
          <DecisionIntelligenceSim />
        </div>
      </div>
    </main>
  );
}
