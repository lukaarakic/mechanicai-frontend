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
    <fieldset>
      <legend>
        Car shape<span className="sr-only"> for {car.make} {car.model}</span>
      </legend>
      <div className="grid grid-cols-4 gap-2">
        {BODY_TYPES.map((type) => (
          <label
            key={type}
            className={cn(
              "cursor-pointer rounded-sm border-2",
              type === picked ? "border-ink bg-accent" : "border-rule",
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
            <CarDrawing type={type} sizes="8rem" className="h-auto w-full" />
            {BODY_TYPE_LABELS[type]}
          </label>
        ))}
      </div>
      <FormMessage error={error} />
    </fieldset>
  );
};

export default BodyTypePicker;
