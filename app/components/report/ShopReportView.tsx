import DiagnosisCard from "@/app/components/chat/DiagnosisCard";
import type { Diagnosis } from "@/app/types/chat";
import type { ShopReportContent, Verdict } from "@/app/types/shop-report";

const VERDICT: Record<Verdict, { label: string; className: string }> = {
  fair: { label: "Looks fair", className: "text-emerald-300" },
  high: { label: "Looks high", className: "text-amber-300" },
  low: { label: "Looks low", className: "text-blue-300" },
  unclear: { label: "Can't tell", className: "text-white/70" },
};

const FITS = {
  yes: "Fits the problem",
  unsure: "Ask why it's needed",
  no: "Doesn't seem to fit the problem",
};

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const Block = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6">
    <h2 className="text-base font-semibold text-white">{title}</h2>
    <div className="mt-3 text-sm text-white/70">{children}</div>
  </section>
);

const Lines = ({ lines }: { lines: string[] }) => (
  <ul className="flex list-disc flex-col gap-1.5 pl-5">
    {lines.map((line) => (
      <li key={line}>{line}</li>
    ))}
  </ul>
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

  return (
    <div className="flex flex-col gap-4">
      <Block title="Tell the shop">
        <p>{content.tell_the_shop}</p>
      </Block>

      {check && (
        <Block title="Your quote">
          <p>
            <strong className={VERDICT[check.verdict].className}>
              {VERDICT[check.verdict].label}.
            </strong>{" "}
            {check.summary}
          </p>
          {check.items.length > 0 && (
            <ul className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-4">
              {check.items.map((item, i) => (
                <li key={i} className="break-inside-avoid">
                  <p className="flex flex-wrap justify-between gap-x-4 font-medium text-white">
                    <span>{item.item}</span>
                    <span>{item.quoted}</span>
                  </p>
                  <p className="mt-0.5">
                    <span className={VERDICT[item.verdict].className}>
                      {VERDICT[item.verdict].label}
                    </span>
                    {item.typical &&
                      ` · Typically ${usd(item.typical.low)} – ${usd(item.typical.high)}`}
                    {` · ${FITS[item.fits_problem]}`}
                  </p>
                  {item.note && <p className="mt-0.5">{item.note}</p>}
                </li>
              ))}
            </ul>
          )}
          {check.missing.length > 0 && (
            <div className="mt-4 border-t border-white/10 pt-4">
              <h3 className="mb-2 font-medium text-white">
                Missing from the quote
              </h3>
              <Lines lines={check.missing} />
            </div>
          )}
        </Block>
      )}

      <Block title="Ask before you say yes">
        <ol className="flex list-decimal flex-col gap-3 pl-5">
          {content.questions.map((q) => (
            <li key={q.question} className="break-inside-avoid">
              <p className="font-medium text-white">{q.question}</p>
              {q.good_answer && <p className="mt-0.5">{q.good_answer}</p>}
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

      <DiagnosisCard diagnosis={diagnosis} />

      <p className="text-xs text-white/50">
        Written by AI from the owner&apos;s description. DashClue has not
        inspected the car, prices are rough US estimates that vary by region and
        shop, and the report can be wrong. It does not replace a
        mechanic&apos;s inspection.
      </p>
    </div>
  );
};

export default ShopReportView;
