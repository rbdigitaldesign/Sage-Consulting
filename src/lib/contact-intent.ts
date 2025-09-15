
export type SegmentKey = "Startup" | "NFP" | "Corporate";

export type ServiceSlug = 
  | "fit-call" 
  | "starter-sprint" 
  | "ongoing-advisory"
  | "discovery-session"
  | "sprint-projects"
  | "strategy-review"
  | "program-sprint"
  | "legal-governance"
  | "social-impact-strategy"
  | "strategic-growth";

export const SERVICE_LABELS: Record<ServiceSlug, string> = {
  "fit-call": "Fit call",
  "starter-sprint": "Starter sprint",
  "ongoing-advisory": "Ongoing Advisory",
  "discovery-session": "Discovery session",
  "sprint-projects": "Sprint Projects",
  "strategy-review": "Social Impact Strategy Review",
  "program-sprint": "Grant/Legacy Program Sprint",
  "legal-governance": "Legal & Governance Setup",
  "social-impact-strategy": "Social Impact Strategy",
  "strategic-growth": "Strategic Growth"
};

// Builds /contact?service=<slug>&audience=<Segment>
export function buildContactHref(opts: {
  service?: ServiceSlug;
  audience?: SegmentKey;
}) {
  const params = new URLSearchParams();
  if (opts.service) params.set("service", opts.service);
  if (opts.audience) params.set("audience", opts.audience);
  const qs = params.toString();
  return `/contact${qs ? `?${qs}` : ""}`;
}
