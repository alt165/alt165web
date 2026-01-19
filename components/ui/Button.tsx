"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-bold tracking-wide transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
          {
            // Variants
            "bg-primary text-black hover:brightness-110 shadow-[0_0_15px_rgba(25,229,230,0.3)] btn-neon-hover":
              variant === "primary",
            "border border-black/10 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/5":
              variant === "secondary",
            "hover:bg-black/5 dark:hover:bg-white/5": variant === "ghost",
            // Sizes
            "h-10 px-4 text-sm rounded-lg": size === "sm",
            "h-12 px-6 text-sm rounded-lg": size === "md",
            "h-14 px-8 text-base rounded-lg": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
