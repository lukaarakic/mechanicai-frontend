"use client";

import {
  type CheckoutOpenOptions,
  type Environments,
  initializePaddle,
  type Paddle,
} from "@paddle/paddle-js";
import { useCallback, useEffect, useRef, useState } from "react";

const TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
const ENVIRONMENT: Environments =
  process.env.NEXT_PUBLIC_PADDLE_ENV === "production"
    ? "production"
    : "sandbox";

// Paddle confirms a purchase to our API by webhook, which can lag a few
// seconds behind the checkout closing.
const POLL_INTERVAL_MS = 2000;
const POLL_ATTEMPTS = 10;

// Opens Paddle's checkout. After a payment it asks isActive until our API knows
// about it, then calls onActive.
export function usePaddle({
  isActive,
  onActive,
}: {
  isActive: () => Promise<boolean>;
  onActive: () => void;
}) {
  const [paddle, setPaddle] = useState<Paddle>();
  const [loadError, setLoadError] = useState<string | null>(
    TOKEN ? null : "Checkout is not available right now.",
  );
  const [activating, setActivating] = useState(false);
  // Paid, but the API still doesn't know.
  const [delayed, setDelayed] = useState(false);
  const callbacks = useRef({ isActive, onActive });
  useEffect(() => {
    callbacks.current = { isActive, onActive };
  });

  useEffect(() => {
    if (!TOKEN) return;
    let cancelled = false;
    let instance: Paddle | undefined;

    const waitForActivation = async () => {
      setActivating(true);
      for (let i = 0; i < POLL_ATTEMPTS && !cancelled; i++) {
        await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
        try {
          if (await callbacks.current.isActive()) {
            if (!cancelled) callbacks.current.onActive();
            return;
          }
        } catch {
          // Keep polling.
        }
      }
      if (!cancelled) setDelayed(true);
    };

    initializePaddle({
      environment: ENVIRONMENT,
      token: TOKEN,
      eventCallback: (event) => {
        if (event.name === "checkout.completed") {
          instance?.Checkout.close();
          void waitForActivation();
        }
      },
    })
      .then((loaded) => {
        instance = loaded;
        if (!cancelled) setPaddle(loaded);
      })
      .catch(() =>
        setLoadError("Checkout failed to load. Please refresh the page."),
      );

    return () => {
      cancelled = true;
    };
  }, []);

  const open = useCallback(
    (options: CheckoutOpenOptions) => paddle?.Checkout.open(options),
    [paddle],
  );

  return { ready: !!paddle, open, loadError, activating, delayed };
}
