"use client";
import { ErrorState } from "@/components/feedback/error-state";
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10">
      <ErrorState description={error.message || "An unexpected server error occurred."} onRetry={reset} />
    </div>
  );
}
