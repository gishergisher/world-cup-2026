"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border border-red-100 bg-red-50 p-5 text-red-900">
      <h1 className="text-lg font-black">Unable to load World Cup data</h1>
      <p className="mt-1 text-sm font-semibold">{error.message}</p>
      <button
        onClick={reset}
        className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-red-700 px-3 text-sm font-black text-white transition hover:bg-red-800"
      >
        <ArrowPathIcon className="h-5 w-5" />
        Retry
      </button>
    </div>
  );
}
