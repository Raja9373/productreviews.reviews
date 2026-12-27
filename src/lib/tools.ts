import rawTools from "@/data/tools.json";

export type ToolCategory =
  | "AI Writing"
  | "Video"
  | "Audio"
  | "Design"
  | "Coding"
  | "Productivity"
  | "Marketing";

export type PricingModel = "Freemium" | "Paid" | "Free Trial" | "Free";

export interface PricingPlan {
  planName: string;
  price: string;
  features: string[];
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: ToolCategory;
  rating: number;
  pricingModel: PricingModel;
  startingPrice: string;
  pricingPlans: PricingPlan[];
  shortDescription: string;
  fullReview: string;
  pros: string[];
  cons: string[];
  keyFeatures: string[];
  bestFor: string;
  alternatives: string[];
  faqs: ToolFaq[];
  affiliateUrl: string;
  websiteUrl: string;
  lastVerified?: string;
}

export const DEFAULT_LAST_VERIFIED = "2026-12-05";

export interface CategorySummary {
  name: ToolCategory;
  slug: string;
  count: number;
  topTool: Tool;
}

export interface ComparisonPair {
  slug: string;
  toolA: Tool;
  toolB: Tool;
}

const CATEGORY_ORDER: ToolCategory[] = [
  "AI Writing",
  "Video",
  "Audio",
  "Design",
  "Coding",
  "Productivity",
  "Marketing",
];

const CATEGORY_SLUGS: Record<ToolCategory, string> = {
  "AI Writing": "ai-writing",
  Video: "video",
  Audio: "audio",
  Design: "design",
  Coding: "coding",
  Productivity: "productivity",
  Marketing: "marketing",
};

const toolsData: Tool[] = (rawTools as Tool[]).map((tool) => ({
  ...tool,
  lastVerified: tool.lastVerified?.trim() || DEFAULT_LAST_VERIFIED,
}));

const ALL_TOOLS_SORTED: Tool[] = [...toolsData].sort(
  (a, b) => b.rating - a.rating || a.name.localeCompare(b.name)
);

const TOOL_BY_SLUG_MAP = new Map<string, Tool>(
  toolsData.map((tool) => [tool.slug.toLowerCase(), tool])
);

let cachedComparisonPairs: ComparisonPair[] | null = null;

/**
 * Resolve a tool's verified ISO date string (YYYY-MM-DD), defaulting to DEFAULT_LAST_VERIFIED.
 */
export function getToolLastVerified(tool: Pick<Tool, "lastVerified">): string {
  return tool.lastVerified?.trim() || DEFAULT_LAST_VERIFIED;
}

/**
 * Return the most recent ISO verification date across one or more tools.
 */
export function getLatestVerifiedDate(...tools: Array<Pick<Tool, "lastVerified">>): string {
  let latest = DEFAULT_LAST_VERIFIED;
  for (const tool of tools) {
    const candidate = getToolLastVerified(tool);
    if (/^\d{4}-\d{2}-\d{2}$/.test(candidate) && candidate > latest) {
      latest = candidate;
    }
  }
  return latest;
}

/**
 * Return every tool from the master JSON database sorted by editorial rating descending.
 */
export function getAllTools(): Tool[] {
  return ALL_TOOLS_SORTED;
}

/**
 * Look up a single tool by its URL slug.
 */
export function getToolBySlug(slug: string): Tool | undefined {
  const normalized = slug.trim().toLowerCase();
  return TOOL_BY_SLUG_MAP.get(normalized);
}

/**
 * Filter tools by exact category name or URL-friendly category slug.
 */
export function getToolsByCategory(categoryOrSlug: string): Tool[] {
  const normalized = categoryOrSlug.trim().toLowerCase();
  return getAllTools().filter(
    (tool) =>
      tool.category.toLowerCase() === normalized ||
      getCategorySlug(tool.category) === normalized
  );
}

/**
 * Convert a ToolCategory label into a clean URL slug.
 */
export function getCategorySlug(category: ToolCategory): string {
  return CATEGORY_SLUGS[category];
}

/**
 * Resolve a URL category slug back to its canonical ToolCategory label.
 */
export function getCategoryFromSlug(slug: string): ToolCategory | undefined {
  const normalized = slug.trim().toLowerCase();
  return CATEGORY_ORDER.find(
    (category) => CATEGORY_SLUGS[category] === normalized
  );
}

