import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "Affiliate Disclosure — FTC Transparency & Editorial Independence",
  description:
    "FTC-compliant Affiliate Disclosure for productreviews.review explaining how referral links work at zero extra cost to readers and why partner commissions never influence reviews.",
  alternates: {
    canonical: `${SITE_URL}/affiliate-disclosure`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/affiliate-disclosure`,
    siteName: "productreviews.review",
    title: "Affiliate Disclosure | productreviews.review",
    description:
      "Full transparency on SaaS affiliate partnerships, display ads, and our strict editorial independence policy.",
  },
};

export default function AffiliateDisclosurePage() {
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
            Affiliate Disclosure
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          FTC Compliance &amp; Transparency · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          Affiliate Disclosure
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          In accordance with U.S. Federal Trade Commission (FTC) guidelines and
          international consumer transparency standards, this page explains how
          productreviews.review funds independent software research.
        </p>
      </header>

      <div className="mt-8 space-y-8 border border-zinc-200 bg-white p-6 text-base leading-relaxed text-zinc-700 sm:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            How Partner Links Work
          </h2>
          <p className="mt-3">
            productreviews.review participates in select SaaS and AI affiliate
            and referral partner programs. When you click an outbound CTA button
            such as &ldquo;Visit Official Website&rdquo; (marked with{" "}
            <span className="font-mono text-sm">
              rel=&quot;nofollow sponsored noopener&quot;
            </span>
            ) and subsequently start a paid trial or subscription, we may earn a
            referral commission from the software provider.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-zinc-950">
              Zero extra cost to you:
            </strong>{" "}
            Using a referral link never increases the subscription price you pay
            to any vendor. In some cases, partner links may route to standard
            introductory trials or published public plans.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Editorial Independence Guarantee
          </h2>
          <p className="mt-3">
            Affiliate partnerships and display advertising (including Google
            AdSense placements) never dictate our editorial ratings, pros and
            cons, comparison winners, or alternatives rankings:
          </p>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm sm:text-base">
            <li>
              Every tool is scored using the identical 10-point rubric published
              on our{" "}
              <Link
                href="/editorial-methodology"
                className="font-medium text-blue-700 hover:underline"
              >
                Editorial Methodology
              </Link>{" "}
              page—whether or not a vendor offers an affiliate program.
            </li>
            <li>
              Tools without partner programs regularly outrank affiliate-enabled
              competitors when their product quality, pricing fairness, or
              reliability scores higher.
            </li>
            <li>
              Negative trade-offs, usage cap frustrations, and pricing drawbacks
              are documented candidly on every review page.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Questions About Our Disclosures
          </h2>
          <p className="mt-3">
            If you have questions about how any review or partner link on
            productreviews.review is structured, please contact our editorial
            team at{" "}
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
