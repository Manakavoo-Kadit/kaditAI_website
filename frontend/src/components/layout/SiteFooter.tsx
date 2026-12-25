"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { BRAND, ENTRY_COPY } from "@/content/site-data";
import { useCanUseWebGL } from "@/lib/hooks";
import { MagneticWrap } from "@/components/editorial/HumanMotion";

const MeshGradientShader = dynamic(
  () =>
    import("@paper-design/shaders-react").then((m) => ({
      default: m.MeshGradient,
    })),
  { ssr: false }
);

const COLUMNS = [
  {
    heading: "Explore",
    links: [
      { label: "Work & Case Studies", href: "/case-studies" },
      { label: "AI Capabilities", href: "/possibilities" },
      { label: "Automated Demos", href: "/experience" },
      { label: "Applications", href: "/applications" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Discover KADIT", href: "/discover" },
      { label: "Technology & Research", href: "/technology" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy notice", href: "/privacy" },
    ],
  },
  {
    heading: "Connect",
    links: [{ label: "Bring us a challenge", href: "/contact" }],
  },
];

export function SiteFooter({ showInvite = true }: { showInvite?: boolean }) {
  const prefersReduced = useReducedMotion();
  const canWebGL = useCanUseWebGL(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  return (
    <footer
      data-surface="dark"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      className="relative overflow-hidden bg-[#080a0f] text-[#f4f2ec]"
    >
      {/* Subtle live Paper Shaders MeshGradient horizon ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] opacity-40"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 80% at 25% 15%, rgba(45,95,168,0.45), transparent 70%), radial-gradient(50% 70% at 75% 20%, rgba(184,86,58,0.34), transparent 70%)",
          }}
        />
        {canWebGL && (
          <MeshGradientShader
            style={{ width: "100%", height: "100%" }}
            colors={["#080a0f", "#1e3d6b", "#5c3128", "#224234"]}
            distortion={0.65}
            swirl={0.18}
            speed={prefersReduced ? 0 : 0.28}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080a0f]/60 to-[#080a0f]" />
      </div>

      <div className="kadit-grain absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Optional invite */}
        {showInvite && (
          <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 py-20 md:flex-row md:items-end md:py-24">
            <h2 className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              {ENTRY_COPY.closingPrompt}
            </h2>
            <MagneticWrap>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ec] px-8 py-4 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#e49174]"
              >
                <span>{ENTRY_COPY.closingAction}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </MagneticWrap>
          </div>
        )}

        {/* Clean 3-column link index + AI-native note */}
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <p className="max-w-[30ch] text-sm leading-relaxed text-[#b9bdc4]">
              {BRAND.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-[#b9bdc4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#87b99d]" />
              <span>Service-led AI engineering · Simulated demos</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#868c96]">
                  {col.heading}
                </p>
                <ul className="space-y-2.5 text-sm text-[#d2d5da]">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#e49174]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Monumental edge-to-edge interactive KADIT.ai wordmark */}
        <div className="relative border-t border-white/10 pt-8 pb-4 text-center select-none">
          <p
            aria-label="KADIT.ai"
            className="bg-clip-text text-[clamp(4rem,18vw,17.5rem)] font-medium leading-[0.82] tracking-[-0.055em] text-transparent transition-[background] duration-300"
            style={{
              backgroundImage: `radial-gradient(46% 90% at ${mousePos.x}% ${mousePos.y}%, #f4f2ec 0%, #7ca6e8 34%, #e49174 62%, rgba(244,242,236,0.16) 100%)`,
            }}
          >
            KADIT.ai
          </p>
        </div>

        {/* Bottom fine line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] py-6 text-xs text-[#868c96]">
          <span>{BRAND.footerLine}</span>
          <span>© 2026 KADIT.ai</span>
        </div>
      </div>
    </footer>
  );
}