export const BEST_CATEGORY_SLUGS = [
  "ai-writing",
  "coding",
  "video",
  "audio",
  "design",
  "productivity",
  "marketing",
  "free-ai-tools",
] as const;

export type BestCategorySlug = (typeof BEST_CATEGORY_SLUGS)[number];

export interface BestCategoryData {
  slug: BestCategorySlug;
  category: ToolCategory | null;
  tools: Tool[];
}

export function isBestCategorySlug(value: string): value is BestCategorySlug {
  return (BEST_CATEGORY_SLUGS as readonly string[]).includes(
    value.trim().toLowerCase()
  );
}

/**
 * Resolve ranked tools for a `/best/[category]` ranking page.
 */
export function getBestCategoryData(slug: string): BestCategoryData | null {
  const normalized = slug.trim().toLowerCase();
  if (!isBestCategorySlug(normalized)) {
    return null;
  }

  if (normalized === "free-ai-tools") {
    const freeTools = getAllTools()
      .filter(
        (tool) =>
          tool.pricingModel === "Free" || tool.pricingModel === "Freemium"
      )
      .sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating;
        if (a.pricingModel !== b.pricingModel) {
          return a.pricingModel === "Free" ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });

    return {
      slug: "free-ai-tools",
      category: null,
      tools: freeTools,
    };
  }

  const category = getCategoryFromSlug(normalized);
  if (!category) return null;

  return {
    slug: normalized,
    category,
    tools: getToolsByCategory(category),
  };
}

/**
 * Return structured metadata for all five directory categories.
 */
export function getAllCategories(): CategorySummary[] {
  return CATEGORY_ORDER.map((category) => {
    const matching = getToolsByCategory(category);
    return {
      name: category,
      slug: getCategorySlug(category),
      count: matching.length,
      topTool: matching[0],
    };
  }).filter((entry) => Boolean(entry.topTool));
}

export interface AlternativesResult {
  tool: Tool;
  alternatives: Tool[];
}

/**
 * Resolve curated competing alternatives for a given tool slug.
 */
export function getAlternativeTools(slug: string): Tool[] {
  const current = getToolBySlug(slug);
  if (!current) return [];

  const directMatches = current.alternatives
    .map((altSlug) => getToolBySlug(altSlug))
    .filter((item): item is Tool => Boolean(item && item.slug !== current.slug));

  if (directMatches.length > 0) {
    return directMatches;
  }

  return getToolsByCategory(current.category).filter(
    (item) => item.slug !== current.slug
  );
}

/**
 * Return the target tool and an ordered list of alternatives:
 * first resolving `tool.alternatives`, then filling remaining slots with
 * top-rated tools from the same category (excluding the target tool).
 */
export function getAlternativesForTool(slug: string): AlternativesResult | null {
  const tool = getToolBySlug(slug);
  if (!tool) return null;

  const seen = new Set<string>([tool.slug]);
  const ordered: Tool[] = [];

  for (const altSlug of tool.alternatives) {
    const alt = getToolBySlug(altSlug);
    if (alt && !seen.has(alt.slug)) {
      seen.add(alt.slug);
      ordered.push(alt);
    }
  }

  const sameCategory = getToolsByCategory(tool.category);
  for (const candidate of sameCategory) {
    if (!seen.has(candidate.slug)) {
      seen.add(candidate.slug);
      ordered.push(candidate);
    }
  }

  return {
    tool,
    alternatives: ordered,
  };
}

/**
 * Build a canonical, alphabetically sorted comparison slug for two tool slugs.
 */
export function getComparisonSlug(slugA: string, slugB: string): string {
  const [first, second] = [slugA.trim().toLowerCase(), slugB.trim().toLowerCase()].sort();
  return `${first}-vs-${second}`;
}

