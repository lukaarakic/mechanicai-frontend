"use client";

import { useActionState, useState } from "react";
import Button from "@/app/components/ui/Button";
import Field from "@/app/components/ui/Field";
import { deleteAccountAction } from "@/app/lib/actions/settings/account/delete-account";
import FormMessage from "@/app/components/ui/FormMessage";

const DeleteAccount = () => {
  const [confirmed, setConfirmed] = useState(false);
  const [state, action, isPending] = useActionState(deleteAccountAction, {
    errors: {},
    success: false,
  });

  return (
    <div className="flex flex-col items-start gap-5">
      <p className="text-base">
        This permanently deletes your account, cars and diagnostics. An active
        subscription is cancelled immediately.{" "}
        <strong>This cannot be undone.</strong>
      </p>
      {!confirmed && (
        <Button
          variant="destructive"
          className="border-ink bg-paper text-ink hover:border-error hover:bg-error hover:text-paper"
          onClick={() => setConfirmed(true)}
          type="button"
        >
          Delete account
        </Button>
      )}

      {confirmed && (
        <form
          action={action}
          className="flex w-full flex-col gap-4 border-t border-rule pt-5"
        >
          <Field
            name="password"
            label="Enter your password to confirm"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            autoFocus
          />
          <FormMessage error={state.errors.password} />
          <FormMessage error={state.errors.general} />
          <div className="flex flex-wrap gap-3">
            <Button variant="destructive" className="px-4" disabled={isPending}>
              {isPending ? "Deleting..." : "Confirm delete"}
            </Button>
            <Button
              variant="outline"
              className="px-4"
              type="button"
              onClick={() => setConfirmed(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default DeleteAccount;
