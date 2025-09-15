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
    activate: "Activate",
    impact: "Impact & Innovation",
    "impact and innovation": "Impact & Innovation",
    "impact & innovation": "Impact & Innovation",
    "measure and review": "Measure & Review",
    "measure & review": "Measure & Review",
  };
  const key = label.toLowerCase().trim();
  const safe = map[key] ?? label;

  return (
    <span
      className={clsx(
        "pointer-events-none absolute bottom-3 right-3",
        "inline-flex items-center rounded-full border bg-secondary/50 px-2 py-0.5",
        "text-xs font-medium text-secondary-foreground",
        className
      )}
      aria-label={`Category ${safe}`}
    >
      {safe}
    </span>
  );
}
