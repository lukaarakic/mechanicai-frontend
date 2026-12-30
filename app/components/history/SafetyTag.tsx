import { cn } from "@/app/lib/cn";
import type { Diagnosis } from "@/app/types/chat";

const TAGS: Record<
  Diagnosis["drive_safety"],
  { label: string; className: string }
> = {
  safe: { label: "Safe", className: "bg-success-bg text-success" },
  caution: { label: "Caution", className: "bg-warning-bg text-warning" },
  stop: { label: "Stop", className: "bg-error text-paper" },
};

// The drive-safety verdict in a list. Nothing while there is no diagnosis.
const SafetyTag = ({
  safety,
}: {
  safety?: Diagnosis["drive_safety"] | null;
}) => {
  if (!safety) return null;
  const { label, className } = TAGS[safety];

  return (
    <span
      className={cn(
        "col-start-2 row-span-2 row-start-1 justify-self-end rounded-sm px-2.5 py-1 text-sm leading-snug font-bold @xl:col-start-3 @xl:row-span-1 @xl:w-full @xl:text-center @xl:text-base",
        className,
      )}
    >
      {label}
      <span className="sr-only"> (is it safe to drive)</span>
    </span>
  );
};

export default SafetyTag;
