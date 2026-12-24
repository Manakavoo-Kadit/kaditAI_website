"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LAB_LINKS = [
  { label: "Hub", href: "/playground" },
  { label: "Concept A", href: "/playground/concept-a", highlight: true },
  { label: "Concept B", href: "/playground/concept-b", highlight: true },
  { label: "3D Scenes", href: "/playground/scenes" },
  { label: "Typography", href: "/playground/typography" },
  { label: "Navigation", href: "/playground/navigation" },
  { label: "AI Atlas", href: "/playground/atlas" },
  { label: "Applications", href: "/playground/applications" },
  { label: "5 Demos", href: "/playground/demos" },
  { label: "Transitions", href: "/playground/transitions" },
  { label: "Fallbacks", href: "/playground/fallbacks" },
];

export function PlaygroundBar() {
  const pathname = usePathname();
  const [font, setFont] = useState<"instrument" | "geist">("instrument");
  const [forceReduced, setForceReduced] = useState(false);
  const [width, setWidth] = useState<number | null>(null);

  // Sync font choice to <html> unless a concept overrides it locally
  useEffect(() => {
    document.documentElement.dataset.font = font;
  }, [font]);

  useEffect(() => {
    document.documentElement.classList.toggle("force-reduced-motion", forceReduced);
  }, [forceReduced]);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div
      role="region"
      aria-label="Playground inspection toolbar"
      className="fixed right-3 bottom-3 left-3 z-50 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#090b0e]/92 px-3 py-2 text-[#f4f3ef] shadow-[0_18px_48px_-12px_rgba(9,11,14,0.48)] backdrop-blur-md"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
        {LAB_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors",
                active
                  ? "bg-[#8baec4] text-[#090b0e] font-medium"
                  : link.highlight
                    ? "border border-[#8baec4]/35 text-[#dce8ef] hover:bg-white/10"
                    : "text-[#b2b8c0] hover:bg-white/10 hover:text-[#f4f3ef]"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            setFont((f) => (f === "instrument" ? "geist" : "instrument"))
          }
          className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#dce8ef] transition-colors hover:border-[#8baec4] cursor-pointer"
          title="Toggle global playground font pairing"
        >
          Font: {font === "instrument" ? "Instrument" : "Geist"}
        </button>

        <button
          type="button"
          onClick={() => setForceReduced((r) => !r)}
          aria-pressed={forceReduced}
          className={cn(
            "rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer",
            forceReduced
              ? "border-[#e0a973] bg-[#e0a973]/20 text-[#f0caa3]"
              : "border-white/15 text-[#b2b8c0] hover:border-white/40"
          )}
        >
          Reduced: {forceReduced ? "ON" : "OFF"}
        </button>

        {width !== null && (
          <span className="hidden rounded-full bg-white/[0.06] px-2 py-1 font-mono text-[10px] text-[#848d98] sm:inline">
            {width}px
          </span>
        )}
      </div>
    </div>
  );
}
