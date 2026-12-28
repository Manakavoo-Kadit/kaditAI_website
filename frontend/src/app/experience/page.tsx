import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Redirecting to AI in Action — KADIT.ai",
  robots: { index: false, follow: true },
};

/**
 * Static-export safe fallback redirect with branded loading animation.
 * On Cloudflare Pages, public/_redirects performs a true HTTP 301 edge redirect first.
 */
export default function ExperienceRedirectPage() {
  return (
    <main
      data-surface="dark"
      className="flex min-h-screen flex-col items-center justify-center bg-[#080a0f] px-6 text-center text-[#f4f2ec]"
    >
      <meta httpEquiv="refresh" content="0;url=/ai-in-action" />

      <div className="flex flex-col items-center gap-5">
        <p translate="no" className="text-lg font-semibold tracking-[0.06em]">
          KADIT<span className="text-[#02a5e7]">.ai</span>
        </p>

        <div
          aria-hidden="true"
          className="h-[1.5px] w-40 overflow-hidden bg-white/12"
        >
          <div className="kadit-redirect-bar h-full w-1/2 bg-[#02a5e7]" />
        </div>

        <p role="status" aria-live="polite" className="text-sm text-[#b9bdc4]">
          Redirecting to AI in Action…
        </p>

        <Link
          href="/ai-in-action"
          className="mt-2 inline-flex items-center rounded-full bg-[#f4f2ec] px-6 py-2.5 text-sm font-medium text-[#080a0f] transition-colors hover:bg-[#02a5e7]"
        >
          Continue to AI in Action
        </Link>
      </div>
    </main>
  );
}
