import Link from "next/link";
import LogoDark from "@/app/assets/logo-dark.svg";
import { CONTACT_EMAIL } from "@/app/lib/site";

const LINKS = [
  { href: "/codes", label: "OBD2 codes" },
  { href: "/problems", label: "Car problems" },
  { href: "/blog", label: "Blog" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/refund-policy", label: "Refund policy" },
  { href: "/cookie-policy", label: "Cookies" },
];

const linkClassName =
  "flex min-h-11 items-center border-t border-rule transition-colors duration-150 hover:text-accent";

const MarketingFooter = () => (
  <footer id="site-footer" className="border-t border-ink bg-surface text-ink">
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-2 md:gap-12 md:py-12">
      <div className="max-w-md">
        <div className="flex items-center gap-2 font-display text-3xl uppercase">
          <LogoDark className="size-9" aria-hidden />
          DashClue
        </div>
        <p className="mt-3 font-medium">
          Your AI mechanic, on call 24/7.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          DashClue gives guidance, not a professional inspection. If your
          brakes, steering or a warning light feel unsafe, stop driving and
          contact a mechanic.
        </p>
      </div>

      <nav
        aria-label="Footer"
        className="grid grid-cols-2 gap-x-4 self-start text-sm font-medium"
      >
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className={linkClassName}>
            {link.label}
          </Link>
        ))}
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClassName}>
          Contact
        </a>
      </nav>
    </div>
    <div className="border-t border-rule bg-paper">
      <p className="mx-auto max-w-6xl px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-sm text-ink-muted sm:px-6">
        © {new Date().getFullYear()} DashClue. All rights reserved.
      </p>
    </div>
  </footer>
);

export default MarketingFooter;
