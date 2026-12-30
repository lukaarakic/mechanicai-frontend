"use client";

import { useState, useTransition } from "react";
import Button from "@/app/components/ui/Button";
import FormMessage from "@/app/components/ui/FormMessage";
import {
  shareReportAction,
  unshareReportAction,
} from "@/app/lib/actions/shop-report";

const ShareReport = ({
  chatId,
  url,
}: {
  chatId: string;
  // null while sharing is off.
  url: string | null;
}) => {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const run = (action: typeof shareReportAction) => {
    setError(null);
    setCopied(false);
    startTransition(async () => {
      setError((await action(chatId)).error);
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url!);
      setCopied(true);
    } catch {
      setError("Couldn't copy the link. Select it and copy it yourself.");
    }
  };

  if (!url) {
    return (
      <>
        <Button
          variant="outline"
          onClick={() => run(shareReportAction)}
          disabled={isPending}
        >
          {isPending ? "Making a link..." : "Share"}
        </Button>
        <FormMessage error={error} className="w-full" />
      </>
    );
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-4 @2xl:grid-cols-[1fr_auto]">
      <label htmlFor="share-url" className="col-span-full text-base font-medium">
        Anyone with this link can read the report. Your name and email
        aren&apos;t on it.
      </label>
      <input
        id="share-url"
        readOnly
        value={url}
        onFocus={(e) => e.target.select()}
        className="form-control"
      />
      <div className="flex flex-col gap-4 @sm:flex-row">
        <Button onClick={copy}>{copied ? "Copied" : "Copy link"}</Button>
        <Button
          variant="outline"
          onClick={() => run(unshareReportAction)}
          disabled={isPending}
        >
          Stop sharing
        </Button>
      </div>
      <FormMessage error={error} className="col-span-full" />
    </div>
  );
};

export default ShareReport;
