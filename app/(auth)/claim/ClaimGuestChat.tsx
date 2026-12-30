"use client";

import { Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import AuthHeader from "@/app/components/AuthHeader";
import Button, { ButtonLink } from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { claimGuestChatAction } from "@/app/lib/actions/guest-chat";
import { clearPendingProblem } from "@/app/lib/pending-problem";

const ClaimGuestChat = () => {
  const router = useRouter();
  const started = useRef(false);
  const [failure, setFailure] = useState<{
    error: string;
    retry: boolean;
  } | null>(null);

  const claim = useCallback(
    () =>
      claimGuestChatAction().then(
        (result) => {
          if (result.error !== null) {
            setFailure(result);
            return;
          }
          if (result.chatId) clearPendingProblem();
          router.replace(
            result.chatId ? `/chat/${result.chatId}` : "/dashboard",
          );
        },
        () =>
          setFailure({
            error: "Something went wrong. Please try again.",
            retry: true,
          }),
      ),
    [router],
  );

  useEffect(() => {
    // React runs effects twice in development; claiming works only once.
    if (started.current) return;
    started.current = true;
    void claim();
  }, [claim]);

  if (!failure) {
    return (
      <div role="status">
        <Clock aria-hidden className="mb-4 size-12 rounded-sm bg-accent p-2 text-accent-ink" />
        <AuthHeader
          title="Preparing your diagnosis…"
          subtitle="This can take up to a minute. Please keep this page open."
        />
      </div>
    );
  }

  return (
    <div>
      <AuthHeader
        title="We couldn't open your diagnosis"
        subtitle="Your description of the problem is saved for a new one."
      />
      <FormMessage error={failure.error} className="mb-4" />
      {failure.retry ? (
        <Button
          onClick={() => {
            setFailure(null);
            void claim();
          }}
        >
          Try again
        </Button>
      ) : (
        <ButtonLink href="/chat">Start a new diagnostic</ButtonLink>
      )}
    </div>
  );
};

export default ClaimGuestChat;