const POPULAR_CROSS_CATEGORY_PAIRS: ReadonlyArray<[string, string]> = [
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

/**
 * Generate deduplicated comparison pairs across same-category tools, curated alternatives,
 * and popular cross-category matchups.
 */
export function getAllComparisonPairs(): ComparisonPair[] {
  if (cachedComparisonPairs) {
    return cachedComparisonPairs;
  }

  const seen = new Set<string>();
  const pairs: ComparisonPair[] = [];
  const allTools = getAllTools();

  const registerPair = (slugA: string, slugB: string) => {
    const tool1 = getToolBySlug(slugA);
    const tool2 = getToolBySlug(slugB);
    if (!tool1 || !tool2 || tool1.slug === tool2.slug) return;

    const [firstSlug, secondSlug] = [tool1.slug, tool2.slug].sort();
    const canonicalSlug = `${firstSlug}-vs-${secondSlug}`;

    if (seen.has(canonicalSlug)) return;
    seen.add(canonicalSlug);

    const toolA = getToolBySlug(firstSlug);
    const toolB = getToolBySlug(secondSlug);
    if (toolA && toolB) {
      pairs.push({
        slug: canonicalSlug,
        toolA,
        toolB,
      });
    }
  };

  // 1. Curated alternatives matchups
  for (const tool of allTools) {
    for (const altSlug of tool.alternatives) {
      registerPair(tool.slug, altSlug);
    }
  }

  // 2. All same-category matchups
  for (let i = 0; i < allTools.length; i++) {
    for (let j = i + 1; j < allTools.length; j++) {
      if (allTools[i].category === allTools[j].category) {
        registerPair(allTools[i].slug, allTools[j].slug);
      }
    }
  }

  // 3. Popular cross-category matchups
  for (const [slugA, slugB] of POPULAR_CROSS_CATEGORY_PAIRS) {
    registerPair(slugA, slugB);
  }

  cachedComparisonPairs = pairs;
  return pairs;
}

/**
 * Parse a `<tool1>-vs-<tool2>` slug into `{ tool1, tool2 }` preserving URL order,
 * or return `null` if invalid or identical.
 */
export function parseComparisonSlug(
  slug: string
): { tool1: Tool; tool2: Tool } | null {
  const normalized = slug.trim().toLowerCase();
  const parts = normalized.split("-vs-");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return null;
  }

  const tool1 = getToolBySlug(parts[0]);
  const tool2 = getToolBySlug(parts[1]);

  if (!tool1 || !tool2 || tool1.slug === tool2.slug) {
    return null;
  }

  return { tool1, tool2 };
}

/**
 * Look up a comparison pair by its `<toolA>-vs-<toolB>` slug (order-insensitive fallback supported).
 */
export function getComparisonBySlug(comparisonSlug: string): ComparisonPair | undefined {
  const parsed = parseComparisonSlug(comparisonSlug);
  if (!parsed) return undefined;

  return {
    slug: getComparisonSlug(parsed.tool1.slug, parsed.tool2.slug),
    toolA: parsed.tool1,
    toolB: parsed.tool2,
  };
}

export const HIGH_RPM_HUB_SLUGS = new Set<string>([
  "apollo-io",
  "clay-ai",
  "make",
  "zapier",
  "n8n",
  "ahrefs-ai",
  "semrush-ai",
  "hubspot-ai",
  "intercom-fin",
  "cursor",
  "claude-code",
  "bolt-new",
  "perplexity-ai",
]);

function getPairPriorityScore(pair: ComparisonPair): number {
  const highRpmCount =
    (HIGH_RPM_HUB_SLUGS.has(pair.toolA.slug) ? 1 : 0) +
    (HIGH_RPM_HUB_SLUGS.has(pair.toolB.slug) ? 1 : 0);
  return highRpmCount * 100 + pair.toolA.rating + pair.toolB.rating;
}

/**
 * Return the strongest canonical head-to-head comparison for a given tool slug.
 */
export function getPrimaryComparisonForTool(
  toolSlug: string
): ComparisonPair | undefined {
  const normalized = toolSlug.trim().toLowerCase();
  const candidates = getAllComparisonPairs()
    .filter(
      (pair) => pair.toolA.slug === normalized || pair.toolB.slug === normalized
    )
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));
  return candidates[0];
}

/**
 * Return curated + same-category popular comparisons involving a specific tool
 * (prioritizing high-RPM B2B SaaS hubs, then top global matchups) for internal link hubs.
 */
export function getPopularComparisonsForTool(
  toolSlug: string,
  limit = 9
): ComparisonPair[] {
  const allPairs = getAllComparisonPairs();
  const directPairs = allPairs
    .filter((pair) => pair.toolA.slug === toolSlug || pair.toolB.slug === toolSlug)
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  const current = getToolBySlug(toolSlug);
  if (!current) return directPairs.slice(0, limit);

  const sameCategorySlugSet = new Set(
    getToolsByCategory(current.category).map((item) => item.slug)
  );

  // Prioritize direct matchups first, then same-category high-RPM pairs, then high-RPM global pairs
  const seen = new Set<string>();
  const ordered: ComparisonPair[] = [];

  for (const pair of directPairs) {
    if (ordered.length >= limit) break;
    if (!seen.has(pair.slug)) {
      seen.add(pair.slug);
      ordered.push(pair);
    }
  }

  const sameCategoryPairs = allPairs
    .filter(
      (pair) =>
        !seen.has(pair.slug) &&
        (sameCategorySlugSet.has(pair.toolA.slug) ||
          sameCategorySlugSet.has(pair.toolB.slug))
    )
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of sameCategoryPairs) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  const globalHighRpmPairs = allPairs
    .filter((pair) => !seen.has(pair.slug))
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of globalHighRpmPairs) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  return ordered;
}

