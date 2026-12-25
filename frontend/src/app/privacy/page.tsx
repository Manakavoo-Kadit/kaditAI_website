import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CursorAura } from "@/components/editorial/HumanMotion";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";
import { CONSENT_COOKIE_NAME } from "@/lib/consent";

export const metadata = {
  title: "Privacy notice — KADIT.ai",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <CursorAura tone="light" />

      <main
        id="main-content"
        data-surface="light"
        className="mx-auto max-w-[1440px] px-5 pt-36 pb-28 sm:px-8 lg:px-14 lg:pt-44"
      >
        <div className="max-w-[760px] space-y-10 rounded-[24px] border border-black/10 bg-[#fdfcfa] p-8 sm:p-12">
          <div className="space-y-5">
            <h1 className="text-3xl font-normal tracking-[-0.025em] sm:text-4xl">
              Privacy notice
            </h1>
            <p className="text-[15px] leading-relaxed text-[#4c5158]">
              Approved privacy notice text is required before public launch. No
              personal data is stored or transmitted by the illustrative
              walkthroughs on this website.
            </p>
          </div>

          <div className="space-y-5 border-t border-black/10 pt-8">
            <h2 className="text-xl font-normal tracking-[-0.02em] text-[#141518]">
              Cookies &amp; consent
            </h2>
            <p className="text-[14px] leading-relaxed text-[#4c5158]">
              This site does not currently load advertising or third-party
              tracking scripts. If you respond to the cookie notice, only your
              preference state is stored in a single first-party cookie.
            </p>

            <div className="overflow-x-auto rounded-[16px] border border-black/10">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead className="border-b border-black/10 bg-[#f5f3ee] font-mono text-[10px] uppercase tracking-[0.08em] text-[#686d75]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Cookie</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Duration</th>
                    <th className="px-4 py-3 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-[#2d3136]">
                  <tr>
                    <td className="px-4 py-3 font-mono text-[11px]">
                      {CONSENT_COOKIE_NAME}
                    </td>
                    <td className="px-4 py-3">Strictly necessary</td>
                    <td className="px-4 py-3">180 days</td>
                    <td className="px-4 py-3">
                      Stores your cookie consent choice
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CookiePreferencesButton className="inline-flex items-center rounded-full bg-[#141518] px-5 py-2.5 text-xs font-medium text-[#f4f2ec] transition-colors hover:bg-[#006b97]">
              Manage cookie preferences
            </CookiePreferencesButton>
          </div>
        </div>
      </main>

      <SiteFooter showInvite={false} />
    </div>
  );
}
