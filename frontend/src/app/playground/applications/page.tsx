import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  ProcessComparisonSlider,
  StickyBusinessStorytelling,
} from "@/components/editorial/BusinessStorytelling";
import { BUSINESS_APPLICATIONS_INTRO } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";

export default function ApplicationsPlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 text-[#111418] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1380px]">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#111418]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Playground Hub
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              05 / Business Applications (6 Scenarios)
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Sticky Storytelling & Process Comparison
            </h1>
          </div>
          <Badge variant="default">react-compare-slider • MIT</Badge>
        </div>

        <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#4a525d] sm:text-lg">
          {BUSINESS_APPLICATIONS_INTRO}
        </p>

        <section className="mt-10">
          <StickyBusinessStorytelling />
        </section>

        <section className="mt-20">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            Interactive Before & After Comparison
          </p>
          <ProcessComparisonSlider />
        </section>
      </div>
    </main>
  );
}
