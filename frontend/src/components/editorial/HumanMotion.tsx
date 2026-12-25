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
 * Interactive dual-surface background reflection field for fine-pointer desktops.
 * No cursor circle ring; never hides native OS cursor.
 * Reflects cursor movement directly into the website background by softly
 * illuminating an architectural coordinate mesh + ambient #02A5E7 light pool.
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
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const [cursorSurface, setCursorSurface] = useState<"dark" | "light">(tone ?? "dark");

  const smoothX = useSpring(rawX, { stiffness: 110, damping: 26, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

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

  const isDark = (cursorSurface ?? detectedSurface) === "dark";

  const glowBg = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, ${
    isDark ? "rgba(2,165,231,0.13)" : "rgba(2,165,231,0.085)"
  } 0%, ${
    isDark ? "rgba(2,165,231,0.035)" : "rgba(2,165,231,0.025)"
  } 38%, transparent 72%)`;

  const gridMask = useMotionTemplate`radial-gradient(380px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.38) 42%, transparent 74%)`;

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="cursor-aura"
      className={cn("pointer-events-none fixed inset-0 z-[1] overflow-hidden", className)}
    >
      {/* Layer 1: Soft ambient light reflection pool on page surface */}
      <motion.div
        style={{ background: glowBg }}
        className="absolute inset-0 transition-opacity duration-300"
      />

      {/* Layer 2: Revealed architectural blueprint grid & dot intersections */}
      <motion.div
        style={{
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
          backgroundImage: isDark
            ? "radial-gradient(circle, rgba(2,165,231,0.42) 1px, transparent 1px), linear-gradient(to right, rgba(244,242,236,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,236,0.065) 1px, transparent 1px)"
            : "radial-gradient(circle, rgba(0,107,151,0.28) 1px, transparent 1px), linear-gradient(to right, rgba(20,21,24,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,21,24,0.055) 1px, transparent 1px)",
          backgroundSize: "48px 48px, 48px 48px, 48px 48px",
          backgroundPosition: "0 0, 0 0, 0 0",
        }}
        className="absolute inset-0"
      />
    </div>
  );
}

/**
 * Interactive pointer-tracked surface sheen card wrapper.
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
    tone === "dark" ? "rgba(2,165,231,0.11)" : "rgba(2,165,231,0.07)"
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
 * Tactile subtle magnetic pull wrapper for primary CTAs.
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
 * Calm editorial reveal that breathes into place with warm deceleration.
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
        dark ? "bg-[#02a5e7]" : "bg-[#006b97]"
      )}
    />
  );
}
