import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  GitCompareArrows,
  ShieldCheck,
  Star,
} from "lucide-react";
import QuickAnswerBox from "@/components/QuickAnswerBox";
import { getExactSeoOverride } from "@/data/seoOverrides";
import {
  formatVerifiedMonthYear,
  getBestCategoryLabel,
  getTranslations,
  localizeHref,
  SITE_URL,
  type Locale,
} from "@/lib/i18n";
import { getBestCategorySeo } from "@/lib/seoOverrides";
import {
  BEST_CATEGORY_SLUGS,
  getComparisonSlug,
  getLatestVerifiedDate,
  getPopularComparisonsForCategory,
  type BestCategorySlug,
  type Tool,
} from "@/lib/tools";

interface BestCategoryViewProps {
  slug: BestCategorySlug;
  tools: Tool[];
  locale: Locale;
}

function buildCategoryFaqs(
  slug: BestCategorySlug,
  label: string,
  tools: Tool[],
  locale: Locale
): Array<{ question: string; answer: string }> {
  const top = tools[0];
  const runnerUp = tools[1];
  const freeOrFreemium = tools.filter(
    (item) => item.pricingModel === "Free" || item.pricingModel === "Freemium"
  );
  const topFreeNames = freeOrFreemium
    .slice(0, 3)
    .map((item) => item.name)
    .join(", ");

  if (locale === "es") {
    return [
      {
        question: `¿Cuál es la mejor plataforma de ${label} en 2026?`,
        answer: top
          ? `${top.name} ocupa el puesto #1 en nuestro ranking editorial de 2026 con una puntuación de ${top.rating.toFixed(1)}/10 (${top.startingPrice}). ${top.bestFor}`
          : "",
      },
      {
        question: `¿Qué opciones gratuitas o freemium destacan en ${label}?`,
        answer:
          freeOrFreemium.length > 0
            ? `Actualmente hay ${freeOrFreemium.length} plataformas gratuitas o freemium verificadas, encabezadas por ${topFreeNames}.`
            : `La mayoría de las plataformas de esta categoría requieren planes de pago con pruebas gratuitas limitadas.`,
      },
      {
        question: `¿Cómo se comparan ${top?.name ?? "las líderes"} y ${runnerUp?.name ?? "sus rivales"}?`,
        answer:
          top && runnerUp
            ? `${top.name} (${top.rating.toFixed(1)}/10, desde ${top.startingPrice}) destaca por ${top.bestFor.toLowerCase()} Mientras tanto, ${runnerUp.name} (${runnerUp.rating.toFixed(1)}/10, desde ${runnerUp.startingPrice}) es ideal para ${runnerUp.bestFor.toLowerCase()}`
            : "",
      },
      {
        question: `¿Cómo evalúa productreviews.review este ranking de ${label}?`,
        answer: `Cada herramienta se analiza mediante pruebas prácticas de calidad, precios reales, limitaciones y casos de uso empresariales, con auditorías semanales de disponibilidad y frescura.`,
      },
    ].filter((f) => Boolean(f.answer));
  }

  if (locale === "de") {
    return [
      {
        question: `Welches ist das beste ${label}-KI-Tool 2026?`,
        answer: top
          ? `${top.name} belegt Platz 1 in unserem Redaktions-Ranking 2026 mit ${top.rating.toFixed(1)}/10 Punkten (ab ${top.startingPrice}). ${top.bestFor}`
          : "",
      },
      {
        question: `Welche kostenlosen oder Freemium-Tools gibt es im Bereich ${label}?`,
        answer:
          freeOrFreemium.length > 0
            ? `${freeOrFreemium.length} geprüfte Plattformen bieten kostenlose oder Freemium-Tarife, angeführt von ${topFreeNames}.`
            : `Die meisten Lösungen in dieser Kategorie erfordern einen kostenpflichtigen Tarif.`,
      },
      {
        question: `Wie schneiden ${top?.name ?? "die Top-Tools"} im Vergleich zu ${runnerUp?.name ?? "Alternativen"} ab?`,
        answer:
          top && runnerUp
            ? `${top.name} (${top.rating.toFixed(1)}/10, ab ${top.startingPrice}) überzeugt besonders für: ${top.bestFor} ${runnerUp.name} (${runnerUp.rating.toFixed(1)}/10, ab ${runnerUp.startingPrice}) eignet sich stark für: ${runnerUp.bestFor}`
            : "",
      },
      {
        question: `Wie erstellt productreviews.review diese ${label}-Bestenliste?`,
        answer: `Alle Plattformen werden unabhängig auf Output-Qualität, Tariftransparenz, Workflow-Integrationen und Preis-Leistung geprüft und wöchentlich auf Aktualität verifiziert.`,
      },
    ].filter((f) => Boolean(f.answer));
  }

  if (locale === "fr") {
    return [
      {
        question: `Quel est le meilleur outil IA de ${label} en 2026 ?`,
        answer: top
          ? `${top.name} arrive en tête de notre classement éditorial 2026 avec une note de ${top.rating.toFixed(1)}/10 (à partir de ${top.startingPrice}). ${top.bestFor}`
          : "",
      },
      {
        question: `Quels outils gratuits ou freemium sont disponibles pour ${label} ?`,
        answer:
          freeOrFreemium.length > 0
            ? `Nous avons vérifié ${freeOrFreemium.length} solutions gratuites ou freemium, menées par ${topFreeNames}.`
            : `La plupart des plateformes de cette catégorie nécessitent un abonnement payant.`,
      },
      {
        question: `Comment comparer ${top?.name ?? "le leader"} face à ${runnerUp?.name ?? "ses concurrents"} ?`,
        answer:
          top && runnerUp
            ? `${top.name} (${top.rating.toFixed(1)}/10, dès ${top.startingPrice}) excelle pour : ${top.bestFor} De son côté, ${runnerUp.name} (${runnerUp.rating.toFixed(1)}/10, dès ${runnerUp.startingPrice}) cible : ${runnerUp.bestFor}`
            : "",
      },
      {
        question: `Comment productreviews.review classe-t-il les outils de ${label} ?`,
        answer: `Chaque plateforme est évaluée de manière indépendante selon ses performances pratiques, la clarté de ses tarifs et ses limites, avec vérification hebdomadaire des liens et données.`,
      },
    ].filter((f) => Boolean(f.answer));
  }

  const subject =
    slug === "free-ai-tools" ? "Free AI tools" : `${label} AI tools`;

  return [
    {
      question: `What is the #1 rated ${slug === "free-ai-tools" ? "free AI tool" : `${label} AI tool`} in 2026?`,
      answer: top
        ? `${top.name} leads our 2026 editorial rankings with a ${top.rating.toFixed(1)}/10 score (starting at ${top.startingPrice}). ${top.bestFor}`
        : "",
    },
    {
      question: `Which ${subject} offer a free or freemium plan?`,
      answer:
        freeOrFreemium.length > 0
          ? `${freeOrFreemium.length} of the ${tools.length} ranked platforms offer Free or Freemium tiers, led by ${topFreeNames}.`
          : `Most enterprise platforms in this category require a paid subscription after an initial evaluation.`,
    },
    {
      question: `How does ${top?.name ?? "the #1 pick"} compare to ${runnerUp?.name ?? "the runner-up"}?`,
      answer:
        top && runnerUp
          ? `${top.name} (${top.rating.toFixed(1)}/10, ${top.startingPrice}) is best for: ${top.bestFor} Meanwhile, ${runnerUp.name} (${runnerUp.rating.toFixed(1)}/10, ${runnerUp.startingPrice}) stands out for: ${runnerUp.bestFor}`
          : "",
    },
    {
      question: `How are ${subject} ranked on productreviews.review?`,
      answer: `Every platform is scored independently from 1 to 10 across hands-on output quality, pricing transparency, workflow depth, and enterprise readiness, with automated weekly link and freshness verification.`,
    },
  ].filter((f) => Boolean(f.answer));
}

