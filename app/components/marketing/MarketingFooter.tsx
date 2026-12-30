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
  "flex min-h-12 items-center border-t border-rule transition-colors hover:bg-ink hover:text-paper";

const MarketingFooter = () => (
  <footer id="site-footer" className="section-rule bg-paper text-ink print:hidden">
    <div className="grid gap-8 px-[clamp(1.25rem,3vw,3.5rem)] py-12 md:grid-cols-2 md:py-16">
      <div className="max-w-md">
        <div className="flex items-center gap-2.5 text-[1.6rem] font-extrabold tracking-[-0.05em]">
          <LogoDark className="size-[2.4rem]" aria-hidden />
          DashClue
        </div>
        <p className="mt-3 text-xl font-semibold tracking-tight">
          Your AI mechanic, on call 24/7.
        </p>
        <p className="mt-2 text-base leading-[1.55] text-ink-muted">
          DashClue gives guidance, not a professional inspection. If your
          brakes, steering or a warning light feel unsafe, stop driving and
          contact a mechanic.
        </p>
      </div>

      <nav
        aria-label="Footer"
        className="grid grid-cols-2 gap-x-4 self-start text-base font-semibold md:gap-x-8 md:text-lg"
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
    <div className="border-t border-rule">
      <p className="px-[clamp(1.25rem,3vw,3.5rem)] pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-sm text-ink-muted">
        © {new Date().getFullYear()} DashClue. All rights reserved.
      </p>
    </div>
  </footer>
);

export default MarketingFooter;
