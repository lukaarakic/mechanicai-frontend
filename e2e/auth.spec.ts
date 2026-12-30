import { createAccount, emailedLink, newEmail, registerAccount, signIn } from "./api";
import { expect, test } from "./test";
import {
  alert,
  button,
  fillSignup,
  logIn,
  logOut,
  onboard,
  requestPasswordReset,
  setNewPassword,
  signUp,
} from "./ui";
import { SITE_URL } from "./env";

test.describe("signing up", () => {
  test("leads through the emailed link and setup into the app @phone", async ({ page }) => {
    const email = newEmail();
    await page.goto("/register");
    await signUp(page, email);

    await page.goto(await emailedLink(email, "/verify"));
    await expect(page).toHaveURL("/dashboard");
    await onboard(page);

    // Still set up after a reload, with the car that was entered.
    await page.goto("/chat");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByText(/Honda Civic/).first()).toBeVisible();
  });

  test("refuses a form filled in by a bot", async ({ page }) => {
    const email = newEmail();
    await page.goto("/register");

    // Faster than a person.
    await fillSignup(page, { email });
    await button(page, "Create account").click();
    await expect(alert(page, /couldn't check that you're human/)).toBeVisible();

    // Slow enough, but fills in the field people can't see.
    await fillSignup(page, { email });
    await page.locator("[name=company_website]").fill("https://spam.example");
    await page.waitForTimeout(2_200);
    const answer = page.waitForResponse((res) => res.request().method() === "POST");
    await button(page, "Create account").click();
    await answer;
    await expect(alert(page, /couldn't check that you're human/)).toBeVisible();

    // Neither attempt made an account, so the address is still free.
    await registerAccount(email);
  });

  test("explains passwords that don't match and addresses already in use", async ({ page }) => {
    const { email } = await createAccount();
    await page.goto("/register");
    await fillSignup(page, { email, confirm: "something-else" });
    await button(page, "Create account").click();
    await expect(alert(page, "Passwords do not match")).toBeVisible();

    await fillSignup(page, { email });
    await page.waitForTimeout(2_200);
    await button(page, "Create account").click();
    await expect(alert(page, "An account with that email already exists.")).toBeVisible();
  });

  test("an emailed link works once", async ({ page, browser }) => {
    const email = await registerAccount();
    const link = await emailedLink(email, "/verify");
    await page.goto(link);
    await expect(page).toHaveURL("/dashboard");

    const other = await (await browser.newContext()).newPage();
    await other.goto(link);
    await expect(alert(other, "This link no longer works")).toBeVisible();
    await other.context().close();
  });
});

test.describe("logging in", () => {
  test("works with the right password only, until logging out @phone", async ({ page }) => {
    const { email } = await createAccount();
    await page.goto("/login");
    await logIn(page, email, "wrong-password");
    await expect(alert(page, "Invalid email or password.")).toBeVisible();

    await logIn(page, email);
    await expect(page).toHaveURL("/dashboard");

    await logOut(page);
    await expect(page).toHaveURL("/login");
    await page.goto("/dashboard");
    await expect(page).toHaveURL("/login");
  });

  test("offers a new link when the email isn't verified", async ({ page }) => {
    const email = await registerAccount();
    await page.goto("/login");
    await logIn(page, email);
    await expect(alert(page, "Please verify your email before logging in.")).toBeVisible();
    await expect(button(page, /resend|new link|send/i)).toBeVisible();
  });

  test("works with a new password from the reset email", async ({ page }) => {
    const { email } = await createAccount();
    await page.goto("/forgot-password");
    await requestPasswordReset(page, email);

    await page.goto(await emailedLink(email, "/reset-password"));
    await setNewPassword(page, "a-brand-new-password");
    await expect(page).toHaveURL(/\/login/);
    await logIn(page, email, "a-brand-new-password");
    await expect(page).toHaveURL("/dashboard");
  });
});

test.describe("without a valid session", () => {
  for (const path of ["/dashboard", "/chat", "/history", "/settings/subscription"]) {
    test(`${path} asks to log in`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL("/login");
    });
  }

  test("an invalid session ends at the login page, without a loop", async ({ page }) => {
    await signIn(page, "not-a-real-token");
    await page.goto("/dashboard");
    await expect(page).toHaveURL("/login");
    expect(await page.context().cookies(SITE_URL)).toEqual([]);
  });
});
