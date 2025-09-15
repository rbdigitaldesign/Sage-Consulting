
"use client";

import { useSegment } from "@/contexts/segment-context";
import { ExampleOutcomesSection } from "./example-outcomes";

const outcomesBySegment = {
  Startup: {
    eyebrow: "Start-ups & Entrepreneurs — Example outcomes",
    items: [
      {
        title: "Registered & Launch-Ready",
        body: "A charity or social enterprise set up with the right governance, policies, and board foundations to start strong.",
      },
      {
        title: "Clear Funding Runway",
        body: "Grants, donors, and early revenue paths mapped, with a simple outreach plan to start conversations.",
      },
      {
        title: "Compelling Model & Pitch",
        body: "A lean operating model, clear impact statements, and a concise pitch deck to attract early partners and supporters.",
      },
    ],
  },
  NFP: {
    eyebrow: "Established Not-for-Profits — Example outcomes",
    items: [
      {
        title: "Grant-Ready Program Suite",
        body: "Co-designed initiatives with logic models, budgets, and outcomes, ready to drop into proposals.",
      },
      {
        title: "Resilient Revenue Mix",
        body: "New partnerships, fee-for-service options, refreshed fundraising, and a practical philanthropy approach.",
      },
      {
        title: "Impact You Can Demonstrate",
        body: "Impact measurement framework, KPIs, and a simple dashboard/report cadence for boards and funders.",
      },
    ],
  },
  Corporate: {
    eyebrow: "Corporate — Example outcomes",
    items: [
      {
        title: "Community Giving Program",
        body: "Strategic framework covering criteria, focus areas, governance, risk management, partner onboarding, impact reporting.",
      },
      {
        title: "Employee Engagement Plan",
        body: "Structured volunteering and giving framework with an annual calendar, culture-aligned activities, and impact reporting.",
      },
      {
        title: "Credible CSR Reporting",
        body: "Simple, clear reports with impact data from your NFP partners, aligned to SDGs, and reportable to all stakeholders.",
      },
    ],
  },
} as const;

export function ExampleOutcomesSmart({
  id = "outcomes",
  title = "What success can look like",
  className,
}: {
  id?: string;
  title?: string;
  className?: string;
}) {
  const { segment } = useSegment(); // expects "Startup" | "NFP" | "Corporate"
  const fallback = outcomesBySegment.Startup; // safe default
  const data = (segment && outcomesBySegment[segment as keyof typeof outcomesBySegment]) || fallback;

  return (
    <ExampleOutcomesSection
      id={id}
      eyebrow={data.eyebrow}
      title={title}
      items={data.items}
      className={className}
    />
  );
}
