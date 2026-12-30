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
    <div>
      <header className="bg-accent text-accent-ink">
        <div className="page-wrap pt-4 pb-8 md:pb-12">
          <h1 className="poster-headline text-[clamp(4rem,8vw,6rem)]">
            History
          </h1>
        </div>
      </header>
      <div className="page-wrap pb-12 md:pb-16">
        {subscribed ? (
          <div className="pt-4 md:pt-6">
            <PaginatedHistory initialChats={chats} />
          </div>
        ) : (
          <>
            {reports.length > 0 && <ShopReportList reports={reports} />}
            <section className="page-split section-rule first:border-0 md:grid-cols-[minmax(0,1fr)_minmax(0,2.7fr)]">
              <h2 className="section-heading text-[2rem]">
                Every past diagnosis, with Pro
              </h2>
              <div className="max-w-xl">
                <p className="text-lg">
                  Look back at what was wrong and what it should have cost. On
                  the free plan, your latest diagnostic stays in your garage.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/settings/subscription">See Pro</ButtonLink>
                  <ButtonLink href="/dashboard" variant="outline">
                    Go to Garage
                  </ButtonLink>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default History;
