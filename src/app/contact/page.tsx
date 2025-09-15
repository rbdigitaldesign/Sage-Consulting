
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { SiteLayout } from '@/components/layout/site-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle, ArrowLeft } from 'lucide-react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { submitContactForm } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { AnimatePresence, motion } from 'framer-motion';
import { useSegment, type SegmentKey } from '@/contexts/segment-context';
import type { ServiceSlug } from '@/lib/contact-intent';

type Audience = 'Start up' | 'NFP' | 'Corporate' | 'Other';
type Kind = 'Service';

type Item = {
  id: string;
  title: string;
  kind: Kind;
  blurb: string;
};

type AudienceCatalogue = {
  offered: Item[];
};

const AUDIENCE_HEADING: Record<Audience, string> = {
  'Start up': 'Charity Founders & Entrepreneurs',
  'NFP': 'Established Not-For-Profits',
  'Corporate': 'For-Profits / Corporate Organisations',
  'Other': 'Other',
};

const STEP_2_TITLE: Record<Exclude<Audience, 'Other'>, string> = {
  'Start up': 'Step 2: What services are required for your Start-up?',
  'NFP': 'Step 2: What services are required for your NFP?',
  'Corporate': 'Step 2: What services are required for your organisation?',
};

const serviceSlugToId: Record<string, string> = {
    'discovery-session': 'nfp-other', // No direct match, default to message
    'sprint-projects': 'nfp-other',
    'ongoing-advisory': 'nfp-on-demand-consultancy',
    'strategy-review': 'co-csr-audit',
    'program-sprint': 'co-csr-strategy',
    'fit-call': 'su-other',
    'starter-sprint': 'su-other',
    'legal-governance': 'su-legal-governance',
    'social-impact-strategy': 'co-csr-strategy',
    'strategic-growth': 'nfp-strategic-growth',
};


