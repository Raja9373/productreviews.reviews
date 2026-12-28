#!/usr/bin/env node
/**
 * Zero-API-Key Comprehensive SEO, Schema & Content Freshness Audit
 *
 * Audits local repository data without modifying factual tool records:
 * - src/data/tools.json freshness (missing/stale lastVerified > 90 days), URL syntax, alternative links, content depth
 * - public/sitemap*.xml structure, duplicates, query leaks, and total URL counts
 * - public/robots.txt validation
 * - src/data/seoOverrides.ts Quick Answer Box word counts & metadata length checks
 * Writes actionable summary to `seo-audit-report.md`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REPORT_PATH = path.join(ROOT, "seo-audit-report.md");

const TODAY_MS = Date.now();
const STALE_DAYS = 90;

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function main() {
  const issues = [];
  const tools = JSON.parse(readText("src/data/tools.json"));
  const slugSet = new Set(tools.map((t) => t.slug));

  // 1. Tool data freshness & integrity
  const missingVerified = [];
  const staleVerified = [];
  const badUrls = [];
  const brokenAlts = [];
  const shortReviews = [];

  for (const tool of tools) {
    if (!tool.lastVerified) {
      missingVerified.push(tool.slug);
    } else {
      const ts = Date.parse(tool.lastVerified);
      if (Number.isFinite(ts) && (TODAY_MS - ts) / 86_400_000 > STALE_DAYS) {
        staleVerified.push(`${tool.slug} (${tool.lastVerified})`);
      }
    }

    if (!/^https:\/\//i.test(tool.websiteUrl || "")) {
      badUrls.push(`${tool.slug}: ${tool.websiteUrl}`);
    }

    for (const alt of tool.alternatives || []) {
      if (!slugSet.has(alt)) brokenAlts.push(`${tool.slug} -> ${alt}`);
    }

    if ((tool.fullReview || "").trim().length < 300) {
      shortReviews.push(tool.slug);
    }
  }

  if (missingVerified.length) {
    issues.push(`${missingVerified.length} tools missing \`lastVerified\` timestamp (flagged for manual verification, not auto-stamped).`);
  }
  if (staleVerified.length) {
    issues.push(`${staleVerified.length} tools older than ${STALE_DAYS} days.`);
  }
  if (badUrls.length) issues.push(`${badUrls.length} tools with non-HTTPS websiteUrl.`);
  if (brokenAlts.length) issues.push(`${brokenAlts.length} broken alternative slug references.`);
  if (shortReviews.length) issues.push(`${shortReviews.length} tools with short (<300 chars) fullReview.`);

  // 2. Sitemaps
  const publicDir = path.join(ROOT, "public");
  const smFiles = fs
    .readdirSync(publicDir)
    .filter((f) => /^sitemap.*\.xml$/.test(f))
    .sort();
  const seenLocs = new Set();
  const dupLocs = [];
  const queryLeaks = [];
  const xmlErrors = [];
  let urlsetEntries = 0;

  for (const file of smFiles) {
    const content = fs.readFileSync(path.join(publicDir, file), "utf8");
    const hasBom = content.charCodeAt(0) === 0xfeff;
    const badAmp = /&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(content);
    if (hasBom || badAmp) xmlErrors.push(`${file} (BOM=${hasBom}, badAmp=${badAmp})`);

    if (content.includes("<urlset")) {
      const locs = [...content.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
      urlsetEntries += locs.length;
      for (const loc of locs) {
        if (loc.includes("?")) queryLeaks.push(loc);
        if (seenLocs.has(loc)) dupLocs.push(loc);
        seenLocs.add(loc);
      }
    }
  }

  if (xmlErrors.length) issues.push(`XML issues detected: ${xmlErrors.join(", ")}`);
  if (dupLocs.length) issues.push(`${dupLocs.length} duplicate <loc> entries across sitemaps.`);
  if (queryLeaks.length) issues.push(`${queryLeaks.length} sitemap URLs contain query parameters.`);

  // 3. robots.txt
  const robots = readText("public/robots.txt");
  const hasSitemapLine = /^Sitemap:\s+https:\/\/productreviews\.review\/sitemap-index\.xml$/m.test(robots);
  if (!hasSitemapLine) issues.push("robots.txt missing canonical Sitemap: https://productreviews.review/sitemap-index.xml directive.");

  // 4. SEO Overrides audit
  const seoSrc = readText("src/data/seoOverrides.ts");
  const overrides = [
    ...seoSrc.matchAll(
      /  "(\/[^"]+)": \{\s+title: "([^"]+)",\s+description:\s+"([^"]+)",\s+quickAnswer:\s+"([^"]+)",/g
    ),
  ];
  const qaOutOfRange = [];
  const longTitles = [];
  for (const [, routePath, title, , qa] of overrides) {
    const wc = qa.trim().split(/\s+/).length;
    if (wc < 38 || wc > 62) qaOutOfRange.push(`${routePath} (${wc}w)`);
    if (title.length > 78) longTitles.push(`${routePath} (${title.length} chars)`);
  }

  const lines = [
    "# Technical SEO & Content Freshness Audit Report",
    "",
    `- **Generated:** \`${new Date().toISOString()}\``,
    `- **Tools audited:** ${tools.length}`,
    `- **Static sitemap XML files:** ${smFiles.length} (${urlsetEntries} total unique URLs: ${seenLocs.size})`,
    `- **robots.txt canonical Sitemap directive:** ${hasSitemapLine ? "OK" : "MISSING"}`,
    `- **Exact SEO override pages:** ${overrides.length}`,
    "",
    "## Summary Findings",
    "",
    issues.length === 0
      ? "All automated technical checks passed with zero issues."
      : issues.map((i) => `- ${i}`).join("\n"),
    "",
    "## Unverified Tools Update Queue (`lastVerified` missing)",
    "",
    missingVerified.length === 0
      ? "None — every tool has a verification timestamp."
      : missingVerified.map((s) => `- \`/review/${s}\``).join("\n"),
    "",
    "## Sitemap & Override Hygiene",
    "",
    `- Duplicate \`<loc>\`: ${dupLocs.length}`,
    `- Query-parameter leaks: ${queryLeaks.length}`,
    `- XML encoding/entity errors: ${xmlErrors.length}`,
    `- Quick Answer Boxes outside 38–62 words: ${qaOutOfRange.length}${qaOutOfRange.length ? ` (${qaOutOfRange.join(", ")})` : ""}`,
    `- Override titles >78 chars: ${longTitles.length}${longTitles.length ? ` (${longTitles.join(", ")})` : ""}`,
    "",
  ];

  fs.writeFileSync(REPORT_PATH, lines.join("\n"), "utf8");
  console.log(`[seo-qa-audit] Audited ${tools.length} tools, ${seenLocs.size} sitemap URLs, ${overrides.length} SEO overrides.`);
  console.log(`[seo-qa-audit] Unverified tools queue: ${missingVerified.length} | Sitemap dups: ${dupLocs.length} | XML errors: ${xmlErrors.length}`);
  console.log(`[seo-qa-audit] Report saved to seo-audit-report.md`);
}

main();
