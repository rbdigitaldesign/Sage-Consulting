
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type OutcomeItem = { title: string; body: string };

export function ExampleOutcomesSection({
  id = "outcomes",
  eyebrow,
  title,
  items,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  items: OutcomeItem[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Motion = reduce ? "div" : motion.div;

  const fade = reduce ? {} : {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.45, ease: "easeOut" },
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="py-16 sm:py-24"
      style={{ backgroundColor: '#DCE5E2' }}
    >
        <div className="container mx-auto max-w-7xl px-4">
            <Motion {...fade} className="text-center mb-12">
                {eyebrow && <p className="text-sm font-medium text-primary/80">{eyebrow}</p>}
                <h2 id={`${id}-heading`} className="mt-1 font-headline text-3xl md:text-4xl font-bold text-primary">
                {title}
                </h2>
            </Motion>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => (
                <Motion key={i} {...fade}>
                    <Card className="h-full bg-white text-center">
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{item.body}</p>
                        </CardContent>
                    </Card>
                </Motion>
                ))}
            </div>
      </div>
    </section>
  );
}
