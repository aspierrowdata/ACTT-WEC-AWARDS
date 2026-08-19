import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primaryGreen text-white hover:bg-deepEmerald shadow-soft border border-transparent",
  secondary: "bg-white text-charcoal border border-border hover:bg-ivory",
  ghost: "bg-transparent text-charcoal hover:bg-white/80",
  gold: "bg-luxuryGold text-deepEmerald hover:bg-brightGold border border-luxuryGold font-semibold",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-[52px] px-8 text-base",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export function Button({ className, variant = "primary", size = "md", loading, children, disabled, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-[12px] font-jakarta font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxuryGold focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
          Loading…
        </span>
      ) : (
        children
      )}
    </button>
  );
}
