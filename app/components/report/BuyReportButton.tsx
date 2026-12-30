"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import {
  checkoutReportAction,
  confirmReportAction,
} from "@/app/lib/actions/shop-report";
import { CONTACT_EMAIL, REPORT_PRICE } from "@/app/lib/site";
import { usePaddle } from "@/app/lib/use-paddle";

const BuyReportButton = ({ chatId }: { chatId: string }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // The offer is also on the report page itself, once the 30 days are over.
  const openReport = () => {
    const report = `/chat/${chatId}/report`;
    if (pathname === report) router.refresh();
    else router.push(report);
  };
  const { ready, open, loadError, activating, delayed } = usePaddle({
    isActive: () => confirmReportAction(chatId),
    onActive: openReport,
  });

  const handleClick = () => {
    setError(null);
    startTransition(async () => {
      const result = await checkoutReportAction(chatId);
      if (result.error !== null) {
        setError(result.error);
      } else if (result.transactionId) {
        open({ transactionId: result.transactionId });
      } else {
        openReport();
      }
    });
  };

  // No button here, so nobody pays again while waiting.
  if (delayed) {
    return (
      <p
        role="status"
        className="rounded-sm border-2 border-ink bg-paper p-4 font-medium wrap-anywhere text-ink"
      >
        Thanks, your payment went through. Your report is taking longer than
        usual to unlock. Refresh this page in a few minutes, and if it is still
        locked, write to {CONTACT_EMAIL}.
      </p>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Button
        className="w-full @lg:w-fit"
        onClick={handleClick}
        disabled={!ready || isPending || activating}
      >
        {activating
          ? "Unlocking your report..."
          : isPending
            ? "Opening checkout..."
            : `Get the Shop Report for ${REPORT_PRICE}`}
      </Button>
      <FormMessage error={error ?? loadError} />
    </div>
  );
};

export default BuyReportButton;
