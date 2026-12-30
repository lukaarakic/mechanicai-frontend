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

const HistoryCard = ({
  chat,
  showCar = true,
}: {
  chat: ChatSummary;
  showCar?: boolean;
}) => {
  const { id, title, created_at, category, car, drive_safety } = chat;

  return (
    <Link
      href={`/chat/${id}`}
      className="group grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 wrap-anywhere text-ink @xl:grid-cols-[minmax(0,1fr)_auto_5.25rem] @xl:gap-x-4"
    >
      <div>
        <p className="text-xl leading-tight font-bold tracking-[-0.035em] group-hover:underline group-hover:underline-offset-4">
          {title ?? "Diagnostic session"}
        </p>
        {showCar && (
          <p className="mt-1 text-base leading-snug text-ink-muted">
            {car ? `${car.year} ${car.make} ${car.model}` : "Vehicle removed"}
          </p>
        )}
      </div>
      <div className="col-start-1 flex flex-wrap items-center gap-x-2 text-sm text-ink-muted @xl:col-start-2 @xl:row-start-1 @xl:flex-col @xl:items-end @xl:text-base">
        {showCar && category && isValidCategory(category) && (
          <>
            <span className="font-medium text-ink">
              {categoryLabels[category]}
            </span>
            <span aria-hidden className="@xl:hidden">
              ·
            </span>
          </>
        )}
        <time dateTime={created_at}>{getDateLabel(created_at)}</time>
      </div>
      <SafetyTag safety={drive_safety} />
    </Link>
  );
};

export default HistoryCard;
