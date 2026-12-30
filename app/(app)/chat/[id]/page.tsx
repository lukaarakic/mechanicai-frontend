import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/app/lib/api";
import sendMessageAction from "@/app/lib/actions/chat/send-message";
import { getUser } from "@/app/lib/get-user";
import { isUuid } from "@/app/lib/is-uuid";
import CarDrawing from "@/app/components/CarDrawing";
import { bodyTypeOf } from "@/app/lib/body-type";
import type { Car } from "@/app/types/car";
import { ChatPlan, Message } from "@/app/types/chat";
import ShopReportOffer from "@/app/components/report/ShopReportOffer";
import { ButtonLink } from "@/app/components/ui/Button";
import ChatMessages from "./ChatMessages";

export const metadata: Metadata = {
  title: "Chat",
  description: "Review your diagnostic messages and continue the session.",
};

type ChatResponse = {
  chat: {
    id: string;
    title: string | null;
    category: string | null;
    car: Car | null;
  };
  messages: Message[];
  messages_remaining: number | null;
  plan: ChatPlan;
  // null until there is a diagnosis.
  shop_report: { access: boolean; ready: boolean; for_sale: boolean } | null;
};

const Chat = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  if (!isUuid(id)) notFound();

  const [user, res] = await Promise.all([
    getUser(),
    apiFetch<ChatResponse>(`/chats/${id}`),
  ]);

  if (res.status === 404) notFound();
  if (!res.ok || !res.data)
    throw new Error(`Failed to load chat (${res.status})`);

  const { chat, messages, messages_remaining, plan, shop_report } = res.data;

  const afterDiagnosis =
    shop_report?.access || shop_report?.ready ? (
      <ButtonLink
        href={`/chat/${id}/report`}
        className="w-full sm:w-fit print:hidden"
      >
        {shop_report.ready ? "Open your Shop Report" : "Make your Shop Report"}
      </ButtonLink>
    ) : shop_report?.for_sale ? (
      <ShopReportOffer chatId={id} />
    ) : null;

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[52rem] flex-col px-4 sm:px-8">
      {chat.car && (
        <aside aria-label="Your car">
          <CarDrawing type={bodyTypeOf(chat.car)} sizes="20rem" />
          <p>
            {chat.car.year} {chat.car.make} {chat.car.model}
          </p>
          <p>
            {[
              chat.car.size && `${chat.car.size} cc`,
              chat.car.power && `${chat.car.power} hp`,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </aside>
      )}
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b-2 border-ink bg-paper py-2 sm:gap-4 sm:py-3">
        <Link
          href="/dashboard"
          aria-label="Back to your garage"
          className="grid size-11 shrink-0 place-items-center rounded-sm border-2 border-ink transition-colors hover:bg-ink hover:text-paper"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
        <h1 className="line-clamp-2 min-w-0 text-2xl leading-[1.08] font-bold tracking-[-0.05em] wrap-anywhere sm:text-[1.9rem]">
          {chat.title || "Diagnostic session"}
        </h1>
      </header>

      <ChatMessages
        key={id}
        sendMessage={sendMessageAction.bind(null, id)}
        messages={messages}
        messagesRemaining={messages_remaining}
        plan={plan}
        afterDiagnosis={afterDiagnosis}
        user={user}
      />
    </div>
  );
};

export default Chat;
