import type { Metadata } from "next";
import Link from "next/link";
import { Check, Info, Minus, Plus, X } from "lucide-react";
import ProblemInput from "../components/landing/ProblemInput";
import ServiceSheet from "../components/landing/ServiceSheet";
import SampleDiagnosis from "../components/landing/SampleDiagnosis";
import ProblemGrid from "../components/landing/ProblemGrid";
import MobileStickyCta from "../components/landing/MobileStickyCta";
import { ButtonLink } from "../components/ui/Button";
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

const STEPS = [
  {
    title: "Describe the problem",
    text: "Tell us what's happening with your car in plain words.",
  },
  {
    title: "Answer a few questions",
    text: "We ask up to 3 short questions, just like a mechanic would.",
  },
  {
    title: "Get your diagnosis",
    text: "See what's likely wrong, how serious it is, and what it should cost.",
  },
];

const ANSWERS = [
  {
    title: "Is it safe to drive?",
    text: "Know whether you can keep driving or should stop and get help.",
  },
  {
    title: "What's likely wrong?",
    text: "The most likely causes, ranked, with a quick check for each.",
  },
  {
    title: "Can I fix it myself?",
    text: "How hard the job is, which tools you need, and the main steps.",
  },
  {
    title: "What will it cost?",
    text: "A repair cost range so you know what to expect at the shop.",
  },
];

const PLANS = [
  {
    name: "Free",
    tagline: "For the occasional problem.",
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
    tagline: "For drivers who want answers anytime.",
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

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. The free plan includes 3 diagnostics a month with up to 6 messages each, for one car. No card needed.",
  },
  {
    q: "How accurate is it?",
    a: "DashClue uses your car's details and your answers to narrow down the most likely causes. It's a strong starting point, but it can't inspect your car and can be wrong, so confirm with a mechanic before expensive or safety-related repairs.",
  },
  {
    q: "Does it replace a mechanic?",
    a: "No. It helps you understand the problem, decide how urgent it is, and talk to a mechanic with confidence.",
  },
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

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-4xl leading-tight uppercase sm:text-5xl lg:text-6xl">
    {children}
  </h2>
);

const policyLinkClassName =
  "flex min-h-11 items-center underline underline-offset-4 hover:text-accent-hover";

