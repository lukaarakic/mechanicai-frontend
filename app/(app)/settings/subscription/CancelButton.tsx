"use client";

import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { cancelSubscriptionAction } from "@/app/lib/actions/settings/subscription/cancel-subscription";
import { useState, useTransition } from "react";

const CancelButton = () => {
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCancel = () => {
    setError(null);
    startTransition(async () => {
      const result = await cancelSubscriptionAction();
      if (result.error) setError(result.error);
      setConfirm(false);
    });
  };

  return (
    <div className="flex flex-col items-start gap-4">
      {confirm ? (
        <div className="flex w-full flex-wrap gap-3 border-t border-rule pt-4">
          <Button
            variant="destructive"
            className="px-4"
            onClick={handleCancel}
            disabled={isPending}
          >
            {isPending ? "Cancelling..." : "Yes, cancel"}
          </Button>
          <Button
            variant="outline"
            className="px-4"
            onClick={() => setConfirm(false)}
            disabled={isPending}
          >
            Keep Pro
          </Button>
        </div>
      ) : (
        <Button
          variant="destructive"
          className="border-ink bg-paper text-ink hover:border-error hover:bg-error hover:text-paper"
          onClick={() => setConfirm(true)}
        >
          Cancel plan
        </Button>
      )}
      <FormMessage error={error} className="mt-0" />
    </div>
  );
};

export default CancelButton;
