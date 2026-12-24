/**
 * Adapted from Motion Primitives TextEffect (MIT License — https://github.com/ibelick/motion-primitives)
 * Enhanced with clean single accessible text for screen readers (avoids split-span duplication!).
 */
"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

type Per = "word" | "line";

interface TextEffectProps {
  children: string;
  per?: Per;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  delay?: number;
  stagger?: number;
  forceReducedMotion?: boolean;
  trigger?: boolean;
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.56,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function TextEffect({
  children,
  per = "word",
  className,
  as = "p",
  delay = 0,
  stagger = 0.045,
  forceReducedMotion = false,
  trigger = true,
}: TextEffectProps) {
  const prefersReduced = useReducedMotion();
  const reduce = forceReducedMotion || Boolean(prefersReduced);

  const Tag = as;

  if (reduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  const segments =
    per === "line" ? children.split("\n") : children.split(" ");

  return (
    <Tag className={className} aria-label={children}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        animate={trigger ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
      >
        {segments.map((seg, i) => (
          <motion.span
            key={`${seg}-${i}`}
            variants={itemVariants}
            className={cn(
              per === "line" ? "block" : "inline-block whitespace-pre"
            )}
          >
            {seg}
            {per === "word" && i < segments.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
