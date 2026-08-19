import Link from "next/link";
import { cn } from "@/lib/utils";

export function Breadcrumb({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex items-center gap-2 flex-wrap">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-muted">/</span>}
            {it.href ? <Link href={it.href} className="text-muted hover:text-charcoal focus-visible:ring-2 focus-visible:ring-luxuryGold rounded">{it.label}</Link> : <span className="text-charcoal font-medium" aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
