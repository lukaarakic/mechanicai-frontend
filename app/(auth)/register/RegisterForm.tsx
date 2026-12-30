"use client";

import { MailCheck } from "lucide-react";
import BotCheck from "@/app/components/ui/BotCheck";
import Button from "@/app/components/ui/Button";
import Field from "@/app/components/ui/Field";
import AuthHeader from "@/app/components/AuthHeader";
import { registerAction } from "@/app/lib/actions/auth/register";
import { useActionState, useState } from "react";
import FormMessage from "@/app/components/ui/FormMessage";
import ResendVerification from "../ResendVerification";
import { usePendingProblem } from "@/app/lib/pending-problem";

const RegisterForm = ({
  signupPath,
  hasGuestChat,
}: {
  signupPath?: string;
  // The visitor already answered questions on /start.
  hasGuestChat: boolean;
}) => {
  const [state, action, isPending] = useActionState(registerAction, {
    errors: null,
    success: false,
  });
  const pendingProblem = usePendingProblem();
  // Controlled so the email survives React's form reset after a failed submit.
  const [email, setEmail] = useState("");

  return (
    <>
      <AuthHeader
        title="Create an account"
        subtitle="Start free. No card needed."
      />

      {(hasGuestChat || pendingProblem) && !state.success && (
        <div
          role="status"
          className="mb-5 rounded-sm bg-accent p-4 text-lg leading-snug font-semibold tracking-tight text-accent-ink"
        >
          {hasGuestChat
            ? "We saved your answers. Create a free account to see your diagnosis."
            : "We saved your problem. Create a free account and it will be waiting in your first diagnosis."}
        </div>
      )}

      {state.success ? (
        <div className="flex flex-col gap-3">
          <p
            role="status"
            className="flex items-center gap-3 rounded-sm bg-success-bg p-4 text-xl font-bold tracking-tight text-success"
          >
            <MailCheck aria-hidden className="size-6 shrink-0" />
            {state.pendingVerification
              ? "Check your email"
              : "Account created!"}
          </p>
          <p className="wrap-anywhere">
            {state.pendingVerification
              ? `${state.email} is already registered but not verified yet. We sent the verification link again. Open it to get started.`
              : `We sent a verification link to ${state.email}. Open it to get started.`}
          </p>
          {state.email && <ResendVerification email={state.email} />}
        </div>
      ) : (
        <form
          action={action}
          aria-label="Register Form"
          className="auth-form"
        >
          {signupPath && (
            <input type="hidden" name="signupPath" value={signupPath} />
          )}
          <div>
            <Field
              type="email"
              name="email"
              label="Email"
              autoComplete="email"
              placeholder="yourname@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <FormMessage error={state.errors?.email} />
          </div>

          <div>
            <Field
              type="password"
              name="password"
              label="Password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              required
            />
            <FormMessage error={state.errors?.password} />
          </div>

          <div>
            <Field
              type="password"
              name="confirmPassword"
              label="Confirm password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              required
            />
            <FormMessage error={state.errors?.confirmPassword} />
          </div>

          <BotCheck attempt={state} />
          <FormMessage error={state.errors?.general} />

          <Button className="w-full" disabled={isPending}>
            {isPending ? "Creating account…" : "Create account"}
          </Button>
        </form>
      )}
    </>
  );
};

export default RegisterForm;
