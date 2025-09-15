
"use client";

import Image from "next/image";
import { AudienceGuard } from "@/components/audience-guard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle, BarChart, Users, FileText, Rocket, Building, HeartHandshake, Scale, DollarSign, Target, ClipboardList, Briefcase, Award, Gem, Shield, GitBranch, Lightbulb, UserCheck, MessageSquare, Network, BrainCircuit, BookUser } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CategoryBadge } from "@/components/ui/category-badge";

const corporateServicesStrategy = [
  { id: "corp-1", title: "Strategy", category: "Strategy", secondaryTitle: "Social Impact Strategy", description: "Design a credible social impact strategy aligned with business objectives.", icon: <FileText /> },
  { id: "corp-6", title: "Strategy", category: "Strategy", secondaryTitle: "Legacy Programs", description: "Build flagship initiatives that last beyond one-off campaigns.", icon: <Award /> },
];

const corporateServicesImpact = [
    { id: "corp-2", title: "Impact", category: "Impact", secondaryTitle: "Social Impact Programs", description: "Co-create high-impact social initiatives with clear goals and outcomes.", icon: <Users /> },
    { id: "corp-4", title: "Impact", category: "Impact", secondaryTitle: "Partnership Brokering", description: "Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations.", icon: <CheckCircle /> },
];

const corporateServicesActivate = [
    { id: "corp-3", title: "Activate", category: "Activate", secondaryTitle: "Employee Engagement & Volunteering", description: "Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention.", icon: <HeartHandshake /> },
    { id: "corp-5", title: "Activate", category: "Activate", secondaryTitle: "Innovation Labs", description: "Innovation workshops to pilot new approaches with measurable benefits.", icon: <Rocket /> },
    { id: "corp-9", title: "Activate", category: "Activate", secondaryTitle: "Outsourced Specialist Expertise", description: "Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation.", icon: <UserCheck /> },
    { id: "corp-10", title: "Activate", category: "Activate", secondaryTitle: "Stakeholder Engagement", description: "Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support", icon: <MessageSquare /> },
];

const corporateServicesMeasure = [
    { id: "corp-7", title: "Measure & Review", category: "Measure & Review", secondaryTitle: "Impact Measurement & Reporting", description: "Define clear metrics for Social ROI & impact, with transparent reporting frameworks.", icon: <BarChart /> },
    { id: "corp-8", title: "Measure & Review", category: "Measure & Review", secondaryTitle: "Impact Storytelling & Communications", description: "Share social impact results with customers, boards, and stakeholders.", icon: <ClipboardList /> },
];

const nfpServicesStrategy = [
  { id: "nfp-6", title: "Strategy", category: "Strategy", secondaryTitle: "Strategic Growth & Planning", description: "Develop clear strategies, measurable goals, and an actionable business plan.", icon: <Target /> },
  { id: "nfp-4", title: "Strategy", category: "Strategy", secondaryTitle: "Operational Efficiency & Governance Reviews", description: "Operational systems, staffing resources, risk review, processes and policy audits..", icon: <BarChart /> },
  { id: "nfp-10", title: "Strategy", category: "Strategy", secondaryTitle: "Crisis and Change Management", description: "Rapid support and structured change plan direction.", icon: <GitBranch /> },
  { id: "nfp-9", title: "Strategy", category: "Strategy", secondaryTitle: "Board Facilitation", description: "Strategic alignment, board effectiveness and goal-setting workshops and facilitation.", icon: <Shield /> },
];

const nfpServicesExecution = [
  { id: "nfp-8", title: "Execution", category: "Execution", secondaryTitle: "Philanthropy & Major Donor Engagement", description: "Secure high-value relationships to attract lasting partnerships.", icon: <Gem /> },
  { id: "nfp-2", title: "Execution", category: "Execution", secondaryTitle: "Awareness & Engagement Strategies", description: "Marketing strategy, brand refresh, communications and messaging, target audience, media and digital presence.", icon: <Users /> },
  { id: "nfp-11", title: "Execution", category: "Execution", secondaryTitle: "Program & Service Design", description: "Innovation workshops, create project frameworks with KPIs and messaging to drive impact & attract funding.", icon: <Lightbulb /> },
  { id: "nfp-13", title: "Execution", category: "Execution", secondaryTitle: "On-demand Consultancy", description: "Flexible, strategic support when you need it, reduce staffing overheads while scaling impact.", icon: <Users /> },
];

