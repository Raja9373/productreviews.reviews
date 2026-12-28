import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "Editorial Methodology — How We Test & Score Software",
  description:
    "Discover how productreviews.review evaluates AI and SaaS platforms on our weighted 10-point scoring rubric covering features, UX, pricing value, reliability, and support.",
  alternates: {
    canonical: `${SITE_URL}/editorial-methodology`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/editorial-methodology`,
    siteName: "productreviews.review",
    title: "Editorial Methodology | productreviews.review",
    description:
      "Transparent 10-point scoring rubric, hands-on testing protocols, and editorial independence standards.",
  },
};

const SCORING_WEIGHTS = [
  {
    criterion: "Feature Depth & Innovation",
    weight: "25%",
    description:
      "Assesses core model or workflow capability, breadth of practical automation, API/integration depth, and how meaningfully the product solves real business bottlenecks compared to category rivals.",
  },
  {
    criterion: "Pricing & Value for Money",
    weight: "25%",
    description:
      "Evaluates transparent tier structure, free plan or trial fairness, seat cost vs. usage limits, hidden credit burn risks, and return on investment for solo buyers and teams.",
  },
  {
    criterion: "Ease of Use & UX",
    weight: "20%",
    description:
      "Measures onboarding speed, interface clarity, keyboard/workflow ergonomics, collaboration polish, and learning curve for non-technical and technical users alike.",
  },
  {
    criterion: "Performance & Reliability",
    weight: "15%",
    description:
      "Tracks generation speed, output consistency under complex prompts or multi-file workloads, uptime stability, and privacy/security controls such as training opt-outs and SSO.",
  },
  {
    criterion: "Customer Support & Documentation",
    weight: "15%",
    description:
      "Reviews help center clarity, onboarding templates, responsiveness of support channels, changelog frequency, and enterprise compliance documentation.",
  },
] as const;

const methodologySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/editorial-methodology#webpage`,
      url: `${SITE_URL}/editorial-methodology`,
      name: "How We Test & Score AI & SaaS Tools",
      description:
        "Weighted 10-point editorial scoring rubric, pricing verification schedule, and corrections policy for productreviews.review.",
      publisher: {
        "@type": "Organization",
        name: "productreviews.review",
        url: SITE_URL,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/editorial-methodology#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Editorial Methodology",
          item: `${SITE_URL}/editorial-methodology`,
        },
      ],
    },
  ],
};

export default function EditorialMethodologyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(methodologySchema) }}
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
            Editorial Methodology
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Scoring Standards &amp; E-E-A-T · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          How We Test &amp; Score AI &amp; SaaS Tools
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          Every rating published on productreviews.review follows a structured
          10-point evaluation rubric designed for reproducibility, pricing
          transparency, and editorial independence.
        </p>
      </header>

      <div className="mt-8 space-y-10 border border-zinc-200 bg-white p-6 text-base leading-relaxed text-zinc-700 sm:p-10">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Our Weighted 10-Point Scoring Rubric
          </h2>
          <p className="mt-3">
            Rather than assigning arbitrary star scores, our reviewers score
            each platform from <span className="font-mono">1.0</span> to{" "}
            <span className="font-mono">10.0</span> across five weighted pillars:
          </p>

          <div className="mt-6 divide-y divide-zinc-200 border border-zinc-200 bg-[#FAF9F6]">
            {SCORING_WEIGHTS.map((item) => (
              <div key={item.criterion} className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-zinc-950">
                    {item.criterion}
                  </h3>
                  <span className="font-mono text-sm font-semibold tabular-nums text-blue-700">
                    Weight: {item.weight}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Hands-On Evaluation Process
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-zinc-700 sm:text-base">
            <li>
              <strong className="font-semibold text-zinc-950">
                Real Production Workflows:
              </strong>{" "}
              We evaluate writing platforms on structured editorial briefs,
              coding editors on multi-file TypeScript/Python repositories, video
              suites on localization and motion coherence, and marketing tools on
              live SERP research.
            </li>
            <li>
              <strong className="font-semibold text-zinc-950">
                Pricing &amp; Tier Verification:
              </strong>{" "}
              We audit official vendor pricing pages directly to document free
              tier caps, per-seat costs, and add-on fees so readers are never
              surprised at checkout.
            </li>
            <li>
              <strong className="font-semibold text-zinc-950">
                Balanced Trade-Off Reporting:
              </strong>{" "}
              Every review includes both documented strengths and concrete
              limitations, alongside curated alternatives for buyers whose budgets
              or workflows point elsewhere.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-zinc-950">
            Editorial Firewall &amp; Updates
          </h2>
          <p className="mt-3">
            Our editorial and commercial teams operate under a strict firewall.
            Affiliate commissions or display advertising placements never alter
            product scores, comparison winners, or inclusion in our directory. If
            you spot an outdated tier or changed feature, please notify{" "}
            <a
              href="mailto:editorial@productreviews.review"
              className="font-mono text-sm text-blue-700 hover:underline"
            >
              editorial@productreviews.review
            </a>
            .
          </p>
          <p className="mt-3 text-sm text-zinc-600">
            Pricing endpoints are audited with our automated link-health checker;
            when a vendor page cannot be verified automatically, its previous
            verification timestamp is preserved rather than overwritten until a
            manual editorial review completes. Explore our full{" "}
            <Link href="/tools" className="font-medium text-blue-700 hover:underline">
              100-tool catalog
            </Link>
            , compare monthly budgets with the{" "}
            <Link href="/calculator" className="font-medium text-blue-700 hover:underline">
              AI Stack Cost Calculator
            </Link>
            , or review our{" "}
            <Link href="/affiliate-disclosure" className="font-medium text-blue-700 hover:underline">
              Affiliate Disclosure
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
