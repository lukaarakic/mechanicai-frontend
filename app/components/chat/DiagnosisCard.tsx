import {
  Minus,
  OctagonAlert,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import LogoDark from "@/app/assets/logo-dark.svg";
import type { Diagnosis } from "@/app/types/chat";

const SEVERITY_STYLE: Record<Diagnosis["severity"], string> = {
  Low: "bg-success-bg text-success",
  Moderate: "bg-warning-bg text-warning",
  High: "bg-high-bg text-high",
  Critical: "bg-error-bg text-error",
};

const DRIVE_SAFETY: Record<
  Diagnosis["drive_safety"],
  { label: string; icon: LucideIcon; className: string }
> = {
  safe: {
    label: "Safe to drive for now",
    icon: ShieldCheck,
    className: "bg-success-bg text-success",
  },
  caution: {
    label: "Drive with caution",
    icon: ShieldAlert,
    className: "bg-warning-bg text-warning",
  },
  stop: {
    label: "Stop driving",
    icon: OctagonAlert,
    className: "bg-error text-error-bg",
  },
};

const DIY: Record<Diagnosis["diy"]["verdict"], string> = {
  yes: "Yes, it's a reasonable DIY job",
  maybe: "Possible with some experience",
  no: "Leave this one to a mechanic",
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const DiagnosisCard = ({ diagnosis }: { diagnosis: Diagnosis }) => {
  const safety = DRIVE_SAFETY[diagnosis.drive_safety];
  const SafetyIcon = safety.icon;
  const diy = DIY[diagnosis.diy.verdict];
  const [mainCost] = diagnosis.costs;

  return (
    <div className="@container w-full min-w-0 rounded-sm border border-ink bg-surface text-left text-sm leading-5 wrap-anywhere text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 @xl:px-6">
        <div className="flex items-center gap-2">
          <LogoDark className="size-7" aria-hidden />
          <span className="flex flex-col leading-4 @sm:flex-row @sm:items-center @sm:gap-3">
            <span className="font-bold tracking-tight">DashClue</span>
            <span className="font-mono text-xs tracking-wider text-ink-muted uppercase @sm:border-l @sm:border-rule @sm:pl-3">
              Diagnosis
            </span>
          </span>
        </div>
        <span
          className={`rounded-sm px-2 py-1 font-mono text-xs ${SEVERITY_STYLE[diagnosis.severity]}`}
        >
          Severity: {diagnosis.severity}
        </span>
      </div>

      <div className={`px-4 py-4 @xl:px-6 @xl:py-5 ${safety.className}`}>
        <p className="flex items-center gap-3 font-display text-2xl leading-tight uppercase @sm:text-3xl @xl:text-4xl">
          <SafetyIcon className="size-7 shrink-0 @sm:size-8 @xl:size-9" aria-hidden />
          <span className="text-balance">{safety.label}</span>
        </p>
        {diagnosis.safety_note && (
          <p className="mt-2 max-w-prose font-medium @xl:ml-12 @xl:text-base">
            {diagnosis.safety_note}
          </p>
        )}
      </div>

      <div className="@xl:flex">
        <div className="min-w-0 flex-1 p-4 @xl:p-6">
          <h3 className="text-lg leading-tight font-bold tracking-tight @xl:text-2xl">
            {diagnosis.summary}
          </h3>
          <p className="mt-1 text-ink-muted">{diagnosis.vehicle}</p>
        </div>
        {mainCost && (
          <div className="border-t border-rule px-4 py-3 @xl:w-2/5 @xl:min-w-[16rem] @xl:border-t-0 @xl:border-l @xl:p-6">
            <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              Estimated repair cost
            </p>
            <p className="mt-1 font-mono text-xl leading-tight tracking-tight @2xl:text-2xl">
              {usd(mainCost.low)} – {usd(mainCost.high)}
            </p>
            <p className="mt-1 text-ink-muted">{mainCost.repair}</p>
          </div>
        )}
      </div>

      <div className="mx-4 border-t-2 border-ink @xl:mx-6">
        <h4 className="py-3 text-lg font-bold tracking-tight">Most likely causes</h4>
        <ol>
          {diagnosis.causes.map((cause, i) => (
            <li
              key={cause.name}
              className="grid grid-cols-[auto_1fr] gap-x-3 border-t border-rule py-4 @xl:gap-x-5"
            >
              <span className="font-mono text-base text-ink-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <p className="text-base leading-snug font-bold">{cause.name}</p>
                  <span className="font-mono text-xs text-ink-muted">
                    {cause.likelihood} likelihood
                  </span>
                </div>
                {cause.detail && (
                  <p className="mt-1.5 leading-relaxed text-ink-muted">{cause.detail}</p>
                )}
                {cause.check && (
                  <p className="mt-2 leading-relaxed">
                    <span className="font-semibold">Quick check:</span> {cause.check}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-4 border-t-2 border-ink py-4 @xl:mx-6 @xl:py-5">
        <h4 className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <Wrench className="size-5 shrink-0" aria-hidden />
          Can you fix it yourself?
        </h4>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="font-semibold">{diy}</p>
          <p className="font-mono text-xs text-ink-muted">
            Difficulty: {diagnosis.diy.difficulty}
          </p>
        </div>
        {diagnosis.diy.summary && (
          <p className="mt-1.5 leading-relaxed text-ink-muted">{diagnosis.diy.summary}</p>
        )}
        {diagnosis.diy.steps.length > 0 && (
          <details className="group/steps mt-3 border-t border-rule">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 font-semibold text-accent transition-colors duration-150 hover:text-accent-hover [&::-webkit-details-marker]:hidden">
              <span className="group-open/steps:hidden">Show the steps</span>
              <span className="hidden group-open/steps:inline">Hide the steps</span>
              <Plus className="size-5 group-open/steps:hidden" aria-hidden />
              <Minus className="hidden size-5 group-open/steps:block" aria-hidden />
            </summary>
            <ol>
              {diagnosis.diy.steps.map((step, i) => (
                <li key={step} className="flex gap-3 border-t border-rule py-3 last:pb-0">
                  <span className="shrink-0 font-mono text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>

      {mainCost && (
        <div className="mx-4 border-t-2 border-ink pb-4 @xl:mx-6 @xl:pb-6">
          <h4 className="py-3 text-lg font-bold tracking-tight">Repair estimates</h4>
          <ul className="divide-y divide-rule border-t border-rule">
            {diagnosis.costs.map((cost, i) => (
              <li
                key={cost.repair}
                className="grid gap-x-6 gap-y-1 py-3 @lg:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="font-semibold">{cost.repair}</p>
                  {i === 0 && cost.note && (
                    <p className="mt-1 text-ink-muted">{cost.note}</p>
                  )}
                </div>
                <span className="font-mono text-base leading-5">
                  {usd(cost.low)} – {usd(cost.high)}
                </span>
              </li>
            ))}
          </ul>
          {diagnosis.cost_note && (
            <p className="border-t border-rule pt-3 text-ink-muted">{diagnosis.cost_note}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default DiagnosisCard;
