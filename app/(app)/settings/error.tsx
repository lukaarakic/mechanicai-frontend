"use client";

import Button from "@/app/components/ui/Button";
import { useEffect } from "react";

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
    <div className="flex flex-col items-start gap-4">
      <h2 className="section-heading text-3xl">Something went wrong</h2>
      <p
        role="alert"
        className="rounded-sm bg-error px-4 py-3 text-base text-paper"
      >
        An unexpected error occurred. Please try again.
      </p>
      {error?.message && process.env.NODE_ENV === "development" && (
        <code className="w-full text-base wrap-anywhere text-ink-muted">
          {error.message}
        </code>
      )}
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
