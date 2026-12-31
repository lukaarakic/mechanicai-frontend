import DiagnosisCard, {
  DRIVE_SAFETY,
} from "@/app/components/chat/DiagnosisCard";
import { countryName } from "@/app/lib/countries";
import { money, moneyRange } from "@/app/lib/money";
import type { Diagnosis } from "@/app/types/chat";
import type { ShopReportContent, Verdict } from "@/app/types/shop-report";

const VERDICT: Record<Verdict, { label: string; className: string }> = {
  fair: { label: "Looks fair", className: "bg-success-bg" },
  high: { label: "Looks high", className: "bg-warning-bg" },
  low: { label: "Looks low", className: "border-2 border-ink" },
  unclear: { label: "Can't tell", className: "border-2 border-ink" },
};

const FITS = {
  yes: "Fits the problem",
  unsure: "Ask why it's needed",
  no: "Doesn't seem to fit the problem",
};

const Block = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="section-rule px-4 py-6 first:border-0 @lg:p-8 first:[&>h2]:text-[clamp(2rem,6cqw,3rem)]">
    <h2 className="section-heading mb-4 text-[clamp(1.75rem,5cqw,2.25rem)]">
      {title}
    </h2>
    {children}
  </section>
);

const Lines = ({ lines }: { lines: string[] }) => (
  <ul className="list-disc space-y-2 pl-6">
    {lines.map((line) => (
      <li key={line}>{line}</li>
    ))}
  </ul>
);

// The quote's total next to what the diagnosis estimated.
const QuoteTotal = ({
  total,
  estimate,
  currency,
}: {
  total: number;
  currency?: string;
  estimate: Diagnosis["costs"][number] | undefined;
}) => (
  <div className="mt-6 border-t border-rule pt-4">
    <p className="text-xl font-bold tracking-tight tabular-nums @lg:text-2xl">
      This quote comes to about {money(total, currency)}
    </p>
    {estimate && (
      <p className="mt-2">
        {total > estimate.high
          ? "That's more than"
          : total < estimate.low
            ? "That's less than"
            : "That's within"}{" "}
        the {moneyRange(estimate, currency)} your diagnosis estimated
        for the most likely repair ({estimate.repair}).
        {total > estimate.high &&
          " Ask the shop to explain each line that goes beyond that repair."}
      </p>
    )}
  </div>
);

// The finished report: in the app, at a shared link, and as the sample.
const ShopReportView = ({
  diagnosis,
  content,
}: {
  diagnosis: Diagnosis;
  content: ShopReportContent;
}) => {
  const check = content.quote_check;
  const country = countryName(diagnosis.country) ?? "the US";
  const safety = DRIVE_SAFETY[diagnosis.drive_safety];

  return (
    <div className="space-y-6 wrap-anywhere text-ink">
      {diagnosis.drive_safety !== "safe" && (
        <div
          role="note"
          className={`break-inside-avoid rounded-sm border-2 border-ink p-4 text-lg leading-snug ${safety.className}`}
        >
          <p className="text-2xl font-bold tracking-tight">{safety.label}</p>
          {diagnosis.safety_note && (
            <p className="mt-2">{diagnosis.safety_note}</p>
          )}
        </div>
      )}
      <div className="report-sheet @container rounded-sm border-2 border-ink bg-paper text-lg leading-snug">
        <Block title="Tell the shop">
          <p className="text-[clamp(1.35rem,3.8cqw,1.875rem)] leading-[1.3] font-semibold tracking-[-0.035em]">
            {content.tell_the_shop}
          </p>
        </Block>

        {check && (
          <Block title="Your quote">
            <p>
              <strong
                className={`mb-3 block w-fit rounded-sm px-4 py-2 text-2xl tracking-tight ${VERDICT[check.verdict].className}`}
              >
                {VERDICT[check.verdict].label}.
              </strong>{" "}
              {check.summary}
            </p>
            {check.total && (
              <QuoteTotal
                total={check.total}
                estimate={diagnosis.costs[0]}
                currency={diagnosis.currency}
              />
            )}
            {check.items.length > 0 && (
              <ul className="mt-6 divide-y divide-rule border-t border-rule">
                {check.items.map((item, i) => (
                  <li key={i} className="break-inside-avoid py-4 last:pb-0">
                    <p className="grid grid-cols-[minmax(0,1fr)_fit-content(45%)] items-baseline gap-4 text-xl leading-tight font-bold tracking-[-0.035em] @lg:text-2xl">
                      <span>{item.item}</span>
                      <span className="text-right tabular-nums">
                        {item.quoted}
                      </span>
                    </p>
                    <p className="mt-3 flex flex-col items-start gap-1 text-base font-medium @2xl:flex-row @2xl:flex-wrap @2xl:items-baseline">
                      <span
                        className={`rounded-sm px-2 py-1 font-bold ${VERDICT[item.verdict].className}`}
                      >
                        {VERDICT[item.verdict].label}
                      </span>
                      {item.typical && (
                        <span className="tabular-nums">
                          <span className="hidden @2xl:inline">{" · "}</span>
                          Typically {moneyRange(item.typical, diagnosis.currency)}
                          {item.covers === "parts" && " for the part alone"}
                          {item.covers === "labor" && " for labor"}
                        </span>
                      )}
                      <span>
                        <span className="hidden @2xl:inline">{" · "}</span>
                        {FITS[item.fits_problem]}
                      </span>
                    </p>
                    {item.note && (
                      <p className="mt-2 text-ink-muted">{item.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {check.missing.length > 0 && (
              <div className="mt-6 border-t border-rule pt-4">
                <h3 className="mb-3 text-xl font-bold tracking-tight @lg:text-2xl">
                  Missing from the quote
                </h3>
                <Lines lines={check.missing} />
              </div>
            )}
          </Block>
        )}

        <Block title="Ask before you say yes">
          <ol className="list-decimal divide-y divide-rule pl-8 marker:text-3xl marker:font-bold @lg:pl-12">
            {content.questions.map((q) => (
              <li
                key={q.question}
                className="break-inside-avoid py-4 pl-2 first:pt-0 last:pb-0"
              >
                <p className="text-xl leading-tight font-bold tracking-tight @lg:text-2xl">
                  {q.question}
                </p>
                {q.good_answer && (
                  <p className="mt-2 text-ink-muted">{q.good_answer}</p>
                )}
              </li>
            ))}
          </ol>
        </Block>

        {content.warning_signs.length > 0 && (
          <Block title="Get a second opinion if">
            <Lines lines={content.warning_signs} />
          </Block>
        )}

        {content.before_paying.length > 0 && (
          <Block title="Before you pay">
            <Lines lines={content.before_paying} />
          </Block>
        )}
      </div>

      <DiagnosisCard diagnosis={diagnosis} />

      <p className="text-base leading-normal text-ink-muted">
        Written by AI from the owner&apos;s description. DashClue has not
        inspected the car, prices are rough estimates for {country} that vary by
        region and shop, and the report can be wrong. It does not replace a
        mechanic&apos;s inspection.
      </p>
    </div>
  );
};

export default ShopReportView;
