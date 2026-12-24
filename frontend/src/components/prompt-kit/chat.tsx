/**
 * Adapted from ibelick/prompt-kit (MIT License — https://github.com/ibelick/prompt-kit)
 * Clean reusable UI blocks for deterministic AI simulation previews (zero LLM SDK!).
 */
import React from "react";
import { cn } from "@/lib/utils";

export function Message({
  role,
  label,
  children,
  className,
}: {
  role: "user" | "assistant" | "system";
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        role === "user" ? "items-end" : "items-start",
        className
      )}
    >
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#848d98]">
          {label}
        </span>
      )}
      <div
        className={cn(
          "max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed",
          role === "user" &&
            "border border-[#8baec4]/35 bg-[#8baec4]/[0.14] text-[#f4f3ef]",
          role === "assistant" &&
            "border border-white/10 bg-[#171c22] text-[#e8e7e2]",
          role === "system" &&
            "border border-[#e0a973]/35 bg-[#e0a973]/[0.12] text-[#f5d9bb]"
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function PromptSuggestion({
  selected = false,
  onClick,
  children,
  className,
}: {
  selected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "rounded-full border px-4 py-2 text-left text-xs transition-colors duration-200 cursor-pointer sm:text-[13px]",
        selected
          ? "border-[#8baec4] bg-[#8baec4]/[0.18] text-[#f4f3ef]"
          : "border-white/15 bg-white/[0.03] text-[#c7cdd4] hover:border-white/35 hover:bg-white/[0.07] hover:text-[#f4f3ef]",
        className
      )}
    >
      {children}
    </button>
  );
}
