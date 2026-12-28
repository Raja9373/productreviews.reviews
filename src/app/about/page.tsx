import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "About Us — Independent AI & SaaS Benchmarking",
  description:
    "Learn about productreviews.review: our global editorial mission, software testing principles, pricing transparency, and commitment to unbiased AI & SaaS comparisons.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    siteName: "productreviews.review",
    title: "About Us | productreviews.review",
    description:
      "Independent AI tools, SaaS platforms, and digital product reviews built for global teams.",
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#aboutpage`,
      url: `${SITE_URL}/about`,
      name: "About productreviews.review",
      description:
        "Independent AI tools, SaaS platforms, and digital product reviews directory covering 100 platforms across 7 categories.",
      mainEntity: {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "productreviews.review",
        url: SITE_URL,
        email: "editorial@productreviews.review",
        publishingPrinciples: `${SITE_URL}/editorial-methodology`,
        description:
          "Independent software benchmarking publication evaluating AI and SaaS tools across pricing, features, UX, reliability, and documentation.",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_URL}/about` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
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
            About Us
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Publication Profile · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          About productreviews.review
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          An independent software intelligence directory helping founders,
          engineers, marketers, and creators choose modern AI and SaaS tools
          without marketing hype.
        </p>
      </header>

      <div className="mt-8 space-y-8 border border-zinc-200 bg-white p-6 text-base leading-relaxed text-zinc-700 sm:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Our Editorial Mission
          </h2>
          <p className="mt-3">
            Software buyers across North America, the United Kingdom, Europe, and
            Australia face thousands of AI and SaaS launches every quarter—most
            backed by aggressive claims and opaque usage-based pricing tiers.{" "}
            <strong className="font-semibold text-zinc-950">
              productreviews.review
            </strong>{" "}
            was built to simplify those buying decisions through structured,
            hands-on benchmarks, transparent tier-by-tier cost breakdowns, and
            honest alternative recommendations.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Global Editorial Team &amp; Testing Standards
          </h2>
          <p className="mt-3">
            Our distributed research contributors evaluate 100 platforms across
            seven core software categories: AI Writing, Video Production, Audio
            &amp; Voice, Design &amp; UI, Coding Assistants, Productivity
            Workspaces, and Organic Marketing. Every review examines real-world
            output consistency, billing edge cases, team governance controls, and
            day-to-day workflow friction rather than recycling vendor press
            releases.
          </p>
          <p className="mt-3">
            Because software tools evolve rapidly, we revisit pricing plans, free
            tier caps, and flagship model updates on an ongoing schedule and publish
            side-by-side comparisons so buyers can weigh trade-offs clearly before
            committing an annual seat budget.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Commitment to Independence
          </h2>
          <p className="mt-3">
            Editorial scores are never for sale. Vendors cannot pay to raise their
            rating, suppress documented cons, or secure top placement in our
            alternatives directories. Learn more about how we score software and
            fund our research below.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 border-t border-zinc-100 pt-6 text-sm">
            <Link
              href="/editorial-methodology"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
            >
              Read our Editorial Methodology
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/affiliate-disclosure"
              className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-blue-700 hover:underline"
            >
              View Affiliate Disclosure
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-blue-700 hover:underline"
            >
              Contact the Editorial Desk
            </Link>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-blue-700 hover:underline"
            >
              AI Stack Cost Calculator
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
