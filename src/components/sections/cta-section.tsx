
"use client";

import { AudienceGuard } from "@/components/audience-guard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CtaSectionAboutAndServices } from "./cta-section-about-services";
import { usePathname } from "next/navigation";

export function CtaSection() {
    const pathname = usePathname();

    if (pathname === '/about' || pathname === '/services') {
        return <CtaSectionAboutAndServices />;
    }
    
    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="rounded-lg bg-primary p-12 text-center text-primary-foreground shadow-lg">
                    <AudienceGuard segment="Corporate">
                        <h2 className="font-headline text-4xl font-bold">Ready to Elevate Your Social Impact Strategy?</h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                            Book a 15-minute CSR strategy call and take your first step toward measurable, lasting impact.
                        </p>
                    </AudienceGuard>
                    <AudienceGuard segment="NFP">
                        <h2 className="font-headline text-4xl font-bold">Ready to Level Up?</h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                           Book a 15-minute consult today and get clear on your next growth phase.
                        </p>
                    </AudienceGuard>
                    <AudienceGuard segment="Startup">
                        <h2 className="font-headline text-4xl font-bold">Ready to start your charity the right way?</h2>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                            Schedule a 15-minute consult today and take your first step.
                        </p>
                    </AudienceGuard>
                    <div className="mt-8">
                        <Button variant="secondary" size="lg" asChild>
                            <Link href="/contact">
                                Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
