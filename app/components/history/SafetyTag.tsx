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
      className={cn("rounded-sm px-2.5 py-1 text-base font-bold", className)}
    >
      {label}
      <span className="sr-only"> (is it safe to drive)</span>
    </span>
  );
};

export default SafetyTag;
