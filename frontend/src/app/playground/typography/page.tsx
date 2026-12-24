import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AI_POSSIBILITIES, ENTRY_COPY, SIMULATION_SHARED_CONTROLS } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";

function SpecimenCard({
  fontAttr,
  title,
  meta,
}: {
  fontAttr: "instrument" | "geist";
  title: string;
  meta: string;
}) {
  return (
    <div
      data-font={fontAttr}
      style={{
        fontFamily:
          fontAttr === "instrument"
            ? "var(--font-instrument-sans), sans-serif"
            : "var(--font-geist-sans), sans-serif",
      }}
      className="flex flex-col gap-8 rounded-[24px] border border-black/10 bg-white p-6 sm:p-9"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
        <span
          style={{
            fontFamily:
              fontAttr === "instrument"
                ? "var(--font-ibm-plex-mono), monospace"
                : "var(--font-geist-mono), monospace",
          }}
          className="text-xs uppercase tracking-[0.08em] text-[#3b627a]"
        >
          {title}
        </span>
        <Badge variant="default">{meta}</Badge>
      </div>

      {/* Display H1 */}
      <div className="space-y-2">
        <span
          style={{
            fontFamily:
              fontAttr === "instrument"
                ? "var(--font-ibm-plex-mono), monospace"
                : "var(--font-geist-mono), monospace",
          }}
          className="text-[10px] uppercase tracking-[0.08em] text-[#636c78]"
        >
          Display XL — Opening Statement
        </span>
        <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#111418]">
          {ENTRY_COPY.openingLine1} {ENTRY_COPY.openingLine2}
        </h2>
      </div>

      {/* Dark preview strip */}
      <div
        data-surface="dark"
        className="rounded-2xl bg-[#090b0e] p-6 text-[#f4f3ef]"
      >
        <p
          style={{
            fontFamily:
              fontAttr === "instrument"
                ? "var(--font-ibm-plex-mono), monospace"
                : "var(--font-geist-mono), monospace",
          }}
          className="text-[11px] uppercase tracking-[0.08em] text-[#8baec4]"
        >
          01 / Identity Reveal — {SIMULATION_SHARED_CONTROLS.badge}
        </p>
        <p className="mt-3 text-lg leading-[1.45] tracking-[-0.01em] text-[#f4f3ef]">
          {ENTRY_COPY.identityReveal}
        </p>
      </div>

      {/* Capability & body specimen */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-black/10 pb-2">
          <span className="text-xl font-medium tracking-[-0.02em]">
            {AI_POSSIBILITIES[1].title}
          </span>
          <span
            style={{
              fontFamily:
                fontAttr === "instrument"
                  ? "var(--font-ibm-plex-mono), monospace"
                  : "var(--font-geist-mono), monospace",
            }}
            className="text-[11px] uppercase tracking-[0.08em] text-[#636c78]"
          >
            {AI_POSSIBILITIES[1].index} / {AI_POSSIBILITIES[1].shortTag}
          </span>
        </div>
        <p className="max-w-[52ch] text-[15px] leading-[1.65] text-[#4a525d]">
          {AI_POSSIBILITIES[1].description}
        </p>
      </div>

      {/* Triad */}
      <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
        {ENTRY_COPY.triad.map((t) => (
          <div key={t.title}>
            <span
              style={{
                fontFamily:
                  fontAttr === "instrument"
                    ? "var(--font-ibm-plex-mono), monospace"
                    : "var(--font-geist-mono), monospace",
              }}
              className="text-[10px] text-[#636c78]"
            >
              {t.index}
            </span>
            <p className="mt-1 text-base font-medium tracking-[-0.015em]">
              {t.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TypographyPlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 text-[#111418] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1380px]">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#111418]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Playground Hub
        </Link>

        <div className="mt-6 border-b border-black/10 pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            02 / Typography Comparison
          </p>
          <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
            Side-by-Side Editorial Pairings
          </h1>
          <p className="mt-3 max-w-[60ch] text-sm text-[#4a525d] sm:text-base">
            Both pairings are SIL OFL 1.1 and self-hosted via{" "}
            <code>next/font/google</code> with zero runtime CDN requests.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <SpecimenCard
            fontAttr="instrument"
            title="Instrument Sans + IBM Plex Mono"
            meta="Primary Candidate"
          />
          <SpecimenCard
            fontAttr="geist"
            title="Geist + Geist Mono"
            meta="Secondary Candidate"
          />
        </div>
      </div>
    </main>
  );
}
