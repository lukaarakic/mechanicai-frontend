import Link from "next/link";
import type { ShopReportSummary } from "@/app/types/shop-report";

const ShopReportList = ({ reports }: { reports: ShopReportSummary[] }) => (
  <section className="mb-8">
    <h2 className="mb-3 text-base font-medium text-white">Your Shop Reports</h2>
    <ul className="flex flex-col gap-2">
      {reports.map(({ chat_id, title, car, ready }) => (
        <li key={chat_id}>
          <Link
            href={`/chat/${chat_id}/report`}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white hover:bg-white/5"
          >
            <span>{title ?? "Diagnostic session"}</span>
            <span className="text-white/60">
              {car.make} {car.model} · {car.year}
              {!ready && " · Not written yet"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default ShopReportList;
