"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useId, useRef, useState, useTransition } from "react";
import { ArrowRight } from "lucide-react";
import { savePendingProblem } from "@/app/lib/pending-problem";
import { startHref } from "@/app/lib/signup-path";
import {
  MESSAGE_MAX_LENGTH,
  MessageContentSchema,
} from "@/app/lib/validations/chat-validation";
import Button from "../ui/Button";
import FormMessage from "../ui/FormMessage";
import { cn } from "@/app/lib/cn";
import styles from "./Landing.module.css";

const EXAMPLES = [
  "Squealing when I brake",
  "Battery light is on",
  "Car pulls to the left",
];

// Typing the problem before signing up is the page's main conversion step:
// the text is saved and carried over to /start, which needs no account.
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
  // Keeps what was typed before hydration, which React would otherwise ignore.
  const attachTextarea = useCallback((el: HTMLTextAreaElement | null) => {
    textareaRef.current = el;
    if (el?.value) setText(el.value);
  }, []);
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
    startTransition(() => router.push(startHref(pathname, true)));
  };

  return (
    <div className={cn("min-w-0 rounded-sm bg-paper p-4 text-ink", className)}>
      <div className="min-w-0">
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
            ref={attachTextarea}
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
            placeholder={
              inputId
                ? "Grinding from the front left when I brake…"
                : "What’s wrong with your car?"
            }
            aria-describedby={error ? `${id}-error` : undefined}
            className="form-control scroll-mt-24 resize-none rounded-b-none border-b-0 p-4 focus-visible:-outline-offset-4 md:px-5 md:text-lg"
          />
          <Button
            type="submit"
            disabled={isPending}
            aria-label="Diagnose my car"
            className="relative w-full gap-1 rounded-t-none px-3"
          >
            Diagnose my car
            <ArrowRight className="size-5 shrink-0" aria-hidden />
          </Button>
        </form>

        <FormMessage id={`${id}-error`} error={error} className="mt-2" />

        <p className="mt-4 flex flex-wrap gap-x-[clamp(0.75rem,4vw,1.4rem)] gap-y-1 text-[clamp(0.875rem,4vw,1rem)] font-[550]">
          <span>Free</span>
          <span>No card needed</span>
          <span>About 2 minutes</span>
        </p>
      </div>

      <div className={`${styles.examples} mt-4 flex flex-wrap gap-2`}>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              setText(example);
              setError(null);
              textareaRef.current?.focus();
            }}
            className="min-h-11 max-w-full cursor-pointer rounded-sm border-2 border-ink bg-paper px-2 py-2 text-left text-sm leading-tight font-semibold wrap-anywhere transition-colors hover:bg-ink hover:text-paper"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProblemInput;
