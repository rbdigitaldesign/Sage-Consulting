"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function NfpCommonQuestions() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="nfp-faq-heading" className="mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
      <Motion {...fade}>
        <div className="text-center">
            <h2 id="nfp-faq-heading" className="font-headline text-3xl font-bold text-primary">Common Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1" className="border-b-0">
                <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">We're grant-dependent. Can you help us find other funding?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    Yes, we specialise in diversifying revenue streams, from corporate partnerships to fee-for-service models, to build your financial resilience.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">Our team is stretched thin. How can you help without adding to our workload?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    We act as an extension of your team, handling the strategic planning and execution so you can focus on your core mission. We do the heavy lifting.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">How do you measure the success of your work with NFPs?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    We work with you to define clear impact metrics from the start, ensuring everything we do is tied to measurable outcomes for your community and your organisation.
                    </AccordionContent>
                </div>
            </AccordionItem>
        </Accordion>
      </Motion>
    </section>
  );
}
