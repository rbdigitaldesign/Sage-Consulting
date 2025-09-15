"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function CorporateCommonQuestions() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce ? {} : { initial:{opacity:0,y:12}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:0.25}, transition:{duration:0.5,ease:"easeOut"} };

  return (
    <section aria-labelledby="corporate-faq-heading" className="mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-12 md:py-16">
      <Motion {...fade}>
        <div className="text-center">
            <h2 id="corporate-faq-heading" className="font-headline text-3xl font-bold text-primary">Common Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-8">
            <AccordionItem value="item-1" className="border-b-0">
                <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">How do we ensure our CSR initiatives are authentic and not just for show?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    We focus on aligning your CSR goals with your core business values and community needs, ensuring your initiatives are genuine, meaningful, and create lasting impact.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">Can you help us find the right NFP partners to work with?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    Absolutely. We leverage our extensive network to broker strategic partnerships with credible NFPs that align with your mission and values.
                    </AccordionContent>
                </div>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b-0 mt-4">
                 <div className="rounded-lg border bg-white shadow-sm">
                    <AccordionTrigger className="p-4 hover:no-underline">How can we measure the ROI of our social impact programs?</AccordionTrigger>
                    <AccordionContent className="px-4">
                    We help you develop robust impact measurement and SROI (Social Return on Investment) frameworks to demonstrate the tangible value of your programs to both the community and your business.
                    </AccordionContent>
                </div>
            </AccordionItem>
        </Accordion>
      </Motion>
    </section>
  );
}
