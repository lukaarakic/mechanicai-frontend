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
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 text-ink sm:px-6 md:pb-16 lg:px-12">
      <PendingProblemRedirect />

      <div className="flex min-h-16 items-center gap-1.5 border-b border-ink font-display text-2xl uppercase md:hidden">
        <LogoDark className="size-7" aria-hidden />
        DashClue
      </div>

      <header className="py-40 sm:py-14 xl:py-16">
        <p className="flex items-center gap-3 font-mono text-sm tracking-widest text-accent uppercase before:h-0.5 before:w-8 before:bg-accent">
          Dashboard
        </p>
        <h1 className="mt-3 font-display text-[min(16.5vw,7rem)] leading-[1.05] wrap-anywhere uppercase lg:text-[min(9.5vw,6.875rem)]">
          {user.first_name ? `Hi, ${user.first_name}` : "Hi there"}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-ink-muted sm:text-lg">
          Describe what your car is doing to see likely causes, whether
          it&apos;s safe to drive and what repairs could cost.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink
            href="/chat"
            className="min-h-14 w-full justify-between gap-6 px-5 text-base sm:w-auto sm:gap-12 sm:px-6 sm:text-lg"
          >
            Start a new diagnostic
            <ArrowRight className="size-6 shrink-0" aria-hidden />
          </ButtonLink>

          {!user.subscribed && remaining !== null && (
            <div className="text-sm text-ink-muted">
              <p>
                <span className="font-mono text-base text-ink">
                  {remaining}
                </span>{" "}
                free {remaining === 1 ? "diagnostic" : "diagnostics"} left this
                month.
              </p>
              {remaining === 0 && (
                <div className="flex flex-wrap items-center gap-x-3">
                  <p>Free diagnostics reset next month.</p>
                  <Link
                    href="/settings/subscription"
                    className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    Get unlimited diagnostics with Pro
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="border-t-2 border-ink pt-6 lg:pt-8">
        <h2 className="mb-5 font-display text-4xl leading-tight uppercase sm:text-5xl lg:mb-8 lg:text-6xl">
          Recent diagnostics
        </h2>
        <HistoryList solutions={chats} />
        {!user.subscribed && <LockedHistory />}
      </section>
    </div>
  );
};

export default Index;
