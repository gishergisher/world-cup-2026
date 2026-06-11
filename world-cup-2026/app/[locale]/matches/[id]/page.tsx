import { notFound } from "next/navigation";
import { LiveRefresh } from "@/components/live-refresh";
import { MatchDetail } from "@/components/match-detail";
import { ProviderNotice } from "@/components/provider-notice";
import { appConfig } from "@/lib/config";
import { getWorldCupMatchDetail } from "@/lib/api/world-cup";
import { type Locale } from "@/lib/i18n";

export default async function MatchPage({ params }: { params: { locale: Locale; id: string } }) {
  const match = await getWorldCupMatchDetail(params.id);
  if (!match) notFound();

  return (
    <>
      <LiveRefresh enabled={match.status === "live"} intervalMs={appConfig.liveRefreshMs} />
      <ProviderNotice locale={params.locale} />
      <MatchDetail match={match} locale={params.locale} />
    </>
  );
}
