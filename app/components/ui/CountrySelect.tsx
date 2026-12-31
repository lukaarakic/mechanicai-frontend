import type { SelectHTMLAttributes } from "react";
import { cn } from "@/app/lib/cn";
import { COUNTRIES } from "@/app/lib/countries";

// Where repair prices should be for. Always optional: "" means US prices.
const CountrySelect = ({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn("form-control", className)} {...props}>
    <option value="">Not set (US prices)</option>
    {COUNTRIES.map(({ code, name }) => (
      <option key={code} value={code}>
        {name}
      </option>
    ))}
  </select>
);

export default CountrySelect;
