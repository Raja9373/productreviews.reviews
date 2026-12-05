import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "Privacy Policy — AdSense, Cookies, GDPR & CCPA",
  description:
    "Read the productreviews.review Privacy Policy covering Google AdSense DoubleClick DART cookies, opt-out links, analytics, log files, GDPR, and CCPA rights.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/privacy-policy`,
    siteName: "productreviews.review",
    title: "Privacy Policy | productreviews.review",
    description:
      "How productreviews.review collects, stores, and protects visitor data in compliance with Google AdSense, GDPR, and CCPA.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-zinc-500">
          <li>
            <Link href="/" className="hover:text-zinc-950">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            Privacy Policy
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Legal &amp; Compliance · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          This Privacy Policy explains how productreviews.review handles
          information, advertising cookies, analytics, and user privacy rights
          for visitors worldwide.
        </p>
      </header>

      <div className="mt-8 space-y-8 border border-zinc-200 bg-white p-6 text-base leading-relaxed text-zinc-700 sm:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            1. Information We Collect &amp; Log Files
          </h2>
          <p className="mt-3">
            Like most independent digital publications, productreviews.review
            follows standard server log practices. Information recorded in
            access logs may include internet protocol (IP) addresses, browser
            type, internet service provider (ISP), date and time stamps,
            referring/exit pages, and aggregate click metrics. This technical
            data is not linked to personally identifiable profiles and is used
            solely to maintain security, prevent abuse, and understand broad
            readership trends.
          </p>
          <p className="mt-3">
            When you voluntarily submit our{" "}
            <Link href="/contact" className="text-blue-700 hover:underline">
              Contact Form
            </Link>{" "}
            or email us directly, we collect only the name, email address, and
            inquiry details you provide so we can reply to your request.
            Interactive features such as our reader star-rating widget store
            your preferences locally in your browser&apos;s{" "}
            <span className="font-mono text-sm">localStorage</span> and are not
            transmitted to external profiling servers.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            2. Google AdSense &amp; DoubleClick DART Cookies
          </h2>
          <p className="mt-3">
            productreviews.review displays advertising served by third-party
            networks including{" "}
            <strong className="font-semibold text-zinc-950">
              Google AdSense
            </strong>
            . Third-party vendors, including Google, use cookies (such as the
            DoubleClick DART cookie) to serve ads based on a visitor&apos;s
            prior visits to productreviews.review and other websites across the
            internet.
          </p>
          <p className="mt-3">
            Google&apos;s use of advertising cookies enables it and its partners
            to serve relevant advertisements to our readers. You may opt out of
            personalized advertising at any time by visiting{" "}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 underline underline-offset-2"
            >
              Google Ads Settings
            </a>{" "}
            or by opting out of third-party vendor cookie usage via{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 underline underline-offset-2"
            >
              www.aboutads.info/choices
            </a>
            . You can also manage or disable cookies directly within your
            browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            3. Analytics &amp; Outbound Affiliate Links
          </h2>
          <p className="mt-3">
            We measure aggregate page performance and Core Web Vitals to keep
            comparison pages fast and reliable. Our site also contains outbound
            partner links marked with{" "}
            <span className="font-mono text-sm">rel=&quot;nofollow sponsored noopener&quot;</span>.
            Once you click an outbound link to a third-party SaaS vendor, that
            vendor&apos;s own privacy policy and cookie practices govern your
            session on their domain.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            4. GDPR Rights (EEA &amp; UK Visitors)
          </h2>
          <p className="mt-3">
            If you reside in the European Economic Area (EEA) or the United
            Kingdom, you hold specific rights under the General Data Protection
            Regulation (GDPR) and UK GDPR, including:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base">
            <li>The right to access copies of your personal data we hold.</li>
            <li>The right to request correction of inaccurate information.</li>
            <li>The right to request erasure of your personal data (&ldquo;right to be forgotten&rdquo;).</li>
            <li>The right to restrict or object to our processing of your data.</li>
            <li>The right to data portability and the right to withdraw consent where processing relies on consent.</li>
            <li>The right to lodge a complaint with your local data protection supervisory authority.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            5. CCPA / CPRA Rights (California Visitors)
          </h2>
          <p className="mt-3">
            Under the California Consumer Privacy Act (CCPA) and CPRA,
            California residents have the right to:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base">
            <li>
              Request disclosure of the categories and specific pieces of
              personal information collected about them.
            </li>
            <li>
              Request deletion of personal information collected directly from
              them, subject to legal exceptions.
            </li>
            <li>
              Opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of
              personal information for cross-context behavioral advertising via
              Google Ads Settings or browser privacy signals.
            </li>
            <li>
              Receive equal service and pricing without discrimination for
              exercising any CCPA privacy right.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            6. Contact for Privacy Requests
          </h2>
          <p className="mt-3">
            To exercise any GDPR, UK GDPR, or CCPA right, or to ask questions
            about this Privacy Policy, email{" "}
            <a
              href="mailto:editorial@productreviews.review"
              className="font-mono text-sm font-semibold text-blue-700 hover:underline"
            >
              editorial@productreviews.review
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
