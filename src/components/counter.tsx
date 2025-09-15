
"use client";

import { useEffect, useRef } from "react";
import { useInView, animate, useReducedMotion } from "framer-motion";

type CounterProps = {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export function Counter({ from = 0, to, prefix = "", suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (inView && !shouldReduceMotion) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = prefix + value.toLocaleString("en-US", { maximumFractionDigits: 0 }) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [inView, from, to, prefix, suffix, shouldReduceMotion]);

  const initialValue = prefix + from.toLocaleString("en-US", { maximumFractionDigits: 0 }) + suffix;
  const finalValue = prefix + to.toLocaleString("en-US", { maximumFractionDigits: 0 }) + suffix;
  
  return (
    <p ref={ref} className={className}>
      {shouldReduceMotion ? finalValue : initialValue}
    </p>
  );
}
