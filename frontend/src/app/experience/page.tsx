import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Redirecting to AI in Action — KADIT.ai",
  robots: { index: false, follow: true },
};

/**
 * Static-export safe fallback redirect.
 * On Cloudflare Pages, public/_redirects performs a true HTTP 301 edge redirect first.
 */
export default function ExperienceRedirectPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080a0f] px-6 text-center text-[#f4f2ec]">
      <meta httpEquiv="refresh" content="0;url=/ai-in-action" />
      <p className="text-sm text-[#b9bdc4]">This page has moved.</p>
      <Link
        href="/ai-in-action"
        className="mt-4 inline-flex items-center rounded-full bg-[#f4f2ec] px-6 py-2.5 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#02a5e7]"
      >
        Continue to AI in Action
      </Link>
    </main>
  );
}
