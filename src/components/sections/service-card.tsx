"use client";

import * as React from "react";
import { useReducedMotion, motion } from "framer-motion";
import clsx from "clsx";

type ServiceCardProps = {
  id: string;
  title: string;
  summary?: string;
  icon?: React.ReactNode;
  category?: "Strategy" | "Execution" | "Impact & Innovation" | "Measure & Review";
  className?: string;
};

export function ServiceCard({
  id,
  title,
  summary,
  icon,
  category,
  className,
}: ServiceCardProps) {
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = React.useState(false);
  const [coarse, setCoarse] = React.useState(false);
  const panelId = `svc-panel-${id}`;

  React.useEffect(() => {
    try { setCoarse(window.matchMedia("(pointer: coarse)").matches); } catch {}
  }, []);

  // close card when clicking anywhere outside the button
  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const btn = document.getElementById(`svc-btn-${id}`);
      if (btn && !btn.contains(e.target as Node)) setExpanded(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [id]);

  const onToggle = () => setExpanded(v => !v);
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); }
    if (e.key === "Escape") setExpanded(false);
  };

  const Front = reduce ? "div" : motion.div;
  const Back  = reduce ? "div" : motion.div;

  return (
    <li role="listitem" className={clsx("relative", className)}>
      <button
        id={`svc-btn-${id}`}
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        aria-describedby={`${panelId}-hint`}
        onClick={onToggle}
        onKeyDown={onKeyDown}
        className={clsx(
          "svc-card group relative grid w-full rounded-2xl bg-card p-6 text-left shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          // maintain consistent height so icons/titles align across rows
          "min-h-[220px] sm:min-h-[236px]",
          // hover/press animation (kept subtle)
          "transition-transform duration-300 ease-out motion-reduce:transition-none",
          "hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.01]",
          "focus-visible:shadow-md focus-visible:-translate-y-0.5 focus-visible:scale-[1.01]",
          "active:scale-[0.99]",
          coarse && "mobile-tap-hint"
        )}
      >
        <div
          className={clsx(
            "relative h-full w-full",
            !reduce && "preserve-3d transition-[transform] duration-500 ease-out",
            !reduce && expanded && "[transform:rotateY(180deg)]"
          )}
        >
          {/* FRONT — original look: icon → title → badge */}
          <Front
            className={clsx(
              // three rows: icon row fixed, title, flexible spacer
              "absolute inset-0 grid grid-rows-[64px_auto_1fr] justify-items-center items-start rounded-2xl bg-card px-2",
              !reduce && "backface-hidden"
            )}
            aria-hidden={expanded}
          >
            {/* Icon (decorative) — fixed row height to align across grid */}
            <div className="row-start-1 mt-1 grid h-16 place-items-center">
              {icon ? (
                <span aria-hidden="true" className="grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
                    <span aria-hidden="true">{icon}</span>
                  </span>
                </span>
              ) : (
                <span aria-hidden="true" className="h-14" />
              )}
            </div>

            {/* Service title (centered, no duplicate headings anywhere) */}
            <h3 className="row-start-2 mt-3 text-center font-headline text-xl sm:text-2xl leading-tight tracking-tight text-foreground">
              {title}
            </h3>

            {/* Category badge (bottom-right; always visible) */}
            {category && (
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {category}
              </span>
            )}

            <span id={`${panelId}-hint`} className="sr-only">
              Press Enter or Space to show more about {title}. Press Escape to collapse.
            </span>
          </Front>

          {/* BACK — details only (title shown once here) */}
          <Back
            id={panelId}
            className={clsx(
              "absolute inset-0 rounded-2xl bg-card p-5 text-foreground",
              !reduce && "rotate-y-180 backface-hidden"
            )}
            aria-hidden={!expanded}
            hidden={reduce ? !expanded : false}
          >
            <h4 className="font-headline text-lg md:text-xl">{title}</h4>
            {summary && (
              <p className="mt-2 text-sm md:text-base text-muted-foreground">{summary}</p>
            )}
            <p className="sr-only">Press Escape to collapse this panel.</p>
          </Back>
        </div>
      </button>
    </li>
  );
}