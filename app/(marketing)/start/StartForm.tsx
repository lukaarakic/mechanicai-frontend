"use client";

import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore, useTransition } from "react";
import { ArrowRight } from "lucide-react";
import CarForm from "@/app/components/onboarding/CarForm";
import Button, { ButtonLink } from "@/app/components/ui/Button";
import CountrySelect from "@/app/components/ui/CountrySelect";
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
  const [country, setCountry] = useState("");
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
      const result = await startGuestChatAction(
        data.car,
        message.data,
        country,
      );
      if (result.error) {
        setError(result.error);
        setLimitReached(result.limitReached ?? false);
        return;
      }
      router.replace(startHref(from));
    });
  };

  return (
    <div className="grid gap-5 md:border-t-2 md:border-ink md:grid-cols-[1fr_1.65fr] md:gap-8 md:pt-8 lg:gap-14">
      <header>
        <h1 className="section-heading text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.06em] text-balance">
          Start your diagnosis
        </h1>
        <p className="mt-2 text-base leading-snug text-pretty text-ink-muted md:mt-4 md:text-lg">
          We&apos;ll ask up to three short questions. No account needed to start.
        </p>
      </header>

      <div className="flex min-w-0 flex-col gap-4 md:gap-5">
        <div>
          <label
            htmlFor="problem"
            className="mb-2 block text-xl font-bold tracking-tight"
          >
            What&apos;s happening with your car?
          </label>
          <Textarea
            id="problem"
            value={problem}
            maxLength={MESSAGE_MAX_LENGTH}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="e.g. Grinding noise from the front left when braking"
            className="min-h-24 py-3 md:min-h-32"
          />
        </div>

        <CarForm
          id="start-car"
          onSubmit={submit}
          data={data}
          setData={setData}
          errors={carErrors}
        />

        <div>
          <label
            htmlFor="country"
            className="mb-2 block text-base leading-tight font-bold"
          >
            Country for repair prices (optional)
          </label>
          <CountrySelect
            id="country"
            autoComplete="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
        </div>

        <FormMessage error={error} className="mt-0" />

        {limitReached ? (
          <ButtonLink href={registerHref(from)}>
            Continue with a free account
          </ButtonLink>
        ) : (
          <Button
            type="submit"
            form="start-car"
            disabled={!hydrated || isPending}
          >
            {isPending ? "Starting…" : "Continue"}
            {!isPending && <ArrowRight className="size-5" aria-hidden />}
          </Button>
        )}
      </div>
    </div>
  );
};

export default StartForm;
