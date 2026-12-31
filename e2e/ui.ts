import { expect, type Page } from "@playwright/test";
import { PASSWORD } from "./api";

// Everything the tests know about the pages' wording and controls. They look
// for labels, roles and addresses, never for styling or position, so a new
// design should at most need changes here.

export const CAR = { make: "Honda", model: "Civic", year: "2016" };
export const PROBLEM = "Grinding noise from the front left when I brake";
export const DIAGNOSIS = "Worn front brake pads";

// The bot check refuses a form that was filled in faster than a person can.
const PERSON_FILLS_FORM_MS = 2_200;

export const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name });
// A message on the page. Some are on it twice, once for screen readers.
export const alert = (page: Page, text: string | RegExp) =>
  page.getByText(text).filter({ visible: true }).first();

export async function fillSignup(
  page: Page,
  { email, password = PASSWORD, confirm = password }:
    { email: string; password?: string; confirm?: string },
) {
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(confirm);
}

export async function signUp(page: Page, email: string) {
  await fillSignup(page, { email });
  await page.waitForTimeout(PERSON_FILLS_FORM_MS);
  await button(page, "Create account").click();
  await expect(alert(page, `We sent a verification link to ${email}`)).toBeVisible();
}

export async function logIn(page: Page, email: string, password = PASSWORD) {
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await button(page, "Log in").click();
}

export async function requestPasswordReset(page: Page, email: string) {
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.waitForTimeout(PERSON_FILLS_FORM_MS);
  await page.locator("form button[type=submit]").click();
  await expect(alert(page, /we've sent a password reset link/)).toBeVisible();
}

export async function fillCar(page: Page) {
  await page.getByLabel("Make").fill(CAR.make);
  await page.getByLabel("Model").fill(CAR.model);
  await page.getByLabel("Year").fill(CAR.year);
}

export const countryBox = (page: Page) => page.getByLabel(/repair prices/i);

export async function pickCountry(page: Page, name: string) {
  await countryBox(page).selectOption({ label: name });
}

export async function onboard(page: Page) {
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("First name").fill("Robin");
  await dialog.getByLabel("Last name").fill("Tester");
  await dialog.getByRole("button", { name: /Continue/ }).click();
  await fillCar(page);
  await dialog.getByRole("button", { name: "Finish" }).click();
  await expect(dialog).toBeHidden();
}

export const messageBox = (page: Page) => page.getByLabel("Message", { exact: true });

export async function sendMessage(page: Page, text: string) {
  await messageBox(page).fill(text);
  await button(page, "Send message").click();
}

export async function answerQuestions(page: Page) {
  await expect(page.getByText("When did you first notice it?")).toBeVisible();
  await sendMessage(page, "Last week");
  await expect(page.getByText("Does it get worse when you brake hard?")).toBeVisible();
  await sendMessage(page, "Yes");
  await expect(page.getByText("How many miles are on the brake pads?")).toBeVisible();
  await sendMessage(page, "About 40,000");
}

export const expectDiagnosis = async (page: Page) => {
  await expect(alert(page, DIAGNOSIS)).toBeVisible();
  await expect(alert(page, /\$120.+\$250/)).toBeVisible();
};

export async function logOut(page: Page) {
  await button(page, "Account menu").filter({ visible: true }).click();
  await button(page, /(log|sign) ?out/i).filter({ visible: true }).click();
}

export async function setNewPassword(page: Page, password: string) {
  await page.getByLabel("New password").fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await page.locator("form button[type=submit]").click();
}

export async function startFromHomepage(page: Page, problem: string) {
  await page.goto("/");
  await page.getByLabel("What's wrong with your car?").first().fill(problem);
  await button(page, "Diagnose my car").first().click();
  await expect(page).toHaveURL(/\/start/);
}

export async function submitCar(page: Page) {
  await button(page, "Continue").click();
}

export async function toSignup(page: Page) {
  await page.getByRole("link", { name: "See my diagnosis" }).click();
  await expect(page).toHaveURL(/\/register/);
}

export async function startChat(page: Page, problem: string) {
  await page.getByLabel("Describe the problem").fill(problem);
  await button(page, "Diagnose").click();
}

export async function cancelPlan(page: Page) {
  await button(page, "Cancel plan").click();
  await button(page, "Yes, cancel").click();
}
