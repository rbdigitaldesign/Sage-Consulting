
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function NfpHowWeHelp() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="how-we-help-heading" className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <Motion {...fade}>
          <h2 id="how-we-help-heading" className="font-headline text-3xl md:text-4xl font-bold text-primary">How We Help</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p><strong>We know what it takes to scale a not-for-profit in Australia because we’ve done it.</strong></p>
            <p>We bring:</p>
            <ul className="list-disc pl-6 space-y-2">
                <li>Fresh funding streams and grant readiness.</li>
                <li>Partnerships with corporates and philanthropy.</li>
                <li>Program and operations reviews to cut risk.</li>
                <li>Impact frameworks that boards and funders trust.</li>
            </ul>
            <p>Think of us as a second set of eyes, hands, and strategy — laser-focused on helping you grow without overwhelming your team.</p>
          </div>
        </Motion>

        <Motion {...fade} className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-lg">
          <Image src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1800&auto=format&fit=crop" data-ai-hint="team planning" alt="Team planning at a whiteboard" fill className="object-cover" />
        </Motion>
      </div>
      <Motion {...fade} className="mt-12 text-center">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-xl">
          <Image
            src="https://i.imgur.com/vTXyILq.gif"
            alt="Infographic about challenges for charities"
            fill
            className="object-contain"
          />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
            Data credit: https://kestria.com
        </p>
      </Motion>
    </section>
  );
}
