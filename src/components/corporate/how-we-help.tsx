"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function CorporateHowWeHelp() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="how-we-help-heading" className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <Motion {...fade}>
          <h2 id="how-we-help-heading" className="font-headline text-3xl md:text-4xl font-bold text-primary">How We Help</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>We design CSR and social impact programs that create value on both sides:</p>
            <ul className="list-disc pl-6 space-y-2">
                <li><strong>For the community:</strong> measurable outcomes aligned with the United Nations Sustainable Development Goals, or RAP pathways.</li>
                <li><strong>For your business:</strong> stronger culture, brand, and stakeholder trust.</li>
            </ul>
            <p>We bring structure, governance, and creativity so your impact isn’t just a report line - it’s something staff, customers, and communities can see and feel.</p>
          </div>
        </Motion>

        <Motion {...fade} className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-lg">
          <Image src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1800&auto=format&fit=crop" data-ai-hint="corporate meeting" alt="Professionals in a modern office" fill className="object-cover" />
        </Motion>
      </div>
    </section>
  );
}
