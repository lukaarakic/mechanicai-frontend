import { randomUUID } from "node:crypto";
import { expect, type Page } from "@playwright/test";
import { API_URL, FAKES_URL, SITE_URL } from "./env";

// Shortcuts to a starting point, so each test clicks through only what it tests.

export const PASSWORD = "correct-horse-battery";
export const newEmail = () => `e2e-${randomUUID()}@example.com`;

async function request(
  url: string,
  { token, body, method }: { token?: string; body?: unknown; method?: string } = {},
) {
  const res = await fetch(url, {
    method: method ?? (body === undefined ? "GET" : "POST"),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: token } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${url}: ${res.status} ${await res.text()}`);
  return res;
}

type Email = { to: string; subject: string; text: string };

// The link in the newest email to this address.
export async function emailedLink(email: string, path: "/verify" | "/reset-password") {
  let link: string | undefined;
  await expect
    .poll(async () => {
      const res = await request(`${FAKES_URL}/emails?to=${encodeURIComponent(email)}`);
      const emails = (await res.json()) as Email[];
      link = emails
        .flatMap((e) => e.text.match(/https?:\/\/\S+/g) ?? [])
        .findLast((url) => new URL(url).pathname === path);
      return link;
    }, `an email with a ${path} link`)
    .toBeTruthy();
  return link!;
}

export async function registerAccount(email = newEmail()) {
  await request(`${API_URL}/register`, {
    body: { email, password: PASSWORD, "password-confirm": PASSWORD },
  });
  return email;
}

export type Account = { id: string; email: string; token: string; carId: string };

// Verified, onboarded and with one car.
export async function createAccount(): Promise<Account> {
  const email = await registerAccount();
  const key = new URL(await emailedLink(email, "/verify")).searchParams.get("key");
  const verified = await request(`${API_URL}/verify-account`, { body: { key } });
  const token = verified.headers.get("authorization")!;
  const user = await request(`${API_URL}/onboard`, {
    method: "PATCH",
    token,
    body: {
      profile: {
        first_name: "Robin",
        last_name: "Tester",
        avatar: "https://api.dicebear.com/9.x/thumbs/svg?seed=e2e",
      },
      car: { make: "Toyota", model: "Corolla", year: 2018 },
    },
  });
  const cars = await request(`${API_URL}/cars`, { token });
  return {
    id: (await user.json()).id,
    email,
    token,
    carId: (await cars.json())[0].id,
  };
}

export async function signIn(page: Page, token: string) {
  await page.context().addCookies([
    { name: "auth_token", value: token, url: SITE_URL, httpOnly: true },
  ]);
}

export async function createChat({ token, carId }: Account) {
  const res = await request(`${API_URL}/chats`, {
    token,
    body: { chat: { car_id: carId, message: "Grinding when I brake" } },
  });
  return (await res.json()).chat.id as string;
}

export async function sendMessages({ token }: Account, chatId: string, count: number) {
  for (let i = 0; i < count; i++) {
    await request(`${API_URL}/chats/${chatId}/messages`, {
      token,
      body: { content: `Answer ${i + 1}` },
    });
  }
}

export async function createDiagnosedChat(account: Account) {
  const chatId = await createChat(account);
  await sendMessages(account, chatId, 3);
  return chatId;
}

// Paddle knows the customer once a checkout was started.
export async function startSubscription(account: Account, status: "active" | "past_due") {
  const res = await request(`${API_URL}/accounts/${account.id}/payment/subscribe`, {
    token: account.token,
    body: {},
  });
  const { customer_id } = await res.json();
  await payForSubscription(customer_id, "pri_e2e_yearly", status);
  const url = `${API_URL}/accounts/${account.id}/payment/subscription`;
  await expect
    .poll(async () => (await (await request(url, { token: account.token })).json()).status)
    .toBe(status);
}

export async function payForSubscription(customerId: string, priceId: string, status = "active") {
  await request(`${FAKES_URL}/test/subscription`, {
    body: { customerId, priceId, status },
  });
}

export async function payForTransaction(transactionId: string) {
  await request(`${FAKES_URL}/test/pay-transaction`, { body: { transactionId } });
}
