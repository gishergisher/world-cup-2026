import Image from "next/image";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Match, Team } from "@/lib/types";
import { MatchCard } from "@/components/match-card";

export function TeamSummary({ team, matches, locale }: { team: Team; matches: Match[]; locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-xl bg-slate-100">
            {team.logo ? <Image src={team.logo} alt="" width={58} height={58} className="h-14 w-14 object-contain" /> : null}
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-black text-ink-900">{team.name}</h1>
            <p className="text-sm font-bold text-ink-500">{team.code ?? team.country}</p>
          </div>
        </div>
        <dl className="mt-6 grid gap-3 text-sm">
          <Info label={t.country} value={team.country} />
          <Info label={t.founded} value={team.founded?.toString()} />
          <Info label={t.venue} value={team.venue} />
        </dl>
      </aside>

      <section>
        <h2 className="mb-3 text-lg font-black text-ink-900">{t.schedule}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
      <dt className="font-bold text-ink-500">{label}</dt>
      <dd className="text-end font-black text-ink-900">{value ?? "-"}</dd>
    </div>
  );
}
