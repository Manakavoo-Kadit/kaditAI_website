import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CursorAura } from "@/components/editorial/HumanMotion";

const QUICK_LINKS = [
  { label: "Work", detail: "Case studies & blueprints", href: "/case-studies" },
  { label: "Capabilities", detail: "What we engineer", href: "/possibilities" },
  { label: "AI in Action", detail: "Illustrative walkthroughs", href: "/ai-in-action" },
  { label: "Careers", detail: "Join KADIT.ai", href: "/careers" },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="relative flex flex-1 items-center overflow-hidden px-5 pt-32 pb-24 sm:px-8 lg:px-14"
      >
        {/* Subtle architectural hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(20,21,24,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,21,24,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-14 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.01em] text-[#006b97]">
              Page not found
            </p>
            <p
              aria-hidden="true"
              className="text-[clamp(5.5rem,18vw,13rem)] font-normal leading-[0.86] tracking-[-0.06em] tabular-nums text-[#141518]"
            >
              404
            </p>
            <h1 className="max-w-[18ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-normal leading-[1.1] tracking-[-0.03em] text-[#141518]">
              This page doesn’t exist or may have moved.
            </h1>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#4c5158] sm:text-base">
              Check the URL or head back to the main site to explore our work,
              capabilities, and illustrative AI walkthroughs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full bg-[#141518] px-7 py-3.5 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#006b97]"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>Return home</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-black/20 px-6 py-3.5 text-sm font-medium text-[#141518] transition-colors hover:border-[#006b97] hover:text-[#006b97]"
              >
                Bring us a challenge
              </Link>
            </div>
          </div>

          <nav
            aria-label="Helpful destinations"
            className="divide-y divide-black/10 border-y border-black/10 lg:col-span-5"
          >
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#006b97]"
              >
                <div>
                  <p className="text-base font-medium text-[#141518] transition-colors group-hover:text-[#006b97]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#686d75]">{item.detail}</p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#686d75] transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#006b97]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
        </div>
      </main>

      <SiteFooter showInvite={false} />
    </div>
  );
}
