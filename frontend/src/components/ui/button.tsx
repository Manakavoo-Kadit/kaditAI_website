/**
 * Adapted from shadcn/ui Button (MIT License — https://github.com/shadcn-ui/ui)
 */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-[#111418] text-[#f7f6f2] hover:bg-[#232931]",
        "dark-solid":
          "rounded-full bg-[#f4f3ef] text-[#090b0e] hover:bg-[#e5e3dc]",
        outline:
          "rounded-full border border-black/20 bg-transparent text-[#111418] hover:border-black/45 hover:bg-black/[0.03]",
        "outline-dark":
          "rounded-full border border-white/25 bg-transparent text-[#f4f3ef] hover:border-white/50 hover:bg-white/[0.06]",
        mineral:
          "rounded-full bg-[#3b627a] text-[#f7f6f2] hover:bg-[#2f5065]",
        ghost:
          "rounded-full bg-transparent text-current hover:bg-black/[0.05]",
        "ghost-dark":
          "rounded-full bg-transparent text-[#f4f3ef] hover:bg-white/[0.08]",
        link: "underline-offset-4 hover:underline text-[#3b627a] p-0 h-auto",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
