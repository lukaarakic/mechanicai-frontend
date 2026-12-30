import SettingsLink from "./SettingsLink";

const links = [
  { href: "/settings/account", label: "Account" },
  { href: "/settings/cars", label: "Cars" },
  { href: "/settings/subscription", label: "Subscription" },
];

const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full max-w-6xl px-[clamp(1.25rem,4vw,3.5rem)] pt-5 pb-12 md:pt-8 md:pb-16">
      <h1 className="section-heading mb-4 text-[clamp(2.5rem,4vw,3.5rem)] lg:mb-5">
        Settings
      </h1>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-8 lg:border-t-2 lg:border-ink lg:pt-6">
        <nav
          aria-label="Settings"
          className="grid grid-cols-[1fr_0.7fr_1.4fr] gap-1 border-b-2 border-ink pb-3 lg:grid-cols-1 lg:border-0 lg:pb-0"
        >
          {links.map((link) => (
            <SettingsLink key={link.href} href={link.href}>
              {link.label}
            </SettingsLink>
          ))}
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
};

export default SettingsLayout;
