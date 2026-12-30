import type { Metadata } from "next";
import CodeSearch from "@/app/components/seo/CodeSearch";
import ProblemSection from "@/app/components/seo/ProblemSection";
import { CodeLinks } from "@/app/components/seo/GuideLinks";
import JsonLd, { breadcrumbs } from "@/app/components/marketing/JsonLd";
import { getCodes, getPopularCodes, groupBySystem } from "@/app/lib/seo-content";

// Refreshed daily so newly published pages appear in the lists.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Free OBD2 Code Lookup: Check Engine Light Codes Explained",
  description:
    "Look up any check engine light code. See what it means, the most likely causes, whether it's safe to drive and what it costs to fix.",
  alternates: { canonical: "/codes" },
};

const Codes = () => {
  const codes = getCodes();
  const popular = getPopularCodes();

  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["OBD2 codes", "/codes"]])} />

      <header className="bg-accent text-accent-ink">
        <div className="page-wrap pt-4 pb-8 md:pb-12">
          <h1 className="page-title">OBD2 code lookup</h1>
          <p className="mt-5 max-w-2xl leading-snug md:text-xl">
            Type the code your scanner or auto parts store gave you. See what it means, the likely
            causes, whether you can keep driving and what the repair should cost. Free, no signup.
          </p>
          <div className="mt-6 max-w-2xl">
            <CodeSearch items={codes.map(({ code, title }) => ({ code, title }))} />
          </div>
        </div>
      </header>

      {popular.length > 0 && (
        <section className="page-wrap page-split">
          <h2 className="section-heading">Most common codes</h2>
          <CodeLinks codes={popular} />
        </section>
      )}

      <ProblemSection title="No code, just a problem?">
        Describe what your car is doing and get a free diagnosis in about 2 minutes.
      </ProblemSection>

      <section className="page-wrap page-split">
        <h2 className="section-heading">All codes by system</h2>
        <div className="space-y-8">
          {groupBySystem(codes).map(([system, entries]) => (
            <div key={system}>
              <h3 className="border-b-2 border-ink pb-3 text-3xl font-bold tracking-[-0.045em]">
                {system}
              </h3>
              <CodeLinks codes={entries} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Codes;
