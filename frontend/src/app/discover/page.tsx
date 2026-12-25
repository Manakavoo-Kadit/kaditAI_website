import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { FloatingArtifact } from "@/components/visual/FloatingArtifact";
import { TextReveal } from "@/components/magicui/text-reveal";
import { BRAND, ENTRY_COPY } from "@/content/site-data";

export const metadata = {
  title: "Discover — KADIT.ai",
  description: BRAND.positioning,
};

const PRINCIPLES = [
  {
    title: "People stay in charge",
    body: "Useful AI amplifies judgment rather than replacing accountability. Consequential choices always retain a clear human owner.",
  },
  {
    title: "Evidence over hype",
    body: "We prefer grounded citations, deterministic checks, and honest limits over dazzling demos that fall apart in daily work.",
  },
  {
    title: "Simplicity lasts",
    body: "The best architecture feels calm under the hood — clear boundaries, maintainable code, and freedom to evolve as models improve.",
  },
];

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <section
          data-surface="light"
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          <div className="max-w-[960px] space-y-10 lg:col-span-8">
            <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-normal leading-[1.03] tracking-[-0.035em]">
              {ENTRY_COPY.differentStartTitle}
            </h1>
            <p className="max-w-[50ch] text-lg leading-relaxed text-[#4c5158] sm:text-xl">
              {ENTRY_COPY.differentStartBody}
            </p>
          </div>
          <div className="hidden justify-center lg:col-span-4 lg:flex">
            <FloatingArtifact variant="crystal-shard" accent="terracotta" tone="light" drift={28} className="h-64 w-56" />
          </div>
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

        {/* Principles section */}
        <section
          data-surface="light"
          className="mt-28 border-t border-black/10 pt-20"
        >
          <BreathReveal className="mb-12">
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-normal tracking-[-0.025em]">
              How we think about building.
            </h2>
          </BreathReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <BreathReveal
                key={p.title}
                delay={i * 0.08}
                className="rounded-[24px] border border-black/10 bg-[#fdfcfa] p-7"
              >
                <h3 className="text-xl font-medium tracking-[-0.015em]">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">
                  {p.body}
                </p>
              </BreathReveal>
            ))}
          </div>
        </section>

        {/* Honest callout */}
        <BreathReveal className="mt-20">
          <div
            data-surface="dark"
            className="rounded-[26px] bg-[#0a0b0e] p-8 text-[#f4f2ec] sm:p-12"
          >
            <p className="text-xs uppercase tracking-[0.08em] text-[#9db8c9]">
              A quiet promise
            </p>
            <h2 className="mt-4 max-w-[22ch] text-2xl font-normal leading-snug tracking-[-0.025em] sm:text-4xl">
              Sometimes the right answer isn’t AI at all.
            </h2>
            <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[#b9bdc4] sm:text-base">
              If a deterministic rule, a cleaner form, or a simple integration
              solves your challenge more reliably and at lower cost, we will
              recommend that first.
            </p>
          </div>
        </BreathReveal>

        <section
          data-surface="light"
          className="mt-24 flex flex-col items-start justify-between gap-8 border-t border-black/10 pt-14 md:flex-row md:items-end"
        >
          <p className="max-w-[40ch] text-xl leading-snug tracking-[-0.02em] text-[#141518]">
            {ENTRY_COPY.experienceInvite}
          </p>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#141518] px-7 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#35596e]"
          >
            <span>Explore case studies</span>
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
