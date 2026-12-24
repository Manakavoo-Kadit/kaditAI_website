"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { StaticPoster, type MotifVariant } from "./StaticPoster";
import type { PrismMaterialPreset } from "./ThreeSlabPrism";
import type { ReliefTone } from "./BasReliefSurface";
import { useCanUseWebGL } from "@/lib/hooks";

const ThreeSlabPrism = dynamic(() => import("./ThreeSlabPrism"), {
  ssr: false,
  loading: () => <StaticPoster variant="prism" label="Loading 3D…" />,
});

const BasReliefSurface = dynamic(() => import("./BasReliefSurface"), {
  ssr: false,
  loading: () => <StaticPoster variant="relief" label="Loading 3D…" />,
});

const ShaderField = dynamic(() => import("./ShaderField"), {
  ssr: false,
  loading: () => <StaticPoster variant="shader" label="Loading shader…" />,
});

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface LazySceneHostProps {
  variant: MotifVariant;
  prismPreset?: PrismMaterialPreset;
  reliefTone?: ReliefTone;
  shaderTone?: "dark" | "light";
  forceFallback?: boolean;
  forceReducedMotion?: boolean;
  fallbackLabel?: string;
  className?: string;
}

export function LazySceneHost({
  variant,
  prismPreset = "mineral",
  reliefTone = "basalt",
  shaderTone = "dark",
  forceFallback = false,
  forceReducedMotion = false,
  fallbackLabel,
  className,
}: LazySceneHostProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const canWebGL = useCanUseWebGL(forceFallback || forceReducedMotion || contextLost);
  const posterTone =
    variant === "relief" && reliefTone === "plaster"
      ? "light"
      : variant === "shader" && shaderTone === "light"
        ? "light"
        : "dark";

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = (
    <StaticPoster
      variant={variant}
      tone={posterTone}
      label={
        fallbackLabel ??
        (forceFallback
          ? "Static fallback"
          : forceReducedMotion
            ? "Reduced motion"
            : contextLost
              ? "WebGL recovered"
              : undefined)
      }
    />
  );

  return (
    <div ref={containerRef} className={className ?? "relative h-full w-full"}>
      {!canWebGL ? (
        fallback
      ) : (
        <SceneErrorBoundary fallback={fallback}>
          {variant === "prism" && (
            <ThreeSlabPrism
              preset={prismPreset}
              paused={!inView}
              onContextLost={() => setContextLost(true)}
            />
          )}
          {variant === "relief" && (
            <BasReliefSurface
              tone={reliefTone}
              paused={!inView}
              onContextLost={() => setContextLost(true)}
            />
          )}
          {variant === "shader" && (
            <ShaderField
              tone={shaderTone}
              paused={!inView}
              onContextLost={() => setContextLost(true)}
            />
          )}
        </SceneErrorBoundary>
      )}
    </div>
  );
}
