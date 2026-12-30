"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpDown,
  BatteryCharging,
  CircleDot,
  CircleQuestionMark,
  Cog,
  Disc3,
  Fuel,
  Navigation,
  Radar,
  Settings2,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";
import { savePendingProblem } from "@/app/lib/pending-problem";
import { registerHref } from "@/app/lib/signup-path";

const PROBLEMS = [
  { label: "Brakes", icon: Disc3 },
  { label: "Engine", icon: Cog },
  { label: "Battery", icon: BatteryCharging },
  { label: "Cooling", icon: Thermometer },
  { label: "Electrical", icon: Zap },
  { label: "Suspension", icon: ArrowUpDown },
  { label: "Steering", icon: Navigation },
  { label: "Transmission", icon: Settings2 },
  { label: "Fuel system", icon: Fuel },
  { label: "Exhaust", icon: Wind },
  { label: "Tires", icon: CircleDot },
  { label: "Sensors", icon: Radar },
  { label: "Something else", icon: CircleQuestionMark },
];

// Each area starts a diagnosis with the problem pre-filled after signup.
const ProblemGrid = () => {
  const router = useRouter();
  const pathname = usePathname();

  const start = (label: string) => {
    savePendingProblem(
      label === "Something else"
        ? ""
        : `Problem with my ${label.toLowerCase()}: `,
    );
    router.push(registerHref(pathname));
  };

  return (
    <ul className="grid grid-cols-2 gap-x-4 border-y-2 border-ink sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
      {PROBLEMS.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className="border-b border-rule last:col-span-full last:border-b-0"
        >
          <button
            type="button"
            onClick={() => start(label)}
            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-1 py-2 text-left text-sm font-semibold transition-colors duration-150 hover:text-accent sm:text-base"
          >
            <span className="flex items-center gap-2 max-[22rem]:gap-1 sm:gap-3">
              <Icon className="size-5 shrink-0 text-ink-muted" aria-hidden />
              {label}
            </span>
            <ArrowRight className="size-4 shrink-0 text-accent" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ProblemGrid;
