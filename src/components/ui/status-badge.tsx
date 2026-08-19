import { cn } from "@/lib/utils";

type Status = "pending" | "approved" | "rejected" | "review" | "published" | "archived" | "draft";

const map: Record<Status, string> = {
  pending: "bg-brightGold/20 border-luxuryGold/30 text-deepEmerald",
  approved: "bg-emerald/10 border-emerald/20 text-deepEmerald",
  rejected: "bg-red-50 border-red-200 text-red-700",
  review: "bg-ivory border-border text-muted",
  published: "bg-deepEmerald text-white border-deepEmerald",
  archived: "bg-border/40 border-border text-muted",
  draft: "bg-white border-dashed border-border text-muted",
};

export function StatusBadge({ status, className, ...props }: { status: Status } & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("inline-flex items-center rounded-pill border px-3 py-1 text-xs font-medium", map[status], className)} {...props}>
      <span aria-hidden className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
