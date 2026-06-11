"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function LiveRefresh({ enabled, intervalMs }: { enabled: boolean; intervalMs: number }) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled) return undefined;
    const id = window.setInterval(() => router.refresh(), intervalMs);
    return () => window.clearInterval(id);
  }, [enabled, intervalMs, router]);

  return null;
}
