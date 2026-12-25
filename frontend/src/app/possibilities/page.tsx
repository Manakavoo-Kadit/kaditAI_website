import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PossibilitiesMonograph } from "@/components/atlas/PossibilitiesMonograph";
import { ChapterIntelligenceContext } from "@/components/home/ChapterIntelligenceContext";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { AI_POSSIBILITIES_INTRO } from "@/content/site-data";

export const metadata = {
  title: "AI Possibilities — KADIT.ai",
  description: AI_POSSIBILITIES_INTRO,
};

export default function PossibilitiesPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[800px] space-y-6">
          <h1 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            Intelligence takes many forms.
          </h1>
          <p className="max-w-[54ch] text-lg leading-relaxed text-[#4c5158]">
            Nine practical domains, framed around real human work rather than
            hype. Filter by discipline to explore examples and matching system
            blueprints.
          </p>
        </div>

        <BreathReveal className="mt-14">
          <PossibilitiesMonograph />
        </BreathReveal>

        <div className="mt-20">
          <ChapterIntelligenceContext embedded />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
