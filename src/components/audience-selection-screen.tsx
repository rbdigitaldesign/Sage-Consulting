"use client";

import Image from "next/image";
import { useSegment } from "@/contexts/segment-context";
import { motion, useReducedMotion } from "framer-motion";

const segments = [
  {
    name: "Startup",
    title: "Startups",
    description:
      "For founders and new ventures needing guidance on social impact integration from day one.",
    image: "https://i.imgur.com/bgLDwp5.jpeg",
    imageAlt: "Start up & entrepreneur support hero image",
    href: "/start-up",
  },
  {
    name: "NFP",
    title: "NFP Growth",
    description:
      "For established non-profits seeking to scale their impact, funding, and operations.",
    image: "https://i.imgur.com/Prdtwhp.jpeg",
    imageAlt: "Growth & transformation for existing NFPs hero image",
    href: "/growth",
  },
  {
    name: "Corporate",
    title: "CSR & Social Impact",
    description:
      "For companies aiming to build authentic, impactful CSR and social initiatives.",
    image: "https://i.imgur.com/GpEgV7S.jpeg",
    imageAlt: "CSR & social impact hero image",
    href: "/csr",
  },
] as const;

export function AudienceSelectionScreen() {
  const { setSegment } = useSegment();
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: reduceMotion ? 0 : 0.07 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.985 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <div
      className="relative min-h-screen flex flex-col font-headline"
      style={{
        backgroundImage: "url('https://i.imgur.com/PnvzYEt.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/50 z-0" />
      <div className="relative z-10 flex-1 flex flex-col justify-start pt-16">
        <section
          aria-labelledby="audience-heading"
          className="mx-auto max-w-7xl w-full px-4 sm:px-6"
        >
          <header className="text-center mx-auto space-y-2">
            <h1 id="audience-heading" className="sr-only">Sage Consultancy</h1>
            <Image
              src="https://i.imgur.com/Aqsl9v4.png"
              alt="Sage Consultancy"
              width={700}
              height={210}
              className="mx-auto h-52 w-auto"
            />
            <p className="mx-auto text-lg text-white/90">
              How can we help you make a difference? Please select the option that best describes you.
            </p>
            <div aria-hidden="true" className="mx-auto pt-2 h-px w-24 rounded-full bg-white/40" />
          </header>

          <motion.ul
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8 xl:gap-10"
          >
            {segments.map((seg) => (
              <motion.li key={seg.name} variants={item} className="flex">
                <button
                  type="button"
                  onClick={() => setSegment(seg.name)}
                  role="article"
                  aria-labelledby={`segment-title-${seg.name}`}
                  className="group relative flex h-full w-full flex-col text-left overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition-transform duration-200 ease-out will-change-transform hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black/50"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-black/5">
                    <Image
                      src={seg.image}
                      alt={seg.imageAlt}
                      fill
                      sizes="(min-width:1280px) 30vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-5 md:p-6 bg-white">
                    <h3
                      id={`segment-title-${seg.name}`}
                      className="text-base md:text-lg font-semibold tracking-tight text-neutral-900"
                    >
                      {seg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-700">
                      {seg.description}
                    </p>

                    <span className="mt-auto pt-3 inline-flex items-center text-sm font-medium text-[#24412f]">
                      <span className="relative after:ml-2 after:block after:h-[2px] after:w-0 after:bg-[#24412f] after:transition-all after:duration-300 group-hover:after:w-16">
                        Select this path
                      </span>
                      <span aria-hidden="true" className="ml-1 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </section>
      </div>

      <style jsx global>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
