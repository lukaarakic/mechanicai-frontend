import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  codePath,
  problemPath,
  type CodeEntry,
  type ProblemEntry,
} from "@/app/lib/seo-content";

export const CodeLinks = ({ codes }: { codes: CodeEntry[] }) => (
  <ul className="divide-y divide-rule">
    {codes.map((code) => (
      <li key={code.code}>
        <Link href={codePath(code.code)} className="index-link">
          <span className="w-[4.5em] shrink-0 text-xl font-bold tracking-[-0.04em] tabular-nums sm:text-2xl">
            {code.code}
          </span>
          <span className="flex-1 text-base font-normal sm:text-lg">{code.title}</span>
          <ArrowUpRight aria-hidden className="size-5 shrink-0" />
        </Link>
      </li>
    ))}
  </ul>
);

export const ProblemLinks = ({ problems }: { problems: ProblemEntry[] }) => (
  <ul className="divide-y divide-rule">
    {problems.map((problem) => (
      <li key={problem.slug}>
        <Link href={problemPath(problem.slug)} className="index-link sm:text-xl">
          {problem.title}
          <ArrowUpRight aria-hidden className="size-5 shrink-0" />
        </Link>
      </li>
    ))}
  </ul>
);
