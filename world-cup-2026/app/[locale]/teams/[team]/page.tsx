import { notFound } from "next/navigation";
import { ProviderNotice } from "@/components/provider-notice";
import { TeamSummary } from "@/components/team-summary";
import { getWorldCupData } from "@/lib/api/world-cup";
import { type Locale } from "@/lib/i18n";

export default async function TeamPage({ params }: { params: { locale: Locale; team: string } }) {
  const id = Number(params.team.split("-")[0]);
  if (!Number.isFinite(id)) notFound();

  const data = await getWorldCupData();
  const team = data.teams.find((item) => item.id === id);
  if (!team) notFound();

  const matches = data.matches.filter((match) => match.homeTeam.id === id || match.awayTeam.id === id);

  return (
    <>
      <ProviderNotice locale={params.locale} />
      <TeamSummary team={team} matches={matches} locale={params.locale} />
    </>
  );
}
