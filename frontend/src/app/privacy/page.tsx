import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CursorAura } from "@/components/editorial/HumanMotion";
import { AmbientCrystal } from "@/components/visual/AmbientCrystal";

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
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="max-w-[680px] space-y-6 rounded-[24px] border border-black/10 bg-[#fdfcfa] p-8 sm:p-12 lg:col-span-7">
            <h1 className="text-3xl font-normal tracking-[-0.025em] sm:text-4xl">
              Privacy notice
            </h1>
            <p className="text-[15px] leading-relaxed text-[#4c5158]">
              Approved privacy notice text is required before public launch. No
              personal data is stored or transmitted by the simulated
              demonstrations on this website.
            </p>
          </div>
          <div className="hidden justify-center lg:col-span-5 lg:flex">
            <AmbientCrystal variant="ripple" tone="light" className="h-56 w-56" />
          </div>
        </div>
      </main>

      <SiteFooter showInvite={false} />
    </div>
  );
}
