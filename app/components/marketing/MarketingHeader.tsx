import Link from "next/link";
import LogoDark from "@/app/assets/logo-dark.svg";
import { ButtonLink } from "../ui/Button";
import StartLink from "./StartLink";

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/codes", label: "OBD2 codes" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

const MarketingHeader = () => (
  <header className="sticky top-0 z-40 bg-accent text-accent-ink print:hidden">
    <div className="grid min-h-[4.5rem] grid-cols-[1fr_auto] items-center gap-2 px-[clamp(1.25rem,3vw,3.5rem)] py-2 text-sm font-bold max-[22rem]:px-3 sm:text-base md:min-h-[5.5rem] md:grid-cols-[1fr_auto_1fr]">
      <Link
        href="/"
        className="flex min-h-11 w-fit items-center gap-1.5 text-[clamp(1.2rem,6vw,1.6rem)] font-extrabold tracking-[-0.05em] sm:gap-2.5"
        aria-label="DashClue home"
      >
        <LogoDark className="size-8 sm:size-[2.4rem]" aria-hidden />
        DashClue
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-4 md:flex lg:gap-11">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-sm transition-colors hover:bg-ink hover:text-paper"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center justify-self-end gap-2 whitespace-nowrap lg:gap-4">
        <ButtonLink
          href="/login"
          variant="outline"
          className="min-h-11 border-transparent px-1 py-2 text-sm sm:px-2 sm:text-base"
        >
          Log in
        </ButtonLink>
        <StartLink className="min-h-11 px-3 py-2 text-sm max-[22rem]:px-2 sm:min-h-[2.9rem] sm:px-4 sm:text-base lg:px-5">
          Start free
        </StartLink>
      </div>
    </div>
  </header>
);

export default MarketingHeader;
