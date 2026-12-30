"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (
    element: HTMLElement,
    options: { sitekey: string; theme: "auto" | "light" | "dark" },
  ) => string | undefined;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Goes inside a <form> whose action calls isLikelyBot (lib/bot-check.ts).
// Pass the action's state as `attempt`: a Turnstile answer works only once, so
// every submission needs a new one.
const BotCheck = ({ attempt }: { attempt: unknown }) => {
  const trapRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const form = trapRef.current?.form;
    if (!form) return;

    const shownAt = performance.now();
    const addFillTime = (event: FormDataEvent) =>
      event.formData.set(
        "fill_ms",
        String(Math.round(performance.now() - shownAt)),
      );

    form.addEventListener("formdata", addFillTime);
    return () => form.removeEventListener("formdata", addFillTime);
  }, []);

  return (
    <>
      {/* Off screen instead of display:none, which bots look for. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Leave this field empty
          <input
            ref={trapRef}
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
          />
        </label>
      </div>
      {SITE_KEY && <TurnstileWidget siteKey={SITE_KEY} attempt={attempt} />}
    </>
  );
};

const TurnstileWidget = ({
  siteKey,
  attempt,
}: {
  siteKey: string;
  attempt: unknown;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const turnstile = window.turnstile;
    if (!ready || !turnstile || !containerRef.current) return;

    const id = turnstile.render(containerRef.current, {
      sitekey: siteKey,
      theme: "light",
    });
    return () => {
      if (id) turnstile.remove(id);
    };
  }, [ready, siteKey, attempt]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={containerRef} />
    </>
  );
};

export default BotCheck;
