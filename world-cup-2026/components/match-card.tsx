import Link from "next/link";
import { format } from "date-fns";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Match } from "@/lib/types";
import { formatScore } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export function MatchCard({ match, locale }: { match: Match; locale: Locale }) {
  const t = getDictionary(locale);
  const labels = {
    scheduled: t.upcoming,
    live: t.live,
    finished: t.finished,
    postponed: "Postponed",
    cancelled: "Cancelled"
  };

  return (
    <Link
      href={`/${locale}/matches/${match.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-pitch-100 hover:shadow-soft"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-normal text-ink-500">{match.round}</p>
          <p className="text-sm font-semibold text-ink-900">{format(new Date(match.utcDate), "EEE, d MMM HH:mm")}</p>
        </div>
        <StatusBadge status={match.status} label={labels[match.status]} />
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamName name={match.homeTeam.name} />
        <div className="rounded-lg bg-slate-100 px-3 py-2 text-center text-base font-black text-ink-900">
          {formatScore(match.homeGoals, match.awayGoals)}
        </div>
        <TeamName name={match.awayTeam.name} align="end" />
      </div>

      {match.venue ? (
        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-ink-500">
          <MapPinIcon className="h-4 w-4" />
          <span className="truncate">{[match.venue, match.city].filter(Boolean).join(", ")}</span>
        </div>
      ) : null}
    </Link>
  );
}

function TeamName({ name, align = "start" }: { name: string; align?: "start" | "end" }) {
  return (
    <div className={align === "end" ? "min-w-0 text-end" : "min-w-0"}>
      <p className="truncate text-sm font-black text-ink-900 sm:text-base">{name}</p>
    </div>
  );
}
