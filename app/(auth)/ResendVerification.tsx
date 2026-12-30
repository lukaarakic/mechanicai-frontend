"use client";

import { useActionState } from "react";
import { resendVerificationAction } from "@/app/lib/actions/auth/resend-verification";
import FormMessage from "@/app/components/ui/FormMessage";

const ResendVerification = ({ email }: { email: string }) => {
  const [state, action, isPending] = useActionState(
    resendVerificationAction,
    {},
  );

  return (
    <form action={action} className="flex flex-col gap-1">
      <input type="hidden" name="email" value={email} />
      <button
        type="submit"
        disabled={isPending}
        className="auth-link cursor-pointer disabled:cursor-wait disabled:no-underline"
      >
        {isPending ? "Sending..." : "Resend verification email"}
      </button>
      <FormMessage
        error={state.error}
        success={state.message}
      />
    </form>
  );
};

export default ResendVerification;
