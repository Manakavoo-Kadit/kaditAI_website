/**
 * Adapted from Magic UI TextReveal (MIT License — https://github.com/magicuidesign/magicui)
 * Scroll-linked word opacity progression using Motion useScroll (zero scroll-hijacking).
 */
"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  forceReducedMotion?: boolean;
}

export function TextReveal({
  text,
  className,
  forceReducedMotion = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const reduce = forceReducedMotion || Boolean(prefersReduced);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ");

  if (reduce) {
    return (
      <p className={cn("font-normal leading-[1.2] tracking-[-0.025em]", className)}>
        {text}
      </p>
    );
  }

  return (
    <div ref={containerRef} aria-label={text}>
      <p
        aria-hidden="true"
        className={cn(
          "flex flex-wrap font-normal leading-[1.2] tracking-[-0.025em]",
          className
        )}
      >
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </p>
    </div>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}
