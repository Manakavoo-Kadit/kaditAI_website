"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Single shared Back-to-Top button across the website.
 * Appears smoothly after scrolling >420px, detects surface contrast underneath,
 * respects prefers-reduced-motion, and stays fully keyboard accessible.
 */
export function BackToTop() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > 420);

      const probeY = window.innerHeight - 44;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-surface]")
      );
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setOnDark(el.dataset.surface === "dark");
          return;
        }
      }
      setOnDark(false);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          transition={{ duration: prefersReduced ? 0.08 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium tracking-[0.02em] shadow-[0_12px_32px_-10px_rgba(8,10,15,0.28)] backdrop-blur-md transition-colors duration-200 cursor-pointer sm:right-8 sm:bottom-[max(2rem,env(safe-area-inset-bottom))]",
            onDark
              ? "border-white/20 bg-[#080a0f]/80 text-[#f4f2ec] hover:border-[#02a5e7] hover:text-[#02a5e7]"
              : "border-black/15 bg-[#f5f3ee]/88 text-[#141518] hover:border-[#006b97] hover:text-[#006b97]"
          )}
        >
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span className="hidden sm:inline">Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
