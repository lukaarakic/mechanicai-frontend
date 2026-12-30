import type { Metadata } from "next";
import ProblemSection from "@/app/components/seo/ProblemSection";
import { ProblemLinks } from "@/app/components/seo/GuideLinks";
import JsonLd, { breadcrumbs } from "@/app/components/marketing/JsonLd";
import { getProblems, groupBySystem } from "@/app/lib/seo-content";

// Refreshed daily so newly published pages appear in the lists.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Common Car Problems: Causes, Fixes and Repair Costs",
  description:
    "Car shaking, strange noises, warning lights or won't start? See the likely causes, whether it's safe to drive and what the repair should cost.",
  alternates: { canonical: "/problems" },
};

const Problems = () => (
  <>
    <JsonLd data={breadcrumbs([["Home", "/"], ["Car problems", "/problems"]])} />

    <header className="bg-accent text-accent-ink">
      <div className="page-wrap pt-4 pb-8 md:pb-12">
        <h1 className="page-title">Common car problems</h1>
        <p className="mt-5 max-w-2xl leading-snug md:text-xl">
          Find your symptom to see what usually causes it, how urgent it is and what it costs to fix.
        </p>
      </div>
    </header>

    <div className="page-wrap">
      {groupBySystem(getProblems()).map(([system, entries]) => (
        <section key={system} className="page-split section-rule first:border-0">
          <h2 className="section-heading">{system}</h2>
          <ProblemLinks problems={entries} />
        </section>
      ))}
    </div>

    <ProblemSection title="Don&apos;t see your problem?">
      Describe what your car is doing and get a free diagnosis in about 2 minutes.
    </ProblemSection>
  </>
);

export default Problems;
