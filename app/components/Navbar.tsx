"use client";

import { FC, useState } from "react";
import { Popover } from "react-tiny-popover";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Car,
  ChevronsUpDown,
  History,
  House,
  LogOut,
  Plus,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/app/lib/cn";
import LogoDark from "@/app/assets/logo-dark.svg";
import { User } from "../types/user";
import { logoutAction } from "@/app/lib/actions/auth/logout";
import Avatar from "./ui/Avatar";
import { ButtonLink } from "./ui/Button";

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
    className={cn(
      "flex min-h-14 flex-col items-center justify-center gap-1 border-t-[3px] pb-[3px] text-xs font-semibold transition-colors duration-150 focus-visible:-outline-offset-3",
      "md:min-h-12 md:flex-row md:gap-3 md:border-t-0 md:border-l-[3px] md:pr-[3px] md:pb-0 md:text-sm lg:justify-start lg:px-5",
      active
        ? "border-accent bg-paper text-accent"
        : "border-surface text-ink-muted hover:bg-paper hover:text-accent md:text-ink",
    )}
  >
    <Icon className="size-6 shrink-0 md:size-5" aria-hidden />
    <span className="md:hidden lg:inline">{label}</span>
  </Link>
);

const Navbar: FC<NavbarProps> = ({ user }) => {
  const [isDesktopPopoverOpen, setIsDesktopPopoverOpen] = useState(false);
  const [isMobilePopoverOpen, setIsMobilePopoverOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isSubscribed = user.subscribed;
  const avatarRing = isSubscribed ? "ring-2 ring-accent" : "ring-1 ring-rule";

  const popoverContent = (
    offsetClassName: string,
    onActionClick: () => void,
  ) => (
    <div
      className={cn(
        "w-72 max-w-[calc(100vw-2rem)] rounded-sm border border-ink bg-surface px-4 text-ink",
        offsetClassName,
      )}
    >
      <div className="flex items-center gap-3 border-b-2 border-ink py-4">
        <Avatar src={user.avatar} name={user.first_name} size={36} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            {user.first_name} {user.last_name}
          </p>
          <p className="truncate text-sm text-ink-muted">{user.email}</p>
          <p className="mt-1 font-mono text-xs tracking-wider text-ink-muted uppercase">
            {isSubscribed ? "Pro" : "Free plan"}
          </p>
        </div>
      </div>

      <div className="divide-y divide-rule py-1">
        <Link
          href="/settings/cars"
          onClick={onActionClick}
          className="flex min-h-12 items-center gap-3 text-sm font-semibold transition-colors duration-150 hover:text-accent"
        >
          <Car className="size-5" aria-hidden />
          Manage cars
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex min-h-12 w-full cursor-pointer items-center gap-3 text-sm font-semibold transition-colors duration-150 hover:text-accent"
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
      <nav className="fixed top-0 left-0 z-50 hidden h-dvh w-16 flex-col overflow-y-auto border-r border-ink bg-surface text-ink md:flex lg:w-[220px]">
        <Link
          href="/dashboard"
          aria-label="DashClue home"
          className="flex min-h-[4.75rem] items-center justify-center gap-2 border-b border-rule font-display text-3xl uppercase focus-visible:-outline-offset-3 lg:justify-start lg:px-5"
        >
          <LogoDark className="size-9" aria-hidden />
          <span className="hidden lg:inline">DashClue</span>
        </Link>

        <ButtonLink
          href="/chat"
          aria-label="New chat"
          aria-current={isActive("/chat") ? "page" : undefined}
          title="New chat"
          className="mx-2 my-5 shrink-0 px-0 aria-[current=page]:bg-accent-hover lg:mx-3 lg:justify-start lg:gap-3 lg:px-2.5"
        >
          <Plus className="size-5 shrink-0" aria-hidden />
          <span className="hidden lg:inline">New chat</span>
        </ButtonLink>

        <div className="flex flex-1 flex-col gap-1 pb-5">
          <NavLink
            href="/dashboard"
            icon={House}
            active={isActive("/dashboard")}
            label="Home"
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
        </div>

        <Popover
          containerClassName="z-[60]"
          isOpen={isDesktopPopoverOpen}
          positions={["bottom", "right", "left"]}
          align="end"
          content={popoverContent("ml-3", () => setIsDesktopPopoverOpen(false))}
          onClickOutside={() => setIsDesktopPopoverOpen(false)}
        >
          <button
            onClick={() => setIsDesktopPopoverOpen((s) => !s)}
            aria-label="Account menu"
            aria-expanded={isDesktopPopoverOpen}
            title="Account menu"
            className="flex cursor-pointer items-center justify-center gap-3 border-t border-rule py-4 transition-colors duration-150 hover:bg-paper focus-visible:-outline-offset-3 aria-expanded:bg-paper lg:px-5"
          >
            <Avatar
              src={user.avatar}
              name={user.first_name}
              size={36}
              className={avatarRing}
            />
            <span className="hidden flex-1 text-left lg:block">
              <span className="block text-sm font-semibold">Account</span>
              <span className="block font-mono text-xs tracking-wider text-ink-muted uppercase">
                {isSubscribed ? "Pro" : "Free plan"}
              </span>
            </span>
            <ChevronsUpDown className="hidden size-4 lg:block" aria-hidden />
          </button>
        </Popover>
      </nav>

      <nav className="order-last grid w-full shrink-0 grid-cols-5 border-t border-ink bg-surface pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-ink md:hidden">
        <NavLink
          href="/dashboard"
          icon={House}
          active={isActive("/dashboard")}
          label="Home"
        />
        <NavLink
          href="/history"
          icon={History}
          active={isActive("/history")}
          label="History"
        />

        <Link
          href="/chat"
          aria-label="New chat"
          aria-current={isActive("/chat") ? "page" : undefined}
          className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-b-sm bg-accent px-0.5 text-center text-xs font-semibold text-accent-ink transition-colors duration-150 hover:bg-accent-hover focus-visible:-outline-offset-3 focus-visible:outline-accent-ink aria-[current=page]:bg-accent-hover"
        >
          <Plus className="size-6" aria-hidden />
          New chat
        </Link>

        <NavLink
          href="/settings"
          icon={Settings}
          active={isActive("/settings")}
          label="Settings"
        />

        <Popover
          containerClassName="z-[60]"
          isOpen={isMobilePopoverOpen}
          positions={["top", "left", "right"]}
          align="end"
          content={popoverContent("mb-3", () => setIsMobilePopoverOpen(false))}
          onClickOutside={() => setIsMobilePopoverOpen(false)}
        >
          <button
            onClick={() => setIsMobilePopoverOpen((s) => !s)}
            className="flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors duration-150 hover:bg-paper focus-visible:-outline-offset-3 aria-expanded:bg-paper aria-expanded:text-accent"
            aria-label="Account menu"
            aria-expanded={isMobilePopoverOpen}
          >
            <Avatar
              src={user.avatar}
              name={user.first_name}
              size={32}
              className={cn("max-h-6 max-w-6", avatarRing)}
            />
            Account
          </button>
        </Popover>
      </nav>
    </>
  );
};

export default Navbar;
