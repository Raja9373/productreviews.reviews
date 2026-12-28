import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://productreviews.review";
const SUPPORTED_LOCALES = ["en", "es", "de", "fr"];
const DEFAULT_LAST_VERIFIED = "2026-12-05";
const MAX_URLS_PER_FILE = 1500;

const BEST_CATEGORY_SLUGS = [
  "ai-writing",
  "coding",
  "video",
  "audio",
  "design",
  "productivity",
  "marketing",
  "free-ai-tools",
];

const LEGAL_PATHS = [
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/editorial-methodology",
  "/affiliate-disclosure",
];

const POPULAR_CROSS_CATEGORY_PAIRS = [
  ["chatgpt", "cursor"],
  ["claude-ai", "cursor"],
  ["chatgpt", "jasper"],
  ["midjourney", "synthesia"],
  ["chatgpt", "surfer-seo"],
  ["perplexity-ai", "surfer-seo"],
  ["claude-ai", "notion-ai"],
  ["midjourney", "claude-ai"],
  ["elevenlabs", "suno-ai"],
  ["writesonic", "surfer-seo"],
  ["canva-magic-studio", "midjourney"],
  ["adobe-firefly", "midjourney"],
  ["leonardo-ai", "midjourney"],
  ["ideogram", "midjourney"],
  ["figma-ai", "v0"],
  ["chatgpt", "github-copilot"],
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoDate(dateStr) {
  const clean = typeof dateStr === "string" ? dateStr.trim() : "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return `${clean}T00:00:00.000Z`;
  }
  return `${DEFAULT_LAST_VERIFIED}T00:00:00.000Z`;
}

function maxIsoDate(dateA, dateB) {
  return dateA >= dateB ? dateA : dateB;
}

function localizeHref(locale, basePath) {
  const normalized =
    basePath === "/"
      ? ""
      : basePath.startsWith("/")
        ? basePath.replace(/\/+$/, "")
        : `/${basePath.replace(/\/+$/, "")}`;

  if (locale === "en") {
    return normalized || "/";
  }
  return `/${locale}${normalized}`;
}

function buildCanonicalUrl(locale, basePath) {
  const href = localizeHref(locale, basePath);
  const full = `${SITE_URL}${href}`;
  if (full.includes("?")) {
    throw new Error(`Query parameters are forbidden in sitemap URLs: ${full}`);
  }
  return full;
}

function renderUrlsetXml(entries) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    lines.push(`    <priority>${entry.priority.toFixed(2).replace(/0$/, "")}</priority>`);
    lines.push("  </url>");
  }

  lines.push("</urlset>");
  return `${lines.join("\n")}\n`;
}

function renderSitemapIndexXml(sitemaps) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const item of sitemaps) {
    lines.push("  <sitemap>");
    lines.push(`    <loc>${escapeXml(item.loc)}</loc>`);
    lines.push(`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`);
    lines.push("  </sitemap>");
  }

  lines.push("</sitemapindex>");
  return `${lines.join("\n")}\n`;
}

function buildAllComparisonPairs(allTools, toolBySlug) {
  const seen = new Set();
  const pairs = [];

  const registerPair = (slugA, slugB) => {
    const tool1 = toolBySlug.get(slugA.trim().toLowerCase());
    const tool2 = toolBySlug.get(slugB.trim().toLowerCase());
    if (!tool1 || !tool2 || tool1.slug === tool2.slug) return;

    const [firstSlug, secondSlug] = [tool1.slug, tool2.slug].sort();
    const canonicalSlug = `${firstSlug}-vs-${secondSlug}`;
    if (seen.has(canonicalSlug)) return;
    seen.add(canonicalSlug);

    const toolA = toolBySlug.get(firstSlug);
    const toolB = toolBySlug.get(secondSlug);
    if (toolA && toolB) {
      pairs.push({
        slug: canonicalSlug,
        lastmod: maxIsoDate(
          toIsoDate(toolA.lastVerified),
          toIsoDate(toolB.lastVerified)
        ),
      });
    }
  };

  for (const tool of allTools) {
    for (const altSlug of tool.alternatives || []) {
      registerPair(tool.slug, altSlug);
    }
  }

  for (let i = 0; i < allTools.length; i++) {
    for (let j = i + 1; j < allTools.length; j++) {
      if (allTools[i].category === allTools[j].category) {
        registerPair(allTools[i].slug, allTools[j].slug);
      }
    }
  }

  for (const [slugA, slugB] of POPULAR_CROSS_CATEGORY_PAIRS) {
    registerPair(slugA, slugB);
  }

  return pairs;
}

