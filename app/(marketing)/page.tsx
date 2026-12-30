import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import ProblemInput from "../components/landing/ProblemInput";
import ExampleConversation from "../components/landing/ExampleConversation";
import styles from "../components/landing/Landing.module.css";
import Reveal from "../components/ui/Reveal";
import SampleDiagnosis from "../components/landing/SampleDiagnosis";
import ProblemGrid from "../components/landing/ProblemGrid";
import MobileStickyCta from "../components/landing/MobileStickyCta";
import StartLink from "../components/marketing/StartLink";
import JsonLd, { faqPage } from "../components/marketing/JsonLd";
import { CONTACT_EMAIL, PRO_PRICE, SITE_URL } from "../lib/site";

const DESCRIPTION =
  "Describe your car problem, answer a few quick questions, and see what's likely wrong, how serious it is, and what it should cost to fix. Free to start.";

export const metadata: Metadata = {
  title: { absolute: "DashClue – Know what's wrong with your car" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
};

const HERO_ID = "hero";
const HERO_INPUT_ID = "hero-problem";
const FINAL_CTA_ID = "get-started";
// Stable reference so the sticky CTA doesn't re-subscribe on every render.
const STICKY_CTA_HIDE_IDS = [HERO_ID, FINAL_CTA_ID, "site-footer"];

const PLANS = [
  {
    name: "Free",
    price: "$0",
    features: [
      { text: "3 diagnostics per month", included: true },
      { text: "6 messages per diagnostic", included: true },
      { text: "1 car", included: true },
      { text: "Standard AI model", included: true },
      { text: "History of past diagnostics", included: false },
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: PRO_PRICE,
    features: [
      { text: "Unlimited diagnostics", included: true },
      { text: "Unlimited follow-up questions", included: true },
      { text: "Multiple cars", included: true },
      { text: "Our most capable AI model", included: true },
      { text: "History of past diagnostics", included: true },
    ],
    highlighted: true,
  },
];

const mechanicQuestion = {
  q: "Does it replace a mechanic?",
  a: "No. It helps you understand the problem, decide how urgent it is, and talk to a mechanic with confidence.",
};

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. The free plan includes 3 diagnostics a month with up to 6 messages each, for one car. No card needed.",
  },
  {
    q: "How accurate is it?",
    a: "DashClue uses your car's details and your answers to narrow down the most likely causes. It's a strong starting point, but it can't inspect your car and can be wrong, so confirm with a mechanic before expensive or safety-related repairs.",
  },
  mechanicQuestion,
  {
    q: "Which cars does it work with?",
    a: "Most passenger cars. You add the make, model, year, engine size and power once, and every diagnosis is tailored to it.",
  },
  {
    q: "What does Pro add?",
    a: `Unlimited diagnostics and follow-up questions, multiple cars, your full diagnostic history and our most capable AI model, for ${PRO_PRICE} a month.`,
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, in Settings. You keep Pro until the end of the month you paid for, and your first payment comes with a 14-day refund.",
  },
  {
    q: "What happens to my data?",
    a: "We use it only to run DashClue. Your messages are processed by our AI provider, which doesn't train on them, and you can delete your account and data anytime.",
  },
  {
    q: "Is my payment information safe?",
    a: "Payments are handled by Paddle, our payment provider. We never see or store your card details.",
  },
];

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DashClue",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: DESCRIPTION,
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
    {
      "@type": "Offer",
      name: "Pro",
      price: PRO_PRICE.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
    },
  ],
};

// Tells search engines and AI assistants who is behind the site.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DashClue",
  url: SITE_URL,
  logo: `${SITE_URL}/web-app-manifest-512x512.png`,
  email: CONTACT_EMAIL,
  description: "AI car diagnosis for drivers: likely causes, safety and repair costs.",
};

const lead =
  "text-[1.15rem] leading-[1.38] tracking-[-0.026em] md:text-[clamp(1.2rem,1.6vw,1.5rem)]";
const policyLinkClassName =
  "flex min-h-11 items-center underline underline-offset-4 transition-colors hover:bg-ink hover:text-paper";

