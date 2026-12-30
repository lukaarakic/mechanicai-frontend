import Link from "next/link";
import StartLink from "@/app/components/marketing/StartLink";
import { ButtonLink } from "@/app/components/ui/Button";
import { cn } from "@/app/lib/cn";
import { OFFERS } from "@/app/content/offers";
import { registerHref } from "@/app/lib/signup-path";

const OfferPricing = () => (
  <>
    <div className="grid md:grid-cols-2">
      {OFFERS.map((offer) => (
        <div
          key={offer.name}
          className={cn(
            "px-(--gutter) py-12",
            offer.name === "Free" && "md:col-span-2",
            offer.name === "Shop Report" && "bg-accent",
            offer.name === "Pro" && "bg-ink text-paper",
          )}
        >
          <h3 className="section-heading text-4xl">{offer.name}</h3>
          <p>{offer.tagline}</p>
          <p className="text-6xl font-bold">
            {offer.price} <span className="text-xl">{offer.period}</span>
          </p>
          <ul className="my-6">
            {offer.features.map(({ text, included }) => (
              <li key={text}>
                {included ? text : `No ${text.toLowerCase()}`}
              </li>
            ))}
          </ul>
          {offer.name === "Pro" ? (
            <ButtonLink href={registerHref("/")}>{offer.cta}</ButtonLink>
          ) : (
            <StartLink variant="outline">{offer.cta}</StartLink>
          )}
          {offer.name === "Shop Report" && (
            <p className="mt-4">
              <Link href="/sample-report" className="underline">
                See a sample report
              </Link>
            </p>
          )}
        </div>
      ))}
    </div>
    <p className="px-(--gutter) py-5 text-base">
      Full refund within 14 days of your first Pro payment or of buying a Shop
      Report.
    </p>
  </>
);

export default OfferPricing;
