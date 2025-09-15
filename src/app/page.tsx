
import { SiteLayout } from "@/components/layout/site-layout";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ProofPointsSection } from "@/components/sections/proof-points-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";
import { AudienceGuard } from "@/components/audience-guard";
import Image from "next/image";

// Startup Components
import StartupHero from "@/components/startups/hero";
import StartupIsThisYou from "@/components/startups/is-this-you";
import StartupHowWeHelp from "@/components/startups/how-we-help";
import StartupHowWeWork from "@/components/startups/how-we-work";
import StartupCommonQuestions from "@/components/startups/common-questions";

// NFP Components
import NfpIsThisYou from "@/components/nfp/is-this-you";
import NfpHowWeHelp from "@/components/nfp/how-we-help";
import NfpOverviewSection from "@/components/nfp/overview-section";
import NfpCommonQuestions from "@/components/nfp/common-questions";

// Corporate Components
import CorporateIsThisYou from "@/components/corporate/is-this-you";
import CorporateHowWeHelp from "@/components/corporate/how-we-help";
import CorporateOverviewSection from "@/components/corporate/overview-section";
import CorporateCommonQuestions from "@/components/corporate/common-questions";


export default function Home() {
  return (
    <SiteLayout>
      <main className="flex-1">
        {/* --- STARTUP FLOW --- */}
        <AudienceGuard segment="Startup">
          <StartupHero />
          <StartupIsThisYou />
          <StartupHowWeHelp />
           <div className="container mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16 text-center">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="https://i.imgur.com/bqkvHK2.gif"
                alt="Challenges Faced by Social Entrepreneurs"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <StartupHowWeWork />
          <ServicesSection />
        </AudienceGuard>

        {/* --- NFP FLOW --- */}
        <AudienceGuard segment="NFP">
          <HeroSection />
          <NfpIsThisYou />
          <NfpHowWeHelp />
          <ServicesSection />
          <NfpOverviewSection />
        </AudienceGuard>

        {/* --- CORPORATE FLOW --- */}
        <AudienceGuard segment="Corporate">
          <HeroSection />
          <CorporateIsThisYou />
          <CorporateHowWeHelp />
           <div className="container mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-12 md:py-16 text-center">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-xl">
              <Image
                src="https://i.imgur.com/JTEecED.gif"
                alt="Corporate Philanthropy Statistics for Businesses"
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-sm text-center text-muted-foreground">
              Credit Source: https://recharity.ca/corporate-philanthropy/
            </p>
          </div>
          <ServicesSection />
          <CorporateOverviewSection />
        </AudienceGuard>

        <div className="pt-6 md:pt-8" />
        <ProofPointsSection />

        <AudienceGuard segment="Startup">
          <StartupCommonQuestions />
        </AudienceGuard>

        <AudienceGuard segment="NFP">
          <NfpCommonQuestions />
        </AudienceGuard>

        <AudienceGuard segment="Corporate">
          <CorporateCommonQuestions />
        </AudienceGuard>
        
        <TestimonialsSection />
        <CtaSection />
      </main>
    </SiteLayout>
  );
}
