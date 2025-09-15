
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function StartupIsThisYou() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.3}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="is-this-you-heading" className="relative w-full">
      <div className="relative h-[400px] w-full overflow-hidden">
        <Image 
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1800&auto=format&fit=crop" 
            alt="Founder brainstorming ideas" 
            fill 
            className="object-cover"
            data-ai-hint="brainstorming ideas"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center sm:px-6">
          <Motion {...fade} className="max-w-3xl">
            <h2 id="is-this-you-heading" className="font-headline text-2xl font-extrabold text-white sm:text-3xl">Is this you?</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">
              You’ve got a bold idea for change, but you’re not sure if it’s viable, what the basics are to set up a charity and meet legal obligations, which structure is right, or where to start with funding and seed support. You want a clear path forward without wasting months or paying for a full team - that’s where we come in.
            </p>
          </Motion>
        </div>
      </div>
    </section>
  );
}
