"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { MatchCard } from "@/components/match-card";
import { EmptyState } from "@/components/empty-state";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Match, MatchStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = "all" | MatchStatus | "group" | "knockout";

export function ScheduleBrowser({ matches, locale }: { matches: Match[]; locale: Locale }) {
  const t = getDictionary(locale);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return matches.filter((match) => {
      const haystack = [match.homeTeam.name, match.awayTeam.name, match.round, match.venue, match.city]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = normalized.length === 0 || haystack.includes(normalized);
      const matchesFilter =
        filter === "all" ||
        match.status === filter ||
        (filter === "group" && Boolean(match.group)) ||
        (filter === "knockout" && !match.group);

      return matchesQuery && matchesFilter;
    });
  }, [filter, matches, query]);

  const filters: Array<{ value: Filter; label: string }> = [
    { value: "all", label: t.all },
    { value: "live", label: t.live },
    { value: "scheduled", label: t.upcoming },
    { value: "finished", label: t.finished },
    { value: "group", label: t.group },
    { value: "knockout", label: t.knockout }
  ];

  return (
    <div>
      <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <label className="relative block">
          <MagnifyingGlassIcon className="pointer-events-none absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pe-4 ps-10 text-sm font-semibold text-ink-900 outline-none ring-pitch-100 transition placeholder:text-ink-500 focus:border-pitch-600 focus:ring-4"
          />
        </label>
        <div className="flex gap-2 overflow-x-auto rounded-xl bg-slate-100 p-1">
          {filters.map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={cn(
                "h-10 shrink-0 rounded-lg px-3 text-sm font-black text-ink-700 transition",
                filter === item.value ? "bg-white text-pitch-700 shadow-sm" : "hover:bg-white/60"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={t.noMatches} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((match) => (
            <MatchCard key={match.id} match={match} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
