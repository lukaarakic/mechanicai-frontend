import "server-only";
import { cookies } from "next/headers";
import { apiFetch } from "./api";
import { Message } from "../types/chat";

// The diagnostic questions a visitor answers before signing up. The API keeps
// the conversation; this cookie holds the token that opens it.
export const GUEST_COOKIE = "guest_chat";
// Matches GuestChat::LIFETIME in the API (7 days).
export const GUEST_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

export type GuestChat = {
  messages: Message[];
  // All questions are answered; only the diagnosis is left.
  complete: boolean;
};

export async function getGuestToken() {
  return (await cookies()).get(GUEST_COOKIE)?.value;
}

export async function guestHeaders(): Promise<Record<string, string>> {
  const token = await getGuestToken();
  return token ? { "X-Guest-Token": token } : {};
}

// null when there is none, or it expired.
export async function getGuestChat(): Promise<GuestChat | null> {
  const headers = await guestHeaders();
  if (!headers["X-Guest-Token"]) return null;

  const res = await apiFetch<GuestChat>("/guest_chat", { auth: false, headers });
  if (res.status === 404) return null;
  if (!res.ok || !res.data)
    throw new Error(`Failed to load guest chat (${res.status})`);
  return res.data;
}
