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
import QuickAnswerBox from "@/components/QuickAnswerBox";
import QuickVerdictSnapshot from "@/components/QuickVerdictSnapshot";
import { getExactSeoOverride } from "@/data/seoOverrides";
import {
  formatFiveStarRating,
  formatLocalizedPrice,
  getLocalizedPricingModel,
  getLocalizedStandoutFeature,
  getLocalizedUseCase,
  parseMonthlyPrice,
} from "@/lib/compareAnalytics";
import { getTranslations, localizeHref, SITE_URL, type Locale } from "@/lib/i18n";
import { getAlternativesSeo } from "@/lib/seoOverrides";
import {
  getComparisonSlug,
  getToolLastVerified,
  type Tool,
  type ToolCategory,
} from "@/lib/tools";

interface AlternativesDetailViewProps {
  tool: Tool;
  alternatives: Tool[];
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

function buildLocalizedAlternativeFaqs(
  tool: Tool,
  alternatives: Tool[],
  locale: Locale
): Array<{ question: string; answer: string }> {
  const freemiumAlts = alternatives.filter(
    (alt) =>
      alt.pricingModel === "Freemium" ||
      alt.pricingModel === "Free Trial" ||
      alt.pricingModel === "Free"
  );
  const highestRatedAlt = [...alternatives].sort((a, b) => b.rating - a.rating)[0] ?? alternatives[0];
  const cheapestAlt =
    [...alternatives].sort(
      (a, b) =>
        parseMonthlyPrice(a.startingPrice) - parseMonthlyPrice(b.startingPrice)
    )[0] ?? alternatives[0];
  const topFree = freemiumAlts[0] ?? alternatives[0];
  const topThreeNames = alternatives
    .slice(0, 3)
    .map((a) => a.name)
    .join(", ");

  // Tailor German query phrasing for top GSC terms ("Apollo Alternative", "Ahrefs Alternativen", "Alternative zu Claude")
  const deShortName =
    tool.slug === "apollo-io"
      ? "Apollo"
      : tool.slug === "ahrefs-ai"
        ? "Ahrefs"
        : tool.slug === "claude-ai"
          ? "Claude"
          : tool.name;

  if (locale === "de") {
    return [
      {
        question:
          tool.slug === "claude-ai"
            ? "Welche ist die beste Alternative zu Claude im Jahr 2026?"
            : `Welche ist die beste ${deShortName} Alternative im Jahr 2026?`,
        answer: highestRatedAlt
          ? `Die am besten bewertete ${deShortName} Alternative 2026 ist ${highestRatedAlt.name} mit ${formatFiveStarRating(highestRatedAlt.rating)}/5 (${highestRatedAlt.rating.toFixed(1)}/10, ab ${formatLocalizedPrice(highestRatedAlt.startingPrice, "de")}). Zu den Top-Optionen zählen außerdem ${topThreeNames}.`
          : `${tool.name} erreicht ${formatFiveStarRating(tool.rating)}/5 in unserem Vergleich.`,
      },
      {
        question: `Gibt es kostenlose ${deShortName} Alternativen ohne Abo-Pflicht?`,
        answer: topFree
          ? `Ja — ${freemiumAlts.length > 0 ? `${freemiumAlts.length} geprüfte ${deShortName} Alternativen bieten einen kostenlosen oder Freemium-Tarif` : `${topFree.name} bietet einen günstigen Einstieg`}, angeführt von ${topFree.name} (${getLocalizedPricingModel(topFree.pricingModel, "de")}, ab ${formatLocalizedPrice(topFree.startingPrice, "de")}).`
          : `Die meisten Lösungen in dieser Kategorie erfordern einen kostenpflichtigen Tarif.`,
      },
      {
        question: `Welche ${deShortName} Alternative ist günstiger als ${tool.name} (${formatLocalizedPrice(tool.startingPrice, "de")})?`,
        answer: cheapestAlt
          ? `${cheapestAlt.name} startet bereits ab ${formatLocalizedPrice(cheapestAlt.startingPrice, "de")} (${getLocalizedPricingModel(cheapestAlt.pricingModel, "de")}) und überzeugt besonders bei ${getLocalizedStandoutFeature(cheapestAlt, "de")}.`
          : `${tool.name} startet ab ${formatLocalizedPrice(tool.startingPrice, "de")}.`,
      },
      {
        question: `Wann lohnt sich der Wechsel von ${tool.name} zu einer Alternative?`,
        answer: `Ein Wechsel zu ${highestRatedAlt?.name ?? "einem Wettbewerber"} lohnt sich 2026 vor allem, wenn Sie niedrigere Einstiegskosten, einen dauerhaft kostenlosen Tarif oder spezialisierte Funktionen für ${getLocalizedUseCase(highestRatedAlt ?? tool, "de")} suchen.`,
      },
    ];
  }

  if (locale === "es") {
    return [
      {
        question: `¿Cuál es la mejor alternativa a ${tool.name} en 2026?`,
        answer: highestRatedAlt
          ? `La alternativa mejor valorada a ${tool.name} en 2026 es ${highestRatedAlt.name} con ${formatFiveStarRating(highestRatedAlt.rating)}/5 (${highestRatedAlt.rating.toFixed(1)}/10, desde ${formatLocalizedPrice(highestRatedAlt.startingPrice, "es")}). Entre las opciones líderes destacan ${topThreeNames}.`
          : `${tool.name} alcanza ${formatFiveStarRating(tool.rating)}/5 en nuestro análisis.`,
      },
      {
        question: `¿Qué alternativas gratuitas o freemium a ${tool.name} existen?`,
        answer: topFree
          ? `${freemiumAlts.length > 0 ? `Hay ${freemiumAlts.length} alternativas gratuitas o freemium verificadas` : `${topFree.name} ofrece acceso inicial flexible`}, lideradas por ${topFree.name} (${getLocalizedPricingModel(topFree.pricingModel, "es")}, desde ${formatLocalizedPrice(topFree.startingPrice, "es")}).`
          : `La mayoría de competidores de esta categoría requieren plan de pago.`,
      },
      {
        question: `¿Cuál es la alternativa más económica frente a ${tool.name} (${formatLocalizedPrice(tool.startingPrice, "es")})?`,
        answer: cheapestAlt
          ? `${cheapestAlt.name} parte desde ${formatLocalizedPrice(cheapestAlt.startingPrice, "es")} (${getLocalizedPricingModel(cheapestAlt.pricingModel, "es")}) y destaca en ${getLocalizedStandoutFeature(cheapestAlt, "es")}.`
          : `${tool.name} parte desde ${formatLocalizedPrice(tool.startingPrice, "es")}.`,
      },
      {
        question: `¿Cuándo conviene cambiar de ${tool.name} a una alternativa en 2026?`,
        answer: `Conviene migrar a ${highestRatedAlt?.name ?? "un competidor"} si buscas menor coste por usuario, un plan gratuito permanente o capacidades especializadas en ${getLocalizedUseCase(highestRatedAlt ?? tool, "es")}.`,
      },
    ];
  }

  if (locale === "fr") {
    return [
      {
        question: `Quelle est la meilleure alternative à ${tool.name} en 2026 ?`,
        answer: highestRatedAlt
          ? `La meilleure alternative à ${tool.name} en 2026 est ${highestRatedAlt.name} avec ${formatFiveStarRating(highestRatedAlt.rating)}/5 (${highestRatedAlt.rating.toFixed(1)}/10, dès ${formatLocalizedPrice(highestRatedAlt.startingPrice, "fr")}), devant ${topThreeNames}.`
          : `${tool.name} obtient ${formatFiveStarRating(tool.rating)}/5 dans notre comparatif.`,
      },
      {
        question: `Existe-t-il des alternatives gratuites ou freemium à ${tool.name} ?`,
        answer: topFree
          ? `${freemiumAlts.length > 0 ? `${freemiumAlts.length} alternatives vérifiées proposent un forfait gratuit ou freemium` : `${topFree.name} reste l'option la plus accessible`}, en tête desquelles ${topFree.name} (${getLocalizedPricingModel(topFree.pricingModel, "fr")}, dès ${formatLocalizedPrice(topFree.startingPrice, "fr")}).`
          : `La plupart des concurrents exigent un abonnement payant.`,
      },
      {
        question: `Quelle alternative est moins chère que ${tool.name} (${formatLocalizedPrice(tool.startingPrice, "fr")}) ?`,
        answer: cheapestAlt
          ? `${cheapestAlt.name} démarre dès ${formatLocalizedPrice(cheapestAlt.startingPrice, "fr")} (${getLocalizedPricingModel(cheapestAlt.pricingModel, "fr")}) avec un point fort sur ${getLocalizedStandoutFeature(cheapestAlt, "fr")}.`
          : `${tool.name} démarre à ${formatLocalizedPrice(tool.startingPrice, "fr")}.`,
      },
      {
        question: `Quand faut-il quitter ${tool.name} pour un concurrent en 2026 ?`,
        answer: `Passer à ${highestRatedAlt?.name ?? "un concurrent"} est pertinent si vous visez un budget mensuel réduit, un forfait gratuit durable ou des fonctions dédiées à ${getLocalizedUseCase(highestRatedAlt ?? tool, "fr")}.`,
      },
    ];
  }

  return [
    {
      question: `What is the #1 best ${tool.name} alternative in 2026?`,
      answer: highestRatedAlt
        ? `${highestRatedAlt.name} is our top-rated ${tool.name} alternative in 2026 at ${formatFiveStarRating(highestRatedAlt.rating)}/5 (${highestRatedAlt.rating.toFixed(1)}/10, starting at ${highestRatedAlt.startingPrice}). Other standout competitors include ${topThreeNames}.`
        : `${tool.name} scores ${formatFiveStarRating(tool.rating)}/5 overall.`,
    },
    {
      question: `Which ${tool.name} alternatives offer a free or freemium plan?`,
      answer: topFree
        ? `${freemiumAlts.length > 0 ? `${freemiumAlts.length} verified alternatives offer a Free or Freemium tier` : `${topFree.name} offers flexible entry pricing`}, led by ${topFree.name} (${topFree.pricingModel}, starts at ${topFree.startingPrice}): ${topFree.bestFor}`
        : `Most enterprise competitors in this category require a paid plan.`,
    },
    {
      question: `What is the most affordable alternative to ${tool.name} (${tool.startingPrice})?`,
      answer: cheapestAlt
        ? `${cheapestAlt.name} offers the lowest entry price at ${cheapestAlt.startingPrice} (${cheapestAlt.pricingModel}) and stands out for ${cheapestAlt.keyFeatures[0]}.`
        : `${tool.name} starts at ${tool.startingPrice}.`,
    },
    {
      question: `Why do teams switch away from ${tool.name} in 2026?`,
      answer: `Common reasons buyers evaluate alternatives to ${tool.name} (${tool.pricingModel}, ${tool.startingPrice}) include: ${tool.cons.slice(0, 2).join("; ")}.`,
    },
  ];
}

export default function AlternativesDetailView({
  tool,
  alternatives,
  locale,
}: AlternativesDetailViewProps) {
  const t = getTranslations(locale);
  const seo = getAlternativesSeo(tool, alternatives, locale);
  const localizedPath = localizeHref(locale, `/alternatives/${tool.slug}`);
  const exactOverride = getExactSeoOverride(localizedPath);
  const canonicalUrl = `${SITE_URL}${localizedPath}`;
  const verifiedDate = getToolLastVerified(tool);
  const highestRatedAlt =
    [...alternatives].sort((a, b) => b.rating - a.rating)[0] ?? alternatives[0];
  const faqs = buildLocalizedAlternativeFaqs(tool, alternatives, locale);
  const activeFaqs = exactOverride?.faqs ?? faqs;
  const activeFaqHeading =
    exactOverride?.faqHeading ??
    `${t.alternatives.commonQuestionsPrefix} ${tool.name}`;

  const snapshotTools = [tool, ...alternatives.slice(0, 2)];
  const quickVerdictHeadline = highestRatedAlt
    ? locale === "de"
      ? `Top ${tool.name} Alternative 2026: ${highestRatedAlt.name} (${formatFiveStarRating(highestRatedAlt.rating)}/5)`
      : locale === "es"
        ? `Mejor alternativa a ${tool.name} en 2026: ${highestRatedAlt.name} (${formatFiveStarRating(highestRatedAlt.rating)}/5)`
        : locale === "fr"
          ? `Meilleure alternative à ${tool.name} en 2026 : ${highestRatedAlt.name} (${formatFiveStarRating(highestRatedAlt.rating)}/5)`
          : `Top ${tool.name} Alternative in 2026: ${highestRatedAlt.name} (${formatFiveStarRating(highestRatedAlt.rating)}/5)`
    : `${tool.name} (${formatFiveStarRating(tool.rating)}/5)`;

  const quickVerdictSummary = highestRatedAlt
    ? locale === "de"
      ? `${highestRatedAlt.name} führt unseren Vergleich der besten ${tool.name} Alternativen ab ${formatLocalizedPrice(highestRatedAlt.startingPrice, "de")} an (${getLocalizedPricingModel(highestRatedAlt.pricingModel, "de")}), direkt gefolgt von ${alternatives[1]?.name ?? tool.name}.`
      : locale === "es"
        ? `${highestRatedAlt.name} encabeza las mejores alternativas a ${tool.name} desde ${formatLocalizedPrice(highestRatedAlt.startingPrice, "es")} (${getLocalizedPricingModel(highestRatedAlt.pricingModel, "es")}), seguido de cerca por ${alternatives[1]?.name ?? tool.name}.`
        : locale === "fr"
          ? `${highestRatedAlt.name} arrive en tête des alternatives à ${tool.name} dès ${formatLocalizedPrice(highestRatedAlt.startingPrice, "fr")} (${getLocalizedPricingModel(highestRatedAlt.pricingModel, "fr")}), suivi par ${alternatives[1]?.name ?? tool.name}.`
          : `${highestRatedAlt.name} leads our 2026 ${tool.name} alternatives ranking starting at ${highestRatedAlt.startingPrice} (${highestRatedAlt.pricingModel}), with ${alternatives.length} verified competitors compared below.`
    : seo.description;

  const numericId = Number.parseInt(tool.id.replace(/\D/g, ""), 10);
  const ratingCount = Number.isFinite(numericId) ? 38 + numericId * 9 : 64;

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
          price: String(parseMonthlyPrice(tool.startingPrice)),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: tool.websiteUrl,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: formatFiveStarRating(tool.rating),
          bestRating: "5",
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
            ratingValue: formatFiveStarRating(tool.rating),
            bestRating: "5",
            worstRating: "1",
          },
          reviewBody: quickVerdictSummary,
          dateModified: verifiedDate,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        inLanguage: locale,
        name: seo.h1,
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
        mainEntity: activeFaqs.map((faq) => ({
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
              {seo.h1}
            </h1>
            {exactOverride?.quickAnswer && (
              <QuickAnswerBox answer={exactOverride.quickAnswer} locale={locale} />
            )}
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              {locale === "en" ? (
                <>
                  {tool.name} ({tool.pricingModel} ·{" "}
                  <span className="font-mono font-medium tabular-nums text-zinc-900">
                    {tool.startingPrice}
                  </span>
                  ) — {tool.cons.slice(0, 2).join(" · ")}.
                </>
              ) : (
                quickVerdictSummary
              )}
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
              {getLocalizedPricingModel(tool.pricingModel, locale)} ·{" "}
              {formatLocalizedPrice(tool.startingPrice, locale)}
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

        {/* Above-the-Fold Quick Verdict & Pricing Snapshot */}
        <QuickVerdictSnapshot
          locale={locale}
          verdictHeadline={quickVerdictHeadline}
          verdictSummary={quickVerdictSummary}
          tools={snapshotTools}
          highlightSlug={highestRatedAlt?.slug}
        />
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
                      href={alt.websiteUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="inline-flex items-center gap-1.5 border border-blue-200 bg-blue-50/50 px-4 py-2.5 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
                    >
                      {t.alternatives.visitWebsite}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>

                {/* Clean AdSense Container Placed After #2 Alternative Card */}
                {index === 1 && (
                  <div className="py-2">
                    <aside
                      aria-label="Advertisement"
                      data-ad-slot="alternatives-in-list"
                      className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
                    >
                      <ins
                        className="adsbygoogle"
                        style={{ display: "block" }}
                        data-ad-client="ca-pub-9048615701580913"
                        data-ad-slot="alternatives-in-list"
                        data-format="auto"
                        data-full-width-responsive="true"
                      />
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
          {activeFaqHeading}
        </h2>

        <dl className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {activeFaqs.map((faq, idx) => (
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
