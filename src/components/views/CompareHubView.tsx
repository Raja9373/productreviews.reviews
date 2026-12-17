import Link from "next/link";
import { ArrowRight, ChevronRight, GitCompareArrows } from "lucide-react";
import CompareSelector from "@/components/CompareSelector";
import { getTranslations, localizeHref, SITE_URL, type Locale } from "@/lib/i18n";
import {
  getAllCategories,
  getAllComparisonPairs,
  getAllTools,
  type ComparisonPair,
} from "@/lib/tools";

interface CompareHubViewProps {
  locale: Locale;
}

export default function CompareHubView({ locale }: CompareHubViewProps) {
  const t = getTranslations(locale);
  const tools = getAllTools();
  const categories = getAllCategories();
  const allPairs = getAllComparisonPairs();
  const canonicalUrl = `${SITE_URL}${localizeHref(locale, "/compare")}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#collection`,
        inLanguage: locale,
        name: t.compare.hubTitle,
        description: t.compare.hubSubtitle,
        url: canonicalUrl,
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        name: t.compare.hubTitle,
        numberOfItems: allPairs.length,
        itemListElement: allPairs.slice(0, 50).map((pair, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${pair.toolA.name} vs ${pair.toolB.name}`,
          url: `${SITE_URL}${localizeHref(locale, `/compare/${pair.slug}`)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.nav.home,
            item: `${SITE_URL}${localizeHref(locale, "/")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.nav.compare,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const groupedByCategory = categories
    .map((category) => ({
      key: category.name,
      title: t.categories[category.name],
      pairs: allPairs.filter(
        (pair) =>
          pair.toolA.category === category.name &&
          pair.toolB.category === category.name
      ),
    }))
    .filter((group) => group.pairs.length > 0);

  const crossCategoryPairs: ComparisonPair[] = allPairs.filter(
    (pair) => pair.toolA.category !== pair.toolB.category
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-zinc-500">
          <li>
            <Link
              href={localizeHref(locale, "/")}
              className="transition-colors hover:text-zinc-950"
            >
              {t.nav.home}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            {t.nav.compare}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <section className="pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.compare.hubEyebrow}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {t.compare.hubTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {t.compare.hubSubtitle}{" "}
          <span className="font-mono font-semibold tabular-nums text-zinc-900">
            ({allPairs.length})
          </span>
        </p>

        <div className="mt-8">
          <CompareSelector tools={tools} locale={locale} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium">
          <Link
            href="/tools"
            className="border border-zinc-200 bg-white px-3.5 py-2 text-zinc-800 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            {t.review.browseAllToolsCta}
          </Link>
          <Link
            href={localizeHref(locale, "/alternatives")}
            className="border border-zinc-200 bg-white px-3.5 py-2 text-zinc-800 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            {t.home.allAlternativesGuides}
          </Link>
        </div>
      </section>

      {/* Clean AdSense Container */}
      <div className="my-6">
        <aside
          aria-label="Advertisement"
          data-ad-slot="compare-hub-horizontal"
          className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
        >
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-9048615701580913"
            data-ad-slot="compare-hub-horizontal"
            data-format="auto"
            data-full-width-responsive="true"
          />
        </aside>
      </div>

      {/* Categorized Comparison Matchups */}
      <div className="mt-10 space-y-12">
        {groupedByCategory.map((group) => (
          <section key={group.key} aria-labelledby={`compare-${group.key}`}>
            <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3">
              <h2
                id={`compare-${group.key}`}
                className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
              >
                {group.title} · {t.compare.matchupsSuffix}
              </h2>
              <span className="font-mono text-xs tabular-nums text-zinc-500">
                {group.pairs.length}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.pairs.map((pair) => (
                <ComparisonCard key={pair.slug} pair={pair} locale={locale} />
              ))}
            </div>
          </section>
        ))}

        {crossCategoryPairs.length > 0 && (
          <section aria-labelledby="compare-cross-category">
            <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3">
              <h2
                id="compare-cross-category"
                className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
              >
                {t.compare.crossCategoryMatchups}
              </h2>
              <span className="font-mono text-xs tabular-nums text-zinc-500">
                {crossCategoryPairs.length}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {crossCategoryPairs.map((pair) => (
                <ComparisonCard key={pair.slug} pair={pair} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function ComparisonCard({ pair, locale }: { pair: ComparisonPair; locale: Locale }) {
  const t = getTranslations(locale);
  return (
    <Link
      href={localizeHref(locale, `/compare/${pair.slug}`)}
      className="group flex flex-col justify-between border border-zinc-200 bg-white p-5 transition-colors hover:border-blue-700"
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
          <span className="font-mono uppercase tracking-wider">
            {pair.toolA.category === pair.toolB.category
              ? t.categories[pair.toolA.category]
              : `${t.categories[pair.toolA.category]} vs ${t.categories[pair.toolB.category]}`}
          </span>
          <GitCompareArrows
            aria-hidden="true"
            className="h-4 w-4 text-zinc-400 group-hover:text-blue-700"
          />
        </div>

        <h3 className="mt-3 font-serif text-lg font-semibold tracking-tight text-zinc-950 group-hover:text-blue-700">
          {pair.toolA.name} vs {pair.toolB.name}
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-3 text-xs">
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

      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
        {t.compare.viewFullComparison}
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}
