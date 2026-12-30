"use client";

import Button from "@/app/components/ui/Button";
import Field from "@/app/components/ui/Field";
import FormMessage from "@/app/components/ui/FormMessage";
import { updateUserAction } from "@/app/lib/actions/settings/account/update-user";
import { User } from "@/app/types/user";
import { useActionState } from "react";

const ProfileForm = ({ user }: { user: User }) => {
  const [state, action, isPending] = useActionState(updateUserAction, {
    errors: { first_name: "", last_name: "", general: "" },
    success: false,
  });

  return (
    <form action={action} className="@container flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Field
            name="first_name"
            label="First Name"
            defaultValue={state.values?.first_name ?? user.first_name ?? ""}
            autoComplete="given-name"
            maxLength={64}
            type="text"
          />
          <FormMessage error={state.errors.first_name} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Field
            name="last_name"
            label="Last Name"
            defaultValue={state.values?.last_name ?? user.last_name ?? ""}
            autoComplete="family-name"
            maxLength={64}
            type="text"
          />
          <FormMessage error={state.errors.last_name} />
        </div>
      </div>
      <FormMessage error={state.errors.general} />
      <FormMessage
        success={state.success ? "Profile updated successfully!" : undefined}
      />
      <Button className="w-full @sm:w-fit" disabled={isPending}>
        {isPending ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
};

export default ProfileForm;
