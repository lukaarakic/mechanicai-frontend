import type { Metadata } from "next";
import LockedHistory from "@/app/components/history/LockedHistory";
import PaginatedHistory from "@/app/components/history/PaginatedHistory";
import { getChats } from "@/app/lib/actions/chat/get-chats";
import { getUser } from "@/app/lib/get-user";

export const metadata: Metadata = {
  title: "History",
  description: "Browse all of your previous vehicle diagnostics.",
};

const History = async () => {
  const { subscribed } = await getUser();
  const chats = subscribed ? await getChats() : [];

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
            <LockedHistory />
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
