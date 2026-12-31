"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/app/lib/api";

export async function updateCountryAction(country: string) {
  const res = await apiFetch("/update-user", {
    method: "PATCH",
    body: { country: String(country) },
  });
  if (!res.ok) return { error: "Couldn't save your country. Please try again." };

  revalidatePath("/dashboard");
  return { error: null };
}
