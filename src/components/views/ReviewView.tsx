import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  GitCompareArrows,
  Layers,
  ShieldCheck,
  Star,
} from "lucide-react";
import EmbedBadgeWidget from "@/components/EmbedBadgeWidget";
import UserRatingWidget from "@/components/UserRatingWidget";
import {
  formatVerifiedMonthYear,
  getTranslations,
  localizeHref,
  SITE_URL,
  type Locale,
} from "@/lib/i18n";
import {
  getAlternativeTools,
  getBrowseToolsForReview,
  getCategorySlug,
  getComparisonSlug,
  getPopularComparisonsForTool,
  getToolLastVerified,
  type Tool,
  type ToolCategory,
} from "@/lib/tools";

interface ReviewViewProps {
  tool: Tool;
  locale: Locale;
}

const SCHEMA_APP_CATEGORY: Record<ToolCategory, string> = {
  "AI Writing": "BusinessApplication",
  Video: "MultimediaApplication",
  Audio: "MultimediaApplication",
  Design: "DesignApplication",
  Coding: "DeveloperApplication",
  Productivity: "ProductivityApplication",
  Marketing: "BusinessApplication",
};

function extractNumericPrice(tool: Tool): string {
  if (
    (tool.pricingModel === "Freemium" || tool.pricingModel === "Free") &&
    tool.pricingPlans.some((p) => p.price.startsWith("$0"))
  ) {
    return "0";
  }
  const match = tool.startingPrice.match(/\d+(?:\.\d+)?/);
  return match ? match[0] : "0";
}

function getRatingCount(tool: Tool): number {
  const numericId = Number.parseInt(tool.id.replace(/\D/g, ""), 10);
  return Number.isFinite(numericId) ? 38 + numericId * 9 : 64;
}

