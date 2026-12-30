"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/app/lib/api";
import { BODY_TYPES } from "@/app/lib/body-type";
import { isUuid } from "@/app/lib/is-uuid";
import type { BodyType } from "@/app/types/car";

export async function setBodyTypeAction(
  carId: string,
  bodyType: BodyType,
): Promise<{ error: string | null }> {
  if (!isUuid(carId)) return { error: "Car not found." };
  if (!BODY_TYPES.includes(bodyType)) return { error: "Pick a car shape." };

  const res = await apiFetch(`/cars/${carId}`, {
    method: "PATCH",
    body: { car: { body_type: bodyType } },
  });

  if (!res.ok) {
    return { error: "Couldn't save the car shape. Please try again." };
  }

  revalidatePath("/settings/cars");
  revalidatePath("/dashboard");
  return { error: null };
}
