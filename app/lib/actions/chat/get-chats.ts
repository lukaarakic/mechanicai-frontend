"use server";

import { apiFetch } from "@/app/lib/api";
import { ChatSummary, HISTORY_PAGE_SIZE } from "@/app/types/history";

// Works on every plan, so a free user can get back to a chat they left. Only a
// shortcut: if it can't load, the dashboard goes without it.
export async function getLatestChat(): Promise<ChatSummary | null> {
  const res = await apiFetch<ChatSummary | null>("/chats/latest");
  return res.data;
}

// Pro-only on the API. `before` is the created_at of the last loaded chat.
export async function getChats({
  limit = HISTORY_PAGE_SIZE,
  before,
  carId,
}: { limit?: number; before?: string; carId?: string } = {}): Promise<ChatSummary[]> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (before) params.set("before", before);
  if (carId) params.set("car_id", carId);

  const res = await apiFetch<ChatSummary[]>(`/chats?${params}`);
  if (!res.ok) throw new Error(`Failed to load history (${res.status})`);

  return res.data ?? [];
}
