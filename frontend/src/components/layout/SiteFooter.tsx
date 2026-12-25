"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { BRAND, ENTRY_COPY } from "@/content/site-data";
import { useCanUseWebGL } from "@/lib/hooks";
import { MagneticWrap } from "@/components/editorial/HumanMotion";
import { BackToTop } from "@/components/layout/BackToTop";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";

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
      { label: "Work", href: "/case-studies" },
      { label: "Capabilities", href: "/possibilities" },
      { label: "AI in Action", href: "/ai-in-action" },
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
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const canWebGL = useCanUseWebGL(false);
  const [inView, setInView] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Pause/unmount footer shader whenever scrolled offscreen (0 GPU cost above footer!)
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldRenderShader = canWebGL && inView && !prefersReduced;

  return (
    <>
      <footer
        ref={footerRef}
        data-surface="dark"
        data-footer-shader-active={shouldRenderShader ? "true" : "false"}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setMousePos({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          });
        }}
        className="relative overflow-hidden bg-[#080a0f] text-[#f4f2ec]"
      >
        {/* Subtle live Paper Shaders MeshGradient horizon ribbon (cohesive obsidian + blue) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[340px] opacity-38"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(62% 82% at 32% 10%, rgba(2,165,231,0.34), transparent 72%), radial-gradient(45% 65% at 78% 18%, rgba(2,107,153,0.22), transparent 70%)",
            }}
          />
          {shouldRenderShader && (
            <MeshGradientShader
              style={{ width: "100%", height: "100%" }}
              colors={["#080a0f", "#042538", "#026b99", "#0c1824"]}
              distortion={0.55}
              swirl={0.12}
              speed={0.22}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080a0f]/65 to-[#080a0f]" />
        </div>

        <div className="kadit-grain absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {showInvite && (
            <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 py-20 md:flex-row md:items-end md:py-24">
              <h2 className="max-w-[16ch] text-[clamp(2rem,4.4vw,3.8rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                {ENTRY_COPY.closingPrompt}
              </h2>
              <MagneticWrap>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ec] px-8 py-4 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#02a5e7]"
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

          <div className="grid gap-12 py-16 md:grid-cols-12">
            <div className="space-y-4 md:col-span-4">
              <p className="max-w-[30ch] text-sm leading-relaxed text-[#b9bdc4]">
                {BRAND.tagline}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-[#b9bdc4]">
                {/* <span className="h-1.5 w-1.5 rounded-full bg-[#5cb947]" /> */}
                <span>Service-led AI engineering · Illustrative walkthroughs</span>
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
                          className="transition-colors hover:text-[#02a5e7]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    {col.heading === "Company" && (
                      <li>
                        <CookiePreferencesButton className="transition-colors hover:text-[#02a5e7]">
                          Cookie preferences
                        </CookiePreferencesButton>
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Monumental edge-to-edge interactive KADIT.ai wordmark (silver + signature blue sheen) */}
          <div className="relative border-t border-white/10 pt-8 pb-4 text-center select-none">
            <p
              aria-label="KADIT.ai"
              className="bg-clip-text text-[clamp(4rem,18vw,17.5rem)] font-medium leading-[0.82] tracking-[-0.055em] text-transparent transition-[background] duration-300"
              style={{
                backgroundImage: `radial-gradient(42% 96% at ${mousePos.x}% ${mousePos.y}%, #f4f2ec 0%, #02a5e7 32%, rgba(2,165,231,0.38) 58%, rgba(244,242,236,0.14) 84%, rgba(244,242,236,0.08) 100%)`,
              }}
            >
              KADIT.ai
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] py-6 pb-20 text-xs text-[#868c96] sm:pr-28 sm:pb-7">
            <span>{BRAND.footerLine}</span>
            <span>© 2026 KADIT.ai</span>
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
