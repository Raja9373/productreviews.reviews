import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeView from "@/components/views/HomeView";
import {
  getHreflangAlternates,
  getTranslations,
  isSecondaryLocale,
  SECONDARY_LOCALES,
  SITE_URL,
} from "@/lib/i18n";

interface LocalizedHomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return SECONDARY_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LocalizedHomePageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    return { title: "Not Found" };
  }

  const t = getTranslations(lang);
  const title = t.hero.headline;
  const description = t.hero.subheadline;

  return {
    title,
    description,
    alternates: getHreflangAlternates("/", lang),
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: `${SITE_URL}/${lang}`,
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

export default async function LocalizedHomePage({
  params,
}: LocalizedHomePageProps) {
  const { lang } = await params;
  if (!isSecondaryLocale(lang)) {
    notFound();
  }

  return <HomeView locale={lang} />;
}
