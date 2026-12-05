import type { MetadataRoute } from "next";
import { localizeHref, SITE_URL, SUPPORTED_LOCALES } from "@/lib/i18n";
import {
  BEST_CATEGORY_SLUGS,
  getAllComparisonPairs,
  getAllTools,
} from "@/lib/tools";

const LAST_MODIFIED = new Date("2026-12-05T00:00:00.000Z");

function buildAlternates(basePath: string): { languages: Record<string, string> } {
  const normalized = basePath === "/" ? "" : basePath;
  return {
    languages: {
      en: `${SITE_URL}${normalized || "/"}`,
      es: `${SITE_URL}/es${normalized}`,
      de: `${SITE_URL}/de${normalized}`,
      fr: `${SITE_URL}/fr${normalized}`,
      "x-default": `${SITE_URL}${normalized || "/"}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getAllTools();
  const comparisons = getAllComparisonPairs();
  const entries: MetadataRoute.Sitemap = [];

  // 1. Homepage (EN + ES, DE, FR)
  const homeAlternates = buildAlternates("/");
  for (const locale of SUPPORTED_LOCALES) {
    entries.push({
      url: `${SITE_URL}${localizeHref(locale, "/")}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: homeAlternates,
    });
  }

  // 2. Main Directory Hub Pages (/compare, /alternatives across all locales)
  for (const hubPath of ["/compare", "/alternatives"] as const) {
    const hubAlternates = buildAlternates(hubPath);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizeHref(locale, hubPath)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: hubAlternates,
      });
    }
  }

  // 2b. Programmatic "Best AI Tools by Category" Ranking Pages (/best/[category] + localized)
  for (const categorySlug of BEST_CATEGORY_SLUGS) {
    const basePath = `/best/${categorySlug}`;
    const alternates = buildAlternates(basePath);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizeHref(locale, basePath)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates,
      });
    }
  }

  // 3. Single Tool Review Pages (/review/[slug] + localized)
  for (const tool of tools) {
    const basePath = `/review/${tool.slug}`;
    const alternates = buildAlternates(basePath);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizeHref(locale, basePath)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates,
      });
    }
  }

  // 4. Programmatic 'Vs' Comparison Pages (/compare/[slug] + localized)
  for (const pair of comparisons) {
    const basePath = `/compare/${pair.slug}`;
    const alternates = buildAlternates(basePath);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizeHref(locale, basePath)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates,
      });
    }
  }

  // 5. Programmatic 'Alternatives' Pages (/alternatives/[slug] + localized)
  for (const tool of tools) {
    const basePath = `/alternatives/${tool.slug}`;
    const alternates = buildAlternates(basePath);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: `${SITE_URL}${localizeHref(locale, basePath)}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates,
      });
    }
  }

  // 6. Governance, Trust & Legal Pages
  const legalPaths = [
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/editorial-methodology",
    "/affiliate-disclosure",
  ] as const;

  for (const legalPath of legalPaths) {
    entries.push({
      url: `${SITE_URL}${legalPath}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.4,
    });
  }

  return entries;
}
