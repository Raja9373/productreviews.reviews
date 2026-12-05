import type { Metadata } from "next";
import AlternativesHubView from "@/components/views/AlternativesHubView";
import { getHreflangAlternates, SITE_URL } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Top AI & SaaS Tool Alternatives Directory (2026)",
  description:
    "Browse curated free and paid alternatives to ChatGPT, Claude AI, Midjourney, Cursor, Jasper, Synthesia, and leading SaaS platforms.",
  alternates: getHreflangAlternates("/alternatives", "en"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/alternatives`,
    siteName: "productreviews.review",
    title: "Top AI & SaaS Tool Alternatives Directory | productreviews.review",
    description:
      "Compare top free, freemium, and enterprise competitors across AI writing, coding, video, productivity, and marketing software.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Top AI & SaaS Tool Alternatives Directory | productreviews.review",
    description:
      "Compare top free, freemium, and enterprise competitors across AI writing, coding, video, productivity, and marketing software.",
  },
};

export default function AlternativesHubPage() {
  return <AlternativesHubView locale="en" />;
}
