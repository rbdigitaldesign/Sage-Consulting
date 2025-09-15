
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function NfpIsThisYou() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.3}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="is-this-you-heading" className="relative w-full">
      <div className="relative h-[400px] w-full overflow-hidden">
        <Image 
            src="https://images.unsplash.com/photo-1603201667141-5a2d4c673378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8dGVhbXMlMjBjb2xsYWJvcmF0aW5nfGVufDB8fHx8MTc1NzM4MTIyOHww&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="NFP team collaborating" 
            fill 
            className="object-cover"
            data-ai-hint="team collaboration"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center sm:px-6">
          <Motion {...fade} className="max-w-3xl">
            <h2 id="is-this-you-heading" className="font-headline text-2xl font-extrabold text-white sm:text-3xl">Is this you?</h2>
            <p className="mt-3 text-base leading-relaxed text-white/90">
             You’re doing amazing work but you’ve hit a growth ceiling, and you need another <em>you</em> to reach those big goals. You know you need to diversify & grow funding, strengthen your brand to attract supporters, and measure your impact to get to the next level - but your team is at capacity. If this sounds familiar, you’re not alone — and you don’t need to solve it on your own.
            </p>
          </Motion>
        </div>
      </div>
    </section>
  );
}
