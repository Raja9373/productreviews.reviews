import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Best AI Tools, SaaS Reviews & Software Comparisons",
  description:
    "Compare top AI writing, video, coding, productivity, and marketing SaaS tools with hands-on reviews, verified pricing tiers, and direct alternatives.",
  alternates: getHreflangAlternates("/", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "productreviews.review",
    title: "Best AI Tools, SaaS Reviews & Software Comparisons | productreviews.review",
    description:
      "Unbiased reviews, transparent pricing breakdowns, and side-by-side comparisons across leading AI and SaaS tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best AI Tools, SaaS Reviews & Software Comparisons | productreviews.review",
    description:
      "Unbiased reviews, transparent pricing breakdowns, and side-by-side comparisons across leading AI and SaaS tools.",
  },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
