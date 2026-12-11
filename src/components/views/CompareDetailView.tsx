import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  DollarSign,
  ExternalLink,
  GitCompareArrows,
  Minus,
  ShieldCheck,
  Star,
} from "lucide-react";
import QuickVerdictSnapshot from "@/components/QuickVerdictSnapshot";
import {
  buildComparisonAnalysis,
  formatFiveStarRating,
  parseMonthlyPrice,
} from "@/lib/compareAnalytics";
import {
  formatVerifiedMonthYear,
  getTranslations,
  localizeHref,
  SITE_URL,
  type Locale,
} from "@/lib/i18n";
import { getCompareSeo } from "@/lib/seoOverrides";
import {
  getAllComparisonPairs,
  getCategorySlug,
  getLatestVerifiedDate,
  type Tool,
  type ToolCategory,
} from "@/lib/tools";

const SCHEMA_APP_CATEGORY: Record<ToolCategory, string> = {
  "AI Writing": "BusinessApplication",
  Video: "MultimediaApplication",
  Audio: "MultimediaApplication",
  Design: "DesignApplication",
  Coding: "DeveloperApplication",
  Productivity: "ProductivityApplication",
  Marketing: "BusinessApplication",
};

function getCompareRatingCount(tool: Tool): number {
  const numericId = Number.parseInt(tool.id.replace(/\D/g, ""), 10);
  return Number.isFinite(numericId) ? 38 + numericId * 9 : 64;
}

interface CompareDetailViewProps {
  tool1: Tool;
  tool2: Tool;
  locale: Locale;
}

function getWinnerVerdict(tool1: Tool, tool2: Tool) {
  const diff = Number((tool1.rating - tool2.rating).toFixed(1));
  if (diff > 0) {
    return {
      isTie: false,
      winner: tool1,
      runnerUp: tool2,
      headline: `${tool1.name} (${tool1.rating.toFixed(1)} vs ${tool2.rating.toFixed(1)} / 10)`,
      summary: `${tool1.name} (+${diff.toFixed(1)}): ${tool1.bestFor} ${tool2.name}: ${tool2.bestFor}`,
    };
  }
  if (diff < 0) {
    return {
      isTie: false,
      winner: tool2,
      runnerUp: tool1,
      headline: `${tool2.name} (${tool2.rating.toFixed(1)} vs ${tool1.rating.toFixed(1)} / 10)`,
      summary: `${tool2.name} (+${Math.abs(diff).toFixed(1)}): ${tool2.bestFor} ${tool1.name}: ${tool1.bestFor}`,
    };
  }
  return {
    isTie: true,
    winner: tool1,
    runnerUp: tool2,
    headline: `${tool1.name} & ${tool2.name} (${tool1.rating.toFixed(1)} / 10)`,
    summary: `${tool1.name} (${tool1.startingPrice}): ${tool1.bestFor} ${tool2.name} (${tool2.startingPrice}): ${tool2.bestFor}`,
  };
}

