"use client";

import * as React from "react";
import { useReducedMotion, motion } from "framer-motion";
import clsx from "clsx";

/**
 * Props expected by your existing ServiceCard.
 * Keep/extend to match your codebase.
 */
type ServiceCardProps = {
  id: string; // unique id per card
  title: string; // service name
  summary?: string; // short description (back face content)
  icon?: React.ReactNode; // decorative icon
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

  // toggle handlers
  const onToggle = () => setExpanded((v) => !v);
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    // Enter/Space toggles; Esc collapses
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setExpanded((v) => !v);
    } else if (e.key === "Escape") {
      setExpanded(false);
    }
  };

  // close if user clicks outside any card (global listener already exists in your app; keep if present)
  React.useEffect(() => {
    const closeOnOutside = (evt: MouseEvent) => {
      const btn = document.getElementById(`svc-btn-${id}`);
      if (btn && !btn.contains(evt.target as Node)) setExpanded(false);
    };
    document.addEventListener("click", closeOnOutside);
    return () => document.removeEventListener("click", closeOnOutside);
  }, [id]);

  // Motion wrappers (no flip when user prefers reduced motion)
  const Front = reduce ? "div" : motion.div;
  const Back = reduce ? "div" : motion.div;
  
  const [coarse, setCoarse] = React.useState(false);
  React.useEffect(() => {
    try {
      setCoarse(window.matchMedia("(pointer: coarse)").matches);
    } catch {}
  }, []);


  return (
    <li role="listitem" className={clsx("relative", className)}>
      {/* One interactive control for the whole tile */}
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
          // Subtle motion on capable devices
          "transition-transform duration-300 ease-out motion-reduce:transition-none",
          // Desktop (hover-capable): lift & soften
          "hover:shadow-md hover:translate-y-[-2px] hover:scale-[1.01] supports-[hover:hover]:cursor-pointer",
          // Keyboard focus: same lift so non-mouse users get the cue
          "focus-visible:shadow-md focus-visible:translate-y-[-2px] focus-visible:scale-[1.01]",
          // Press feedback (touch + mouse)
          "active:scale-[0.99]",
          // One-time pop hint on mobile (defined in CSS below)
          coarse && "mobile-tap-hint"
        )}
      >
        {/* Card stage container with optional flip */}
        <div
          className={clsx(
            "relative h-full w-full",
            !reduce && "preserve-3d transition-[transform] duration-500 ease-out",
            !reduce && expanded && "[transform:rotateY(180deg)]"
          )}
        >
          {/* FRONT (visible state) */}
          <Front
            className={clsx(
              "absolute inset-0 grid grid-rows-[64px_auto_1fr] items-start justify-items-center rounded-2xl bg-card p-1",
              !reduce && "backface-hidden"
            )}
            aria-hidden={expanded} // hide visually/semantically when expanded
          >
            {/* Icon row - decorative */}
            <div className="row-start-1 grid place-items-center">
              {icon ? (
                <span aria-hidden="true" className="grid place-items-center">
                  <span className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center">
                    {/* Ensure the icon does not announce */}
                    <span aria-hidden="true">{icon}</span>
                  </span>
                </span>
              ) : (
                <span aria-hidden="true" className="h-12" />
              )}
            </div>

            {/* Title */}
            <h3 className="row-start-2 mt-3 text-center font-headline text-lg sm:text-xl leading-snug tracking-tight text-foreground">
              {title}
            </h3>

            {/* Category badge (decorative; not part of accessible name) */}
            {category && (
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                {category}
              </span>
            )}

            {/* Hidden hint for SR users */}
            <span id={`${panelId}-hint`} className="sr-only">
              Press Enter or Space to show more details about {title}. Press Escape to collapse.
            </span>
          </Front>

          {/* BACK (details state) */}
          <Back
            id={panelId}
            className={clsx(
              "absolute inset-0 rounded-2xl bg-card p-1",
              !reduce && "rotate-y-180 backface-hidden"
            )}
            // For reduced-motion, we control visibility via hidden/aria-hidden below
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
