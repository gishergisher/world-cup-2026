import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { ProviderNotice } from "@/components/provider-notice";
import { TeamGrid } from "@/components/team-grid";
import { getWorldCupTeams } from "@/lib/api/world-cup";
import { getDictionary, type Locale } from "@/lib/i18n";

export default async function TeamsPage({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  const teams = await getWorldCupTeams();

  return (
    <>
      <ProviderNotice locale={params.locale} />
      <PageHeading title={t.teams} />
      {teams.length > 0 ? <TeamGrid teams={teams} locale={params.locale} /> : <EmptyState title={t.noMatches} />}
    </>
  );
}
