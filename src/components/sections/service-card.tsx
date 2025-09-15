
"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type ServiceCardProps = {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  category: "Strategy" | "Execution" | "Impact & Innovation" | "Measure & Review";
  expandedId: string | null;
  setExpandedId: (id: string | null) => void;
};

export function ServiceCard({
  id,
  title,
  description,
  icon,
  category,
  expandedId,
  setExpandedId,
}: ServiceCardProps) {
  const isOpen = expandedId === id;
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!cardRef.current) return;
      if (!cardRef.current.contains(e.target as Node)) {
        setExpandedId(null);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [setExpandedId]);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onClick={() => setExpandedId(isOpen ? null : id)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setExpandedId(isOpen ? null : id)}
      className={cn(
        "group relative h-64 w-full cursor-pointer select-none rounded-lg outline-none",
        "[perspective:1000px]"
      )}
    >
      <div
        className={cn(
          "relative h-full w-full rounded-lg bg-card text-card-foreground shadow-sm transition-transform duration-500",
          "[transform-style:preserve-3d]",
          isOpen ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* FRONT */}
        <div
          className={cn(
            "absolute inset-0 grid grid-rows-[64px_auto_1fr] justify-items-center items-start rounded-xl bg-card p-6 text-center",
            "[backface-visibility:hidden]"
          )}
        >
          {/* Row 1: fixed-height icon row */}
          {icon ? (
            <div className="row-start-1 row-end-2 grid place-items-center">
              <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center">
                {icon}
              </div>
            </div>
          ) : (
            <div className="row-start-1 row-end-2" />
          )}

          {/* Row 2: title (keeps multi-line titles tidy) */}
          <h3 className="row-start-2 row-end-3 font-headline text-lg sm:text-xl leading-snug tracking-tight text-foreground mt-3">
            {title}
          </h3>

          {/* Row 3: free space (badge stays where you already render it) */}
          <div className="row-start-3 row-end-4 w-full" />
          
          <Badge variant="secondary" className="absolute bottom-3 right-3 rounded-full text-xs">
            {category}
          </Badge>
        </div>

        {/* BACK */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-card p-6 text-center",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]"
          )}
        >
          <p className="text-muted-foreground text-base sm:text-lg">{description}</p>
          <Badge variant="secondary" className="absolute bottom-3 right-3 rounded-full text-xs">
            {category}
          </Badge>
        </div>
      </div>
    </div>
  );
}
