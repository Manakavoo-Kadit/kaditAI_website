import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StaticPoster } from "@/components/visual/StaticPoster";
import { AgentWorkflowSim } from "@/components/demos/SimulationPreviews";
import { Badge } from "@/components/ui/badge";

export default function FallbacksPlaygroundPage() {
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
              08 / Resilience & Accessibility Fallbacks
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Static, Reduced-Motion & WebGL-Off States
            </h1>
          </div>
          <Badge variant="ok">Zero Three.js Download on Fallback</Badge>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="overflow-hidden rounded-2xl border border-black/10">
            <div className="h-56">
              <StaticPoster variant="prism" tone="dark" label="Prism • Dark" />
            </div>
            <p className="bg-white px-4 py-3 text-xs text-[#4a525d]">
              Glass Prism fallback (dark obsidian)
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/10">
            <div className="h-56">
              <StaticPoster variant="relief" tone="light" label="Relief • Plaster" />
            </div>
            <p className="bg-white px-4 py-3 text-xs text-[#4a525d]">
              Bas-Relief fallback (warm plaster)
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/10">
            <div className="h-56">
              <StaticPoster variant="relief" tone="dark" label="Relief • Basalt" />
            </div>
            <p className="bg-white px-4 py-3 text-xs text-[#4a525d]">
              Bas-Relief fallback (dark basalt)
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/10">
            <div className="h-56">
              <StaticPoster variant="shader" tone="dark" label="Shader • Dark" />
            </div>
            <p className="bg-white px-4 py-3 text-xs text-[#4a525d]">
              Shader Field fallback (CSS gradient + grain)
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
            Forced Reduced-Motion Agent Workflow (Static Connector Paths)
          </p>
          <AgentWorkflowSim forceReducedMotion />
        </div>
      </div>
    </main>
  );
}
