"use client";

import { useEffect } from "react";
import Button from "../components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-start gap-5">
      <h1 className="section-heading">Something went wrong</h1>
      <p role="alert" className="rounded-sm bg-error px-4 py-3 text-base text-paper">
        An unexpected error occurred. Please try again.
      </p>

      {error?.message && process.env.NODE_ENV === "development" && (
        <code className="w-full text-base wrap-anywhere text-ink-muted">
          {error.message}
        </code>
      )}

      <Button onClick={reset}>Try again</Button>
      <p className="text-sm text-ink-muted">DashClue · Unexpected error</p>
    </div>
  );
}