function main() {
  const rootDir = process.cwd();
  const toolsPath = path.join(rootDir, "src", "data", "tools.json");
  const publicDir = path.join(rootDir, "public");

  const rawTools = JSON.parse(fs.readFileSync(toolsPath, "utf8"));
  const allTools = [...rawTools]
    .map((tool) => ({
      ...tool,
      lastVerified: tool.lastVerified?.trim() || DEFAULT_LAST_VERIFIED,
    }))
    .sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));

  const toolBySlug = new Map(
    allTools.map((tool) => [tool.slug.toLowerCase(), tool])
  );

  let latestDate = toIsoDate(DEFAULT_LAST_VERIFIED);
  for (const tool of allTools) {
    latestDate = maxIsoDate(latestDate, toIsoDate(tool.lastVerified));
  }

  // Clean up previously generated comparison chunk files so stale chunks never remain
  if (fs.existsSync(publicDir)) {
    for (const file of fs.readdirSync(publicDir)) {
      if (/^sitemap.*\.xml$/.test(file)) {
        fs.unlinkSync(path.join(publicDir, file));
      }
    }
  } else {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. Core Sitemap (Homepage, /tools, /compare, /alternatives, /best/*, Legal, Localized hubs)
  const coreEntries = [];
  for (const locale of SUPPORTED_LOCALES) {
    coreEntries.push({
      loc: buildCanonicalUrl(locale, "/"),
      lastmod: latestDate,
      changefreq: "daily",
      priority: 1.0,
    });
  }

  coreEntries.push({
    loc: buildCanonicalUrl("en", "/tools"),
    lastmod: latestDate,
    changefreq: "weekly",
    priority: 0.9,
  });

  coreEntries.push({
    loc: buildCanonicalUrl("en", "/calculator"),
    lastmod: latestDate,
    changefreq: "weekly",
    priority: 0.9,
  });

  for (const hubPath of ["/compare", "/alternatives"]) {
    for (const locale of SUPPORTED_LOCALES) {
      coreEntries.push({
        loc: buildCanonicalUrl(locale, hubPath),
        lastmod: latestDate,
        changefreq: "weekly",
        priority: 0.85,
      });
    }
  }

  for (const categorySlug of BEST_CATEGORY_SLUGS) {
    const basePath = `/best/${categorySlug}`;
    for (const locale of SUPPORTED_LOCALES) {
      coreEntries.push({
        loc: buildCanonicalUrl(locale, basePath),
        lastmod: latestDate,
        changefreq: "weekly",
        priority: 0.9,
      });
    }
  }

  for (const legalPath of LEGAL_PATHS) {
    coreEntries.push({
      loc: buildCanonicalUrl("en", legalPath),
      lastmod: latestDate,
      changefreq: "monthly",
      priority: 0.4,
    });
  }

  // 2. Reviews & Alternatives Sitemap (100 tools * 2 page types * 4 locales = 800 URLs)
  const reviewEntries = [];
  for (const tool of allTools) {
    const lastmod = toIsoDate(tool.lastVerified);
    for (const locale of SUPPORTED_LOCALES) {
      reviewEntries.push({
        loc: buildCanonicalUrl(locale, `/review/${tool.slug}`),
        lastmod,
        changefreq: "weekly",
        priority: 0.9,
      });
    }
  }

  for (const tool of allTools) {
    const lastmod = toIsoDate(tool.lastVerified);
    for (const locale of SUPPORTED_LOCALES) {
      reviewEntries.push({
        loc: buildCanonicalUrl(locale, `/alternatives/${tool.slug}`),
        lastmod,
        changefreq: "weekly",
        priority: 0.85,
      });
    }
  }

  // 3. Chunked Comparisons Sitemaps (max 1,500 URLs per file)
  const comparisonPairs = buildAllComparisonPairs(allTools, toolBySlug);
  const comparisonEntries = [];
  for (const pair of comparisonPairs) {
    for (const locale of SUPPORTED_LOCALES) {
      comparisonEntries.push({
        loc: buildCanonicalUrl(locale, `/compare/${pair.slug}`),
        lastmod: pair.lastmod,
        changefreq: "weekly",
        priority: 0.85,
      });
    }
  }

  const comparisonChunks = [];
  for (let i = 0; i < comparisonEntries.length; i += MAX_URLS_PER_FILE) {
    comparisonChunks.push(comparisonEntries.slice(i, i + MAX_URLS_PER_FILE));
  }

  const writtenFiles = [];

  const writeSitemap = (filename, xmlContent, count) => {
    const outPath = path.join(publicDir, filename);
    fs.writeFileSync(outPath, xmlContent, "utf8");
    writtenFiles.push({ filename, count, bytes: Buffer.byteLength(xmlContent, "utf8") });
  };

  writeSitemap("sitemap-core.xml", renderUrlsetXml(coreEntries), coreEntries.length);
  writeSitemap("sitemap-reviews.xml", renderUrlsetXml(reviewEntries), reviewEntries.length);

  const indexEntries = [
    { loc: `${SITE_URL}/sitemap-core.xml`, lastmod: latestDate },
    { loc: `${SITE_URL}/sitemap-reviews.xml`, lastmod: latestDate },
  ];

  comparisonChunks.forEach((chunk, idx) => {
    const filename =
      idx === 0
        ? "sitemap-comparisons.xml"
        : `sitemap-comparisons-${idx + 1}.xml`;
    writeSitemap(filename, renderUrlsetXml(chunk), chunk.length);
    indexEntries.push({ loc: `${SITE_URL}/${filename}`, lastmod: latestDate });
  });

  // 4. Write identical valid <sitemapindex> at both /sitemap-index.xml and /sitemap.xml
  const indexXml = renderSitemapIndexXml(indexEntries);
  writeSitemap("sitemap-index.xml", indexXml, indexEntries.length);
  writeSitemap("sitemap.xml", indexXml, indexEntries.length);

  const totalIndexedUrls =
    coreEntries.length + reviewEntries.length + comparisonEntries.length;

  console.log(
    `Generated ${writtenFiles.length} static XML sitemaps covering ${totalIndexedUrls} URLs:`
  );
  for (const info of writtenFiles) {
    console.log(
      `  - public/${info.filename}: ${info.count} entries (${(info.bytes / 1024).toFixed(1)} KB)`
    );
  }
}

main();
