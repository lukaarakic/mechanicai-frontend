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
      "flex min-h-14 flex-col items-center justify-center gap-1 rounded-sm text-center text-xs font-semibold transition-colors duration-150",
      "md:min-h-12 lg:min-h-13 lg:items-start lg:px-3.5 lg:text-lg lg:font-[650]",
      active ? "bg-paper" : "hover:bg-paper/40",
    )}
  >
    <Icon className="size-6 shrink-0 lg:hidden" aria-hidden />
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

  const popoverContent = (
    offsetClassName: string,
    onActionClick: () => void,
  ) => (
    <div
      className={cn(
        "max-h-[calc(100dvh-2rem)] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-sm border-2 border-ink bg-paper px-4 text-ink",
        offsetClassName,
      )}
    >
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
          onClick={onActionClick}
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
      <nav className="fixed top-0 left-0 z-50 hidden h-dvh w-16 flex-col overflow-y-auto border-r-2 border-ink bg-accent px-2 py-6 text-accent-ink md:flex lg:w-[15rem] lg:px-[1.1rem] print:hidden">
        <Link
          href="/dashboard"
          aria-label="DashClue home"
          className="mb-6 flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-sm text-[1.6rem] font-extrabold tracking-[-0.05em] lg:justify-start lg:px-1.5"
        >
          <LogoDark className="size-[2.4rem]" aria-hidden />
          <span className="hidden lg:inline">DashClue</span>
        </Link>

        <ButtonLink
          href="/chat"
          aria-label="New chat"
          aria-current={isActive("/chat") ? "page" : undefined}
          title="New chat"
          className="mb-4 min-h-12 shrink-0 px-0 aria-[current=page]:inset-ring-2 aria-[current=page]:inset-ring-paper lg:min-h-13 lg:px-3"
        >
          <Plus className="size-6 shrink-0 lg:hidden" aria-hidden />
          <span className="hidden lg:inline">New chat</span>
        </ButtonLink>

        <div className="flex flex-1 flex-col gap-1.5 pb-6">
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
            className="flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-sm py-2 transition-colors duration-150 hover:bg-paper aria-expanded:bg-paper lg:px-3"
          >
            <Avatar src={user.avatar} name={user.first_name} size={36} />
            <span className="hidden flex-1 text-left lg:block">
              <span className="block text-lg leading-tight font-bold tracking-tight">
                Account
              </span>
              <span className="block text-sm font-medium">
                {isSubscribed ? "Pro" : "Free plan"}
              </span>
            </span>
            <ChevronsUpDown className="hidden size-4 lg:block" aria-hidden />
          </button>
        </Popover>
      </nav>

      <nav className="order-last grid w-full shrink-0 grid-cols-5 gap-1 border-t-2 border-ink bg-accent px-1.5 pt-1.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] text-accent-ink md:hidden print:hidden">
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
          href="/chat"
          icon={Plus}
          active={isActive("/chat")}
          label="New chat"
        />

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
            className="flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-sm text-xs font-semibold transition-colors duration-150 hover:bg-paper aria-expanded:bg-paper"
            aria-label="Account menu"
            aria-expanded={isMobilePopoverOpen}
          >
            <Avatar
              src={user.avatar}
              name={user.first_name}
              size={32}
              className="max-h-6 max-w-6"
            />
            Account
          </button>
        </Popover>
      </nav>
    </>
  );
};

export default Navbar;
