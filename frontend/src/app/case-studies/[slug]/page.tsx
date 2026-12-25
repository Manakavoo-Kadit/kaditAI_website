import React from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CaseStudyRenderer } from "@/components/case-studies/CaseStudyLayouts";
import { CursorAura } from "@/components/editorial/HumanMotion";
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

  // Monograph & Blueprint open on calm alabaster; Timeline & Brief open dark
  const initialPolarity =
    study.layoutStyle === "timeline" || study.layoutStyle === "brief"
      ? "dark"
      : "light";

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity={initialPolarity} />
      <CursorAura tone={initialPolarity} />

      <main id="main-content">
        <CaseStudyRenderer study={study} nextStudy={nextStudy} />
      </main>

      <SiteFooter />
    </div>
  );
}
