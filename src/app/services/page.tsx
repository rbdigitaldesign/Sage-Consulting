
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout/site-layout';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AudienceGuard } from '@/components/audience-guard';
import { CtaSection } from '@/components/sections/cta-section';
import { WaysToEngageSection } from '@/components/sections/ways-to-engage-section';
import { ExampleOutcomesSmart } from '@/components/sections/example-outcomes-smart';

const servicesData = {
  Startup: {
    title: "Charity Founders & Entrepreneurs",
    services: [
      { title: "Idea Validation & Innovation Workshops", details: "Concept testing, sector insights, competitor analysis, common pitfalls & innovative shortcuts." },
      { title: "Legal & Governance Setup", details: "Set up for ABN, ASIC, ACNC, DGR pathways, organisational structure, governance and Board formation (if required)." },
      { title: "Strategic & Business Planning", details: "Create or review your vision & mission statements, value sets, KPIs, risk, governance and operational policies. 12 months to 5 year plans." },
      { title: "Funding Pathways", details: "Grant mapping, philanthropy, fundraising campaigns and events, sponsorship, fee-for-service models, and innovative revenue streams." },
      { title: "Market Positioning, Branding & Communications Guidance", details: "May include niche value proposition, key messaging development, brand identity and tone of voice, and a practical communications and media plan." },
      { title: "Stakeholder & Community Engagement Planning", details: "Stakeholder mapping, outreach channels and cadence, engagement calendar and feedback loops." },
      { title: "Roadmap Development", details: "From 30-day quick wins to 5-year growth strategies." },
      { title: "Flexible Consultancy Support", details: "Fractional leadership, time-boxed sprints, and campaign and project support to reduce staffing costs and accelerate launch." }
    ],
  },
  NFP: {
    title: "Established Not-for-Profits",
    services: [
        { title: "Strategic Growth & Planning", details: "Develop clear strategies, measurable goals, and an actionable business plan." },
        { title: "Capacity Building", details: "Strengthen governance, operational systems, and staff capability for long-term growth." },
        { title: "Crisis and Change Management", details: "Rapid support and structured change plan direction." },
        { title: "Board Strategy & Innovation", details: "Strengthen board effectiveness, strategic focus, and innovation for sustainable impact." },
        { title: "Philanthropy & Major Donor Engagement", details: "Secure high-value relationships to attract lasting partnerships." },
        { title: "Corporate Partnership Readiness", details: "Build and pitch value to attract and secure lasting corporate partnerships." },
        { title: "Programs & Services", details: "Create innovative programs and serivces that drive impact and attract funding." },
        { title: "Fundraising & Diversification", details: "Funding diversification from fundraisers & services, to donations & business partnerships." },
        { title: "Grant Writing & Support", details: "Expert assistance with grant applications to maximise your chances of funding success." },
        { title: "Project Management & Delivery", details: "Project management from innovative concept to delivery - within budget and on time." },
        { title: "Impact Measurement & Evaluation", details: "Build reporting frameworks, track outcomes & ROI, align to ACNC & funder expectations." },
        { title: "Impact Reporting Collateral", details: "Create stakeholder updates and annual reports that highlight outcomes and build trust." },
    ],
  },
  Corporate: {
    title: "For-Profits / Corporate Organisations",
    services: [
      { title: "Social Impact (CSR) Design", details: "Design a credible social impact strategy aligned with business objectives." },
      { title: "Legacy Programs", details: "Build flagship initiatives that last beyond one-off campaigns." },
      { title: "Social Impact Programs", details: "Co-create high-impact social initiatives with clear goals and outcomes." },
      { title: "Partnership Brokering", details: "Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations." },
      { title: "Employee Engagement & Volunteering", details: "Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention." },
      { title: "Innovation Labs", details: "Innovation workshops to pilot new approaches with measurable benefits." },
      { title: "Outsourced Specialist Expertise", details: "Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation." },
      { title: "Stakeholder Engagement", details: "Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support" },
      { title: "Impact Measurement & Reporting", details: "Define clear metrics for Social ROI & impact, with transparent reporting frameworks." },
      { title: "Impact Storytelling & Communications", details: "Share social impact results with customers, boards, and stakeholders." },
    ],
  }
};

