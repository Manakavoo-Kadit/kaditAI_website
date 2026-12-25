import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND, ENTRY_COPY } from "@/content/site-data";
import { MagneticWrap } from "@/components/editorial/HumanMotion";

const FOOTER_LINKS = [
  { label: "Discover", href: "/discover" },
  { label: "AI Possibilities", href: "/possibilities" },
  { label: "Experience AI", href: "/experience" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy notice", href: "/privacy" },
];

export function SiteFooter({ showInvite = true }: { showInvite?: boolean }) {
  return (
    <footer
      data-surface="dark"
      className="relative overflow-hidden bg-[#0a0b0e] text-[#f4f2ec]"
    >
      <div className="kadit-grain absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {showInvite && (
          <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 py-24 md:flex-row md:items-end md:py-32">
            <h2 className="max-w-[16ch] text-[clamp(2.2rem,4.8vw,4.25rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              {ENTRY_COPY.closingPrompt}
            </h2>
            <MagneticWrap>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ec] px-8 py-4 text-sm font-medium text-[#0a0b0e] transition-colors hover:bg-[#dfe8ee]"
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

        <div className="flex flex-col gap-6 py-10 text-sm text-[#868c96] md:flex-row md:items-center md:justify-between">
          <p className="text-[#b9bdc4]">{BRAND.footerLine}</p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#f4f2ec]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
