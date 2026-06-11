import Link from "next/link";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import { getDictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "", key: "schedule" },
  { href: "standings", key: "standings" },
  { href: "bracket", key: "bracket" },
  { href: "teams", key: "teams" }
] as const;

export function AppShell({
  locale,
  children
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale);
  const altLocale = locale === "en" ? "he" : "en";

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/88 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href={`/${locale}`} className="flex min-w-0 items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-pitch-600 font-bold text-white shadow-soft">
              26
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-ink-900">{t.appName}</p>
              <p className="truncate text-xs font-medium text-ink-500">FIFA World Cup</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-xl bg-slate-100 p-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}/${item.href}`}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition hover:bg-white hover:text-ink-900"
              >
                {t[item.key]}
              </Link>
            ))}
          </nav>

          <Link
            href={`/${altLocale}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-ink-700 shadow-sm transition hover:border-pitch-100 hover:text-pitch-700"
          >
            <GlobeAltIcon className="h-5 w-5" />
            {altLocale.toUpperCase()}
          </Link>
        </div>

        <nav className="mx-auto grid max-w-7xl grid-cols-4 gap-1 px-4 pb-3 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={`/${locale}/${item.href}`}
              className={cn(
                "rounded-lg bg-slate-100 px-2 py-2 text-center text-xs font-bold text-ink-700",
                "transition hover:bg-pitch-50 hover:text-pitch-700"
              )}
            >
              {t[item.key]}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:py-8">{children}</main>
    </div>
  );
}
