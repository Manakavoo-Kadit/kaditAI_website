"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { useSurfacePolarity } from "@/lib/hooks";

/**
 * Dual-surface adaptive ambient cursor halo + delicate ring for fine-pointer desktops.
 * Automatically shifts color temperature and contrast across dark obsidian AND warm alabaster sections.
 * Never hides or replaces the native OS cursor.
 */
export function CursorAura({
  tone,
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const detectedSurface = useSurfacePolarity(tone ?? "light");
  const activeTone = detectedSurface;
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const [cursorSurface, setCursorSurface] = useState<"dark" | "light">(tone ?? "dark");

  const haloX = useSpring(rawX, { stiffness: 95, damping: 24, mass: 0.7 });
  const haloY = useSpring(rawY, { stiffness: 95, damping: 24, mass: 0.7 });
  const ringX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      // Detect exact element polarity directly underneath the pointer (not just top bar!)
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const surfaceHost = el?.closest<HTMLElement>("[data-surface]");
      const surfaceVal = surfaceHost?.dataset.surface;
      if (surfaceVal === "dark" || surfaceVal === "light") {
        setCursorSurface(surfaceVal);
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  const isDark = (cursorSurface ?? activeTone) === "dark";

  return (
    <>
      {/* Broad soft ambient light pool */}
      <motion.div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[2] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background] duration-500",
          className
        )}
        style={{
          x: haloX,
          y: haloY,
          background: isDark
            ? "radial-gradient(circle, rgba(157,184,201,0.16) 0%, rgba(244,242,236,0.035) 36%, transparent 70%)"
            : "radial-gradient(circle, rgba(53,89,110,0.11) 0%, rgba(20,21,24,0.025) 40%, transparent 70%)",
        }}
      />

      {/* Precision subtle trailing mineral ring — crisp on both dark & light */}
      <motion.div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[45] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-300",
          isDark
            ? "border-[#9db8c9]/50 bg-[#9db8c9]/[0.06]"
            : "border-[#35596e]/40 bg-[#35596e]/[0.04]"
        )}
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}

/**
 * Interactive pointer-tracked surface sheen card wrapper (zero hand-written CSS).
 */
export function PointerSheenCard({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${
    tone === "dark" ? "rgba(157,184,201,0.12)" : "rgba(53,89,110,0.07)"
  }, transparent 75%)`;

  return (
    <div
      onMouseMove={(e) => {
        if (prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      className={cn("group relative overflow-hidden", className)}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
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
 * Gentle scroll-linked vertical parallax (native scroll, zero hijacking).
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
      viewport={{ once: true, amount: 0.14 }}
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
