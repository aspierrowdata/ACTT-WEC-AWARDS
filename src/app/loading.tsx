import { PageSkeleton } from "@/components/feedback/loading";
export default function Loading() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-8">
      <PageSkeleton />
    </div>
  );
}
