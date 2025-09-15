"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

type Category = "Strategy" | "Execution" | "Impact & Innovation" | "Measure & Review";

export type ServiceCardProps = {
  id: string;
  title: string;
  summary?: string;
  icon?: React.ReactNode;
  category?: Category;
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
  const cardId = `svc-card-${id}`;
  const contentId = `svc-content-${id}`;

  // Close if user clicks outside
  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const el = document.getElementById(cardId);
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [cardId]);

  // Keyboard support
  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const dur = 0.22;
  const frontKey = "front";
  const backKey = "back";

  return (
    <li role="listitem" className={clsx("relative", className)}>
      <div
        id={cardId}
        className={clsx(
          "relative overflow-hidden rounded-2xl bg-card ring-1 ring-black/5 shadow-sm",
          "transition-shadow hover:shadow-md focus-within:shadow-md"
        )}
      >
        {/* Persistent category badge (stays put for both states) */}
        {category && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
          >
            {category}
          </span>
        )}

        {/* One interactive surface that toggles states */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={onKeyDown}
          className={clsx(
            "relative block w-full text-left focus:outline-none",
            "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
        >
          {/* Fixed stage to prevent layout jumps; tweak min-h if ever needed */}
          <div className="relative min-h-[18rem] sm:min-h-[19rem] p-6">
            <AnimatePresence initial={false} mode="wait">
              {!open ? (
                <motion.div
                  key={frontKey}
                  initial={reduce ? {} : { opacity: 0, scale: 0.98, y: 2 }}
                  animate={reduce ? {} : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? {} : { opacity: 0, scale: 0.98, y: -2 }}
                  transition={{ duration: dur, ease: "easeOut" }}
                  className="absolute inset-0 grid grid-rows-[64px_auto_1fr] items-start justify-items-center"
                  aria-hidden={open}
                >
                  {/* Icon (decorative) */}
                  <div className="row-start-1 grid place-items-center">
                    {icon ? (
                      <span
                        aria-hidden="true"
                        className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground"
                      >
                        <span aria-hidden="true" className="[&>svg]:h-6 [&>svg]:w-6">
                          {icon}
                        </span>
                      </span>
                    ) : (
                      <span aria-hidden="true" className="h-14" />
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="row-start-2 mt-3 text-center font-headline text-xl leading-snug tracking-tight text-foreground">
                    {title}
                  </h3>

                  <span id={`${contentId}-hint`} className="sr-only">
                    Press Enter or Space to show more details. Press Escape to collapse.
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key={backKey}
                  id={contentId}
                  role="region"
                  aria-label={`${title} details`}
                  initial={reduce ? {} : { opacity: 0, scale: 0.98, y: -2 }}
                  animate={reduce ? {} : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? {} : { opacity: 0, scale: 0.98, y: 2 }}
                  transition={{ duration: dur, ease: "easeOut" }}
                  className="absolute inset-0 grid content-center"
                >
                  <div className="rounded-xl bg-card/95 p-1 text-center">
                    <h4 className="font-headline text-lg md:text-xl text-foreground">{title}</h4>
                    {summary && (
                      <p className="mt-2 text-sm md:text-base leading-relaxed text-muted-foreground mx-auto max-w-[34ch]">
                        {summary}
                      </p>
                    )}
                    <p className="sr-only">Press Escape to collapse this panel.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </button>
      </div>
    </li>
  );
}