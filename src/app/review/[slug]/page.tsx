import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReviewView from "@/components/views/ReviewView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
import { getReviewSeo } from "@/lib/seoOverrides";
import { getAllTools, getToolBySlug } from "@/lib/tools";

interface ReviewPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTools().map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: ReviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return { title: "Review Not Found" };
  }

  const basePath = `/review/${tool.slug}`;
  const seo = getReviewSeo(tool, "en");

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

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return <ReviewView tool={tool} locale="en" />;
}
