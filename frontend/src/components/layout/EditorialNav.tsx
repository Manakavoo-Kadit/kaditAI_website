"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { BRAND, NAV_ITEMS } from "@/content/site-data";
import { cn } from "@/lib/utils";

export type NavVariant = "cards" | "fullbleed";

interface EditorialNavProps {
  variant?: NavVariant;
  polarity?: "light" | "dark";
  activeLabel?: string;
  fixed?: boolean;
  onNavigate?: (href: string) => void;
  className?: string;
}

export function EditorialNav({
  variant = "cards",
  polarity = "light",
  activeLabel = "Discover",
  fixed = true,
  className,
}: EditorialNavProps) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const isDark = polarity === "dark";

  return (
    <header
      className={cn(
        fixed ? "fixed top-0 left-0 right-0 z-40" : "relative z-30",
        "transition-colors duration-300",
        className
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1520px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14">
        <Link
          href="/playground"
          className={cn(
            "text-[15px] font-semibold tracking-[0.06em] uppercase transition-colors duration-300",
            isDark ? "text-[#f4f3ef]" : "text-[#111418]"
          )}
        >
          KADIT<span className={isDark ? "text-[#8baec4]" : "text-[#3b627a]"}>.ai</span>
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/playground/demos"
            className={cn(
              "hidden items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors duration-300 sm:inline-flex",
              isDark
                ? "bg-[#f4f3ef] text-[#090b0e] hover:bg-[#e5e3dc]"
                : "bg-[#111418] text-[#f7f6f2] hover:bg-[#232931]"
            )}
          >
            <span>{BRAND.ctaLabel}</span>
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isDark ? "bg-[#3b627a]" : "bg-[#8baec4]"
              )}
            />
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                className={cn(
                  "inline-flex h-9 items-center gap-2.5 rounded-full border px-4 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 cursor-pointer",
                  isDark
                    ? "border-white/20 bg-[#090b0e]/60 text-[#f4f3ef] backdrop-blur-md hover:border-white/45"
                    : "border-black/15 bg-[#f7f6f2]/80 text-[#111418] backdrop-blur-md hover:border-black/40"
                )}
              >
                <span>{open ? "Close" : "Menu"}</span>
                <span aria-hidden="true" className="flex gap-1">
                  <span
                    className={cn(
                      "h-1 w-1 rounded-full transition-colors",
                      isDark ? "bg-[#f4f3ef]" : "bg-[#111418]"
                    )}
                  />
                  <span
                    className={cn(
                      "h-1 w-1 rounded-full transition-colors",
                      isDark ? "bg-[#8baec4]" : "bg-[#3b627a]"
                    )}
                  />
                </span>
              </button>
            </SheetTrigger>

            {variant === "cards" ? (
              <SheetContent
                className="pointer-events-none flex items-start justify-end p-4 pt-20 sm:p-6 sm:pt-24 lg:p-10 lg:pt-24"
                overlayClassName="bg-[#090b0e]/35 backdrop-blur-md"
              >
                <div className="pointer-events-auto flex w-full max-w-[390px] flex-col gap-3">
                  <SheetTitle className="sr-only">KADIT.ai Editorial Navigation</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navigate directly to any section of the KADIT.ai experience.
                  </SheetDescription>

                  {/* Top floating close pill aligned cleanly */}
                  <div className="flex justify-end pb-1">
                    <SheetClose asChild>
                      <button
                        type="button"
                        className="inline-flex h-9 items-center gap-2 rounded-full border border-black/15 bg-[#f7f6f2] px-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#111418] shadow-sm transition-colors hover:bg-white cursor-pointer"
                      >
                        Close
                        <span aria-hidden="true" className="flex flex-col gap-0.5">
                          <span className="h-1 w-1 rounded-full bg-[#111418]" />
                          <span className="h-1 w-1 rounded-full bg-[#3b627a]" />
                        </span>
                      </button>
                    </SheetClose>
                  </div>

                  {/* Card 1: Primary editorial routes */}
                  <motion.nav
                    aria-label="Primary sections"
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-black/10 bg-[#ffffff] p-5 shadow-[0_24px_64px_-16px_rgba(9,11,14,0.22)]"
                  >
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
                      Index — Playground Mapping
                    </p>
                    <ul className="divide-y divide-black/[0.06]">
                      {NAV_ITEMS.map((item) => {
                        const isActive = item.label === activeLabel;
                        return (
                          <li key={item.index}>
                            <Link
                              href={item.playgroundHref}
                              onClick={() => setOpen(false)}
                              className="group flex items-center justify-between py-2.5 text-[18px] font-normal tracking-[-0.015em] text-[#111418] transition-colors hover:text-[#3b627a]"
                            >
                              <span className="flex items-center gap-3">
                                <span className="font-mono text-[11px] text-[#636c78]">
                                  {item.index}
                                </span>
                                <span>{item.label}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "h-1.5 w-1.5 rounded-full transition-all",
                                  isActive
                                    ? "bg-[#3b627a] opacity-100"
                                    : "bg-[#111418] opacity-0 group-hover:opacity-40"
                                )}
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.nav>

                  {/* Card 2: Bring us a challenge */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-2xl border border-black/10 bg-[#f7f6f2] p-5 shadow-[0_24px_64px_-16px_rgba(9,11,14,0.18)]"
                  >
                    <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
                      Start a conversation
                    </p>
                    <p className="mb-4 text-sm leading-relaxed text-[#4a525d]">
                      What would you like AI to help you achieve?
                    </p>
                    <Link
                      href="/playground/concept-a#closing"
                      onClick={() => setOpen(false)}
                      className="inline-flex w-full items-center justify-between rounded-full bg-[#111418] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[#f7f6f2] transition-colors hover:bg-[#232931]"
                    >
                      <span>{BRAND.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </motion.div>

                  {/* Card 3: Dark obsidian Experience AI shortcut */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href="/playground/demos"
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#090b0e] p-5 text-[#f4f3ef] shadow-[0_24px_64px_-16px_rgba(9,11,14,0.34)] transition-colors hover:bg-[#11151b]"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8baec4]">
                          Interactive simulations
                        </p>
                        <p className="mt-1 text-lg font-medium tracking-[-0.015em]">
                          Experience AI
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </Link>
                  </motion.div>
                </div>
              </SheetContent>
            ) : (
              <SheetContent
                className="flex flex-col justify-between bg-[#090b0e] px-6 py-6 text-[#f4f3ef] sm:px-10 lg:px-14"
                overlayClassName="bg-[#090b0e]/90 backdrop-blur-lg"
                data-surface="dark"
              >
                <SheetTitle className="sr-only">KADIT.ai Full-Bleed Editorial Navigation</SheetTitle>
                <SheetDescription className="sr-only">
                  Expansive full-screen editorial directory for KADIT.ai.
                </SheetDescription>

                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="text-[15px] font-semibold uppercase tracking-[0.06em]">
                    KADIT<span className="text-[#8baec4]">.ai</span>
                  </span>
                  <SheetClose asChild>
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 px-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#f4f3ef] transition-colors hover:border-white/55 cursor-pointer"
                    >
                      Close
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#8baec4]" />
                    </button>
                  </SheetClose>
                </div>

                <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-12">
                  <nav aria-label="Editorial directory" className="lg:col-span-8">
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                      {NAV_ITEMS.map((item, idx) => (
                        <motion.li
                          key={item.index}
                          initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.36,
                            delay: idx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            href={item.playgroundHref}
                            onClick={() => setOpen(false)}
                            className="group flex items-baseline justify-between py-4 transition-colors hover:text-[#8baec4] sm:py-5"
                          >
                            <span className="flex items-baseline gap-5">
                              <span className="font-mono text-xs text-[#848d98]">
                                {item.index}
                              </span>
                              <span className="text-[clamp(1.6rem,3.4vw,2.9rem)] font-normal leading-none tracking-[-0.03em]">
                                {item.label}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="h-5 w-5 text-[#848d98] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8baec4]"
                              strokeWidth={1.5}
                            />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>

                  <div className="flex flex-col gap-6 lg:col-span-4 lg:pl-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
                      Positioning
                    </p>
                    <p className="max-w-[36ch] text-base leading-relaxed text-[#b2b8c0]">
                      {BRAND.tagline}
                    </p>
                    <p className="max-w-[36ch] text-sm leading-relaxed text-[#848d98]">
                      {BRAND.positioning}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/playground/demos"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[#090b0e] transition-colors hover:bg-[#e5e3dc]"
                      >
                        {BRAND.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#848d98]">
                  <span>{BRAND.footerLine}</span>
                  <span>Phase D — Navigation Variant B</span>
                </div>
              </SheetContent>
            )}
          </Sheet>
        </div>
      </div>
    </header>
  );
}
