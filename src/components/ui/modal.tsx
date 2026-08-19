"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Modal({ open, onClose, title, children, className }: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    ref.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 bg-charcoal/30 backdrop-blur-sm" />
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className={cn("relative w-full max-w-lg rounded-card bg-white shadow-card border border-border p-6 animate-fadeIn focus:outline-none", className)}>
        {title && <h2 className="font-sora text-lg font-semibold text-charcoal mb-4">{title}</h2>}
        {children}
        <button onClick={onClose} aria-label="Close dialog" className="absolute right-4 top-4 rounded-full p-1 text-muted hover:text-charcoal hover:bg-ivory focus-visible:ring-2 focus-visible:ring-luxuryGold">✕</button>
      </div>
    </div>
  );
}