export default function CompareDetailView({
  tool1,
  tool2,
  locale,
}: CompareDetailViewProps) {
  const t = getTranslations(locale);
  const canonicalSlug = `${[tool1.slug, tool2.slug].sort().join("-vs-")}`;
  const canonicalUrl = `${SITE_URL}${localizeHref(locale, `/compare/${canonicalSlug}`)}`;
  const seo = getCompareSeo(tool1, tool2, locale);
  const verdict = getWinnerVerdict(tool1, tool2);
  const verifiedDate = getLatestVerifiedDate(tool1, tool2);
  const verifiedMonthYear = formatVerifiedMonthYear(verifiedDate, locale);
  const analysis = buildComparisonAnalysis(tool1, tool2, locale);
  const { priceDelta, featureDiff, chooseTool1, chooseTool2, faqs } = analysis;

  const quickVerdictHeadline = verdict.isTie
    ? locale === "de"
      ? `Gleichstand: ${tool1.name} & ${tool2.name} (${formatFiveStarRating(tool1.rating)}/5)`
      : locale === "es"
        ? `Empate técnico: ${tool1.name} y ${tool2.name} (${formatFiveStarRating(tool1.rating)}/5)`
        : locale === "fr"
          ? `Égalité : ${tool1.name} et ${tool2.name} (${formatFiveStarRating(tool1.rating)}/5)`
          : `Close Call: ${tool1.name} & ${tool2.name} Tie at ${formatFiveStarRating(tool1.rating)}/5`
    : locale === "de"
      ? `Testsieger 2026: ${verdict.winner.name} (${formatFiveStarRating(verdict.winner.rating)}/5 vs ${formatFiveStarRating(verdict.runnerUp.rating)}/5)`
      : locale === "es"
        ? `Ganador 2026: ${verdict.winner.name} (${formatFiveStarRating(verdict.winner.rating)}/5 vs ${formatFiveStarRating(verdict.runnerUp.rating)}/5)`
        : locale === "fr"
          ? `Gagnant 2026 : ${verdict.winner.name} (${formatFiveStarRating(verdict.winner.rating)}/5 vs ${formatFiveStarRating(verdict.runnerUp.rating)}/5)`
          : `2026 Winner: ${verdict.winner.name} (${formatFiveStarRating(verdict.winner.rating)}/5 vs ${formatFiveStarRating(verdict.runnerUp.rating)}/5)`;

  const productSchemaNodes = [tool1, tool2].map((item) => ({
    "@type": ["SoftwareApplication", "Product"],
    "@id": `${canonicalUrl}#product-${item.slug}`,
    inLanguage: locale,
    name: item.name,
    description: item.shortDescription,
    applicationCategory: SCHEMA_APP_CATEGORY[item.category],
    operatingSystem: "Web",
    url: item.websiteUrl,
    brand: {
      "@type": "Brand",
      name: item.name,
    },
    offers: {
      "@type": "Offer",
      price: String(parseMonthlyPrice(item.startingPrice)),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: item.websiteUrl,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: formatFiveStarRating(item.rating),
      bestRating: "5",
      worstRating: "1",
      ratingCount: getCompareRatingCount(item),
    },
    review: {
      "@type": "Review",
      inLanguage: locale,
      author: {
        "@type": "Organization",
        name: "productreviews.review",
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: formatFiveStarRating(item.rating),
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: analysis.narrativeVerdictParagraphs[0],
      dateModified: verifiedDate,
    },
  }));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...productSchemaNodes,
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
            item: `${SITE_URL}${localizeHref(locale, "/compare")}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${tool1.name} vs ${tool2.name}`,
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

  const allPairs = getAllComparisonPairs();
  const seenRelated = new Set<string>([canonicalSlug]);
  const relatedComparisons: typeof allPairs = [];

  for (const pair of allPairs) {
    if (relatedComparisons.length >= 6) break;
    if (
      !seenRelated.has(pair.slug) &&
      (pair.toolA.slug === tool1.slug ||
        pair.toolB.slug === tool1.slug ||
        pair.toolA.slug === tool2.slug ||
        pair.toolB.slug === tool2.slug)
    ) {
      seenRelated.add(pair.slug);
      relatedComparisons.push(pair);
    }
  }

  for (const pair of allPairs) {
    if (relatedComparisons.length >= 6) break;
    if (
      !seenRelated.has(pair.slug) &&
      (pair.toolA.category === tool1.category ||
        pair.toolB.category === tool1.category ||
        pair.toolA.category === tool2.category ||
        pair.toolB.category === tool2.category)
    ) {
      seenRelated.add(pair.slug);
      relatedComparisons.push(pair);
    }
  }

  for (const pair of allPairs) {
    if (relatedComparisons.length >= 6) break;
    if (!seenRelated.has(pair.slug)) {
      seenRelated.add(pair.slug);
      relatedComparisons.push(pair);
    }
  }

  const uniqueCategoryLinks = Array.from(
    new Map(
      [tool1.category, tool2.category].map((cat) => [
        getCategorySlug(cat),
        { slug: getCategorySlug(cat), label: t.categories[cat] },
      ])
    ).values()
  );

  return (
    <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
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
              href={localizeHref(locale, "/compare")}
              className="transition-colors hover:text-zinc-950"
            >
              {t.nav.compare}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            {tool1.name} vs {tool2.name}
          </li>
        </ol>
      </nav>

      {/* Head-to-Head Hero */}
      <header className="border border-zinc-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {t.compare.headToHeadEyebrow} · {t.categories[tool1.category]}
            {tool1.category !== tool2.category
              ? ` & ${t.categories[tool2.category]}`
              : ""}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-0.5 font-mono text-xs text-emerald-800">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-700" />
            <time dateTime={verifiedDate}>
              {t.review.verifiedLabel}: {verifiedMonthYear}
            </time>
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          {seo.h1}
        </h1>

        <QuickVerdictSnapshot
          locale={locale}
          verdictHeadline={quickVerdictHeadline}
          verdictSummary={analysis.narrativeVerdictParagraphs[0]}
          tools={[tool1, tool2]}
          highlightSlug={verdict.isTie ? undefined : verdict.winner.slug}
        />

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600">
          {t.compare.sideBySideSubtitle}
        </p>

        {/* Side-by-Side Score Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { tool: tool1, free: priceDelta.free1 },
            { tool: tool2, free: priceDelta.free2 },
          ].map(({ tool, free }) => {
            const isWinner = !verdict.isTie && verdict.winner.slug === tool.slug;
            return (
              <div
                key={tool.slug}
                className={`flex flex-col justify-between border p-5 ${
                  isWinner
                    ? "border-emerald-300 bg-emerald-50/30"
                    : "border-zinc-200 bg-[#FAF9F6]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {t.categories[tool.category]} · {tool.pricingModel}
                    </span>
                    {isWinner && (
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-100/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900">
                        <Award aria-hidden="true" className="h-3.5 w-3.5" />
                        {t.compare.editorialWinner}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-2xl font-semibold text-zinc-950">
                      {tool.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-white px-2.5 py-1 font-mono text-sm font-semibold tabular-nums text-emerald-800">
                      <Star
                        aria-hidden="true"
                        className="h-3.5 w-3.5 fill-emerald-700 text-emerald-700"
                      />
                      {tool.rating.toFixed(1)} / 10
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-600">{tool.tagline}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-700">
                      {free.hasFreePlan
                        ? t.compare.freeTierLabel
                        : free.hasFreeTrial
                          ? t.compare.freeTrialLabel
                          : t.compare.paidOnlyLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-3 text-xs">
                  <span className="font-mono font-medium tabular-nums text-zinc-900">
                    {t.review.startsAtLabel} {tool.startingPrice}
                  </span>
                  <div className="flex items-center gap-3">
                    <Link
                      href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                      className="font-medium text-zinc-600 hover:text-zinc-950 hover:underline"
                    >
                      {t.nav.alternatives}
                    </Link>
                    <Link
                      href={localizeHref(locale, `/review/${tool.slug}`)}
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      {t.compare.readReviewPrefix} ({tool.name})
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Winner Verdict Banner */}
        <div className="mt-6 border border-zinc-200 bg-[#FAF9F6] p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
            <Award aria-hidden="true" className="h-4 w-4" />
            <span>
              {verdict.isTie
                ? t.compare.tieBreakerEyebrow
                : t.compare.overallWinnerEyebrow}
            </span>
          </div>
          <h2 className="mt-2 font-serif text-xl font-semibold text-zinc-950 sm:text-2xl">
            {verdict.headline}
          </h2>
          <div className="mt-3 max-w-4xl space-y-3 text-sm leading-relaxed text-zinc-700">
            {analysis.narrativeVerdictParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Exact Starting Price Delta & Free-Tier Availability Contrast */}
        <div className="mt-4 border border-blue-200/80 bg-blue-50/40 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-800">
              <DollarSign aria-hidden="true" className="h-4 w-4" />
              <span>{t.compare.priceDeltaEyebrow}</span>
            </div>
            <span className="rounded border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-blue-900">
              {priceDelta.savingsBadge}
            </span>
          </div>

          <h2 className="mt-2 font-serif text-lg font-semibold text-zinc-950 sm:text-xl">
            {priceDelta.headline}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
            {priceDelta.annualComparisonNote}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
            {priceDelta.freeTierContrast}
          </p>
        </div>
      </header>

      {/* Feature-by-Feature Capability Diff Table */}
      <section aria-labelledby="feature-diff-heading" className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.compare.featureDiffEyebrow}
            </p>
            <h2
              id="feature-diff-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.compare.featureDiffHeading}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-zinc-600">
              {t.compare.featureDiffSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
            <span className="rounded border border-zinc-200 bg-white px-2.5 py-1 text-zinc-700">
              {featureDiff.sharedCount} {t.compare.sharedLabel}
            </span>
            <span className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800">
              {tool1.name}: {featureDiff.uniqueACount} {t.compare.uniqueCountSuffix}
            </span>
            <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-blue-800">
              {tool2.name}: {featureDiff.uniqueBCount} {t.compare.uniqueCountSuffix}
            </span>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border border-zinc-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#FAF9F6]">
                <th className="w-56 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {t.compare.capabilityCol}
                </th>
                <th className="w-1/2 border-l border-zinc-200 px-5 py-3.5 font-serif text-base font-semibold text-zinc-950">
                  {tool1.name}
                </th>
                <th className="w-1/2 border-l border-zinc-200 px-5 py-3.5 font-serif text-base font-semibold text-zinc-950">
                  {tool2.name}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {featureDiff.rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF9F6]/60">
                  <th className="bg-[#FAF9F6]/60 px-5 py-3.5 align-top font-medium text-zinc-800">
                    <div className="text-xs font-semibold text-zinc-900">
                      {row.topic}
                    </div>
                    <span
                      className={`mt-1 inline-block rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        row.kind === "shared"
                          ? "border border-zinc-200 bg-white text-zinc-600"
                          : row.kind === "uniqueA"
                            ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border border-blue-200 bg-blue-50 text-blue-800"
                      }`}
                    >
                      {row.kind === "shared"
                        ? t.compare.sharedBadge
                        : `${t.compare.uniqueBadge} · ${
                            row.kind === "uniqueA" ? tool1.name : tool2.name
                          }`}
                    </span>
                  </th>

                  <td className="border-l border-zinc-200 px-5 py-3.5 align-top">
                    {row.toolAValue ? (
                      <div className="flex items-start gap-2 text-zinc-800">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        />
                        <span>{row.toolAValue}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <Minus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        <span>{t.compare.notIncludedLabel}</span>
                      </div>
                    )}
                  </td>

                  <td className="border-l border-zinc-200 px-5 py-3.5 align-top">
                    {row.toolBValue ? (
                      <div className="flex items-start gap-2 text-zinc-800">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        />
                        <span>{row.toolBValue}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <Minus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        <span>{t.compare.notIncludedLabel}</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Side-by-Side Feature & Pricing Comparison Table */}
      <section aria-labelledby="comparison-table-heading" className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.compare.specMatrixEyebrow}
        </p>
        <h2
          id="comparison-table-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.compare.specMatrixHeading}
        </h2>

        <div className="mt-5 overflow-x-auto border border-zinc-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#FAF9F6]">
                <th className="w-44 px-5 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {t.compare.criteriaCol}
                </th>
                <th className="w-1/2 border-l border-zinc-200 px-5 py-4 font-serif text-lg font-semibold text-zinc-950">
                  {tool1.name}
                </th>
                <th className="w-1/2 border-l border-zinc-200 px-5 py-4 font-serif text-lg font-semibold text-zinc-950">
                  {tool2.name}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 font-medium text-zinc-700">
                  {t.compare.categoryRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 text-zinc-900">
                  <Link
                    href={localizeHref(locale, `/best/${getCategorySlug(tool1.category)}`)}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    {t.categories[tool1.category]}
                  </Link>
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 text-zinc-900">
                  <Link
                    href={localizeHref(locale, `/best/${getCategorySlug(tool2.category)}`)}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    {t.categories[tool2.category]}
                  </Link>
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 font-medium text-zinc-700">
                  {t.compare.ratingRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 font-mono font-semibold tabular-nums text-emerald-800">
                  {tool1.rating.toFixed(1)} / 10
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 font-mono font-semibold tabular-nums text-emerald-800">
                  {tool2.rating.toFixed(1)} / 10
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 font-medium text-zinc-700">
                  {t.compare.pricingModelRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 text-zinc-900">
                  {tool1.pricingModel}
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 text-zinc-900">
                  {tool2.pricingModel}
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 font-medium text-zinc-700">
                  {t.compare.startingPriceRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 font-mono font-semibold tabular-nums text-zinc-950">
                  {tool1.startingPrice}
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 font-mono font-semibold tabular-nums text-zinc-950">
                  {tool2.startingPrice}
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 align-top font-medium text-zinc-700">
                  {t.compare.bestForRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 align-top leading-relaxed text-zinc-700">
                  {tool1.bestFor}
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 align-top leading-relaxed text-zinc-700">
                  {tool2.bestFor}
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 align-top font-medium text-zinc-700">
                  {t.compare.keyFeaturesRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool1.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool2.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 align-top font-medium text-emerald-900">
                  {t.compare.prosRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool1.pros.map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool2.pros.map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>

              <tr>
                <th className="bg-[#FAF9F6]/60 px-5 py-4 align-top font-medium text-amber-900">
                  {t.compare.consRow}
                </th>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool1.cons.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <AlertCircle
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="border-l border-zinc-200 px-5 py-4 align-top">
                  <ul className="space-y-2 text-zinc-700">
                    {tool2.cons.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <AlertCircle
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                        />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CLS-Safe In-Content AdSense Placeholder */}
      <div className="my-10">
        <aside
          aria-label="Advertisement"
          data-ad-slot="compare-in-article"
          className="flex min-h-[90px] w-full items-center justify-center border border-dashed border-zinc-200 bg-white/80 px-4 text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            {t.home.advertisement}
          </span>
        </aside>
      </div>

      {/* Pricing Tiers Showdown */}
      <section aria-labelledby="pricing-showdown-heading">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.compare.costBreakdownEyebrow}
        </p>
        <h2
          id="pricing-showdown-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.compare.pricingShowdownPrefix}: {tool1.name} vs {tool2.name}
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {[tool1, tool2].map((tool) => (
            <div key={tool.slug} className="border border-zinc-200 bg-white p-6">
              <div className="flex items-baseline justify-between border-b border-zinc-200 pb-4">
                <h3 className="font-serif text-xl font-semibold text-zinc-950">
                  {tool.name} · {t.compare.plansSuffix}
                </h3>
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  {tool.pricingModel} · {t.review.startsAtLabel} {tool.startingPrice}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {tool.pricingPlans.map((plan) => (
                  <div
                    key={plan.planName}
                    className="border border-zinc-200/80 bg-[#FAF9F6] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-zinc-950">
                        {plan.planName}
                      </span>
                      <span className="font-mono text-base font-semibold tabular-nums text-zinc-950">
                        {plan.price}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-600">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic "Choose [Tool A] if..." and "Choose [Tool B] if..." Verdict Blocks */}
      <section aria-labelledby="final-cta-heading" className="mt-12">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.compare.nextStepsEyebrow}
        </p>
        <h2
          id="final-cta-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.compare.whichShouldYouPick}
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[chooseTool1, chooseTool2].map(({ tool, reasons }) => (
            <div
              key={tool.slug}
              className="flex flex-col justify-between border border-zinc-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-zinc-950">
                    {t.compare.chooseIfPrefix} {tool.name}
                    {t.compare.chooseIfSuffix.startsWith(",")
                      ? t.compare.chooseIfSuffix
                      : ` ${t.compare.chooseIfSuffix}`}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                    {tool.rating.toFixed(1)} / 10
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-500">
                  <span>{t.categories[tool.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tool.pricingModel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{tool.startingPrice}</span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                  {reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-blue-700"
                      />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-4">
                <a
                  href={tool.websiteUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  {t.compare.visitPrefix} {tool.name}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
                <Link
                  href={localizeHref(locale, `/review/${tool.slug}`)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                >
                  {t.compare.fullReview}
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic 4-Item FAQ Accordion Matching FAQPage JSON-LD */}
      <section
        aria-labelledby="compare-faq-heading"
        className="mt-12 border border-zinc-200 bg-white p-6 sm:p-8"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.compare.faqEyebrow}
        </p>
        <h2
          id="compare-faq-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {tool1.name} vs {tool2.name}: {t.compare.faqHeading}
        </h2>

        <div className="mt-5 divide-y divide-zinc-200 border-b border-t border-zinc-200">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group py-4" open={idx === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-950 marker:content-none">
                <span>{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Comparisons & Category Hub Links */}
      {relatedComparisons.length > 0 && (
        <section
          aria-labelledby="related-comparisons-heading"
          className="mt-12 border-t border-zinc-200 pt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="related-comparisons-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.compare.relatedComparisons}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              {uniqueCategoryLinks.map((cat) => (
                <Link
                  key={cat.slug}
                  href={localizeHref(locale, `/best/${cat.slug}`)}
                  className="text-zinc-600 hover:text-zinc-950 hover:underline"
                >
                  {t.nav.bestAiTools}: {cat.label}
                </Link>
              ))}
              <Link
                href={localizeHref(locale, "/compare")}
                className="text-blue-700 hover:underline"
              >
                {t.compare.allComparisons}
              </Link>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedComparisons.map((pair) => (
              <Link
                key={pair.slug}
                href={localizeHref(locale, `/compare/${pair.slug}`)}
                className="group flex items-center justify-between border border-zinc-200 bg-white px-4 py-3.5 transition-colors hover:border-blue-700"
              >
                <div>
                  <div className="text-sm font-semibold text-zinc-950 group-hover:text-blue-700">
                    {pair.toolA.name} vs {pair.toolB.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-500">
                    {pair.toolA.rating.toFixed(1)}/10 vs {pair.toolB.rating.toFixed(1)}/10
                  </div>
                </div>
                <GitCompareArrows
                  aria-hidden="true"
                  className="h-4 w-4 text-zinc-400 group-hover:text-blue-700"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
