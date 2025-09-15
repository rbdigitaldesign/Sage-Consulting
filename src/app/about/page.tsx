
import { SiteLayout } from "@/components/layout/site-layout";
import Image from "next/image";
import { CtaSection } from "@/components/sections/cta-section";
import { CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
    return (
        <SiteLayout>
            <main className="flex-1 bg-background">
              {/* Hero Section */}
              <section className="bg-secondary/30">
                <div className="container mx-auto max-w-7xl px-4 py-16 text-center sm:py-24">
                  <h1 className="font-headline text-4xl font-bold text-primary sm:text-5xl">
                    Clarity in Action. Strategy With Impact.
                  </h1>
                  <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                    We don’t just advise on how to create social impact - we’ve built it.
                  </p>
                </div>
              </section>

              <div className="container mx-auto max-w-7xl space-y-20 px-4 py-16 sm:py-24">
                {/* About Us Section */}
                <section id="about-us">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
                        <div className="max-w-4xl">
                            <h2 className="font-headline text-3xl font-bold text-primary">Our Story</h2>
                            <div className="mt-6 space-y-6 text-lg text-muted-foreground">
                                <p>
                                    Sage Consultancy was founded by <strong>Rikki Cooke</strong>, a social entrepreneur and consultant who knows first-hand what it takes to turn a grassroots idea into a thriving, multi-million-dollar charity.
                                </p>
                                <p>
                                    As the founding CEO of <strong>Treasure Boxes</strong>, Rikki built one of South Australia’s fastest-growing charities from scratch — supporting thousands of children and families every year. That lived experience, combined with academic grounding in social work, business, and governance, means Sage Consultancy is built on practical know-how, not theory alone.
                                </p>
                            </div>
                        </div>
                        <div className="relative h-96 w-full overflow-hidden rounded-xl shadow-xl">
                            <Image
                                src="https://i.imgur.com/mz2qenS.png"
                                alt="Team collaborating on a project"
                                fill
                                className="object-cover"
                                data-ai-hint="team collaboration"
                            />
                        </div>
                    </div>

                    <div className="mt-12 rounded-lg p-8" style={{ backgroundColor: '#DCE5E2' }}>
                      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                          <div className="space-y-6">
                              <h3 className="font-headline text-3xl font-bold text-primary text-center">Start-ups</h3>
                              <div className="space-y-4 text-lg text-muted-foreground">
                                  <ul className="list-disc space-y-2 pl-6">
                                    <li><strong>Strategy:</strong> Turning ideas into impact with clear strategic pathways.</li>
                                    <li><strong>Execute:</strong> Strategic plan, governance, and policies sorted without the headaches.</li>
                                    <li><strong>Impact:</strong> Innovative programs with clearly defined social outcomes and impact.</li>
                                    <li><strong>Define:</strong> Define your niche, craft your pitch, vision and mission.</li>
                                  </ul>
                              </div>
                          </div>
                          <div className="space-y-6">
                              <h3 className="font-headline text-3xl font-bold text-primary text-center">NFPs</h3>
                              <div className="space-y-4 text-lg text-muted-foreground">
                                  <ul className="list-disc space-y-2 pl-6">
                                    <li><strong>Strategy:</strong> Achieve more with less by finding efficient ways to scale without hiring extra staff.</li>
                                    <li><strong>Execute:</strong> Unlock new revenue streams beyond grants to keep your doors open and impact growing.</li>
                                    <li><strong>Impact:</strong> Design programs people care about — relevant, fundable, and measurable.</li>
                                    <li><strong>Elevate:</strong> Create innovative awareness campaigns that cut through and put your cause in front of the right people.</li>
                                  </ul>
                              </div>
                          </div>
                          <div className="space-y-6">
                              <h3 className="font-headline text-3xl font-bold text-primary text-center">Corporates</h3>
                              <div className="space-y-4 text-lg text-muted-foreground">
                                  <ul className="list-disc space-y-2 pl-6">
                                    <li><strong>Strategy:</strong> Build giving programs (CSRs) your team loves - boosting morale and engagement.</li>
                                    <li><strong>Execute:</strong> Partner with purpose - connect with NFPs in ways that achieve real, visible outcomes.</li>
                                    <li><strong>Impact:</strong> Create legacy programs that cement your organisation’s role as a genuine changemaker.</li>
                                    <li><strong>Measurable:</strong> Link business goals to impact so every dollar spent delivers returns for brand and community.</li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                    </div>

                     <div className="mt-12 space-y-6">
                        <h3 className="font-headline text-3xl font-bold text-primary text-center">What We Bring</h3>
                         <div className="mt-8">
                            <Card className="bg-white p-8">
                                <ul className="grid gap-6 text-muted-foreground md:grid-cols-2">
                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Hands-on Leadership Experience</strong> - From founding to scaling, we know the challenges from the inside.</span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Specialist Expertise</strong> - Governance, funding, Social Impact Strategy, innovation, program design, & more.</span>
                                  </li>

                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Solid Qualifications</strong> - Backed by tertiary education and advanced industry training to ground our practice.</span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Proven Tools</strong> - Practical, evidence-based strategies that cut through noise and deliver results.</span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Human Understanding</strong> - Because social impact is about people - not just policies and tickboxes.</span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                                    <span><strong>Trusted Track Record</strong> – Recognised for delivering results with transparency, accountability, and integrity.</span>
                                  </li>
                                </ul>
                            </Card>
                        </div>
                         <p className="text-lg text-muted-foreground">
                            If you’re ready to turn good intentions into measurable outcomes and be recognised as a true champion of change, we’re here to help make it happen.
                        </p>
                    </div>

                </section>

                {/* About Me Section */}
                <section id="about-me">
                  <div className="rounded-lg p-8" style={{ backgroundColor: '#DCE5E2' }}>
                    <div className="grid grid-cols-1 items-stretch gap-12 md:grid-cols-3">
                      <div className="md:col-span-2">
                        <h2 className="font-headline text-4xl font-bold text-primary">Our Founder</h2>
                        <p className="mt-4 font-headline text-2xl text-muted-foreground">Rikki Cooke</p>
                        <p className="font-headline text-xl text-muted-foreground">Founder & Principal Consultant, Sage Consultancy</p>
                        <p className="font-headline text-lg text-muted-foreground">BBehavSc | MSW | MBA | MAICD</p>
                        <div className="mt-6 space-y-4 text-lg text-muted-foreground">
                            <p>
                                For more than a decade, I’ve worked in the thick of building and leading organisations that change lives. I’ve seen how aligned collaboration can turn despair into hope for disadvantaged communities. Through Sage Consultancy, I now bring this experience to others — whether you’re a solo founder with a small idea or a business leader ready to pioneer a flagship program. My role is to help you cut through the noise, bring clarity to your vision, and build something bold, practical, and impactful.
                            </p>
                            <p>
                                At the heart of it all, I believe real change is possible when people come together with courage and creativity. If that sounds like the kind of work you want to do, I’d love to work with you.
                            </p>
                        </div>
                      </div>
                      <div className="relative min-h-[40rem] w-full overflow-hidden rounded-xl shadow-xl md:col-span-1">
                        <Image
                            src="https://i.imgur.com/0LRcS2k.png"
                            alt="Rikki Cooke, Founder and CEO of Sage Consultancy"
                            fill
                            className="object-cover"
                            style={{ objectPosition: 'center top' }}
                            data-ai-hint="portrait professional"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Looking Ahead Section */}
                <section>
                    <div className="rounded-lg p-8" style={{ backgroundColor: '#DCE5E2' }}>
                        <div className="space-y-6 text-center">
                            <h3 className="font-headline text-3xl font-bold text-primary">Looking Ahead</h3>
                            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
                                Sage Consultancy is powered directly by Rikki’s expertise, supported by a network of trusted collaborators. Over time, Sage will grow into a broader practice - bringing in additional consultants, sector specialists, and partners - while holding true to the same values: integrity, partnership, and measurable impact.
                            </p>
                        </div>
                    </div>
                </section>

              </div>
              <CtaSection />
            </main>
        </SiteLayout>
    );
}
