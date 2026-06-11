import { LiveRefresh } from "@/components/live-refresh";
import { PageHeading } from "@/components/page-heading";
import { ProviderNotice } from "@/components/provider-notice";
import { ScheduleBrowser } from "@/components/schedule-browser";
import { getDictionary, type Locale } from "@/lib/i18n";
import { appConfig } from "@/lib/config";
import { getWorldCupData } from "@/lib/api/world-cup";

export default async function SchedulePage({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  const data = await getWorldCupData();
  const hasLive = data.matches.some((match) => match.status === "live");

  return (
    <>
      <LiveRefresh enabled={hasLive} intervalMs={appConfig.liveRefreshMs} />
      <ProviderNotice locale={params.locale} />
      <PageHeading title={t.schedule} description={hasLive ? t.liveNotice : undefined} />
      <ScheduleBrowser matches={data.matches} locale={params.locale} />
    </>
  );
}
