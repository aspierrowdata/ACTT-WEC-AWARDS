"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Tooltip({ content, children, className }: { content: string; children: React.ReactNode; className?: string }) {
  const [visible, setVisible] = React.useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)} onFocus={() => setVisible(true)} onBlur={() => setVisible(false)}>
      {children}
      {visible && (
        <span role="tooltip" className={cn("absolute left-1/2 -translate-x-1/2 bottom-full mb-2 rounded-[8px] bg-charcoal px-2.5 py-1 text-xs text-white whitespace-nowrap shadow-soft z-10", className)}>
          {content}
        </span>
      )}
    </span>
  );
}