const Landing = () => (
  <div className="bg-paper text-ink [--gutter:clamp(1.25rem,3vw,3.5rem)] [&_:is(a,button,summary)]:scroll-my-24">
    <JsonLd
      data={[
        appJsonLd,
        organizationJsonLd,
        faqPage(FAQ.map(({ q, a }) => ({ question: q, answer: a }))),
      ]}
    />

    <section
      id={HERO_ID}
      className="scroll-mt-24 bg-accent px-(--gutter) pt-3 pb-6 text-accent-ink md:pt-5 md:pb-12"
    >
      <h1 className="poster-headline">What’s that noise?</h1>
      <div className={styles.heroGrid}>
        <p className={lead}>
          Describe what your car is doing. Find out what’s likely wrong,
          whether it’s safe to drive and what the repair should cost.
        </p>
        <ProblemInput
          inputId={HERO_INPUT_ID}
          className={`${styles.heroInput} bg-accent p-0`}
        />
        <div className={styles.car}>
          <Image
            src="/images/car.webp"
            alt=""
            width={1200}
            height={800}
            sizes="(min-width: 768px) 54vw, 100vw"
            className="h-auto w-full"
            preload
          />
          <svg
            viewBox="0 0 1536 1024"
            aria-hidden
            className="absolute inset-0 hidden size-full fill-accent stroke-ink md:block"
            strokeWidth="7"
          >
            <path
              className={styles.pinLines}
              d="M304 486L110 155M874 400L1235 122M905 730L1230 940"
              pathLength="1"
              vectorEffect="non-scaling-stroke"
              strokeWidth="2"
            />
            <circle cx="304" cy="486" r="13" />
            <circle cx="874" cy="400" r="13" />
            <circle cx="905" cy="730" r="13" />
          </svg>
        </div>
      </div>
    </section>

    <section className="grid items-center gap-[4vw] bg-ink px-(--gutter) py-[clamp(3rem,6vw,6rem)] text-paper md:grid-cols-[1fr_1.15fr]">
      <div>
        <h2 className="poster-headline text-[23vw] text-accent md:text-[clamp(4rem,9.6vw,10rem)] md:leading-[0.88]">
          Can I<br />
          drive it?
        </h2>
        <p className={`mt-8 mb-6 ${lead}`}>
          That’s the first thing we answer. Here’s an example.
        </p>
        <ul className="text-[1.2rem] font-semibold tracking-[-0.03em] text-rule">
          <li className="flex items-center gap-3 py-2.5 text-paper">
            <span className="size-[1.1rem] rounded-full bg-warning-bg" aria-hidden />
            Drive with caution
          </li>
          <li className="flex items-center gap-3 py-2.5">
            <span className="size-[1.1rem] rounded-full bg-success-bg" aria-hidden />
            Safe to drive for now
          </li>
          <li className="flex items-center gap-3 py-2.5">
            <span className="size-[1.1rem] rounded-full bg-error" aria-hidden />
            Stop driving
          </li>
        </ul>
        <p className="mt-6 max-w-lg text-base leading-[1.55] text-rule">
          DashClue gives guidance, not a professional inspection. If your
          brakes, steering or a warning light feel unsafe, stop driving and
          contact a mechanic.
        </p>
      </div>
      <Reveal>
        <SampleDiagnosis />
      </Reveal>
    </section>

    <section
      id="how-it-works"
      className="grid scroll-mt-24 gap-8 px-(--gutter) py-[clamp(4rem,7vw,7rem)] md:grid-cols-2 md:gap-[5vw]"
    >
      <div className="self-start md:sticky md:top-28">
        <h2 className="section-heading text-[12.4vw] leading-[0.94] md:text-[clamp(3rem,6vw,6rem)]">
          Three questions, tops.
        </h2>
        <p className={`mt-6 max-w-[22em] ${lead}`}>
          Tell us what’s happening in plain words. DashClue asks up to three
          questions, just like a mechanic, then ranks the likely causes and
          gives you a quick check for each.
        </p>
        <p className="mt-4 max-w-[26em] text-ink-muted">
          You’ll get a repair cost range for the shop. For a DIY fix, you’ll
          see the difficulty, tools and main steps.
        </p>
      </div>
      <Reveal>
        <ExampleConversation />
      </Reveal>
    </section>

    <section className="bg-accent px-(--gutter) py-[clamp(3rem,6vw,6rem)] text-accent-ink">
      <div className="mb-40 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
        <h2 className="poster-headline text-[17vw] md:text-[clamp(3.5rem,9vw,9.5rem)] md:leading-[0.88]">
          What lit up?
        </h2>
        <p className={`max-w-[20em] md:max-w-[40%] lg:max-w-[20em] ${lead}`}>
          Pick a warning and start there. No light, just a noise? Type it in
          instead.
        </p>
      </div>
      <Reveal>
        <ProblemGrid />
      </Reveal>
    </section>

    <section id="pricing" className="grid scroll-mt-24 md:grid-cols-[1fr_1.5fr]">
      <h2 className="sr-only">Pricing</h2>
      {PLANS.map((plan) => (
        <div
          key={plan.name}
          className={`min-w-0 px-(--gutter) py-[clamp(3rem,5vw,5rem)] ${
            plan.highlighted ? "bg-ink text-paper" : "bg-paper text-ink"
          }`}
        >
          <h3 className="section-heading text-[clamp(1.8rem,2.6vw,2.6rem)]">
            {plan.name}
          </h3>
          <p
            className={`mt-2 mb-6 flex flex-wrap items-baseline gap-x-4 leading-[0.95] font-bold ${
              plan.highlighted ? "text-accent" : ""
            }`}
          >
            <span className="-ml-[0.04em] text-[36vw] tracking-[-0.075em] md:text-[clamp(6rem,14vw,14rem)]">
              {plan.price}
            </span>
            <span className={plan.highlighted ? "text-[1.4rem] tracking-tight" : "sr-only"}>
              a month
            </span>
          </p>
          <ul className="mb-7 text-[1.15rem]">
            {plan.features.map((feature) => (
              <li
                key={feature.text}
                className={`border-t py-2.5 ${
                  plan.highlighted ? "border-paper/25" : "border-ink/20"
                }`}
              >
                {feature.included ? (
                  feature.text
                ) : (
                  <span className="text-ink-muted">
                    <span aria-hidden>No {feature.text.toLowerCase()}</span>
                    <span className="sr-only">{feature.text} (not included)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <StartLink variant={plan.highlighted ? "primary" : "outline"}>
            Start free diagnosis
          </StartLink>
          {plan.highlighted && (
            <p className="mt-4 text-base text-rule">
              Start free, upgrade anytime. 14-day refund on your first payment.
            </p>
          )}
        </div>
      ))}
    </section>

    <section
      id="faq"
      className="scroll-mt-24 px-(--gutter) py-[clamp(3.5rem,6vw,6rem)]"
    >
      <h2 className="section-heading mb-40 text-[clamp(2.6rem,6vw,6rem)]">
        Fair questions
      </h2>
      <div className="grid items-start md:grid-cols-[1fr_1.25fr] md:gap-[4vw]">
        <details open className="rounded-sm border-2 border-ink p-6 lg:p-8">
          <summary className="section-heading flex min-h-11 cursor-pointer list-none items-center text-[clamp(1.8rem,2.6vw,2.5rem)] hover:underline [&::-webkit-details-marker]:hidden">
            {mechanicQuestion.q}
          </summary>
          <p className="mt-4">{mechanicQuestion.a}</p>
        </details>
        <div>
          <div className="divide-y divide-rule">
            {FAQ.filter((item) => item !== mechanicQuestion).map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl leading-snug font-bold tracking-[-0.035em] hover:underline md:group-first:pt-0 lg:text-[1.35rem] [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus className="size-5 shrink-0 group-open:hidden" aria-hidden />
                  <Minus className="hidden size-5 shrink-0 group-open:block" aria-hidden />
                </summary>
                <p className="max-w-prose pb-5 text-ink-muted">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 text-base font-medium">
            <Link href="/terms" className={policyLinkClassName}>
              Terms
            </Link>
            <Link href="/privacy" className={policyLinkClassName}>
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className={policyLinkClassName}>
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section
      id={FINAL_CTA_ID}
      className="scroll-mt-24 bg-accent px-(--gutter) py-[clamp(3rem,5vw,5rem)] text-accent-ink"
    >
      <h2 className="poster-headline text-[18vw] leading-[0.9]">
        Get a clue.
      </h2>
      <div className="grid gap-5 pt-40 md:grid-cols-2 md:gap-8">
        <p className={`${lead} md:pt-24`}>
          Type the problem. Get an answer in about 2 minutes.
        </p>
        <ProblemInput className="bg-accent p-0" />
      </div>
    </section>

    <MobileStickyCta
      hideWhenVisibleIds={STICKY_CTA_HIDE_IDS}
      heroId={HERO_ID}
      inputId={HERO_INPUT_ID}
    />
  </div>
);

export default Landing;
