import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  AgentMotionDemo,
  ConversationMotionDemo,
  DecisionMotionDemo,
  DocumentMotionDemo,
  KnowledgeMotionDemo,
} from "@/components/demos/AutomatedShowcases";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";

export const metadata = {
  title: "AI in Action — KADIT.ai",
  description:
    "Five quiet, automated visual illustrations showing how AI assists everyday work. Illustrative examples only — no live AI services.",
};

export default function AiInActionPage() {
  return (
    <div className="min-h-screen bg-[#080a0f] text-[#f4f2ec]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main
        id="main-content"
        data-surface="dark"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[780px] space-y-6">
          <h1 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            AI in Action
          </h1>
          <p className="max-w-[54ch] text-lg leading-relaxed text-[#b9bdc4]">
            Five quiet, automated visual illustrations showing how AI assists
            everyday work.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <BreathReveal delay={0.04} className="min-w-0 md:col-span-2">
            <div id="agent" className="min-w-0 scroll-mt-28">
              <AgentMotionDemo />
            </div>
          </BreathReveal>
          <BreathReveal delay={0.08} className="min-w-0">
            <div id="knowledge" className="min-w-0 scroll-mt-28">
              <KnowledgeMotionDemo />
            </div>
          </BreathReveal>
          <BreathReveal delay={0.12} className="min-w-0">
            <div id="document" className="min-w-0 scroll-mt-28">
              <DocumentMotionDemo />
            </div>
          </BreathReveal>
          <BreathReveal delay={0.16} className="min-w-0">
            <div id="conversation" className="min-w-0 scroll-mt-28">
              <ConversationMotionDemo />
            </div>
          </BreathReveal>
          <BreathReveal delay={0.2} className="min-w-0">
            <div id="decision" className="min-w-0 scroll-mt-28">
              <DecisionMotionDemo />
            </div>
          </BreathReveal>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
