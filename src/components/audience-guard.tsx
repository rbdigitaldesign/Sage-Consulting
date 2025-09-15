"use client";

import { useSegment, type Segment } from "@/contexts/segment-context";
import { AnimatePresence, motion } from "framer-motion";

interface AudienceGuardProps {
  segment: Segment;
  children: React.ReactNode;
}

export function AudienceGuard({ segment, children }: AudienceGuardProps) {
  const { segment: currentSegment, isReady } = useSegment();

  if (!isReady) {
    return null;
  }

  const shouldRender = segment === currentSegment;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
