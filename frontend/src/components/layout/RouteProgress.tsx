"use client";

import React from "react";
import { ProgressProvider } from "@bprogress/next/app";

/**
 * Route-change and redirect top loading bar powered by @bprogress/next
 * (React 19 + Next.js 15 App Router compatible, MIT license).
 */
export function RouteProgress({ children }: { children: React.ReactNode }) {
  return (
    <ProgressProvider
      height="2px"
      color="#02a5e7"
      options={{ showSpinner: false, trickleSpeed: 180, minimum: 0.14 }}
      delay={40}
      shallowRouting
    >
      {children}
    </ProgressProvider>
  );
}
