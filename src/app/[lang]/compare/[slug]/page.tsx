import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompareDetailView from "@/components/views/CompareDetailView";
import { analyzePriceDelta } from "@/lib/compareAnalytics";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";
import {
  getAllComparisonPairs,
  getComparisonSlug,
  parseComparisonSlug,
} from "@/lib/tools";

interface LocalizedCompareDetailProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const pairs = getAllComparisonPairs();
  return SECONDARY_LOCALES.flatMap((lang) =>
    pairs.map((pair) => ({
      lang,
      slug: pair.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: LocalizedCompareDetailProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const parsed = parseComparisonSlug(slug);
  if (!parsed) {
    return { title: "Comparison Not Found" };
  }

  const t = getTranslations(lang);
  const { tool1, tool2 } = parsed;
  const canonicalSlug = getComparisonSlug(tool1.slug, tool2.slug);
  const basePath = `/compare/${canonicalSlug}`;
  const priceDelta = analyzePriceDelta(tool1, tool2, lang);
  const title = `${tool1.name} vs ${tool2.name} (2026) · ${t.compare.headToHeadEyebrow}`;
  const description = `${priceDelta.headline}. ${tool1.name} (${tool1.rating.toFixed(1)}/10) vs ${tool2.name} (${tool2.rating.toFixed(1)}/10) — ${t.compare.sideBySideSubtitle}`;

  return {
    title,
    description,
    alternates: getHreflangAlternates(basePath, lang),
    openGraph: {
      type: "article",
      locale: t.ogLocale,
      url: `${SITE_URL}/${lang}${basePath}`,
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

export default async function LocalizedCompareDetailPage({
  params,
}: LocalizedCompareDetailProps) {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  const parsed = parseComparisonSlug(slug);
  if (!parsed) {
    notFound();
  }

  return (
    <CompareDetailView
      tool1={parsed.tool1}
      tool2={parsed.tool2}
      locale={lang}
    />
  );
}
