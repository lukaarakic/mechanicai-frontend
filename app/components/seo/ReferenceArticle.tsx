import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import DiagnosisCard from "@/app/components/chat/DiagnosisCard";
import { CodeLinks, ProblemLinks } from "./GuideLinks";
import ProblemSection from "./ProblemSection";
import JsonLd, { breadcrumbs, faqPage } from "@/app/components/marketing/JsonLd";
import {
  relatedCodes,
  relatedProblems,
  toDiagnosis,
  type CodeEntry,
  type ProblemEntry,
} from "@/app/lib/seo-content";

const DRIVE_LABEL = {
  safe: "Usually safe to drive for now",
  caution: "Drive with caution",
  stop: "Stop driving",
} as const;

const DRIVE_STYLE = {
  safe: "bg-success-bg text-success",
  caution: "bg-warning-bg text-warning",
  stop: "bg-error text-paper",
} as const;

const DIY_LABEL = {
  yes: "Yes, a reasonable DIY job",
  maybe: "Possible with some experience",
  no: "Best left to a mechanic",
} as const;

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

type Props = {
  entry: CodeEntry | ProblemEntry;
  heading: string;
  // [name, path] from home down to this page.
  trail: [string, string][];
  meaningTitle: string;
  ctaDefaultText: string;
};

// The body of a /codes/[code] or /problems/[slug] page: the direct answer
// first (for readers and search snippets), quick facts, the details as the
// app's diagnosis card, FAQs and links to related pages.
const ReferenceArticle = ({ entry, heading, trail, meaningTitle, ctaDefaultText }: Props) => {
  // The whole range across the likely repairs, like the answer above it.
  const costLow = Math.min(...entry.costs.map((c) => c.low));
  const costHigh = Math.max(...entry.costs.map((c) => c.high));
  const codes = relatedCodes(entry);
  const problems = relatedProblems(entry);
  const facts = [
    ["Severity", entry.severity],
    ["Can I drive?", DRIVE_LABEL[entry.drive_safety], DRIVE_STYLE[entry.drive_safety]],
    ["DIY?", DIY_LABEL[entry.diy.verdict]],
    ...(entry.costs.length ? [["Repair cost range", `${usd(costLow)} – ${usd(costHigh)}`]] : []),
  ];

  return (
    <article>
      <JsonLd data={[breadcrumbs(trail), ...(entry.faqs.length ? [faqPage(entry.faqs)] : [])]} />

      <header className="page-wrap pt-3 pb-6 md:pt-5 md:pb-8">
        <nav aria-label="Breadcrumb" className="text-base">
          <ol className="flex flex-wrap items-center gap-x-2">
            {trail.map(([name, path], i) => (
              <li key={path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i < trail.length - 1 ? (
                  <Link
                    href={path}
                    className="inline-flex min-h-11 min-w-11 items-center font-semibold underline underline-offset-4 transition-colors hover:bg-ink hover:text-paper"
                  >
                    {name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink-muted">
                    {name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="page-title mt-3 text-[clamp(2.15rem,5vw,4.75rem)]">
          {heading}
        </h1>
        <p className="mt-4 max-w-[72ch] text-[1.0625rem] leading-snug md:text-xl">
          {entry.answer}
        </p>

        <dl className="mt-6 flex flex-wrap gap-[2px] overflow-hidden rounded-sm border-2 border-ink bg-ink">
          {facts.map(([label, value, style = "bg-paper text-ink"]) => (
            <div
              key={label}
              className={`min-w-0 grow basis-[calc(50%-1px)] p-3 sm:p-4 md:basis-0 ${style}`}
            >
              <dt className="text-sm font-medium sm:text-base">{label}</dt>
              <dd className="mt-1 text-base leading-tight font-bold tracking-tight lg:text-xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <ProblemSection
        title="Get the answer for your exact car"
        defaultText={ctaDefaultText}
      >
        Add your car and a few details. DashClue asks up to 3 questions, then tells you
        the most likely cause and what it should cost.
      </ProblemSection>

      <div className="page-wrap">
        <section className="page-split">
          <h2 className="section-heading">{meaningTitle}</h2>
          <div className="max-w-[68ch]">
            <p>{entry.meaning}</p>
            {entry.symptoms.length > 0 && (
              <>
                <h3 className="mt-6 text-2xl font-bold tracking-tight">Common symptoms</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {entry.symptoms.map((symptom) => (
                    <li key={symptom}>{symptom}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>

        <section className="page-split section-rule">
          <h2 className="section-heading">Causes, fixes and costs</h2>
          <DiagnosisCard diagnosis={toDiagnosis(entry, heading)} />
        </section>

        {entry.faqs.length > 0 && (
          <section className="page-split section-rule">
            <h2 className="section-heading">Frequently asked questions</h2>
            <div className="divide-y divide-rule">
              {entry.faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="index-link cursor-pointer list-none text-xl font-bold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus className="size-5 shrink-0 group-open:hidden" aria-hidden />
                    <Minus className="hidden size-5 shrink-0 group-open:block" aria-hidden />
                  </summary>
                  <p className="max-w-[68ch] pb-5">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {codes.length > 0 && (
          <section className="page-split section-rule">
            <h2 className="section-heading">Related codes</h2>
            <CodeLinks codes={codes} />
          </section>
        )}
        {problems.length > 0 && (
          <section className="page-split section-rule">
            <h2 className="section-heading">Related problems</h2>
            <ProblemLinks problems={problems} />
          </section>
        )}

        <footer className="section-rule py-8">
          <p className="max-w-[75ch] text-base text-ink-muted">
            This guide covers most cars and is general advice, not an inspection. Prices are typical
            US independent-shop ranges and vary by region, car and shop. If your brakes, steering or a
            warning light feel unsafe, stop driving and contact a mechanic.
          </p>
        </footer>
      </div>
    </article>
  );
};

export default ReferenceArticle;
