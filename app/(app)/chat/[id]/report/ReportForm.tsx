"use client";

import { useState, useTransition } from "react";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import { Textarea } from "@/app/components/ui/Textarea";
import { writeReportAction } from "@/app/lib/actions/shop-report";

const ReportForm = ({
  chatId,
  quote: savedQuote,
  written,
  updatesLeft,
  maxLength,
}: {
  chatId: string;
  quote: string;
  written: boolean;
  updatesLeft: number | null;
  maxLength: number;
}) => {
  const [quote, setQuote] = useState(savedQuote);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      setError((await writeReportAction(chatId, quote)).error);
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6 print:hidden"
    >
      <div>
        <label htmlFor="quote" className="text-base font-semibold text-white">
          {written ? "Got a new quote?" : "What did the shop quote you?"}
        </label>
        <p id="quote-help" className="mt-1 text-sm text-white/60">
          Type or paste each line with its price. Leave out names, phone numbers
          and addresses.
          {!written &&
            " No quote yet? Leave it empty, and add it when you have one."}
        </p>
      </div>
      <Textarea
        id="quote"
        aria-describedby="quote-help"
        rows={5}
        value={quote}
        maxLength={maxLength}
        onChange={(e) => setQuote(e.target.value)}
        placeholder={"Front brake pads $180\nLabor 1.5 h $210\nShop supplies $25"}
      />
      <Button type="submit" disabled={isPending} className="w-fit">
        {isPending
          ? "Writing your report..."
          : written
            ? "Update the report"
            : "Write my report"}
      </Button>
      {isPending && (
        <p role="status" className="text-sm text-white/60">
          This can take up to a minute.
        </p>
      )}
      <FormMessage error={error} />
      {written && updatesLeft !== null && (
        <p className="text-xs text-white/50">
          {updatesLeft} {updatesLeft === 1 ? "update" : "updates"} left.
        </p>
      )}
    </form>
  );
};

export default ReportForm;
