import { cn } from "@/lib/utils";

type Variant = "info" | "success" | "warning" | "error" | "gold";

const styles: Record<Variant, string> = {
  info: "border-border bg-white text-charcoal",
  success: "border-emerald/20 bg-emerald/5 text-deepEmerald",
  warning: "border-luxuryGold/30 bg-brightGold/10 text-charcoal",
  error: "border-red-200 bg-red-50 text-red-800",
  gold: "border-luxuryGold/40 bg-brightGold/15 text-deepEmerald",
};

export function Alert({ variant = "info", className, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { variant?: Variant }) {
  // Never rely on colour alone — add role + icon via aria
  const role = variant === "error" ? "alert" : "status";
  return (
    <div role={role} aria-live={variant === "error" ? "assertive" : "polite"} className={cn("rounded-[16px] border px-4 py-3 text-sm flex gap-3", styles[variant], className)} {...props}>
      <span aria-hidden className="mt-0.5 h-2 w-2 rounded-full bg-current shrink-0" />
      <div className="flex-1">{children}</div>
    </div>
  );
}
