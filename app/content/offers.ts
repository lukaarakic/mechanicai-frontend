import {
  PRO_MESSAGES_PER_MONTH,
  PRO_PRICE,
  REPORT_DAYS,
  REPORT_FOLLOW_UPS,
  REPORT_PRICE,
} from "@/app/lib/site";

export type Offer = {
  name: string;
  tagline: string;
  price: string;
  // Shown after the price, e.g. "a year".
  period: string;
  features: { text: string; included: boolean }[];
  cta: string;
  highlighted: boolean;
};

const included = (text: string) => ({ text, included: true });

export const REPORT_FEATURES = [
  "A check of the shop's quote, line by line",
  "Questions to ask before you say yes",
  "A page to print or share",
  `Follow-up questions for ${REPORT_DAYS} days (up to ${REPORT_FOLLOW_UPS})`,
];

export const FREE_FEATURES = [
  "3 diagnostics per month",
  "6 messages per diagnostic",
  "1 car",
];

export const PRO_FEATURES = [
  "A Shop Report for every problem",
  `Up to ${PRO_MESSAGES_PER_MONTH} messages a month`,
  "Several cars",
  "Our most capable AI model",
  "Full diagnostic history",
];

// The pricing section on the landing page.
export const OFFERS: Offer[] = [
  {
    name: "Free",
    tagline: "Likely causes, how serious it is and whether it's safe to drive.",
    price: "$0",
    period: "",
    features: [
      ...FREE_FEATURES.map(included),
      { text: "History of past diagnostics", included: false },
    ],
    cta: "Start free diagnosis",
    highlighted: false,
  },
  {
    name: "Shop Report",
    tagline: "For one problem, before you pay a repair shop.",
    price: REPORT_PRICE,
    period: "once",
    features: REPORT_FEATURES.map(included),
    // A report is written from a diagnosis, so that comes first.
    cta: "Start with a free diagnosis",
    highlighted: true,
  },
  {
    name: "Pro",
    tagline: "For several cars, or one that keeps you busy.",
    price: PRO_PRICE,
    period: "a year",
    features: PRO_FEATURES.map(included),
    cta: "Get Pro",
    highlighted: false,
  },
];
