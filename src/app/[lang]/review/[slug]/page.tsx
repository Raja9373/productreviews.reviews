import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReviewView from "@/components/views/ReviewView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";
import { getAllTools, getToolBySlug } from "@/lib/tools";

interface LocalizedReviewPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const tools = getAllTools();
  return SECONDARY_LOCALES.flatMap((lang) =>
    tools.map((tool) => ({
      lang,
      slug: tool.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: LocalizedReviewPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: "Review Not Found" };
  }

  const t = getTranslations(lang);
  const basePath = `/review/${tool.slug}`;
  const title = `${tool.name} ${t.review.reviewSuffix} (2026) · ${tool.startingPrice}`;
  const description = `${tool.name} ${t.review.reviewSuffix} (${t.categories[tool.category]} · ${tool.rating.toFixed(1)}/10 · ${tool.pricingModel} ${t.review.startsAtLabel} ${tool.startingPrice}) — ${t.review.handsOnHeading}: ${tool.shortDescription}`;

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

export default async function LocalizedReviewPage({
  params,
}: LocalizedReviewPageProps) {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  return <ReviewView tool={tool} locale={lang} />;
}
