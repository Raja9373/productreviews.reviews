import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BestCategoryView from "@/components/views/BestCategoryView";
import {
  getBestCategoryLabel,
  getBestCategoryTitle,
  getHreflangAlternates,
  getTranslations,
  SITE_URL,
} from "@/lib/i18n";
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
  const title = getBestCategoryTitle(resolved.slug, "en");
  const label = getBestCategoryLabel(resolved.slug, "en");
  const topThree = resolved.tools
    .slice(0, 3)
    .map((tool) => tool.name)
    .join(", ");
  const description = `Compare the ${resolved.tools.length} best ${label} AI tools in 2026 including ${topThree}. Ranked by independent editorial score, pricing plans, free tiers, and best-fit use cases.`;
  const basePath = `/best/${resolved.slug}`;

  return {
    title,
    description,
    alternates: getHreflangAlternates(basePath, "en"),
    openGraph: {
      type: "article",
      locale: t.ogLocale,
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
