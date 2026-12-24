"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  CapabilitiesMorphingIndex,
  CapabilitiesOrbitExplorer,
} from "@/components/atlas/CapabilitiesAtlas";
import { AI_POSSIBILITIES_INTRO } from "@/content/site-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function AtlasPlaygroundPage() {
  const [mode, setMode] = useState<"index" | "orbit">("index");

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
              04 / AI Possibilities Atlas (9 Domains)
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Progressive Capability Exploration
            </h1>
          </div>
          <Badge variant="default">Avoids Generic Card Grids</Badge>
        </div>

        <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#4a525d]">
          {AI_POSSIBILITIES_INTRO}
        </p>

        <div className="my-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setMode("index")}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium cursor-pointer",
              mode === "index"
                ? "border-[#111418] bg-[#111418] text-[#f7f6f2]"
                : "border-black/15 bg-white text-[#4a525d]"
            )}
          >
            Variant A: MorphingDialog Numbered Index
          </button>
          <button
            type="button"
            onClick={() => setMode("orbit")}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium cursor-pointer",
              mode === "orbit"
                ? "border-[#111418] bg-[#111418] text-[#f7f6f2]"
                : "border-black/15 bg-white text-[#4a525d]"
            )}
          >
            Variant B: OrbitingCircles Spatial Explorer
          </button>
        </div>

        {mode === "index" ? (
          <CapabilitiesMorphingIndex showIntro={false} />
        ) : (
          <CapabilitiesOrbitExplorer />
        )}
      </div>
    </main>
  );
}
