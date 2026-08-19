import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(({ className, label, id, ...props }, ref) => {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <label htmlFor={inputId} className="flex items-center gap-2.5 cursor-pointer group">
      <input
        id={inputId}
        ref={ref}
        type="radio"
        className={cn(
          "h-4 w-4 border border-border bg-white text-primaryGreen focus:ring-2 focus:ring-primaryGreen/20 checked:bg-primaryGreen disabled:opacity-50",
          className
        )}
        {...props}
      />
      {label && <span className="text-sm text-charcoal group-hover:text-deepEmerald">{label}</span>}
    </label>
  );
});
Radio.displayName = "Radio";

export function RadioGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div role="radiogroup" className={cn("flex flex-col gap-2", className)} {...props} />;
}
