import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review the productreviews.review Terms of Service covering intellectual property, third-party SaaS pricing accuracy, disclaimers, and limitation of liability.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/terms`,
    siteName: "productreviews.review",
    title: "Terms of Service | productreviews.review",
    description:
      "Terms and conditions governing use of the productreviews.review AI and SaaS comparison directory.",
  },
};

export default function TermsPage() {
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
            Terms of Service
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Legal Agreement · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          By accessing or reading content published on productreviews.review,
          you agree to the following terms governing use of our reviews,
          comparisons, and informational resources.
        </p>
      </header>

      <div className="mt-8 space-y-8 border border-zinc-200 bg-white p-6 text-base leading-relaxed text-zinc-700 sm:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            1. Informational Purpose &amp; Acceptance
          </h2>
          <p className="mt-3">
            productreviews.review provides independent software research,
            editorial reviews, pricing summaries, and alternatives directories
            strictly for general informational purposes. Nothing on this site
            constitutes legal, financial, procurement, or enterprise security
            compliance advice.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            2. Intellectual Property
          </h2>
          <p className="mt-3">
            All original review copy, scoring tables, site architecture, and
            comparison commentary published on productreviews.review remain the
            intellectual property of productreviews.review and may not be
            scraped, republished in bulk, or redistributed commercially without
            prior written consent. All third-party product names, logos, and
            trademarks belong exclusively to their respective owners and are
            referenced purely for descriptive identification and editorial
            comparison.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            3. Accuracy of Third-Party Software Pricing &amp; Features
          </h2>
          <p className="mt-3">
            SaaS vendors and AI providers frequently adjust subscription pricing,
            credit quotas, free tier limits, and regional availability. While we
            verify vendor documentation regularly, productreviews.review cannot
            guarantee real-time parity with every vendor checkout screen. Always
            confirm final plan pricing, seat terms, and data-retention policies
            directly on the official software provider&apos;s website before
            subscribing.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            4. Disclaimer of Warranties
          </h2>
          <p className="mt-3">
            This website and its contents are provided on an &ldquo;as is&rdquo;
            and &ldquo;as available&rdquo; basis without warranties of any kind,
            either express or implied, including warranties of merchantability,
            fitness for a particular purpose, or non-infringement.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            5. Limitation of Liability
          </h2>
          <p className="mt-3">
            To the fullest extent permitted by applicable law,
            productreviews.review and its contributors shall not be liable for
            any direct, indirect, incidental, consequential, or special damages
            resulting from your reliance on information published on this site
            or from transactions conducted with third-party software vendors
            linked from our pages.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            6. Updates &amp; Contact
          </h2>
          <p className="mt-3">
            We may revise these Terms of Service periodically; updates take
            effect upon posting with a revised date above. Questions regarding
            these terms may be sent to{" "}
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
