import type { Metadata } from "next";
import PaginatedHistory from "@/app/components/history/PaginatedHistory";
import { ButtonLink } from "@/app/components/ui/Button";
import { getChats } from "@/app/lib/actions/chat/get-chats";
import ShopReportList from "@/app/components/report/ShopReportList";
import { getShopReports } from "@/app/lib/shop-report";
import { getUser } from "@/app/lib/get-user";

export const metadata: Metadata = {
  title: "History",
  description: "Browse all of your previous vehicle diagnostics.",
};

const History = async () => {
  const { subscribed } = await getUser();
  const [chats, reports] = subscribed
    ? [await getChats(), []]
    : [[], await getShopReports()];

  return (
    <div className="@container w-full max-w-6xl px-[clamp(1.25rem,4vw,3.5rem)] pt-6 pb-12 md:pt-8 md:pb-16">
      <div className="section-rule grid grid-cols-1 gap-6 pt-5 @2xl:grid-cols-[1fr_1.8fr] @2xl:gap-8 @2xl:pt-8">
        <h1 className="section-heading text-[clamp(2.5rem,5cqw,3.5rem)]">
          History
        </h1>
        <div className="min-w-0">
          {subscribed ? (
            <PaginatedHistory initialChats={chats} />
          ) : (
            <>
              {reports.length > 0 && <ShopReportList reports={reports} />}
              <div className="max-w-xl">
                <h2 className="section-heading text-[1.75rem]">
                  Every past diagnosis, with Pro
                </h2>
                <p className="mt-3 text-lg">
                  Look back at what was wrong and what it should have cost. On
                  the free plan, your latest diagnostic stays on your Home page.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/settings/subscription">See Pro</ButtonLink>
                  <ButtonLink href="/dashboard" variant="outline">
                    Go to Home
                  </ButtonLink>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
