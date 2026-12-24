"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EditorialNav, type NavVariant } from "@/components/layout/EditorialNav";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function NavigationPlaygroundPage() {
  const [variant, setVariant] = useState<NavVariant>("cards");
  const [polarity, setPolarity] = useState<"light" | "dark">("light");

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 text-[#111418] sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1380px]">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#4a525d] hover:text-[#111418]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Playground Hub
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3b627a]">
              03 / Navigation Lab
            </p>
            <h1 className="mt-2 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.03em]">
              Full-Screen Editorial Overlays
            </h1>
          </div>
          <Badge variant="default">Accessible Radix Sheet • MIT</Badge>
        </div>

        <div className="my-6 flex flex-wrap items-center gap-3">
          {(
            [
              { id: "cards", label: "Variant A: 3-Card Editorial Stack" },
              { id: "fullbleed", label: "Variant B: Full-Bleed Editorial Index" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setVariant(item.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium cursor-pointer",
                variant === item.id
                  ? "border-[#111418] bg-[#111418] text-[#f7f6f2]"
                  : "border-black/15 bg-white text-[#4a525d] hover:border-black/40"
              )}
            >
              {item.label}
            </button>
          ))}

          <span className="mx-1 hidden h-5 w-px bg-black/15 sm:block" />

          {(["light", "dark"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPolarity(p)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer",
                polarity === p
                  ? "border-[#3b627a] bg-[#3b627a]/10 text-[#2d4e62]"
                  : "border-black/15 text-[#636c78]"
              )}
            >
              Header over: {p}
            </button>
          ))}
        </div>

        {/* Simulated live viewport frame */}
        <div
          data-surface={polarity}
          className={cn(
            "relative min-h-[420px] overflow-hidden rounded-[26px] border transition-colors duration-300",
            polarity === "dark"
              ? "border-white/15 bg-[#090b0e] text-[#f4f3ef]"
              : "border-black/10 bg-[#eeede8] text-[#111418]"
          )}
        >
          <EditorialNav
            variant={variant}
            polarity={polarity}
            fixed={false}
            activeLabel="AI Possibilities"
          />

          <div className="flex min-h-[340px] flex-col items-center justify-center px-6 text-center">
            <p
              className={cn(
                "font-mono text-xs uppercase tracking-[0.08em]",
                polarity === "dark" ? "text-[#8baec4]" : "text-[#3b627a]"
              )}
            >
              Click “Menu” in the top-right bar above
            </p>
            <p className="mt-3 max-w-[46ch] text-lg leading-relaxed sm:text-xl">
              Test keyboard tabbing, Escape-to-close, focus return to the Menu
              trigger, and background scroll lock.
            </p>
            <p
              className={cn(
                "mt-3 text-sm",
                polarity === "dark" ? "text-[#848d98]" : "text-[#636c78]"
              )}
            >
              Active variant:{" "}
              <strong>
                {variant === "cards"
                  ? "3-Card Modular Editorial Stack"
                  : "Full-Bleed Typographic Index"}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