const CATALOG: Record<Exclude<Audience, 'Other'>, AudienceCatalogue> = {
  'Start up': {
    offered: [
      { id: 'su-idea-validation', title: 'Test Your Idea', kind: 'Service', blurb: 'Check if your concept stacks up with sector insights, competitor scans, common pitfalls, and clever shortcuts.' },
      { id: 'su-strategic-planning', title: 'Strategic Planning', kind: 'Service', blurb: 'Turn your vision, mission, and values into a practical plan for growth.' },
      { id: 'su-legal-governance', title: 'Legal & Governance Foundations', kind: 'Service', blurb: 'Get the essentials sorted — structure setup, ACNC registration, constitution, and board duties.' },
      { id: 'su-funding-pathways', title: 'Funding Pathways & Revenue Streams', kind: 'Service', blurb: 'Explore grants, philanthropy, sponsorship, fundraising, and creative ways to bring money in.' },
      { id: 'su-pitch-impact', title: 'Pitch with Impact', kind: 'Service', blurb: 'Craft decks and stories that grab attention and win over funders.' },
      { id: 'su-network-partnership', title: 'Network & Partnership Building', kind: 'Service', blurb: 'Tap into our 250+ strong network for warm introductions and connections.' },
      { id: 'su-branding-market-fit', title: 'Branding & Market Fit', kind: 'Service', blurb: 'Define your identity, messaging, and place in the market.' },
      { id: 'su-people-power', title: 'People Power (HR & Volunteers)', kind: 'Service', blurb: 'Plan early roles, responsibilities, and volunteer needs to kickstart your team.' },
      { id: 'su-stakeholder-engagement', title: 'Stakeholder & Community Engagement', kind: 'Service', blurb: 'Map out who matters most, how to reach them, and when.' },
      { id: 'su-flexible-support', title: 'Flexible Support', kind: 'Service', blurb: 'On-demand expert help when you need it — cutting costs and speeding up launch.' },
      { id: 'su-other', title: 'Something else', kind: 'Service', blurb: ''},
    ],
  },
  'NFP': {
    offered: [
      { id: 'nfp-strategic-growth', title: 'Strategic Growth & Planning', kind: 'Service', blurb: 'Develop clear strategies, measurable goals, and an actionable business plan.' },
      { id: 'nfp-change-management', title: 'Crisis or Change Management Support', kind: 'Service', blurb: 'Rapid support and structured change plan direction.' },
      { id: 'nfp-board-facilitation', title: 'Board Facilitation', kind: 'Service', blurb: 'Strategic alignment, board effectiveness and goal-setting workshops and facilitation.' },
      { id: 'nfp-operational-efficiency', title: 'Operational Efficiency & Governance Reviews', kind: 'Service', blurb: 'Operational systems, staffing resources, risk review, processes and policy audits.' },
      { id: 'nfp-philanthropy', title: 'Philanthropy & Major Donor Engagement', kind: 'Service', blurb: 'Secure high-value relationships to attract lasting partnerships.' },
      { id: 'nfp-awareness-engagement', title: 'Awareness & Engagement Strategies', kind: 'Service', blurb: 'Marketing strategy, brand refresh, communications and messaging, target audience, media and digital presence.' },
      { id: 'nfp-program-design', title: 'Program & Service Design', kind: 'Service', blurb: 'Innovation workshops, create project frameworks with KPIs and messaging to drive impact & attract funding.' },
      { id: 'nfp-on-demand-consultancy', title: 'On-demand Consultancy', kind: 'Service', blurb: 'Flexible, strategic support when you need it, reduce staffing overheads while scaling impact.' },
      { id: 'nfp-fundraising', title: 'Fundraising & Diversification', kind: 'Service', blurb: 'Grants, philanthropy, sponsorship, fundraising events, fee-for-service models and value-aligned partnerships.' },
      { id: 'nfp-project-management', title: 'Project Management & Delivery', kind: 'Service', blurb: 'Project management from innovative concept to delivery - within budget and on time.' },
      { id: 'nfp-impact-measurement', title: 'Impact Measurement & Reporting Frameworks', kind: 'Service', blurb: 'Social Impact measures and outcomes, clear impact indicators, data collection and reporting cadence.' },
      { id: 'nfp-impact-reporting', title: 'Impact Reporting Collateral', kind: 'Service', blurb: 'Create stakeholder updates and annual reports that highlight outcomes and build trust.' },
      { id: 'nfp-other', title: 'Something else', kind: 'Service', blurb: ''},
    ],
  },
  'Corporate': {
    offered: [
      { id: 'co-csr-strategy', title: 'Social Impact (CSR) Strategy', kind: 'Service', blurb: 'Design a credible social impact strategy aligned with business objectives.' },
      { id: 'co-legacy-programs', title: 'Legacy Programs', kind: 'Service', blurb: 'Build flagship initiatives that last beyond one-off campaigns.' },
      { id: 'co-impact-programs', title: 'Social Impact Programs', kind: 'Service', blurb: 'Co-create high-impact social initiatives with clear goals and outcomes.' },
      { id: 'co-partnership-brokering', title: 'Partnership Brokering', kind: 'Service', blurb: 'Match your organisation with like-minded NFP partners to build authentic, sustainable collaborations.' },
      { id: 'co-employee-engagement', title: 'Employee Engagement & Volunteering', kind: 'Service', blurb: 'Workplace giving, volunteering, and team impact activities to strengthen culture and boost retention.' },
      { id: 'co-innovation-labs', title: 'Innovation Labs', kind: 'Service', blurb: 'Innovation workshops to pilot new approaches with measurable benefits.' },
      { id: 'co-outsourced-expertise', title: 'Outsourced Specialist Expertise', kind: 'Service', blurb: 'Fractional programme leads, advisory retainers, and innovation pods to reduce staffing costs while driving innovation.' },
      { id: 'co-stakeholder-engagement', title: 'Stakeholder Engagement', kind: 'Service', blurb: 'Map, engage, and manage Not-For-Profit stakeholders to ensure alignment, buy-in, and long-term support.' },
      { id: 'co-impact-measurement', title: 'Impact Measurement & Reporting', kind: 'Service', blurb: 'Define clear metrics for Social ROI & impact, with transparent reporting frameworks.' },
      { id: 'co-impact-storytelling', title: 'Impact Storytelling & Communications', kind: 'Service', blurb: 'Share social impact results with customers, boards, and stakeholders.' },
      { id: 'co-other', title: 'Something else', kind: 'Service', blurb: ''},
    ],
  },
};

