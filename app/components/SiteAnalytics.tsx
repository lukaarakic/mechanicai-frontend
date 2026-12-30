"use client";

import { Analytics } from "@vercel/analytics/next";

// Password reset and email verification links carry their one-time token as
// ?key=..., which must not end up in the page views sent to Vercel.
const removeToken = (event: { type: "pageview" | "event"; url: string }) => {
  const url = new URL(event.url);
  url.searchParams.delete("key");
  return { ...event, url: url.toString() };
};

// Cookieless page views; only reports on Vercel deployments.
const SiteAnalytics = () => <Analytics beforeSend={removeToken} />;

export default SiteAnalytics;
