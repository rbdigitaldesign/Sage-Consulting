import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/site-layout";

export const metadata: Metadata = {
  title: "Terms of use | Sage Consultancy",
  description:
    "The terms that govern your use of the Sage Consultancy website and our services.",
};

export default function TermsPage() {
  return (
    <SiteLayout>
        <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            Terms of use
        </h1>
        <p className="mt-4 text-neutral-700">
            Welcome to Sage Consultancy. These terms govern your access to and use
            of our website and any content, resources, or services we make
            available. By using this site, you agree to these terms.
        </p>

        <section className="mt-8">
            <h2 className="text-xl font-semibold">Who we are</h2>
            <p className="mt-2 text-neutral-700">
            Sage Consultancy provides strategy, capability-building and
            design-led services to start-ups, not-for-profits and corporates with
            an interest in social impact (“services”). References to “we”, “us” or
            “our” mean Sage Consultancy.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Using this website</h2>
            <ul className="mt-2 list-disc space-y-2 pl-6 text-neutral-700">
            <li>
                You must use the site lawfully and not attempt to disrupt, probe or
                scrape it beyond normal browsing.
            </li>
            <li>
                Content on this site is provided for general information only and is
                not legal, financial or professional advice.
            </li>
            <li>
                We may change, suspend or withdraw any part of the site without
                notice.
            </li>
            </ul>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Engaging our services</h2>
            <p className="mt-2 text-neutral-700">
            Any engagement for consulting services will be governed by a separate
            written proposal or agreement. If there is a conflict between that
            agreement and these terms, the agreement takes precedence.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Intellectual property</h2>
            <p className="mt-2 text-neutral-700">
            Unless stated otherwise, all site materials (text, graphics, logos and
            layouts) are our intellectual property or used with permission. You
            may not reproduce or adapt them without prior written consent. Client
            trade marks remain the property of the respective owners.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Confidentiality</h2>
            <p className="mt-2 text-neutral-700">
            We handle non-public information shared with us in confidence and use
            it only for the purpose of delivering the services, subject to our
            Privacy Policy.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Third-party links</h2>
            <p className="mt-2 text-neutral-700">
            Links to third-party websites are provided for convenience only. We do
            not control or endorse those sites and are not responsible for their
            content or practices.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">No warranties</h2>
            <p className="mt-2 text-neutral-700">
            The site is provided “as is”. To the fullest extent permitted by law,
            we exclude all warranties and representations, express or implied,
            including accuracy, reliability and fitness for a particular purpose.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Limitation of liability</h2>
            <p className="mt-2 text-neutral-700">
            To the extent permitted by law, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the site.
            Nothing in these terms limits liability that cannot be excluded by
            law.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Changes</h2>
            <p className="mt-2 text-neutral-700">
            We may update these terms from time to time. The “last updated” date
            reflects the latest changes.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Contact</h2>
            <p className="mt-2 text-neutral-700">
            Questions about these terms:{" "}
            <a className="text-primary underline" href="mailto:enquiries@sageconsultancy.au">
                enquiries@sageconsultancy.au
            </a>
            .
            </p>
            <p className="mt-2 text-sm text-neutral-500">Last updated: {new Date().getFullYear()}</p>
        </section>
        </main>
    </SiteLayout>
  );
}
