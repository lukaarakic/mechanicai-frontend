"use client";

import { Analytics } from "@vercel/analytics/next";

// Password reset and email verification links carry their one-time token as
// ?key=..., Paddle's payment links carry the transaction as ?_ptxn=..., and a
// shared Shop Report is open to anyone with its link. None of them may end up
// in the page views sent to Vercel.
const removeToken = (event: { type: "pageview" | "event"; url: string }) => {
  const url = new URL(event.url);
  url.searchParams.delete("key");
  url.searchParams.delete("_ptxn");
  url.pathname = url.pathname.replace(/^\/report\/.+/, "/report/shared");
  return { ...event, url: url.toString() };
};

// Cookieless page views; only reports on Vercel deployments.
const SiteAnalytics = () => <Analytics beforeSend={removeToken} />;

export default SiteAnalytics;
