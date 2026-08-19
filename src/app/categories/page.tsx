import { EmptyState } from "@/components/feedback/empty";
export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-sora text-3xl font-bold text-charcoal">Award Categories</h1>
      <p className="mt-2 text-muted">Categories will be announced soon.</p>
      <div className="mt-8">
        <EmptyState title="Categories coming soon" description="Award categories for ’26 are being finalised and will appear here." />
      </div>
    </div>
  );
}
