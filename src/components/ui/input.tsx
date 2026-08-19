import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}
export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, label, error, hint, id, ...props }, ref) => {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={inputId} className="text-sm font-medium text-charcoal">{label}</label>}
      <input
        id={inputId}
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-[12px] border border-border bg-white px-4 text-[15px] text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primaryGreen/20 focus:border-primaryGreen disabled:opacity-50",
          error && "border-red-400 focus:ring-red-200 focus:border-red-400",
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props}
      />
      {error ? <p id={`${inputId}-error`} className="text-xs text-red-600">{error}</p> : hint ? <p id={`${inputId}-hint`} className="text-xs text-muted">{hint}</p> : null}
    </div>
  );
});
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }>(
  ({ className, label, error, id, ...props }, ref) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    return (
      <div className="space-y-1.5">
        {label && <label htmlFor={inputId} className="text-sm font-medium text-charcoal">{label}</label>}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "flex min-h-[110px] w-full rounded-[12px] border border-border bg-white px-4 py-3 text-[15px] text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primaryGreen/20 focus:border-primaryGreen",
            error && "border-red-400",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
