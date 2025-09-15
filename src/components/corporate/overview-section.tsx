
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { CtaContactLink } from "../cta-link";

export default function CorporateOverviewSection() {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.5, ease: "easeOut" } };

    const EngageCard = ({ title, text, cta, href, serviceSlug }: { title: string; text: string; cta?: boolean, href?: string, serviceSlug?: 'strategy-review' | 'program-sprint' | 'ongoing-advisory' }) => (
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
                <CtaContactLink service={serviceSlug}>{`Book now`}</CtaContactLink>
              ) : (
                <Link href={href || "/contact"}>Book now</Link>
              )}
            </Button>
          </CardFooter>
        )}
      </Card>
    );

  return (
    <section aria-labelledby="corp-overview-heading" className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16 space-y-10">
      {/* How we work */}
      <Motion {...fade} className="rounded-xl bg-secondary/30 p-8 ring-1 ring-border">
         <div className="text-center">
            <h2 id="corp-overview-heading" className="font-headline text-3xl font-bold text-primary">How We Work <em className="font-normal not-italic">(at a glance)</em></h2>
             <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                <span className="font-medium text-primary">Assess → Align → Activate.</span> We assess your long-term social impact goals, align community investment with business priorities and culture, and activate programs with clear measurement and reporting.
            </p>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
             <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Assess</h4>
                <p className="mt-2 text-muted-foreground">Review your social investment returns, map gaps against global standards, and gather stakeholder input.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Align</h4>
                <p className="mt-2 text-muted-foreground">Define portfolio, partner criteria, connection pathways, and governance.</p>
            </div>
            <div className="text-center">
                <h4 className="mt-4 font-headline text-xl font-semibold text-primary">Activate</h4>
                <p className="mt-2 text-muted-foreground">Deliver pilot programs, employee engagement, and transparent impact reporting.</p>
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
                    <span>Social Impact Strategy (CSR) on a page with governance model</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Portfolio of robust initiatives with business cases and pilot plan</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>An employee engagement program designed for your staff.</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Shortlist of credible Not-For-Profit (NFP) partners with due-diligence notes</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Impact measurement & Social ROI (SROI) reporting framework with a 90-day activation plan</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                    <span>Communications toolkit to share your impact with staff, stakeholders, and the community</span>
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
          <EngageCard title="Social Impact Strategy Review" text="Rapid assessment of your social impact strategy, and suggested improvements and actions to increase impact and ROI." cta serviceSlug="strategy-review"/>
          <EngageCard title="Grant, Impact or Legacy Program Sprint" text="Design a tailored, high-impact program with a clear activation plan." cta serviceSlug="program-sprint"/>
          <EngageCard title="Ongoing Advisory & Project Management" text="Regular check-ins, project management, impact reporting, and strategy reviews." cta serviceSlug="ongoing-advisory"/>
        </div>
      </Motion>
    </section>
  );
}