const Landing = () => (
  <div className="bg-paper text-ink">
    <JsonLd
      data={[
        appJsonLd,
        organizationJsonLd,
        faqPage(FAQ.map(({ q, a }) => ({ question: q, answer: a }))),
      ]}
    />

    <section
      id={HERO_ID}
      className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-4 py-40 sm:px-6 sm:py-14 lg:grid-cols-[1.35fr_1fr] xl:gap-16 xl:py-16"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-3 font-mono text-sm tracking-widest text-accent uppercase before:h-0.5 before:w-8 before:bg-accent">
          AI car diagnosis
        </p>
        <h1 className="mt-3 font-display text-[min(16.5vw,7rem)] leading-[1.05] uppercase lg:text-[min(9.5vw,6.875rem)]">
          Car trouble<span className="text-accent">?</span>
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-ink-muted sm:text-lg">
          Describe the problem to see likely causes, whether it&apos;s safe to
          drive and what repairs could cost.
        </p>
        <ProblemInput inputId={HERO_INPUT_ID} className="mt-6 p-0" />
      </div>
      <ServiceSheet />
    </section>

    <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 md:pb-16">
      <div className="grid items-center gap-5 border-t-2 border-ink pt-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-8 lg:pt-8">
        <SectionTitle>Example diagnosis</SectionTitle>
        <div className="col-span-full min-w-0">
          <SampleDiagnosis />
        </div>
        <p className="flex max-w-xl items-start gap-2 text-sm leading-relaxed text-ink-muted lg:col-start-2 lg:row-start-1 lg:justify-self-end">
          <Info className="mt-0.5 size-5 shrink-0" aria-hidden />
          DashClue gives guidance, not a professional inspection. If your
          brakes, steering or a warning light feel unsafe, stop driving and
          contact a mechanic.
        </p>
      </div>
    </section>

    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-rule bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <SectionTitle>How it works</SectionTitle>
        <ol className="mt-6 grid divide-y divide-rule border-y-2 border-ink md:mt-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex gap-4 py-5 md:block md:px-5 md:py-7 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <span className="font-mono text-3xl leading-none text-accent md:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-bold tracking-tight lg:text-xl">
                  {title}
                </h3>
                <p className="mt-1 text-pretty text-ink-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:py-24">
      <h2 className="mb-6 font-mono text-sm tracking-widest text-accent uppercase md:mb-8">
        What you get
      </h2>
      <dl className="grid gap-7 md:gap-9">
        {ANSWERS.map(({ title, text }) => (
          <div
            key={title}
            className="grid items-center gap-2 md:grid-cols-[1.3fr_1fr] md:gap-8"
          >
            <dt className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </dt>
            <dd className="max-w-md text-pretty text-ink-muted lg:text-lg">
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="border-y border-rule bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
          <SectionTitle>Problems we cover</SectionTitle>
          <p className="text-ink-muted">Pick an area to start a diagnosis.</p>
        </div>
        <ProblemGrid />
      </div>
    </section>

    <section
      id="pricing"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16 lg:py-24"
    >
      <div className="text-center">
        <SectionTitle>Pricing</SectionTitle>
        <p className="mt-3 text-ink-muted">
          Start for free and upgrade anytime if you need more.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 rounded-sm bg-surface sm:mt-8">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`row-span-8 grid min-w-0 grid-rows-subgrid border ${
              plan.highlighted
                ? "rounded-r-sm border-accent"
                : "rounded-l-sm border-r-0 border-ink"
            }`}
          >
            <div
              className={`flex flex-col justify-center gap-1 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4 ${
                plan.highlighted
                  ? "bg-accent text-accent-ink"
                  : "bg-ink text-surface"
              }`}
            >
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                {plan.name}
              </h3>
              {plan.highlighted && (
                <span className="font-mono text-xs tracking-wider uppercase">
                  Recommended
                </span>
              )}
            </div>
            <div className="px-3 py-5 sm:px-6 sm:py-6">
              <p className="flex flex-wrap items-baseline gap-x-2 font-mono">
                <span className="text-4xl tracking-tight sm:text-5xl">
                  {plan.price}
                </span>
                <span className="text-sm text-ink-muted">/ month</span>
              </p>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                {plan.tagline}
              </p>
            </div>
            <ul className="row-span-5 mx-3 grid grid-rows-subgrid sm:mx-6">
              {plan.features.map((feature) => (
                <li
                  key={feature.text}
                  className="flex items-start gap-1.5 border-t border-rule py-3 text-sm wrap-anywhere sm:gap-3 sm:text-base"
                >
                  {feature.included ? (
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-accent sm:mt-1"
                      aria-hidden
                    />
                  ) : (
                    <X
                      className="mt-0.5 size-4 shrink-0 text-ink-muted sm:mt-1"
                      aria-hidden
                    />
                  )}
                  <span
                    className={feature.included ? "" : "text-ink-muted line-through"}
                  >
                    {feature.text}
                  </span>
                  {!feature.included && (
                    <span className="sr-only">(not included)</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex px-3 pt-3 pb-5 sm:px-6 sm:pb-6">
              <ButtonLink
                href="/register"
                variant={plan.highlighted ? "primary" : "outline"}
                className="w-full px-2 text-balance"
              >
                Start free diagnosis
              </ButtonLink>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-pretty text-ink-muted">
        Start free, upgrade anytime. 14-day refund on your first payment.
      </p>
    </section>

    <section
      id="faq"
      className="scroll-mt-24 border-t border-rule bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <SectionTitle>FAQ</SectionTitle>
        <div>
          <div className="divide-y divide-rule border-y-2 border-ink">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold transition-colors duration-150 group-open:text-accent hover:text-accent sm:text-lg [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus
                    className="size-5 shrink-0 text-accent group-open:hidden"
                    aria-hidden
                  />
                  <Minus
                    className="hidden size-5 shrink-0 text-accent group-open:block"
                    aria-hidden
                  />
                </summary>
                <p className="max-w-prose pb-5 leading-relaxed text-ink-muted">
                  {a}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 text-sm font-medium text-accent">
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

    <section id={FINAL_CTA_ID} className="scroll-mt-24 bg-accent text-accent-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:py-24">
        <div>
          <h2 className="font-display text-6xl leading-none uppercase sm:text-7xl lg:text-8xl">
            Your turn
          </h2>
          <p className="mt-4 max-w-sm text-pretty text-lg">
            Tell us what your car is doing and get a free diagnosis in about
            2 minutes.
          </p>
        </div>
        <ProblemInput className="sm:p-6" />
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
