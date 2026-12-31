import { createAccount, emailedLink, newEmail } from "./api";
import { expect, test } from "./test";
import {
  PROBLEM,
  alert,
  answerQuestions,
  button,
  countryBox,
  expectDiagnosis,
  fillCar,
  logIn,
  onboard,
  pickCountry,
  sendMessage,
  signUp,
  startFromHomepage,
  submitCar,
  toSignup,
} from "./ui";

test.describe("the free diagnosis, before signing up", () => {
  test("carries over into a new account @phone", async ({ page }) => {
    await startFromHomepage(page, PROBLEM);
    await expect(page.getByLabel(/What's happening/)).toHaveValue(PROBLEM);
    await fillCar(page);
    await submitCar(page);
    await answerQuestions(page);

    const email = newEmail();
    await toSignup(page);
    await signUp(page, email);
    await page.goto(await emailedLink(email, "/verify"));

    await expect(page).toHaveURL(/\/chat\/[\w-]+$/);
    if (await page.getByRole("dialog").isVisible()) await onboard(page);
    await expectDiagnosis(page);
  });

  test("carries over when logging in to an existing account", async ({ page }) => {
    const { email } = await createAccount();
    await startFromHomepage(page, PROBLEM);
    await fillCar(page);
    await submitCar(page);
    await answerQuestions(page);
    await expect(page.getByRole("link", { name: "See my diagnosis" })).toBeVisible();

    await page.goto("/login");
    await logIn(page, email);
    await expect(page).toHaveURL(/\/chat\/[\w-]+$/);
    await expectDiagnosis(page);
  });

  test("gives prices for the country the visitor picked", async ({ page }) => {
    const { email } = await createAccount();
    await startFromHomepage(page, PROBLEM);
    await fillCar(page);
    await pickCountry(page, "Serbia");
    await submitCar(page);
    await answerQuestions(page);
    await expect(page.getByRole("link", { name: "See my diagnosis" })).toBeVisible();

    await page.goto("/login");
    await logIn(page, email);
    await expect(page).toHaveURL(/\/chat\/[\w-]+$/);
    await expect(alert(page, /\(Serbia\)/)).toBeVisible();
    await expect(alert(page, /120 – 250 RSD/)).toBeVisible();

    // The account keeps it, and it can be changed or cleared from the garage.
    await page.goto("/dashboard");
    await expect(countryBox(page)).toHaveValue("RS");
    await pickCountry(page, "Germany");
    await expect(countryBox(page)).toBeEnabled();
    await page.goto("/settings/account");
    await expect(countryBox(page)).toHaveValue("DE");
    await pickCountry(page, "Not set (US prices)");
    await button(page, "Save preferences").click();
    await expect(alert(page, "Preferences saved.")).toBeVisible();
    await page.reload();
    await expect(countryBox(page)).toHaveValue("");
  });

  test("keeps the conversation after a reload, and the text when the AI fails", async ({ page }) => {
    await startFromHomepage(page, PROBLEM);
    await fillCar(page);
    await submitCar(page);
    await expect(page.getByText("When did you first notice it?")).toBeVisible();

    await sendMessage(page, "Last week [AI DOWN]");
    await expect(page.getByText(/Unable to process message/)).toBeVisible();
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("Last week [AI DOWN]");

    await page.reload();
    await expect(page.getByText(PROBLEM)).toBeVisible();
    await answerQuestions(page);
  });
});
