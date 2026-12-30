"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { REPORT_FEATURES } from "@/app/content/offers";
import { offerViewedAction } from "@/app/lib/actions/shop-report";
import { PRO_PRICE, REPORT_PRICE } from "@/app/lib/site";
import BuyReportButton from "./BuyReportButton";

// The paid offer under a finished diagnosis. Severity and safety advice are in
// the diagnosis itself and always free.
const ShopReportOffer = ({ chatId }: { chatId: string }) => {
  const ref = useRef<HTMLElement>(null);

  // Counts as seen once it is on screen, not when the page loads.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      offerViewedAction().catch(() => {});
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="shop-report-offer"
      className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6"
    >
      <div>
        <h2
          id="shop-report-offer"
          className="text-base font-semibold text-white"
        >
          Taking it to a shop? Get a Shop Report
        </h2>
        <p className="mt-1 text-sm text-white/60">
          {REPORT_PRICE} once, for this problem. No subscription.
        </p>
      </div>
      <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-white/70">
        {REPORT_FEATURES.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <BuyReportButton chatId={chatId} />
      <p className="text-sm text-white/60">
        <Link
          href="/sample-report"
          target="_blank"
          className="underline underline-offset-2 hover:text-white"
        >
          See a sample report
        </Link>
        {" · "}
        <Link
          href="/settings/subscription"
          className="underline underline-offset-2 hover:text-white"
        >
          Or get reports for every problem with Pro, {PRO_PRICE} a year
        </Link>
      </p>
    </section>
  );
};

export default ShopReportOffer;
