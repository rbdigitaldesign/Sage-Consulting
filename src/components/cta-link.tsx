
"use client";

import Link from "next/link";
import { useSegment } from "@/contexts/segment-context";
import { buildContactHref, type ServiceSlug } from "@/lib/contact-intent";

export function CtaContactLink({
  children,
  service,
  className,
}: {
  children: React.ReactNode;
  service?: ServiceSlug;
  className?: string;
}) {
  const { segment } = useSegment();
  const href = buildContactHref({ service, audience: segment });
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