const faqs = [
  { q: 'What kind of clients do you work with?', a: 'We work with entrepreneurs, charities, social enterprises, and corporates who want to make a meaningful difference. Whether you’re registering your first charity, growing an established NFP, or embedding social purpose into your business, we’ll meet you where you’re at and help you take the next step with confidence.' },
  { q: 'How long does a typical engagement last?', a: 'It depends on your needs. A short project like a CSR audit or funding sprint might take just a few weeks, while larger partnerships - such as scaling a not-for-profit or embedding a full social impact strategy - can run over months or years. We’ll always agree clear timelines up front so you know what to expect' },
  { q: 'Do you offer one-off consultations?', a: 'Yes. Our Discovery Sessions and targeted workshops are perfect if you need clarity on a specific challenge or idea. Many clients start here, then choose to move into a sprint or longer-term engagement once they’re clear on next steps.' },
  { q: 'What are your fees?', a: 'Our fees are project-based and designed to match your stage and budget. Startups often begin with fixed-fee sprints, while larger NFPs and corporates may prefer retainers or tailored packages. After your Discovery Session, we’ll provide a clear proposal - no hidden costs, no surprises.' },
  {
    q: 'How do we get started?',
    a: (
        <>
            The best way to start is by filling out our{' '}
            <Link href="/contact" className="text-primary underline">
                contact form
            </Link>
            . We’ll schedule a free, no-obligation discovery call to discuss your needs and see how we can help. We’ll spend 20–30 minutes talking through your goals, challenges, and opportunities, and you’ll leave with practical next steps. If it’s a good fit, we’ll map a project plan together.
        </>
    )
  },
];

const FaqItem = ({ q, a }: { q: string; a: React.ReactNode }) => {
    const [open, setOpen] = useState(false);
    return (
        <div className="border-b">
            <button
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
                onClick={() => setOpen(o => !o)}
            >
                <span>{q}</span>
                <ChevronDown className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <div className="pb-4 text-muted-foreground">{a}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const ServicesContent = ({ data }: { data: typeof servicesData.Startup }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
    >
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold text-primary">{data.title}</h2>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Services Offered</CardTitle>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {data.services.map((service, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-lg font-semibold text-left">{service.title}</AccordionTrigger>
                            {service.details && (
                                <AccordionContent>{service.details}</AccordionContent>
                            )}
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    </motion.div>
);

export default function ServicesPage() {
    return (
        <SiteLayout>
            <main className="flex-1 bg-background">
                <section className="bg-secondary/30 py-16 sm:py-24">
                    <div className="container mx-auto max-w-4xl px-4 text-center">
                        <h1 className="font-headline text-4xl font-bold text-primary sm:text-5xl">
                            Our Services
                        </h1>
                        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                            We help startups, established not-for-profits, and corporates build strategies that maximise social impact, funding, and sustainability. Whether you’re launching, scaling, or embedding social purpose into your business, our services are designed to meet you where you are.
                        </p>
                    </div>
                </section>

                <section className="py-16 sm:py-24">
                    <div className="container mx-auto max-w-4xl px-4">
                        <AnimatePresence mode="wait">
                            <AudienceGuard key="Startup" segment="Startup">
                                <ServicesContent data={servicesData.Startup} />
                            </AudienceGuard>
                            <AudienceGuard key="NFP" segment="NFP">
                                <ServicesContent data={servicesData.NFP} />
                            </AudienceGuard>
                            <AudienceGuard key="Corporate" segment="Corporate">
                                <ServicesContent data={servicesData.Corporate} />
                            </AudienceGuard>
                        </AnimatePresence>
                    </div>
                </section>

                <ExampleOutcomesSmart />

                <WaysToEngageSection />

                <section id="faq" className="bg-secondary/30 py-16 sm:py-24">
                    <div className="container mx-auto max-w-4xl px-4">
                        <div className="text-center">
                            <h2 className="font-headline text-3xl font-bold text-primary">Frequently Asked Questions</h2>
                        </div>
                        <div className="mx-auto mt-8 max-w-3xl">
                            {faqs.map((faq, i) => (
                                <FaqItem key={i} q={faq.q} a={faq.a} />
                            ))}
                        </div>
                    </div>
                </section>
                <CtaSection />
            </main>
        </SiteLayout>
    );
}
