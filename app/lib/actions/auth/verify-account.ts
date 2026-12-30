"use server";

import { redirect } from "next/navigation";
import { apiFetch, setAuthCookie } from "@/app/lib/api";
import { ResetPasswordSchema } from "@/app/lib/validations/user-validation";

const KEY = /^[A-Za-z0-9_-]{20,200}$/;

export type VerifyAccountResult = {
  // password: the address was used in more than one signup, so its owner has to
  // choose the password now.
  error: "invalid" | "unavailable" | "password";
  fieldErrors?: { password?: string; "password-confirm"?: string };
};

// Returns only when the account isn't verified yet.
export async function verifyAccountAction(
  key: string,
  formData?: FormData,
): Promise<VerifyAccountResult> {
  if (typeof key !== "string" || !KEY.test(key)) return { error: "invalid" };

  const passwords = formData
    ? ResetPasswordSchema.safeParse(Object.fromEntries(formData))
    : null;
  if (passwords && !passwords.success) {
    const { fieldErrors, formErrors } = passwords.error.flatten();
    return {
      error: "password",
      fieldErrors: {
        password: fieldErrors.password?.[0],
        "password-confirm":
          fieldErrors["password-confirm"]?.[0] ?? formErrors[0],
      },
    };
  }

  const res = await apiFetch("/verify-account", {
    method: "POST",
    auth: false,
    body: { key, ...passwords?.data },
  });

  if (!res.ok) {
    const [field, message] = res.fieldError ?? [];
    if (field === "password" || field === "password-confirm") {
      return {
        error: "password",
        fieldErrors: passwords ? { [field]: message } : undefined,
      };
    }

    const temporary =
      res.status === 0 || res.status === 429 || res.status >= 500;
    return { error: temporary ? "unavailable" : "invalid" };
  }

  // The API signs the user in when they verify, so they don't have to type the
  // password they chose a minute ago.
  const token = res.headers.get("authorization");
  if (!token) redirect("/login?verified=true");

  await setAuthCookie(token);
  redirect("/dashboard");
}
