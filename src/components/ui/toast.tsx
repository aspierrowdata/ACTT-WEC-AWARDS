"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Toast({ message, variant = "default", onClose }: { message: string; variant?: "default" | "success" | "error"; onClose?: () => void }) {
  return (
    <div role="status" aria-live={variant === "error" ? "assertive" : "polite"} className={cn(
      "rounded-[16px] border px-4 py-3 text-sm shadow-card flex items-center justify-between gap-4",
      variant === "error" ? "bg-red-50 border-red-200 text-red-800" : variant === "success" ? "bg-emerald/5 border-emerald/20 text-deepEmerald" : "bg-white border-border text-charcoal"
    )}>
      <span>{message}</span>
      {onClose && <button onClick={onClose} aria-label="Dismiss" className="shrink-0 rounded-full p-1 hover:bg-black/5">✕</button>}
    </div>
  );
}

export function ToastContainer({ children }: { children: React.ReactNode }) {
  return <div aria-live="polite" className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[min(90vw,360px)]">{children}</div>;
}
