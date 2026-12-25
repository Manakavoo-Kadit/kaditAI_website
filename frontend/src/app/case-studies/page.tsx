import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CaseStudyThumb } from "@/components/case-studies/CaseStudyVisual";
import {
  BreathReveal,
  CursorAura,
  PointerSheenCard,
} from "@/components/editorial/HumanMotion";
import { CASE_STUDIES } from "@/content/case-studies";

export const metadata = {
  title: "Case Studies — KADIT.ai",
  description:
    "Illustrative AI engineering blueprints showing how KADIT approaches grounded retrieval, document triage, multi-agent orchestration, and decision intelligence.",
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[820px] space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#006b97]">
            Illustrative Engineering Blueprints
          </p>
          <h1 className="text-[clamp(2.4rem,5.2vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            Case studies & system architecture.
          </h1>
          <p className="max-w-[56ch] text-base leading-relaxed text-[#4c5158] sm:text-lg">
            Detailed walkthroughs of how real operational challenges can be
            structured responsibly with AI. Published as illustrative blueprints
            — no fabricated client names or unverified performance claims.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {CASE_STUDIES.map((study, i) => (
            <BreathReveal key={study.slug} delay={i * 0.06}>
              <Link href={`/case-studies/${study.slug}`} className="block h-full">
                <PointerSheenCard
                  tone="light"
                  className="flex h-full flex-col justify-between rounded-[26px] border border-black/10 bg-[#fdfcfa] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#02a5e7]/50 sm:p-8"
                >
                  <div>
                    <div data-surface="dark">
                      <CaseStudyThumb type={study.visualType} />
                    </div>

                    <div className="mt-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#686d75]">
                      <span>
                        {study.index} / {study.discipline}
                      </span>
                      <span className="rounded-full border border-[#02a5e7]/30 bg-[#02a5e7]/[0.06] px-2.5 py-0.5 text-[#006b97]">
                        {study.layoutLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 text-2xl font-normal leading-snug tracking-[-0.025em] text-[#141518] sm:text-[28px]">
                      {study.title}
                    </h2>
                    <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4 text-sm font-medium text-[#006b97]">
                    <span>Read full study</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                </PointerSheenCard>
              </Link>
            </BreathReveal>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
