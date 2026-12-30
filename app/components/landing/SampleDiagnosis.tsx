import type { Diagnosis } from "@/app/types/chat";

type Likelihood = Diagnosis["causes"][number]["likelihood"];

const causes: { name: string; likelihood: Likelihood }[] = [
  { name: "Worn brake pads", likelihood: "High" },
  { name: "Glazed pads or rotors", likelihood: "Medium" },
  { name: "Debris between pad and rotor", likelihood: "Low" },
];

const segments = { High: 3, Medium: 2, Low: 1 };

const SampleDiagnosis = () => (
  <article
    data-reveal="drop"
    className="@container min-w-0 overflow-hidden rounded-sm bg-paper text-ink md:rotate-[1.2deg]"
  >
    <div className="bg-warning-bg px-4 py-7 font-[550] text-warning @lg:px-8">
      <p>2019 Volkswagen Golf 1.5 TSI</p>
      <h3 className="my-3.5 text-[clamp(2rem,11.8cqw,2.6rem)] leading-[0.95] font-bold tracking-[-0.06em] @sm:text-[clamp(2.6rem,10.2cqw,5rem)]">
        Drive with caution
      </h3>
      <p>Have the pads checked this week. Stop if you hear grinding.</p>
    </div>

    <div className="px-4 py-6 @lg:px-8">
      <h4 className="text-base font-[550] text-ink-muted">What’s likely wrong</h4>
      <ol>
        {causes.map(({ name, likelihood }) => (
          <li
            key={name}
            className="grid grid-cols-[1fr_auto] items-center gap-4 py-2.5 @md:grid-cols-[1.5fr_1.2fr_4.2rem]"
          >
            <strong className="text-[1.2rem] leading-tight tracking-[-0.03em]">
              {name}
            </strong>
            <span
              className="col-span-full row-start-2 flex gap-1 @md:col-auto @md:row-auto"
              aria-hidden
            >
              {[1, 2, 3].map((level) => (
                <span
                  key={level}
                  className={`h-3.5 flex-1 rounded-xs border-2 border-ink ${
                    level <= segments[likelihood] ? "reveal-fill bg-ink" : ""
                  }`}
                />
              ))}
            </span>
            <span className="text-base">
              {likelihood}
              <span className="sr-only"> likelihood</span>
            </span>
          </li>
        ))}
      </ol>
    </div>

    <dl className="section-rule grid grid-cols-2 divide-x-2 divide-ink wrap-anywhere">
      <div className="px-4 py-5 @lg:px-8">
        <dt className="text-base font-[550] text-ink-muted">Estimated repair cost</dt>
        <dd className="mt-1 text-[clamp(1.15rem,6.1cqw,2rem)] leading-[1.15] font-bold tracking-[-0.045em]">
          $150 – $300
          <span className="mt-1 block text-base font-normal tracking-normal text-ink-muted">
            Prices vary by region.
          </span>
        </dd>
      </div>
      <div className="px-4 py-5 @lg:px-8">
        <dt className="text-base font-[550] text-ink-muted">Can I fix it myself?</dt>
        <dd className="mt-1 text-[clamp(1.15rem,6.1cqw,2rem)] leading-[1.15] font-bold tracking-[-0.045em]">
          Yes, with the right tools
        </dd>
      </div>
    </dl>
  </article>
);

export default SampleDiagnosis;
