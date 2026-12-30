"use client";

import { usePathname } from "next/navigation";
import { startHref } from "@/app/lib/signup-path";
import { ButtonLink } from "../ui/Button";

// A "start diagnosis" button that remembers which page it was clicked on.
const StartLink = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <ButtonLink href={startHref(usePathname())} className={className}>
    {children}
  </ButtonLink>
);

export default StartLink;
