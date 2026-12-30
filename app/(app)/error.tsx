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
    <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center px-5 py-8">
      <div className="section-rule flex flex-col items-start gap-5 pt-5">
        <h1 className="section-heading text-[clamp(2rem,4vw,3rem)]">
          Something went wrong
        </h1>
        <p role="alert" className="rounded-sm bg-error px-4 py-3 text-base text-paper">
          An unexpected error occurred. You can try again or go back home.
        </p>

        {error?.message && process.env.NODE_ENV === "development" && (
          <code className="w-full text-base wrap-anywhere text-ink-muted">
            {error.message}
          </code>
        )}

        <div className="flex flex-wrap gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href="/dashboard" variant="outline">
            Go home
          </ButtonLink>
        </div>

        <p className="text-sm text-ink-muted">DashClue · Unexpected error</p>
      </div>
    </div>
  );
}
