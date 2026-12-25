/**
 * Adapted from Magic UI AnimatedBeam (MIT License — https://github.com/magicuidesign/magicui)
 * Customized for KADIT.ai cool mineral tokens & static reduced-motion fallback.
 */
"use client";

import React, { useEffect, useId, useState, type RefObject } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface AnimatedBeamProps {
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  gradientStartColor?: string;
  gradientStopColor?: string;
  delay?: number;
  duration?: number;
  active?: boolean;
  reducedMotion?: boolean;
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  pathColor = "rgba(244, 243, 239, 0.16)",
  pathWidth = 1.5,
  pathOpacity = 1,
  gradientStartColor = "#8baec4",
  gradientStopColor = "#f4f3ef",
  delay = 0,
  duration = 2.8,
  active = true,
  reducedMotion = false,
}: AnimatedBeamProps) {
  const id = useId();
  const [pathD, setPathD] = useState("");
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      if (
        !containerRef.current ||
        !fromRef.current ||
        !toRef.current
      ) {
        return;
      }
      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const offsetW = containerRef.current.offsetWidth;
      const offsetH = containerRef.current.offsetHeight;
      const scaleX = containerRect.width > 0 ? offsetW / containerRect.width : 1;
      const scaleY = containerRect.height > 0 ? offsetH / containerRect.height : 1;

      setSvgDimensions({
        width: offsetW,
        height: offsetH,
      });

      const startX = (rectA.left - containerRect.left + rectA.width / 2) * scaleX;
      const startY = (rectA.top - containerRect.top + rectA.height / 2) * scaleY;
      const endX = (rectB.left - containerRect.left + rectB.width / 2) * scaleX;
      const endY = (rectB.top - containerRect.top + rectB.height / 2) * scaleY;
      const controlY = startY - curvature;

      setPathD(
        `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
      );
    };

    const resizeObserver = new ResizeObserver(updatePath);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    updatePath();
    window.addEventListener("resize", updatePath);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  const gradientCoords = reverse
    ? { x1: ["90%", "-10%"], x2: ["100%", "0%"] }
    : { x1: ["10%", "110%"], x2: ["0%", "100%"] };

  return (
    <svg
      fill="none"
      aria-hidden="true"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 transform-gpu stroke-2",
        className
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <path
        d={pathD}
        stroke={active ? "rgba(139,174,196,0.4)" : pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      {active && !reducedMotion && (
        <path
          d={pathD}
          strokeWidth={pathWidth + 0.5}
          stroke={`url(#${id})`}
          strokeOpacity="1"
          strokeLinecap="round"
        />
      )}
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={{
            x1: gradientCoords.x1,
            x2: gradientCoords.x2,
            y1: ["0%", "0%"],
            y2: ["0%", "0%"],
          }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1],
            repeat: Infinity,
            repeatDelay: 0,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} />
          <stop offset="32.5%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
