import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { hasApiCredentials } from "@/lib/config";
import { getDictionary, type Locale } from "@/lib/i18n";

export function ProviderNotice({ locale }: { locale: Locale }) {
  if (hasApiCredentials()) return null;
  const t = getDictionary(locale);

  return (
    <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
      <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
      <span>{t.apiMissing}</span>
    </div>
  );
}
