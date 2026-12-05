#!/usr/bin/env node
/**
 * Zero-API-Key Weekly Link-Health & Freshness Audit for productreviews.review
 *
 * Uses only built-in Node.js modules (fs, path, url) and native global fetch.
 * - Audits every tool's `websiteUrl` with a polite User-Agent and timeout.
 * - Treats HTTP 200-399 as reachable/healthy and stamps `lastVerified` (YYYY-MM-DD).
 * - Preserves existing `lastVerified` for unreachable/non-200-399 endpoints and
 *   writes a concise Markdown summary to `audit-report.md`.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const TOOLS_JSON_PATH = path.join(ROOT_DIR, "src", "data", "tools.json");
const REPORT_PATH = path.join(ROOT_DIR, "audit-report.md");

const USER_AGENT =
  "Mozilla/5.0 (compatible; ProductReviewsHealthAudit/1.0; +https://productreviews.review)";
const HEAD_TIMEOUT_MS = 10_000;
const GET_TIMEOUT_MS = 12_000;
const CONCURRENCY = 8;

function getTodayIsoUtc() {
  return new Date().toISOString().slice(0, 10);
}

function isValidHttpUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function probeUrl(url, method, timeoutMs) {
  const response = await fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      "User-Agent": USER_AGENT,
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });

  // Release socket resources immediately without downloading full HTML payloads.
  try {
    await response.body?.cancel();
  } catch {
    // Ignore body cancellation errors
  }

  return {
    status: response.status,
    finalUrl: response.url || url,
  };
}

async function checkToolEndpoint(tool) {
  const url = tool.websiteUrl;

  if (!isValidHttpUrl(url)) {
    return {
      tool,
      healthy: false,
      status: null,
      method: "NONE",
      error: "Invalid or non-HTTP(S) URL",
    };
  }

  // 1. Polite HEAD request first to minimize bandwidth
  try {
    const headResult = await probeUrl(url, "HEAD", HEAD_TIMEOUT_MS);
    if (headResult.status >= 200 && headResult.status <= 399) {
      return {
        tool,
        healthy: true,
        status: headResult.status,
        method: "HEAD",
        finalUrl: headResult.finalUrl,
        error: null,
      };
    }

    // Many SaaS/CDN sites block HEAD (403/405/406/501) while allowing GET
    const retryWithGet = [400, 403, 405, 406, 429, 500, 501, 503].includes(
      headResult.status
    );
    if (!retryWithGet) {
      return {
        tool,
        healthy: false,
        status: headResult.status,
        method: "HEAD",
        finalUrl: headResult.finalUrl,
        error: `HTTP ${headResult.status}`,
      };
    }
  } catch {
    // Fall through to GET fallback on HEAD network/timeout/TLS quirk
  }

  // 2. Fallback GET request
  try {
    const getResult = await probeUrl(url, "GET", GET_TIMEOUT_MS);
    const healthy = getResult.status >= 200 && getResult.status <= 399;
    return {
      tool,
      healthy,
      status: getResult.status,
      method: "GET",
      finalUrl: getResult.finalUrl,
      error: healthy ? null : `HTTP ${getResult.status}`,
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.name === "TimeoutError" || err.name === "AbortError"
          ? `Request timed out after ${GET_TIMEOUT_MS / 1000}s`
          : err.cause?.code
            ? `${err.message} (${err.cause.code})`
            : err.message
        : String(err);

    return {
      tool,
      healthy: false,
      status: null,
      method: "GET",
      finalUrl: url,
      error: message,
    };
  }
}

async function runWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (true) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      if (currentIndex >= items.length) return;
      results[currentIndex] = await worker(items[currentIndex], currentIndex);
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    () => runWorker()
  );
  await Promise.all(workers);
  return results;
}

function escapeMarkdownCell(value) {
  return String(value ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();
}

function buildMarkdownReport({ runTimestamp, todayIso, results }) {
  const healthyResults = results.filter((r) => r.healthy);
  const flaggedResults = results.filter((r) => !r.healthy);
  const healthRate = results.length
    ? ((healthyResults.length / results.length) * 100).toFixed(1)
    : "0.0";

  const lines = [
    "# Weekly Link-Health & Freshness Audit Report",
    "",
    `- **Site:** \`productreviews.review\``,
    `- **Run Timestamp (UTC):** \`${runTimestamp}\``,
    `- **Verification Stamp Applied:** \`${todayIso}\``,
    "",
    "## Summary",
    "",
    "| Metric | Count |",
    "| --- | ---: |",
    `| Total Tools Audited | ${results.length} |`,
    `| Healthy (HTTP 200–399) | ${healthyResults.length} (${healthRate}%) |`,
    `| Flagged for Manual Review | ${flaggedResults.length} |`,
    "",
  ];

  if (flaggedResults.length === 0) {
    lines.push(
      "## Unreachable or Non-2xx/3xx URLs",
      "",
      "All audited tool endpoints responded cleanly with HTTP `200–399`. No manual follow-up required.",
      ""
    );
  } else {
    lines.push(
      "## Unreachable or Flagged URLs (Manual Review Recommended)",
      "",
      "> Note: Some sites protected by strict bot firewalls (e.g., Cloudflare 403) may still load normally in a human browser. Their previous `lastVerified` date has been preserved until manually checked.",
      "",
      "| Tool | Slug | Website URL | Status / Error | Last Verified |",
      "| --- | --- | --- | --- | --- |"
    );

    for (const item of flaggedResults) {
      const statusText = item.status
        ? `HTTP ${item.status} (${item.method})`
        : item.error || "Unreachable";
      lines.push(
        `| ${escapeMarkdownCell(item.tool.name)} | \`${escapeMarkdownCell(item.tool.slug)}\` | ${escapeMarkdownCell(item.tool.websiteUrl)} | ${escapeMarkdownCell(statusText)} | \`${escapeMarkdownCell(item.tool.lastVerified || "N/A")}\` |`
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

async function main() {
  const runTimestamp = new Date().toISOString();
  const todayIso = getTodayIsoUtc();

  if (!fs.existsSync(TOOLS_JSON_PATH)) {
    console.error(`Error: Could not locate ${TOOLS_JSON_PATH}`);
    process.exit(1);
  }

  const rawJson = fs.readFileSync(TOOLS_JSON_PATH, "utf8");
  const tools = JSON.parse(rawJson);

  if (!Array.isArray(tools) || tools.length === 0) {
    console.error("Error: src/data/tools.json is empty or not a valid array.");
    process.exit(1);
  }

  console.log(
    `[weekly-health-audit] Auditing ${tools.length} tool endpoints (concurrency=${CONCURRENCY})...`
  );

  const results = await runWithConcurrency(tools, CONCURRENCY, (tool) =>
    checkToolEndpoint(tool)
  );

  let updatedCount = 0;
  for (const result of results) {
    if (result.healthy) {
      result.tool.lastVerified = todayIso;
      updatedCount += 1;
    }
  }

  // Persist cleanly formatted tools.json preserving all existing fields
  const serialized = `${JSON.stringify(tools, null, 2)}\n`;
  if (serialized !== rawJson) {
    fs.writeFileSync(TOOLS_JSON_PATH, serialized, "utf8");
  }

  // Generate audit-report.md
  const reportMarkdown = buildMarkdownReport({
    runTimestamp,
    todayIso,
    results,
  });
  fs.writeFileSync(REPORT_PATH, reportMarkdown, "utf8");

  // Also publish to GitHub Actions Step Summary when running in CI
  if (process.env.GITHUB_STEP_SUMMARY) {
    try {
      fs.appendFileSync(
        process.env.GITHUB_STEP_SUMMARY,
        `${reportMarkdown}\n`,
        "utf8"
      );
    } catch {
      // Non-fatal if summary path is unwritable
    }
  }

  const flaggedCount = results.length - updatedCount;
  console.log(
    `[weekly-health-audit] Done: ${updatedCount}/${results.length} healthy (stamped ${todayIso}), ${flaggedCount} flagged.`
  );
  console.log(`[weekly-health-audit] Report written to ${REPORT_PATH}`);
}

main().catch((error) => {
  console.error("[weekly-health-audit] Fatal error:", error);
  process.exit(1);
});
