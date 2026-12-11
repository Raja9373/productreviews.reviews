import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompareDetailView from "@/components/views/CompareDetailView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
import { getCompareSeo } from "@/lib/seoOverrides";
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
  const seo = getCompareSeo(tool1, tool2, "en");

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: getHreflangAlternates(basePath, "en"),
    openGraph: {
      type: "article",
      locale: "en_US",
      url: `${SITE_URL}${basePath}`,
      siteName: "productreviews.review",
      title: seo.title,
      description: seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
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
