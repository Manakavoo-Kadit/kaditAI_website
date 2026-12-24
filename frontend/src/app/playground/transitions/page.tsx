"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { TextReveal } from "@/components/magicui/text-reveal";
import { InView } from "@/components/motion-primitives/in-view";
import { LazySceneHost } from "@/components/visual/LazySceneHost";
import { ENTRY_COPY } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function TransitionsPlaygroundPage() {
  const [replayKey, setReplayKey] = useState(0);
  const [forceReduced, setForceReduced] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#111418]">
      <div className="mx-auto max-w-[1380px] px-4 pt-10 sm:px-8 md:px-12 lg:px-16">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#111418]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Playground Hub
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              07 / Motion & Transitions Lab
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Dark-to-Light & Editorial Reveals
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay TextEffect
            </Button>
            <Button
              type="button"
              variant={forceReduced ? "mineral" : "outline"}
              size="sm"
              onClick={() => setForceReduced((r) => !r)}
            >
              Reduced Motion: {forceReduced ? "ON" : "OFF"}
            </Button>
          </div>
        </div>
      </div>

      {/* Dark opening band transitioning via Shader Field seam into light */}
      <section
        data-surface="dark"
        className="mt-10 bg-[#090b0e] px-4 py-24 text-[#f4f3ef] sm:px-8 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1380px] space-y-6">
          <Badge variant="dark">Motion Primitives TextEffect • Line Reveal</Badge>
          <TextEffect
            key={replayKey}
            as="h2"
            per="line"
            forceReducedMotion={forceReduced}
            className="max-w-[20ch] text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em]"
          >
            {`${ENTRY_COPY.openingLine1}\n${ENTRY_COPY.openingLine2}`}
          </TextEffect>
          <p className="max-w-[54ch] text-sm text-[#b2b8c0]">
            Accessible semantic text exposed cleanly via <code>aria-label</code>{" "}
            — animated line spans hidden from screen readers.
          </p>
        </div>
      </section>

      {/* Shader Field calm atmospheric seam */}
      <div className="relative h-28 w-full overflow-hidden">
        <LazySceneHost
          variant="shader"
          shaderTone="light"
          forceReducedMotion={forceReduced}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090b0e] via-transparent to-[#f7f6f2]" />
      </div>

      {/* Light editorial scroll reveal */}
      <section className="mx-auto max-w-[1380px] px-4 py-24 sm:px-8 md:px-12 lg:px-16">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
          Magic UI TextReveal • Native Scroll Progression (Zero Hijacking)
        </p>
        <TextReveal
          text={ENTRY_COPY.identityReveal}
          forceReducedMotion={forceReduced}
          className="max-w-[26ch] text-[clamp(1.75rem,3.4vw,3rem)] text-[#111418]"
        />

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {ENTRY_COPY.triad.map((item, idx) => (
            <InView
              key={item.title}
              delay={forceReduced ? 0 : idx * 0.08}
              className="border-t border-black/15 pt-6"
            >
              <span className="font-mono text-xs text-[#636c78]">
                {item.index}
              </span>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a525d]">
                {item.description}
              </p>
            </InView>
          ))}
        </div>
      </section>
    </main>
  );
}
