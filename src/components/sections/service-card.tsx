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

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const el = document.getElementById(cardId);
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [cardId]);

  const onKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const dur = 0.22;

  return (
    <li role="listitem" className={clsx("relative", className)}>
      <div
        id={cardId}
        className={clsx(
          // Base look
          "relative overflow-hidden rounded-2xl bg-card ring-1 ring-black/5 shadow-sm",
          // Stronger hover/active feedback on the whole card
          "transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:ring-primary/25",
          "focus-within:shadow-lg focus-within:ring-primary/25"
        )}
      >
        {/* Keep the badge fixed and outside of animations */}
        {category && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
          >
            {category}
          </span>
        )}

        {/* Single interactive surface */}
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
          {/* Fixed height = squarer look; tweak numbers if ever needed */}
          <div className="relative h-[19rem] sm:h-[20rem] p-6">
            <AnimatePresence initial={false} mode="wait">
              {!open ? (
                /* FRONT — dissolve in/out */
                <motion.div
                  key="front"
                  initial={reduce ? {} : { opacity: 0, scale: 0.985, y: 2 }}
                  animate={reduce ? {} : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? {} : { opacity: 0, scale: 0.985, y: -2 }}
                  transition={{ duration: dur, ease: "easeOut" }}
                  className="absolute inset-0"
                  aria-hidden={open}
                >
                  {/* Even vertical layout: icon, title, free space */}
                  <div className="grid h-full w-full grid-rows-[72px_auto_1fr] items-start justify-items-center">
                    {/* Icon (consistent sizing/placement) */}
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

                    {/* Title (centered, consistent spacing) */}
                    <h3 className="row-start-2 mt-3 text-center font-headline text-xl leading-snug tracking-tight text-foreground">
                      {title}
                    </h3>

                    {/* Screenreader hint */}
                    <span className="sr-only">
                      Press Enter or Space to show more details. Press Escape to collapse.
                    </span>
                  </div>
                </motion.div>
              ) : (
                /* BACK — dissolve in/out */
                <motion.div
                  key="back"
                  id={contentId}
                  role="region"
                  aria-label={`${title} details`}
                  initial={reduce ? {} : { opacity: 0, scale: 0.985, y: -2 }}
                  animate={reduce ? {} : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? {} : { opacity: 0, scale: 0.985, y: 2 }}
                  transition={{ duration: dur, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <div className="grid h-full w-full content-center justify-items-center">
                    <div className="max-w-[36ch] text-center">
                      <h4 className="font-headline text-lg md:text-xl text-foreground">
                        {title}
                      </h4>
                      {summary && (
                        <p className="mt-2 text-sm md:text-base leading-relaxed text-muted-foreground">
                          {summary}
                        </p>
                      )}
                      <p className="sr-only">Press Escape to collapse this panel.</p>
                    </div>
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
