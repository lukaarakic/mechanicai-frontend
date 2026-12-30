"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { getSubscription } from "@/app/lib/actions/settings/subscription/get-subscription";
import { subscribeAction } from "@/app/lib/actions/settings/subscription/subscribe";
import { CONTACT_EMAIL, PRO_PRICE } from "@/app/lib/site";
import { usePaddle } from "@/app/lib/use-paddle";

// Not the old NEXT_PUBLIC_PADDLE_PRICE_ID, which is the monthly price: until
// this one is set, checkout stays off instead of charging the wrong amount.
const PRICE_ID = process.env.NEXT_PUBLIC_PADDLE_YEARLY_PRICE_ID;

const SubscribeButton = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { ready, open, loadError, activating, delayed } = usePaddle({
    isActive: async () => (await getSubscription()).subscribed,
    onActive: () => router.refresh(),
  });

  const handleClick = () => {
    setError(null);
    startTransition(async () => {
      if (!PRICE_ID) return;

      const result = await subscribeAction();
      if (result.error !== null) {
        setError(result.error);
        return;
      }

      open({
        customer: { id: result.customerId },
        items: [{ priceId: PRICE_ID, quantity: 1 }],
      });
    });
  };

  // No upgrade button here: a second click would be a second payment.
  if (delayed) {
    return (
      <p
        role="status"
        className="rounded-sm bg-warning-bg px-4 py-3 text-base wrap-anywhere text-warning"
      >
        <strong className="block">Thanks, your payment went through.</strong>{" "}
        Pro is taking longer than usual to switch on. Refresh this page in a few
        minutes, and if it still says Free, write to {CONTACT_EMAIL}.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        onClick={handleClick}
        disabled={!ready || !PRICE_ID || isPending || activating}
        className="min-h-14 w-full px-4 text-lg tracking-tight"
      >
        {activating
          ? "Activating your plan..."
          : isPending
            ? "Opening checkout..."
            : `Get Pro for ${PRO_PRICE} a year →`}
      </Button>
      <FormMessage
        error={
          error ??
          loadError ??
          (PRICE_ID ? null : "Checkout is not available right now.")
        }
        className="mt-0"
      />
    </div>
  );
};

export default SubscribeButton;
