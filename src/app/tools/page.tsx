import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitCompareArrows, Layers, Star } from "lucide-react";
import { formatFiveStarRating } from "@/lib/compareAnalytics";
import { getTranslations, SITE_URL } from "@/lib/i18n";
import {
  BEST_CATEGORY_SLUGS,
  getAllComparisonPairs,
  getAllTools,
  getPrimaryComparisonForTool,
  type ToolCategory,
} from "@/lib/tools";

const SCHEMA_APP_CATEGORY: Record<ToolCategory, string> = {
  "AI Writing": "BusinessApplication",
  Video: "MultimediaApplication",
  Audio: "MultimediaApplication",
  Design: "DesignApplication",
  Coding: "DeveloperApplication",
  Productivity: "ProductivityApplication",
  Marketing: "BusinessApplication",
};

export const metadata: Metadata = {
  title: "Complete Directory of All 100 AI Tools & SaaS Platforms (2026)",
  description:
    "Browse the full, indexed directory of all 100 verified AI tools, SaaS platforms, developer agents, and marketing software reviewed on productreviews.review.",
  alternates: {
    canonical: `${SITE_URL}/tools`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/tools`,
    siteName: "productreviews.review",
    title: "Complete Directory of All 100 AI Tools & SaaS Platforms (2026) | productreviews.review",
    description:
      "Full crawlable catalog of all 100 AI & SaaS software reviews, alternatives guides, and head-to-head comparisons.",
  },
};

export default function AllToolsDirectoryPage() {
  const tools = getAllTools();
  const comparisons = getAllComparisonPairs();
  const t = getTranslations("en");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/tools#collection`,
        name: "All 100 Verified AI Tools & SaaS Platforms (2026)",
        url: `${SITE_URL}/tools`,
        description:
          "Complete directory of all 100 AI writing, coding, video, audio, design, productivity, and marketing SaaS platforms.",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/tools#itemlist`,
        name: "All 100 AI Tools & SaaS Platforms",
        numberOfItems: tools.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${SITE_URL}/review/${tool.slug}`,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            applicationCategory: SCHEMA_APP_CATEGORY[tool.category],
            operatingSystem: "Web",
            url: `${SITE_URL}/review/${tool.slug}`,
            review: {
              "@type": "Review",
              author: {
                "@type": "Organization",
                name: "productreviews.review",
              },
              reviewRating: {
                "@type": "Rating",
                ratingValue: formatFiveStarRating(tool.rating),
                bestRating: "5",
                worstRating: "1",
              },
            },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/tools#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "All 100 Tools Catalog",
            item: `${SITE_URL}/tools`,
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Complete Catalog
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          All 100 Verified AI Tools &amp; SaaS Platforms (2026)
        </h1>
        <p className="mt-3 max-w-3xl text-base text-zinc-600">
          Direct crawlable directory linking every reviewed platform to its full hands-on review, competitor alternatives guide, and top head-to-head comparison.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <GitCompareArrows aria-hidden="true" className="h-3.5 w-3.5 text-blue-700" />
            <span>All {comparisons.length} Head-to-Head Comparisons</span>
          </Link>
          <Link
            href="/alternatives"
            className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <Layers aria-hidden="true" className="h-3.5 w-3.5 text-blue-700" />
            <span>All 100 Alternatives Guides</span>
          </Link>
          {BEST_CATEGORY_SLUGS.slice(0, 4).map((catSlug) => (
            <Link
              key={catSlug}
              href={`/best/${catSlug}`}
              className="border border-zinc-200 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-700 hover:text-blue-700"
            >
              Best {catSlug.replace(/-/g, " ")}
            </Link>
          ))}
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const primaryPair = getPrimaryComparisonForTool(tool.slug);
          const rivalName = primaryPair
            ? primaryPair.toolA.slug === tool.slug
              ? primaryPair.toolB.name
              : primaryPair.toolA.name
            : null;

          return (
            <div
              key={tool.id}
              className="flex flex-col justify-between border border-zinc-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-zinc-200 bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                    {t.categories[tool.category]}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                    <Star className="h-3 w-3 fill-emerald-700 text-emerald-700" />
                    {tool.rating.toFixed(1)} / 10
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-xl font-semibold text-zinc-950">
                  <Link href={`/review/${tool.slug}`} className="hover:text-blue-700">
                    {tool.name}
                  </Link>
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                  {tool.shortDescription}
                </p>
                <div className="mt-3 font-mono text-xs tabular-nums text-zinc-500">
                  {tool.pricingModel} · {tool.startingPrice}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-4 text-xs font-semibold">
                <Link
                  href={`/review/${tool.slug}`}
                  className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                >
                  <span>Read Review</span>
                  <ArrowRight aria-hidden="true" className="h-3 w-3" />
                </Link>
                <div className="flex items-center gap-3">
                  {primaryPair && rivalName && (
                    <Link
                      href={`/compare/${primaryPair.slug}`}
                      className="text-zinc-700 hover:text-blue-700 hover:underline"
                    >
                      vs {rivalName}
                    </Link>
                  )}
                  <Link
                    href={`/alternatives/${tool.slug}`}
                    className="text-zinc-600 hover:text-zinc-950 hover:underline"
                  >
                    Alternatives
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
