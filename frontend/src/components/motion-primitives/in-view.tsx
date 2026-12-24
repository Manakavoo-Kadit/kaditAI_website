/**
 * Adapted from Motion Primitives InView (MIT License — https://github.com/ibelick/motion-primitives)
 */
"use client";

import React from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";

interface InViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  once?: boolean;
  transition?: Transition;
}

export function InView({
  children,
  className,
  delay = 0,
  yOffset = 20,
  once = true,
  transition,
}: InViewProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={
        transition ?? {
          duration: 0.56,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }
      }
    >
      {children}
    </motion.div>
  );
}
