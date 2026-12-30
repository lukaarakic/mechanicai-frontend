"use client";

import Markdown, { Components } from "react-markdown";
import MessageForm from "./MessageForm";
import { Clock3 } from "lucide-react";
import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import {
  ChatMessagesProps,
  ChatPlan,
  Message,
  SendMessageState,
} from "@/app/types/chat";
import { QUESTIONS_BEFORE_DIAGNOSIS } from "@/app/lib/validations/chat-validation";
import { cn } from "@/app/lib/cn";
import { ButtonLink } from "@/app/components/ui/Button";
import DiagnosisCard from "@/app/components/chat/DiagnosisCard";
import { PRO_MESSAGES_PER_MONTH, REPORT_FOLLOW_UPS } from "@/app/lib/site";

// Links in AI replies open in a new tab and never pass referrer/rank.
const markdownComponents: Components = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  a: ({ node, ...props }) => (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="underline underline-offset-2"
    />
  ),
};

const plural = (n: number, noun: string) =>
  `${n} ${noun}${n === 1 ? "" : "s"}`;

const REMAINING: Record<ChatPlan, (n: number) => string> = {
  free: (n) => `${plural(n, "free message")} left in this chat`,
  report: (n) => `${plural(n, "follow-up question")} left with your Shop Report`,
  pro: (n) => `${plural(n, "message")} left this month`,
};

const LIMIT_REACHED: Record<ChatPlan, string> = {
  free: "You've used all free messages in this chat. A Shop Report or Pro lets you keep asking.",
  report: `You've used the ${REPORT_FOLLOW_UPS} follow-up questions that come with your Shop Report.`,
  pro: `You've used your ${PRO_MESSAGES_PER_MONTH} messages for this month. They reset on the 1st.`,
};

// The chat scrolls inside the app's <main>, not the window.
const scrollToBottom = (el: HTMLElement | null, behavior: ScrollBehavior) => {
  const scroller = el?.closest("main");
  scroller?.scrollTo({ top: scroller.scrollHeight, behavior });
};

const ChatMessages = ({
  messages,
  messagesRemaining,
  plan = "free",
  afterDiagnosis,
  sendMessage,
  footer,
}: ChatMessagesProps) => {
  const [serverError, setServerError] =
    useState<SendMessageState["error"]>(null);
  const [limitHit, setLimitHit] = useState(false);
  const [draft, setDraft] = useState("");
  const [isPending, startTransition] = useTransition();
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state: Message[], newMessage: Message) => [...state, newMessage],
  );
  const listRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  // Ids already scrolled to, so a message that reappears (e.g. after a failed
  // send removes the optimistic one) doesn't yank the view around.
  const seenIds = useRef<Set<string> | null>(null);

  const limitReached = limitHit || messagesRemaining === 0;
  // The first message describes the problem; each one after it answers a question.
  const question = messages.filter((m) => m.role === "user").length;
  const lastMessage = optimisticMessages.at(-1);

  useEffect(() => {
    if (!lastMessage) return;

    const isFirstRender = seenIds.current === null;
    seenIds.current ??= new Set();
    if (seenIds.current.has(lastMessage.id)) return;
    optimisticMessages.forEach((m) => seenIds.current!.add(m.id));

    const behavior: ScrollBehavior = isFirstRender ? "auto" : "smooth";
    if (lastMessage.role === "assistant") {
      // Show the start of the reply so a long diagnosis is read top-down.
      lastMessageRef.current?.scrollIntoView({ behavior, block: "start" });
    } else {
      scrollToBottom(listRef.current, behavior);
    }
  }, [lastMessage, optimisticMessages]);

  // Keep the typing indicator in view while waiting for the reply.
  useEffect(() => {
    if (isPending) scrollToBottom(listRef.current, "smooth");
  }, [isPending]);

  const handleSend = (content: string) => {
    setServerError(null);
    setDraft("");

    startTransition(async () => {
      addOptimisticMessage({ id: crypto.randomUUID(), content, role: "user" });

      const result = await sendMessage(content);

      if (result.error) {
        setServerError(result.error);
        // Give the text back so the user can retry without retyping.
        setDraft(content);
        if (result.limitReached) setLimitHit(true);
      }
    });
  };

  return (
    <>
      <div
        ref={listRef}
        aria-live="polite"
        className="flex flex-col gap-4 py-4 sm:gap-[1.3rem] sm:py-[1.3rem]"
      >
        {optimisticMessages.map((message) => (
          <div
            key={message.id}
            ref={message.id === lastMessage?.id ? lastMessageRef : undefined}
            // Clear the sticky header and leave room for context on the public page.
            className={cn(
              "flex scroll-mt-[var(--chat-offset,6.5rem)] flex-col",
              // A sent message gets a new id once it is saved, so only its
              // first appearance animates.
              message.id === lastMessage?.id &&
                (message.role === "assistant" || isPending) &&
                "rise-in",
            )}
          >
            <span className="sr-only">
              {message.role === "user" ? "You" : "DashClue"}
            </span>
            {message.diagnosis ? (
              <div className="flex flex-col gap-6">
                <DiagnosisCard diagnosis={message.diagnosis} />
                {afterDiagnosis}
              </div>
            ) : (
              <div
                className={cn(
                  "markdown leading-[1.45]",
                  message.role === "user"
                    ? [
                        "max-w-[88%] self-end rounded-sm bg-ink px-3.5 py-2.5 text-base text-paper",
                        "sm:max-w-[75%] sm:px-[1.1rem] sm:py-[0.8rem] sm:text-lg",
                        "[&_a]:text-paper [&_a:hover]:bg-paper [&_a:hover]:text-ink",
                        "[&_blockquote]:border-paper [&_blockquote]:text-paper",
                      ]
                    : "max-w-[38rem] text-[1.0625rem] sm:text-[1.2rem]",
                )}
              >
                <Markdown components={markdownComponents}>
                  {message.content}
                </Markdown>
              </div>
            )}
          </div>
        ))}

        {isPending && (
          <div
            className="rise-in flex items-center gap-2 text-base font-semibold"
            role="status"
          >
            <Clock3 className="size-5 shrink-0 animate-[spin_2.5s_linear_infinite]" aria-hidden />
            <span className="sr-only">DashClue is typing…</span>
            <span aria-hidden>DashClue is thinking…</span>
          </div>
        )}
      </div>

      {footer ? (
        footer
      ) : limitReached ? (
        <div className="section-rule sticky bottom-0 mt-auto flex flex-col gap-3 bg-paper py-4 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <p className="text-lg leading-tight font-bold tracking-tight">
            {LIMIT_REACHED[plan]}
          </p>
          {plan !== "pro" && (
            <ButtonLink href="/settings/subscription" className="shrink-0">
              See plans
            </ButtonLink>
          )}
        </div>
      ) : (
        <MessageForm
          value={draft}
          onChange={setDraft}
          onSend={handleSend}
          isPending={isPending}
          serverError={serverError}
          remaining={
            messagesRemaining === null
              ? undefined
              : REMAINING[plan](messagesRemaining)
          }
          question={
            question <= QUESTIONS_BEFORE_DIAGNOSIS ? question : undefined
          }
        />
      )}
    </>
  );
};

export default ChatMessages;
