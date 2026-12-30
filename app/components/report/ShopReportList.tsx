import { Car, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ShopReportSummary } from "@/app/types/shop-report";

const ShopReportList = ({ reports }: { reports: ShopReportSummary[] }) => (
  <section className="mb-12">
    <h2 className="section-heading text-[1.75rem]">Your Shop Reports</h2>
    <ul className="@container mt-4 divide-y divide-rule border-y border-rule">
      {reports.map(({ chat_id, title, car, ready }) => (
        <li key={chat_id}>
          <Link
            href={`/chat/${chat_id}/report`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 py-5 wrap-anywhere text-ink @xl:gap-x-5"
          >
            <div>
              <p className="text-xl leading-tight font-bold tracking-[-0.035em] group-hover:underline group-hover:underline-offset-4 @xl:text-2xl">
                {title ?? "Diagnostic session"}
              </p>
              <p className="mt-1 flex items-start gap-2 text-base leading-snug text-ink-muted">
                <Car className="mt-0.5 size-5 shrink-0" />
                <span className="min-w-0">
                  {car.make} {car.model} · {car.year}
                  {!ready && " · Not written yet"}
                </span>
              </p>
            </div>
            <ChevronRight className="size-5" />
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default ShopReportList;
