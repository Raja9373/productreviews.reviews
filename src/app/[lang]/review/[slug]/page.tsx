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
import { getReviewSeo } from "@/lib/seoOverrides";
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
  const seo = getReviewSeo(tool, lang);

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: getHreflangAlternates(basePath, lang),
    openGraph: {
      type: "article",
      locale: t.ogLocale,
      url: `${SITE_URL}/${lang}${basePath}`,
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
