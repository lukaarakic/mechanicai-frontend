"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import { ArrowRight, Check } from "lucide-react";
import Button, { ButtonLink } from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import createChatAction from "@/app/lib/actions/chat/create-chat";
import { MESSAGE_MAX_LENGTH } from "@/app/lib/validations/chat-validation";
import { Car } from "@/app/types/car";
import { cn } from "@/app/lib/cn";
import { PRO_MESSAGES_PER_MONTH } from "@/app/lib/site";
import {
  clearPendingProblem,
  savePendingProblem,
  usePendingProblem,
} from "@/app/lib/pending-problem";

const noopSubscribe = () => () => {};

const NewChatForm = ({
  cars,
  freeChatsRemaining,
}: {
  cars: Car[];
  freeChatsRemaining: number | null;
}) => {
  // False during SSR and until hydration. Clicking submit before then would do
  // a native form submit that reloads the page and wipes the description.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [pickedCarId, setSelectedCarId] = useState<string | null>(null);
  // Falls back to the first car, including cars added after this form
  // mounted (e.g. during onboarding on this page).
  const selectedCarId =
    cars.find((car) => car.id === pickedCarId)?.id ?? cars[0]?.id ?? "";
  // Starts with the problem typed on the landing page, if any.
  const pendingProblem = usePendingProblem();
  const [typed, setTyped] = useState<string | null>(null);
  const message = typed ?? pendingProblem ?? "";
  const setMessage = setTyped;
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCarId || !message.trim()) {
      setError("Please select a car and describe the problem.");
      return;
    }
    setError("");

    startTransition(async () => {
      clearPendingProblem();
      const result = await createChatAction(selectedCarId, message);
      // On success the action redirects to the new chat.
      if (result?.error) {
        setError(result.error);
        setTyped(message);
        if (pendingProblem) savePendingProblem(pendingProblem);
      }
    });
  };

  return (
    <div className="section-rule grid grid-cols-1 gap-6 pt-5 @2xl:grid-cols-[1fr_1.8fr] @2xl:gap-8 @2xl:pt-8">
      <header>
        <h1 className="section-heading text-[clamp(2.5rem,5cqw,3.5rem)]">
          {freeChatsRemaining === 0
            ? "No free diagnostics left"
            : cars.length === 0
              ? "Add your car first"
              : "New diagnosis"}
        </h1>
        {freeChatsRemaining !== null && freeChatsRemaining > 0 && (
          <p className="mt-3 text-base text-ink-muted">
            <strong className="text-ink">
              {freeChatsRemaining} free{" "}
              {freeChatsRemaining === 1 ? "diagnostic" : "diagnostics"}
            </strong>{" "}
            left this month.
          </p>
        )}
      </header>

      {freeChatsRemaining === 0 ? (
        <div>
          <p className="max-w-md leading-snug">
            You&apos;ve used your free diagnostics for this month. Get Pro for up
            to {PRO_MESSAGES_PER_MONTH} messages a month, or come back next
            month.
          </p>
          <ButtonLink
            href="/settings/subscription"
            className="mt-5 w-full sm:w-auto"
          >
            Upgrade to Pro
          </ButtonLink>
        </div>
      ) : cars.length === 0 ? (
        <div>
          <p className="max-w-md leading-snug">
            Tell us what you drive so DashClue can tailor the diagnosis to your
            car.
          </p>
          <ButtonLink href="/settings/cars" className="mt-5 w-full sm:w-auto">
            Add a car
            <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-5">
          <div>
            <h2 className="mb-2 text-lg font-bold tracking-tight">Your car</h2>
            <div
              role="radiogroup"
              aria-label="Vehicle"
              className="flex flex-wrap gap-2"
            >
              {cars.map((car) => (
                <button
                  key={car.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedCarId === car.id}
                  onClick={() => setSelectedCarId(car.id)}
                  className={cn(
                    "flex min-h-12 max-w-full cursor-pointer items-center gap-2 rounded-sm border-2 border-ink px-3 py-2 text-left text-base font-semibold wrap-anywhere transition-colors",
                    selectedCarId === car.id
                      ? "bg-accent text-accent-ink"
                      : "bg-paper hover:bg-ink hover:text-paper",
                  )}
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-current">
                    {selectedCarId === car.id && (
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    )}
                  </span>
                  <span>
                    {car.make} {car.model} · {car.year}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-2xl leading-tight font-bold tracking-[-0.04em] sm:text-3xl">
              What&apos;s happening?
            </h2>
            <label htmlFor="problem" className="sr-only">
              Describe the problem
            </label>
            <textarea
              id="problem"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Grinding noise from the front left when braking, started last week"
              rows={4}
              maxLength={MESSAGE_MAX_LENGTH}
              className="form-control block min-h-[10rem] resize-none p-4 sm:min-h-48 sm:text-lg"
            />
            <FormMessage error={error} />
          </div>

          <Button type="submit" disabled={!hydrated || isPending}>
            {isPending ? "Starting…" : "Start diagnosis"}
            {!isPending && <ArrowRight className="size-5" aria-hidden />}
          </Button>
        </form>
      )}
    </div>
  );
};

export default NewChatForm;
