import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CaseStudyArchitecture } from "@/components/case-studies/CaseStudyVisual";
import { BreathReveal, CursorAura } from "@/components/editorial/HumanMotion";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/case-studies";

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  return {
    title: study ? `${study.title} — KADIT.ai` : "Case Study — KADIT.ai",
    description: study?.subtitle,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const currentIdx = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="dark" />
      <CursorAura tone="dark" />

      <main id="main-content">
        {/* Dramatic full-bleed dark editorial header */}
        <section
          data-surface="dark"
          className="bg-[#0a0b0e] px-5 pt-32 pb-20 text-[#f4f2ec] sm:px-8 lg:px-14 lg:pt-40 lg:pb-24"
        >
          <div className="mx-auto max-w-[1440px]">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs text-[#9fa5ae] transition-colors hover:text-[#f4f2ec]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All case studies
            </Link>

            <div className="mt-10 max-w-[960px] space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9db8c9]">
                {study.context} · {study.discipline}
              </p>
              <h1 className="text-[clamp(2.25rem,5vw,4.35rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                {study.title}
              </h1>
              <p className="max-w-[58ch] text-base leading-relaxed text-[#b9bdc4] sm:text-lg">
                {study.subtitle}
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-2">
              {study.capabilitiesUsed.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-[#dfe8ee]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Main reading body */}
        <div
          data-surface="light"
          className="mx-auto max-w-[1440px] space-y-24 px-5 py-24 sm:px-8 lg:px-14"
        >
          {/* Challenge */}
          <BreathReveal className="grid gap-8 border-b border-black/10 pb-20 lg:grid-cols-12">
            <h2 className="text-2xl font-normal tracking-[-0.025em] lg:col-span-4">
              The challenge
            </h2>
            <div className="space-y-5 text-base leading-relaxed text-[#4c5158] sm:text-lg lg:col-span-8">
              {study.challenge.map((p) => (
                <p key={p} className="max-w-[60ch]">
                  {p}
                </p>
              ))}
            </div>
          </BreathReveal>

          {/* Animated Architecture Visual */}
          <BreathReveal className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-normal tracking-[-0.025em]">
                System blueprint
              </h2>
              <span className="text-xs text-[#686d75]">
                Illustrative architecture — adapted to real client security rules
              </span>
            </div>
            <CaseStudyArchitecture study={study} />
          </BreathReveal>

          {/* Approach Phases */}
          <BreathReveal className="space-y-10 border-t border-black/10 pt-20">
            <h2 className="text-2xl font-normal tracking-[-0.025em]">
              Engineering approach
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {study.approach.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-[22px] border border-black/10 bg-[#fdfcfa] p-7"
                >
                  <span className="font-mono text-xs text-[#35596e]">
                    {step.phase}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4c5158] sm:text-[15px]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </BreathReveal>

          {/* Oversight & Expected Outcomes */}
          <BreathReveal className="grid gap-12 border-t border-black/10 pt-20 md:grid-cols-2">
            <div className="space-y-5">
              <h2 className="text-2xl font-normal tracking-[-0.025em]">
                Where people stay in control
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed text-[#4c5158]">
                {study.humanOversight.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35596e]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="text-2xl font-normal tracking-[-0.025em]">
                Target outcome framework
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed text-[#4c5158]">
                {study.expectedOutcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#235d47]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BreathReveal>

          {/* Next Study Link */}
          <div className="flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-14 md:flex-row md:items-end">
            <div>
              <p className="text-xs text-[#686d75]">Next illustrative study</p>
              <p className="mt-2 text-2xl font-normal tracking-[-0.025em] sm:text-3xl">
                {nextStudy.title}
              </p>
            </div>
            <Link
              href={`/case-studies/${nextStudy.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-[#141518] px-7 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#35596e]"
            >
              <span>Read next study</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
