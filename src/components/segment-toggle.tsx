"use client";

import { useSegment, type SegmentKey } from "@/contexts/segment-context";
import { Rocket, HeartHandshake, Building } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const segmentOptions = {
  Startup: { icon: <Rocket className="h-4 w-4" />, label: "Startup" },
  NFP: { icon: <HeartHandshake className="h-4 w-4" />, label: "NFP" },
  Corporate: { icon: <Building className="h-4 w-4" />, label: "Corporate" },
} as const;

export function SegmentToggle() {
  const { segment, setSegment, isReady } = useSegment();

  if (!isReady) {
    return <div className="h-10 w-48 animate-pulse rounded-full bg-muted/50" />;
  }

  return (
    <div className="flex items-center space-x-1 rounded-full border bg-secondary/50 p-1">
      {(Object.keys(segmentOptions) as Array<SegmentKey>).map((seg) => (
        <Button
          key={seg}
          variant={segment === seg ? "primary" : "ghost"}
          size="sm"
          onClick={() => setSegment(seg)}
          className={cn(
            "rounded-full",
            segment === seg
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
          )}
        >
          {segmentOptions[seg].icon}
          <span className="sr-only md:not-sr-only md:ml-2">
            {segmentOptions[seg].label}
          </span>
        </Button>
      ))}
    </div>
  );
}
