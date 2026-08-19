import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, label, id, ...props }, ref) => {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <label htmlFor={inputId} className="flex items-start gap-2.5 cursor-pointer group">
      <input
        id={inputId}
        ref={ref}
        type="checkbox"
        className={cn(
          "mt-0.5 h-4 w-4 rounded-[6px] border border-border bg-white text-primaryGreen focus:ring-2 focus:ring-primaryGreen/20 focus:ring-offset-0 checked:bg-primaryGreen checked:border-primaryGreen disabled:opacity-50",
          className
        )}
        {...props}
      />
      {label && <span className="text-sm leading-5 text-charcoal group-hover:text-deepEmerald">{label}</span>}
    </label>
  );
});
Checkbox.displayName = "Checkbox";
