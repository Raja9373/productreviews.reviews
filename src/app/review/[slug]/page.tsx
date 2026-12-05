import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReviewView from "@/components/views/ReviewView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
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
  const title = `${tool.name} Review (2026): Pricing, Pros, Cons & Features`;
  const description = `${tool.name} (${tool.rating.toFixed(1)}/10): ${tool.shortDescription}`;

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

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return <ReviewView tool={tool} locale="en" />;
}
