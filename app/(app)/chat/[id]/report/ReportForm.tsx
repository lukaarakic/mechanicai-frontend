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
      className="section-rule flex min-w-0 flex-col gap-4 pt-6 print:hidden"
    >
      <div>
        <label
          htmlFor="quote"
          className="section-heading block text-[clamp(1.75rem,5cqw,2.25rem)]"
        >
          {written ? "Got a new quote?" : "What did the shop quote you?"}
        </label>
        <p id="quote-help" className="mt-3 max-w-prose text-base text-ink-muted">
          Type or paste each line with its price. Leave out names, phone numbers
          and addresses.
          {!written &&
            " No quote yet? Leave it empty, and add it when you have one."}
        </p>
      </div>
      <Textarea
        className="min-h-48"
        id="quote"
        aria-describedby="quote-help"
        rows={5}
        value={quote}
        maxLength={maxLength}
        onChange={(e) => setQuote(e.target.value)}
        placeholder={"Front brake pads $180\nLabor 1.5 h $210\nShop supplies $25"}
      />
      <Button type="submit" disabled={isPending} className="w-full sm:w-fit">
        {isPending
          ? "Writing your report..."
          : written
            ? "Update the report"
            : "Write my report"}
      </Button>
      {isPending && (
        <p role="status" className="text-base font-medium text-ink-muted">
          This can take up to a minute.
        </p>
      )}
      <FormMessage error={error} />
      {written && updatesLeft !== null && (
        <p className="text-base text-ink-muted">
          {updatesLeft} {updatesLeft === 1 ? "update" : "updates"} left.
        </p>
      )}
    </form>
  );
};

export default ReportForm;
