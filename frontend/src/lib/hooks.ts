"use client";

import { useEffect, useState } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export function useCanUseWebGL(forcedFallback = false): boolean {
  const prefersReduced = usePrefersReducedMotion();
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (forcedFallback || prefersReduced) {
      setSupported(false);
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, [forcedFallback, prefersReduced]);

  return supported;
}

export function useSurfacePolarity(defaultSurface: "light" | "dark" = "light") {
  const [surface, setSurface] = useState<"light" | "dark">(defaultSurface);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-surface]")
    );
    if (!sections.length) return;

    const update = () => {
      const probeY = 44; // fixed top bar centerline
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const val = el.dataset.surface;
          if (val === "dark" || val === "light") {
            setSurface(val);
            return;
          }
        }
      }
      setSurface(defaultSurface);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [defaultSurface]);

  return surface;
}
