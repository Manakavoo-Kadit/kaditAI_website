"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Proportionally scales a desktop-width visual down to fit mobile and tablet
 * containers while strictly preserving its exact horizontal layout and alignment.
 */
export function ScaledDesktopStage({
  designWidth,
  minHeight = 0,
  className,
  children,
}: {
  designWidth: number;
  minHeight?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [innerHeight, setInnerHeight] = useState(minHeight);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const measure = () => {
      const avail = outer.clientWidth;
      if (avail > 0) {
        setScale(Math.min(1, avail / designWidth));
      }
      const h = inner.offsetHeight;
      if (h > 0) {
        setInnerHeight(h);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(outer);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [designWidth]);

  const scaledHeight =
    innerHeight > 0 ? Math.max(1, Math.round(innerHeight * scale)) : undefined;

  return (
    <div
      ref={outerRef}
      className={cn("relative w-full overflow-hidden", className)}
      style={scaledHeight ? { height: `${scaledHeight}px` } : undefined}
    >
      <div
        ref={innerRef}
        style={{
          width: `${designWidth}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  );
}
