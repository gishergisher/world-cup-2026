import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-2xl font-black text-ink-900">Not found</h1>
      <p className="mt-2 text-sm font-semibold text-ink-500">The requested World Cup page is unavailable.</p>
      <Link href="/en" className="mt-5 inline-flex h-10 items-center rounded-lg bg-pitch-600 px-4 text-sm font-black text-white">
        Home
      </Link>
    </div>
  );
}
