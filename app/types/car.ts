export type Car = {
  id: string;
  make: string;
  model: string;
  year: number | "";
  // Optional; null when the owner left it empty.
  size: number | "" | null;
  power: number | "" | null;
};
