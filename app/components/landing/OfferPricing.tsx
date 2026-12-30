import Link from "next/link";
import StartLink from "@/app/components/marketing/StartLink";
import { ButtonLink } from "@/app/components/ui/Button";
import { cn } from "@/app/lib/cn";
import { OFFERS } from "@/app/content/offers";
import { registerHref } from "@/app/lib/signup-path";

const OfferPricing = () => (
  <>
    <div className="grid grid-cols-1 wrap-anywhere md:grid-cols-2">
      {OFFERS.map((offer) => {
        if (offer.name === "Free") {
          return (
            <div
              key={offer.name}
              className="grid items-center gap-6 bg-paper px-(--gutter) py-8 md:col-span-2 md:grid-cols-[auto_1fr_auto] md:gap-[3vw]"
            >
              <p className="poster-headline text-[32vw] leading-[0.95] md:text-[clamp(5rem,9vw,9rem)]">
                {offer.price} {offer.period}
              </p>
              <div>
                <h3 className="section-heading">{offer.name}</h3>
                <p className="mt-2 leading-snug">{offer.tagline}</p>
                <p className="mt-2 text-base text-ink-muted">
                  {offer.features
                    .filter(({ included }) => included)
                    .map(({ text }) => text)
                    .join(", ")}
                  .{" "}
                  {offer.features
                    .filter(({ included }) => !included)
                    .map(({ text }) => `No ${text.toLowerCase()}.`)
                    .join(" ")}
                </p>
              </div>
              <StartLink variant="outline">{offer.cta}</StartLink>
            </div>
          );
        }

        const pro = offer.name === "Pro";
        return (
          <div
            key={offer.name}
            className={cn(
              "grid grid-cols-1 gap-6 px-(--gutter) py-8 md:row-span-4 md:grid-rows-subgrid md:py-12",
              pro ? "bg-ink text-paper" : "bg-accent text-accent-ink",
            )}
          >
            <div>
              <h3 className="section-heading">{offer.name}</h3>
              <p className="mt-3 leading-snug lg:text-xl">{offer.tagline}</p>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-bold">
              <span
                className={cn(
                  "poster-headline text-[32vw] leading-[0.95] tracking-[-0.075em] md:text-[clamp(6rem,13vw,13rem)]",
                  pro && "text-accent",
                )}
              >
                {offer.price}
              </span>
              <span className="text-xl tracking-tight lg:text-2xl">
                {offer.period}
              </span>
            </p>
            <ul
              className={cn(
                "divide-y self-start border-y leading-snug",
                pro ? "divide-rule border-rule" : "divide-ink border-ink",
              )}
            >
              {offer.features.map(({ text }) => (
                <li key={text} className="py-3">
                  {text}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-start gap-x-6 gap-y-2">
              {pro ? (
                <ButtonLink href={registerHref("/")}>{offer.cta}</ButtonLink>
              ) : (
                <StartLink variant="outline">{offer.cta}</StartLink>
              )}
              {offer.name === "Shop Report" && (
                <Link href="/sample-report" className="auth-link min-h-13">
                  See a sample report
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
    <p className="border-b border-rule px-(--gutter) py-4 text-base text-ink-muted">
      Full refund within 14 days of your first Pro payment or of buying a Shop
      Report.
    </p>
  </>
);

export default OfferPricing;