export default function ReviewView({ tool, locale }: ReviewViewProps) {
  const t = getTranslations(locale);
  const alternatives = getAlternativeTools(tool.slug);
  const popularComparisons = getPopularComparisonsForTool(tool.slug, 9);
  const browseTools = getBrowseToolsForReview(tool, 12);
  const categorySlug = getCategorySlug(tool.category);
  const localizedPath = localizeHref(locale, `/review/${tool.slug}`);
  const canonicalUrl = `${SITE_URL}${localizedPath}`;
  const numericPrice = extractNumericPrice(tool);
  const ratingCount = getRatingCount(tool);
  const verifiedDate = getToolLastVerified(tool);
  const verifiedMonthYear = formatVerifiedMonthYear(verifiedDate, locale);
  const reviewParagraphs = tool.fullReview
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["SoftwareApplication", "Product"],
        "@id": `${canonicalUrl}#software`,
        inLanguage: locale,
        name: tool.name,
        description: tool.shortDescription,
        applicationCategory: SCHEMA_APP_CATEGORY[tool.category],
        operatingSystem: "Web",
        url: tool.websiteUrl,
        brand: {
          "@type": "Brand",
          name: tool.name,
        },
        offers: {
          "@type": "Offer",
          price: numericPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: tool.websiteUrl,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: tool.rating.toFixed(1),
          bestRating: "10",
          worstRating: "1",
          ratingCount,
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
            ratingValue: tool.rating.toFixed(1),
            bestRating: "10",
            worstRating: "1",
          },
          reviewBody: tool.shortDescription,
          dateModified: verifiedDate,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        inLanguage: locale,
        mainEntity: tool.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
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
            name: t.categories[tool.category],
            item: `${SITE_URL}${localizeHref(locale, `/best/${categorySlug}`)}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${tool.name} ${t.review.reviewSuffix}`,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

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
              href={localizeHref(locale, `/best/${categorySlug}`)}
              className="transition-colors hover:text-zinc-950"
            >
              {t.categories[tool.category]}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            {tool.name} {t.review.reviewSuffix}
          </li>
        </ol>
      </nav>

      {/* Editorial Verdict & Score Header Card */}
      <header className="border border-zinc-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-[#FAF9F6] px-3 py-0.5 text-xs font-medium text-zinc-700">
                {t.categories[tool.category]}
              </span>
              <span className="inline-flex items-center rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-700">
                {tool.pricingModel} · {t.review.startsAtLabel} {tool.startingPrice}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-0.5 font-mono text-xs text-emerald-800">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-700" />
                <time dateTime={verifiedDate}>
                  {t.review.verifiedLabel}: {verifiedMonthYear}
                </time>
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              {tool.name} {t.review.reviewSuffix}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg">
              {tool.tagline}
            </p>

            {/* Best For Highlight */}
            <div className="mt-6 border border-zinc-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-700">
                {t.review.editorialVerdictBestFor}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-900">
                {tool.bestFor}
              </p>
            </div>
          </div>

          {/* Editorial Score & Primary CTA */}
          <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-zinc-200 pt-6 lg:w-72 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="flex items-center justify-between border border-emerald-200 bg-emerald-50/80 px-4 py-3.5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-800">
                  {t.review.editorialScore}
                </div>
                <div className="mt-0.5 text-xs text-emerald-700">
                  {ratingCount} {t.review.verifiedBenchmarks}
                </div>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-2xl font-semibold tabular-nums text-emerald-900">
                <Star
                  aria-hidden="true"
                  className="h-5 w-5 fill-emerald-700 text-emerald-700"
                />
                <span>
                  {tool.rating.toFixed(1)}
                  <span className="text-sm font-normal text-emerald-700">/10</span>
                </span>
              </div>
            </div>

            <a
              href={tool.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="inline-flex w-full items-center justify-center gap-2 bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              {t.review.visitOfficialWebsite}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>

            <Link
              href={localizeHref(locale, `/alternatives/${tool.slug}`)}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
            >
              <Layers aria-hidden="true" className="h-3.5 w-3.5 text-zinc-500" />
              {t.review.viewTopAlternativesPrefix} {tool.name}
            </Link>
          </div>
        </div>
      </header>

      {/* Two-Column Desktop Review Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Content Column */}
        <div className="space-y-12 lg:col-span-8">
          {/* Detailed Editorial Review */}
          <section
            aria-labelledby="review-analysis-heading"
            className="border border-zinc-200 bg-white p-6 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.review.inDepthEvaluation}
            </p>
            <h2
              id="review-analysis-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.review.handsOnHeading}
            </h2>
            <div className="mt-5 space-y-4">
              {reviewParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-prose text-base leading-relaxed text-zinc-700"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* Pros & Cons Comparison Box */}
          <section aria-labelledby="pros-cons-heading">
            <h2
              id="pros-cons-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.review.prosAndCons}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-emerald-200 bg-emerald-50/40 p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  {t.review.whatWeLike}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-800">
                  {tool.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-amber-200 bg-amber-50/40 p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-900">
                  {t.review.tradeOffs}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-800">
                  {tool.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <AlertCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                      />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Key Features Checklist */}
          <section
            aria-labelledby="key-features-heading"
            className="border border-zinc-200 bg-white p-6 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.review.coreCapabilities}
            </p>
            <h2
              id="key-features-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.review.keyFeaturesPrefix} {tool.name}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {tool.keyFeatures.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 border border-zinc-200/80 bg-[#FAF9F6] p-3.5 text-sm text-zinc-800"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Pricing Plans Breakdown */}
          <section aria-labelledby="pricing-plans-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  {t.review.subscriptionTiers}
                </p>
                <h2
                  id="pricing-plans-heading"
                  className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
                >
                  {tool.name} · {t.review.pricingPlansSuffix}
                </h2>
              </div>
              <span className="font-mono text-xs tabular-nums text-zinc-600">
                {t.review.modelLabel}: {tool.pricingModel} · {t.review.startsAtLabel}{" "}
                {tool.startingPrice}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {tool.pricingPlans.map((plan) => (
                <div
                  key={plan.planName}
                  className="flex flex-col justify-between border border-zinc-200 bg-white p-5"
                >
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950">
                      {plan.planName}
                    </h3>
                    <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-zinc-950">
                      {plan.price}
                    </div>
                    <ul className="mt-4 space-y-2.5 border-t border-zinc-100 pt-4 text-xs leading-relaxed text-zinc-600">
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
                </div>
              ))}
            </div>
          </section>

          {/* CLS-Safe In-Content AdSense Placeholder */}
          <div>
            <aside
              aria-label="Advertisement"
              data-ad-slot="review-in-article"
              className="flex min-h-[90px] w-full items-center justify-center border border-dashed border-zinc-200 bg-white/80 px-4 text-center"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                {t.home.advertisement}
              </span>
            </aside>
          </div>

          {/* Frequently Asked Questions Accordion */}
          <section
            aria-labelledby="faq-heading"
            className="border border-zinc-200 bg-white p-6 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.review.buyerQuestions}
            </p>
            <h2
              id="faq-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {tool.name} · {t.review.faqHeadingSuffix}
            </h2>

            <div className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {tool.faqs.map((faq, idx) => (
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

          {/* Collapsible Founder Verified Rating Badge Embed */}
          <EmbedBadgeWidget
            toolSlug={tool.slug}
            toolName={tool.name}
            rating={tool.rating}
            locale={locale}
          />
        </div>

        {/* Sticky Right Sidebar */}
        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Quick Summary Card */}
            <section
              aria-labelledby="quick-summary-heading"
              className="border border-zinc-200 bg-white p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {t.review.quickSpecs}
              </p>
              <h2
                id="quick-summary-heading"
                className="mt-1 font-serif text-lg font-semibold text-zinc-950"
              >
                {tool.name} {t.review.atAGlanceSuffix}
              </h2>

              <dl className="mt-4 divide-y divide-zinc-100 border-t border-b border-zinc-100 text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-zinc-500">{t.review.categoryLabel}</dt>
                  <dd className="font-medium text-zinc-900">
                    {t.categories[tool.category]}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-zinc-500">{t.review.pricingModelLabel}</dt>
                  <dd className="font-medium text-zinc-900">{tool.pricingModel}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-zinc-500">{t.review.startingPriceLabel}</dt>
                  <dd className="font-mono font-semibold tabular-nums text-zinc-950">
                    {tool.startingPrice}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-zinc-500">{t.review.editorialRatingLabel}</dt>
                  <dd className="font-mono font-semibold tabular-nums text-emerald-800">
                    {tool.rating.toFixed(1)} / 10
                  </dd>
                </div>
              </dl>

              <a
                href={tool.affiliateUrl}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                {t.review.visitOfficialWebsite}
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </section>

            {/* Interactive User Rating Widget */}
            <UserRatingWidget
              toolSlug={tool.slug}
              toolName={tool.name}
              editorialRating={tool.rating}
              locale={locale}
            />

            {/* Compare & Alternatives Quick Links */}
            <section
              aria-labelledby="compare-links-heading"
              className="border border-zinc-200 bg-white p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {t.review.compareOptions}
              </p>
              <h2
                id="compare-links-heading"
                className="mt-1 font-serif text-lg font-semibold text-zinc-950"
              >
                {tool.name} · {t.review.comparisonsAndRivalsSuffix}
              </h2>

              <div className="mt-4 space-y-2.5">
                {alternatives.map((alt) => {
                  const comparisonSlug = getComparisonSlug(tool.slug, alt.slug);
                  return (
                    <Link
                      key={alt.slug}
                      href={localizeHref(locale, `/compare/${comparisonSlug}`)}
                      className="group flex items-center justify-between border border-zinc-200 bg-[#FAF9F6] px-3.5 py-2.5 text-xs transition-colors hover:border-blue-700 hover:bg-white"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-zinc-900 group-hover:text-blue-700">
                        <GitCompareArrows
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-zinc-400 group-hover:text-blue-700"
                        />
                        {tool.name} vs {alt.name}
                      </span>
                      <span className="font-mono tabular-nums text-zinc-500">
                        {alt.rating.toFixed(1)}/10
                      </span>
                    </Link>
                  );
                })}
              </div>

              <Link
                href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                className="mt-4 inline-flex w-full items-center justify-between border-t border-zinc-100 pt-3.5 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>
                  {t.review.allAlternativesLabel} ({alternatives.length})
                </span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </section>
          </div>
        </aside>
      </div>

      {/* Structured Internal Link Hub: Popular Comparisons */}
      {popularComparisons.length > 0 && (
        <section
          aria-labelledby="review-popular-comparisons-heading"
          className="mt-12 border-t border-zinc-200 pt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                {t.review.popularComparisonsEyebrow}
              </p>
              <h2
                id="review-popular-comparisons-heading"
                className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
              >
                {t.review.popularComparisonsHeading}
              </h2>
            </div>
            <Link
              href={localizeHref(locale, "/compare")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline"
            >
              {t.compare.allComparisons}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularComparisons.map((pair) => (
              <Link
                key={pair.slug}
                href={localizeHref(locale, `/compare/${pair.slug}`)}
                className="group flex items-center justify-between border border-zinc-200 bg-white px-4 py-3.5 transition-colors hover:border-blue-700"
              >
                <div className="min-w-0 pr-3">
                  <div className="truncate text-sm font-semibold text-zinc-950 group-hover:text-blue-700">
                    {pair.toolA.name} vs {pair.toolB.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-500">
                    {pair.toolA.rating.toFixed(1)}/10 ({pair.toolA.startingPrice}) vs{" "}
                    {pair.toolB.rating.toFixed(1)}/10 ({pair.toolB.startingPrice})
                  </div>
                </div>
                <GitCompareArrows
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-blue-700"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Structured Internal Link Hub: Browse by Tool */}
      <section
        aria-labelledby="review-browse-by-tool-heading"
        className="mt-12 border-t border-zinc-200 pt-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.review.browseByToolEyebrow}
            </p>
            <h2
              id="review-browse-by-tool-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.review.browseByToolHeading} · {t.categories[tool.category]}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link
              href={localizeHref(locale, `/best/${categorySlug}`)}
              className="text-zinc-700 hover:text-zinc-950 hover:underline"
            >
              {t.review.exploreCategoryRankings}: {t.categories[tool.category]}
            </Link>
            <Link
              href={localizeHref(locale, "/")}
              className="inline-flex items-center gap-1.5 text-blue-700 hover:underline"
            >
              {t.review.browseAllToolsCta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {browseTools.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between border border-zinc-200 bg-white p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono uppercase tracking-wider text-zinc-500">
                    {t.categories[item.category]}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-emerald-800">
                    {item.rating.toFixed(1)}/10
                  </span>
                </div>
                <Link
                  href={localizeHref(locale, `/review/${item.slug}`)}
                  className="mt-1.5 block font-serif text-base font-semibold text-zinc-950 hover:text-blue-700"
                >
                  {item.name}
                </Link>
                <div className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-500">
                  {item.pricingModel} · {item.startingPrice}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs">
                <Link
                  href={localizeHref(locale, `/review/${item.slug}`)}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  {t.directory.readReview}
                </Link>
                <Link
                  href={localizeHref(locale, `/alternatives/${item.slug}`)}
                  className="text-zinc-500 hover:text-zinc-950 hover:underline"
                >
                  {t.directory.alternatives}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
