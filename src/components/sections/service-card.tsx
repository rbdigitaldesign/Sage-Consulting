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
  const [expanded, setExpanded] = React.useState(false);
  const reduce = useReducedMotion();
  const panelId = `svc-panel-${id}`;

  const onToggle = () => setExpanded(v => !v);
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpanded(v => !v); }
    else if (e.key === "Escape") { setExpanded(false); }
  };

  // close if clicking outside this button
  React.useEffect(() => {
    const closeOnOutside = (evt: MouseEvent) => {
      const btn = document.getElementById(`svc-btn-${id}`);
      if (btn && !btn.contains(evt.target as Node)) setExpanded(false);
    };
    document.addEventListener("click", closeOnOutside);
    return () => document.removeEventListener("click", closeOnOutside);
  }, [id]);

  // coarse-pointer check (mobile tap hint)
  const [coarse, setCoarse] = React.useState(false);
  React.useEffect(() => {
    try { setCoarse(window.matchMedia("(pointer: coarse)").matches); } catch {}
  }, []);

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
          "group relative grid h-full w-full rounded-2xl bg-card p-6 text-left shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "min-h-[11rem]",
          "transition-transform duration-300 ease-out motion-reduce:transition-none",
          // desktop hover feedback
          "hover:shadow-md hover:translate-y-[-2px] hover:scale-[1.01] hover:ring-1 hover:ring-primary/20 supports-[hover:hover]:cursor-pointer",
          // keyboard focus feedback
          "focus-visible:shadow-md focus-visible:translate-y-[-2px] focus-visible:scale-[1.01]",
          // press feedback
          "active:scale-[0.99]",
          // one-time pop hint on mobile
          coarse && "mobile-tap-hint"
        )}
      >
        {/* Stage (do the flip here). Use arbitrary properties so purge never strips them. */}
        <div
          className={clsx(
            "relative h-full w-full",
            !reduce && "transition-[transform] duration-500 ease-out preserve-3d",
            !reduce && expanded && "[transform:rotateY(180deg)]"
          )}
        >
          {/* FRONT */}
          <Front
            className={clsx(
              "absolute inset-0 grid grid-rows-[64px_auto_1fr] items-start justify-items-center rounded-2xl bg-card p-1",
              !reduce && "backface-hidden"
            )}
            aria-hidden={expanded}
          >
            <div className="row-start-1 grid place-items-center">
              {icon ? (
                <span aria-hidden="true" className="grid place-items-center">
                  <span className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center">
                    <span aria-hidden="true">{icon}</span>
                  </span>
                </span>
              ) : (
                <span aria-hidden="true" className="h-12" />
              )}
            </div>

            <h3 className="row-start-2 mt-3 text-center font-headline text-lg sm:text-xl leading-snug tracking-tight text-foreground">
              {title}
            </h3>

            {category && (
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                {category}
              </span>
            )}

            <span id={`${panelId}-hint`} className="sr-only">
              Press Enter or Space to show more details about {title}. Press Escape to collapse.
            </span>
          </Front>

          {/* BACK */}
          <Back
            id={panelId}
            className={clsx(
              "absolute inset-0 rounded-2xl bg-card p-1 rotate-y-180 backface-hidden"
            )}
            aria-hidden={!expanded}
            hidden={reduce ? !expanded : false}
          >
            <div className="h-full w-full rounded-2xl bg-card/95 p-5 text-foreground">
              <h4 className="font-headline text-lg md:text-xl">{title}</h4>
              {summary && (
                <p className="mt-2 text-sm md:text-base text-muted-foreground">
                  {summary}
                </p>
              )}
              <p className="sr-only">Press Escape to collapse this panel.</p>
            </div>
          </Back>
        </div>
      </button>
    </li>
  );
}