"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ReactNode } from "react";

const SettingsLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`flex min-h-11 items-center justify-center rounded-sm px-1 py-2 text-base font-bold tracking-tight wrap-anywhere transition-colors duration-150 lg:min-h-12 lg:justify-start lg:px-3 lg:text-lg ${
        isActive
          ? "bg-ink text-paper"
          : "text-ink hover:bg-accent"
      }`}
    >
      {children}
    </Link>
  );
};

export default SettingsLink;
