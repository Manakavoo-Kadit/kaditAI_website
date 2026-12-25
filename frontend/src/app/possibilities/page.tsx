import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CapabilitiesOrbitExplorer } from "@/components/atlas/CapabilitiesAtlas";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { AI_POSSIBILITIES, AI_POSSIBILITIES_INTRO } from "@/content/site-data";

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
        <div className="max-w-[780px] space-y-6">
          <h1 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            Intelligence takes many forms.
          </h1>
          <p className="max-w-[52ch] text-lg leading-relaxed text-[#4c5158]">
            Explore the capabilities that can turn information, interactions and
            business processes into new possibilities.
          </p>
        </div>

        <BreathReveal className="mt-16 border-t border-black/10 pt-16">
          <CapabilitiesOrbitExplorer items={AI_POSSIBILITIES} />
        </BreathReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
