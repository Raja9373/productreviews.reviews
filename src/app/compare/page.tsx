import type { Metadata } from "next";
import CompareHubView from "@/components/views/CompareHubView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Compare AI & SaaS Tools Side-by-Side",
  description:
    "Compare leading AI writing, coding, video, productivity, and marketing platforms head-to-head on pricing plans, ratings, pros, cons, and features.",
  alternates: getHreflangAlternates("/compare", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/compare`,
    siteName: "productreviews.review",
    title: "Compare AI & SaaS Tools Side-by-Side | productreviews.review",
    description:
      "Build a custom side-by-side AI or SaaS comparison or explore curated head-to-head tool matchups.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compare AI & SaaS Tools Side-by-Side | productreviews.review",
    description:
      "Build a custom side-by-side AI or SaaS comparison or explore curated head-to-head tool matchups.",
  },
};

export default function CompareHubPage() {
  return <CompareHubView locale="en" />;
}
