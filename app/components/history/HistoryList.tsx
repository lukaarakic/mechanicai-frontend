import HistoryCard from "./HistoryCard";
import { ChatSummary } from "@/app/types/history";

const HistoryList = ({
  solutions,
  showCar = true,
}: {
  solutions: ChatSummary[];
  showCar?: boolean;
}) => {
  if (solutions.length === 0) {
    return (
      <div className="border-b border-rule pt-2 pb-6">
        <p className="text-xl leading-tight font-bold tracking-[-0.035em]">
          No diagnostics yet
        </p>
        <p className="mt-1 max-w-lg text-base text-ink-muted">
          Your history will appear here. Start with a noise, a warning light
          or a change in how your car feels.
        </p>
      </div>
    );
  }

  return (
    <ul className="@container divide-y divide-rule border-b border-rule">
      {solutions.map((solution, i) => (
        <li
          key={solution.id}
          className="rise-in"
          style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
        >
          <HistoryCard chat={solution} showCar={showCar} />
        </li>
      ))}
    </ul>
  );
};

export default HistoryList;
