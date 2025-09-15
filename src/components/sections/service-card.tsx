
"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

type Category = "Strategy" | "Execution" | "Impact & Innovation" | "Measure & Review";

export type ServiceCardProps = {
  id: string;                  // unique id
  title: string;               // service name (front & expanded header)
  summary?: string;            // short descriptive copy (expanded)
  icon?: React.ReactNode;      // decorative icon (lucide/react)
  category?: Category;         // badge text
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
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  const contentId = `svc-content-${id}`;

  // Close if user clicks outside any card
  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const el = document.getElementById(`svc-card-${id}`);
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [id]);

  // Keyboard support
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
    }
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <li role="listitem" className={clsx("relative", className)}>
      <div
        id={`svc-card-${id}`}
        className={clsx(
          "relative rounded-2xl bg-card shadow-sm ring-1 ring-black/5",
          "transition-shadow hover:shadow-md focus-within:shadow-md"
        )}
      >
        {/* Persistent category badge (not animated) */}
        {category && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
          >
            {category}
          </span>
        )}

        {/* The clickable surface */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={onKeyDown}
          className={clsx(
            "group grid w-full grid-rows-[64px_auto] items-start rounded-2xl p-6 text-left",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "transition-transform duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0"
          )}
        >
          {/* Icon row (consistent sizing & alignment) */}
          <div className="grid place-items-center">
            {icon ? (
              <span
                aria-hidden="true"
                className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground"
              >
                {/* Ensure any SVG is decorative */}
                <span aria-hidden="true" className="[&>svg]:h-6 [&>svg]:w-6">
                  {icon}
                </span>
              </span>
            ) : (
              <span aria-hidden="true" className="h-14" />
            )}
          </div>

          {/* Title */}
          <h3 className="mt-3 text-center font-headline text-xl leading-snug tracking-tight text-foreground">
            {title}
          </h3>

          {/* Invisible helper for SR users */}
          <span className="sr-only">
            Press Enter or Space to {open ? "collapse" : "expand"} details for {title}.
          </span>
        </button>

        {/* Smooth expand/collapse (no flip). Keeps badge outside of animation. */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={contentId}
              role="region"
              aria-label={`${title} details`}
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={reduce ? {} : { height: "auto", opacity: 1 }}
              exit={reduce ? {} : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 pt-0">
                  <p className="text-balance text-sm leading-relaxed text-muted-foreground text-center">
                    {summary}
                  </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
