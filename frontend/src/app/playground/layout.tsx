import React from "react";
import { PlaygroundBar } from "@/components/playground/PlaygroundBar";

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pb-24">
      <div id="main-content">{children}</div>
      <PlaygroundBar />
    </div>
  );
}
