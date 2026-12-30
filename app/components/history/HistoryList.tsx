import { ClipboardList } from "lucide-react";
import HistoryCard from "./HistoryCard";
import { ChatSummary } from "@/app/types/history";

const HistoryList = ({ solutions }: { solutions: ChatSummary[] }) => {
  if (solutions.length === 0) {
    return (
      <div className="flex items-start gap-3 border-b border-rule pb-6 text-ink">
        <ClipboardList className="mt-0.5 size-7 shrink-0" aria-hidden />
        <div>
          <p className="text-xl leading-tight font-bold tracking-[-0.035em]">
            No diagnostics yet
          </p>
          <p className="mt-1 text-base text-ink-muted">
            Your history will appear here. Start with a noise, a warning light
            or a change in how your car feels.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ul className="@container divide-y divide-rule border-b border-rule">
      {solutions.map((solution, i) => (
        <li
          key={solution.id}
          className="rise-in first:*:pt-0"
          style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
        >
          <HistoryCard chat={solution} />
        </li>
      ))}
    </ul>
  );
};

export default HistoryList;
