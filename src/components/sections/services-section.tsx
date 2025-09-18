
"use client";

import { useSegment } from "@/contexts/segment-context";
import { 
    BarChart, Users, FileText, Rocket, Building, HeartHandshake, Scale, DollarSign, Target, 
    ClipboardList, Briefcase, Award, Gem, Shield, GitBranch, Lightbulb, UserCheck, 
    MessageSquare, Network, BrainCircuit, BookUser 
} from "lucide-react";
import { ServiceCard } from "@/components/sections/service-card";

const corporateServices = [
  { id: "corp-1", title: "Social Impact (CSR) Strategy", category: "Strategy", summary: "Design a credible social impact strategy aligned with business objectives.", icon: <FileText /> },
  { id: "corp-6", title: "Legacy Programs", category: "Strategy", summary: "Build flagship initiatives that last beyond one-off campaigns.", icon: <Award /> },
  { id: "corp-2", title: "Social Impact Programs", category: "Impact & Innovation", summary: "Co-create high-impact social initiatives with clear goals and outcomes.", icon: <Users /> },
  { id: "corp-4", title: "Partnership Brokering", category: "Impact & Innovation", summary: "Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations.", icon: <HeartHandshake /> },
  { id: "corp-11", title: "Establish a Corporate Foundation", category: "Impact & Innovation", summary: "Build a lasting legacy by creating a structured foundation that channels your values into measurable community impact.", icon: <Building /> },
  { id: "corp-3", title: "Employee Engagement & Volunteering", category: "Execution", summary: "Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention.", icon: <Users /> },
  { id: "corp-5", title: "Innovation Labs", category: "Execution", summary: "Innovation workshops to pilot new approaches with measurable benefits.", icon: <Rocket /> },
  { id: "corp-9", title: "Outsourced Specialist Expertise", category: "Execution", summary: "Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation.", icon: <UserCheck /> },
  { id: "corp-10", title: "Stakeholder Engagement", category: "Execution", summary: "Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support", icon: <MessageSquare /> },
  { id: "corp-7", title: "Impact Measurement & Reporting", category: "Measure & Review", summary: "Define clear metrics for Social ROI & impact, with transparent reporting frameworks.", icon: <BarChart /> },
  { id: "corp-8", title: "Impact Storytelling & Communications", category: "Measure & Review", summary: "Share social impact results with customers, boards, and stakeholders.", icon: <ClipboardList /> },
];

const nfpServices = [
  { id: "nfp-6", title: "Strategic Growth & Planning", category: "Strategy", summary: "Develop clear strategies, measurable goals, and an actionable business plan.", icon: <Target /> },
  { id: "nfp-4", title: "Operational Efficiency & Governance Reviews", category: "Strategy", summary: "Operational systems, staffing resources, risk review, processes and policy audits..", icon: <Shield /> },
  { id: "nfp-10", title: "Crisis and Change Management", category: "Strategy", summary: "Rapid support and structured change plan direction.", icon: <GitBranch /> },
  { id: "nfp-9", title: "Board Facilitation", category: "Strategy", summary: "Strategic alignment, board effectiveness and goal-setting workshops and facilitation.", icon: <Users /> },
  { id: "nfp-8", title: "Philanthropy & Major Donor Engagement", category: "Execution", summary: "Secure high-value relationships to attract lasting partnerships.", icon: <Gem /> },
  { id: "nfp-2", title: "Awareness & Engagement Strategies", category: "Execution", summary: "Marketing strategy, brand refresh, communications and messaging, target audience, media and digital presence.", icon: <MessageSquare /> },
  { id: "nfp-11", title: "Program & Service Design", category: "Execution", summary: "Innovation workshops, create project frameworks with KPIs and messaging to drive impact & attract funding.", icon: <Lightbulb /> },
  { id: "nfp-13", title: "On-demand Consultancy", category: "Execution", summary: "Flexible, strategic support when you need it, reduce staffing overheads while scaling impact.", icon: <UserCheck /> },
  { id: "nfp-1", title: "Fundraising & Diversification", category: "Impact & Innovation", summary: "Grants, philanthropy, sponsorship, fundraising events, fee-for-service models and value-aligned partnerships.", icon: <DollarSign /> },
  { id: "nfp-5", title: "Project Management & Delivery", category: "Impact & Innovation", summary: "Project management from innovative concept to delivery - within budget and on time.", icon: <Briefcase /> },
  { id: "nfp-7", title: "Impact Measurement & Reporting", category: "Measure & Review", summary: "Social Impact measures and outcomes, clear impact indicators, data collection and reporting cadence. ", icon: <BarChart /> },
  { id: "nfp-12", title: "Impact Reporting Collateral", category: "Measure & Review", summary: "Create stakeholder updates and annual reports that highlight outcomes and build trust.", icon: <FileText /> },
];

const startupServices = [
  { id: "su-1", title: "Test Your Idea", category: "Strategy", summary: "Check if your concept stacks up with sector insights, competitor scans, common pitfalls, and clever shortcuts.", icon: <Rocket /> },
  { id: "su-2", title: "Strategic Planning", category: "Strategy", summary: "Turn your vision, mission, and values into a practical plan for growth.", icon: <BrainCircuit /> },
  { id: "su-3", title: "Legal & Governance Foundations", category: "Strategy", summary: "Get the essentials sorted — structure setup, ACNC registration, constitution, and board duties.", icon: <Scale /> },
  { id: "su-4", title: "Funding Pathways & Revenue Streams", category: "Impact & Innovation", summary: "Explore grants, philanthropy, sponsorship, fundraising, and creative ways to bring money in.", icon: <DollarSign /> },
  { id: "su-5", title: "Pitch with Impact", category: "Execution", summary: "Craft decks and stories that grab attention and win over funders.", icon: <FileText /> },
  { id: "su-6", title: "Network & Partnership Building", category: "Execution", summary: "Tap into our 250+ strong network for warm introductions and connections.", icon: <Network /> },
  { id: "su-7", title: "Branding & Market Fit", category: "Execution", summary: "Define your identity, messaging, and place in the market.", icon: <Target /> },
  { id: "su-8", "title": "People Power (HR & Volunteers)", category: "Execution", summary: "Plan early roles, responsibilities, and volunteer needs to kickstart your team.", icon: <Users /> },
  { id: "su-9", "title": "Stakeholder & Community Engagement", category: "Execution", summary: "Map out who matters most, how to reach them, and when.", icon: <ClipboardList /> },
  { id: "su-10", "title": "Flexible Support", category: "Execution", summary: "On-demand expert help when you need it — cutting costs and speeding up launch.", icon: <BookUser /> }
];

const servicesByAudience = {
    Startup: startupServices,
    NFP: nfpServices,
    Corporate: corporateServices,
}

export function ServicesSection() {
  const { segment } = useSegment();
  const services = servicesByAudience[segment as keyof typeof servicesByAudience] || startupServices;

  return (
    <section id="services" className="bg-secondary/30 pb-16 pt-8 sm:pb-24 sm:pt-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold text-primary">Our Services</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Practical strategies and solutions to bring clarity to your vision</p>
        </div>
        <ul
            role="list"
            className="
    mx-auto max-w-7xl
    grid gap-6
    [grid-template-columns:repeat(auto-fit,minmax(20rem,1fr))]
    justify-items-stretch
  "
        >
            {services.map((service) => (
                <ServiceCard
                    key={service.id}
                    id={service.id}
                    title={service.title}
                    summary={service.summary}
                    icon={service.icon}
                    category={service.category as any}
                />
            ))}
        </ul>
      </div>
    </section>
  );
}