const StepIndicator = ({ currentStep, step, title }: { currentStep: number; step: number; title: string }) => (
    <div className="flex items-center">
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep > step ? 'bg-green-200' : currentStep === step ? 'border-2 border-primary' : 'border-2 border-border'} ${currentStep > step ? 'text-primary' : currentStep === step ? 'text-primary' : 'text-muted-foreground'}`}>
            {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
        </div>
        <span className={`ml-4 text-sm font-medium ${currentStep >= step ? 'text-primary' : 'text-muted-foreground'}`}>{title}</span>
    </div>
);

function ContactFormContent() {
    const { toast } = useToast();
    const { executeRecaptcha } = useGoogleReCaptcha();
    const { segment, setSegment: setAudienceContext, isReady } = useSegment();
    const searchParams = useSearchParams();
    
    const [currentStep, setCurrentStep] = useState(1);
    const [audience, setAudience] = useState<Audience>('Start up');
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [isUnsure, setIsUnsure] = useState(false);
    
    // Form fields state
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [organisation, setOrganisation] = useState('');
    const [message, setMessage] = useState('');

    const [formState, setFormState] = useState<{ status: 'idle' | 'submitting' | 'success' | 'error'; message: string | null; }>({ status: 'idle', message: null });

    const urlService = searchParams.get("service") as ServiceSlug | null;
    const urlAudience = searchParams.get("audience") as SegmentKey | null;

    useEffect(() => {
        if (isReady) {
            const audienceToSet = urlAudience ? urlAudience : segment;
            const audienceMap: Record<SegmentKey, Audience> = { 'Startup': 'Start up', 'NFP': 'NFP', 'Corporate': 'Corporate' };
            
            if (audienceToSet && audienceMap[audienceToSet]) {
                const newAudience = audienceMap[audienceToSet];
                setAudience(newAudience);
                if (urlAudience) {
                    setAudienceContext(urlAudience);
                }
            }
        }
    }, [segment, isReady, urlAudience, setAudienceContext]);


    useEffect(() => {
        if (isReady && urlService && audience) {
            const serviceId = serviceSlugToId[urlService];
            const messageMap: Record<string, string> = {
                'discovery-session': "I'd like to book a Discovery Session.",
                'sprint-projects': "I'd like to learn more about Sprint Projects.",
                'fit-call': "I'd like to book a Fit Call.",
                'starter-sprint': "I'd like to learn more about a Starter Sprint.",
                'strategic-growth': "I'd like to book a Growth Strategy Call."
            };
    
            if (serviceId && audience !== 'Other' && CATALOG[audience].offered.some(s => s.id === serviceId)) {
                setSelectedServices(prev => [...new Set([...prev, serviceId])]);
                if(currentStep === 1) setCurrentStep(2);
            } else if (messageMap[urlService]) {
                setMessage(messageMap[urlService]);
                if(currentStep === 1) setCurrentStep(3);
            }
        }
    }, [urlService, isReady, audience, currentStep]);

    const currentCatalogue = audience !== 'Other' ? CATALOG[audience] : undefined;

    const handleAudienceChange = (value: Audience) => {
        if (audience !== value) {
            setSelectedServices([]);
            setIsUnsure(false);
        }
        setAudience(value);
        const audienceKeyMap: Record<string, SegmentKey> = { 'Start up': 'Startup', 'NFP': 'NFP', 'Corporate': 'Corporate' };
        if (audienceKeyMap[value]) {
            setAudienceContext(audienceKeyMap[value] as SegmentKey);
        }
    };

    const toggleService = (id: string) => {
        setIsUnsure(false);
        setSelectedServices(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const handleUnsureToggle = (checked: boolean) => {
        setIsUnsure(checked);
        if (checked) {
            setSelectedServices([]);
        }
    };
    
    const canContinueStep2 = selectedServices.length > 0 || isUnsure;
    const itemsSelectedCount = isUnsure ? 1 : selectedServices.length;

    const nextStep = () => {
        if (currentStep === 1 && audience === 'Other') {
            setCurrentStep(3); // Skip to step 3 if audience is 'Other'
        } else {
            setCurrentStep(prev => prev + 1);
        }
    };
    const prevStep = () => {
        if (currentStep === 3 && audience === 'Other') {
            setCurrentStep(1); // Go back to step 1 if audience was 'Other'
        } else {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState({ status: 'submitting', message: null });

        if (!executeRecaptcha) {
            console.error("reCAPTCHA not ready");
            setFormState({ status: 'error', message: "reCAPTCHA is not ready. Please try again." });
            return;
        }

        const token = await executeRecaptcha("contactForm");

        let selectedTitles: string[];
        if (audience === 'Other') {
            selectedTitles = ["Other"];
        } else if (isUnsure) {
            selectedTitles = ["Unsure at this stage"];
        } else {
            selectedTitles = selectedServices.map(id => {
                const service = currentCatalogue?.offered.find(s => s.id === id);
                return service ? service.title : id;
            });
        }
        
        const result = await submitContactForm({
            firstName,
            lastName,
            email,
            phone,
            company: organisation,
            message: message,
            audienceSegment: audience === 'Start up' ? 'Startup' : audience,
            services: selectedTitles,
            token,
        });

        if (result.success) {
            setFormState({ status: 'success', message: result.message });
        } else {
            setFormState({ status: 'error', message: result.error });
            toast({
                variant: "destructive",
                title: "Submission Failed",
                description: result.error,
            });
        }
    };
    
    return (
        <>
            <SiteLayout>
                <main className="flex-1 bg-background">
                    <section className="bg-secondary/30 py-16 sm:py-24">
                        <div className="container mx-auto max-w-4xl px-4 text-center">
                            <h1 className="font-headline text-4xl font-bold text-primary sm:text-5xl">
                                Let's Start a Conversation
                            </h1>
                            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                                Complete the short form below to outline your enquiry. We're here to help.
                            </p>
                        </div>
                    </section>

                    <section id="contact-form" className="py-16 sm:py-24">
                        <div className="container mx-auto max-w-2xl px-4">
                           <Card className="bg-white">
                                {formState.status === 'success' ? (
                                    <CardContent className="p-8 text-center">
                                        <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                                        <h3 className="mt-4 font-headline text-2xl font-bold">Thank You!</h3>
                                        <p className="mt-2 text-muted-foreground">{formState.message}</p>
                                        <Button 
                                            onClick={() => {
                                                setFormState({ status: 'idle', message: null});
                                                setCurrentStep(1);
                                                setSelectedServices([]);
                                                setIsUnsure(false);
                                                setFirstName('');
                                                setLastName('');
                                                setEmail('');
                                                setPhone('');
                                                setOrganisation('');
                                                setMessage('');
                                            }} 
                                            className="mt-6"
                                        >
                                            Start new enquiry
                                        </Button>
                                    </CardContent>
                                ) : (
                                    <>
                                        <div className="mb-8 flex justify-between p-6 pb-0">
                                            <StepIndicator currentStep={currentStep} step={1} title="Audience" />
                                            <StepIndicator currentStep={currentStep} step={2} title="Services" />
                                            <StepIndicator currentStep={currentStep} step={3} title="Your Details" />
                                        </div>
                                        <CardContent className="p-6">
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={currentStep}
                                                    initial={{ opacity: 0, x: 50 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -50 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    {currentStep === 1 && (
                                                        <div>
                                                            <CardHeader className="px-0">
                                                                <CardTitle>Step 1: Confirm your enquiry type</CardTitle>
                                                                <CardDescription>We've pre-selected an audience based on your browsing. Feel free to change it if it's not correct.</CardDescription>
                                                            </CardHeader>
                                                            <RadioGroup
                                                                onValueChange={(value) => handleAudienceChange(value as Audience)}
                                                                value={audience}
                                                                className="space-y-4"
                                                            >
                                                                {Object.keys(AUDIENCE_HEADING).map(aud => (
                                                                    <Label key={aud} htmlFor={aud} className="flex items-center space-x-4 rounded-md border p-4 hover:bg-accent has-[:checked]:bg-accent has-[:checked]:border-primary transition-colors cursor-pointer">
                                                                        <RadioGroupItem value={aud} id={aud} />
                                                                        <span>{AUDIENCE_HEADING[aud as Audience]}</span>
                                                                    </Label>
                                                                ))}
                                                            </RadioGroup>
                                                            <div className="mt-6 flex justify-end">
                                                                <Button onClick={nextStep}>Continue</Button>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {currentStep === 2 && currentCatalogue && (
                                                        <div>
                                                            <CardHeader className="px-0">
                                                                <CardTitle>{STEP_2_TITLE[audience as Exclude<Audience, 'Other'>]}</CardTitle>
                                                                <CardDescription>Select all that apply to your needs.</CardDescription>
                                                            </CardHeader>
                                                            <div className="space-y-4">
                                                                {currentCatalogue.offered.map(item => (
                                                                    <div key={item.id} className="flex items-start space-x-3 rounded-md border p-4">
                                                                        <Checkbox
                                                                            id={item.id}
                                                                            checked={selectedServices.includes(item.id)}
                                                                            onCheckedChange={() => toggleService(item.id)}
                                                                        />
                                                                        <div className="grid gap-1.5 leading-none">
                                                                            <label htmlFor={item.id} className="font-medium cursor-pointer">{item.title}</label>
                                                                            {item.blurb && <p className="text-sm text-muted-foreground">{item.blurb}</p>}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                                <div className="flex items-start space-x-3 rounded-md border p-4">
                                                                    <Checkbox
                                                                        id="unsure"
                                                                        checked={isUnsure}
                                                                        onCheckedChange={(checked) => handleUnsureToggle(!!checked)}
                                                                    />
                                                                    <div className="grid gap-1.5 leading-none">
                                                                        <label htmlFor="unsure" className="font-medium cursor-pointer">Unsure at this stage</label>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="mt-6 flex justify-between">
                                                                <Button variant="outline" onClick={prevStep}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
                                                                <Button onClick={nextStep} disabled={!canContinueStep2}>
                                                                    Continue ({itemsSelectedCount} selected)
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {currentStep === 3 && (
                                                        <form onSubmit={handleSubmit}>
                                                            <CardHeader className="px-0">
                                                                <CardTitle>Step 3: Your details</CardTitle>
                                                                <CardDescription>Please provide your contact information.</CardDescription>
                                                            </CardHeader>
                                                            <div className="space-y-4">
                                                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                                    <div>
                                                                        <Label htmlFor="firstName">First Name</Label>
                                                                        <Input id="firstName" value={firstName} onChange={e => setFirstName(e.target.value)} required placeholder="Jane" />
                                                                    </div>
                                                                    <div>
                                                                        <Label htmlFor="lastName">Last Name (optional)</Label>
                                                                        <Input id="lastName" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Doe" />
                                                                    </div>
                                                                </div>
                                                                <div>
                                                                    <Label htmlFor="email">Email Address</Label>
                                                                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="jane.doe@example.com" />
                                                                </div>
                                                                <div>
                                                                    <Label htmlFor="phone">Phone Number (optional)</Label>
                                                                    <Input id="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="0400 123 456" />
                                                                </div>
                                                                <div>
                                                                    <Label htmlFor="organisation">Company / Organisation</Label>
                                                                    <Input id="organisation" value={organisation} onChange={e => setOrganisation(e.target.value)} placeholder="Your Company Inc." />
                                                                </div>
                                                                <div>
                                                                    <Label htmlFor="message">Message (optional)</Label>
                                                                    <Textarea id="message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Is there anything else you'd like to add?" rows={5} />
                                                                </div>
                                                                <div className="space-y-4 pt-4">
                                                                  <p className="text-xs text-muted-foreground text-center">
                                                                      This site is protected by reCAPTCHA and the Google
                                                                      {' '}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy Policy</a> and
                                                                      {' '}<a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline">Terms of Service</a> apply.
                                                                  </p>
                                                                  <div className="flex justify-between">
                                                                      <Button variant="outline" onClick={prevStep}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
                                                                      <Button type="submit" disabled={formState.status === 'submitting' || !executeRecaptcha}>
                                                                          {formState.status === 'submitting' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                                          Submit Enquiry
                                                                      </Button>
                                                                  </div>
                                                                </div>
                                                            </div>
                                                        </form>
                                                    )}
                                                </motion.div>
                                            </AnimatePresence>
                                        </CardContent>
                                    </>
                                )}
                            </Card>
                        </div>
                    </section>
                </main>
            </SiteLayout>
        </>
    );
}

function ContactPageWrapper() {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  if (!siteKey) {
    return (
        <SiteLayout>
            <main className="flex-1 bg-background py-16 sm:py-24">
                <div className="container mx-auto max-w-4xl px-4">
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-destructive text-center">
                                reCAPTCHA is not configured. Please add NEXT_PUBLIC_RECAPTCHA_SITE_KEY to your environment variables.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </SiteLayout>
    );
  }

  return (
      <GoogleReCaptchaProvider reCaptchaKey={siteKey} scriptProps={{
          async: false,
          defer: false,
          appendTo: 'head',
          nonce: undefined
      }}>
          <ContactFormContent />
      </GoogleReCaptchaProvider>
  )
}

export default function ContactPage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <ContactPageWrapper />
        </React.Suspense>
    );
}
