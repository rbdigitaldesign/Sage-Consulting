import Link from "next/link";
import { SiteLayout } from "@/components/layout/site-layout";

export default function NotFound() {
  return (
    <SiteLayout>
      <main className="container mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl md:text-4xl font-headline text-primary">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          Sorry, we couldn’t find that page. Let’s get you back on track.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-primary px-6 py-3 text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Go back home
          </Link>
        </div>
      </main>
    </SiteLayout>
  );
}
