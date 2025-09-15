import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/site-layout";

export const metadata: Metadata = {
  title: "Privacy policy | Sage Consultancy",
  description:
    "How Sage Consultancy collects, uses and protects personal information.",
};

export default function PrivacyPage() {
  return (
    <SiteLayout>
        <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            Privacy policy
        </h1>

        <section className="mt-4 text-neutral-700">
            <p>
            We respect your privacy. This policy explains how we collect, use and
            protect personal information when you browse this site, make an
            enquiry or work with us.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">What we collect</h2>
            <ul className="mt-2 list-disc space-y-2 pl-6 text-neutral-700">
            <li>Contact details you give us (name, email, organisation, role).</li>
            <li>
                Project information shared during discovery, proposals or delivery.
            </li>
            <li>
                Usage and analytics data (pages viewed, device, approximate
                location). This may be gathered via cookies or similar technologies.
            </li>
            </ul>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">How we use information</h2>
            <ul className="mt-2 list-disc space-y-2 pl-6 text-neutral-700">
            <li>To respond to enquiries and deliver services.</li>
            <li>To improve our website, content and client experience.</li>
            <li>To send updates you have opted in to receive (you can unsubscribe at any time).</li>
            </ul>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Legal bases</h2>
            <p className="mt-2 text-neutral-700">
            We process personal information based on consent, our legitimate
            interests in operating and improving the site, and to perform a
            contract where applicable.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Sharing</h2>
            <p className="mt-2 text-neutral-700">
            We do not sell personal information. We may share it with trusted
            service providers who help us operate the site and deliver services.
            For example, we use Resend for sending transactional emails from our
            contact form, and may use other providers for hosting and analytics.
            These providers are bound by appropriate confidentiality and
            data-processing terms.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">International transfers</h2>
            <p className="mt-2 text-neutral-700">
            Our providers may store or process data in other countries. Where
            required, we take steps to ensure an adequate level of protection.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Retention</h2>
            <p className="mt-2 text-neutral-700">
            We keep personal information only as long as needed for the purposes
            above or to meet legal/contractual obligations, after which it is
            securely deleted or anonymised.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Your rights</h2>
            <p className="mt-2 text-neutral-700">
            Depending on your location, you may have rights to access, correct,
            delete, restrict or object to processing of your personal information,
            and to withdraw consent. To exercise these rights, contact us using
            the details below.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Cookies</h2>
            <p className="mt-2 text-neutral-700">
            We use essential cookies for site functionality and optional analytics
            cookies to understand usage. You can control cookies in your browser
            settings.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Children</h2>
            <p className="mt-2 text-neutral-700">
            Our site and services are not directed to children under 16, and we do
            not knowingly collect their data.
            </p>
        </section>

        <section className="mt-6">
            <h2 className="text-xl font-semibold">Contact us</h2>
            <p className="mt-2 text-neutral-700">
            Privacy enquiries:{" "}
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
