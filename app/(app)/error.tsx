"use client";

import { useEffect } from "react";
import Button, { ButtonLink } from "../components/ui/Button";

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
    <div>
      <header className="bg-accent text-accent-ink">
        <div className="page-wrap pt-4 pb-8 md:pb-12">
          <h1 className="poster-headline max-w-[13ch] text-[clamp(3rem,8vw,6rem)] text-balance">
            Something went wrong
          </h1>
        </div>
      </header>
      <div className="page-wrap flex flex-col items-start gap-5 py-8">
        <p
          role="alert"
          className="rounded-sm bg-error px-4 py-3 text-base text-paper"
        >
          An unexpected error occurred. You can try again or go back to your garage.
        </p>

        {error?.message && process.env.NODE_ENV === "development" && (
          <code className="w-full text-base wrap-anywhere text-ink-muted">
            {error.message}
          </code>
        )}

        <div className="flex flex-wrap gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href="/dashboard" variant="outline">
            Go to Garage
          </ButtonLink>
        </div>

        <p className="text-sm text-ink-muted">DashClue · Unexpected error</p>
      </div>
    </div>
  );
}
