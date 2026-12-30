import { Car, ChevronRight } from "lucide-react";
import { format, isThisYear, isToday, isYesterday } from "date-fns";
import { categoryLabels, isValidCategory } from "@/app/utils/categories";
import Link from "next/link";
import { ChatSummary } from "@/app/types/history";

function getDateLabel(date: string): string {
  if (isToday(date)) return format(date, "h:mm a");
  if (isYesterday(date)) return "Yesterday";
  return format(date, isThisYear(date) ? "MMM d" : "MMM d, yyyy");
}

const HistoryCard = ({ chat }: { chat: ChatSummary }) => {
  const { id, title, created_at, category, car } = chat;

  return (
    <Link
      href={`/chat/${id}`}
      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 py-5 text-ink transition-colors duration-150 hover:bg-surface sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-5 lg:py-6"
    >
      <div className="wrap-anywhere">
        <p className="text-lg leading-snug font-bold tracking-tight transition-colors duration-150 group-hover:text-accent lg:text-xl">
          {title ?? "Diagnostic session"}
        </p>
        <p className="mt-1.5 flex items-start gap-2 text-sm text-ink-muted sm:text-base">
          <Car aria-hidden className="mt-0.5 size-4 shrink-0 sm:size-5" />
          {car ? (
            <span>
              <span className="font-mono">{car.year}</span> {car.make} {car.model}
            </span>
          ) : (
            "Vehicle removed"
          )}
        </p>
      </div>
      <div className="col-start-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-muted sm:col-start-2 sm:grid sm:grid-cols-[10rem_6rem] sm:gap-x-4">
        {category && isValidCategory(category) && (
          <>
            <span className="tracking-wider uppercase">
              {categoryLabels[category]}
            </span>
            <span aria-hidden className="sm:hidden">·</span>
          </>
        )}
        <time dateTime={created_at} className="sm:col-start-2 sm:text-right">
          {getDateLabel(created_at)}
        </time>
      </div>
      <ChevronRight
        className="col-start-2 row-span-2 row-start-1 size-5 text-accent sm:col-start-3 sm:row-span-1"
        aria-hidden
      />
    </Link>
  );
};

export default HistoryCard;
