"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BRAND, NAV_ITEMS } from "@/content/site-data";
import { useSurfacePolarity } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { TopScrollThread } from "@/components/editorial/HumanMotion";

const PRIMARY_LINKS = [
  { label: "Discover", href: "/discover" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Possibilities", href: "/possibilities" },
  { label: "Applications", href: "/applications" },
  { label: "Experience", href: "/experience" },
];

export function SiteHeader({
  defaultPolarity = "light",
}: {
  defaultPolarity?: "light" | "dark";
}) {
  const pathname = usePathname();
  const polarity = useSurfacePolarity(defaultPolarity);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = polarity === "dark";

  return (
    <>
      <TopScrollThread dark={isDark} />
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
          scrolled
            ? isDark
              ? "border-b border-white/10 bg-[#0a0b0e]/70 backdrop-blur-xl"
              : "border-b border-black/[0.07] bg-[#f5f3ee]/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Wordmark */}
          <Link
            href="/"
            className={cn(
              "text-[15px] font-semibold tracking-[0.04em] transition-colors duration-300",
              isDark ? "text-[#f4f2ec]" : "text-[#141518]"
            )}
          >
            KADIT<span className={isDark ? "text-[#9db8c9]" : "text-[#35596e]"}>.ai</span>
          </Link>

          {/* Whisper-quiet minimalist inline desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {PRIMARY_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-[13px] tracking-[0.01em] transition-colors duration-200",
                    isDark
                      ? active
                        ? "text-[#f4f2ec]"
                        : "text-[#b9bdc4] hover:text-[#f4f2ec]"
                      : active
                        ? "text-[#141518]"
                        : "text-[#585d66] hover:text-[#141518]"
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full",
                        isDark ? "bg-[#9db8c9]" : "bg-[#35596e]"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right cluster: calm pill CTA + Menu trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/contact"
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium tracking-[0.02em] transition-all duration-300 sm:inline-flex",
                isDark
                  ? "bg-[#f4f2ec] text-[#0a0b0e] hover:bg-[#dfe8ee]"
                  : "bg-[#141518] text-[#f5f3ee] hover:bg-[#2a2f38]"
              )}
            >
              <span>{BRAND.ctaLabel}</span>
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-label="Open full navigation menu"
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-[12px] font-medium tracking-[0.03em] transition-colors duration-300 cursor-pointer",
                    isDark
                      ? "border-white/20 text-[#f4f2ec] hover:border-white/45"
                      : "border-black/15 text-[#141518] hover:border-black/40"
                  )}
                >
                  <span>Menu</span>
                  <span aria-hidden="true" className="flex gap-1">
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full",
                        isDark ? "bg-[#f4f2ec]" : "bg-[#141518]"
                      )}
                    />
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full",
                        isDark ? "bg-[#9db8c9]" : "bg-[#35596e]"
                      )}
                    />
                  </span>
                </button>
              </SheetTrigger>

              {/* Concept B Full-Bleed Minimalist Editorial Overlay */}
              <SheetContent
                data-surface="dark"
                className="flex flex-col justify-between bg-[#0a0b0e] px-6 py-6 text-[#f4f2ec] sm:px-10 lg:px-14"
                overlayClassName="bg-[#0a0b0e]/92 backdrop-blur-xl"
              >
                <SheetTitle className="sr-only">
                  KADIT.ai Navigation
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate directly to any section of KADIT.ai.
                </SheetDescription>

                <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-white/10 pb-5">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="text-[15px] font-semibold tracking-[0.04em]"
                  >
                    KADIT<span className="text-[#9db8c9]">.ai</span>
                  </Link>
                  <SheetClose asChild>
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 px-4 text-[12px] tracking-[0.03em] text-[#f4f2ec] transition-colors hover:border-white/55 cursor-pointer"
                    >
                      Close
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#9db8c9]"
                      />
                    </button>
                  </SheetClose>
                </div>

                <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 py-10 lg:grid-cols-12">
                  <nav aria-label="All pages" className="lg:col-span-8">
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                      {NAV_ITEMS.map((item, idx) => {
                        const active = pathname === item.href;
                        return (
                          <motion.li
                            key={item.href}
                            initial={
                              prefersReduced ? false : { opacity: 0, x: -18 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: idx * 0.045,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "group flex items-baseline justify-between py-4 transition-colors sm:py-5",
                                active
                                  ? "text-[#9db8c9]"
                                  : "text-[#f4f2ec] hover:text-[#9db8c9]"
                              )}
                            >
                              <span className="text-[clamp(1.65rem,3.6vw,3.1rem)] font-normal leading-none tracking-[-0.03em]">
                                {item.label}
                              </span>
                              <ArrowUpRight
                                className="h-5 w-5 text-[#868c96] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9db8c9]"
                                strokeWidth={1.5}
                              />
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>

                  <div className="space-y-6 lg:col-span-4 lg:pl-10">
                    <p className="text-xl leading-snug tracking-[-0.02em] text-[#f4f2ec]">
                      {BRAND.tagline}
                    </p>
                    <p className="max-w-[34ch] text-sm leading-relaxed text-[#b9bdc4]">
                      {BRAND.positioning}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ec] px-6 py-3 text-xs font-medium tracking-[0.02em] text-[#0a0b0e] transition-colors hover:bg-[#dfe8ee]"
                      >
                        {BRAND.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#868c96]">
                  <span>{BRAND.footerLine}</span>
                  <Link
                    href="/privacy"
                    onClick={() => setOpen(false)}
                    className="transition-colors hover:text-[#f4f2ec]"
                  >
                    Privacy notice
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
