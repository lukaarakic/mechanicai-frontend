import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/app/lib/api";
import sendMessageAction from "@/app/lib/actions/chat/send-message";
import { getUser } from "@/app/lib/get-user";
import { isUuid } from "@/app/lib/is-uuid";
import { Message } from "@/app/types/chat";
import ChatMessages from "./ChatMessages";

export const metadata: Metadata = {
  title: "Chat",
  description: "Review your diagnostic messages and continue the session.",
};

type ChatResponse = {
  chat: { id: string; title: string | null; category: string | null };
  messages: Message[];
  messages_remaining: number | null;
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

  const { chat, messages, messages_remaining } = res.data;

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[52rem] flex-col px-4 sm:px-8">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b-2 border-ink bg-paper py-2 sm:gap-4 sm:py-3">
        <Link
          href="/dashboard"
          aria-label="Back to dashboard"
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
        user={user}
      />
    </div>
  );
};

export default Chat;
