import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { getDirection, isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;

  return (
    <div lang={locale} dir={getDirection(locale)}>
      <AppShell locale={locale}>{children}</AppShell>
    </div>
  );
}
