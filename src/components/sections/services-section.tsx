
"use client";

import { useEffect, useRef, useState } from "react";
import { useSegment } from "@/contexts/segment-context";
import { cn } from "@/lib/utils";
import { 
    BarChart, Users, FileText, Rocket, Building, HeartHandshake, Scale, DollarSign, Target, 
    ClipboardList, Briefcase, Award, Gem, Shield, GitBranch, Lightbulb, UserCheck, 
    MessageSquare, Network, BrainCircuit, BookUser 
} from "lucide-react";
import { CategoryBadge } from "@/components/ui/category-badge";

const corporateServices = [
  { id: "corp-1", title: "Social Impact (CSR) Strategy", category: "Strategy", description: "Design a credible social impact strategy aligned with business objectives.", icon: <FileText /> },
  { id: "corp-6", title: "Legacy Programs", category: "Strategy", description: "Build flagship initiatives that last beyond one-off campaigns.", icon: <Award /> },
  { id: "corp-2", title: "Social Impact Programs", category: "Impact", description: "Co-create high-impact social initiatives with clear goals and outcomes.", icon: <Users /> },
  { id: "corp-4", title: "Partnership Brokering", category: "Impact", description: "Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations.", icon: <HeartHandshake /> },
  { id: "corp-3", title: "Employee Engagement & Volunteering", category: "Activate", description: "Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention.", icon: <Users /> },
  { id: "corp-5", title: "Innovation Labs", category: "Activate", description: "Innovation workshops to pilot new approaches with measurable benefits.", icon: <Rocket /> },
  { id: "corp-9", title: "Outsourced Specialist Expertise", category: "Activate", description: "Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation.", icon: <UserCheck /> },
  { id: "corp-10", title: "Stakeholder Engagement", category: "Activate", description: "Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support", icon: <MessageSquare /> },
  { id: "corp-7", title: "Impact Measurement & Reporting", category: "Measure & Review", description: "Define clear metrics for Social ROI & impact, with transparent reporting frameworks.", icon: <BarChart /> },
  { id: "corp-8", title: "Impact Storytelling & Communications", category: "Measure & Review", description: "Share social impact results with customers, boards, and stakeholders.", icon: <ClipboardList /> },
];

const nfpServices = [
  { id: "nfp-6", title: "Strategic Growth & Planning", category: "Strategy", description: "Develop clear strategies, measurable goals, and an actionable business plan.", icon: <Target /> },
  { id: "nfp-4", title: "Operational Efficiency & Governance Reviews", category: "Strategy", description: "Operational systems, staffing resources, risk review, processes and policy audits..", icon: <Shield /> },
  { id: "nfp-10", title: "Crisis and Change Management", category: "Strategy", description: "Rapid support and structured change plan direction.", icon: <GitBranch /> },
  { id: "nfp-9", title: "Board Facilitation", category: "Strategy", description: "Strategic alignment, board effectiveness and goal-setting workshops and facilitation.", icon: <Users /> },
  { id: "nfp-8", title: "Philanthropy & Major Donor Engagement", category: "Execution", description: "Secure high-value relationships to attract lasting partnerships.", icon: <Gem /> },
  { id: "nfp-2", title: "Awareness & Engagement Strategies", category: "Execution", description: "Marketing strategy, brand refresh, communications and messaging, target audience, media and digital presence.", icon: <MessageSquare /> },
  { id: "nfp-11", title: "Program & Service Design", category: "Execution", description: "Innovation workshops, create project frameworks with KPIs and messaging to drive impact & attract funding.", icon: <Lightbulb /> },
  { id: "nfp-13", title: "On-demand Consultancy", category: "Execution", description: "Flexible, strategic support when you need it, reduce staffing overheads while scaling impact.", icon: <UserCheck /> },
  { id: "nfp-1", title: "Fundraising & Diversification", category: "Impact & Innovation", description: "Grants, philanthropy, sponsorship, fundraising events, fee-for-service models and value-aligned partnerships.", icon: <DollarSign /> },
  { id: "nfp-5", title: "Project Management & Delivery", category: "Impact & Innovation", description: "Project management from innovative concept to delivery - within budget and on time.", icon: <Briefcase /> },
  { id: "nfp-7", title: "Impact Measurement & Reporting", category: "Measure & Review", description: "Social Impact measures and outcomes, clear impact indicators, data collection and reporting cadence. ", icon: <BarChart /> },
  { id: "nfp-12", title: "Impact Reporting Collateral", category: "Measure & Review", description: "Create stakeholder updates and annual reports that highlight outcomes and build trust.", icon: <FileText /> },
];

