import type { Metadata } from "next";
import StartLink from "@/app/components/marketing/StartLink";
import ShopReportView from "@/app/components/report/ShopReportView";
import { REPORT_PRICE } from "@/app/lib/site";
import type { Diagnosis } from "@/app/types/chat";
import type { ShopReportContent } from "@/app/types/shop-report";

export const metadata: Metadata = {
  title: "Sample Shop Report",
  description:
    "See what a DashClue Shop Report looks like: a quote check, questions for the shop and what to look for before you pay.",
  alternates: { canonical: "/sample-report" },
  robots: { index: false },
};

// Made up, matching the example on the homepage. Not a real shop or customer.
const SAMPLE_DIAGNOSIS: Diagnosis = {
  summary: "Squealing from the front wheels when braking",
  vehicle: "2019 Volkswagen Golf 1.5 TSI",
  severity: "Moderate",
  drive_safety: "safe",
  safety_note: null,
  causes: [
    {
      name: "Worn brake pads",
      likelihood: "High",
      detail:
        "The most common cause, especially if the noise is high-pitched and worst when cold.",
      check: null,
    },
    {
      name: "Glazed pads or rotors",
      likelihood: "Medium",
      detail:
        "Hard braking can glaze the surfaces, which then squeal at low speed.",
      check: null,
    },
    {
      name: "Debris between pad and rotor",
      likelihood: "Low",
      detail: "Small stones or dirt can cause a temporary squeal.",
      check: null,
    },
  ],
  diy: {
    verdict: "yes",
    difficulty: "Moderate",
    summary: "You'll need a jack, a socket set and new pads.",
    steps: [],
  },
  costs: [
    {
      repair: "Front brake pads and labour at a shop",
      low: 150,
      high: 300,
      note: null,
    },
  ],
  cost_note: "Prices vary by region.",
};

const SAMPLE: ShopReportContent = {
  tell_the_shop:
    "It's a 2019 Volkswagen Golf 1.5 TSI. The front wheels squeal when I brake gently at low speed, and it's worst on the first few stops in the morning. The pedal feels normal and the car doesn't pull to one side.",
  quote_check: {
    verdict: "high",
    total: 790,
    summary:
      "The pads look fairly priced. The discs and the brake fluid need a reason, because nothing you described points to them yet.",
    items: [
      {
        item: "Front brake pads, parts and labor",
        quoted: "$260",
        typical: { low: 150, high: 300 },
        verdict: "fair",
        fits_problem: "yes",
        note: "This is the most likely fix for the squeal.",
      },
      {
        item: "Front brake discs",
        quoted: "$340",
        typical: { low: 200, high: 400 },
        verdict: "fair",
        fits_problem: "unsure",
        note: "The price is normal, but discs only need replacing when they are worn or damaged. Ask for the measured thickness and the minimum for your car.",
      },
      {
        item: "Brake fluid change",
        quoted: "$190",
        typical: { low: 80, high: 150 },
        verdict: "high",
        fits_problem: "no",
        note: "Old fluid doesn't cause squealing. It may still be due by age, so check your service record.",
      },
    ],
    missing: ["The warranty on parts and labor", "The brand of the pads"],
  },
  questions: [
    {
      question: "How thick are the pads and discs now, in millimeters?",
      good_answer:
        "They give you numbers and the minimum for your car. Be careful if they only say the parts are \"worn\".",
    },
    {
      question: "Can you show me the worn parts?",
      good_answer: "A good shop shows you on the car or sends a photo.",
    },
    {
      question: "What happens if I only replace the pads today?",
      good_answer:
        "They explain the trade-off for your discs instead of just saying it can't be done.",
    },
  ],
  warning_signs: [
    "They won't measure the discs or show you the parts",
    "The price goes up after you agree, without a call first",
  ],
  before_paying: [
    "Ask to see the old pads",
    "Check that the invoice matches the quote, line by line",
    "Drive a few streets and brake gently to hear if the noise is gone",
  ],
};

const SampleReportPage = () => (
  <div className="report-page">
    <header className="bg-accent text-accent-ink">
      <div className="page-wrap max-w-4xl pt-4 pb-8 md:pb-12 print:p-0">
        <h1 className="page-title">Sample Shop Report</h1>
        <p className="mt-4 text-xl leading-snug md:text-2xl">
          <strong>A made-up example</strong> of what you get for {REPORT_PRICE},
          after your free diagnosis.
        </p>
      </div>
    </header>
    <div className="page-wrap max-w-4xl py-8 md:py-12 print:p-0">
      <ShopReportView diagnosis={SAMPLE_DIAGNOSIS} content={SAMPLE} />
      <StartLink className="mt-8 w-full sm:w-fit print:hidden">
        Start with a free diagnosis
      </StartLink>
    </div>
  </div>
);

export default SampleReportPage;
