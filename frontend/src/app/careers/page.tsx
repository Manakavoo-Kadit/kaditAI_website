import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { FloatingArtifact } from "@/components/visual/FloatingArtifact";
import { CAREERS_COPY } from "@/content/site-data";

export const metadata = {
  title: "Careers — KADIT.ai",
  description: CAREERS_COPY.body,
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[760px] space-y-6">
          <h1 className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            {CAREERS_COPY.heading}
          </h1>
          <p className="max-w-[52ch] text-lg leading-relaxed text-[#4c5158]">
            {CAREERS_COPY.body}
          </p>
        </div>

        <BreathReveal className="mt-20 grid items-center gap-12 border-t border-black/10 pt-14 lg:grid-cols-12">
          <div className="max-w-[620px] rounded-[24px] border border-black/10 bg-[#fdfcfa] p-8 sm:p-10 lg:col-span-7">
            <h2 className="text-xl font-medium tracking-[-0.015em]">
              Open roles
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4c5158]">
              {CAREERS_COPY.emptyState}
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="text-sm font-medium text-[#35596e] underline-offset-4 hover:underline"
              >
                Bring us a challenge instead
              </Link>
            </div>
          </div>
          <div className="hidden justify-center lg:col-span-5 lg:flex">
            <FloatingArtifact variant="orbital-triad" accent="sage" tone="light" drift={24} className="h-56 w-64" />
          </div>
        </BreathReveal>
      </main>

      <SiteFooter />
    </div>
  );
}
