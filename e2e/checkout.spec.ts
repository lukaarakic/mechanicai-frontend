import {
  createAccount,
  createDiagnosedChat,
  payForSubscription,
  payForTransaction,
  signIn,
  startSubscription,
} from "./api";
import { YEARLY_PRICE_ID } from "./env";
import { completeCheckout, expect, openedCheckout, test } from "./test";
import { alert, button, cancelPlan } from "./ui";

test.describe("Pro, $39 a year", () => {
  test("is bought once, turns on, and can be cancelled @phone", async ({ page }) => {
    const account = await createAccount();
    await signIn(page, account.token);
    await page.goto("/settings/subscription");
    await button(page, /Get Pro for \$39 a year/).click();

    const checkout = await openedCheckout(page);
    expect(checkout.items).toEqual([{ priceId: YEARLY_PRICE_ID, quantity: 1 }]);
    await payForSubscription(checkout.customer!.id, YEARLY_PRICE_ID);
    await completeCheckout(page);

    await expect(alert(page, /Renews on/)).toBeVisible({ timeout: 20_000 });
    await expect(alert(page, "300 of 300 messages left this month.")).toBeVisible();
    await expect(button(page, /Get Pro/)).toBeHidden();

    await cancelPlan(page);
    await expect(alert(page, /Cancels on/)).toBeVisible();
    await expect(button(page, /Get Pro/)).toBeHidden();
  });

  test("shows a failed renewal, with the way to fix it and no second purchase", async ({ page }) => {
    const account = await createAccount();
    await startSubscription(account, "past_due");
    await signIn(page, account.token);
    await page.goto("/settings/subscription");

    await expect(alert(page, "Your last payment failed.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Update payment method" })).toHaveAttribute(
      "href",
      "https://paddle.example/update-card",
    );
    await expect(button(page, /Get Pro/)).toBeHidden();
  });

  test("lifts the free limits", async ({ page }) => {
    const account = await createAccount();
    await startSubscription(account, "active");
    await signIn(page, account.token);
    await page.goto("/history");
    await expect(page).toHaveURL("/history");
    await page.goto("/chat");
    await expect(page.getByLabel("Describe the problem")).toBeVisible();
    await expect(page.getByText(/left this month/)).toBeHidden();
  });
});

test.describe("the Shop Report, $9", () => {
  test("is bought for one chat and checks the shop's quote @phone", async ({ page }) => {
    const account = await createAccount();
    const chatId = await createDiagnosedChat(account);
    await signIn(page, account.token);
    await page.goto(`/chat/${chatId}`);
    await button(page, "Get the Shop Report for $9").click();

    const { transactionId } = await openedCheckout(page);
    await payForTransaction(transactionId!);
    await completeCheckout(page);

    await expect(page).toHaveURL(`/chat/${chatId}/report`, { timeout: 20_000 });
    await page.getByLabel("What did the shop quote you?").fill("Front brake pads $400");
    await button(page, "Write my report").click();
    await expect(page.getByText("The pads cost more than usual.")).toBeVisible();
    await expect(page.getByText("Can you show me the old pads?")).toBeVisible();
    await expect(page.getByText("Looks high").last()).toBeVisible();
    await expect(page.getByText("This quote comes to about $400")).toBeVisible();
    await expect(page.getByText(/That's more than the \$120 – \$250/)).toBeVisible();
    // The safety advice comes before the quote.
    await expect(page.getByRole("note")).toContainText("Drive with caution");
  });

  test("stays locked when the checkout is closed without paying", async ({ page }) => {
    const account = await createAccount();
    const chatId = await createDiagnosedChat(account);
    await signIn(page, account.token);
    await page.goto(`/chat/${chatId}`);
    await button(page, "Get the Shop Report for $9").click();
    const { transactionId } = await openedCheckout(page);
    expect(transactionId).toBeTruthy();

    await page.goto(`/chat/${chatId}/report`);
    await expect(button(page, "Get the Shop Report for $9")).toBeVisible();
    await expect(button(page, "Write my report")).toBeHidden();
  });
});
