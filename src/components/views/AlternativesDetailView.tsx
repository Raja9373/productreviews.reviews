import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  ExternalLink,
  GitCompareArrows,
  Star,
} from "lucide-react";
import { getTranslations, localizeHref, SITE_URL, type Locale } from "@/lib/i18n";
import { getComparisonSlug, type Tool } from "@/lib/tools";

interface AlternativesDetailViewProps {
  tool: Tool;
  alternatives: Tool[];
  locale: Locale;
}

export default function AlternativesDetailView({
  tool,
  alternatives,
  locale,
}: AlternativesDetailViewProps) {
  const t = getTranslations(locale);
  const canonicalUrl = `${SITE_URL}${localizeHref(locale, `/alternatives/${tool.slug}`)}`;

  const freemiumAlts = alternatives.filter(
    (alt) =>
      alt.pricingModel === "Freemium" ||
      alt.pricingModel === "Free Trial" ||
      alt.pricingModel === "Free"
  );
  const highestRatedAlt = [...alternatives].sort((a, b) => b.rating - a.rating)[0];

  const faqs = [
    {
      question: `${tool.name} — ${t.alternatives.topAlternativeBadge} (${t.alternatives.pricingCol}: Free / Freemium)?`,
      answer:
        freemiumAlts.length > 0
          ? `${freemiumAlts[0].name} (${freemiumAlts[0].rating.toFixed(1)}/10, ${freemiumAlts[0].pricingModel}, ${freemiumAlts[0].startingPrice}): ${freemiumAlts[0].bestFor}`
          : `${alternatives[0]?.name ?? tool.name} (${alternatives[0]?.startingPrice ?? tool.startingPrice}): ${alternatives[0]?.bestFor ?? tool.bestFor}`,
    },
    {
      question: `${tool.name} — ${t.alternatives.ratingCol} Winner?`,
      answer: highestRatedAlt
        ? `${highestRatedAlt.name}: ${highestRatedAlt.rating.toFixed(1)}/10 (${highestRatedAlt.pricingModel}, ${highestRatedAlt.startingPrice}).`
        : `${tool.name}: ${tool.rating.toFixed(1)}/10.`,
    },
    {
      question: `${tool.name} — ${t.review.tradeOffs}?`,
      answer: `${tool.name} (${tool.pricingModel}, ${tool.startingPrice}): ${tool.cons.slice(0, 2).join("; ")}.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        inLanguage: locale,
        name: `${t.alternatives.bestPrefix} ${tool.name} ${t.alternatives.alternativesInYearSuffix}`,
        numberOfItems: alternatives.length,
        itemListElement: alternatives.map((alt, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: alt.name,
          url: `${SITE_URL}${localizeHref(locale, `/review/${alt.slug}`)}`,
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
            item: `${SITE_URL}${localizeHref(locale, "/alternatives")}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${tool.name} ${t.nav.alternatives}`,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        inLanguage: locale,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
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
          <li>
            <Link
              href={localizeHref(locale, "/alternatives")}
              className="transition-colors hover:text-zinc-950"
            >
              {t.nav.alternatives}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            {tool.name} {t.nav.alternatives}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border border-zinc-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.alternatives.competitorGuideEyebrow} · {t.categories[tool.category]}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              {t.alternatives.bestPrefix} {tool.name}{" "}
              {t.alternatives.alternativesInYearSuffix}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              {tool.name} ({tool.pricingModel} ·{" "}
              <span className="font-mono font-medium tabular-nums text-zinc-900">
                {tool.startingPrice}
              </span>
              ) — {tool.cons.slice(0, 2).join(" · ")}.
            </p>
          </div>

          {/* Current Target Tool Score Box */}
          <div className="shrink-0 border border-zinc-200 bg-[#FAF9F6] p-5 lg:w-72">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {t.alternatives.baselineTool}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                <Star
                  aria-hidden="true"
                  className="h-3 w-3 fill-emerald-700 text-emerald-700"
                />
                {tool.rating.toFixed(1)} / 10
              </span>
            </div>

            <div className="mt-2 font-serif text-xl font-semibold text-zinc-950">
              {tool.name}
            </div>
            <p className="mt-1 font-mono text-xs tabular-nums text-zinc-600">
              {tool.pricingModel} · {tool.startingPrice}
            </p>

            <div className="mt-4 border-t border-zinc-200 pt-3">
              <Link
                href={localizeHref(locale, `/review/${tool.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                {t.alternatives.readFullReview} ({tool.name})
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Comparison Summary Table */}
      <section aria-labelledby="quick-summary-table-heading" className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.alternatives.atAGlanceEyebrow}
        </p>
        <h2
          id="quick-summary-table-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.alternatives.competitorsSummaryPrefix} {tool.name}{" "}
          {t.alternatives.competitorsSummarySuffix}
        </h2>

        <div className="mt-5 overflow-x-auto border border-zinc-200 bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#FAF9F6] font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3.5">{t.alternatives.rankCol}</th>
                <th className="px-4 py-3.5">{t.alternatives.alternativeCol}</th>
                <th className="px-4 py-3.5">{t.alternatives.ratingCol}</th>
                <th className="px-4 py-3.5">{t.alternatives.pricingCol}</th>
                <th className="px-4 py-3.5">{t.alternatives.startingCol}</th>
                <th className="px-4 py-3.5">{t.alternatives.bestForCol}</th>
                <th className="px-4 py-3.5 text-right">{t.alternatives.headToHeadCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {alternatives.map((alt, index) => {
                const compareSlug = getComparisonSlug(tool.slug, alt.slug);
                return (
                  <tr key={alt.slug} className="hover:bg-[#FAF9F6]/60">
                    <td className="px-4 py-4 font-mono text-xs font-semibold tabular-nums text-zinc-500">
                      #{index + 1}
                    </td>
                    <td className="px-4 py-4 font-semibold text-zinc-950">
                      <Link
                        href={localizeHref(locale, `/review/${alt.slug}`)}
                        className="hover:text-blue-700 hover:underline"
                      >
                        {alt.name}
                      </Link>
                    </td>
                    <td className="px-4 py-4 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                      {alt.rating.toFixed(1)} / 10
                    </td>
                    <td className="px-4 py-4 text-zinc-700">{alt.pricingModel}</td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums text-zinc-900">
                      {alt.startingPrice}
                    </td>
                    <td className="max-w-xs px-4 py-4 text-xs leading-relaxed text-zinc-600">
                      {alt.bestFor}
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <Link
                        href={localizeHref(locale, `/compare/${compareSlug}`)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        {tool.name} vs {alt.name}
                        <ArrowRight aria-hidden="true" className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Ranked Alternative Cards */}
      <section aria-labelledby="ranked-alternatives-heading" className="mt-12">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.alternatives.detailedBreakdownEyebrow}
        </p>
        <h2
          id="ranked-alternatives-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.alternatives.rankedPrefix} {tool.name} {t.alternatives.rankedSuffix} (
          {alternatives.length})
        </h2>

        <div className="mt-6 space-y-6">
          {alternatives.map((alt, index) => {
            const compareSlug = getComparisonSlug(tool.slug, alt.slug);
            return (
              <Fragment key={alt.slug}>
                <article className="border border-zinc-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded bg-zinc-950 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-white">
                          #{index + 1}{" "}
                          {index === 0
                            ? t.alternatives.topAlternativeBadge
                            : t.alternatives.alternativeBadge}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                          {t.categories[alt.category]}
                        </span>
                        <span className="inline-flex items-center rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-700">
                          {alt.pricingModel} · {alt.startingPrice}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-zinc-950">
                        <Link
                          href={localizeHref(locale, `/review/${alt.slug}`)}
                          className="transition-colors hover:text-blue-700"
                        >
                          {alt.name}
                        </Link>
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-sm font-semibold tabular-nums text-emerald-800">
                      <Star
                        aria-hidden="true"
                        className="h-4 w-4 fill-emerald-700 text-emerald-700"
                      />
                      {alt.rating.toFixed(1)} / 10
                    </span>
                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-700 sm:text-base">
                    {alt.shortDescription}
                  </p>

                  {/* Best For Highlight */}
                  <div className="mt-5 border border-zinc-200 bg-[#FAF9F6] p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-700">
                      {t.alternatives.bestForLabel}
                    </span>
                    <p className="mt-1 text-sm text-zinc-900">{alt.bestFor}</p>
                  </div>

                  {/* Top 3 Key Features */}
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {alt.keyFeatures.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 border border-zinc-200/80 bg-white p-3 text-xs text-zinc-700"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Three Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-5">
                    <Link
                      href={localizeHref(locale, `/compare/${compareSlug}`)}
                      className="inline-flex items-center gap-1.5 bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      <GitCompareArrows aria-hidden="true" className="h-3.5 w-3.5" />
                      {t.alternatives.compareVsPrefix} {tool.name}
                    </Link>

                    <Link
                      href={localizeHref(locale, `/review/${alt.slug}`)}
                      className="inline-flex items-center gap-1.5 border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                    >
                      {t.alternatives.readFullReview}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={alt.affiliateUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="inline-flex items-center gap-1.5 border border-blue-200 bg-blue-50/50 px-4 py-2.5 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
                    >
                      {t.alternatives.visitWebsite}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>

                {/* CLS-Safe In-Content AdSense Slot Placed Cleanly After #2 Alternative Card */}
                {index === 1 && (
                  <div className="py-2">
                    <aside
                      aria-label="Advertisement"
                      data-ad-slot="alternatives-in-list"
                      className="flex min-h-[90px] w-full items-center justify-center border border-dashed border-zinc-200 bg-white/80 px-4 text-center"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        {t.home.advertisement}
                      </span>
                    </aside>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </section>

      {/* Buyer Questions */}
      <section
        aria-labelledby="alt-faq-heading"
        className="mt-12 border border-zinc-200 bg-white p-6 sm:p-8"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.alternatives.faqEyebrow}
        </p>
        <h2
          id="alt-faq-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.alternatives.commonQuestionsPrefix} {tool.name}
        </h2>

        <dl className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-4">
              <dt className="text-sm font-semibold text-zinc-950">
                {faq.question}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
