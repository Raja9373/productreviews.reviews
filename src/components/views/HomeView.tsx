import Link from "next/link";
import { ArrowRight, GitCompareArrows, Layers } from "lucide-react";
import DirectoryGrid from "@/components/DirectoryGrid";
import SearchHero from "@/components/SearchHero";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import {
  getAllCategories,
  getAllComparisonPairs,
  getAllTools,
  getComparisonSlug,
  getToolBySlug,
  type ComparisonPair,
} from "@/lib/tools";

interface HomeViewProps {
  locale: Locale;
}

const FEATURED_VS_SLUGS: ReadonlyArray<[string, string]> = [
  ["chatgpt", "claude-ai"],
  ["github-copilot", "cursor"],
  ["midjourney", "runway-ml"],
  ["jasper", "surfer-seo"],
  ["synthesia", "elevenlabs"],
  ["perplexity-ai", "notion-ai"],
];

function resolveFeaturedComparisons(allPairs: ComparisonPair[]): ComparisonPair[] {
  const featured: ComparisonPair[] = [];
  const seen = new Set<string>();

  for (const [slugA, slugB] of FEATURED_VS_SLUGS) {
    const toolA = getToolBySlug(slugA);
    const toolB = getToolBySlug(slugB);
    if (!toolA || !toolB) continue;

    const canonical = getComparisonSlug(toolA.slug, toolB.slug);
    if (seen.has(canonical)) continue;
    seen.add(canonical);

    featured.push({ slug: canonical, toolA, toolB });
  }

  for (const pair of allPairs) {
    if (featured.length >= 6) break;
    if (!seen.has(pair.slug)) {
      seen.add(pair.slug);
      featured.push(pair);
    }
  }

  return featured;
}

export default function HomeView({ locale }: HomeViewProps) {
  const t = getTranslations(locale);
  const tools = getAllTools();
  const categories = getAllCategories();
  const allComparisons = getAllComparisonPairs();
  const featuredComparisons = resolveFeaturedComparisons(allComparisons);

  return (
    <>
      <SearchHero
        tools={tools}
        categoryCount={categories.length}
        comparisonCount={allComparisons.length}
        locale={locale}
      />

      <DirectoryGrid tools={tools} locale={locale} />

      {/* CLS-Safe In-Feed AdSense Slot */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <aside
          aria-label="Advertisement"
          data-ad-slot="mid-page-horizontal"
          className="flex min-h-[90px] w-full items-center justify-center border border-dashed border-zinc-200 bg-white/80 px-4 text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            {t.home.advertisement}
          </span>
        </aside>
      </div>

      {/* Popular Head-to-Head Comparisons */}
      <section
        aria-labelledby="comparisons-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="flex flex-col gap-3 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.home.comparisonsEyebrow}
            </p>
            <h2
              id="comparisons-heading"
              className="mt-1 font-serif text-3xl font-semibold tracking-tight text-zinc-950"
            >
              {t.home.comparisonsHeading}
            </h2>
          </div>
          <Link
            href={localizeHref(locale, "/compare")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline"
          >
            {t.home.browseAllComparisonsPrefix} {allComparisons.length}{" "}
            {t.home.comparisonsWord}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredComparisons.map((pair) => (
            <Link
              key={pair.slug}
              href={localizeHref(locale, `/compare/${pair.slug}`)}
              className="group flex flex-col justify-between border border-zinc-200 bg-white p-6 transition-colors hover:border-blue-700"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                  <span className="font-mono uppercase tracking-wider">
                    {t.categories[pair.toolA.category]}
                  </span>
                  <GitCompareArrows
                    aria-hidden="true"
                    className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-blue-700"
                  />
                </div>

                <h3 className="mt-3 font-serif text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-blue-700">
                  {pair.toolA.name} vs {pair.toolB.name}
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4 text-xs">
                  <div>
                    <div className="font-medium text-zinc-900">{pair.toolA.name}</div>
                    <div className="mt-0.5 font-mono tabular-nums text-zinc-500">
                      {pair.toolA.rating.toFixed(1)}/10 · {pair.toolA.startingPrice}
                    </div>
                  </div>
                  <div className="border-l border-zinc-100 pl-3">
                    <div className="font-medium text-zinc-900">{pair.toolB.name}</div>
                    <div className="mt-0.5 font-mono tabular-nums text-zinc-500">
                      {pair.toolB.rating.toFixed(1)}/10 · {pair.toolB.startingPrice}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
                {t.home.comparePricingFeatures}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse Top Tool Alternatives Showcase */}
      <section
        aria-labelledby="alternatives-heading"
        className="border-t border-zinc-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                {t.home.alternativesEyebrow}
              </p>
              <h2
                id="alternatives-heading"
                className="mt-1 font-serif text-3xl font-semibold tracking-tight text-zinc-950"
              >
                {t.home.alternativesHeading}
              </h2>
            </div>
            <Link
              href={localizeHref(locale, "/alternatives")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline"
            >
              {t.home.allAlternativesGuides}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                className="group flex items-center justify-between gap-3 border border-zinc-200 bg-[#FAF9F6] px-4 py-3.5 transition-colors hover:border-blue-700 hover:bg-white"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-zinc-950 group-hover:text-blue-700">
                    {tool.name} {t.home.alternativesSuffix}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-500">
                    {tool.alternatives.length} {t.home.curatedRivalsLabel} ·{" "}
                    {t.categories[tool.category]}
                  </div>
                </div>
                <Layers
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-700"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
