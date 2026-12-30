import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrintButton from "@/app/components/report/PrintButton";
import ShopReportView from "@/app/components/report/ShopReportView";
import { getSharedReport } from "@/app/lib/shop-report";

// Private to whoever has the link, so keep it out of search engines.
export const metadata: Metadata = {
  title: "Shared Shop Report",
  description: "A Shop Report someone shared with you.",
  robots: { index: false, follow: false },
};

const SharedReportPage = async ({
  params,
}: {
  params: Promise<{ token: string }>;
}) => {
  const report = await getSharedReport((await params).token);
  if (!report) notFound();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-12">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Shop Report
        </h1>
        <p className="mt-1 mb-4 text-sm text-white/60">
          {report.diagnosis.summary} · {report.diagnosis.vehicle}
        </p>
        <div className="print:hidden">
          <PrintButton />
        </div>
      </div>
      <ShopReportView diagnosis={report.diagnosis} content={report.content} />
    </div>
  );
};

export default SharedReportPage;
