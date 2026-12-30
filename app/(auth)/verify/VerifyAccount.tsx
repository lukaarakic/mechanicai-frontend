"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Button, { ButtonLink } from "@/app/components/ui/Button";
import AuthHeader from "@/app/components/AuthHeader";
import Field from "@/app/components/ui/Field";
import FormMessage from "@/app/components/ui/FormMessage";
import {
  verifyAccountAction,
  type VerifyAccountResult,
} from "@/app/lib/actions/auth/verify-account";

// Verifies from the browser instead of while rendering the page: mail scanners
// open links in emails, and would use up the one-time key before the user does.
const VerifyAccount = ({ verificationKey }: { verificationKey: string }) => {
  const [result, setResult] = useState<VerifyAccountResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const error = result?.error;
  const started = useRef(false);

  const verify = useCallback(
    (formData?: FormData) => {
      startTransition(async () => {
        try {
          // On success the action redirects into the app.
          const failed = await verifyAccountAction(verificationKey, formData);
          if (failed) setResult(failed);
        } catch {
          setResult({ error: "unavailable" });
        }
      });
    },
    [verificationKey],
  );

  useEffect(() => {
    // The key works once, so never send it twice (effects run twice in dev).
    if (started.current) return;
    started.current = true;
    verify();
  }, [verify]);

  if (!error) {
    return (
      <p role="status" className="section-heading text-[2rem]">
        Verifying your email…
      </p>
    );
  }

  if (error === "password") {
    return (
      <>
        <AuthHeader
          title="Choose your password"
          subtitle="This email was used to sign up more than once. Choose the password you want to keep, and only that one will work."
        />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            verify(new FormData(event.currentTarget));
          }}
          aria-label="Choose Password Form"
          className="flex flex-col gap-4"
        >
          <div>
            <Field
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Enter your password"
            />
            <FormMessage error={result?.fieldErrors?.password} />
          </div>
          <div>
            <Field
              id="password-confirm"
              name="password-confirm"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Confirm your password"
            />
            <FormMessage error={result?.fieldErrors?.["password-confirm"]} />
          </div>
          <Button className="mt-2 w-full" type="submit" disabled={isPending}>
            {isPending ? "Saving…" : "Save and continue"}
          </Button>
        </form>
      </>
    );
  }

  return (
    <div>
      <h1 className="section-heading text-balance">
        {error === "invalid"
          ? "This link no longer works"
          : "We couldn't verify your email"}
      </h1>
      <p role="alert" className="my-5 rounded-sm bg-error px-4 py-3 text-base font-medium text-paper">
        {error === "invalid"
          ? "It may have been used already. Try logging in. If your email still needs verifying, you can get a new link there."
          : "Something went wrong on our side. Please try again."}
      </p>
      {error === "invalid" ? (
        <ButtonLink href="/login">Go to log in</ButtonLink>
      ) : (
        <Button
          onClick={() => {
            setResult(null);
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
