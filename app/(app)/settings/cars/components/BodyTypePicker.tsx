"use client";

import { useOptimistic, useState, useTransition } from "react";
import CarDrawing from "@/app/components/CarDrawing";
import FormMessage from "@/app/components/ui/FormMessage";
import { setBodyTypeAction } from "@/app/lib/actions/settings/cars/set-body-type";
import { BODY_TYPE_LABELS, BODY_TYPES, bodyTypeOf } from "@/app/lib/body-type";
import { cn } from "@/app/lib/cn";
import type { BodyType, Car } from "@/app/types/car";

// Which drawing the garage shows for this car.
const BodyTypePicker = ({ car }: { car: Car }) => {
  const [picked, setPicked] = useOptimistic(bodyTypeOf(car));
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const pick = (type: BodyType) => {
    if (type === picked) return;
    setError(null);
    startTransition(async () => {
      setPicked(type);
      const result = await setBodyTypeAction(car.id, type);
      setError(result.error);
    });
  };

  return (
    <fieldset className="-mx-1.5 min-w-0 px-1.5 pt-3 pb-1.5">
      <legend className="sr-only">
        Car shape<span className="sr-only"> for {car.make} {car.model}</span>
      </legend>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {BODY_TYPES.map((type) => (
          <label
            key={type}
            className={cn(
              "relative flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-sm border-2 p-2 text-center text-sm font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
              type === picked
                ? "border-ink bg-accent"
                : "border-rule hover:border-ink",
            )}
          >
            <input
              type="radio"
              name={`body-type-${car.id}`}
              value={type}
              checked={type === picked}
              onChange={() => pick(type)}
              className="sr-only"
            />
            <CarDrawing
              type={type}
              sizes="(min-width: 48rem) min(128px, calc(15.1vw - 31px)), min(128px, calc(50vw - 44px))"
              className="h-auto w-full max-w-32"
            />
            {BODY_TYPE_LABELS[type]}
          </label>
        ))}
      </div>
      <FormMessage error={error} />
    </fieldset>
  );
};

export default BodyTypePicker;
