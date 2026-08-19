import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted">ADMIN</p>
          <h1 className="font-sora text-xl font-semibold text-charcoal">Admin — Foundation</h1>
        </div>
        <Link href="/" className="text-sm text-muted hover:text-charcoal">
          ← Back to site
        </Link>
      </div>
      <div className="rounded-card border border-border bg-white p-6">
        <p className="text-sm text-muted">Admin dashboard lands in Phase 2. Auth guard (<code className="font-mono text-xs bg-ivory px-1.5 py-0.5 rounded border">requireAdmin()</code>) is in place. This layout proves the admin segment is segmented from public pages.</p>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
