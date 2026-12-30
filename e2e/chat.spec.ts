import { createAccount, createChat, createDiagnosedChat, sendMessages, signIn } from "./api";
import { expect, test } from "./test";
import {
  PROBLEM,
  answerQuestions,
  expectDiagnosis,
  messageBox,
  sendMessage,
  startChat,
} from "./ui";

test("a chat asks three questions, diagnoses and answers a follow-up @phone", async ({ page }) => {
  const account = await createAccount();
  await signIn(page, account.token);
  await page.goto("/chat");
  await startChat(page, PROBLEM);
  await expect(page).toHaveURL(/\/chat\/[\w-]+$/);
  await answerQuestions(page);
  await expectDiagnosis(page);

  await sendMessage(page, "Should I change both?");
  await expect(page.getByText("Yes, change both front pads together.")).toBeVisible();
});

test("a message the AI couldn't answer can be sent again", async ({ page }) => {
  const account = await createAccount();
  const chatId = await createChat(account);
  await signIn(page, account.token);
  await page.goto(`/chat/${chatId}`);

  await sendMessage(page, "Yesterday [AI DOWN]");
  await expect(page.getByText(/couldn't get an answer just now/)).toBeVisible();
  await expect(messageBox(page)).toHaveValue("Yesterday [AI DOWN]");

  await sendMessage(page, "Yesterday");
  await expect(page.getByText("Does it get worse when you brake hard?")).toBeVisible();
});

test("a free chat stops after its messages are used and points to the plans", async ({ page }) => {
  const account = await createAccount();
  const chatId = await createDiagnosedChat(account);
  await sendMessages(account, chatId, 1);
  await signIn(page, account.token);
  await page.goto(`/chat/${chatId}`);

  // The sixth and last free message.
  await expect(page.getByText(/1 free message left/)).toBeVisible();
  await sendMessage(page, "One more thing");
  await expect(page.getByText(/used all free messages/)).toBeVisible();
  await expect(messageBox(page)).toBeHidden();
  await page.getByRole("link", { name: "See plans" }).click();
  await expect(page).toHaveURL("/settings/subscription");
});

test("the fourth chat in a month needs Pro", async ({ page }) => {
  const account = await createAccount();
  for (let i = 0; i < 3; i++) await createChat(account);
  await signIn(page, account.token);
  await page.goto("/chat");

  await expect(page.getByText("No free diagnostics left")).toBeVisible();
  await expect(page.getByLabel("Describe the problem")).toBeHidden();
});

test("a chat can't be opened from another account", async ({ page }) => {
  const [owner, other] = await Promise.all([createAccount(), createAccount()]);
  const chatId = await createDiagnosedChat(owner);
  await signIn(page, other.token);

  await page.goto(`/chat/${chatId}`);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByText("Worn front brake pads")).toBeHidden();
});
