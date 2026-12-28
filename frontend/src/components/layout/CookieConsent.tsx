"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import {
  CONSENT_COOKIE_NAME,
  DEFAULT_CONSENT_CHOICES,
  OPEN_PREFERENCES_EVENT,
  type ConsentChoices,
  type ConsentState,
  getStoredConsent,
  saveConsent,
} from "@/lib/consent";
import { cn } from "@/lib/utils";

interface CategoryRow {
  key: "necessary" | "analytics" | "preferences";
  title: string;
  description: string;
  locked?: boolean;
}

const CATEGORIES: CategoryRow[] = [
  {
    key: "necessary",
    title: "Strictly necessary",
    description:
      "Stores your cookie preference choice in a first-party cookie for 180 days so this notice stays dismissed.",
    locked: true,
  },
  {
    key: "analytics",
    title: "Analytics",
    description:
      "Reserved for privacy-focused, aggregated usage measurement if enabled later. No analytics scripts are currently loaded.",
  },
  {
    key: "preferences",
    title: "Preferences",
    description:
      "Reserved for remembering optional interface settings across visits. Off by default unless you opt in.",
  },
];

function ConsentSwitch({
  id,
  checked,
  disabled,
  label,
  onToggle,
}: {
  id: string;
  checked: boolean;
  disabled?: boolean;
  label: string;
  onToggle?: () => void;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={disabled ? undefined : onToggle}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-none border transition-colors duration-200",
        disabled
          ? "cursor-not-allowed border-black/15 bg-black/10 opacity-70"
          : "cursor-pointer",
        !disabled &&
          (checked
            ? "border-[#006b97] bg-[#006b97]"
            : "border-black/25 bg-[#ece9e1] hover:border-[#006b97]")
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 rounded-none transition-transform duration-200",
          checked ? "translate-x-5.5 bg-[#fdfcfa]" : "translate-x-1 bg-[#141518]"
        )}
      />
    </button>
  );
}

