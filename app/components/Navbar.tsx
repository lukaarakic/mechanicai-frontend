"use client";

import { FC, useState } from "react";
import { Popover } from "react-tiny-popover";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Car,
  History,
  House,
  LogOut,
  Settings,
  type LucideIcon,
} from "lucide-react";
import LogoDark from "@/app/assets/logo-dark.svg";
import { User } from "../types/user";
import { logoutAction } from "@/app/lib/actions/auth/logout";
import Avatar from "./ui/Avatar";

interface NavbarProps {
  user: User;
}

const NavLink = ({
  href,
  icon: Icon,
  active,
  label,
}: {
  href: string;
  icon: LucideIcon;
  active: boolean;
  label: string;
}) => (
  <Link
    href={href}
    aria-label={label}
    aria-current={active ? "page" : undefined}
    title={label}
    className="app-link flex-col gap-1 text-sm md:text-base"
  >
    <Icon className="size-5 shrink-0 md:hidden" aria-hidden />
    <span>{label}</span>
  </Link>
);

const Navbar: FC<NavbarProps> = ({ user }) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isSubscribed = user.subscribed;

  const links = (
    <>
      <NavLink
        href="/dashboard"
        icon={House}
        active={isActive("/dashboard") || isActive("/chat")}
        label="Garage"
      />
      <NavLink
        href="/history"
        icon={History}
        active={isActive("/history")}
        label="History"
      />
      <NavLink
        href="/settings"
        icon={Settings}
        active={isActive("/settings")}
        label="Settings"
      />
    </>
  );

  const popoverContent = (
    <div className="max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-sm border-2 border-ink bg-paper px-4 text-ink">
      <div className="flex items-center gap-3 border-b-2 border-ink py-4">
        <Avatar src={user.avatar} name={user.first_name} size={36} />
        <div className="min-w-0 wrap-anywhere">
          <p className="text-lg leading-tight font-bold tracking-tight">
            {user.first_name} {user.last_name}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{user.email}</p>
          <p className="mt-1 text-sm font-semibold">
            {isSubscribed ? "Pro" : "Free plan"}
          </p>
        </div>
      </div>

      <div className="divide-y divide-rule py-1">
        <Link
          href="/settings/cars"
          onClick={() => setIsPopoverOpen(false)}
          className="my-1 flex min-h-12 items-center gap-3 rounded-sm px-2 text-base font-semibold transition-colors duration-150 hover:bg-accent"
        >
          <Car className="size-5" aria-hidden />
          Manage cars
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="mt-1 flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-sm px-2 text-base font-semibold transition-colors duration-150 hover:bg-accent"
          >
            <LogOut className="size-5" aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <header className="shrink-0 bg-accent text-accent-ink print:hidden">
        <div className="page-wrap flex h-(--app-bar-height) items-center gap-6 lg:gap-8">
          <Link
            href="/dashboard"
            aria-label="DashClue home"
            className="mr-auto flex min-h-11 items-center gap-1.5 text-2xl font-extrabold tracking-[-0.05em]"
          >
            <LogoDark className="size-8" aria-hidden />
            DashClue
          </Link>
          <nav
            aria-label="Main"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {links}
          </nav>
          <Popover
            containerClassName="z-[60] print:hidden"
            isOpen={isPopoverOpen}
            positions={["bottom", "right", "left"]}
            align="end"
            content={popoverContent}
            onClickOutside={() => setIsPopoverOpen(false)}
          >
            <button
              onClick={() => setIsPopoverOpen((s) => !s)}
              aria-label="Account menu"
              aria-expanded={isPopoverOpen}
              title="Account menu"
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm transition-colors hover:bg-ink aria-expanded:bg-ink"
            >
              <Avatar src={user.avatar} name={user.first_name} size={40} />
            </button>
          </Popover>
        </div>
      </header>

      <nav
        aria-label="Main"
        className="order-last grid shrink-0 grid-cols-3 border-t-2 border-ink bg-paper pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden print:hidden"
      >
        {links}
      </nav>
    </>
  );
};

export default Navbar;
