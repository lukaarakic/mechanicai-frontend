import { cache } from "react";
import { apiFetch } from "@/app/lib/api";
import type {
  SharedReport,
  ShopReport,
  ShopReportSummary,
} from "@/app/types/shop-report";

export const QUOTE_MAX_LENGTH = 4000;

// null when the chat doesn't exist or has no diagnosis yet.
export async function getShopReport(chatId: string) {
  const res = await apiFetch<ShopReport>(`/chats/${chatId}/shop_report`);
  if (res.status === 404 || res.status === 422) return null;
  if (!res.ok || !res.data)
    throw new Error(`Failed to load the shop report (${res.status})`);
  return res.data;
}

export async function getShopReports(): Promise<ShopReportSummary[]> {
  const res = await apiFetch<ShopReportSummary[]>("/shop_reports");
  if (!res.ok) throw new Error(`Failed to load shop reports (${res.status})`);
  return res.data ?? [];
}

// For anyone with the link.
export const getSharedReport = cache(async (token: string) => {
  if (!/^[\w-]{20,64}$/.test(token)) return null;

  const res = await apiFetch<SharedReport>(`/shared_reports/${token}`, {
    auth: false,
  });
  if (res.status === 404) return null;
  if (!res.ok || !res.data)
    throw new Error(`Failed to load the shared report (${res.status})`);
  return res.data;
});
