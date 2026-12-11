import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BestCategoryView from "@/components/views/BestCategoryView";
import {
  getHreflangAlternates,
  getTranslations,
  SITE_URL,
} from "@/lib/i18n";
import { getBestCategorySeo } from "@/lib/seoOverrides";
import { BEST_CATEGORY_SLUGS, getBestCategoryData } from "@/lib/tools";

interface BestCategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return BEST_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: BestCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const resolved = getBestCategoryData(category);
  if (!resolved) {
    return { title: "Ranking Guide Not Found" };
  }

  const t = getTranslations("en");
  const seo = getBestCategorySeo(resolved.slug, resolved.tools, "en");
  const basePath = `/best/${resolved.slug}`;

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: getHreflangAlternates(basePath, "en"),
    openGraph: {
      type: "article",
      locale: t.ogLocale,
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

export default async function BestCategoryPage({
  params,
}: BestCategoryPageProps) {
  const { category } = await params;
  const resolved = getBestCategoryData(category);
  if (!resolved) {
    notFound();
  }

  return (
    <BestCategoryView
      slug={resolved.slug}
      tools={resolved.tools}
      locale="en"
    />
  );
}
