import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import LogoDark from "@/app/assets/logo-dark.svg";
import { ButtonLink } from "../../components/ui/Button";
import { getUser } from "../../lib/get-user";
import { getGuestToken } from "../../lib/guest-chat";
import HistoryList from "../../components/history/HistoryList";
import LockedHistory from "../../components/history/LockedHistory";
import { getChats, getLatestChat } from "../../lib/actions/chat/get-chats";
import PendingProblemRedirect from "./PendingProblemRedirect";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "View recent diagnostics and start a new vehicle chat.",
};

const Index = async () => {
  const user = await getUser();
  // The API knows about a guest chat even if the user verified their email in
  // another browser; the cookie covers logging in to an existing account.
  if (user.guest_chat_waiting || (await getGuestToken())) redirect("/claim");

  const latest = user.subscribed ? null : await getLatestChat();
  const chats = user.subscribed
    ? await getChats({ limit: 3 })
    : latest
      ? [latest]
      : [];
  const remaining = user.free_chats_remaining;

  return (
    <div className="@container w-full max-w-6xl px-[clamp(1.25rem,4vw,3.5rem)] pb-12 text-ink md:pb-16">
      <PendingProblemRedirect />

      <div className="flex min-h-16 items-center gap-2 border-b-2 border-ink text-2xl font-extrabold tracking-[-0.05em] md:hidden">
        <LogoDark className="size-8" aria-hidden />
        DashClue
      </div>

      <header className="py-9 md:py-14 xl:py-16">
        <h1 className="section-heading text-[clamp(3rem,9cqw,5rem)] tracking-[-0.06em]">
          {user.first_name ? `Hi, ${user.first_name}.` : "Hi there."}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-snug tracking-tight text-pretty md:text-xl">
          Describe what your car is doing to see likely causes, whether
          it&apos;s safe to drive and what repairs could cost.
        </p>

        <ButtonLink
          href="/chat"
          className="mt-6 min-h-14 w-full justify-between gap-3 px-5 text-lg tracking-tight sm:w-auto sm:gap-12 sm:px-6 sm:text-xl"
        >
          Start a new diagnostic
          <ArrowRight className="size-6 shrink-0" aria-hidden />
        </ButtonLink>

        {!user.subscribed && remaining !== null && (
          <div className="mt-3 text-base text-ink-muted">
            <p>
              <strong className="text-ink">
                {remaining} free {remaining === 1 ? "diagnostic" : "diagnostics"}
              </strong>{" "}
              left this month.
            </p>
            {remaining === 0 && (
              <div className="flex flex-wrap items-center gap-x-3">
                <p>Free diagnostics reset next month.</p>
                <Link
                  href="/settings/subscription"
                  className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4 transition-colors duration-150 hover:bg-accent"
                >
                  Get unlimited diagnostics with Pro
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <section className="section-rule grid grid-cols-1 gap-5 pt-6 @xl:grid-cols-[1fr_1.8fr] @xl:gap-8 @xl:pt-8">
        <h2 className="section-heading text-[clamp(2rem,4.5cqw,2.75rem)]">
          Recent diagnostics
        </h2>
        <div className="min-w-0">
          <HistoryList solutions={chats} />
          {!user.subscribed && <LockedHistory />}
        </div>
      </section>
    </div>
  );
};

export default Index;
