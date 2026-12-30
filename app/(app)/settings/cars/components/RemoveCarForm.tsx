"use client";

import CarDrawing from "@/app/components/CarDrawing";
import { bodyTypeOf } from "@/app/lib/body-type";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { removeCarAction } from "@/app/lib/actions/settings/cars/remove-car";
import { Car } from "@/app/types/car";
import { useState, useTransition } from "react";

const RemoveCarForm = ({ car }: { car: Car }) => {
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleRemove = () => {
    setError(null);
    startTransition(async () => {
      const result = await removeCarAction(car.id);
      if (result.error) {
        setError(result.error);
        setConfirmed(false);
      }
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <CarDrawing
            type={bodyTypeOf(car)}
            sizes="120px"
            className="h-auto w-[120px] shrink-0"
          />
          <div className="min-w-0 wrap-anywhere">
            <p className="text-xl leading-tight font-bold tracking-[-0.035em] md:text-2xl">
              {car.make} {car.model}
            </p>
            <p className="mt-1 text-base text-ink-muted">
              {[
                car.year,
                car.size && `${car.size} cc`,
                car.power && `${car.power} hp`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>

        {!confirmed && (
          <Button
            variant="destructive"
            className="min-h-11 shrink-0 border-transparent bg-transparent px-0 py-2 text-base font-semibold text-ink-muted text-link hover:bg-transparent hover:text-ink"
            onClick={() => setConfirmed(true)}
          >
            Remove
          </Button>
        )}
      </div>

      {confirmed && (
        <div className="flex flex-col gap-4">
          <p className="text-base font-bold">
            This also deletes every diagnostic and Shop Report for this car.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="destructive"
              className="px-4"
              onClick={handleRemove}
              disabled={isPending}
            >
              {isPending ? "Removing..." : "Remove car"}
            </Button>
            <Button
              variant="outline"
              className="px-4"
              onClick={() => setConfirmed(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      <FormMessage error={error} className="mt-0" />
    </div>
  );
};

export default RemoveCarForm;
