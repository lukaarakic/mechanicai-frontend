import type { Metadata } from "next";
import Link from "next/link";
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

  if (!chat) {
    return (
      <div className="mx-auto w-full max-w-lg px-4 py-12">
        <StartForm from={from} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-4 py-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-sm text-white/40">Your diagnosis</h1>
        <Link
          href={startHref(from, true)}
          className="text-sm text-white/60 underline underline-offset-2 hover:text-white"
        >
          Start over
        </Link>
      </div>
      <GuestChat
        messages={chat.messages}
        footer={
          chat.complete && (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <p className="text-sm text-white/70">
                That&apos;s all we need. Create a free account to see what&apos;s
                likely wrong, how serious it is and what it should cost.
              </p>
              <ButtonLink href={registerHref(from)}>
                See my diagnosis
              </ButtonLink>
              <p className="text-sm text-white/50">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="underline underline-offset-2 hover:text-white"
                >
                  Log in
                </Link>
              </p>
            </div>
          )
        }
      />
    </div>
  );
};

export default StartPage;
