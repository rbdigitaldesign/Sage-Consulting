"use client";

import clsx from "clsx";

export function CategoryBadge({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  // normalize labels just in case upstream varies
  const map: Record<string, string> = {
    strategy: "Strategy",
    execution: "Execution",
    activate: "Execution",
    "impact and innovation": "Impact & Innovation",
    "impact & innovation": "Impact & Innovation",
    impact: "Impact & Innovation",
    "measure and review": "Measure & Review",
    "measure & review": "Measure & Review",
  };
  const key = label.toLowerCase().trim();
  const safe = map[key] ?? label;

  return (
    <span
      className={clsx(
        // place it at the top-left; pointer-events-none so it never blocks clicks
        "pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4",
        // pill styling
        "inline-flex items-center rounded-full border border-emerald-900/15 bg-emerald-900/8 px-2.5 py-1",
        "text-[11px] font-medium tracking-wide text-primary",
        className
      )}
      aria-label={`Category ${safe}`}
    >
      {safe}
    </span>
  );
}