import React from "react";

/**
 * Pure CSS route entrance transition across App Router navigations & redirects.
 * Starts at readable opacity (0.92 -> 1) so SSR and no-JS redirects never flash blank,
 * and avoids transforms so nested `position: sticky` sections always stay pinned.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="kadit-route-enter">{children}</div>;
}
