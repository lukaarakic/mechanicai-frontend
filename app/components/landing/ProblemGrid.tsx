"use client";

import type { CSSProperties } from "react";
import { usePathname, useRouter } from "next/navigation";
import { savePendingProblem } from "@/app/lib/pending-problem";
import { startHref } from "@/app/lib/signup-path";
import WarningLight, { warningNames } from "./WarningLight";
import styles from "./Landing.module.css";

// Each area starts a diagnosis with the area pre-filled.
const ProblemGrid = () => {
  const router = useRouter();
  const pathname = usePathname();

  const start = (label: string) => {
    savePendingProblem(
      label === "Something else"
        ? ""
        : `Problem with my ${label.toLowerCase()}: `,
    );
    router.push(startHref(pathname, true));
  };

  return (
    <>
      <ul
        data-reveal="lights"
        className={`${styles.lights} grid grid-cols-3 rounded-sm bg-ink p-2 text-paper md:grid-cols-6 lg:p-6`}
      >
        {warningNames.map((label, i) => (
          <li
            key={label}
            className="min-w-0"
            style={{ "--light": i } as CSSProperties}
          >
            <button
              type="button"
              onClick={() => start(label)}
              className="relative grid size-full cursor-pointer justify-items-center gap-3 rounded-sm px-0.5 py-[1.1rem] text-[clamp(0.75rem,3.8vw,0.95rem)] font-semibold tracking-tight wrap-anywhere transition-colors focus-visible:z-10 md:text-[clamp(0.875rem,1.55vw,1.1rem)] lg:pt-8 lg:pb-6"
            >
              <WarningLight name={label} />
              {label}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => start("Something else")}
        className="group mt-4 min-h-11 cursor-pointer rounded-sm text-left text-xl font-semibold tracking-[-0.03em]"
      >
        Something else?{" "}
        <span className="underline decoration-2 underline-offset-4 transition-[text-decoration-thickness] group-hover:decoration-4">Describe it in your own words</span>
      </button>
    </>
  );
};

export default ProblemGrid;
