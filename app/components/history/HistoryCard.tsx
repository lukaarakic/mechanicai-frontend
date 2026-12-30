import { Car, ChevronRight } from "lucide-react";
import { format, isThisYear, isToday, isYesterday } from "date-fns";
import { categoryLabels, isValidCategory } from "@/app/utils/categories";
import Link from "next/link";
import SafetyTag from "./SafetyTag";
import { ChatSummary } from "@/app/types/history";

function getDateLabel(date: string): string {
  if (isToday(date)) return format(date, "h:mm a");
  if (isYesterday(date)) return "Yesterday";
  return format(date, isThisYear(date) ? "MMM d" : "MMM d, yyyy");
}

const HistoryCard = ({ chat }: { chat: ChatSummary }) => {
  const { id, title, created_at, category, car, drive_safety } = chat;

  return (
    <Link
      href={`/chat/${id}`}
      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-5 wrap-anywhere text-ink @xl:grid-cols-[minmax(0,1fr)_auto_auto] @xl:gap-x-5"
    >
      <div>
        <p className="text-xl leading-tight font-bold tracking-[-0.035em] group-hover:underline group-hover:underline-offset-4 @xl:text-2xl">
          {title ?? "Diagnostic session"}
        </p>
        <p className="mt-1 flex items-start gap-2 text-base leading-snug text-ink-muted">
          <Car aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span className="min-w-0">
            {car ? `${car.year} ${car.make} ${car.model}` : "Vehicle removed"}
          </span>
        </p>
      </div>
      <div className="col-start-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted @xl:col-start-2 @xl:flex-col @xl:items-end @xl:text-base">
        {category && isValidCategory(category) && (
          <>
            <span className="font-medium text-ink">
              {categoryLabels[category]}
            </span>
            <span aria-hidden className="@xl:hidden">
              ·
            </span>
          </>
        )}
        <SafetyTag safety={drive_safety} />
        <time dateTime={created_at}>{getDateLabel(created_at)}</time>
      </div>
      <ChevronRight
        className="col-start-2 row-span-2 row-start-1 size-5 @xl:col-start-3 @xl:row-span-1"
        aria-hidden
      />
    </Link>
  );
};

export default HistoryCard;
