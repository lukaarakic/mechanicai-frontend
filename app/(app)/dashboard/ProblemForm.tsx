"use client";

import { useCallback, useState, useSyncExternalStore, useTransition } from "react";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import createChatAction from "@/app/lib/actions/chat/create-chat";
import { MESSAGE_MAX_LENGTH } from "@/app/lib/validations/chat-validation";
import {
  clearPendingProblem,
  savePendingProblem,
  usePendingProblem,
} from "@/app/lib/pending-problem";

const noopSubscribe = () => () => {};

// Starts a diagnosis for the car on show in the garage.
const ProblemForm = ({
  carId,
  carName,
}: {
  carId: string;
  carName: string;
}) => {
  // False during SSR and until hydration. Clicking submit before then would do
  // a native form submit that reloads the page and wipes the description.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  // Starts with the problem typed on the landing page, if any.
  const pendingProblem = usePendingProblem();
  const [typed, setTyped] = useState<string | null>(null);
  const message = typed ?? pendingProblem ?? "";
  // Keeps what was typed before hydration, which React would otherwise wipe.
  const keepEarlyText = useCallback((el: HTMLTextAreaElement | null) => {
    if (el?.value) setTyped((text) => text ?? el.value);
  }, []);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const submit = () => {
    if (!hydrated || isPending) return;
    if (!message.trim()) {
      setError("Please describe the problem.");
      return;
    }
    setError("");

    startTransition(async () => {
      clearPendingProblem();
      const result = await createChatAction(carId, message);
      // On success the action redirects to the new chat.
      if (result?.error) {
        setError(result.error);
        setTyped(message);
        if (pendingProblem) savePendingProblem(pendingProblem);
      }
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="garage-prompt">
        <div className="page-wrap">
          <div className="garage-box has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-offset-3">
            <label htmlFor="problem" className="sr-only">
              Describe the problem
            </label>
            <textarea
              ref={keepEarlyText}
              id="problem"
              value={message}
              onChange={(e) => {
                setTyped(e.target.value);
                setError("");
              }}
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
              placeholder={`What's your ${carName.length > 15 ? "car" : carName} doing?`}
              rows={1}
              maxLength={MESSAGE_MAX_LENGTH}
              className="min-h-[calc(2lh+1.25rem)] max-h-[calc(5lh+1.25rem)] min-w-0 flex-1 resize-none bg-paper px-1 py-2.5 text-base/6 wrap-anywhere text-ink placeholder:text-ink-muted [field-sizing:content] focus-visible:shadow-none focus-visible:outline-none supports-[field-sizing:content]:min-h-11 md:min-h-11 md:px-3 md:text-xl/6"
            />
            <Button
              type="submit"
              disabled={!hydrated || isPending}
              className="shrink-0 px-3 text-base sm:px-5 md:min-h-14 md:text-xl"
            >
              {isPending ? "Starting…" : "Diagnose"}
            </Button>
          </div>
        </div>
      </div>
      <div className="page-wrap">
        <FormMessage error={error} />
      </div>
    </form>
  );
};

export default ProblemForm;
