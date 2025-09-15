"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useSegment, type SegmentKey } from "@/contexts/segment-context";
import { motion, useReducedMotion } from "framer-motion";

const ONBOARDED_KEY = "sage.onboarded";

const segments: Array<{
  name: SegmentKey;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}> = [
  {
    name: "Startup",
    title: "Start-ups & Entrepreneurs",
    description:
      "For founders validating ideas, setting up structure and funding pathways.",
    image: "https://i.imgur.com/bgLDwp5.jpeg",
    imageAlt: "Startups",
  },
  {
    name: "NFP",
    title: "Established Not-for-Profits",
    description:
      "For NFPs growing funding, programs, operations and impact reporting.",
    image: "https://i.imgur.com/Prdtwhp.jpeg",
    imageAlt: "NFP",
  },
  {
    name: "Corporate",
    title: "Corporate / CSR & Social Impact",
    description:
      "For companies building credible CSR, partnerships and employee programs.",
    image: "https://i.imgur.com/GpEgV7S.jpeg",
    imageAlt: "Corporate",
  },
];

export default function AudienceOnboardingOverlay() {
  const { setSegment, segment, isReady } = useSegment();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<SegmentKey | null>(null);

  useEffect(() => {
    if (!isReady) return;

    const onboarded = localStorage.getItem(ONBOARDED_KEY);
    if (!onboarded) {
      setOpen(true);
    }
  }, [isReady]);

  const containerVariants = useMemo(
    () =>
      reduce
        ? {}
        : {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.07 } },
          },
    [reduce]
  );

  const cardVariants = useMemo(
    () =>
      reduce
        ? {}
        : {
            hidden: { opacity: 0, y: 10 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.35, ease: "easeOut" },
            },
          },
    [reduce]
  );

  const onChoose = (seg: SegmentKey) => {
    setSelected(seg);
    setSegment(seg); // This will also set localStorage and dispatch event
    localStorage.setItem(ONBOARDED_KEY, "1");
    setTimeout(() => {
        setOpen(false);
    }, 350)
  };
  
  if (!open) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      aria-labelledby="audience-onboarding-title"
      // lighter backdrop so the site shows through
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 bg-cover bg-center bg-[url('/overlay-bg.jpg')] p-4 backdrop-blur-[2px] supports-[backdrop-filter]:bg-black/35"
    >
      <motion.div
        initial={reduce ? undefined : { opacity: 0, scale: 0.98 }}
        animate={reduce ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full max-w-6xl rounded-2xl bg-white/85 shadow-2xl ring-1 ring-black/10 backdrop-blur-md dark:bg-neutral-900/70"
      >
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <header className="text-center">
            <h2
              id="audience-onboarding-title"
              className="font-headline text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl"
            >
              Welcome to Sage Consultancy
            </h2>
            <p className="mt-2 text-neutral-600">
              Tell us who you are to tailor your experience. You can change this later using the toggle.
            </p>
          </header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {segments.map((s) => {
              const isSelected = selected === s.name;
              return (
                <motion.button
                  key={s.name}
                  variants={cardVariants}
                  onClick={() => onChoose(s.name)}
                  className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white text-left shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  {/* image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                     {/* SCRIM to guarantee text contrast on any image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  </div>

                  {/* bottom label band (always visible) */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-white drop-shadow md:text-lg">
                          {s.title}
                        </h3>
                        <p className="mt-1 hidden text-sm leading-6 text-white/90 drop-shadow md:block">
                          {s.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* tick when hovered/selected */}
                  <div
                    className={`absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-primary ring-1 ring-black/10 transition ${
                      isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </div>


                  {/* invisible label for a11y */}
                  <span className="sr-only">Choose {s.name}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
