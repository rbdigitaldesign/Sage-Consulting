
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { CtaContactLink } from "../cta-link";

export default function NfpOverviewSection() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.5, ease: "easeOut" } };

  const EngageCard = ({ title, text, cta, href, serviceSlug }: { title: string; text: string; cta?: boolean, href?: string, serviceSlug?: 'discovery-session' | 'sprint-projects' | 'ongoing-advisory' }) => (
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
    <section aria-labelledby="nfp-overview-heading" className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16 space-y-10">
      {/* How we work */}
      <Motion {...fade} className="rounded-xl bg-secondary/30 p-8 ring-1 ring-border">
        <div className="text-center">
            <h2 id="nfp-overview-heading" className="font-headline text-3xl font-bold text-primary">How We Work (at a glance)</h2>
             <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                <span className="font-medium text-primary"><strong>Diagnose</strong> → <strong>Co-design</strong> → <strong>Scale</strong>.</span> We review where you're at, define your goals, co-design practical strategies, and deliver a focused plan to scale impact with strong governance, and measurable reporting.
            </p>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
             <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Diagnose</h4>
                <p className="mt-2 text-muted-foreground">Full program review, strategic operations, risk, compliance, brand, and tech.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Co-design</h4>
                <p className="mt-2 text-muted-foreground">Facilitate team workshops, prioritise initiatives, and set the roadmap with resources and KPIs.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Scale</h4>
                <p className="mt-2 text-muted-foreground">Implement a 90-day plan: diversify revenue, build partnerships, and establish impact reporting.</p>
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
                <span>A clear stakeholder, strategic and communications plan.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>A fit-for-purpose impact framework and KPI dashboard.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>Fresh ideas and innovative programs to boost impact and visibility.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>12-month funding pipeline with a prioritised grants, partnerships, and donor calendar.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>Staffing, program and operations improvements and risk mitigation strategies.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                <span>Practical toolkit: From organisational one-pagers to partnership strategies.</span>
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
          <EngageCard title="Discovery session" text="A quick consult to map your needs and next steps." cta serviceSlug="discovery-session"/>
          <EngageCard title="Sprint Projects" text="Focused 30/60/90-day engagements to solve specific challenges." cta serviceSlug="sprint-projects"/>
          <EngageCard title="Ongoing Advisory & Project Management" text="Ongoing check-ins, review of pitches and key decisions, and introductions where appropriate." cta serviceSlug="ongoing-advisory"/>
        </div>
      </Motion>
    </section>
  );
}
