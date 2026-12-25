import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { TextReveal } from "@/components/magicui/text-reveal";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

export const metadata = {
  title: "Discover — KADIT.ai",
  description: BRAND.positioning,
};

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main id="main-content" className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44">
        <section data-surface="light" className="max-w-[960px] space-y-10">
          <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.035em]">
            {ENTRY_COPY.differentStartTitle}
          </h1>
          <p className="max-w-[48ch] text-lg leading-relaxed text-[#4c5158] sm:text-xl">
            {ENTRY_COPY.differentStartBody}
          </p>
        </section>

        <section
          data-surface="light"
          className="mt-28 border-t border-black/10 pt-20 lg:mt-36"
        >
          <TextReveal
            text={ENTRY_COPY.identityReveal}
            className="max-w-[24ch] text-[clamp(1.85rem,3.8vw,3.3rem)] leading-[1.14] tracking-[-0.03em]"
          />

          <div className="mt-24 grid gap-12 border-t border-black/10 pt-12 md:grid-cols-3">
            {ENTRY_COPY.triad.map((item, i) => (
              <BreathReveal key={item.title} delay={i * 0.08} className="space-y-3">
                <h2 className="text-3xl font-normal tracking-[-0.025em]">
                  {item.title}
                </h2>
                <p className="max-w-[30ch] text-[15px] leading-relaxed text-[#4c5158]">
                  {item.description}
                </p>
              </BreathReveal>
            ))}
          </div>
        </section>

        <section
          data-surface="light"
          className="mt-28 flex flex-col items-start justify-between gap-8 border-t border-black/10 pt-14 md:flex-row md:items-end"
        >
          <p className="max-w-[40ch] text-xl leading-snug tracking-[-0.02em] text-[#141518]">
            {ENTRY_COPY.experienceInvite}
          </p>
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#141518] px-7 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#35596e]"
          >
            <span>{ENTRY_COPY.experienceAction}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
