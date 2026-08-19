import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, description, actions, className }: { eyebrow?: string; title: string; description?: string; actions?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div>
        {eyebrow && <p className="font-mono text-xs tracking-widest text-muted uppercase mb-2">{eyebrow}</p>}
        <h2 className="font-sora text-2xl sm:text-3xl font-bold text-charcoal">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
