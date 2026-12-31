"use client";

import { useActionState } from "react";
import Button from "@/app/components/ui/Button";
import CountrySelect from "@/app/components/ui/CountrySelect";
import FormMessage from "@/app/components/ui/FormMessage";
import { updatePreferencesAction } from "@/app/lib/actions/settings/account/update-preferences";
import { DistanceUnit } from "@/app/types/user";
import { cn } from "@/app/lib/cn";

const UNITS: { value: DistanceUnit; label: string }[] = [
  { value: "km", label: "Kilometers (km)" },
  { value: "mi", label: "Miles (mi)" },
];

const PreferencesForm = ({
  distanceUnit,
  country,
}: {
  distanceUnit: DistanceUnit;
  country: string;
}) => {
  const [state, action, isPending] = useActionState(updatePreferencesAction, {
    error: null,
    success: false,
  });

  return (
    <form action={action} className="@container flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-base leading-tight font-bold">
          Distance unit
        </legend>
        <div className="flex flex-wrap gap-2">
          {UNITS.map((unit) => (
            <label
              key={unit.value}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-2 rounded-sm border-2 border-ink px-3 py-2 text-base font-semibold transition-colors duration-150",
                "hover:bg-ink hover:text-paper has-checked:bg-accent has-checked:text-accent-ink",
                "has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink",
              )}
            >
              <input
                type="radio"
                name="distance_unit"
                value={unit.value}
                defaultChecked={distanceUnit === unit.value}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="size-4 shrink-0 rounded-full border-2 border-current peer-checked:bg-ink peer-checked:inset-ring-2 peer-checked:inset-ring-accent"
              />
              {unit.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="country"
          className="mb-2 block text-base leading-tight font-bold"
        >
          Country for repair prices
        </label>
        {/* The key keeps the saved choice when React resets the form. */}
        <CountrySelect
          key={country}
          id="country"
          name="country"
          defaultValue={country}
          className="max-w-sm"
        />
      </div>

      <FormMessage error={state.error} />
      <FormMessage success={state.success ? "Preferences saved." : null} />

      <Button className="w-full @sm:w-fit" variant="outline" disabled={isPending}>
        {isPending ? "Saving..." : "Save preferences"}
      </Button>
    </form>
  );
};

export default PreferencesForm;
