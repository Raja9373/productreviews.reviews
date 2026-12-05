import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlternativesHubView from "@/components/views/AlternativesHubView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";

interface LocalizedAlternativesHubProps {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return SECONDARY_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LocalizedAlternativesHubProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const t = getTranslations(lang);

  return {
    title: t.alternatives.hubTitle,
    description: t.alternatives.hubSubtitle,
    alternates: getHreflangAlternates("/alternatives", lang),
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: `${SITE_URL}/${lang}/alternatives`,
      siteName: "productreviews.review",
      title: `${t.alternatives.hubTitle} | productreviews.review`,
      description: t.alternatives.hubSubtitle,
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.alternatives.hubTitle} | productreviews.review`,
      description: t.alternatives.hubSubtitle,
    },
  };
}

export default async function LocalizedAlternativesHubPage({
  params,
}: LocalizedAlternativesHubProps) {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  return <AlternativesHubView locale={lang} />;
}
