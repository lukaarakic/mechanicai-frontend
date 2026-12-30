"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/app/lib/api";
import { isUuid } from "@/app/lib/is-uuid";
import { QUOTE_MAX_LENGTH } from "@/app/lib/shop-report";

const NOT_FOUND = "Chat not found.";

// transactionId is null when Paddle says the report is already paid.
export async function checkoutReportAction(
  chatId: string,
): Promise<
  { transactionId: string | null; error: null } | { error: string }
> {
  if (!isUuid(chatId)) return { error: NOT_FOUND };

  const res = await apiFetch<{ transaction_id: string | null }>(
    `/chats/${chatId}/shop_report/checkout`,
    { method: "POST" },
  );
  if (!res.ok || !res.data) {
    return { error: res.error ?? "Couldn't start checkout. Please try again." };
  }
  return { transactionId: res.data.transaction_id, error: null };
}

export async function confirmReportAction(chatId: string): Promise<boolean> {
  if (!isUuid(chatId)) return false;

  const res = await apiFetch<{ paid: boolean }>(
    `/chats/${chatId}/shop_report/confirm`,
    { method: "POST" },
  );
  return res.data?.paid ?? false;
}

export async function writeReportAction(
  chatId: string,
  quote: string,
): Promise<{ error: string | null }> {
  if (!isUuid(chatId)) return { error: NOT_FOUND };
  if (quote.length > QUOTE_MAX_LENGTH) {
    return { error: `Quotes can be up to ${QUOTE_MAX_LENGTH} characters.` };
  }

  const res = await apiFetch(`/chats/${chatId}/shop_report`, {
    method: "POST",
    body: { quote },
  });
  if (!res.ok) return { error: res.error };

  revalidatePath(`/chat/${chatId}/report`);
  return { error: null };
}

export async function shareReportAction(
  chatId: string,
): Promise<{ error: string | null }> {
  if (!isUuid(chatId)) return { error: NOT_FOUND };

  const res = await apiFetch(`/chats/${chatId}/shop_report/share`, {
    method: "POST",
  });
  if (!res.ok) return { error: res.error };

  revalidatePath(`/chat/${chatId}/report`);
  return { error: null };
}

export async function unshareReportAction(
  chatId: string,
): Promise<{ error: string | null }> {
  if (!isUuid(chatId)) return { error: NOT_FOUND };

  const res = await apiFetch(`/chats/${chatId}/shop_report/share`, {
    method: "DELETE",
  });
  if (!res.ok) return { error: res.error };

  revalidatePath(`/chat/${chatId}/report`);
  return { error: null };
}

// Counted once per account by the API, to compare offers seen with sales.
export async function offerViewedAction(): Promise<void> {
  await apiFetch("/offer-viewed", { method: "POST" });
}
