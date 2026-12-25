"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export type ArtifactVariant =
  | "crystal-shard"
  | "optical-lens"
  | "orbital-triad"
  | "prism-ring";

export type ArtifactAccent = "cobalt" | "terracotta" | "sage" | "amber";

const ACCENT_HEX: Record<ArtifactAccent, { light: string; dark: string }> = {
  cobalt: { light: "#2d5fa8", dark: "#7ca6e8" },
  terracotta: { light: "#b8563a", dark: "#e49174" },
  sage: { light: "#3f6d54", dark: "#87b99d" },
  amber: { light: "#965c1d", dark: "#e2b071" },
};

/**
 * Floating scroll- & hover-reactive geometric crystals and optical lens artifacts.
 * Placed organically in open breathing spaces — zero UI card/box clutter.
 */
export function FloatingArtifact({
  variant = "optical-lens",
  accent = "cobalt",
  tone = "light",
  drift = 38,
  className,
}: {
  variant?: ArtifactVariant;
  accent?: ArtifactAccent;
  tone?: "light" | "dark";
  drift?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const color = tone === "dark" ? ACCENT_HEX[accent].dark : ACCENT_HEX[accent].light;
  const muted = tone === "dark" ? "rgba(244,242,236,0.16)" : "rgba(20,21,24,0.13)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("inline-flex items-center justify-center select-none", className)}
    >
      <motion.div
        style={reduce ? undefined : { y, rotate }}
        whileHover={reduce ? undefined : { scale: 1.09, rotate: 8 }}
        transition={{ type: "spring", stiffness: 190, damping: 20 }}
        className="group h-full w-full cursor-default"
      >
        {variant === "optical-lens" && (
          <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
            <defs>
              <radialGradient id={`lens-${accent}`} cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor={color} stopOpacity="0.22" />
                <stop offset="70%" stopColor={color} stopOpacity="0.04" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="110" cy="110" r="88" fill={`url(#lens-${accent})`} stroke={muted} strokeWidth="1" />
            <circle cx="110" cy="110" r="62" stroke={color} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="110" cy="110" r="34" stroke={color} strokeOpacity="0.7" strokeWidth="1.2" />
            <circle cx="110" cy="110" r="6" fill={color} fillOpacity="0.85" />
            <line x1="22" y1="110" x2="48" y2="110" stroke={muted} strokeWidth="1" />
            <line x1="172" y1="110" x2="198" y2="110" stroke={muted} strokeWidth="1" />
          </svg>
        )}

        {variant === "crystal-shard" && (
          <svg viewBox="0 0 200 240" className="h-full w-full" fill="none">
            <polygon
              points="100,14 176,92 100,226 24,92"
              fill={color}
              fillOpacity="0.08"
              stroke={color}
              strokeOpacity="0.58"
              strokeWidth="1.1"
            />
            <polygon
              points="100,14 136,96 100,226 64,96"
              fill={color}
              fillOpacity="0.06"
              stroke={muted}
              strokeWidth="0.9"
            />
            <line x1="24" y1="92" x2="176" y2="92" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
            <line x1="100" y1="14" x2="100" y2="226" stroke={muted} strokeWidth="0.8" />
            <circle cx="100" cy="92" r="4" fill={color} />
          </svg>
        )}

        {variant === "orbital-triad" && (
          <svg viewBox="0 0 240 200" className="h-full w-full" fill="none">
            <ellipse cx="120" cy="100" rx="92" ry="42" transform="rotate(-18 120 100)" stroke={muted} strokeWidth="1" />
            <ellipse cx="120" cy="100" rx="88" ry="38" transform="rotate(24 120 100)" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="120" cy="100" r="14" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.2" />
            <circle cx="48" cy="126" r="5" fill="#e49174" />
            <circle cx="192" cy="74" r="5" fill="#87b99d" />
            <circle cx="158" cy="134" r="4" fill={color} />
          </svg>
        )}

        {variant === "prism-ring" && (
          <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
            <rect
              x="44"
              y="44"
              width="112"
              height="112"
              rx="18"
              transform="rotate(14 100 100)"
              fill={color}
              fillOpacity="0.06"
              stroke={muted}
              strokeWidth="1"
            />
            <rect
              x="56"
              y="56"
              width="88"
              height="88"
              rx="16"
              transform="rotate(-12 100 100)"
              fill={color}
              fillOpacity="0.08"
              stroke={color}
              strokeOpacity="0.58"
              strokeWidth="1.15"
            />
            <circle cx="100" cy="100" r="16" stroke={color} strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="100" cy="100" r="3.5" fill={color} />
          </svg>
        )}
      </motion.div>
    </div>
  );
}
