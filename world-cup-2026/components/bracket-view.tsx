import { MatchCard } from "@/components/match-card";
import { EmptyState } from "@/components/empty-state";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { KnockoutRound, Match } from "@/lib/types";

const roundOrder = ["Round of 32", "Round of 16", "Quarter-finals", "Semi-finals", "Final"];

export function buildKnockoutRounds(matches: Match[]): KnockoutRound[] {
  const knockout = matches.filter((match) => !match.group);
  const grouped = new Map<string, Match[]>();
  for (const match of knockout) {
    const round = match.round || "Knockout";
    grouped.set(round, [...(grouped.get(round) ?? []), match]);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => {
      const ai = roundOrder.findIndex((round) => a.includes(round));
      const bi = roundOrder.findIndex((round) => b.includes(round));
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    })
    .map(([name, roundMatches]) => ({ name, matches: roundMatches.sort((a, b) => a.timestamp - b.timestamp) }));
}

export function BracketView({ matches, locale }: { matches: Match[]; locale: Locale }) {
  const t = getDictionary(locale);
  const rounds = buildKnockoutRounds(matches);

  if (rounds.length === 0) {
    return <EmptyState title={t.noMatches} detail={locale === "he" ? "משחקי הנוקאאוט יופיעו לאחר פרסום הלוח." : "Knockout matches will appear after the schedule is published."} />;
  }

  return (
    <div className="grid gap-4 xl:grid-cols-5">
      {rounds.map((round) => (
        <section key={round.name} className="min-w-0">
          <h2 className="mb-3 rounded-lg bg-ink-900 px-3 py-2 text-sm font-black text-white">{round.name}</h2>
          <div className="grid gap-3">
            {round.matches.map((match) => (
              <MatchCard key={match.id} match={match} locale={locale} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
