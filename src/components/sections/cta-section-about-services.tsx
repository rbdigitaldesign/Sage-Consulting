"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CtaSectionAboutAndServices() {
    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="rounded-lg bg-primary p-12 text-center text-primary-foreground shadow-lg">
                    <h2 className="font-headline text-4xl font-bold">Ready to get started?</h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                        Book a 15-minute consult today.
                    </p>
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
