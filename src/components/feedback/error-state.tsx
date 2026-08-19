import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "Something went wrong",
  description = "We encountered an unexpected error. Please try again.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-red-200 bg-red-50/60 px-6 py-14 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-red-200 text-red-600">!</div>
      <h3 className="font-sora text-base font-semibold text-charcoal">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-muted">{description}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export function UnauthorizedState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="font-sora text-7xl font-bold text-border">401</p>
      <h1 className="mt-2 font-sora text-2xl font-semibold text-charcoal">Unauthorized</h1>
      <p className="mt-2 text-muted">You need to sign in to access this page.</p>
      <Link href="/admin/login" className="mt-6 inline-flex h-11 items-center rounded-[12px] bg-primaryGreen px-6 text-white hover:bg-deepEmerald">Sign in</Link>
    </div>
  );
}

export function NotFoundState({ message = "The page you’re looking for doesn’t exist." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="font-sora text-7xl font-bold text-border">404</p>
      <h1 className="mt-2 font-sora text-2xl font-semibold text-charcoal">Page not found</h1>
      <p className="mt-2 text-muted">{message}</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-[12px] bg-primaryGreen px-6 text-white hover:bg-deepEmerald">Back to home</Link>
    </div>
  );
}
