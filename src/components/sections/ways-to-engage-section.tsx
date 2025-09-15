
'use client';

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { CtaContactLink } from "../cta-link";
import { ServiceSlug } from "@/lib/contact-intent";

const EngageCard = ({ title, text, cta, href, serviceSlug }: { title: string; text: string; cta?: boolean, href?: string, serviceSlug?: ServiceSlug }) => (
    <Card className="flex flex-col bg-white text-center">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{text}</p>
      </CardContent>
      {cta && (
        <CardFooter className="justify-center">
          <Button asChild variant="outline">
             {serviceSlug ? (
              <CtaContactLink service={serviceSlug}>Book now</CtaContactLink>
            ) : (
              <Link href={href || "/contact"}>Book now</Link>
            )}
          </Button>
        </CardFooter>
      )}
    </Card>
  );

export function WaysToEngageSection() {
    const reduce = useReducedMotion();
    const Motion = reduce ? "div" : motion.div;
    const fade = reduce
        ? {}
        : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.5, ease: "easeOut" } };

    return (
        <Motion as="section" {...fade} className="py-16 sm:py-24">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="text-center">
                    <h3 className="font-headline text-3xl font-bold text-primary">Ways to Work with Us</h3>
                </div>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  <EngageCard title="Discovery session" text="A quick consult to map your needs and next steps." cta serviceSlug="discovery-session" />
                  <EngageCard title="Sprint Projects" text="Focused 30/60/90-day engagements to solve specific challenges." cta serviceSlug="sprint-projects" />
                  <EngageCard title="Ongoing Advisory & Project Management" text="Ongoing check-ins, review of pitches and key decisions, and introductions where appropriate." cta serviceSlug="ongoing-advisory" />
                </div>
            </div>
        </Motion>
    );
}
