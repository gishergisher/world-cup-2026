import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { ProviderNotice } from "@/components/provider-notice";
import { StandingsTable } from "@/components/standings-table";
import { getWorldCupData } from "@/lib/api/world-cup";
import { getDictionary, type Locale } from "@/lib/i18n";

export default async function StandingsPage({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  const data = await getWorldCupData();
  const hasStandings = Object.keys(data.standings).length > 0;

  return (
    <>
      <ProviderNotice locale={params.locale} />
      <PageHeading title={t.standings} />
      {hasStandings ? <StandingsTable groups={data.standings} locale={params.locale} /> : <EmptyState title={t.noMatches} />}
    </>
  );
}
