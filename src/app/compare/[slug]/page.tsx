import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompareDetailView from "@/components/views/CompareDetailView";
import { analyzePriceDelta } from "@/lib/compareAnalytics";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
import {
  getAllComparisonPairs,
  getComparisonSlug,
  parseComparisonSlug,
} from "@/lib/tools";

interface ComparePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllComparisonPairs().map((pair) => ({
    slug: pair.slug,
  }));
}

export async function generateMetadata({
  params,
}: ComparePageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseComparisonSlug(slug);

  if (!parsed) {
    return { title: "Comparison Not Found" };
  }

  const { tool1, tool2 } = parsed;
  const canonicalSlug = getComparisonSlug(tool1.slug, tool2.slug);
  const basePath = `/compare/${canonicalSlug}`;
  const priceDelta = analyzePriceDelta(tool1, tool2, "en");
  const title = `${tool1.name} vs ${tool2.name} (2026): Pricing, Features & Winner Verdict`;
  const description = `${priceDelta.headline}. ${tool1.name} (${tool1.rating.toFixed(1)}/10) vs ${tool2.name} (${tool2.rating.toFixed(1)}/10): feature diff, pricing tiers, pros, cons, and best fit.`;

  return {
    title,
    description,
    alternates: getHreflangAlternates(basePath, "en"),
    openGraph: {
      type: "article",
      locale: "en_US",
      url: `${SITE_URL}${basePath}`,
      siteName: "productreviews.review",
      title: `${title} | productreviews.review`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | productreviews.review`,
      description,
    },
  };
}

export default async function CompareDetailPage({ params }: ComparePageProps) {
  const { slug } = await params;
  const parsed = parseComparisonSlug(slug);

  if (!parsed) {
    notFound();
  }

  return <CompareDetailView tool1={parsed.tool1} tool2={parsed.tool2} locale="en" />;
}
