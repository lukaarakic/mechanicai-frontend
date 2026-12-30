import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLeft from "@/app/assets/icons/arrow-left.svg";
import { apiFetch } from "@/app/lib/api";
import sendMessageAction from "@/app/lib/actions/chat/send-message";
import { getUser } from "@/app/lib/get-user";
import { isUuid } from "@/app/lib/is-uuid";
import { ChatPlan, Message } from "@/app/types/chat";
import ShopReportOffer from "@/app/components/report/ShopReportOffer";
import { ButtonLink } from "@/app/components/ui/Button";
import ChatMessages from "./ChatMessages";

export const metadata: Metadata = {
  title: "Chat",
  description: "Review your diagnostic messages and continue the session.",
};

type ChatResponse = {
  chat: { id: string; title: string | null; category: string | null };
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
      <ButtonLink href={`/chat/${id}/report`} className="w-fit">
        {shop_report.ready ? "Open your Shop Report" : "Make your Shop Report"}
      </ButtonLink>
    ) : shop_report?.for_sale ? (
      <ShopReportOffer chatId={id} />
    ) : null;

  return (
    <div className="flex min-h-full w-full max-w-3xl flex-col mx-auto px-4 lg:px-8">
      <div className="sticky top-0 z-10 flex items-center gap-3 py-4 bg-black/80 backdrop-blur-sm border-b border-white/[0.06]">
        <Link
          href="/dashboard"
          aria-label="Back to dashboard"
          className="flex items-center justify-center h-8 w-8 rounded-lg border border-white/10 bg-white/5 transition-colors hover:bg-white/10 hover:border-white/20"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="truncate text-sm text-white/40">
          {chat.title || "Diagnostic session"}
        </h1>
      </div>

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
