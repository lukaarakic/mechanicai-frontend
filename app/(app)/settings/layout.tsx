import SettingsLink from "./SettingsLink";

const links = [
  { href: "/settings/account", label: "Account" },
  { href: "/settings/cars", label: "Cars" },
  { href: "/settings/subscription", label: "Subscription" },
];

const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <header className="bg-accent text-accent-ink">
        <div className="page-wrap pt-4 pb-4 md:pb-6">
          <h1 className="poster-headline text-[clamp(4rem,8vw,6rem)]">
            Settings
          </h1>
          <nav
            aria-label="Settings"
            className="mt-4 flex flex-wrap gap-x-4 text-base md:gap-x-6 md:text-lg"
          >
            {links.map((link) => (
              <SettingsLink key={link.href} href={link.href}>
                {link.label}
              </SettingsLink>
            ))}
          </nav>
        </div>
      </header>
      <div className="page-wrap pt-6 pb-12 md:pt-8 md:pb-16">{children}</div>
    </div>
  );
};

export default SettingsLayout;
