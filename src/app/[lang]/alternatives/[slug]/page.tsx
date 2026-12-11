import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlternativesDetailView from "@/components/views/AlternativesDetailView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";
import { getAlternativesSeo } from "@/lib/seoOverrides";
import { getAllTools, getAlternativesForTool } from "@/lib/tools";

interface LocalizedAlternativesDetailProps {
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
}: LocalizedAlternativesDetailProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const resolved = getAlternativesForTool(slug);
  if (!resolved) {
    return { title: "Alternatives Not Found" };
  }

  const t = getTranslations(lang);
  const { tool, alternatives } = resolved;
  const basePath = `/alternatives/${tool.slug}`;
  const seo = getAlternativesSeo(tool, alternatives, lang);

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

export default async function LocalizedAlternativesDetailPage({
  params,
}: LocalizedAlternativesDetailProps) {
  const { lang, slug } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  const resolved = getAlternativesForTool(slug);
  if (!resolved) {
    notFound();
  }

  return (
    <AlternativesDetailView
      tool={resolved.tool}
      alternatives={resolved.alternatives}
      locale={lang}
    />
  );
}
