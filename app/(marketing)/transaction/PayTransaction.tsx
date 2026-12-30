"use client";

import { useState } from "react";
import AuthHeader from "@/app/components/AuthHeader";
import { ButtonLink } from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { CONTACT_EMAIL } from "@/app/lib/site";
import { usePaddle } from "@/app/lib/use-paddle";

// Paddle.js reads the transaction from the address and opens its checkout by
// itself as soon as it has loaded.
const Checkout = () => {
  const [done, setDone] = useState(false);
  const { loadError, activating } = usePaddle({
    isActive: async () => true,
    onActive: () => setDone(true),
  });

  if (done || activating) {
    return (
      <>
        <AuthHeader
          title="Thank you"
          subtitle="Paddle has your payment details. Changes can take a few minutes to show in your account."
        />
        <ButtonLink href="/settings/subscription">Go to your plan</ButtonLink>
      </>
    );
  }

  return (
    <>
      <AuthHeader
        title="Your payment"
        subtitle={`The secure Paddle checkout opens on this page. If it doesn't, refresh the page or write to ${CONTACT_EMAIL}.`}
      />
      <FormMessage error={loadError} />
    </>
  );
};

const PayTransaction = ({ hasTransaction }: { hasTransaction: boolean }) => {
  if (hasTransaction) return <Checkout />;

  return (
    <>
      <AuthHeader
        title="Nothing to pay here"
        subtitle="This page opens from a payment link. You can see your plan and update your card in Settings."
      />
      <ButtonLink href="/settings/subscription">Go to your plan</ButtonLink>
    </>
  );
};

export default PayTransaction;
