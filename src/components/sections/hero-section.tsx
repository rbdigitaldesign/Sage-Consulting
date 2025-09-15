
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AudienceGuard } from "@/components/audience-guard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CtaContactLink } from "../cta-link";

export function HeroSection() {
  return (
    <section className="relative w-full bg-secondary/30">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-16 md:grid-cols-5 md:py-24 lg:py-32">
        <div className="flex flex-col justify-center space-y-6 md:col-span-2">
          <AudienceGuard segment="Corporate">
            <div className="space-y-4">
              <h2 className="font-headline text-xl font-bold text-secondary-foreground">Corporates</h2>
              <h1 className="font-headline text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                Smart Giving. <br />Real Impact.
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                Corporate giving isn’t about ticking boxes. We craft social impact strategies that inspire your team, engage your customers, and create impact that can’t be ignored.
              </p>
            </div>
            <div className="flex gap-4 pt-4">
                <Button size="lg" asChild>
                  <CtaContactLink service="social-impact-strategy">
                    Book a Social Impact Strategy Call <ArrowRight className="ml-2 h-5 w-5" />
                  </CtaContactLink>
                </Button>
            </div>
          </AudienceGuard>

          <AudienceGuard segment="NFP">
            <div className="space-y-4">
              <h2 className="font-headline text-xl font-bold text-secondary-foreground">Established Not-For-Profits</h2>
              <h1 className="font-headline text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                Break the Plateau. Grow Your Impact.
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                You’ve built a strong foundation. Now it’s time to scale - diversifying revenue, strengthening governance, and expanding programs without burning out your team.
              </p>
            </div>
             <div className="flex gap-4 pt-4">
                <Button size="lg" asChild>
                  <CtaContactLink service="strategic-growth">
                    Book a Growth Strategy Call <ArrowRight className="ml-2 h-5 w-5" />
                  </CtaContactLink>
                </Button>
            </div>
          </AudienceGuard>

        </div>
        <div className="relative h-80 w-full overflow-hidden rounded-xl shadow-xl md:col-span-3 md:h-96">
          <AudienceGuard segment="Corporate">
             <Image
                src="https://i.imgur.com/em9HdEe.jpeg"
                alt="Corporate social responsibility meeting"
                fill
                className="object-cover object-center md:object-left"
                data-ai-hint="professional meeting"
             />
          </AudienceGuard>
          <AudienceGuard segment="NFP">
            <Image
                src="https://i.imgur.com/WwaIxAR.jpeg"
                alt="Non-profit team collaboration"
                fill
                className="object-cover object-center md:object-left"
                data-ai-hint="team collaboration"
             />
          </AudienceGuard>
          <AudienceGuard segment="Startup">
            <Image
                src="https://i.imgur.com/UZb2mO7.png"
                alt="Startup brainstorming session"
                fill
                className="object-cover object-center md:object-left"
                data-ai-hint="startup collaboration"
             />
          </AudienceGuard>
        </div>
      </div>
    </section>
  );
}