export function CookieConsent() {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [saved, setSaved] = useState<ConsentState | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<ConsentChoices>(DEFAULT_CONSENT_CHOICES);

  useEffect(() => {
    setMounted(true);
    const existing = getStoredConsent();
    if (existing) {
      setSaved(existing);
      setDraft({
        analytics: existing.analytics,
        preferences: existing.preferences,
      });
      setBannerOpen(false);
    } else {
      setBannerOpen(true);
    }

    const handleOpenPreferences = () => {
      const latest = getStoredConsent();
      setSaved(latest);
      setDraft(
        latest
          ? { analytics: latest.analytics, preferences: latest.preferences }
          : DEFAULT_CONSENT_CHOICES
      );
      setModalOpen(true);
    };

    window.addEventListener(OPEN_PREFERENCES_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, handleOpenPreferences);
    };
  }, []);

  const commit = (choices: ConsentChoices) => {
    const next = saveConsent(choices);
    setSaved(next);
    setDraft({ analytics: next.analytics, preferences: next.preferences });
    setBannerOpen(false);
    setModalOpen(false);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Full-width light rectangular consent bar covering lower screen */}
      <AnimatePresence>
        {bannerOpen && !modalOpen && (
          <motion.aside
            role="region"
            aria-label="Cookie consent"
            data-surface="light"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{
              duration: prefersReduced ? 0.1 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-x-0 bottom-0 z-50 rounded-none border-t border-black/15 bg-[#fdfcfa] pb-[env(safe-area-inset-bottom)] text-[#141518] shadow-[0_-18px_48px_-20px_rgba(8,10,15,0.28)]"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col gap-3.5 px-5 py-4 sm:gap-5 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-14">
              <div className="max-w-[68ch] space-y-1 sm:space-y-1.5">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#006b97]">
                  Privacy &amp; cookies
                </p>
                <p className="text-[12.5px] leading-[1.5] text-[#2d3136] sm:text-sm sm:leading-[1.55]">
                  We only store your cookie choice right now — no advertising or
                  tracking scripts are currently loaded. Optional categories
                  stay off unless you choose to enable them.{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-[#141518] underline decoration-black/30 underline-offset-4 transition-colors hover:text-[#006b97] hover:decoration-[#006b97]"
                  >
                    Privacy notice
                  </Link>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="col-span-2 cursor-pointer rounded-none border border-black/20 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.02em] text-[#141518] transition-colors hover:border-[#006b97] hover:text-[#006b97] sm:order-1 sm:px-5 sm:py-3"
                >
                  Preferences
                </button>
                <button
                  type="button"
                  onClick={() => commit(DEFAULT_CONSENT_CHOICES)}
                  className="cursor-pointer rounded-none border border-[#141518] bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#141518] transition-colors hover:border-[#006b97] hover:bg-[#006b97]/5 hover:text-[#006b97] sm:order-2 sm:px-5 sm:py-3"
                >
                  Reject optional
                </button>
                <button
                  type="button"
                  onClick={() => commit({ analytics: true, preferences: true })}
                  className="cursor-pointer rounded-none border border-[#141518] bg-[#141518] px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#f4f2ec] transition-colors hover:border-[#006b97] hover:bg-[#006b97] sm:order-3 sm:px-6 sm:py-3"
                >
                  Accept all
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Matching light boxed Cookie Preferences Modal (Radix Dialog) */}
      <DialogPrimitive.Root open={modalOpen} onOpenChange={setModalOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#080a0f]/55 backdrop-blur-sm transition-opacity" />
          <DialogPrimitive.Content
            data-surface="light"
            className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-none border border-black/20 bg-[#fdfcfa] p-6 text-[#141518] shadow-[0_32px_96px_-24px_rgba(8,10,15,0.45)] outline-none sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#006b97]">
                  Cookie preferences
                </p>
                <DialogPrimitive.Title className="mt-2 text-xl font-normal tracking-[-0.025em] text-[#141518] sm:text-2xl">
                  Manage your privacy choices
                </DialogPrimitive.Title>
              </div>
              <DialogPrimitive.Close
                aria-label="Close cookie preferences"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-none border border-black/20 text-[#4c5158] transition-colors hover:border-[#006b97] hover:text-[#006b97]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </DialogPrimitive.Close>
            </div>

            <DialogPrimitive.Description className="mt-3 text-[13px] leading-relaxed text-[#4c5158]">
              Your choice is stored locally in the first-party cookie{" "}
              <code className="rounded-none border border-black/10 bg-[#f5f3ee] px-1.5 py-0.5 font-mono text-[11px] text-[#141518]">
                {CONSENT_COOKIE_NAME}
              </code>{" "}
              for 180 days. You can update it anytime from the footer.
            </DialogPrimitive.Description>

            <div className="mt-6 divide-y divide-black/10 border border-black/15 bg-[#f5f3ee]/60">
              {CATEGORIES.map((category) => {
                const isChecked =
                  category.key === "necessary" ? true : draft[category.key];
                const switchId = `cookie-toggle-${category.key}`;

                return (
                  <div
                    key={category.key}
                    className="flex items-start justify-between gap-4 p-4 sm:p-5"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <label
                          htmlFor={switchId}
                          className="text-sm font-medium text-[#141518]"
                        >
                          {category.title}
                        </label>
                        {category.locked && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#686d75]">
                            Always active
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-[#4c5158]">
                        {category.description}
                      </p>
                    </div>
                    <ConsentSwitch
                      id={switchId}
                      checked={isChecked}
                      disabled={category.locked}
                      label={`${category.title} cookies`}
                      onToggle={() => {
                        if (category.key === "necessary") return;
                        const k = category.key;
                        setDraft((prev) => ({ ...prev, [k]: !prev[k] }));
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {saved && (
              <p className="mt-4 font-mono text-[11px] text-[#686d75]">
                Last saved{" "}
                {new Date(saved.updatedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-black/10 pt-5">
              <button
                type="button"
                onClick={() => commit(DEFAULT_CONSENT_CHOICES)}
                className="cursor-pointer rounded-none border border-black/25 bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#141518] transition-colors hover:border-[#006b97] hover:text-[#006b97]"
              >
                Reject optional
              </button>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => commit(draft)}
                  className="cursor-pointer rounded-none border border-[#141518] bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.02em] text-[#141518] transition-colors hover:border-[#006b97] hover:text-[#006b97]"
                >
                  Save preferences
                </button>
                <button
                  type="button"
                  onClick={() => commit({ analytics: true, preferences: true })}
                  className="cursor-pointer rounded-none border border-[#141518] bg-[#141518] px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[#f4f2ec] transition-colors hover:border-[#006b97] hover:bg-[#006b97]"
                >
                  Accept all
                </button>
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}

/**
 * Small client button used in Privacy notice and SiteFooter so users can
 * reopen and update their cookie preferences at any time.
 */
export function CookiePreferencesButton({
  className,
  children = "Cookie preferences",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(OPEN_PREFERENCES_EVENT));
      }}
      className={cn("cursor-pointer text-left", className)}
    >
      {children}
    </button>
  );
}
