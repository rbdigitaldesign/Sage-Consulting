"use client";

import { ContactForm } from "@/components/contact-form";
import { AudienceGuard } from "../audience-guard";

export function ContactSection() {
  return (
    <section id="contact" className="bg-secondary/30 py-16 sm:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center">
            <h2 className="font-headline text-4xl font-bold text-primary">Let’s Design Your Next Chapter</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Ready to take the next step? Book a consultation today and start building a clear pathway to success.
            </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
            <ContactForm />
        </div>
      </div>
    </section>
  );
}
