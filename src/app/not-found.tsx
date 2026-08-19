import { NotFoundState } from "@/components/feedback/error-state";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10">
      <NotFoundState />
    </div>
  );
}
