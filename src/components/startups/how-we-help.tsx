
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function StartupHowWeHelp() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="how-we-help-heading" className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-8 md:py-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <Motion {...fade}>
          <h2 id="how-we-help-heading" className="font-headline text-3xl md:text-4xl font-bold text-primary">How We Help</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
              <p>We’ve sat at the kitchen table with nothing but an idea and built thriving NFPs from scratch.</p>
              <p>Along the way, we’ve:</p>
              <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                      <span>Tested what works (and what doesn’t) in the charity landscape.</span>
                  </li>
                  <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                      <span>Registered organisations with ASIC, ACNC, and other regulators.</span>
                  </li>
                  <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                      <span>Found funding pathways for early-stage charities.</span>
                  </li>
                  <li className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                      <span>Helped founders avoid the common pitfalls.</span>
                  </li>
              </ul>
              <p>We don’t just give advice from the sidelines. We work alongside you, helping shape your vision into something sustainable, compliant, and fundable - with no jargon and no wasted time.</p>
          </div>
        </Motion>

        <Motion {...fade} className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-lg">
          <Image src="https://i.imgur.com/jfVJofz.jpeg" data-ai-hint="startup pitch" alt="Colourful notebook and pen" fill className="object-cover" />
        </Motion>
      </div>
    </section>
  );
}
