"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Pure mind-relieving ambient geometric motion accents for generous negative spaces.
 * Zero heavy WebGL, zero visual UI boxes, zero distraction — honors prefers-reduced-motion.
 */
export function AmbientCrystal({
  variant = "facet",
  tone = "light",
  className,
}: {
  variant?: "facet" | "ripple" | "prism-line";
  tone?: "light" | "dark";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const strokeMain = tone === "dark" ? "rgba(157,184,201,0.34)" : "rgba(53,89,110,0.22)";
  const strokeSoft = tone === "dark" ? "rgba(244,242,236,0.12)" : "rgba(20,21,24,0.09)";
  const fillSoft = tone === "dark" ? "rgba(157,184,201,0.06)" : "rgba(53,89,110,0.04)";

  if (variant === "ripple") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none flex items-center justify-center select-none", className)}
      >
        <svg viewBox="0 0 280 280" className="h-full w-full" fill="none">
          {[42, 74, 106, 134].map((r, i) => (
            <motion.circle
              key={r}
              cx="140"
              cy="140"
              r={r}
              stroke={i % 2 === 0 ? strokeMain : strokeSoft}
              strokeWidth="1"
              animate={
                reduce
                  ? undefined
                  : {
                      scale: [0.94, 1.04, 0.94],
                      opacity: [0.28, 0.85, 0.28],
                    }
              }
              transition={{
                duration: 6.5 + i * 0.9,
                delay: i * 0.65,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "140px 140px" }}
            />
          ))}
          <motion.circle
            cx="140"
            cy="140"
            r="5"
            fill={tone === "dark" ? "#9db8c9" : "#35596e"}
            animate={reduce ? undefined : { opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>
    );
  }

  if (variant === "prism-line") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none flex items-center justify-center select-none", className)}
      >
        <svg viewBox="0 0 320 120" className="h-full w-full" fill="none">
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M 10 ${56 + i * 10} C 90 ${18 + i * 14}, 210 ${100 - i * 16}, 310 ${52 + i * 8}`}
              stroke={i === 1 ? strokeMain : strokeSoft}
              strokeWidth={i === 1 ? "1.3" : "0.9"}
              animate={
                reduce
                  ? undefined
                  : {
                      y: [0, i % 2 === 0 ? -5 : 5, 0],
                      opacity: [0.35, 0.95, 0.35],
                    }
              }
              transition={{
                duration: 7 + i,
                delay: i * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </div>
    );
  }

  // Default: calm rotating faceted crystal wireframe
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none flex items-center justify-center select-none", className)}
    >
      <motion.svg
        viewBox="0 0 220 260"
        className="h-full w-full"
        fill="none"
        animate={
          reduce
            ? undefined
            : {
                y: [0, -10, 0],
                rotate: [-3, 3, -3],
              }
        }
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Outer translucent diamond prism */}
        <polygon
          points="110,16 186,98 110,244 34,98"
          fill={fillSoft}
          stroke={strokeMain}
          strokeWidth="1"
        />
        {/* Inner architectural facet planes */}
        <polygon
          points="110,16 146,102 110,244 74,102"
          fill={fillSoft}
          stroke={strokeSoft}
          strokeWidth="0.9"
        />
        <line x1="34" y1="98" x2="186" y2="98" stroke={strokeMain} strokeWidth="0.9" />
        <line x1="74" y1="102" x2="110" y2="16" stroke={strokeSoft} strokeWidth="0.8" />
        <line x1="146" y1="102" x2="110" y2="16" stroke={strokeSoft} strokeWidth="0.8" />
        <line x1="110" y1="98" x2="110" y2="244" stroke={strokeSoft} strokeWidth="0.8" />
        {/* Delicate core point */}
        <motion.circle
          cx="110"
          cy="100"
          r="3.2"
          fill={tone === "dark" ? "#9db8c9" : "#35596e"}
          animate={reduce ? undefined : { opacity: [0.25, 0.9, 0.25], scale: [0.85, 1.3, 0.85] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "110px 100px" }}
        />
      </motion.svg>
    </div>
  );
}
