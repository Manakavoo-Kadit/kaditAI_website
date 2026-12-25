"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Ambient cursor halo for fine-pointer desktops.
 * Subtle warm-mineral light that follows the user organically — never hides the native cursor.
 */
export function CursorAura({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[2] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full",
        className
      )}
      style={{
        x,
        y,
        background:
          tone === "dark"
            ? "radial-gradient(circle, rgba(157,184,201,0.14) 0%, rgba(244,242,236,0.03) 38%, transparent 70%)"
            : "radial-gradient(circle, rgba(53,89,110,0.08) 0%, rgba(157,184,201,0.03) 42%, transparent 70%)",
      }}
    />
  );
}

/**
 * Tactile subtle magnetic pull wrapper for primary human CTAs.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Gentle scroll-linked vertical parallax & subtle scale breathing (native scroll, zero hijacking).
 */
export function ScrollParallax({
  children,
  offset = 42,
  className,
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Calm editorial reveal that breathes into place with warm architectural deceleration.
 */
export function BreathReveal({
  children,
  delay = 0,
  yOffset = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hairline scroll-progress indicator along the top edge.
 */
export function TopScrollThread({ dark = false }: { dark?: boolean }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "fixed top-0 right-0 left-0 z-50 h-[2px] origin-left",
        dark ? "bg-[#9db8c9]/80" : "bg-[#35596e]/75"
      )}
    />
  );
}
