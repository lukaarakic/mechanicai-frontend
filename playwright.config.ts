import { defineConfig, devices } from "@playwright/test";
import {
  API_URL,
  BACKEND_DIR,
  BACKEND_URL,
  FAKES_URL,
  SITE_URL,
  WEBHOOK_SECRET,
  YEARLY_PRICE_ID,
  REPORT_PRICE_ID,
} from "./e2e/env";

// Runs the built site against the real API from mechanicai-backend. Only the
// outside services (OpenAI, Paddle and email) are fakes. See e2e/README.md.
const DATABASE_URL =
  process.env.E2E_DATABASE_URL ??
  "postgres://postgres:postgres@localhost:5432/dashclue_e2e";
const INTERNAL_API_SECRET = "e2e-internal-secret";
// Locally, servers left running in another terminal are used as they are.
const reuseExistingServer = !process.env.CI;
const port = (url: string) => new URL(url).port;

export default defineConfig({
  testDir: "./e2e",
  outputDir: "./e2e/.results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 2,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI
    ? [["github"], ["list"], ["html", { outputFolder: "e2e/.report", open: "never" }]]
    : "list",
  use: {
    baseURL: SITE_URL,
    trace: "off",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // The journeys that earn users and money, on a phone too.
    { name: "phone", use: { ...devices["Pixel 7"] }, grep: /@phone/ },
  ],
  webServer: [
    {
      name: "fakes",
      reuseExistingServer,
      command: "node e2e/services/fakes.mjs",
      url: `${FAKES_URL}/health`,
      env: {
        PORT: port(FAKES_URL),
        BACKEND_URL,
        WEBHOOK_SECRET,
      },
    },
    {
      name: "api",
      reuseExistingServer,
      command: `bin/rails db:prepare && bundle exec puma -C config/puma.rb "${process.cwd()}/e2e/services/api.ru"`,
      cwd: BACKEND_DIR,
      url: `${BACKEND_URL}/up`,
      timeout: 120_000,
      stdout: process.env.E2E_LOGS ? "pipe" : "ignore",
      env: {
        // The test environment never touches the development database, and has
        // no rate limits, which would stop the tests.
        RAILS_ENV: "test",
        RACK_ENV: "test",
        TEST_DATABASE_URL: DATABASE_URL,
        PORT: port(BACKEND_URL),
        FAKES_URL,
        FRONTEND_URL: SITE_URL,
        INTERNAL_API_SECRET,
        JWT_SECRET: "e2e-only-secret-that-is-at-least-32-bytes-long",
        OPENAI_API_KEY: "e2e",
        OPENAI_URI_BASE: FAKES_URL,
        RESEND_API_KEY: "e2e",
        PADDLE_BILLING_ENVIRONMENT: "sandbox",
        PADDLE_BILLING_API_KEY: "e2e",
        PADDLE_BILLING_CLIENT_TOKEN: "e2e",
        PADDLE_BILLING_SIGNING_SECRET: WEBHOOK_SECRET,
        PADDLE_REPORT_PRICE_ID: REPORT_PRICE_ID,
        PADDLE_YEARLY_PRICE_ID: YEARLY_PRICE_ID,
      },
    },
    {
      name: "site",
      reuseExistingServer,
      command: `npm run build && npm run start -- -p ${port(SITE_URL)}`,
      url: `${SITE_URL}/login`,
      timeout: 300_000,
      env: {
        API_URL,
        INTERNAL_API_SECRET,
        NEXT_PUBLIC_SITE_URL: SITE_URL,
        NEXT_PUBLIC_PADDLE_ENV: "sandbox",
        NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: "test_e2e",
        NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID: YEARLY_PRICE_ID,
        // Off, whatever .env.local says: Cloudflare can't be reached from here.
        NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
        TURNSTILE_SECRET_KEY: "",
        SANITY_PROJECT_ID: "",
      },
    },
  ],
});
