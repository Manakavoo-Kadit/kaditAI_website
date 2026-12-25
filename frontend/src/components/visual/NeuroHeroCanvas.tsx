"use client";

import React, { useEffect, useRef, useState } from "react";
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
 * Synced to the site-wide obsidian (#080A0F) + signature KADIT blue (#02A5E7)
 * + cool silver-ice (#C8ECFC) neural sheen so the hero harmonizes cleanly with
 * every section and the monumental footer. Unmounts WebGL loop cleanly when
 * offscreen via IntersectionObserver so GPU activity drops to zero when scrolled past.
 */
export function NeuroHeroCanvas({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const canWebGL = useCanUseWebGL(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldRenderShader = canWebGL && inView && !prefersReduced;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-shader-active={shouldRenderShader ? "true" : "false"}
      className={className ?? "absolute inset-0 overflow-hidden bg-[#080a0f]"}
    >
      {/* Rich CSS fallback & base obsidian-blue glow layer (instant LCP + zero GPU when offscreen) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 60% at 72% 38%, rgba(2,165,231,0.34) 0%, rgba(8,10,15,0) 70%), radial-gradient(48% 46% at 24% 72%, rgba(4,78,118,0.28) 0%, rgba(8,10,15,0) 68%), radial-gradient(38% 36% at 56% 18%, rgba(168,224,249,0.12) 0%, rgba(8,10,15,0) 65%)",
        }}
      />

      {shouldRenderShader && (
        <div className="absolute inset-0 opacity-92">
          <NeuroNoiseShader
            style={{ width: "100%", height: "100%" }}
            colorBack="#080a0f"
            colorMid="#02a5e7"
            colorFront="#c8ecfc"
            brightness={0.05}
            contrast={0.36}
            scale={1.15}
            speed={0.42}
          />
        </div>
      )}

      {/* Subtle deep-slate blue veil unifying the hero with the sections below */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(54% 48% at 18% 82%, rgba(2,107,153,0.16) 0%, transparent 68%)",
        }}
      />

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
