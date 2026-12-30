"use client";

import { Dispatch, SetStateAction } from "react";
import { Car } from "lucide-react";
import Field from "../ui/Field";
import { OnboardingData, OnboardingErrorState } from "@/app/types/onboarding";
import FormMessage from "../ui/FormMessage";
import {
  CAR_MAX_YEAR,
  CAR_MIN_YEAR,
} from "@/app/lib/validations/car-validation";

interface CarFormProps {
  // Lets the dialog's button, which sits outside the form, submit it.
  id: string;
  onSubmit: () => void;
  data: OnboardingData;
  setData: Dispatch<SetStateAction<OnboardingData>>;
  errors?: OnboardingErrorState;
}

const fieldErrorClassName =
  "mt-1.5 block px-1.5 py-1 text-sm leading-snug [&_svg]:hidden";

const CarForm = ({ id, onSubmit, data, setData, errors }: CarFormProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setData((prev) => ({
      ...prev,
      // Keep "" for an empty number field instead of turning it into 0.
      car: {
        ...prev.car,
        [name]: type === "number" && value !== "" ? Number(value) : value,
      },
    }));
  };

  return (
    <form
      id={id}
      className="@container section-rule flex flex-col gap-3 bg-paper pt-4 text-ink [[role=dialog]_&]:rounded-sm [[role=dialog]_&]:p-4"
      // The dialog validates and shows its own messages.
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
        <Car aria-hidden className="size-6" />
        Your car
      </h2>

      <div className="grid grid-cols-2 gap-3 @xs:grid-cols-[1fr_1fr_0.8fr]">
        <div className="min-w-0">
          <Field
            name="make"
            className="px-2.5 py-2"
            type="text"
            label="Make"
            placeholder="Toyota"
            autoFocus
            value={data.car.make}
            onChange={handleChange}
          />
          <FormMessage error={errors?.make} className={fieldErrorClassName} />
        </div>
        <div className="min-w-0">
          <Field
            name="model"
            className="px-2.5 py-2"
            type="text"
            label="Model"
            placeholder="Corolla"
            value={data.car.model}
            onChange={handleChange}
          />
          <FormMessage error={errors?.model} className={fieldErrorClassName} />
        </div>
        <div className="col-span-2 min-w-0 @xs:col-span-1">
          <Field
            name="year"
            className="px-2.5 py-2"
            type="number"
            label="Year"
            placeholder="2018"
            value={data.car.year}
            onChange={handleChange}
            min={CAR_MIN_YEAR}
            max={CAR_MAX_YEAR}
          />
          <FormMessage error={errors?.year} className={fieldErrorClassName} />
        </div>
      </div>

      <fieldset className="grid min-w-0 gap-3 border-t border-rule pt-2 @min-[17rem]:grid-cols-2">
        <legend className="pr-3 text-base font-semibold text-ink-muted">
          Optional details
        </legend>
        <div className="min-w-0">
          <Field
            name="size"
            className="px-2.5 py-2"
            type="number"
            label="Engine size (cc)"
            placeholder="1998"
            value={data.car.size ?? ""}
            onChange={handleChange}
            min="50"
            max="10000"
          />
          <FormMessage error={errors?.size} className={fieldErrorClassName} />
        </div>
        <div className="min-w-0">
          <Field
            name="power"
            className="px-2.5 py-2"
            type="number"
            label="Power (hp)"
            placeholder="150"
            value={data.car.power ?? ""}
            onChange={handleChange}
            min="1"
            max="2000"
          />
          <FormMessage error={errors?.power} className={fieldErrorClassName} />
        </div>
      </fieldset>
    </form>
  );
};

export default CarForm;
