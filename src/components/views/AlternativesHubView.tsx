import Link from "next/link";
import { ArrowRight, ChevronRight, Layers, Star } from "lucide-react";
import { getTranslations, localizeHref, SITE_URL, type Locale } from "@/lib/i18n";
import {
  getAllCategories,
  getAllTools,
  getAlternativesForTool,
  getToolsByCategory,
} from "@/lib/tools";

interface AlternativesHubViewProps {
  locale: Locale;
}

export default function AlternativesHubView({ locale }: AlternativesHubViewProps) {
  const t = getTranslations(locale);
  const categories = getAllCategories();
  const allTools = getAllTools();
  const canonicalUrl = `${SITE_URL}${localizeHref(locale, "/alternatives")}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#collection`,
        inLanguage: locale,
        name: t.alternatives.hubTitle,
        description: t.alternatives.hubSubtitle,
        url: canonicalUrl,
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        name: t.alternatives.hubTitle,
        numberOfItems: allTools.length,
        itemListElement: allTools.map((tool, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${t.alternatives.alternativesToPrefix} ${tool.name}`,
          url: `${SITE_URL}${localizeHref(locale, `/alternatives/${tool.slug}`)}`,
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
            name: t.nav.alternatives,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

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
            {t.nav.alternatives}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-zinc-200 pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.alternatives.hubEyebrow}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {t.alternatives.hubTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {t.alternatives.hubSubtitle}
        </p>
      </header>

      {/* Clean AdSense Container */}
      <div className="my-8">
        <aside
          aria-label="Advertisement"
          data-ad-slot="alternatives-hub-horizontal"
          className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
        >
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-9048615701580913"
            data-ad-slot="alternatives-hub-horizontal"
            data-format="auto"
            data-full-width-responsive="true"
          />
        </aside>
      </div>

      {/* Category-Grouped Alternatives Index */}
      <div className="space-y-12">
        {categories.map((category) => {
          const categoryTools = getToolsByCategory(category.name);
          return (
            <section
              key={category.slug}
              aria-labelledby={`alt-category-${category.slug}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-3">
                <h2
                  id={`alt-category-${category.slug}`}
                  className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
                >
                  {t.categories[category.name]}
                </h2>
                <Link
                  href={localizeHref(locale, `/best/${category.slug}`)}
                  className="font-mono text-xs text-blue-700 hover:underline"
                >
                  {t.categories[category.name]} ({categoryTools.length})
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {categoryTools.map((tool) => {
                  const resolved = getAlternativesForTool(tool.slug);
                  const alts = resolved?.alternatives ?? [];
                  return (
                    <article
                      key={tool.id}
                      className="flex flex-col justify-between border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                            {alts.length} {t.alternatives.competitorsWord}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                            <Star
                              aria-hidden="true"
                              className="h-3 w-3 fill-emerald-700 text-emerald-700"
                            />
                            {tool.rating.toFixed(1)}/10
                          </span>
                        </div>

                        <h3 className="mt-3 font-serif text-xl font-semibold tracking-tight text-zinc-950">
                          <Link
                            href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                            className="transition-colors hover:text-blue-700"
                          >
                            {t.alternatives.alternativesToPrefix} {tool.name}
                          </Link>
                        </h3>

                        <p className="mt-1.5 text-xs text-zinc-500">
                          {tool.pricingModel} · {t.review.startsAtLabel}{" "}
                          <span className="font-mono tabular-nums text-zinc-800">
                            {tool.startingPrice}
                          </span>
                        </p>

                        <div className="mt-4 border-t border-zinc-100 pt-3">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                            {t.alternatives.topRivals}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {alts.slice(0, 3).map((alt) => (
                              <span
                                key={alt.slug}
                                className="rounded border border-zinc-200 bg-[#FAF9F6] px-2 py-0.5 text-xs text-zinc-700"
                              >
                                {alt.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs">
                        <Link
                          href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                          className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline"
                        >
                          {t.alternatives.viewAlternativesPrefix}
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={localizeHref(locale, `/review/${tool.slug}`)}
                          className="text-zinc-500 hover:text-zinc-900"
                        >
                          {t.review.reviewSuffix}
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
