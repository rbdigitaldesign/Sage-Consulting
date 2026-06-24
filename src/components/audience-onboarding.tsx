"use client";
import * as React from "react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { useSegment, type SegmentKey } from "@/contexts/segment-context";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Option = {
  id: SegmentKey;
  title: string;
  subtitle: string;
  img: string;
};

const OPTIONS: Option[] = [
  {
    id: "Startup",
    title: "Start-ups & Entrepreneurs",
    subtitle: "For founders validating ideas, setting up structure and funding pathways.",
    img: "https://i.imgur.com/bgLDwp5.jpeg",
  },
  {
    id: "NFP",
    title: "Established Not-for-Profits",
    subtitle: "For NFPs growing funding, programs, operations and impact reporting.",
    img: "https://i.imgur.com/Prdtwhp.jpeg",
  },
  {
    id: "Corporate",
    title: "Corporate / CSR & Social Impact",
    subtitle: "For companies building credible CSR, partnerships and employee programs.",
    img: "https://i.imgur.com/GpEgV7S.jpeg",
  },
];

export default function AudienceOnboardingOverlay() {
  const { setSegment, isReady } = useSegment();
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<SegmentKey | null>(null);

  React.useEffect(() => {
    if (!isReady) return;

    const onboarded = localStorage.getItem("sage.onboarded");
    if (!onboarded) {
      setOpen(true);
      document.body.style.overflow = "hidden";
    }
  }, [isReady]);

  const choose = (id: SegmentKey) => {
    setSelected(id);
    setSegment(id);
    localStorage.setItem("sage.onboarded", "1");
    // Close immediately for a snappy mobile feel
    setTimeout(() => {
      setOpen(false);
      document.body.style.overflow = "";
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          aria-modal="true"
          role="dialog"
          className={clsx(
            "fixed inset-0 z-[100]",
            "bg-black/40 backdrop-blur-[2px] supports-[backdrop-filter]:bg-black/35"
          )}
        >
          <div
            className={clsx(
              "mx-auto h-[100dvh] max-w-5xl w-[min(100vw-16px,1120px)]",
              "px-4 pt-[max(16px,env(safe-area-inset-top))] pb-[max(16px,env(safe-area-inset-bottom))]",
              "overflow-y-auto"
            )}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
              className={clsx(
                "mx-auto w-full rounded-2xl bg-white/90 shadow-xl ring-1 ring-black/10",
                "backdrop-blur supports-[backdrop-filter]:bg-white/85",
                "p-4 sm:p-6"
              )}
            >
              <h2 className="text-center font-headline text-2xl sm:text-3xl font-semibold text-neutral-900">
                Welcome to Sage Consultancy
              </h2>
              <p className="mt-2 text-center text-neutral-600">
                Tell us who you are to tailor your experience. You can change this later using the toggle.
              </p>

              <div className="mt-4 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {OPTIONS.map((opt) => {
                  const isSelected = selected === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => choose(opt.id)}
                      className={clsx(
                        "group relative overflow-hidden rounded-2xl text-left",
                        "ring-1 ring-black/10 shadow-sm transition-shadow hover:shadow-md",
                        "aspect-[16/9] sm:aspect-[5/3] bg-neutral-200"
                      )}
                    >
                      <Image
                        src={opt.img}
                        alt=""
                        fill
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />

                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-lg sm:text-xl font-semibold leading-snug">
                              {opt.title}
                            </div>
                            <div className="mt-1 hidden sm:block text-sm text-white/90">
                              {opt.subtitle}
                            </div>
                          </div>
                          <span className={clsx(
                            "grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-900 ring-1 ring-black/10 transition",
                            isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                          )}>
                            <Check className="h-5 w-5" />
                          </span>
                        </div>
                      </div>

                      <span className="absolute inset-0 rounded-2xl ring-primary/40 ring-offset-2 ring-offset-white/80 focus-visible:outline-none focus-visible:ring-2" />
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
