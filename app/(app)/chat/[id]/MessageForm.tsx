"use client";

import Button from "@/app/components/ui/Button";
import { useState } from "react";
import { Textarea } from "@/app/components/ui/Textarea";
import FormMessage from "@/app/components/ui/FormMessage";
import { SendMessageState } from "@/app/types/chat";
import {
  MESSAGE_MAX_LENGTH,
  MessageContentSchema,
  QUESTIONS_BEFORE_DIAGNOSIS,
} from "@/app/lib/validations/chat-validation";

const MessageForm = ({
  value,
  onChange,
  isPending,
  serverError,
  remaining,
  question,
  onSend,
}: {
  value: string;
  onChange: (value: string) => void;
  isPending: boolean;
  serverError?: SendMessageState["error"];
  // How many messages are left, if a limit is near.
  remaining?: string;
  // Which question the user is answering; unset once they have a diagnosis.
  question?: number;
  onSend: (content: string) => void;
}) => {
  const [error, setError] = useState<string | undefined>();

  const submit = () => {
    if (isPending) return;
    setError(undefined);

    const parsed = MessageContentSchema.safeParse(value);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }

    onSend(parsed.data);
  };

  return (
    <div className="sticky bottom-0 mt-auto bg-paper pt-2 pb-3 sm:pb-5">
      {question && (
        <p className="mb-2 text-sm leading-tight sm:text-base">
          <strong>
            Question {question} of {QUESTIONS_BEFORE_DIAGNOSIS}
          </strong>{" "}
          before your diagnosis
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex items-end gap-2 rounded-sm border-2 border-ink bg-paper p-2 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-3"
      >
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <Textarea
          id="message"
          name="content"
          value={value}
          maxLength={MESSAGE_MAX_LENGTH}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            // Enter sends, Shift+Enter adds a new line.
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={
            question ? "Type your answer" : "Ask a follow-up question"
          }
          className="min-h-11 min-w-0 flex-1 border-0 px-1 py-2.5 sm:px-2 focus-visible:shadow-none focus-visible:outline-none"
        />
        <Button
          type="submit"
          aria-label="Send message"
          disabled={isPending}
          className="min-h-11 shrink-0 px-4 py-2 sm:min-h-13 sm:px-5"
        >
          Send
        </Button>
      </form>

      <FormMessage error={error} />
      <FormMessage error={serverError?.content} />
      <FormMessage error={serverError?.general} />

      <p className="mt-2 text-center text-sm leading-snug text-ink-muted max-[22rem]:text-[0.8125rem]">
        {remaining && (
          <span className="font-semibold text-ink">{remaining} · </span>
        )}
        DashClue can make mistakes. Always consult a professional.
      </p>
    </div>
  );
};

export default MessageForm;
