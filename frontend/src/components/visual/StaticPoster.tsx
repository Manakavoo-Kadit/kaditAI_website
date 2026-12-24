"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type MotifVariant = "prism" | "relief" | "shader";

interface StaticPosterProps {
  variant?: MotifVariant;
  tone?: "dark" | "light";
  label?: string;
  className?: string;
}

/**
 * Architectural static fallback poster for mobile, reduced-motion, WebGL-off,
 * or pre-hydration SSR frame (zero Three.js download, instant LCP).
 */
export function StaticPoster({
  variant = "prism",
  tone = "dark",
  label,
  className,
}: StaticPosterProps) {
  const isLight = tone === "light";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        isLight ? "bg-[#e9e7e1]" : "bg-[#090b0e]",
        className
      )}
    >
      {/* Subtle architectural radial lighting */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(65% 60% at 62% 45%, rgba(255,255,255,0.85) 0%, rgba(233,231,225,0) 70%), radial-gradient(50% 45% at 32% 70%, rgba(59,98,122,0.08) 0%, transparent 65%)"
            : "radial-gradient(62% 58% at 60% 42%, rgba(139,174,196,0.18) 0%, rgba(9,11,14,0) 72%), radial-gradient(45% 45% at 35% 70%, rgba(244,243,239,0.07) 0%, transparent 68%)",
        }}
      />

      {variant === "prism" && (
        <svg
          viewBox="0 0 420 420"
          className="relative h-[80%] w-[80%] max-w-[420px]"
          fill="none"
        >
          <defs>
            <linearGradient id="slab-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isLight ? "#ffffff" : "#dce8ef"} stopOpacity={isLight ? "0.85" : "0.28"} />
              <stop offset="55%" stopColor={isLight ? "#c6d3dc" : "#8baec4"} stopOpacity={isLight ? "0.35" : "0.10"} />
              <stop offset="100%" stopColor={isLight ? "#111418" : "#090b0e"} stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="slab-b" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isLight ? "#ffffff" : "#f4f3ef"} stopOpacity={isLight ? "0.9" : "0.34"} />
              <stop offset="100%" stopColor={isLight ? "#3b627a" : "#8baec4"} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {/* Three interlocking glass planes — Explore / Engineer / Solve */}
          <g transform="translate(210 210)">
            <rect
              x="-115"
              y="-145"
              width="150"
              height="290"
              rx="10"
              transform="rotate(-14)"
              fill="url(#slab-a)"
              stroke={isLight ? "rgba(17,20,24,0.18)" : "rgba(244,243,239,0.28)"}
              strokeWidth="1"
            />
            <rect
              x="-65"
              y="-125"
              width="148"
              height="260"
              rx="10"
              transform="rotate(4)"
              fill="url(#slab-b)"
              stroke={isLight ? "rgba(59,98,122,0.38)" : "rgba(139,174,196,0.52)"}
              strokeWidth="1.2"
            />
            <rect
              x="-12"
              y="-95"
              width="124"
              height="220"
              rx="10"
              transform="rotate(18)"
              fill="url(#slab-a)"
              stroke={isLight ? "rgba(17,20,24,0.22)" : "rgba(244,243,239,0.35)"}
              strokeWidth="1"
            />
          </g>
        </svg>
      )}

      {variant === "relief" && (
        <svg
          viewBox="0 0 420 420"
          className="relative h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {Array.from({ length: 14 }).map((_, i) => {
            const offset = i * 26 + 32;
            const d = `M -20 ${offset} C 100 ${offset - 36}, 200 ${offset + 44}, 320 ${offset - 18} S 410 ${offset + 22}, 460 ${offset - 10}`;
            return (
              <path
                key={i}
                d={d}
                stroke={
                  isLight
                    ? `rgba(17,20,24,${0.06 + (i % 3) * 0.045})`
                    : `rgba(244,243,239,${0.06 + (i % 3) * 0.05})`
                }
                strokeWidth="1.25"
              />
            );
          })}
          <circle
            cx="235"
            cy="205"
            r="96"
            fill={isLight ? "rgba(255,255,255,0.45)" : "rgba(139,174,196,0.08)"}
            stroke={isLight ? "rgba(17,20,24,0.14)" : "rgba(244,243,239,0.2)"}
          />
        </svg>
      )}

      {variant === "shader" && (
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(125deg, #eeede8 0%, #dce4e9 45%, #f7f6f2 100%)"
              : "linear-gradient(125deg, #090b0e 0%, #15222c 42%, #0e1318 75%, #090b0e 100%)",
          }}
        />
      )}

      <div className="kadit-grain absolute inset-0" />

      {label && (
        <span
          className={cn(
            "absolute bottom-4 right-4 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em]",
            isLight
              ? "border-black/15 bg-white/75 text-[#4a525d]"
              : "border-white/15 bg-[#090b0e]/75 text-[#b2b8c0]"
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
