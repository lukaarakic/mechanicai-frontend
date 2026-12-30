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
      className="@container flex flex-col gap-4 rounded-sm bg-accent p-4 text-base wrap-anywhere text-accent-ink sm:p-6 print:hidden"
    >
      <div>
        <h2
          id="shop-report-offer"
          className="section-heading text-[1.65rem] @lg:text-[1.75rem]"
        >
          Taking it to a shop? Get a Shop Report
        </h2>
        <p className="mt-2">
          {REPORT_PRICE} once, for this problem. No subscription.
        </p>
      </div>
      <ul className="divide-y divide-ink border-y border-ink">
        {REPORT_FEATURES.map((feature) => (
          <li key={feature} className="py-2">
            {feature}
          </li>
        ))}
      </ul>
      <BuyReportButton chatId={chatId} />
      <p className="flex flex-col gap-x-3 leading-snug @xl:flex-row @xl:items-center">
        <Link
          href="/sample-report"
          target="_blank"
          className="auth-link shrink-0"
        >
          See a sample report
        </Link>
        <span className="hidden @xl:inline">{" · "}</span>
        <Link
          href="/settings/subscription"
          className="auth-link max-w-full"
        >
          Or get reports for every problem with Pro, {PRO_PRICE} a year
        </Link>
      </p>
    </section>
  );
};

export default ShopReportOffer;
