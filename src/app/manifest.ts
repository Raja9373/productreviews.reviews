import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "productreviews.review — AI & SaaS Reviews",
    short_name: "productreviews",
    description:
      "Independent AI tools, SaaS reviews, pricing comparisons, alternatives, and stack cost calculator.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F6",
    theme_color: "#1D4ED8",
  };
}
