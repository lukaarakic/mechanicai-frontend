import { ClipboardList } from "lucide-react";
import HistoryCard from "./HistoryCard";
import { ChatSummary } from "@/app/types/history";

const HistoryList = ({ solutions }: { solutions: ChatSummary[] }) => {
  if (solutions.length === 0) {
    return (
      <div className="flex items-center gap-4 border-y border-rule py-6 text-ink sm:py-8">
        <ClipboardList className="size-8 shrink-0 text-accent" aria-hidden />
        <div>
          <p className="text-lg font-bold tracking-tight">No diagnostics yet</p>
          <p className="mt-1 text-sm text-ink-muted">
            Your history will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {solutions.map((solution) => (
        <li key={solution.id}>
          <HistoryCard chat={solution} />
        </li>
      ))}
    </ul>
  );
};

export default HistoryList;
