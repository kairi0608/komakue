import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ink)] px-5 py-3 text-white shadow-[0_8px_24px_rgba(7,31,27,0.16)] hover:-translate-y-0.5 hover:bg-[var(--ink-soft)]",
        accent:
          "bg-[var(--lime)] px-5 py-3 text-[var(--ink)] shadow-[0_8px_24px_rgba(190,235,80,0.22)] hover:-translate-y-0.5 hover:bg-[#e3ff91]",
        outline:
          "border border-[var(--line)] bg-white/70 px-5 py-3 text-[var(--ink)] hover:border-[var(--ink)] hover:bg-white",
        ghost: "px-4 py-2 text-[var(--muted)] hover:bg-black/5 hover:text-[var(--ink)]",
      },
      size: {
        default: "h-11",
        lg: "h-14 px-7 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
