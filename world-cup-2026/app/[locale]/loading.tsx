export default function Loading() {
  return (
    <div className="grid gap-4">
      <div className="h-9 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-36 animate-pulse rounded-xl bg-white shadow-sm" />
        ))}
      </div>
    </div>
  );
}
