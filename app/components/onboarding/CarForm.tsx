"use client";

import { Dispatch, SetStateAction } from "react";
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
      className="flex flex-col gap-6"
      // The dialog validates and shows its own messages.
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="flex flex-col items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-6">
        <div className="relative">
          <div className="absolute -inset-1 rounded-full bg-linear-to-br from-white/20 to-white/0 blur-sm" />
          <div
            aria-hidden
            className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/5 text-4xl"
          >
            🚗
          </div>
        </div>
        <p className="text-xs text-white/30">Your vehicle</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Field
            name="make"
            type="text"
            label="Make"
            placeholder="Toyota"
            autoFocus
            value={data.car.make}
            onChange={handleChange}
          />
          <FormMessage error={errors?.make} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Field
            name="model"
            type="text"
            label="Model"
            placeholder="Corolla"
            value={data.car.model}
            onChange={handleChange}
          />
          <FormMessage error={errors?.model} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Field
          name="year"
          type="number"
          label="Year"
          placeholder="2018"
          value={data.car.year}
          onChange={handleChange}
          min={CAR_MIN_YEAR}
          max={CAR_MAX_YEAR}
        />
        <FormMessage error={errors?.year} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Field
            name="size"
            type="number"
            label="Engine size (cc, optional)"
            placeholder="1998"
            value={data.car.size ?? ""}
            onChange={handleChange}
            min="50"
            max="10000"
          />
          <FormMessage error={errors?.size} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Field
            name="power"
            type="number"
            label="Power (hp, optional)"
            placeholder="150"
            value={data.car.power ?? ""}
            onChange={handleChange}
            min="1"
            max="2000"
          />
          <FormMessage error={errors?.power} />
        </div>
      </div>
    </form>
  );
};

export default CarForm;
