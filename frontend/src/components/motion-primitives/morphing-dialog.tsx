/**
 * Adapted from Motion Primitives MorphingDialog (MIT License — https://github.com/ibelick/motion-primitives)
 * Accessible focus management, Escape key close, and reduced-motion friendly layout transition.
 */
"use client";

import React, { useEffect, useId, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MorphingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  layoutId?: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}

export function MorphingDialog({
  open,
  onOpenChange,
  layoutId,
  title,
  eyebrow,
  children,
  className,
}: MorphingDialogProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => closeRef.current?.focus(), 40);

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onOpenChange(false);
      };
      window.addEventListener("keydown", onKey);

      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", onKey);
        previousFocusRef.current?.focus();
      };
    }
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-[#090b0e]/50 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            layoutId={prefersReduced ? undefined : layoutId}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative z-10 w-full max-w-2xl rounded-2xl border border-black/10 bg-[#f7f6f2] p-6 shadow-[0_24px_64px_-16px_rgba(9,11,14,0.28)] sm:p-9",
              className
            )}
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-black/10 pb-5">
              <div>
                {eyebrow && (
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
                    {eyebrow}
                  </p>
                )}
                <h2
                  id={titleId}
                  className="text-2xl font-medium tracking-[-0.02em] text-[#111418] sm:text-3xl"
                >
                  {title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close detail view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#111418] transition-colors hover:bg-black/[0.05] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
