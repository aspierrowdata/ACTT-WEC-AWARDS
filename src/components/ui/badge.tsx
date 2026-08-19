import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border border-luxuryGold/30 bg-brightGold/20 px-3 py-1 text-xs font-medium tracking-wide text-deepEmerald",
        className
      )}
      {...props}
    />
  );
}
export function MonoBadge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-ivory px-2.5 py-1 font-mono text-xs tracking-wider text-muted",
        className
      )}
      {...props}
    />
  );
}
