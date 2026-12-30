import { test as base, expect, type Page } from "@playwright/test";
import { FAKES_URL, SITE_URL } from "./env";

// Every test uses this instead of Playwright's own test: the browser reaches
// only our site, and gets a stand-in for Paddle's checkout.

type CheckoutOptions = {
  customer?: { id: string };
  items?: { priceId: string; quantity: number }[];
  transactionId?: string;
};

declare global {
  interface Window {
    fakePaddle?: {
      opened: CheckoutOptions | null;
      emit: (event: { name: string }) => void;
    };
  }
}

// What the site uses of https://cdn.paddle.com/paddle/v2/paddle.js.
const PADDLE_JS = `
  window.fakePaddle = { opened: null, emit: () => {} };
  window.PaddleBillingV1 = {
    Initialized: false,
    Environment: { set() {} },
    Initialize({ eventCallback }) { window.fakePaddle.emit = eventCallback; },
    Update() {},
    Checkout: {
      open(options) { window.fakePaddle.opened = options; },
      close() { window.fakePaddle.opened = null; },
    },
  };
`;

export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route(
      (url) => url.origin !== SITE_URL && url.origin !== FAKES_URL,
      (route) =>
        route.request().url().startsWith("https://cdn.paddle.com/paddle/v2/paddle.js")
          ? route.fulfill({ contentType: "text/javascript", body: PADDLE_JS })
          : route.abort(),
    );
    await provide(page);
  },
});

// Waits for Paddle's checkout to open and returns what it was opened with.
export async function openedCheckout(page: Page): Promise<CheckoutOptions> {
  const handle = await page.waitForFunction(() => window.fakePaddle?.opened);
  return (await handle.jsonValue()) as CheckoutOptions;
}

export const completeCheckout = (page: Page) =>
  page.evaluate(() => window.fakePaddle!.emit({ name: "checkout.completed" }));

export { expect };
