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
    <div className="flex min-h-full flex-col [--chat-offset:5.5rem] lg:grid lg:grid-cols-[330px_minmax(0,1fr)] lg:[--chat-offset:1.25rem]">
      <header className="sticky top-0 z-10 grid h-[4.5rem] shrink-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 bg-accent px-4 py-2 text-accent-ink sm:px-8 lg:flex lg:h-[calc(100svh-var(--app-bar-height))] lg:flex-col lg:items-start lg:self-start lg:overflow-y-auto lg:px-9 lg:pt-4 lg:pb-8">
        <Link
          href="/dashboard"
          aria-label="Back to your garage"
          className="row-span-2 flex size-11 shrink-0 items-center justify-center gap-2 rounded-sm border-2 border-ink transition-colors hover:bg-ink hover:text-paper lg:w-fit lg:px-3 lg:text-base lg:font-bold"
        >
          <ArrowLeft className="size-5" aria-hidden />
          <span className="hidden lg:inline">Garage</span>
        </Link>
        {chat.car && (
          <aside
            aria-label="Your car"
            className="contents lg:mt-4 lg:block lg:w-full"
          >
            <CarDrawing
              type={bodyTypeOf(chat.car)}
              sizes="(min-width: 64rem) 258px, 72px"
              className="col-start-3 row-span-2 row-start-1 h-auto w-[72px] lg:w-full"
            />
            <p className="col-start-2 row-start-2 self-start text-sm max-lg:truncate lg:mt-5 lg:text-[2.5rem] lg:leading-none lg:font-bold lg:tracking-[-0.055em] lg:wrap-anywhere">
              {chat.car.year} {chat.car.model}
            </p>
            <p className="mt-2 hidden text-base wrap-anywhere lg:block">
              {[
                chat.car.make,
                chat.car.size && `${chat.car.size} cc`,
                chat.car.power && `${chat.car.power} hp`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </aside>
        )}
        <h1
          className={`col-start-2 row-start-1 line-clamp-2 min-w-0 text-base leading-[1.1] font-bold tracking-tight wrap-anywhere lg:mt-6 lg:line-clamp-none lg:self-start lg:text-lg lg:leading-tight ${
            chat.car ? "self-end" : "row-span-2"
          }`}
        >
          {chat.title || "Diagnostic session"}
        </h1>
      </header>

      <div className="mx-auto flex w-full max-w-[56rem] min-w-0 flex-1 flex-col px-4 sm:px-8">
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
    </div>
  );
};

export default Chat;
