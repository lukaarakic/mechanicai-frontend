"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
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
      <label htmlFor="problem" className="sr-only">
        Describe the problem
      </label>
      <textarea
        id="problem"
        value={message}
        onChange={(e) => setTyped(e.target.value)}
        onKeyDown={(e) => {
          // Enter sends, Shift+Enter adds a new line.
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }}
        placeholder={`What's your ${carName} doing?`}
        rows={2}
        maxLength={MESSAGE_MAX_LENGTH}
        className="form-control"
      />
      <Button type="submit" disabled={!hydrated || isPending}>
        {isPending ? "Starting…" : "Diagnose"}
      </Button>
      <FormMessage error={error} />
    </form>
  );
};

export default ProblemForm;
