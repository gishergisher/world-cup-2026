import type { MatchStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const tone: Record<MatchStatus, string> = {
  live: "bg-red-50 text-red-700 ring-red-100",
  finished: "bg-slate-100 text-slate-700 ring-slate-200",
  scheduled: "bg-pitch-50 text-pitch-700 ring-pitch-100",
  postponed: "bg-amber-50 text-amber-700 ring-amber-100",
  cancelled: "bg-zinc-100 text-zinc-700 ring-zinc-200"
};

export function StatusBadge({ status, label }: { status: MatchStatus; label: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1", tone[status])}>
      {label}
    </span>
  );
}
