"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import Button from "@/app/components/ui/Button";
import { verifyAccountAction } from "@/app/lib/actions/auth/verify-account";

// Verifies from the browser instead of while rendering the page: mail scanners
// open links in emails, and would use up the one-time key before the user does.
const VerifyAccount = ({ verificationKey }: { verificationKey: string }) => {
  const [error, setError] = useState<"invalid" | "unavailable" | null>(null);
  const [, startTransition] = useTransition();
  const started = useRef(false);

  const verify = useCallback(() => {
    startTransition(async () => {
      try {
        const result = await verifyAccountAction(verificationKey);
        // On success the action redirects into the app.
        if (result?.error) setError(result.error);
      } catch {
        setError("unavailable");
      }
    });
  }, [verificationKey]);

  useEffect(() => {
    // The key works once, so never send it twice (effects run twice in dev).
    if (started.current) return;
    started.current = true;
    verify();
  }, [verify]);

  if (!error) {
    return (
      <p role="status" className="text-center text-sm text-white/50">
        Verifying your email…
      </p>
    );
  }

  return (
    <div className="text-center">
      <h1 className="text-base font-semibold text-white">
        {error === "invalid"
          ? "This link no longer works"
          : "We couldn't verify your email"}
      </h1>
      <p role="alert" className="mt-1.5 mb-6 text-sm text-white/50">
        {error === "invalid"
          ? "It may have been used already. Try logging in. If your email still needs verifying, you can get a new link there."
          : "Something went wrong on our side. Please try again."}
      </p>
      {error === "invalid" ? (
        <Link
          href="/login"
          className="text-sm text-white/70 underline underline-offset-2 hover:text-white"
        >
          Go to log in
        </Link>
      ) : (
        <Button
          onClick={() => {
            setError(null);
            verify();
          }}
        >
          Try again
        </Button>
      )}
    </div>
  );
};

export default VerifyAccount;
