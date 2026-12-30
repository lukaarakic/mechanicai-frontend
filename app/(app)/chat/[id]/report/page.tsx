import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrintButton from "@/app/components/report/PrintButton";
import ShopReportOffer from "@/app/components/report/ShopReportOffer";
import ShopReportView from "@/app/components/report/ShopReportView";
import { ButtonLink } from "@/app/components/ui/Button";
import { isUuid } from "@/app/lib/is-uuid";
import { getShopReport, QUOTE_MAX_LENGTH } from "@/app/lib/shop-report";
import { SITE_URL } from "@/app/lib/site";
import ReportForm from "./ReportForm";
import ShareReport from "./ShareReport";

export const metadata: Metadata = {
  title: "Shop Report",
  description: "Check the shop's quote and what to ask before you pay.",
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const ReportPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const report = await getShopReport(id);
  if (!report) notFound();

  const { access, content } = report;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 lg:px-8">
      <div>
        <Link
          href={`/chat/${id}`}
          className="text-sm text-white/60 underline underline-offset-2 hover:text-white print:hidden"
        >
          Back to the diagnosis
        </Link>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
          Shop Report
        </h1>
        <p className="mt-1 text-sm text-white/60">
          {report.diagnosis.summary} · {report.diagnosis.vehicle}
          {report.written_at && ` · ${formatDate(report.written_at)}`}
        </p>
      </div>

      {content && (
        <>
          <div className="flex flex-wrap items-start gap-2 print:hidden">
            <PrintButton />
            <ShareReport
              chatId={id}
              url={
                report.share_token
                  ? `${SITE_URL}/report/${report.share_token}`
                  : null
              }
            />
          </div>
          <ShopReportView diagnosis={report.diagnosis} content={content} />
        </>
      )}

      {access ? (
        <>
          <ReportForm
            // Starts over with the saved quote after each update.
            key={report.written_at}
            chatId={id}
            quote={report.quote ?? ""}
            written={content !== null}
            updatesLeft={report.generations_remaining}
            maxLength={QUOTE_MAX_LENGTH}
          />
          <p className="text-sm text-white/60 print:hidden">
            Something unclear?{" "}
            <Link
              href={`/chat/${id}`}
              className="underline underline-offset-2 hover:text-white"
            >
              Ask a follow-up question
            </Link>
            {report.expires_at && ` until ${formatDate(report.expires_at)}`}.
          </p>
        </>
      ) : report.for_sale ? (
        <div className="flex flex-col gap-3 print:hidden">
          {content && (
            <p className="text-sm text-white/60">
              Updates and follow-up questions for this report have ended. You
              can keep reading, printing and sharing it.
            </p>
          )}
          <ShopReportOffer chatId={id} />
        </div>
      ) : (
        <ButtonLink
          href="/settings/subscription"
          className="w-fit print:hidden"
        >
          See Pro
        </ButtonLink>
      )}
    </div>
  );
};

export default ReportPage;
