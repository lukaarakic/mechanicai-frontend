export type BodyType =
  | "hatchback"
  | "sedan"
  | "wagon"
  | "suv"
  | "pickup"
  | "coupe"
  | "convertible"
  | "van";

export type Car = {
  id: string;
  make: string;
  model: string;
  year: number | "";
  // Optional; null when the owner left it empty.
  size: number | "" | null;
  power: number | "" | null;
  // Set only when the owner picked a drawing; see bodyTypeOf.
  body_type?: BodyType | null;
};
