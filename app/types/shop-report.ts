import type { Diagnosis } from "./chat";

export type Verdict = "fair" | "high" | "low" | "unclear";

// Mirrors ShopReportContent in the backend (app/services/shop_report_content.rb).
export type ShopReportContent = {
  tell_the_shop: string;
  // null when the owner gave no quote.
  quote_check: {
    verdict: Verdict;
    summary: string;
    items: {
      item: string;
      quoted: string | null;
      typical: { low: number; high: number } | null;
      // What the amount pays for. Missing in reports from before 2027.
      covers?: "parts_and_labor" | "parts" | "labor" | "other";
      verdict: Verdict;
      fits_problem: "yes" | "unsure" | "no";
      note: string | null;
    }[];
    // What the quote adds up to, in the currency of the diagnosis. Missing in reports from before 2027.
    total?: number | null;
    missing: string[];
  } | null;
  questions: { question: string; good_answer: string | null }[];
  warning_signs: string[];
  before_paying: string[];
};

export type ShopReport = {
  title: string | null;
  diagnosis: Diagnosis;
  // Bought in the last 30 days, or included in Pro.
  access: boolean;
  for_sale: boolean;
  expires_at: string | null;
  content: ShopReportContent | null;
  quote: string | null;
  written_at: string | null;
  // null for Pro, where each update counts as a message.
  generations_remaining: number | null;
  share_token: string | null;
};

export type SharedReport = {
  diagnosis: Diagnosis;
  content: ShopReportContent;
  written_at: string;
};

export type ShopReportSummary = {
  chat_id: string;
  title: string | null;
  car: { year: number; make: string; model: string };
  ready: boolean;
  created_at: string;
};
