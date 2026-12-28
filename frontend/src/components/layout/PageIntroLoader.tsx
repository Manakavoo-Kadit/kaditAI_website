"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const SESSION_KEY = "kadit_intro_seen";
const BLADES = [0, 1, 2, 3, 4];

/**
 * Glitch-free architectural 5-blade shutter + optical meridian opening sequence.
 *
 * Zero-flash guarantee:
 * A tiny synchronous script in layout.tsx sets `html[data-kadit-intro="play"|"skip"]`
 * BEFORE first paint. CSS hides `.kadit-intro-root` immediately for repeat visits
 * and `prefers-reduced-motion`, while first-time visitors see the closed obsidian
 * aperture on Frame 0 (never flashing the hero before covering it).
 */
export function PageIntroLoader() {
  const [phase, setPhase] = useState<"closed" | "split" | "done">("closed");

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.kaditIntro !== "play") {
      setPhase("done");
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }

    // Hold briefly as meridian light slices down center seam, then part all 5 blades
    const splitTimer = window.setTimeout(() => setPhase("split"), 520);
    const doneTimer = window.setTimeout(() => {
      html.dataset.kaditIntro = "done";
      setPhase("done");
    }, 1480);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      data-testid="page-intro-loader"
      data-phase={phase}
      className="kadit-intro-root pointer-events-none fixed inset-0 z-[80] flex overflow-hidden"
    >
      {/* 5 staggered architectural shutter blades parting alternately up / down */}
      {BLADES.map((idx) => {
        const goesUp = idx % 2 === 0;
        // Center blade parts first (0ms), outer blades ripple symmetrically outward
        const distanceFromCenter = Math.abs(idx - 2);
        const delay = distanceFromCenter * 0.065;

        return (
          <motion.div
            key={idx}
            initial={{ y: "0%" }}
            animate={
              phase === "split"
                ? { y: goesUp ? "-102%" : "102%" }
                : { y: "0%" }
            }
            transition={{
              duration: 0.72,
              delay,
              ease: [0.77, 0, 0.175, 1],
            }}
            className="relative h-full flex-1 border-r border-white/[0.045] last:border-r-0"
            style={{
              backgroundColor: idx % 2 === 0 ? "#080a0f" : "#0b0e14",
            }}
          />
        );
      })}

      {/* Razor-thin vertical optical meridian framing the center wordmark cleanly (zero letter overlap) */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0.9 }}
        animate={
          phase === "split"
            ? { scaleY: 1, opacity: 0 }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          phase === "split"
            ? { duration: 0.28, ease: "easeOut" }
            : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
        }
        className="absolute top-0 bottom-[57%] left-1/2 w-[1.5px] -translate-x-1/2 origin-top bg-gradient-to-b from-transparent via-[#02a5e7]/80 to-[#02a5e7]"
      />
      <motion.div
        initial={{ scaleY: 0, opacity: 0.9 }}
        animate={
          phase === "split"
            ? { scaleY: 1, opacity: 0 }
            : { scaleY: 1, opacity: 1 }
        }
        transition={
          phase === "split"
            ? { duration: 0.28, ease: "easeOut" }
            : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
        }
        className="absolute top-[57%] bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 origin-bottom bg-gradient-to-t from-transparent via-[#02a5e7]/80 to-[#02a5e7]"
      />

      {/* Split-seam typographic wordmark parting gently left & right as shutters open */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <div className="flex items-baseline gap-0 text-[clamp(1.65rem,4vw,2.65rem)] font-medium tracking-[0.06em]">
          <motion.span
            translate="no"
            initial={{ x: 0, opacity: 1 }}
            animate={
              phase === "split"
                ? { x: -48, opacity: 0 }
                : { x: 0, opacity: 1 }
            }
            transition={{ duration: 0.46, ease: [0.77, 0, 0.175, 1] }}
            className="text-[#f4f2ec]"
          >
            KADIT
          </motion.span>
          <motion.span
            translate="no"
            initial={{ x: 0, opacity: 1 }}
            animate={
              phase === "split"
                ? { x: 48, opacity: 0 }
                : { x: 0, opacity: 1 }
            }
            transition={{ duration: 0.46, ease: [0.77, 0, 0.175, 1] }}
            className="text-[#02a5e7]"
          >
            .ai
          </motion.span>
        </div>
      </div>
    </div>
  );
}
