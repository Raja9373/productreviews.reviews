import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlternativesDetailView from "@/components/views/AlternativesDetailView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";
import { getAlternativesSeo } from "@/lib/seoOverrides";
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
  const seo = getAlternativesSeo(tool, alternatives, "en");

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
