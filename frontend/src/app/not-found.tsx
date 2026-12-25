import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f3ee] text-[#141518]">
      <SiteHeader defaultPolarity="light" />
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start justify-center px-5 pt-32 pb-20 sm:px-8 lg:px-14"
      >
        <p className="text-sm text-[#686d75]">404</p>
        <h1 className="mt-3 text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
          This page could not be found.
        </h1>
        <Link
          href="/"
          className="mt-8 rounded-full bg-[#141518] px-7 py-3 text-sm font-medium text-[#f5f3ee] transition-colors hover:bg-[#35596e]"
        >
          Return home
        </Link>
      </main>
      <SiteFooter showInvite={false} />
    </div>
  );
}
