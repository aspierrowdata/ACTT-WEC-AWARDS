import Link from "next/link";
import { cn } from "@/lib/utils";

export function Pagination({ page, totalPages, baseHref, className }: { page: number; totalPages: number; baseHref: string; className?: string }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2);
  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-1", className)}>
      <Link href={`${baseHref}?page=${Math.max(1, page - 1)}`} aria-label="Previous page" className="rounded-[10px] border border-border bg-white px-3 py-1.5 text-sm hover:bg-ivory disabled:opacity-50">‹</Link>
      {pages.map(p => (
        <Link key={p} href={`${baseHref}?page=${p}`} aria-label={`Page ${p}`} aria-current={p === page ? "page" : undefined} className={cn("rounded-[10px] px-3 py-1.5 text-sm", p === page ? "bg-deepEmerald text-white" : "border border-border bg-white hover:bg-ivory")}>{p}</Link>
      ))}
      <Link href={`${baseHref}?page=${Math.min(totalPages, page + 1)}`} aria-label="Next page" className="rounded-[10px] border border-border bg-white px-3 py-1.5 text-sm hover:bg-ivory">›</Link>
    </nav>
  );
}