const nfpServicesImpactAndPrograms = [
    { id: "nfp-1", title: "Impact & Innovation", category: "Impact & Innovation", secondaryTitle: "Fundraising & Diversification", description: "Grants, philanthropy, sponsorship, fundraising events, fee-for-service models and value-aligned partnerships.", icon: <DollarSign /> },
    { id: "nfp-5", title: "Impact & Innovation", category: "Impact & Innovation", secondaryTitle: "Project Management & Delivery", description: "Project management from innovative concept to delivery - within budget and on time.", icon: <Briefcase /> },
];

const nfpServicesMeasure = [
    { id: "nfp-7", title: "Measure & Review", category: "Measure & Review", secondaryTitle: "Impact Measurement & Reporting", description: "Social Impact measures and outcomes, clear impact indicators, data collection and reporting cadence. ", icon: <ClipboardList /> },
    { id: "nfp-12", title: "Measure & Review", category: "Measure & Review", secondaryTitle: "Impact Reporting Collateral", description: "Create stakeholder updates and annual reports that highlight outcomes and build trust.", icon: <FileText /> },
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

type Service = { id: string, title: string, category: string, secondaryTitle?: string, description: string, icon: React.ReactNode };

const ServiceCard = ({ 
    service, 
    isRevealed,
    onToggle,
    className 
}: { 
    service: Service, 
    isRevealed: boolean,
    onToggle: () => void,
    className?: string 
}) => {
    return (
        <div 
            className={cn("group relative h-64 w-full overflow-hidden rounded-lg cursor-pointer", className)}
            onClick={onToggle}
        >
            <motion.div 
                className="relative h-full w-full"
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ duration: 0.2 }}
            >
                {/* Base Card */}
                <Card className="flex h-full flex-col items-center justify-center text-center p-4">
                     <div className="relative h-full w-full pt-8 sm:pt-10">
                        <CategoryBadge label={service.category} />
                        <CardHeader className="p-0">
                            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                {service.icon}
                            </div>
                            <CardTitle className="font-headline text-xl">
                                {service.title}
                                {service.secondaryTitle && <div className="text-sm font-normal text-muted-foreground mt-1">{service.secondaryTitle}</div>}
                            </CardTitle>
                        </CardHeader>
                    </div>
                </Card>

                {/* Revealed Content Overlay */}
                <AnimatePresence>
                {isRevealed && (
                    <motion.div
                        className="absolute inset-0 flex h-full w-full flex-col items-center justify-center bg-card p-6 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <div className="relative h-full w-full pt-8 sm:pt-10">
                            <CategoryBadge label={service.category} />
                            <h3 className="font-headline text-xl font-bold text-primary">{service.secondaryTitle || service.title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
                        </div>
                    </motion.div>
                )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export function ServicesSection() {
  const [revealedCardId, setRevealedCardId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setRevealedCardId(prevId => (prevId === id ? null : id));
  };
  
  const renderServiceGrid = (services: Service[], gridClass: string = "grid-cols-1 md:grid-cols-2 lg:grid-cols-4") => (
    <div className={cn("grid gap-8", gridClass)}>
        {services.map((service) => (
            <ServiceCard 
                key={service.id}
                service={service}
                isRevealed={revealedCardId === service.id}
                onToggle={() => handleToggle(service.id)}
            />
        ))}
    </div>
  );

  return (
    <section id="services" className="bg-secondary/30 pb-16 pt-8 sm:pb-24 sm:pt-12">
      <div className="container mx-auto max-w-7xl px-4">
        <AudienceGuard segment="Corporate">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold text-primary">Our Services</h2>
                 <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Practical strategies and solutions to bring clarity to your vision</p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {corporateServicesStrategy.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {corporateServicesImpact.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {corporateServicesActivate.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {corporateServicesMeasure.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
            </div>
        </AudienceGuard>

        <AudienceGuard segment="NFP">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold text-primary">Our Services</h2>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {nfpServicesStrategy.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {nfpServicesExecution.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {nfpServicesImpactAndPrograms.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
                {nfpServicesMeasure.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        isRevealed={revealedCardId === service.id}
                        onToggle={() => handleToggle(service.id)}
                    />
                ))}
            </div>
        </AudienceGuard>

        <AudienceGuard segment="Startup">
            <div className="text-center mb-12">
                <h2 className="font-headline text-4xl font-bold text-primary">Our Services</h2>
                 <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Practical strategies and solutions to bring clarity to your vision</p>
            </div>
            <div className="mt-12">
                {renderServiceGrid(startupServices, "grid-cols-1 md:grid-cols-2 lg:grid-cols-5")}
            </div>
        </AudienceGuard>
      </div>
    </section>
  );
}
