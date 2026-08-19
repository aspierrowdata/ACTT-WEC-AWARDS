"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Tabs({ defaultValue, children, className }: { defaultValue?: string; children: React.ReactNode; className?: string }) {
  const [active, setActive] = React.useState<string | undefined>(defaultValue);
  return (
    <div className={cn("", className)}>
      {React.Children.map(children, (child: any) => {
        if (!React.isValidElement(child)) return child;
        if (child.type === TabsList) return React.cloneElement(child as any, { active, setActive });
        if (child.type === TabsContent) return React.cloneElement(child as any, { active });
        return child;
      })}
    </div>
  );
}

export function TabsList({ children, active, setActive, className }: any) {
  return (
    <div role="tablist" className={cn("inline-flex gap-1 rounded-[12px] bg-ivory border border-border p-1", className)}>
      {React.Children.map(children, (child: any) =>
        React.cloneElement(child, { active, setActive })
      )}
    </div>
  );
}

export function TabsTrigger({ value, children, active, setActive }: any) {
  const isActive = active === value;
  return (
    <button role="tab" aria-selected={isActive} onClick={() => setActive(value)} className={cn("rounded-[8px] px-4 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-luxuryGold", isActive ? "bg-white shadow-soft text-charcoal" : "text-muted hover:text-charcoal")}>
      {children}
    </button>
  );
}

export function TabsContent({ value, active, children, className }: any) {
  if (active !== value) return null;
  return <div role="tabpanel" className={cn("pt-4", className)}>{children}</div>;
}
