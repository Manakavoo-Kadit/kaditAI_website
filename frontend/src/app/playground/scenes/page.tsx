"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LazySceneHost } from "@/components/visual/LazySceneHost";
import type { MotifVariant } from "@/components/visual/StaticPoster";
import type { PrismMaterialPreset } from "@/components/visual/ThreeSlabPrism";
import type { ReliefTone } from "@/components/visual/BasReliefSurface";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function ScenesPlaygroundPage() {
  const [variant, setVariant] = useState<MotifVariant>("prism");
  const [prismPreset, setPrismPreset] = useState<PrismMaterialPreset>("mineral");
  const [reliefTone, setReliefTone] = useState<ReliefTone>("basalt");
  const [shaderTone, setShaderTone] = useState<"dark" | "light">("dark");
  const [forceFallback, setForceFallback] = useState(false);
  const [forceReduced, setForceReduced] = useState(false);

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
              01 / Signature 3D Lab
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Architectural Motifs & Fallbacks
            </h1>
          </div>
          <Badge variant="default">R3F v9 + Drei v10 • MIT • Zero Watermarks</Badge>
        </div>

        {/* Interactive controls */}
        <div className="my-6 flex flex-wrap items-center gap-3">
          {(
            [
              { id: "prism", label: "Three-Slab Glass Prism" },
              { id: "relief", label: "Bas-Relief Stone Surface" },
              { id: "shader", label: "Shader Field" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setVariant(item.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
                variant === item.id
                  ? "border-[#111418] bg-[#111418] text-[#f7f6f2]"
                  : "border-black/15 bg-white text-[#4a525d] hover:border-black/40"
              )}
            >
              {item.label}
            </button>
          ))}

          <span className="mx-1 hidden h-5 w-px bg-black/15 sm:block" />

          {variant === "prism" &&
            (["mineral", "monochrome", "frosted"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrismPreset(p)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
                  prismPreset === p
                    ? "border-[#3b627a] bg-[#3b627a]/10 text-[#2d4e62]"
                    : "border-black/10 text-[#636c78]"
                )}
              >
                {p}
              </button>
            ))}

          {variant === "relief" &&
            (["basalt", "plaster"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setReliefTone(t)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
                  reliefTone === t
                    ? "border-[#3b627a] bg-[#3b627a]/10 text-[#2d4e62]"
                    : "border-black/10 text-[#636c78]"
                )}
              >
                {t}
              </button>
            ))}

          {variant === "shader" &&
            (["dark", "light"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setShaderTone(t)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
                  shaderTone === t
                    ? "border-[#3b627a] bg-[#3b627a]/10 text-[#2d4e62]"
                    : "border-black/10 text-[#636c78]"
                )}
              >
                {t}
              </button>
            ))}

          <span className="mx-1 hidden h-5 w-px bg-black/15 sm:block" />

          <button
            type="button"
            onClick={() => setForceFallback((v) => !v)}
            className={cn(
              "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
              forceFallback
                ? "border-[#8a4b16] bg-[#fdf4ec] text-[#8a4b16]"
                : "border-black/15 text-[#4a525d]"
            )}
          >
            Static Fallback: {forceFallback ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setForceReduced((v) => !v)}
            className={cn(
              "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
              forceReduced
                ? "border-[#8a4b16] bg-[#fdf4ec] text-[#8a4b16]"
                : "border-black/15 text-[#4a525d]"
            )}
          >
            Reduced Motion: {forceReduced ? "ON" : "OFF"}
          </button>
        </div>

        {/* Main interactive viewport */}
        <div
          data-surface={
            (variant === "relief" && reliefTone === "plaster") ||
            (variant === "shader" && shaderTone === "light")
              ? "light"
              : "dark"
          }
          className="relative h-[480px] overflow-hidden rounded-[26px] border border-black/10 bg-[#090b0e] sm:h-[560px]"
        >
          <LazySceneHost
            variant={variant}
            prismPreset={prismPreset}
            reliefTone={reliefTone}
            shaderTone={shaderTone}
            forceFallback={forceFallback}
            forceReducedMotion={forceReduced}
          />
          <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em]">
            <span
              className={cn(
                "rounded-full border px-3 py-1 backdrop-blur-md",
                (variant === "relief" && reliefTone === "plaster") ||
                  (variant === "shader" && shaderTone === "light")
                  ? "border-black/15 bg-white/75 text-[#4a525d]"
                  : "border-white/15 bg-[#090b0e]/70 text-[#b2b8c0]"
              )}
            >
              Move pointer to inspect lighting
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 backdrop-blur-md",
                (variant === "relief" && reliefTone === "plaster") ||
                  (variant === "shader" && shaderTone === "light")
                  ? "border-black/15 bg-white/75 text-[#4a525d]"
                  : "border-white/15 bg-[#090b0e]/70 text-[#8baec4]"
              )}
            >
              {variant === "prism"
                ? `Glass Prism • ${prismPreset}`
                : variant === "relief"
                  ? `Bas-Relief • ${reliefTone}`
                  : `Shader Field • ${shaderTone}`}
            </span>
          </div>
        </div>

        {/* Comparison notes */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#3b627a]">
              Three-Slab Glass Prism
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4a525d]">
              Three interlocking refractive planes physically echo{" "}
              <em>Explore · Engineer · Solve</em> around a dark obsidian core.
              Uses Drei <code>Lightformer</code> (0 KB HDRI download).
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#3b627a]">
              Bas-Relief Stone Surface
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4a525d]">
              Architectural sculpted relief under grazing studio light. Lighter
              on GPU than transmission glass; works in both basalt dark and
              plaster light modes.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#3b627a]">
              Shader Field
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4a525d]">
              Calm procedural GLSL satin wave surface with subtle grain. Lowest
              GPU draw; ideal as a secondary band or dark-to-light seam
              transition.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
