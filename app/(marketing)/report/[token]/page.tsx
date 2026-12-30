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
    <div className="report-page">
      <header className="bg-accent text-accent-ink">
        <div className="page-wrap max-w-4xl pt-4 pb-8 md:pb-12 print:p-0">
          <h1 className="page-title">Shop Report</h1>
          <p className="mt-4 leading-snug md:text-xl">
            {report.diagnosis.summary} · {report.diagnosis.vehicle}
          </p>
          <div className="mt-6 print:hidden">
            <PrintButton />
          </div>
        </div>
      </header>
      <div className="page-wrap max-w-4xl py-8 md:py-12 print:p-0">
        <ShopReportView diagnosis={report.diagnosis} content={report.content} />
      </div>
    </div>
  );
};

export default SharedReportPage;