const startupServices = [
  { id: "su-1", title: "Test Your Idea", category: "Strategy", description: "Check if your concept stacks up with sector insights, competitor scans, common pitfalls, and clever shortcuts.", icon: <Rocket /> },
  { id: "su-2", title: "Strategic Planning", category: "Strategy", description: "Turn your vision, mission, and values into a practical plan for growth.", icon: <BrainCircuit /> },
  { id: "su-3", title: "Legal & Governance Foundations", category: "Strategy", description: "Get the essentials sorted — structure setup, ACNC registration, constitution, and board duties.", icon: <Scale /> },
  { id: "su-4", title: "Funding Pathways & Revenue Streams", category: "Impact & Innovation", description: "Explore grants, philanthropy, sponsorship, fundraising, and creative ways to bring money in.", icon: <DollarSign /> },
  { id: "su-5", title: "Pitch with Impact", category: "Execution", description: "Craft decks and stories that grab attention and win over funders.", icon: <FileText /> },
  { id: "su-6", title: "Network & Partnership Building", category: "Execution", description: "Tap into our 250+ strong network for warm introductions and connections.", icon: <Network /> },
  { id: "su-7", title: "Branding & Market Fit", category: "Execution", description: "Define your identity, messaging, and place in the market.", icon: <Target /> },
  { id: "su-8", title: "People Power (HR & Volunteers)", category: "Execution", description: "Plan early roles, responsibilities, and volunteer needs to kickstart your team.", icon: <Users /> },
  { id: "su-9", title: "Stakeholder & Community Engagement", category: "Execution", description: "Map out who matters most, how to reach them, and when.", icon: <ClipboardList /> },
  { id: "su-10", title: "Flexible Support", category: "Execution", description: "On-demand expert help when you need it — cutting costs and speeding up launch.", icon: <BookUser /> }
];

const servicesByAudience = {
    Startup: startupServices,
    NFP: nfpServices,
    Corporate: corporateServices,
}

type Service = typeof startupServices[0];

function ServiceCard({
  service,
  isExpanded,
  onToggle,
}: {
  service: Service;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Collapse when clicking outside the entire grid
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (isExpanded && cardRef.current && !cardRef.current.contains(e.target as Node)) {
        // This check is tricky. The parent will handle closing.
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [isExpanded, onToggle]);


  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onClick={onToggle}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle()}
      className={cn(
        "group relative h-64 w-full cursor-pointer select-none rounded-lg outline-none",
        "[perspective:1000px]"
      )}
    >
      <div
        className={cn(
          "relative h-full w-full rounded-lg bg-card text-card-foreground shadow-sm transition-transform duration-500",
          "[transform-style:preserve-3d]",
          isExpanded ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* FRONT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-lg bg-card p-6 text-center [backface-visibility:hidden]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {service.icon}
          </div>
          <h3 className="font-headline text-xl text-primary">{service.title}</h3>
          <CategoryBadge label={service.category} />
        </div>

        {/* BACK */}
        <div className="absolute inset-0 rounded-lg bg-card p-6 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-sm text-muted-foreground">{service.description}</p>
          <CategoryBadge label={service.category} />
        </div>
      </div>
    </div>
  );
}


export function ServicesSection() {
  const { segment } = useSegment();
  const services = servicesByAudience[segment] || startupServices;
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (gridRef.current && !gridRef.current.contains(event.target as Node)) {
            setExpandedId(null);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <section id="services" className="bg-secondary/30 pb-16 pt-8 sm:pb-24 sm:pt-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold text-primary">Our Services</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Practical strategies and solutions to bring clarity to your vision</p>
        </div>
        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {services.map((service) => (
                <ServiceCard
                    key={service.id}
                    service={service}
                    isExpanded={expandedId === service.id}
                    onToggle={() => setExpandedId(expandedId === service.id ? null : service.id)}
                />
            ))}
        </div>
      </div>
    </section>
  );
}
