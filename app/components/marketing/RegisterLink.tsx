"use client";

import { usePathname } from "next/navigation";
import { registerHref } from "@/app/lib/signup-path";
import { ButtonLink } from "../ui/Button";

// A signup button that remembers which page it was clicked on.
const RegisterLink = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <ButtonLink href={registerHref(usePathname())} className={className}>
    {children}
  </ButtonLink>
);

export default RegisterLink;
