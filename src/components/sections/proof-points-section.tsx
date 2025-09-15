
"use client";

import { AudienceGuard } from "@/components/audience-guard";
import { Counter } from "@/components/counter";

const corporateStats = [
  { value: 250, suffix: "+", label: "Network of NFP and For Profit Stakeholders" },
  { value: 4300000, prefix: "$", suffix: "M+", label: "Funding Secured" },
  { value: 42650, label: "Lives positively affected" },
];

const nfpStats = [
  { value: 250, suffix: "+", label: "Network of NFP and For Profit Stakeholders" },
  { value: 4300000, prefix: "$", suffix: "M+", label: "Funding Secured" },
  { value: 42650, label: "Lives positively affected" },
];

const startupStats = [
  { value: 250, suffix: "+", label: "Network of NFP and For Profit Stakeholders" },
  { value: 4300000, prefix: "$", suffix: "M+", label: "Funding Secured" },
  { value: 42650, label: "Lives positively affected" },
];

const StatCard = ({ stat }: { stat: { value: number; prefix?: string; suffix?: string; label: string }}) => {
    const formattedStat = {
        ...stat,
        to: stat.value,
    };

    // Special handling for millions
    if (stat.value >= 1000000 && stat.suffix?.includes("M")) {
        formattedStat.to = stat.value / 1000000;
        formattedStat.suffix = "M+"; // Keep the M+ suffix
    }

    return (
        <div className="flex flex-col items-center">
            <Counter
                to={formattedStat.to}
                prefix={formattedStat.prefix}
                suffix={stat.suffix}
                className="font-headline text-5xl font-bold text-primary"
            />
            <p className="mt-2 text-base text-muted-foreground">{stat.label}</p>
        </div>
    );
};


export function ProofPointsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold text-primary">Proven Impact</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                The tangible results of our strategic guidance and hands-on support.
            </p>
        </div>
        <AudienceGuard segment="Corporate">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            {corporateStats.map((stat) => (
                <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </AudienceGuard>

        <AudienceGuard segment="NFP">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            {nfpStats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </AudienceGuard>
        
        <AudienceGuard segment="Startup">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
            {startupStats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </AudienceGuard>
      </div>
    </section>
  );
}
