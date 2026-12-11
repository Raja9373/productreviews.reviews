import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BestCategoryView from "@/components/views/BestCategoryView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";
import { getBestCategorySeo } from "@/lib/seoOverrides";
import { BEST_CATEGORY_SLUGS, getBestCategoryData } from "@/lib/tools";

interface LocalizedBestCategoryPageProps {
  params: Promise<{ lang: string; category: string }>;
}

export async function generateStaticParams() {
  return SECONDARY_LOCALES.flatMap((lang) =>
    BEST_CATEGORY_SLUGS.map((category) => ({
      lang,
      category,
    }))
  );
}

export async function generateMetadata({
  params,
}: LocalizedBestCategoryPageProps): Promise<Metadata> {
  const { lang, category } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const resolved = getBestCategoryData(category);
  if (!resolved) {
    return { title: "Not Found" };
  }

  const t = getTranslations(lang);
  const seo = getBestCategorySeo(resolved.slug, resolved.tools, lang);
  const basePath = `/best/${resolved.slug}`;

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

export default async function LocalizedBestCategoryPage({
  params,
}: LocalizedBestCategoryPageProps) {
  const { lang, category } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  const resolved = getBestCategoryData(category);
  if (!resolved) {
    notFound();
  }

  return (
    <BestCategoryView
      slug={resolved.slug}
      tools={resolved.tools}
      locale={lang}
    />
  );
}
