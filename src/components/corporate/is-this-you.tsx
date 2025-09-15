
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function CorporateIsThisYou() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.3}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="is-this-you-heading" className="relative w-full">
      <div className="relative h-[400px] w-full overflow-hidden">
        <Image 
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1800&auto=format&fit=crop" 
            alt="Corporate team discussing strategy" 
            fill 
            className="object-cover"
            data-ai-hint="corporate strategy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center sm:px-6">
          <Motion {...fade} className="max-w-3xl">
            <h2 id="is-this-you-heading" className="font-headline text-2xl font-extrabold text-white sm:text-3xl">Is this you?</h2>
            <div className="mt-3 text-base leading-relaxed text-white/90">
                <p>You want your social impact and community work to be more than PR or writing cheques — it needs to create real value in the community with measurable outcomes. Your team is eager to give back in a meaningful way, and you’re looking for credible, high-impact NFP partners that align with your goals and values. You may even be exploring a grants or legacy program for long-term impact. That’s where we come in.</p>
            </div>
          </Motion>
        </div>
      </div>
    </section>
  );
}
