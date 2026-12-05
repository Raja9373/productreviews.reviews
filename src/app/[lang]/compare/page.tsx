import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompareHubView from "@/components/views/CompareHubView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";

interface LocalizedCompareHubProps {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return SECONDARY_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LocalizedCompareHubProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const t = getTranslations(lang);

  return {
    title: t.compare.hubTitle,
    description: t.compare.hubSubtitle,
    alternates: getHreflangAlternates("/compare", lang),
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: `${SITE_URL}/${lang}/compare`,
      siteName: "productreviews.review",
      title: `${t.compare.hubTitle} | productreviews.review`,
      description: t.compare.hubSubtitle,
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.compare.hubTitle} | productreviews.review`,
      description: t.compare.hubSubtitle,
    },
  };
}

export default async function LocalizedCompareHubPage({
  params,
}: LocalizedCompareHubProps) {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  return <CompareHubView locale={lang} />;
}
