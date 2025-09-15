
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { CtaContactLink } from "../cta-link";

export default function StartupHowWeWork() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.5, ease: "easeOut" } };

  const EngageCard = ({ title, text, cta, href, serviceSlug }: { title: string; text: string; cta?: boolean, href?: string, serviceSlug?: 'fit-call' | 'starter-sprint' | 'ongoing-advisory' }) => (
    <Card className="flex flex-col bg-white">
      <CardHeader>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{text}</p>
      </CardContent>
      {cta && (
        <CardFooter>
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

  return (
    <section aria-labelledby="startup-overview-heading" className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16 space-y-10">
      {/* How we work */}
      <Motion {...fade} className="rounded-xl bg-secondary/30 p-8 ring-1 ring-border">
        <div className="text-center">
            <h2 id="startup-overview-heading" className="font-headline text-3xl font-bold text-primary">How We Work (at a glance)</h2>
             <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                <span className="font-medium text-primary">Discover → Align → Deliver.</span> We identify the gap and opportunity, then design program models, funding strategies, and governance foundations that drive sustainable growth. No fluff - just momentum.
            </p>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
             <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Discover</h4>
                <p className="mt-2 text-muted-foreground">We start with your goals, constraints, and assumptions, then scan the landscape to map risks and opportunities.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Align</h4>
                <p className="mt-2 text-muted-foreground">We help you get your structure right, refine your value proposition, and put solid governance in place.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Deliver</h4>
                <p className="mt-2 text-muted-foreground">We deliver a 90-day action plan, identify key funding sources, and create a lightweight budget to get you moving.</p>
            </div>
        </div>
      </Motion>

      {/* Walk away with */}
      <Motion {...fade}>
        <div className="text-center">
            <h3 className="font-headline text-3xl font-bold text-primary">What You’ll Walk Away With</h3>
        </div>
        <Card className="mt-8 bg-white p-8">
            <ul className="grid gap-6 text-muted-foreground md:grid-cols-2">
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Clear, one-page decision brief with a 90-day action plan</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>12 month strategic plan to guide sustainable growth</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Map of your funding options with early revenue pathways</span>
                </li>
                 <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Shortlist of potential partners to connect with</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Pitch skeleton to share and socialise your idea with confidence</span>
                </li>
                 <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Lightweight budget and simple impact metrics to track progress</span>
                </li>
            </ul>
        </Card>
      </Motion>

      {/* Ways to engage */}
      <Motion {...fade}>
        <div className="text-center">
            <h3 className="font-headline text-3xl font-bold text-primary">Ways to Work with Us</h3>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <EngageCard title="Fit call" text="20 - 30 minutes call - Quick advice + recommended next steps. If aligned, we start your sprint." cta serviceSlug="fit-call"/>
          <EngageCard title="Starter sprint" text="1 – 2 workshops + light research. Structure guidance and risk mapping, 30/60/90-day plan + hand-off call." cta serviceSlug="starter-sprint" />
          <EngageCard title="Ongoing Advisory & Project Management" text="Ongoing check-ins, review of pitches and key decisions, and introductions where appropriate." cta serviceSlug="ongoing-advisory" />
        </div>
      </Motion>
    </section>
  );
}
