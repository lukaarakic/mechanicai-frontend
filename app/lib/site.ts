export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dashclue.com"
).replace(/\/$/, "");
export const CONTACT_EMAIL = "dashclue.contact@gmail.com";

// Prices as shown on the site. Checkout charges the Paddle prices, so change
// both together (PADDLE_REPORT_PRICE_ID on the API, and
// NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID here).
export const REPORT_PRICE = "$9";
export const PRO_PRICE = "$39";

// Limits as shown on the site. The API enforces them: Account in
// app/models/account.rb and ShopReport in app/models/shop_report.rb.
export const PRO_MESSAGES_PER_MONTH = 300;
export const REPORT_FOLLOW_UPS = 100;
export const REPORT_DAYS = 30;
