import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { getGuestChat } from "@/app/lib/guest-chat";
import { parseSignupPath, registerHref, startHref } from "@/app/lib/signup-path";
import GuestChat from "./GuestChat";
import StartForm from "./StartForm";

export const metadata: Metadata = {
  title: "Start your diagnosis",
  description: "Tell DashClue about your car and answer three short questions.",
  alternates: { canonical: "/start" },
  robots: { index: false },
};

const StartPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  const from = parseSignupPath(params.from);
  const chat = params.new === "1" ? null : await getGuestChat();

  return (
    <div className="min-h-[calc(100dvh-4.5rem)] bg-paper text-ink md:min-h-[calc(100dvh-5.5rem)]">
      {!chat ? (
        <div className="mx-auto w-full max-w-6xl px-[clamp(1.25rem,3vw,3.5rem)] pt-6 pb-8 md:py-12">
          <StartForm from={from} />
        </div>
      ) : (
        <div className="mx-auto flex min-h-[inherit] w-full max-w-[52rem] flex-col px-4 [--chat-offset:max(6.5rem,50dvh)] sm:px-8">
          <header className="flex items-center justify-between gap-3 border-b-2 border-ink py-3 sm:py-4">
            <h1 className="text-2xl leading-tight font-bold tracking-[-0.05em] sm:text-[1.9rem]">
              About your car
            </h1>
            <Link
              href={startHref(from, true)}
              className="inline-flex min-h-11 shrink-0 items-center rounded-sm border-2 border-ink px-3 text-base font-bold transition-colors hover:bg-ink hover:text-paper"
            >
              Start over
            </Link>
          </header>
          <GuestChat
            messages={chat.messages}
            footer={
              chat.complete && (
                <footer className="mt-2 mb-6 bg-ink px-5 pt-5 pb-2 text-paper sm:mt-4 sm:mb-8 sm:px-8 sm:pt-8 sm:pb-4">
                  <h2 className="section-heading text-[clamp(2rem,4vw,2.75rem)]">
                    Get your diagnosis
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-snug text-pretty sm:text-lg">
                    Create a free account and DashClue will use your answers to
                    explain what&apos;s likely wrong, how serious it is and what
                    repairs could cost.
                  </p>
                  <ButtonLink
                    href={registerHref(from)}
                    className="mt-5 min-h-14 w-full text-lg sm:mt-6 sm:w-auto"
                  >
                    See my diagnosis
                    <ArrowRight className="size-5 shrink-0" aria-hidden />
                  </ButtonLink>
                  <p className="mt-1 flex flex-wrap items-center gap-x-1 text-sm sm:text-base">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold underline underline-offset-4 transition-colors hover:bg-paper hover:text-ink"
                    >
                      Log in
                    </Link>
                  </p>
                </footer>
              )
            }
          />
        </div>
      )}
    </div>
  );
};

export default StartPage;
