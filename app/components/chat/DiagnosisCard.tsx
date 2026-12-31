import { Minus, OctagonAlert, Plus } from "lucide-react";
import LogoDark from "@/app/assets/logo-dark.svg";
import { countryName } from "@/app/lib/countries";
import { moneyRange } from "@/app/lib/money";
import type { Diagnosis } from "@/app/types/chat";

export const DRIVE_SAFETY: Record<
  Diagnosis["drive_safety"],
  { label: string; className: string }
> = {
  safe: {
    label: "Safe to drive for now",
    className: "bg-success-bg text-success",
  },
  caution: {
    label: "Drive with caution",
    className: "bg-warning-bg text-warning",
  },
  stop: {
    label: "Stop driving",
    className: "bg-error text-paper",
  },
};

const DIY: Record<Diagnosis["diy"]["verdict"], string> = {
  yes: "Yes, it's a reasonable DIY job",
  maybe: "Possible with some experience",
  no: "Leave this one to a mechanic",
};

const DiagnosisCard = ({ diagnosis }: { diagnosis: Diagnosis }) => {
  const safety = DRIVE_SAFETY[diagnosis.drive_safety];
  const diy = DIY[diagnosis.diy.verdict];
  const [mainCost] = diagnosis.costs;
  const country = countryName(diagnosis.country);

  return (
    <div className="@container w-full min-w-0 overflow-hidden rounded-sm border-2 border-ink bg-paper text-left text-base leading-[1.55] wrap-anywhere text-ink">
      <div
        className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-4 @lg:px-7 @lg:py-5 ${safety.className}`}
      >
        <h3 className="flex items-center gap-2 text-[clamp(1.9rem,5.25cqw,3.2rem)] leading-[1.02] font-bold tracking-[-0.055em]">
          {diagnosis.drive_safety === "stop" && (
            <OctagonAlert aria-hidden className="size-[0.95em] shrink-0" />
          )}
          {safety.label}
        </h3>
        <span className="font-semibold @lg:rounded-sm @lg:border-2 @lg:border-current @lg:px-3.5 @lg:py-1 @lg:text-lg @lg:font-bold">
          <span className="@lg:sr-only">Severity: </span>
          {diagnosis.severity}
        </span>
      </div>

      <div className="px-4 @lg:px-7">
        <div className="py-4 @lg:py-6">
          <div className="flex flex-col gap-4 @lg:flex-row @lg:gap-6">
            <div className="min-w-0 @lg:flex-[1.4]">
              <h4 className="text-[1.6rem] leading-[1.15] font-bold tracking-[-0.04em]">
                {diagnosis.summary}
              </h4>
              <p className="mt-1.5 text-ink-muted">{diagnosis.vehicle}</p>
            </div>
            {mainCost && (
              <div className="min-w-0 @lg:flex-1">
                <p className="text-ink-muted">
                  Estimated repair cost{country && ` (${country})`}
                </p>
                <p className="text-[1.9rem] leading-[1.15] font-bold tracking-[-0.045em]">
                  {moneyRange(mainCost, diagnosis.currency)}
                </p>
                <p className="text-ink-muted">{mainCost.repair}</p>
              </div>
            )}
          </div>
          {diagnosis.safety_note && (
            <p className="mt-4 border-t border-rule pt-4 font-medium">
              {diagnosis.safety_note}
            </p>
          )}
        </div>

        <div className="section-rule">
          <h4 className="sr-only">Most likely causes</h4>
          <ol className="divide-y divide-rule">
            {diagnosis.causes.map((cause, i) => (
              <li
                key={cause.name}
                className="grid grid-cols-[1.6rem_1fr] items-baseline gap-x-3 gap-y-2 py-4 @lg:grid-cols-[2rem_1fr_auto]"
              >
                <span className="text-lg font-bold">{i + 1}</span>
                <div>
                  <p className="text-[1.2rem] leading-snug font-bold tracking-[-0.03em]">
                    {cause.name}
                  </p>
                  {cause.detail && (
                    <p className="mt-1 text-ink-muted">{cause.detail}</p>
                  )}
                  {cause.check && (
                    <p className="mt-2">
                      <span className="font-bold">Quick check:</span> {cause.check}
                    </p>
                  )}
                </div>
                <span className="col-start-2 text-ink-muted @lg:col-start-3">
                  {cause.likelihood} likelihood
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="section-rule py-5">
          <h4 className="text-2xl leading-tight font-bold tracking-[-0.04em]">
            Can you fix it yourself?
          </h4>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="text-lg font-bold tracking-tight">{diy}</p>
            <p className="text-ink-muted">
              Difficulty: {diagnosis.diy.difficulty}
            </p>
          </div>
          {diagnosis.diy.summary && (
            <p className="mt-1 text-ink-muted">{diagnosis.diy.summary}</p>
          )}
          {diagnosis.diy.steps.length > 0 && (
            <details className="group/steps mt-4">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 rounded-sm border-2 border-ink px-4 py-2 font-bold transition-colors duration-150 hover:bg-ink hover:text-paper [&::-webkit-details-marker]:hidden">
                <span className="group-open/steps:hidden">Show the steps</span>
                <span className="hidden group-open/steps:inline">Hide the steps</span>
                <Plus className="size-5 group-open/steps:hidden" aria-hidden />
                <Minus className="hidden size-5 group-open/steps:block" aria-hidden />
              </summary>
              <ol className="divide-y divide-rule">
                {diagnosis.diy.steps.map((step, i) => (
                  <li key={step} className="flex gap-3 py-3 last:pb-0">
                    <span className="w-6 shrink-0 font-bold">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>

        {mainCost && (
          <div className="section-rule py-5">
            <h4 className="text-2xl leading-tight font-bold tracking-[-0.04em]">
              Repair estimates
            </h4>
            <ul className="divide-y divide-rule">
              {diagnosis.costs.map((cost, i) => (
                <li
                  key={cost.repair}
                  className="grid items-baseline gap-x-6 gap-y-1 py-3 last:pb-0 @lg:grid-cols-[1fr_auto]"
                >
                  <div>
                    <p className="font-semibold">{cost.repair}</p>
                    {i === 0 && cost.note && (
                      <p className="mt-1 text-ink-muted">{cost.note}</p>
                    )}
                  </div>
                  <span className="text-lg font-bold tracking-tight tabular-nums">
                    {moneyRange(cost, diagnosis.currency)}
                  </span>
                </li>
              ))}
            </ul>
            {diagnosis.cost_note && (
              <p className="mt-3 border-t border-rule pt-3 text-ink-muted">
                {diagnosis.cost_note}
              </p>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 border-t border-rule py-3">
          <LogoDark className="size-7" aria-hidden />
          <span className="font-bold tracking-tight">DashClue</span>
          <span className="text-ink-muted">Diagnosis</span>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisCard;
