
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CtaContactLink } from "../cta-link";

export default function StartupHero() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.3}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="startup-hero-heading" className="bg-secondary/30">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 md:grid-cols-2 md:items-center md:py-24 lg:py-32">
        <Motion {...fade} className="flex flex-col justify-center">
          <p className="font-headline text-xl font-bold text-secondary-foreground">Start-Ups & Social Entrepreneurs</p>
          <h1 id="startup-hero-heading" className="mt-2 font-headline text-2xl font-extrabold text-primary sm:text-3xl">Launch Your Charity With Confidence</h1>
          <p className="mt-4 max-w-prose text-lg text-muted-foreground">From ABN registration to ACNC approval, DGR pathways, and first funding wins — we guide founders through every step of starting a not-for-profit in Australia.</p>
          <div className="mt-8 flex gap-4">
             <Button size="lg" asChild>
              <CtaContactLink service="legal-governance">
                Book a Startup Consult <ArrowRight className="ml-2 h-5 w-5" />
              </CtaContactLink>
            </Button>
          </div>
        </Motion>

        <Motion {...fade} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-xl">
          <Image src="https://i.imgur.com/UZb2mO7.png" alt="Planning and notes on a desk" data-ai-hint="startup collaboration" fill className="object-cover" priority />
        </Motion>
      </div>
    </section>
  );
}
