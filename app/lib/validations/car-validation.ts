import z from "zod";

export const CAR_MIN_YEAR = 1900;
export const CAR_MAX_YEAR = new Date().getFullYear() + 1;

// Electric cars have no engine size, and many owners know neither number, so an
// empty field is fine and is sent as null.
const optionalNumber = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" || value === undefined ? null : value),
    schema.nullable(),
  );

export const CarSchema = z.object({
  make: z.string().trim().min(1, "Make is required").max(50),
  model: z.string().trim().min(1, "Model is required").max(50),
  year: z.coerce
    .number({ error: "Year is required" })
    .int("Year must be a whole number")
    .min(CAR_MIN_YEAR, "Year must be a valid year")
    .max(CAR_MAX_YEAR, "Year cannot be in the future"),
  size: optionalNumber(
    z
      .coerce.number({ error: "Engine size must be a number" })
      .int("Engine size must be a whole number")
      .min(50, "Engine size is in cc, so a 1.6 litre engine is 1600")
      .max(10000, "Engine size must be a reasonable number"),
  ),
  power: optionalNumber(
    z
      .coerce.number({ error: "Power must be a number" })
      .int("Power must be a whole number")
      .min(1, "Power must be a positive number")
      .max(2000, "Power must be a reasonable number"),
  ),
});
