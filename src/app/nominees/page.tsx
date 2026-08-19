import { EmptyState } from "@/components/feedback/empty";
export default function NomineesPage() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="font-sora text-3xl font-bold text-charcoal">Approved Nominees</h1>
      <p className="mt-2 text-muted">Only approved nominees appear here. Nominate someone or check back later.</p>
      <div className="mt-8">
        <EmptyState title="No approved nominees yet" description="Approved nominees will be published here once review begins in Phase 2." actionLabel="Nominate" actionHref="/nominate" />
      </div>
      <p className="mt-6 text-xs text-muted">Voting is handled externally via CastVote — not inside this application.</p>
    </div>
  );
}