export default function BestCategoryView({
  slug,
  tools,
  locale,
}: BestCategoryViewProps) {
  const t = getTranslations(locale);
  const label = getBestCategoryLabel(slug, locale);
  const pageTitle = getBestCategorySeo(slug, tools, locale).h1;
  const basePath = `/best/${slug}`;
  const localizedPath = localizeHref(locale, basePath);
  const exactOverride = getExactSeoOverride(localizedPath);
  const canonicalUrl = `${SITE_URL}${localizedPath}`;
  const verifiedDate = getLatestVerifiedDate(...tools);
  const verifiedMonthYear = formatVerifiedMonthYear(verifiedDate, locale);
  const topTool = tools[0];
  const faqs = buildCategoryFaqs(slug, label, tools, locale);
  const activeFaqs = exactOverride?.faqs ?? faqs;
  const activeFaqHeading = exactOverride?.faqHeading ?? t.best.faqHeading;
  const popularComparisons = getPopularComparisonsForCategory(tools, 12);

  const otherGuides = BEST_CATEGORY_SLUGS.filter((candidate) => candidate !== slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        name: pageTitle,
        description: `${t.best.subtitlePrefix} ${tools.length} ${t.best.subtitleSuffix}`,
        numberOfItems: tools.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${SITE_URL}${localizeHref(locale, `/review/${tool.slug}`)}`,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.shortDescription,
            url: `${SITE_URL}${localizeHref(locale, `/review/${tool.slug}`)}`,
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
            },
          },
        })),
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
            name: pageTitle,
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
          <li className="text-zinc-500">{t.nav.bestAiTools}</li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            {label}
          </li>
        </ol>
      </nav>

      {/* Editorial Ranking Hero */}
      <header className="border border-zinc-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-700">
              {t.best.eyebrow}
            </p>
            <span className="inline-flex items-center rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-700">
              {tools.length} {t.best.toolsRankedWord}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-0.5 font-mono text-xs text-emerald-800">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-700" />
            <time dateTime={verifiedDate}>
              {t.review.verifiedLabel}: {verifiedMonthYear}
            </time>
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          {pageTitle}
        </h1>

        {exactOverride?.quickAnswer && (
          <QuickAnswerBox answer={exactOverride.quickAnswer} locale={locale} />
        )}

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          {t.best.subtitlePrefix} {tools.length} {t.best.subtitleSuffix}
        </p>

        {topTool && (
          <div className="mt-6 flex flex-col justify-between gap-4 border border-emerald-200 bg-emerald-50/40 p-5 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
                <Award aria-hidden="true" className="h-3.5 w-3.5" />
                {t.best.topPickBadge} · {topTool.rating.toFixed(1)}/10
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-900">
                <strong className="font-semibold">{topTool.name}</strong> —{" "}
                {topTool.tagline}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <Link
                href={localizeHref(locale, `/review/${topTool.slug}`)}
                className="inline-flex items-center gap-1.5 bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {t.best.readReview}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Quick Comparison Table */}
      <section aria-labelledby="quick-table-heading" className="mt-10">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.best.quickTableEyebrow}
        </p>
        <h2
          id="quick-table-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.best.quickTableHeading}: {label}
        </h2>

        <div className="mt-5 overflow-x-auto border border-zinc-200 bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-[#FAF9F6] font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="px-4 py-3.5">{t.best.rankCol}</th>
                <th className="px-4 py-3.5">{t.best.toolCol}</th>
                <th className="px-4 py-3.5">{t.best.ratingCol}</th>
                <th className="px-4 py-3.5">{t.best.pricingModelCol}</th>
                <th className="px-4 py-3.5">{t.best.startingPriceCol}</th>
                <th className="px-4 py-3.5">{t.best.bestForCol}</th>
                <th className="px-4 py-3.5 text-right">{t.best.actionsCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {tools.map((tool, index) => {
                const comparePartner =
                  index === 0 ? tools[1] : tools[0];
                const compareSlug = comparePartner
                  ? getComparisonSlug(tool.slug, comparePartner.slug)
                  : null;

                return (
                  <tr
                    key={tool.slug}
                    className="transition-colors hover:bg-[#FAF9F6]/70"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums text-zinc-500">
                      #{index + 1}
                    </td>
                    <td className="px-4 py-3.5">
                      <Link
                        href={localizeHref(locale, `/review/${tool.slug}`)}
                        className="font-semibold text-zinc-950 hover:text-blue-700"
                      >
                        {tool.name}
                      </Link>
                      {slug === "free-ai-tools" && (
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          {t.categories[tool.category]}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50/70 px-2 py-0.5">
                        <Star
                          aria-hidden="true"
                          className="h-3 w-3 fill-emerald-700 text-emerald-700"
                        />
                        {tool.rating.toFixed(1)}/10
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-zinc-700">
                      {tool.pricingModel}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums text-zinc-900">
                      {tool.startingPrice}
                    </td>
                    <td className="max-w-xs px-4 py-3.5 text-xs leading-relaxed text-zinc-600">
                      {tool.bestFor}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <Link
                          href={localizeHref(locale, `/review/${tool.slug}`)}
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
                          {t.best.readReview}
                        </Link>
                        {compareSlug && comparePartner && (
                          <Link
                            href={localizeHref(locale, `/compare/${compareSlug}`)}
                            className="inline-flex items-center gap-1 border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-blue-700 hover:text-blue-700"
                          >
                            <GitCompareArrows
                              aria-hidden="true"
                              className="h-3 w-3"
                            />
                            vs {comparePartner.name}
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Clean AdSense Container */}
      <div className="my-10">
        <aside
          aria-label="Advertisement"
          data-ad-slot="best-ranking-in-article"
          className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
        >
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-9048615701580913"
            data-ad-slot="best-ranking-in-article"
            data-format="auto"
            data-full-width-responsive="true"
          />
        </aside>
      </div>

      {/* Ranked Leaderboard Cards */}
      <section aria-labelledby="leaderboard-heading">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.best.leaderboardEyebrow}
        </p>
        <h2
          id="leaderboard-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.best.leaderboardHeading}: {label}
        </h2>

        <div className="mt-6 space-y-6">
          {tools.map((tool, index) => {
            const isTop = index === 0;
            const comparePartner = index === 0 ? tools[1] : tools[0];
            const compareSlug = comparePartner
              ? getComparisonSlug(tool.slug, comparePartner.slug)
              : null;

            return (
              <section
                key={tool.slug}
                className={`border bg-white p-6 sm:p-7 ${
                  isTop ? "border-emerald-300" : "border-zinc-200"
                }`}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 font-mono text-xs font-semibold ${
                          isTop
                            ? "border border-emerald-200 bg-emerald-100/80 text-emerald-900"
                            : "border border-zinc-200 bg-[#FAF9F6] text-zinc-700"
                        }`}
                      >
                        {isTop ? (
                          <>
                            <Award aria-hidden="true" className="h-3.5 w-3.5" />
                            {t.best.topPickBadge}
                          </>
                        ) : (
                          `${t.best.rankBadgePrefix} #${index + 1}`
                        )}
                      </span>

                      <span className="inline-flex items-center rounded border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-xs tabular-nums text-zinc-700">
                        {tool.pricingModel} · {t.review.startsAtLabel}{" "}
                        {tool.startingPrice}
                      </span>

                      {slug === "free-ai-tools" && (
                        <span className="rounded-full border border-zinc-200 bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-zinc-600">
                          {t.categories[tool.category]}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-zinc-950">
                      <Link
                        href={localizeHref(locale, `/review/${tool.slug}`)}
                        className="transition-colors hover:text-blue-700"
                      >
                        {index + 1}. {tool.name}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {tool.shortDescription}
                    </p>

                    <div className="mt-4 border border-zinc-200/80 bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-zinc-800">
                      <span className="font-mono font-semibold uppercase tracking-wider text-blue-700">
                        {t.best.bestForCol}:{" "}
                      </span>
                      {tool.bestFor}
                    </div>

                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {tool.pros.slice(0, 4).map((pro, proIdx) => (
                        <li
                          key={proIdx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
                          />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Score & Actions Column */}
                  <div className="flex shrink-0 flex-col gap-3 border-t border-zinc-200 pt-4 lg:w-60 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    <div className="flex items-center justify-between border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-800">
                        {t.review.editorialScore}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-lg font-semibold tabular-nums text-emerald-900">
                        <Star
                          aria-hidden="true"
                          className="h-4 w-4 fill-emerald-700 text-emerald-700"
                        />
                        {tool.rating.toFixed(1)}/10
                      </span>
                    </div>

                    <Link
                      href={localizeHref(locale, `/review/${tool.slug}`)}
                      className="inline-flex w-full items-center justify-center gap-1.5 bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      {t.best.readReview}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>

                    {compareSlug && comparePartner && (
                      <Link
                        href={localizeHref(locale, `/compare/${compareSlug}`)}
                        className="inline-flex w-full items-center justify-center gap-1.5 border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-blue-700 hover:text-blue-700"
                      >
                        <GitCompareArrows
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                        {t.best.compareVsPrefix} {comparePartner.name}
                      </Link>
                    )}

                    <a
                      href={tool.websiteUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-zinc-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                    >
                      {t.best.visitOfficial}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        aria-labelledby="best-faq-heading"
        className="mt-12 border border-zinc-200 bg-white p-6 sm:p-8"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.best.faqEyebrow}
        </p>
        <h2
          id="best-faq-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {activeFaqHeading}
        </h2>

        <div className="mt-5 divide-y divide-zinc-200 border-b border-t border-zinc-200">
          {activeFaqs.map((faq, idx) => (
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

      {/* Cross-Link to Other Best AI Tools Ranking Guides */}
      <section
        aria-labelledby="other-best-guides-heading"
        className="mt-12 border-t border-zinc-200 pt-10"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          {t.best.otherGuidesEyebrow}
        </p>
        <h2
          id="other-best-guides-heading"
          className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
        >
          {t.best.otherGuidesHeading}
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {otherGuides.map((guideSlug) => (
            <Link
              key={guideSlug}
              href={localizeHref(locale, `/best/${guideSlug}`)}
              className="group flex items-center justify-between border border-zinc-200 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 transition-colors hover:border-blue-700 hover:text-blue-700"
            >
              <span>{getBestCategoryLabel(guideSlug, locale)}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Structured Internal Link Hub: Popular Comparisons */}
      {popularComparisons.length > 0 && (
        <section
          aria-labelledby="best-popular-comparisons-heading"
          className="mt-12 border-t border-zinc-200 pt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                {t.review.popularComparisonsEyebrow}
              </p>
              <h2
                id="best-popular-comparisons-heading"
                className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
              >
                {t.review.popularComparisonsHeading}: {label}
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
        aria-labelledby="best-browse-by-tool-heading"
        className="mt-12 border-t border-zinc-200 pt-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.review.browseByToolEyebrow}
            </p>
            <h2
              id="best-browse-by-tool-heading"
              className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {t.review.browseByToolHeading}: {label}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link
              href={localizeHref(locale, "/alternatives")}
              className="text-zinc-700 hover:text-zinc-950 hover:underline"
            >
              {t.nav.alternatives}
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
          {tools.map((tool) => (
            <div
              key={tool.slug}
              className="flex flex-col justify-between border border-zinc-200 bg-white p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono uppercase tracking-wider text-zinc-500">
                    {t.categories[tool.category]}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-emerald-800">
                    {tool.rating.toFixed(1)}/10
                  </span>
                </div>
                <Link
                  href={localizeHref(locale, `/review/${tool.slug}`)}
                  className="mt-1.5 block font-serif text-base font-semibold text-zinc-950 hover:text-blue-700"
                >
                  {tool.name}
                </Link>
                <div className="mt-0.5 font-mono text-[11px] tabular-nums text-zinc-500">
                  {tool.pricingModel} · {tool.startingPrice}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs">
                <Link
                  href={localizeHref(locale, `/review/${tool.slug}`)}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  {t.directory.readReview}
                </Link>
                <Link
                  href={localizeHref(locale, `/alternatives/${tool.slug}`)}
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
