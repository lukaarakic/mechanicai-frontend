"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const OtherLinks = () => {
  const pathname = usePathname();

  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-base text-ink-muted empty:hidden">
      {pathname === "/register" ? (
        <>
          Already have an account?{" "}
          <Link href="/login" className="auth-link">
            Log in
          </Link>
        </>
      ) : pathname === "/login" ? (
        <>
          No account yet?{" "}
          <Link href="/register" className="auth-link">
            Create one
          </Link>
        </>
      ) : pathname === "/forgot-password" ? (
        <Link href="/login" className="auth-link">
          ← Back to log in
        </Link>
      ) : null}
    </p>
  );
};

export default OtherLinks;
