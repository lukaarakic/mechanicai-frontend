"use server";

import { redirect } from "next/navigation";
import { apiFetch, setAuthCookie } from "@/app/lib/api";

const KEY = /^[A-Za-z0-9_-]{20,200}$/;

// Returns only when verification failed.
export async function verifyAccountAction(
  key: string,
): Promise<{ error: "invalid" | "unavailable" }> {
  if (typeof key !== "string" || !KEY.test(key)) return { error: "invalid" };

  const res = await apiFetch("/verify-account", {
    method: "POST",
    auth: false,
    body: { key },
  });

  if (!res.ok) {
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
