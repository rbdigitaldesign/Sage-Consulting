
// src/app/layout.tsx
import type { Metadata } from "next";
import { SegmentProvider } from "@/contexts/segment-context";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import React, { Suspense } from "react";
import { Inter, Manrope } from 'next/font/google';
import GoogleAnalytics from "@/components/google-analytics";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sageconsultancy.au"),
  alternates: { canonical: "https://sageconsultancy.au/" },
  title: {
    default: "Sage Consultancy",
    template: "%s | Sage Consultancy",
  },
  description: "Sage Consultancy helps startups, NFPs, and corporates build and scale social impact. We offer strategic guidance to turn good intentions into measurable outcomes.",
  openGraph: {
    type: "website",
    url: "https://sageconsultancy.au/",
    siteName: "Sage Consultancy",
    title: "Sage Consultancy",
    description: "Sage Consultancy helps startups, NFPs, and corporates build and scale social impact. We offer strategic guidance to turn good intentions into measurable outcomes.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sage Consultancy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sage Consultancy",
    description: "Sage Consultancy helps startups, NFPs, and corporates build and scale social impact. We offer strategic guidance to turn good intentions into measurable outcomes.",
    images: ["/og-image.png"],
  },
  themeColor: "#ffffff",
  appleWebApp: {
    title: "Sage "
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* RealFaviconGenerator extras (remove any line if that file wasn't generated) */}
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#2b5797" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        <meta name="apple-mobile-web-app-title" content="Sage " />
      </head>
      <body className="font-body antialiased">
        <Suspense>
          <GoogleAnalytics />
        </Suspense>
        <React.Suspense>
          <SegmentProvider>{children}</SegmentProvider>
        </React.Suspense>
        <Toaster />
      </body>
    </html>
  );
}
