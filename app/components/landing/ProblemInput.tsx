"use client";

import { usePathname, useRouter } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { savePendingProblem } from "@/app/lib/pending-problem";
import { registerHref } from "@/app/lib/signup-path";
import {
  MESSAGE_MAX_LENGTH,
  MessageContentSchema,
} from "@/app/lib/validations/chat-validation";
import Button from "../ui/Button";
import FormMessage from "../ui/FormMessage";
import { cn } from "@/app/lib/cn";

const EXAMPLES = [
  "Squealing when I brake",
  "Battery light is on",
  "Car pulls to the left",
];

// Typing the problem before signing up is the page's main conversion step:
// the text is saved and opens as the user's first diagnosis after signup.
const ProblemInput = ({
  className,
  inputId,
  defaultText = "",
}: {
  className?: string;
  inputId?: string;
  // Pre-fills the box, e.g. with the code a reference page is about.
  defaultText?: string;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const generatedId = useId();
  const id = inputId ?? generatedId;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(defaultText);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const submit = () => {
    const parsed = MessageContentSchema.safeParse(text);
    if (!parsed.success) {
      setError("Describe what's happening with your car first.");
      textareaRef.current?.focus();
      return;
    }
    setError(null);
    savePendingProblem(parsed.data);
    startTransition(() => router.push(registerHref(pathname)));
  };

  return (
    <div className={cn("min-w-0 rounded-sm bg-paper p-4 text-ink", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex flex-col"
      >
        <label htmlFor={id} className="sr-only">
          What&apos;s wrong with your car?
        </label>
        <textarea
          id={id}
          ref={textareaRef}
          value={text}
          rows={2}
          maxLength={MESSAGE_MAX_LENGTH}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Describe your car problem…"
          aria-describedby={error ? `${id}-error` : undefined}
          className="form-control min-h-28 resize-none rounded-b-none border-ink p-4 focus-visible:-outline-offset-3"
        />
        <Button
          type="submit"
          disabled={isPending}
          aria-label="Diagnose my car"
          className="min-h-14 w-full rounded-t-none text-base"
        >
          Diagnose my car
          <ArrowRight className="size-5 shrink-0" aria-hidden />
        </Button>
      </form>

      <FormMessage id={`${id}-error`} error={error} className="mt-2" />

      <div className="mt-4 flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              setText(example);
              setError(null);
              textareaRef.current?.focus();
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-sm border border-rule bg-surface px-2 text-left text-[0.8125rem] font-medium transition-colors duration-150 hover:border-accent hover:text-accent sm:text-sm"
          >
            <Plus className="size-4 shrink-0 text-accent" aria-hidden />
            {example}
          </button>
        ))}
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
        {["Free", "No card needed", "Answer in about 2 minutes"].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5">
            <Check className="size-4 shrink-0 text-ink" aria-hidden />
            {item}
          </span>
        ))}
      </p>
    </div>
  );
};

export default ProblemInput;
