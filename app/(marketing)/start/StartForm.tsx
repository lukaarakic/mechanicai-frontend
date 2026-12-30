"use client";

import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore, useTransition } from "react";
import CarForm from "@/app/components/onboarding/CarForm";
import Button, { ButtonLink } from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { Textarea } from "@/app/components/ui/Textarea";
import { startGuestChatAction } from "@/app/lib/actions/guest-chat";
import { savePendingProblem, usePendingProblem } from "@/app/lib/pending-problem";
import { registerHref, startHref } from "@/app/lib/signup-path";
import { CarSchema } from "@/app/lib/validations/car-validation";
import {
  MESSAGE_MAX_LENGTH,
  MessageContentSchema,
} from "@/app/lib/validations/chat-validation";
import { OnboardingData, OnboardingErrorState } from "@/app/types/onboarding";

const CAR_FORM_ID = "start-car-form";
const noopSubscribe = () => () => {};

// The problem and the car, for visitors without an account.
const StartForm = ({ from }: { from?: string }) => {
  // False until hydration, so an early click can't lose what was typed.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [data, setData] = useState<OnboardingData>({
    profile: { first_name: "", last_name: "", avatar: "" },
    car: { id: "", make: "", model: "", year: "", size: "", power: "" },
  });
  // Starts with the problem typed on the previous page, if any.
  const pendingProblem = usePendingProblem();
  const [typed, setTyped] = useState<string | null>(null);
  const problem = typed ?? pendingProblem ?? "";
  const [carErrors, setCarErrors] = useState<OnboardingErrorState>({});
  const [error, setError] = useState<string | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const submit = () => {
    // Enter in a car field also lands here, past the disabled button.
    if (isPending || limitReached) return;
    const car = CarSchema.safeParse(data.car);
    const message = MessageContentSchema.safeParse(problem);
    const errors: OnboardingErrorState = {};
    if (!car.success) {
      for (const issue of car.error.issues) {
        errors[issue.path[0] as keyof OnboardingErrorState] ??= issue.message;
      }
    }
    setCarErrors(errors);
    setError(
      message.success ? null : "Describe what's happening with your car first.",
    );
    if (!car.success || !message.success) return;

    // Kept until the diagnosis is in an account, in case that doesn't work out.
    savePendingProblem(message.data);
    startTransition(async () => {
      const result = await startGuestChatAction(data.car, message.data);
      if (result.error) {
        setError(result.error);
        setLimitReached(result.limitReached ?? false);
        return;
      }
      router.replace(startHref(from));
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Tell us about your car
        </h1>
        <p className="mt-1.5 text-sm text-white/60">
          Then answer three short questions. No account needed to start.
        </p>
      </div>

      <div>
        <label htmlFor="problem" className="mb-1.5 block text-sm text-white/60">
          What&apos;s wrong with your car?
        </label>
        <Textarea
          id="problem"
          value={problem}
          maxLength={MESSAGE_MAX_LENGTH}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="e.g. Grinding noise from the front left when braking"
        />
      </div>

      <CarForm
        id={CAR_FORM_ID}
        onSubmit={submit}
        data={data}
        setData={setData}
        errors={carErrors}
      />

      <FormMessage error={error} />

      {limitReached ? (
        <ButtonLink href={registerHref(from)}>
          Continue with a free account
        </ButtonLink>
      ) : (
        <Button
          type="submit"
          form={CAR_FORM_ID}
          disabled={!hydrated || isPending}
        >
          {isPending ? "Starting..." : "Continue →"}
        </Button>
      )}
    </div>
  );
};

export default StartForm;
