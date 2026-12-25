import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  ProcessComparisonSlider,
  StickyBusinessStorytelling,
} from "@/components/editorial/BusinessStorytelling";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { BUSINESS_APPLICATIONS_INTRO } from "@/content/site-data";

export const metadata = {
  title: "Business Applications — KADIT.ai",
  description: BUSINESS_APPLICATIONS_INTRO,
};

export default function ApplicationsPage() {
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
            Start with the challenge.
          </h1>
          <p className="max-w-[52ch] text-lg leading-relaxed text-[#4c5158]">
            Not the technology. Explore how AI could assist the work your
            business does every day.
          </p>
        </div>

        <BreathReveal className="mt-16 border-t border-black/10 pt-16">
          <StickyBusinessStorytelling />
        </BreathReveal>

        <BreathReveal className="mt-24 space-y-6 border-t border-black/10 pt-16">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-normal tracking-[-0.025em]">
            From fragmented work to human-led clarity.
          </h2>
          <ProcessComparisonSlider />
        </BreathReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
