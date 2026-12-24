/**
 * Adapted from Magic UI OrbitingCircles (MIT License — https://github.com/magicuidesign/magicui)
 * Customized for KADIT.ai spatial AI capability explorer with pause support & reduced-motion guard.
 */
import React from "react";
import { cn } from "@/lib/utils";

export interface OrbitingCirclesProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  radius?: number;
  path?: boolean;
  iconSize?: number;
  speed?: number;
  paused?: boolean;
  pathClassName?: string;
}

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 32,
  radius = 160,
  path = true,
  iconSize = 44,
  speed = 1,
  paused = false,
  pathClassName,
  ...props
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / speed;
  const items = React.Children.toArray(children);

  return (
    <>
      {path && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className={cn("stroke-black/10 stroke-1", pathClassName)}
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      {items.map((child, index) => {
        const angle = (360 / items.length) * index;
        return (
          <div
            key={index}
            style={
              {
                "--duration": calculatedDuration,
                "--radius": radius,
                "--angle": angle,
                "--icon-size": `${iconSize}px`,
                animationPlayState: paused ? "paused" : "running",
              } as React.CSSProperties
            }
            className={cn(
              "animate-orbit absolute flex size-[var(--icon-size)] transform-gpu items-center justify-center",
              { "[animation-direction:reverse]": reverse },
              className
            )}
            {...props}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
