import Link from "next/link";
import LogoDark from "@/app/assets/logo-dark.svg";
import { ButtonLink } from "../ui/Button";
import RegisterLink from "./RegisterLink";

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/codes", label: "OBD2 codes" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

const MarketingHeader = () => (
  <header className="sticky top-0 z-40 border-b border-ink bg-surface text-ink">
    <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-6 md:min-h-[4.75rem]">
      <Link
        href="/"
        className="flex min-h-11 items-center gap-1.5 font-display text-2xl uppercase max-[22rem]:text-xl sm:gap-2 sm:text-3xl"
        aria-label="DashClue home"
      >
        <LogoDark className="size-7 sm:size-9" aria-hidden />
        DashClue
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-5 md:flex lg:gap-8">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors duration-150 hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-1 sm:gap-3">
        <ButtonLink
          href="/login"
          variant="outline"
          className="border-surface px-2 sm:px-3"
        >
          Log in
        </ButtonLink>
        <RegisterLink className="px-3 max-[22rem]:px-2 sm:px-4">
          Sign up free
        </RegisterLink>
      </div>
    </div>
  </header>
);

export default MarketingHeader;
