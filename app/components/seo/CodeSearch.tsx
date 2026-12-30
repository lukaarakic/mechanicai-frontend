"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

type Item = { code: string; title: string };

const MAX_RESULTS = 8;

// The free OBD2 lookup: filters the code list in the browser as you type and
// opens the code's page on Enter.
const CodeSearch = ({ items }: { items: Item[] }) => {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState("");

  const q = query.trim().toUpperCase();
  const results = q
    ? items
        .filter((item) => item.code.includes(q) || item.title.toUpperCase().includes(q))
        .sort((a, b) => Number(b.code.startsWith(q)) - Number(a.code.startsWith(q)))
        .slice(0, MAX_RESULTS)
    : [];
  const unknownCode = /^[PBCU][0-9A-F]{4}$/.test(q) && !items.some((item) => item.code === q);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[0]) router.push(`/codes/${results[0].code.toLowerCase()}`);
        }}
        className="relative"
      >
        <label htmlFor={id} className="sr-only">
          Enter an OBD2 code
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-muted"
          aria-hidden
        />
        <input
          id={id}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter a code, e.g. P0420"
          autoComplete="off"
          spellCheck={false}
          className="form-control block py-4 pl-12 font-semibold placeholder:font-normal md:text-lg"
        />
      </form>

      {results.length > 0 && (
        <ul className="mt-3 divide-y divide-rule rounded-sm border-2 border-ink bg-paper text-ink">
          {results.map((item) => (
            <li key={item.code}>
              <Link
                href={`/codes/${item.code.toLowerCase()}`}
                className="index-link px-4 focus-visible:-outline-offset-4"
              >
                <span className="w-[4em] shrink-0 text-xl font-bold tabular-nums">
                  {item.code}
                </span>
                <span className="flex-1 text-base font-normal">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {q && results.length === 0 && (
        <p className="mt-3 text-base font-medium">
          {unknownCode
            ? `We don't have a guide for ${q} yet. It may be specific to your car's make. Describe it below and DashClue will look into it for your car.`
            : "No matching codes. Try the full code, e.g. P0300."}
        </p>
      )}
    </div>
  );
};

export default CodeSearch;
