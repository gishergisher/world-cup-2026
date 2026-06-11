import Image from "next/image";
import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Team } from "@/lib/types";
import { slugify } from "@/lib/utils";

export function TeamGrid({ teams, locale }: { teams: Team[]; locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {teams.map((team) => (
        <Link
          key={team.id}
          href={`/${locale}/teams/${team.id}-${slugify(team.name)}`}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-pitch-100 hover:shadow-soft"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-slate-100">
              {team.logo ? <Image src={team.logo} alt="" width={36} height={36} className="h-9 w-9 object-contain" /> : null}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-base font-black text-ink-900">{team.name}</h2>
              <p className="truncate text-xs font-bold text-ink-500">{team.country ?? t.country}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
