"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type SegmentKey = "Startup" | "NFP" | "Corporate";
const DEFAULT_SEGMENT: SegmentKey = "Startup";
const STORAGE_KEY = "sage:segment";

type Ctx = {
  segment: SegmentKey;
  setSegment: (s: SegmentKey) => void;
  isReady: boolean;
  hasInitialSegment: boolean;
};

const SegmentContext = createContext<Ctx>({
  segment: DEFAULT_SEGMENT,
  setSegment: () => {},
  isReady: false,
  hasInitialSegment: false,
});

export function SegmentProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();

  const [segment, _setSegment] = useState<SegmentKey>(DEFAULT_SEGMENT);
  const [isReady, setIsReady] = useState(false);
  const [hasInitialSegment, setHasInitialSegment] = useState(false);

  // helper: write + broadcast
  const commit = (s: SegmentKey, mutateUrl = false) => {
    _setSegment(s);
    setHasInitialSegment(true);
    try {
      localStorage.setItem(STORAGE_KEY, s);
      // let other parts (or other tabs) know
      window.dispatchEvent(new CustomEvent("sage:segment:changed", { detail: s }));
    } catch {}
    // keep URLs clean; no navigation required
    if (mutateUrl) {
      const newParams = new URLSearchParams(search.toString());
      newParams.delete('segment');
      const newSearch = newParams.toString();
      router.replace(`${pathname}${newSearch ? `?${newSearch}` : ''}`, { scroll: false });
    }
  };

  // First-load hydration: prefer ?segment=, then localStorage, then default
  useEffect(() => {
    let initial: SegmentKey | null = null;
    const qp = search?.get("segment");

    if (qp === "Startup" || qp === "NFP" || qp === "Corporate") {
      initial = qp;
    } else {
      try {
        const st = localStorage.getItem(STORAGE_KEY) as SegmentKey | null;
        if (st === "Startup" || st === "NFP" || st === "Corporate") initial = st;
      } catch {}
    }
    
    if (!initial) {
        const onboarded = localStorage.getItem("sage.onboarded");
        if(onboarded) {
            initial = DEFAULT_SEGMENT;
        }
    }
    
    if (initial) {
        commit(initial, !!qp);
    }
    setIsReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onStorageChange = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY && event.newValue && (event.newValue === 'Startup' || event.newValue === 'NFP' || event.newValue === 'Corporate')) {
            _setSegment(event.newValue);
        }
    };
    const onSegmentChangedEvent = (event: Event) => {
        const detail = (event as CustomEvent).detail;
        if (detail) {
            _setSegment(detail as SegmentKey);
        }
    };
    window.addEventListener('storage', onStorageChange);
    window.addEventListener('sage:segment:changed', onSegmentChangedEvent);
    return () => {
        window.removeEventListener('storage', onStorageChange);
        window.removeEventListener('sage:segment:changed', onSegmentChangedEvent);
    };
  }, [])

  // public setter (no navigation)
  const setSegment = (s: SegmentKey) => {
    commit(s, false);
    localStorage.setItem("sage.onboarded", "1");
  }


  const value = useMemo(() => ({ segment, setSegment, isReady, hasInitialSegment }), [segment, isReady, hasInitialSegment]);

  return <SegmentContext.Provider value={value}>{children}</SegmentContext.Provider>;
}

export function useSegment() {
  const context = useContext(SegmentContext);
  if (!context) {
    throw new Error("useSegment must be used within a SegmentProvider");
  }
  return context;
}
