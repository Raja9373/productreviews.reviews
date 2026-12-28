import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import StackCostCalculator, {
  type CalculatorTool,
} from "@/components/StackCostCalculator";
import { parseMonthlyPrice } from "@/lib/compareAnalytics";
import { SITE_URL } from "@/lib/i18n";
import { getAllTools } from "@/lib/tools";

const CANONICAL_URL = `${SITE_URL}/calculator`;

export const metadata: Metadata = {
  title: {
    absolute: "AI Stack Cost & Savings Calculator (2026) — Compare 100 SaaS Tools",
  },
  description:
    "Calculate monthly and annual AI software spend across 100 verified tools, adjust team seats, check free tiers, and uncover lower-cost same-category swaps.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: CANONICAL_URL,
    siteName: "productreviews.review",
    title: "AI Stack Cost & Savings Calculator (2026) | productreviews.review",
    description:
      "Estimate monthly and annual AI tool budgets for solo creators and teams, and discover lower-cost alternatives instantly.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "AI Stack Cost & Savings Calculator (2026) — productreviews.review",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Stack Cost & Savings Calculator (2026)",
    description:
      "Estimate monthly and annual AI tool budgets across 100 verified SaaS platforms.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const FAQS = [
  {
    question: "How are monthly and annual AI stack costs calculated?",
    answer:
      "Each tool uses its published entry paid monthly price from our verified 100-tool database, multiplied by your selected seat count and annualized over 12 months. Free-only platforms such as Google NotebookLM and DeepSeek count as $0/month.",
  },
  {
    question: "Does this calculator account for annual billing discounts?",
    answer:
      "Totals reflect standard base monthly entry pricing so you get a conservative, apples-to-apples budget baseline. Many SaaS vendors discount annual commitments by 15%–25%, which you can verify on each linked review page.",
  },
  {
    question: "How does the calculator recommend lower-cost tool swaps?",
    answer:
      "For every paid tool in your stack, it scans the same software category for a tool with a lower base entry price and an editorial score within 0.5 points on our 10-point rubric, linking directly to the head-to-head comparison.",
  },
] as const;

export default function CalculatorPage() {
  const tools = getAllTools();
  const calculatorTools: CalculatorTool[] = tools.map((tool) => ({
    slug: tool.slug,
    name: tool.name,
    category: tool.category,
    pricingModel: tool.pricingModel,
    startingPrice: tool.startingPrice,
    monthlyPrice: parseMonthlyPrice(tool.startingPrice),
    rating: tool.rating,
    bestFor: tool.bestFor,
    hasFreePlan:
      tool.pricingModel === "Free" ||
      tool.pricingModel === "Freemium" ||
      tool.pricingPlans.some((p) => /^\$0(?:\/|\s|$)/i.test(p.price.trim())),
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${CANONICAL_URL}#webapp`,
        name: "AI Stack Cost & Savings Calculator (2026)",
        url: CANONICAL_URL,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Interactive budget calculator estimating monthly and annual AI software spend across 100 reviewed tools with swap-and-save comparisons.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI Stack Cost Calculator",
            item: CANONICAL_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
            AI Stack Cost Calculator
          </li>
        </ol>
      </nav>

      <header className="mb-8 border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Interactive Budgeting Tool · 2026 Published Pricing
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          AI Stack Cost &amp; Savings Calculator (2026)
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          Select tools from our 100-platform database, adjust team seat count, and
          spot lower-cost same-category alternatives using verified entry pricing.
        </p>
      </header>

      <StackCostCalculator tools={calculatorTools} />

      <section className="mt-14 border-t border-zinc-200 pt-10">
        <h2 className="font-serif text-2xl font-semibold text-zinc-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FAQS.map((faq) => (
            <div key={faq.question} className="border border-zinc-200 bg-white p-5">
              <h3 className="font-serif text-lg font-semibold text-zinc-950">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link
            href="/best/free-ai-tools"
            className="font-semibold text-blue-700 hover:underline"
          >
            Browse Best Free AI Tools →
          </Link>
          <Link
            href="/tools"
            className="font-semibold text-zinc-800 hover:text-blue-700 hover:underline"
          >
            View All 100 Reviewed Tools →
          </Link>
          <Link
            href="/compare"
            className="font-semibold text-zinc-800 hover:text-blue-700 hover:underline"
          >
            Explore Side-by-Side Comparisons →
          </Link>
        </div>
      </section>
    </article>
  );
}