/**
 * Return related head-to-head comparisons for a comparison detail page,
 * prioritizing shared tools, same-category matchups, and high-RPM B2B SaaS hubs.
 */
export function getRelatedComparisonsForPair(
  tool1: Tool,
  tool2: Tool,
  limit = 6
): ComparisonPair[] {
  const canonicalSlug = getComparisonSlug(tool1.slug, tool2.slug);
  const allPairs = getAllComparisonPairs();
  const seen = new Set<string>([canonicalSlug]);
  const ordered: ComparisonPair[] = [];

  const direct = allPairs
    .filter(
      (pair) =>
        !seen.has(pair.slug) &&
        (pair.toolA.slug === tool1.slug ||
          pair.toolB.slug === tool1.slug ||
          pair.toolA.slug === tool2.slug ||
          pair.toolB.slug === tool2.slug)
    )
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of direct) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  const sameCategory = allPairs
    .filter(
      (pair) =>
        !seen.has(pair.slug) &&
        (pair.toolA.category === tool1.category ||
          pair.toolB.category === tool1.category ||
          pair.toolA.category === tool2.category ||
          pair.toolB.category === tool2.category)
    )
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of sameCategory) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  const highRpmFallback = allPairs
    .filter((pair) => !seen.has(pair.slug))
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of highRpmFallback) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  return ordered;
}

/**
 * Return top head-to-head comparison pairs among the ranked tools on a category page,
 * boosting high-RPM B2B SaaS hubs while keeping intra-category relevance.
 */
export function getPopularComparisonsForCategory(
  categoryTools: Tool[],
  limit = 12
): ComparisonPair[] {
  const allPairs = getAllComparisonPairs();
  const slugSet = new Set(categoryTools.map((t) => t.slug));
  const seen = new Set<string>();
  const ordered: ComparisonPair[] = [];

  const intraCategory = allPairs
    .filter((pair) => slugSet.has(pair.toolA.slug) && slugSet.has(pair.toolB.slug))
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of intraCategory) {
    if (ordered.length >= limit) break;
    if (!seen.has(pair.slug)) {
      seen.add(pair.slug);
      ordered.push(pair);
    }
  }

  const relatedCategory = allPairs
    .filter(
      (pair) =>
        !seen.has(pair.slug) &&
        (slugSet.has(pair.toolA.slug) || slugSet.has(pair.toolB.slug))
    )
    .sort((a, b) => getPairPriorityScore(b) - getPairPriorityScore(a));

  for (const pair of relatedCategory) {
    if (ordered.length >= limit) break;
    seen.add(pair.slug);
    ordered.push(pair);
  }

  return ordered;
}

/**
 * Return same-category and top cross-category tools for the "Browse by Tool" link hub.
 */
export function getBrowseToolsForReview(tool: Tool, limit = 12): Tool[] {
  const seen = new Set<string>([tool.slug]);
  const ordered: Tool[] = [];

  for (const alt of getAlternativeTools(tool.slug)) {
    if (ordered.length >= limit) break;
    if (!seen.has(alt.slug)) {
      seen.add(alt.slug);
      ordered.push(alt);
    }
  }

  for (const candidate of getToolsByCategory(tool.category)) {
    if (ordered.length >= limit) break;
    if (!seen.has(candidate.slug)) {
      seen.add(candidate.slug);
      ordered.push(candidate);
    }
  }

  for (const candidate of getAllTools()) {
    if (ordered.length >= limit) break;
    if (!seen.has(candidate.slug) && HIGH_RPM_HUB_SLUGS.has(candidate.slug)) {
      seen.add(candidate.slug);
      ordered.push(candidate);
    }
  }

  for (const candidate of getAllTools()) {
    if (ordered.length >= limit) break;
    if (!seen.has(candidate.slug)) {
      seen.add(candidate.slug);
      ordered.push(candidate);
    }
  }

  return ordered;
}

