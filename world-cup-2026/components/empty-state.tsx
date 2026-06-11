export function EmptyState({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white/70 px-5 py-10 text-center">
      <p className="text-base font-black text-ink-900">{title}</p>
      {detail ? <p className="mx-auto mt-2 max-w-md text-sm font-medium text-ink-500">{detail}</p> : null}
    </div>
  );
}
