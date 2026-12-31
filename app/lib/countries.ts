import countries from "@/app/content/countries.json";

// A copy of config/countries.json in the backend, which says what its currencies
// mean (app/services/price_region.rb).
export const COUNTRIES: { code: string; name: string; currency: string }[] =
  countries;

export const countryName = (code?: string | null) =>
  COUNTRIES.find((country) => country.code === code)?.name;
