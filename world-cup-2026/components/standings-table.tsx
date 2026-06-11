import Image from "next/image";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { StandingRow } from "@/lib/types";

export function StandingsTable({ groups, locale }: { groups: Record<string, StandingRow[]>; locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {Object.entries(groups).map(([group, rows]) => (
        <section key={group} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-3">
            <h2 className="text-base font-black text-ink-900">{group}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead className="bg-slate-50 text-xs font-black uppercase tracking-normal text-ink-500">
                <tr>
                  <th className="px-4 py-3 text-start">#</th>
                  <th className="px-4 py-3 text-start">{t.teams}</th>
                  <th className="px-3 py-3 text-center">{t.played}</th>
                  <th className="px-3 py-3 text-center">{t.won}</th>
                  <th className="px-3 py-3 text-center">{t.draw}</th>
                  <th className="px-3 py-3 text-center">{t.lost}</th>
                  <th className="px-3 py-3 text-center">{t.goalDiff}</th>
                  <th className="px-3 py-3 text-center">{t.points}</th>
                  <th className="px-4 py-3 text-center">{t.form}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.team.id} className="text-ink-700">
                    <td className="px-4 py-3 font-black">{row.rank}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {row.team.logo ? (
                          <Image src={row.team.logo} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
                        ) : null}
                        <span className="font-bold text-ink-900">{row.team.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-center font-semibold">{row.played}</td>
                    <td className="px-3 py-3 text-center font-semibold">{row.won}</td>
                    <td className="px-3 py-3 text-center font-semibold">{row.draw}</td>
                    <td className="px-3 py-3 text-center font-semibold">{row.lost}</td>
                    <td className="px-3 py-3 text-center font-semibold">{row.goalDifference}</td>
                    <td className="px-3 py-3 text-center font-black text-ink-900">{row.points}</td>
                    <td className="px-4 py-3 text-center text-xs font-bold text-ink-500">{row.form ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
