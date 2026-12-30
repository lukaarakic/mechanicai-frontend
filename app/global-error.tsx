"use client";

import { Inter } from "next/font/google";
import { useEffect } from "react";
import LogoDark from "@/app/assets/logo-dark.svg";
import Button, { ButtonLink } from "./components/ui/Button";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-5 py-12">
          <div className="mb-5 flex items-center gap-2 text-[1.6rem] font-extrabold tracking-[-0.05em]">
            <LogoDark className="size-[2.4rem]" aria-hidden />
            DashClue
          </div>
          <h1 className="section-rule section-heading pt-5">
            Something went wrong
          </h1>
          <p role="alert" className="my-5 rounded-sm bg-error px-4 py-3 text-paper">
            An unexpected error occurred. You can try again or go back home.
          </p>

          {error.message && process.env.NODE_ENV === "development" && (
            <code className="mb-5 text-base wrap-anywhere text-ink-muted">
              {error.message}
            </code>
          )}

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/dashboard" variant="outline">
              Go home
            </ButtonLink>
            <Button onClick={reset}>Try again</Button>
          </div>
        </main>
      </body>
    </html>
  );
}
