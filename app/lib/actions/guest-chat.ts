"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { apiFetch } from "@/app/lib/api";
import {
  GUEST_COOKIE,
  GUEST_COOKIE_MAX_AGE,
  guestHeaders,
} from "@/app/lib/guest-chat";
import { CarSchema } from "@/app/lib/validations/car-validation";
import { MessageContentSchema } from "@/app/lib/validations/chat-validation";
import { Car } from "@/app/types/car";
import { SendMessageState } from "@/app/types/chat";

export async function startGuestChatAction(
  carInput: Car,
  problem: string,
  country: string,
): Promise<{ error: string | null; limitReached?: boolean }> {
  const car = CarSchema.safeParse(carInput);
  if (!car.success) return { error: car.error.issues[0].message };
  const message = MessageContentSchema.safeParse(problem);
  if (!message.success) return { error: message.error.issues[0].message };

  const res = await apiFetch<{ token: string }>("/guest_chat", {
    method: "POST",
    auth: false,
    body: { car: car.data, message: message.data, country: String(country) },
  });

  if (!res.ok || !res.data) {
    return {
      error: res.error ?? "Couldn't start. Please try again.",
      limitReached: res.status === 429,
    };
  }

  (await cookies()).set(GUEST_COOKIE, res.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: GUEST_COOKIE_MAX_AGE,
  });
  return { error: null };
}

export async function sendGuestMessageAction(
  content: string,
): Promise<SendMessageState> {
  const parsed = MessageContentSchema.safeParse(content);
  if (!parsed.success)
    return { error: { content: parsed.error.issues[0].message } };

  const res = await apiFetch("/guest_chat/message", {
    method: "POST",
    auth: false,
    headers: await guestHeaders(),
    body: { message: parsed.data },
  });

  if (!res.ok) {
    return {
      error: {
        general: res.error ?? "Failed to send message. Please try again.",
      },
    };
  }

  revalidatePath("/start");
  return { error: null };
}

// Moves the answered questions into the signed-in account and gets the
// diagnosis. chatId is null when there was nothing to move.
export async function claimGuestChatAction(): Promise<
  | { chatId: string | null; error: null }
  | { chatId: null; error: string; retry: boolean; kept: boolean }
> {
  const res = await apiFetch<{ chat_id: string }>("/guest_chat/claim", {
    method: "POST",
    headers: await guestHeaders(),
    body: {},
  });

  // Keep the token only if trying again can work. A 422 means the free chats are
  // used up: the API keeps the answers for the account, so the token isn't needed.
  const retry = res.status === 0 || res.status === 429 || res.status >= 500;
  if (!retry) (await cookies()).delete(GUEST_COOKIE);

  if (res.ok && res.data) return { chatId: res.data.chat_id, error: null };
  if (res.status === 404) return { chatId: null, error: null };
  return {
    chatId: null,
    error: res.error ?? "Something went wrong. Please try again.",
    retry,
    kept: res.status === 422,
  };
}
