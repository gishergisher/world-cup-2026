import Image from "next/image";
import { format } from "date-fns";
import { StatusBadge } from "@/components/status-badge";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { MatchDetail as MatchDetailType } from "@/lib/types";
import { formatScore } from "@/lib/utils";

export function MatchDetail({ match, locale }: { match: MatchDetailType; locale: Locale }) {
  const t = getDictionary(locale);
  const labels = {
    scheduled: t.upcoming,
    live: t.live,
    finished: t.finished,
    postponed: "Postponed",
    cancelled: "Cancelled"
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-normal text-ink-500">{match.round}</p>
            <h1 className="mt-1 text-xl font-black text-ink-900">{format(new Date(match.utcDate), "EEEE, d MMMM yyyy HH:mm")}</h1>
          </div>
          <StatusBadge status={match.status} label={labels[match.status]} />
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-xl bg-slate-50 p-4">
          <TeamBlock name={match.homeTeam.name} logo={match.homeTeam.logo} />
          <div className="rounded-xl bg-white px-4 py-3 text-center text-2xl font-black text-ink-900 shadow-sm">
            {formatScore(match.homeGoals, match.awayGoals)}
          </div>
          <TeamBlock name={match.awayTeam.name} logo={match.awayTeam.logo} align="end" />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Info label={t.venue} value={[match.venue, match.city].filter(Boolean).join(", ")} />
          <Info label={t.referee} value={match.referee} />
        </div>
      </section>

      <aside className="grid gap-5">
        <Panel title="Events">
          {match.events.length === 0 ? <p className="text-sm font-semibold text-ink-500">-</p> : null}
          {match.events.map((event, index) => (
            <div key={`${event.minute}-${event.player}-${index}`} className="flex gap-3 border-b border-slate-100 py-2 last:border-0">
              <span className="w-10 shrink-0 text-sm font-black text-pitch-700">{event.minute}'</span>
              <div className="min-w-0 text-sm">
                <p className="font-black text-ink-900">{event.player ?? event.type}</p>
                <p className="truncate font-semibold text-ink-500">{event.team.name} · {event.detail}</p>
              </div>
            </div>
          ))}
        </Panel>

        <Panel title="Statistics">
          {match.statistics.flatMap((teamStats) =>
            teamStats.stats.slice(0, 8).map((stat) => (
              <div key={`${teamStats.team.id}-${stat.label}`} className="flex justify-between gap-3 border-b border-slate-100 py-2 text-sm last:border-0">
                <span className="font-semibold text-ink-500">{stat.label}</span>
                <span className="font-black text-ink-900">{stat.value ?? "-"}</span>
              </div>
            ))
          )}
        </Panel>
      </aside>
    </div>
  );
}

function TeamBlock({ name, logo, align = "start" }: { name: string; logo?: string; align?: "start" | "end" }) {
  return (
    <div className={align === "end" ? "text-end" : ""}>
      <div className={align === "end" ? "ms-auto grid h-14 w-14 place-items-center rounded-xl bg-white" : "grid h-14 w-14 place-items-center rounded-xl bg-white"}>
        {logo ? <Image src={logo} alt="" width={40} height={40} className="h-10 w-10 object-contain" /> : null}
      </div>
      <p className="mt-2 truncate text-sm font-black text-ink-900 sm:text-base">{name}</p>
    </div>
  );
}

function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2">
      <p className="text-xs font-bold text-ink-500">{label}</p>
      <p className="mt-0.5 text-sm font-black text-ink-900">{value || "-"}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-base font-black text-ink-900">{title}</h2>
      {children}
    </section>
  );
}
