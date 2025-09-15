"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function StartupCommonQuestions() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="startup-faq-heading" className="mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
      <Motion {...fade}>
        <div className="text-center">
            <h2 id="startup-faq-heading" className="font-headline text-3xl font-bold text-primary">Common Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1" className="border-b-0">
                <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">How quickly can I get clarity on my next steps?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    Clarity within one week, registration in weeks not months. Most founders feel clear on next steps after our first block of work.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">I'm not sure where to start with funding. Can you help?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    Yes - we connect you to grants, philanthropy, and social investors.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">I'm a solo founder. Is your support right for me?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    Absolutely. Many founders start alone — we help you build the right team around you and scale support to your stage.
                    </AccordionContent>
                </div>
            </AccordionItem>
        </Accordion>
      </Motion>
    </section>
  );
}
