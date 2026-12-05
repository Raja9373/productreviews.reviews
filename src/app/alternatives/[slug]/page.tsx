import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlternativesDetailView from "@/components/views/AlternativesDetailView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
import { getAllTools, getAlternativesForTool } from "@/lib/tools";

interface AlternativesSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTools().map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: AlternativesSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolved = getAlternativesForTool(slug);

  if (!resolved) {
    return { title: "Alternatives Not Found" };
  }

  const { tool, alternatives } = resolved;
  const basePath = `/alternatives/${tool.slug}`;
  const topNames = alternatives
    .slice(0, 3)
    .map((alt) => alt.name)
    .join(", ");
  const title = `Best ${tool.name} Alternatives in 2026: Top Free & Paid Competitors`;
  const description = `Compare the top ${alternatives.length} alternatives to ${tool.name}, including ${topNames}. Review pricing models, ratings, key features, and head-to-head comparisons.`;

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

export default async function ToolAlternativesPage({
  params,
}: AlternativesSlugPageProps) {
  const { slug } = await params;
  const resolved = getAlternativesForTool(slug);

  if (!resolved) {
    notFound();
  }

  return (
    <AlternativesDetailView
      tool={resolved.tool}
      alternatives={resolved.alternatives}
      locale="en"
    />
  );
}
