"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function FileUpload({ label, hint, error, id, ...props }: { label?: string; hint?: string; error?: string; id?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const autoId = React.useId() as string;
  const inputId = id ?? autoId;
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={inputId} className="text-sm font-medium text-charcoal">{label}</label>}
      <label htmlFor={inputId} className={cn("flex flex-col items-center justify-center rounded-[16px] border border-dashed border-border bg-white px-6 py-8 text-center hover:bg-ivory cursor-pointer focus-within:ring-2 focus-within:ring-primaryGreen/20", error && "border-red-400")}>
        <span className="text-sm text-muted">Drag & drop or <span className="text-primaryGreen font-medium">browse</span></span>
        {hint && <span className="mt-1 text-xs text-muted">{hint}</span>}
        <input id={inputId} type="file" className="sr-only" aria-invalid={!!error} {...props} />
      </label>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
