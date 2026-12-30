"use client";

import { useState, useTransition } from "react";
import ProfileForm from "./ProfileForm";
import CarForm from "./CarForm";
import Button from "../ui/Button";
import FormMessage from "../ui/FormMessage";
import { onboardingAction } from "@/app/lib/actions/onboarding";
import { OnboardingData, OnboardingErrorState } from "@/app/types/onboarding";
import { CarSchema } from "@/app/lib/validations/car-validation";
import { ProfileSchema } from "@/app/lib/validations/onboarding-validation";
import { avatarUrl } from "@/app/utils/random-seed";

const STEP_FORM_ID = "onboarding-step";

const firstErrors = (issues: { path: PropertyKey[]; message: string }[]) => {
  const errors: OnboardingErrorState = {};
  for (const issue of issues) {
    const field = String(issue.path[0]) as keyof OnboardingErrorState;
    errors[field] ??= issue.message;
  }
  return errors;
};

// `initialSeed` must be the same on server and client (a random one would
// render a different avatar than the one that gets saved).
const OnboardingForm = ({ initialSeed }: { initialSeed: string }) => {
  const [data, setData] = useState<OnboardingData>(() => ({
    profile: { first_name: "", last_name: "", avatar: avatarUrl(initialSeed) },
    car: { id: "", make: "", model: "", year: "", size: "", power: "" },
  }));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<OnboardingErrorState>({});
  const [isPending, startTransition] = useTransition();

  const handleStepChange = () => {
    // Enter submits too, so the disabled button alone doesn't stop a repeat.
    if (isPending) return;
    setErrors({});

    if (step === 0) {
      const profile = ProfileSchema.safeParse(data.profile);
      if (profile.success) setStep(1);
      else setErrors(firstErrors(profile.error.issues));
      return;
    }

    const car = CarSchema.safeParse(data.car);
    if (!car.success) {
      setErrors(firstErrors(car.error.issues));
      return;
    }

    startTransition(async () => {
      const result = await onboardingAction(data);
      if (result.success) return;

      setErrors(result.errors);
      if (result.errors.first_name || result.errors.last_name) setStep(0);
    });
  };

  return (
    // m-auto on the dialog, not items-center here: centring would push the top of
    // a dialog taller than a phone screen out of reach.
    <div className="fixed inset-0 z-[70] flex overflow-y-auto bg-ink/70 px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="m-auto w-full min-w-0 max-w-lg rounded-sm border-2 border-ink bg-paper text-ink"
      >
        <header className="border-b-2 border-ink bg-accent p-4 text-accent-ink sm:p-6">
          <p className="text-base font-semibold">Step {step + 1} of 2</p>
          <h2
            id="onboarding-title"
            className="section-heading mt-2 text-[clamp(1.9rem,8vw,2.4rem)]"
          >
            {step === 0 ? "Set up your profile" : "Add your car"}
          </h2>
          <p className="mt-2 text-base leading-snug">
            {step === 0
              ? "Choose an avatar and enter your name."
              : "DashClue tailors every diagnosis to your vehicle."}
          </p>
        </header>

        <div className="p-4 sm:p-6">
          {step === 0 && (
            <ProfileForm
              id={STEP_FORM_ID}
              onSubmit={handleStepChange}
              data={data}
              errors={errors}
              setData={setData}
            />
          )}
          {step === 1 && (
            <CarForm
              id={STEP_FORM_ID}
              onSubmit={handleStepChange}
              errors={errors}
              data={data}
              setData={setData}
            />
          )}

          <FormMessage error={errors.general} className="mt-4" />

          <div className="mt-5 flex gap-3">
            {step === 1 && (
              <Button
                variant="outline"
                onClick={() => setStep(0)}
                disabled={isPending}
                className="w-full"
              >
                Back
              </Button>
            )}
            <Button
              type="submit"
              form={STEP_FORM_ID}
              disabled={isPending}
              className="w-full"
            >
              {step === 0 ? "Continue →" : isPending ? "Saving…" : "Finish"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingForm;
