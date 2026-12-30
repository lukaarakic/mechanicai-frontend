import path from "node:path";

// Not the ports used for development, so both can run at once.
export const SITE_URL = "http://localhost:3100";
export const BACKEND_URL = "http://localhost:3101";
export const FAKES_URL = "http://localhost:3102";
export const API_URL = `${BACKEND_URL}/api/v1`;

export const BACKEND_DIR = path.resolve(
  process.env.E2E_BACKEND_DIR ?? "../mechanicai-backend",
);

export const YEARLY_PRICE_ID = "pri_e2e_yearly";
export const REPORT_PRICE_ID = "pri_e2e_report";
export const WEBHOOK_SECRET = "e2e-webhook-secret";
