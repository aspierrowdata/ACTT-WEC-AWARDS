import { Button } from "@/components/ui/button";

export function EmptyState({
  title = "Nothing here yet",
  description = "There are no items to display.",
  actionLabel,
  actionHref,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-border bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory border border-border text-muted">∅</div>
      <h3 className="font-sora text-lg font-semibold text-charcoal">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted">{description}</p>
      {actionLabel && actionHref && (
        <a href={actionHref} className="mt-6">
          <Button variant="secondary">{actionLabel}</Button>
        </a>
      )}
    </div>
  );
}
