import * as React from "react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, id, children, ...props }, ref) => {
    const autoId = React.useId();
    const selectId = id ?? autoId;
    return (
      <div className="space-y-1.5">
        {label && <label htmlFor={selectId} className="text-sm font-medium text-charcoal">{label}</label>}
        <select
          id={selectId}
          ref={ref}
          className={cn(
            "flex h-11 w-full rounded-[12px] border border-border bg-white px-4 pr-8 text-[15px] text-charcoal focus:outline-none focus:ring-2 focus:ring-primaryGreen/20 focus:border-primaryGreen disabled:opacity-50",
            error && "border-red-400 focus:ring-red-200 focus:border-red-400",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
          {...props}
        >
          {children}
        </select>
        {error ? <p id={`${selectId}-error`} className="text-xs text-red-600">{error}</p> : hint ? <p id={`${selectId}-hint`} className="text-xs text-muted">{hint}</p> : null}
      </div>
    );
  }
);
Select.displayName = "Select";
