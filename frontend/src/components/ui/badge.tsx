/**
 * Adapted from shadcn/ui Badge (MIT License — https://github.com/shadcn-ui/ui)
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-black/15 bg-black/[0.03] text-[#4a525d]",
        dark: "border-white/15 bg-white/[0.06] text-[#b2b8c0]",
        simulation:
          "border-[#3b627a]/30 bg-[#3b627a]/[0.08] text-[#2d4e62]",
        "simulation-dark":
          "border-[#8baec4]/35 bg-[#8baec4]/[0.14] text-[#c2d8e6]",
        review: "border-[#8a4b16]/30 bg-[#fdf4ec] text-[#8a4b16]",
        "review-dark":
          "border-[#e0a973]/35 bg-[#e0a973]/[0.12] text-[#f0caa3]",
        ok: "border-[#235d47]/30 bg-[#edf5f1] text-[#235d47]",
        "ok-dark": "border-[#7ec2a4]/35 bg-[#7ec2a4]/[0.12] text-[#b0dec9]",
        error: "border-[#8e2b2b]/30 bg-[#fbeeee] text-[#8e2b2b]",
        "error-dark":
          "border-[#e58b8b]/35 bg-[#e58b8b]/[0.12] text-[#f2baba]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
