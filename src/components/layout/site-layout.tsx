"use client";

import { useSegment } from "@/contexts/segment-context";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import dynamic from "next/dynamic";

const AudienceOnboardingOverlay = dynamic(() => import("@/components/audience-onboarding"), { ssr: false });

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { isReady, hasInitialSegment } = useSegment();

  if (!isReady || !hasInitialSegment) {
    return (
      <>
      <AudienceOnboardingOverlay />
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
      </>
    );
  }

  return (
    <>
      <AudienceOnboardingOverlay />
      <div className="flex min-h-screen flex-col">
        <Header />
        {children}
        <Footer />
      </div>
    </>
  );
}
