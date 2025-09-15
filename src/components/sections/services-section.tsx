
"use client";

import Image from "next/image";
import { AudienceGuard } from "@/components/audience-guard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle, BarChart, Users, FileText, Rocket, Building, HeartHandshake, Scale, DollarSign, Target, ClipboardList, Briefcase, Award, Gem, Shield, GitBranch, Lightbulb, UserCheck, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const corporateServicesStrategy = [
  { id: "corp-1", title: "Strategy", secondaryTitle: "Social Impact Strategy", description: "Design a credible social impact strategy aligned with business objectives.", icon: <FileText /> },
  { id: "corp-6", title: "Strategy", secondaryTitle: "Legacy Programs", description: "Build flagship initiatives that last beyond one-off campaigns.", icon: <Award /> },
];

const corporateServicesImpact = [
    { id: "corp-2", title: "Impact", secondaryTitle: "Social Impact Programs", description: "Co-create high-impact social initiatives with clear goals and outcomes.", icon: <Users /> },
    { id: "corp-4", title: "Impact", secondaryTitle: "Partnership Brokering", description: "Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations.", icon: <CheckCircle /> },
];

const corporateServicesActivate = [
    { id: "corp-3", title: "Activate", secondaryTitle: "Employee Engagement & Volunteering", description: "Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention.", icon: <HeartHandshake /> },
    { id: "corp-5", title: "Activate", secondaryTitle: "Innovation Labs", description: "Innovation workshops to pilot new approaches with measurable benefits.", icon: <Rocket /> },
    { id: "corp-9", title: "Activate", secondaryTitle: "Outsourced Specialist Expertise", description: "Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation.", icon: <UserCheck /> },
    { id: "corp-10", title: "Activate", secondaryTitle: "Stakeholder Engagement", description: "Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support", icon: <MessageSquare /> },
];

const corporateServicesMeasure = [
    { id: "corp-7", title: "Measure & Review", secondaryTitle: "Impact Measurement & Reporting", description: "Define clear metrics for Social ROI & impact, with transparent reporting frameworks.", icon: <BarChart /> },
    { id: "corp-8", title: "Measure & Review", secondaryTitle: "Impact Storytelling & Communications", description: "Share social impact results with customers, boards, and stakeholders.", icon: <ClipboardList /> },
];

const nfpServicesStrategy = [
  { id: "nfp-6", title: "Strategy", secondaryTitle: "Strategic Growth & Planning", description: "Develop clear strategies, measurable goals, and an actionable business plan.", icon: <Target /> },
  { id: "nfp-4", title: "Strategy", secondaryTitle: "Operational Efficiency & Governance Reviews", description: "Operational systems, staffing resources, risk review, processes and policy audits..", icon: <BarChart /> },
  { id: "nfp-10", title: "Strategy", secondaryTitle: "Crisis and Change Management", description: "Rapid support and structured change plan direction.", icon: <GitBranch /> },
  { id: "nfp-9", title: "Strategy", secondaryTitle: "Board Facilitation", description: "Strategic alignment, board effectiveness and goal-setting workshops and facilitation.", icon: <Shield /> },
];

const nfpServicesExecution = [
  { id: "nfp-8", title: "Execution", secondaryTitle: "Philanthropy & Major Donor Engagement", description: "Secure high-value relationships to attract lasting partnerships.", icon: <Gem /> },
  { id: "nfp-2", title: "Execution", secondaryTitle: "Awareness & Engagement Strategies", description: "Marketing strategy, brand refresh, communications and messaging, target audience, media and digital presence.", icon: <Users /> },
  { id: "nfp-11", title: "Execution", secondaryTitle: "Program & Service Design", description: "Innovation workshops, create project frameworks with KPIs and messaging to drive impact & attract funding.", icon: <Lightbulb /> },
  { id: "nfp-13", title: "Execution", secondaryTitle: "On-demand Consultancy", description: "Flexible, strategic support when you need it, reduce staffing overheads while scaling impact.", icon: <Users /> },
];

const nfpServicesImpactAndPrograms = [
    { id: "nfp-1", title: "Impact & Innovation", secondaryTitle: "Fundraising & Diversification", description: "Grants, philanthropy, sponsorship, fundraising events, fee-for-service models and value-aligned partnerships.", icon: <DollarSign /> },
    { id: "nfp-5", title: "Impact & Innovation", secondaryTitle: "Project Management & Delivery", description: "Project management from innovative concept to delivery - within budget and on time.", icon: <Briefcase /> },
];

const nfpServicesMeasure = [
    { id: "nfp-7", title: "Measure & Review", secondaryTitle: "Impact Measurement & Reporting Frameworks", description: "Social Impact measures and outcomes, clear impact indicators, data collection and reporting cadence. ", icon: <ClipboardList /> },
    { id: "nfp-12", title: "Measure & Review", secondaryTitle: "Impact Reporting Collateral", description: "Create stakeholder updates and annual reports that highlight outcomes and build trust.", icon: <FileText /> },
];

const startupServices = [
  { id: "su-1", title: "Idea Validation", secondaryTitle: "Test your idea", description: "Brainstorming workshops, viability and social impact assessment, market demand.", icon: <Rocket /> },
  { id: "su-2", title: "Strategic Planning", secondaryTitle: "Strategic Planning", description: "Shape your vision, mission, and values into a clear strategic plan for long-term growth.", icon: <CheckCircle /> },
  { id: "su-3", title: "Legal & Governance", secondaryTitle: "Legal & Governance", description: "Structure setup, ACNC registration, constitution, board duties.", icon: <Scale /> },
  { id: "su-4", title: "Funding & Revenue", secondaryTitle: "Funding & Revenue", description: "Identify grants, philanthropy, and earned income streams.", icon: <DollarSign /> },
  { id: "su-5", title: "Pitching", secondaryTitle: "Pitch with Impact", description: "Build showcase decks and narratives that resonate with funders.", icon: <FileText /> },
  { id: "su-6", title: "Networking", secondaryTitle: "Networks & Partnerships", description: "Warm introductions into our 250+ stakeholder network.", icon: <Users /> },
  { id: "su-7", title: "Branding", secondaryTitle: "Branding & Market Fit", description: "Define your identity and positioning.", icon: <Target /> },
  { id: "su-8", title: "HR", secondaryTitle: "HR and Staffing", description: "Plan roles and responsibilities for early growth.", icon: <ClipboardList /> }
];

type Service = { id: string, title: string, secondaryTitle?: string, description: string, icon: React.ReactNode };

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
                    <CardHeader>
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            {service.icon}
                        </div>
                        <CardTitle className="font-headline text-xl">
                            {service.title}
                            {service.secondaryTitle && <div className="text-sm font-normal text-muted-foreground mt-1">{service.secondaryTitle}</div>}
                        </CardTitle>
                    </CardHeader>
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
                        <h3 className="font-headline text-xl font-bold text-primary">{service.secondaryTitle || service.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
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
                {renderServiceGrid(startupServices)}
            </div>
        </AudienceGuard>
      </div>
    </section>
  );
}
