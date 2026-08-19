import { cn } from "@/lib/utils";

export function LoadingSpinner({ className, label = "Loading…" }: { className?: string; label?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-12 gap-3", className)} role="status" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-primaryGreen border-t-transparent" aria-hidden />
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-card-sm bg-border/60", className)} {...props} />;
}

export function PageSkeleton() {
  return (
    <div className="space-y-4 p-6">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 pt-4">
        <Skeleton className="h-40" /><Skeleton className="h-40" /><Skeleton className="h-40" />
      </div>
    </div>
  );
}
