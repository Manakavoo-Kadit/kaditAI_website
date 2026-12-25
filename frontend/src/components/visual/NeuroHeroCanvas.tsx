"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useCanUseWebGL } from "@/lib/hooks";

const NeuroNoiseShader = dynamic(
  () =>
    import("@paper-design/shaders-react").then((m) => ({
      default: m.NeuroNoise,
    })),
  { ssr: false }
);

/**
 * Live Paper Shaders NeuroNoise hero backdrop (Apache 2.0, ~8.4 KB).
 * Deep obsidian canvas with cobalt neural veins and a warm terracotta shimmer at intersections.
 * Automatically falls back to static atmospheric gradient when reduced-motion or WebGL-off.
 */
export function NeuroHeroCanvas({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const canWebGL = useCanUseWebGL(false);

  return (
    <div
      aria-hidden="true"
      className={className ?? "absolute inset-0 overflow-hidden bg-[#080a0f]"}
    >
      {/* Rich CSS fallback & base glow layer (instant LCP before shader hydrates) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 60% at 72% 40%, rgba(45,95,168,0.42) 0%, rgba(8,10,15,0) 70%), radial-gradient(42% 44% at 24% 72%, rgba(184,86,58,0.22) 0%, rgba(8,10,15,0) 68%), radial-gradient(50% 45% at 50% 10%, rgba(78,122,97,0.16) 0%, rgba(8,10,15,0) 65%)",
        }}
      />

      {canWebGL && (
        <div className="absolute inset-0 opacity-95">
          <NeuroNoiseShader
            style={{ width: "100%", height: "100%" }}
            colorBack="#080a0f"
            colorMid="#2d5fa8"
            colorFront="#e49174"
            brightness={0.09}
            contrast={0.34}
            scale={1.15}
            speed={prefersReduced ? 0 : 0.42}
          />
        </div>
      )}

      {/* Quiet radial vignette protecting headline contrast (>15:1) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(85% 80% at 50% 48%, rgba(8,10,15,0.12) 0%, rgba(8,10,15,0.72) 100%)",
        }}
      />
      <div className="kadit-grain absolute inset-0" />
    </div>
  );
}
