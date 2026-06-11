import { BracketView } from "@/components/bracket-view";
import { PageHeading } from "@/components/page-heading";
import { ProviderNotice } from "@/components/provider-notice";
import { getWorldCupMatches } from "@/lib/api/world-cup";
import { getDictionary, type Locale } from "@/lib/i18n";

export default async function BracketPage({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  const matches = await getWorldCupMatches();

  return (
    <>
      <ProviderNotice locale={params.locale} />
      <PageHeading title={t.bracket} />
      <BracketView matches={matches} locale={params.locale} />
    </>
  );
}
