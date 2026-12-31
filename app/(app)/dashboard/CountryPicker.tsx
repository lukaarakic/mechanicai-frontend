"use client";

import { useState, useTransition } from "react";
import CountrySelect from "@/app/components/ui/CountrySelect";
import FormMessage from "@/app/components/ui/FormMessage";
import { updateCountryAction } from "@/app/lib/actions/settings/account/update-country";

// Saves on change, so the next diagnosis has local prices.
const CountryPicker = ({ country }: { country: string }) => {
  const [value, setValue] = useState(country);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const save = (next: string) => {
    const previous = value;
    setValue(next);
    setError(null);
    startTransition(async () => {
      const result = await updateCountryAction(next);
      if (!result.error) return;
      setValue(previous);
      setError(result.error);
    });
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-2">
        <label htmlFor="country">Repair prices for</label>
        <CountrySelect
          id="country"
          value={value}
          disabled={isPending}
          onChange={(e) => save(e.target.value)}
          className="min-h-11 w-auto max-w-56 px-2 py-1"
        />
      </div>
      <FormMessage error={error} />
    </div>
  );
};

export default CountryPicker;
