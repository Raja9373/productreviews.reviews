import type { Metadata } from "next";
import type { BestCategorySlug, ToolCategory } from "@/lib/tools";

export const SITE_URL = "https://productreviews.review";

export const SUPPORTED_LOCALES = ["en", "es", "de", "fr"] as const;
export const SECONDARY_LOCALES = ["es", "de", "fr"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type SecondaryLocale = (typeof SECONDARY_LOCALES)[number];

export function isSecondaryLocale(value: string): value is SecondaryLocale {
  return (SECONDARY_LOCALES as readonly string[]).includes(value);
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.trim().toLowerCase();
  for (const loc of SECONDARY_LOCALES) {
    if (normalized === `/${loc}` || normalized.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return "en";
}

export function stripLocaleFromPath(pathname: string): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const loc of SECONDARY_LOCALES) {
    if (clean === `/${loc}`) return "/";
    if (clean.startsWith(`/${loc}/`)) {
      return clean.slice(loc.length + 1) || "/";
    }
  }
  return clean || "/";
}

export function localizeHref(locale: Locale, basePath: string): string {
  const normalized = basePath === "/" ? "" : basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (locale === "en") {
    return normalized || "/";
  }
  return `/${locale}${normalized}`;
}

export function buildLocalizedPath(targetLocale: Locale, currentPathname: string): string {
  const basePath = stripLocaleFromPath(currentPathname);
  if (!isLocalizableBasePath(basePath)) {
    return localizeHref(targetLocale, "/");
  }
  return localizeHref(targetLocale, basePath);
}

export function getHreflangAlternates(
  basePath: string,
  currentLocale: Locale = "en"
): NonNullable<Metadata["alternates"]> {
  const normalized =
    basePath === "/" || basePath === ""
      ? ""
      : basePath.startsWith("/")
        ? basePath
        : `/${basePath}`;

  const canonical =
    currentLocale === "en"
      ? `${SITE_URL}${normalized || "/"}`
      : `${SITE_URL}/${currentLocale}${normalized}`;

  return {
    canonical,
    languages: {
      en: `${SITE_URL}${normalized || "/"}`,
      es: `${SITE_URL}/es${normalized}`,
      de: `${SITE_URL}/de${normalized}`,
      fr: `${SITE_URL}/fr${normalized}`,
      "x-default": `${SITE_URL}${normalized || "/"}`,
    },
  };
}

export interface UITranslations {
  localeCode: Locale;
  languageName: string;
  ogLocale: string;
  nav: {
    home: string;
    bestAiTools: string;
    categories: string;
    compare: string;
    alternatives: string;
    edition: string;
  };
  footer: {
    mission: string;
    disclosure: string;
    bestAiHeading: string;
    directoryHeading: string;
    legalHeading: string;
    editionsHeading: string;
    aboutUs: string;
    contactUs: string;
    editorialMethodology: string;
    affiliateDisclosure: string;
    privacyPolicy: string;
    termsOfService: string;
    rightsReserved: string;
    bestPrefix: string;
  };
  langBanner: {
    message: string;
    switchNow: string;
    dismissLabel: string;
  };
  best: {
    freeAiToolsLabel: string;
    eyebrow: string;
    titlePrefix: string;
    titleMiddle: string;
    titleSuffix: string;
    freeTitle: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    quickTableEyebrow: string;
    quickTableHeading: string;
    leaderboardEyebrow: string;
    leaderboardHeading: string;
    rankCol: string;
    toolCol: string;
    ratingCol: string;
    pricingModelCol: string;
    startingPriceCol: string;
    bestForCol: string;
    actionsCol: string;
    topPickBadge: string;
    rankBadgePrefix: string;
    readReview: string;
    compareVsPrefix: string;
    visitOfficial: string;
    faqEyebrow: string;
    faqHeading: string;
    otherGuidesEyebrow: string;
    otherGuidesHeading: string;
    toolsRankedWord: string;
  };
  embedBadge: {
    sectionTitle: string;
    sectionSubtitle: string;
    previewLabel: string;
    verifiedOnLabel: string;
    copyButton: string;
    copiedButton: string;
    helperNote: string;
  };
  categories: Record<"All Tools" | ToolCategory, string>;
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    searchPlaceholder: string;
    trendingLabel: string;
    toolMatchedSingular: string;
    toolMatchedPlural: string;
    noResultsPrefix: string;
    reviewsCountLabel: string;
    categoriesCountLabel: string;
    comparisonsCountLabel: string;
  };
  directory: {
    eyebrow: string;
    heading: string;
    showingPrefix: string;
    toolWordSingular: string;
    toolWordPlural: string;
    readReview: string;
    alternatives: string;
  };
  home: {
    comparisonsEyebrow: string;
    comparisonsHeading: string;
    browseAllComparisonsPrefix: string;
    comparisonsWord: string;
    comparePricingFeatures: string;
    alternativesEyebrow: string;
    alternativesHeading: string;
    allAlternativesGuides: string;
    alternativesSuffix: string;
    curatedRivalsLabel: string;
    advertisement: string;
  };
  review: {
    reviewSuffix: string;
    verifiedLabel: string;
    editorialScore: string;
    verifiedBenchmarks: string;
    editorialVerdictBestFor: string;
    visitOfficialWebsite: string;
    viewTopAlternativesPrefix: string;
    inDepthEvaluation: string;
    handsOnHeading: string;
    prosAndCons: string;
    whatWeLike: string;
    tradeOffs: string;
    coreCapabilities: string;
    keyFeaturesPrefix: string;
    subscriptionTiers: string;
    pricingPlansSuffix: string;
    modelLabel: string;
    startsAtLabel: string;
    buyerQuestions: string;
    faqHeadingSuffix: string;
    quickSpecs: string;
    atAGlanceSuffix: string;
    categoryLabel: string;
    pricingModelLabel: string;
    startingPriceLabel: string;
    editorialRatingLabel: string;
    compareOptions: string;
    comparisonsAndRivalsSuffix: string;
    allAlternativesLabel: string;
    readerFeedback: string;
    rateLabelPrefix: string;
    ratePrompt: string;
    savedRatingPrefix: string;
    editorialLabel: string;
    clearLabel: string;
    clickToSave: string;
    popularComparisonsEyebrow: string;
    popularComparisonsHeading: string;
    browseByToolEyebrow: string;
    browseByToolHeading: string;
    browseAllToolsCta: string;
    exploreCategoryRankings: string;
  };
  compare: {
    hubEyebrow: string;
    hubTitle: string;
    hubSubtitle: string;
    selectToolA: string;
    selectToolB: string;
    compareNow: string;
    sameToolError: string;
    matchupsSuffix: string;
    crossCategoryMatchups: string;
    viewFullComparison: string;
    headToHeadEyebrow: string;
    sideBySideSubtitle: string;
    editorialWinner: string;
    overallWinnerEyebrow: string;
    tieBreakerEyebrow: string;
    readReviewPrefix: string;
    priceDeltaEyebrow: string;
    priceDeltaHeading: string;
    freeTierLabel: string;
    paidOnlyLabel: string;
    freeTrialLabel: string;
    featureDiffEyebrow: string;
    featureDiffHeading: string;
    featureDiffSubtitle: string;
    capabilityCol: string;
    sharedBadge: string;
    uniqueBadge: string;
    sharedLabel: string;
    uniqueCountSuffix: string;
    notIncludedLabel: string;
    specMatrixEyebrow: string;
    specMatrixHeading: string;
    criteriaCol: string;
    categoryRow: string;
    ratingRow: string;
    pricingModelRow: string;
    startingPriceRow: string;
    bestForRow: string;
    keyFeaturesRow: string;
    prosRow: string;
    consRow: string;
    costBreakdownEyebrow: string;
    pricingShowdownPrefix: string;
    plansSuffix: string;
    nextStepsEyebrow: string;
    whichShouldYouPick: string;
    chooseIfPrefix: string;
    chooseIfSuffix: string;
    visitPrefix: string;
    fullReview: string;
    faqEyebrow: string;
    faqHeading: string;
    relatedComparisons: string;
    allComparisons: string;
  };
  alternatives: {
    hubEyebrow: string;
    hubTitle: string;
    hubSubtitle: string;
    competitorsWord: string;
    alternativesToPrefix: string;
    topRivals: string;
    viewAlternativesPrefix: string;
    competitorGuideEyebrow: string;
    bestPrefix: string;
    alternativesInYearSuffix: string;
    baselineTool: string;
    atAGlanceEyebrow: string;
    competitorsSummaryPrefix: string;
    competitorsSummarySuffix: string;
    rankCol: string;
    alternativeCol: string;
    ratingCol: string;
    pricingCol: string;
    startingCol: string;
    bestForCol: string;
    headToHeadCol: string;
    detailedBreakdownEyebrow: string;
    rankedPrefix: string;
    rankedSuffix: string;
    topAlternativeBadge: string;
    alternativeBadge: string;
    bestForLabel: string;
    compareVsPrefix: string;
    readFullReview: string;
    visitWebsite: string;
    faqEyebrow: string;
    commonQuestionsPrefix: string;
    freeOrFreemiumQuestionSuffix: string;
    highestRatedQuestionSuffix: string;
  };
}

const DICTIONARY: Record<Locale, UITranslations> = {
  en: {
    localeCode: "en",
    languageName: "English",
    ogLocale: "en_US",
    nav: {
      home: "Home",
      bestAiTools: "Best AI Tools",
      categories: "Categories",
      compare: "Compare",
      alternatives: "Alternatives",
      edition: "Edition",
    },
    footer: {
      mission:
        "Independent reviews, pricing breakdowns, and side-by-side comparisons of AI tools, SaaS platforms, and digital products for teams across the US, UK, Canada, Europe, and Australia.",
      disclosure:
        "Reader-supported publication. When you evaluate software through select partner links, we may earn a commission at no extra cost to you.",
      bestAiHeading: "Best AI Tools",
      directoryHeading: "Directory & Trust",
      legalHeading: "Legal",
      editionsHeading: "Global Editions",
      aboutUs: "About Us",
      contactUs: "Contact Us",
      editorialMethodology: "Editorial Methodology",
      affiliateDisclosure: "Affiliate Disclosure",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      rightsReserved: "All rights reserved.",
      bestPrefix: "Best",
    },
    langBanner: {
      message: "This page is available in English",
      switchNow: "Switch now",
      dismissLabel: "Dismiss language suggestion",
    },
    best: {
      freeAiToolsLabel: "Free AI Tools",
      eyebrow: "2026 Editorial Rankings",
      titlePrefix: "Best",
      titleMiddle: "AI Tools in 2026",
      titleSuffix: "Ranked & Compared",
      freeTitle: "Best Free AI Tools in 2026 — Ranked & Compared",
      subtitlePrefix: "Hands-on tested and ranked by editorial score across",
      subtitleSuffix:
        "verified platforms — comparing starting prices, free plans, pros, cons, and best-fit workflows.",
      quickTableEyebrow: "At-a-Glance Comparison",
      quickTableHeading: "Quick Comparison Table",
      leaderboardEyebrow: "Full Editorial Rankings",
      leaderboardHeading: "Ranked Leaderboard",
      rankCol: "Rank",
      toolCol: "Platform",
      ratingCol: "Rating",
      pricingModelCol: "Pricing Model",
      startingPriceCol: "Starting Price",
      bestForCol: "Best For",
      actionsCol: "Review & Compare",
      topPickBadge: "Editor's #1 Pick",
      rankBadgePrefix: "Ranked",
      readReview: "Read Review",
      compareVsPrefix: "Compare vs",
      visitOfficial: "Visit Site",
      faqEyebrow: "Buyer Guide FAQ",
      faqHeading: "Frequently Asked Questions",
      otherGuidesEyebrow: "Explore More Rankings",
      otherGuidesHeading: "More 2026 Best AI Tools Guides",
      toolsRankedWord: "tools ranked",
    },
    embedBadge: {
      sectionTitle: "For Tool Founders: Embed Verified Rating Badge",
      sectionSubtitle:
        "Showcase your independent 2026 editorial rating on your homepage, pricing page, or press kit.",
      previewLabel: "Live Badge Preview",
      verifiedOnLabel: "Verified on ProductReviews.review — 2026",
      copyButton: "Copy Embed Code",
      copiedButton: "Copied!",
      helperNote:
        "Paste this lightweight HTML snippet anywhere on your site. Zero external scripts or layout shift.",
    },
    categories: {
      "All Tools": "All Tools",
      "AI Writing": "AI Writing",
      Video: "Video",
      Audio: "Audio",
      Design: "Design",
      Coding: "Coding",
      Productivity: "Productivity",
      Marketing: "Marketing",
    },
    hero: {
      eyebrow: "Independent Software Benchmarks · US · UK · CA · EU · AU",
      headline: "Find, Compare & Choose the Best AI & SaaS Tools",
      subheadline:
        "Unbiased hands-on reviews, transparent pricing plan breakdowns, and side-by-side software comparisons built for teams evaluating modern digital workflows.",
      searchPlaceholder:
        "Search by tool name, category, or capability (e.g. Claude, Video, SEO)...",
      trendingLabel: "Trending:",
      toolMatchedSingular: "tool matched",
      toolMatchedPlural: "tools matched",
      noResultsPrefix: "No matching software found for",
      reviewsCountLabel: "In-Depth Reviews",
      categoriesCountLabel: "Software Categories",
      comparisonsCountLabel: "Verified Comparisons",
    },
    directory: {
      eyebrow: "Software Directory",
      heading: "Reviewed AI & SaaS Platforms",
      showingPrefix: "Showing",
      toolWordSingular: "tool",
      toolWordPlural: "tools",
      readReview: "Read Review",
      alternatives: "Alternatives",
    },
    home: {
      comparisonsEyebrow: "Side-by-Side Analysis",
      comparisonsHeading: "Popular Head-to-Head Comparisons",
      browseAllComparisonsPrefix: "Browse all",
      comparisonsWord: "comparisons",
      comparePricingFeatures: "Compare pricing & features",
      alternativesEyebrow: "Competitor Directories",
      alternativesHeading: "Browse Top Tool Alternatives",
      allAlternativesGuides: "All alternatives guides",
      alternativesSuffix: "Alternatives",
      curatedRivalsLabel: "curated rivals",
      advertisement: "Advertisement · Responsive Display Unit",
    },
    review: {
      reviewSuffix: "Review",
      verifiedLabel: "Verified",
      editorialScore: "Editorial Score",
      verifiedBenchmarks: "verified benchmarks",
      editorialVerdictBestFor: "Editorial Verdict · Best For",
      visitOfficialWebsite: "Visit Official Website",
      viewTopAlternativesPrefix: "View Top",
      inDepthEvaluation: "In-Depth Evaluation",
      handsOnHeading: "Hands-On Review & Workflow Assessment",
      prosAndCons: "Pros & Cons",
      whatWeLike: "What We Like (Pros)",
      tradeOffs: "Trade-Offs (Cons)",
      coreCapabilities: "Core Capabilities",
      keyFeaturesPrefix: "Key Features Included in",
      subscriptionTiers: "Subscription Tiers",
      pricingPlansSuffix: "Pricing Plans",
      modelLabel: "Model",
      startsAtLabel: "Starts at",
      buyerQuestions: "Buyer Questions",
      faqHeadingSuffix: "Frequently Asked Questions",
      quickSpecs: "Quick Specs",
      atAGlanceSuffix: "At a Glance",
      categoryLabel: "Category",
      pricingModelLabel: "Pricing Model",
      startingPriceLabel: "Starting Price",
      editorialRatingLabel: "Editorial Rating",
      compareOptions: "Compare Options",
      comparisonsAndRivalsSuffix: "Comparisons & Rivals",
      allAlternativesLabel: "All alternatives",
      readerFeedback: "Reader Feedback",
      rateLabelPrefix: "Rate",
      ratePrompt: "Have you used this tool in production? Submit your score from 1 to 10.",
      savedRatingPrefix: "Saved your",
      editorialLabel: "Editorial",
      clearLabel: "Clear",
      clickToSave: "Click any score to save locally.",
      popularComparisonsEyebrow: "Head-to-Head Matchups",
      popularComparisonsHeading: "Popular Comparisons",
      browseByToolEyebrow: "Directory Cluster",
      browseByToolHeading: "Browse by Tool",
      browseAllToolsCta: "All 100 Reviewed Tools",
      exploreCategoryRankings: "Full 2026 Rankings",
    },
    compare: {
      hubEyebrow: "Side-by-Side Comparison Engine",
      hubTitle: "Compare AI & SaaS Tools Head-to-Head",
      hubSubtitle:
        "Select any two platforms below to inspect pricing plans, editorial scores, feature coverage, and trade-offs side by side.",
      selectToolA: "Select Tool A",
      selectToolB: "Select Tool B",
      compareNow: "Compare Now",
      sameToolError: "Please choose two different tools to generate a side-by-side comparison.",
      matchupsSuffix: "Matchups",
      crossCategoryMatchups: "Popular Cross-Category Matchups",
      viewFullComparison: "View full comparison",
      headToHeadEyebrow: "Head-to-Head Comparison",
      sideBySideSubtitle:
        "Side-by-side breakdown of pricing plans, editorial scores, core capabilities, pros, cons, and best-fit use cases.",
      editorialWinner: "Editorial Winner",
      overallWinnerEyebrow: "Overall Editorial Winner",
      tieBreakerEyebrow: "Editorial Verdict · Tie-Breaker",
      readReviewPrefix: "Read review",
      priceDeltaEyebrow: "Price & Free-Tier Delta",
      priceDeltaHeading: "Starting Cost & Free Plan Comparison",
      freeTierLabel: "Permanent Free Tier ($0/mo)",
      paidOnlyLabel: "Paid Entry Only",
      freeTrialLabel: "Free Trial Available",
      featureDiffEyebrow: "Capability Diff Matrix",
      featureDiffHeading: "Feature-by-Feature Capability Diff",
      featureDiffSubtitle:
        "Deterministic breakdown separating overlapping workflow areas from features exclusive to each platform.",
      capabilityCol: "Capability / Area",
      sharedBadge: "Shared Area",
      uniqueBadge: "Unique",
      sharedLabel: "Shared Areas",
      uniqueCountSuffix: "unique features",
      notIncludedLabel: "Not listed as core feature",
      specMatrixEyebrow: "Specification Matrix",
      specMatrixHeading: "Side-by-Side Feature, Pricing & Verdict Table",
      criteriaCol: "Criteria",
      categoryRow: "Category",
      ratingRow: "Editorial Rating",
      pricingModelRow: "Pricing Model",
      startingPriceRow: "Starting Price",
      bestForRow: "Best For",
      keyFeaturesRow: "Key Features",
      prosRow: "Pros",
      consRow: "Cons",
      costBreakdownEyebrow: "Cost Breakdown",
      pricingShowdownPrefix: "Pricing Tiers Showdown",
      plansSuffix: "Plans",
      nextStepsEyebrow: "Decision Guide",
      whichShouldYouPick: "Which Platform Should You Pick?",
      chooseIfPrefix: "Choose",
      chooseIfSuffix: "if...",
      visitPrefix: "Visit",
      fullReview: "Full Review",
      faqEyebrow: "Comparison FAQ",
      faqHeading: "Frequently Asked Comparison Questions",
      relatedComparisons: "Related Head-to-Head Comparisons",
      allComparisons: "All comparisons",
    },
    alternatives: {
      hubEyebrow: "Competitor Directory",
      hubTitle: "AI & SaaS Tool Alternatives Directory",
      hubSubtitle:
        "Evaluating lower-cost plans, higher usage caps, or specialized workflow features? Browse ranked free and paid competitors for every reviewed platform.",
      competitorsWord: "Competitors",
      alternativesToPrefix: "Alternatives to",
      topRivals: "Top Rivals",
      viewAlternativesPrefix: "View alternatives",
      competitorGuideEyebrow: "Competitor Guide",
      bestPrefix: "Best",
      alternativesInYearSuffix: "Alternatives in 2026",
      baselineTool: "Baseline Tool",
      atAGlanceEyebrow: "At-a-Glance Comparison",
      competitorsSummaryPrefix: "Top",
      competitorsSummarySuffix: "Competitors Summary",
      rankCol: "Rank",
      alternativeCol: "Alternative",
      ratingCol: "Rating",
      pricingCol: "Pricing",
      startingCol: "Starting",
      bestForCol: "Best For",
      headToHeadCol: "Head-to-Head",
      detailedBreakdownEyebrow: "Detailed Breakdown",
      rankedPrefix: "Ranked",
      rankedSuffix: "Alternatives",
      topAlternativeBadge: "Top Alternative",
      alternativeBadge: "Alternative",
      bestForLabel: "Best For",
      compareVsPrefix: "Compare vs",
      readFullReview: "Read Full Review",
      visitWebsite: "Visit Website",
      faqEyebrow: "FAQ",
      commonQuestionsPrefix: "Common Questions About",
      freeOrFreemiumQuestionSuffix: "Best Free or Freemium Alternative?",
      highestRatedQuestionSuffix: "Highest-Rated Competitor?",
    },
  },
  es: {
    localeCode: "es",
    languageName: "Español",
    ogLocale: "es_ES",
    nav: {
      home: "Inicio",
      bestAiTools: "Mejores IA",
      categories: "Categorías",
      compare: "Comparar",
      alternatives: "Alternativas",
      edition: "Edición",
    },
    footer: {
      mission:
        "Reseñas independientes, análisis de precios y comparativas cara a cara de herramientas de IA y plataformas SaaS para equipos en España, Latinoamérica, EE. UU. y Europa.",
      disclosure:
        "Publicación financiada por lectores. Al evaluar software mediante enlaces de socios seleccionados podemos recibir una comisión sin coste adicional.",
      bestAiHeading: "Mejores Herramientas IA",
      directoryHeading: "Directorio y Confianza",
      legalHeading: "Legal",
      editionsHeading: "Ediciones Globales",
      aboutUs: "Sobre Nosotros",
      contactUs: "Contacto",
      editorialMethodology: "Metodología Editorial",
      affiliateDisclosure: "Divulgación de Afiliados",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos de Servicio",
      rightsReserved: "Todos los derechos reservados.",
      bestPrefix: "Mejores IA de",
    },
    langBanner: {
      message: "Esta página está disponible en Español",
      switchNow: "Cambiar ahora",
      dismissLabel: "Cerrar sugerencia de idioma",
    },
    best: {
      freeAiToolsLabel: "Herramientas IA Gratis",
      eyebrow: "Rankings Editoriales 2026",
      titlePrefix: "Mejores Herramientas IA de",
      titleMiddle: "en 2026",
      titleSuffix: "Ranking y Comparativa",
      freeTitle: "Mejores Herramientas IA Gratis en 2026 — Ranking y Comparativa",
      subtitlePrefix: "Probadas y ordenadas por puntuación editorial entre",
      subtitleSuffix:
        "plataformas verificadas: compara precios iniciales, planes gratuitos, ventajas y casos de uso.",
      quickTableEyebrow: "Comparativa Rápida",
      quickTableHeading: "Tabla Comparativa",
      leaderboardEyebrow: "Clasificación Completa",
      leaderboardHeading: "Ranking Editorial",
      rankCol: "Puesto",
      toolCol: "Herramienta",
      ratingCol: "Nota",
      pricingModelCol: "Modelo",
      startingPriceCol: "Desde",
      bestForCol: "Ideal Para",
      actionsCol: "Reseña y Comparar",
      topPickBadge: "Mejor Opción #1",
      rankBadgePrefix: "Puesto",
      readReview: "Leer Reseña",
      compareVsPrefix: "Comparar vs",
      visitOfficial: "Visitar Sitio",
      faqEyebrow: "Guía de Compra",
      faqHeading: "Preguntas Frecuentes",
      otherGuidesEyebrow: "Más Rankings 2026",
      otherGuidesHeading: "Otras Guías de Mejores Herramientas IA",
      toolsRankedWord: "herramientas analizadas",
    },
    embedBadge: {
      sectionTitle: "Para Fundadores: Insertar Insignia de Nota Verificada",
      sectionSubtitle:
        "Muestra tu puntuación editorial independiente 2026 en tu página de inicio, precios o kit de prensa.",
      previewLabel: "Vista Previa de la Insignia",
      verifiedOnLabel: "Verified on ProductReviews.review — 2026",
      copyButton: "Copiar Código HTML",
      copiedButton: "¡Copiado!",
      helperNote:
        "Pega este fragmento HTML ligero en tu sitio web. Sin scripts externos ni impacto en velocidad.",
    },
    categories: {
      "All Tools": "Todas",
      "AI Writing": "Escritura IA",
      Video: "Video",
      Audio: "Audio",
      Design: "Diseño",
      Coding: "Programación",
      Productivity: "Productividad",
      Marketing: "Marketing",
    },
    hero: {
      eyebrow: "Análisis Independientes de Software · Edición en Español",
      headline: "Encuentra, Compara y Elige las Mejores Herramientas de IA y SaaS",
      subheadline:
        "Reseñas imparciales, desglose transparente de precios y comparativas cara a cara para equipos que evalúan flujos de trabajo digitales.",
      searchPlaceholder:
        "Buscar por herramienta, categoría o función (ej. Claude, Video, SEO)...",
      trendingLabel: "Tendencias:",
      toolMatchedSingular: "herramienta encontrada",
      toolMatchedPlural: "herramientas encontradas",
      noResultsPrefix: "No se encontraron resultados para",
      reviewsCountLabel: "Reseñas Detalladas",
      categoriesCountLabel: "Categorías SaaS",
      comparisonsCountLabel: "Comparativas Verificadas",
    },
    directory: {
      eyebrow: "Directorio de Software",
      heading: "Plataformas de IA y SaaS Analizadas",
      showingPrefix: "Mostrando",
      toolWordSingular: "herramienta",
      toolWordPlural: "herramientas",
      readReview: "Leer Reseña",
      alternatives: "Alternativas",
    },
    home: {
      comparisonsEyebrow: "Análisis Cara a Cara",
      comparisonsHeading: "Comparativas Populares",
      browseAllComparisonsPrefix: "Ver las",
      comparisonsWord: "comparativas",
      comparePricingFeatures: "Comparar precios y funciones",
      alternativesEyebrow: "Directorio de Competidores",
      alternativesHeading: "Explorar Mejores Alternativas",
      allAlternativesGuides: "Todas las guías de alternativas",
      alternativesSuffix: "Alternativas",
      curatedRivalsLabel: "competidores seleccionados",
      advertisement: "Publicidad · Espacio Reservado",
    },
    review: {
      reviewSuffix: "Reseña",
      verifiedLabel: "Verificado",
      editorialScore: "Puntuación Editorial",
      verifiedBenchmarks: "pruebas verificadas",
      editorialVerdictBestFor: "Veredicto Editorial · Ideal Para",
      visitOfficialWebsite: "Visitar Sitio Oficial",
      viewTopAlternativesPrefix: "Ver Mejores Alternativas a",
      inDepthEvaluation: "Evaluación en Profundidad",
      handsOnHeading: "Análisis Práctico y Flujo de Trabajo",
      prosAndCons: "Ventajas y Desventajas",
      whatWeLike: "Puntos Fuertes (Pros)",
      tradeOffs: "Limitaciones (Contras)",
      coreCapabilities: "Capacidades Clave",
      keyFeaturesPrefix: "Funciones Principales de",
      subscriptionTiers: "Planes de Suscripción",
      pricingPlansSuffix: "Planes y Precios",
      modelLabel: "Modelo",
      startsAtLabel: "Desde",
      buyerQuestions: "Preguntas Frecuentes",
      faqHeadingSuffix: "Preguntas Frecuentes",
      quickSpecs: "Ficha Técnica",
      atAGlanceSuffix: "Resumen Rápido",
      categoryLabel: "Categoría",
      pricingModelLabel: "Modelo de Precio",
      startingPriceLabel: "Precio Inicial",
      editorialRatingLabel: "Nota Editorial",
      compareOptions: "Comparar Opciones",
      comparisonsAndRivalsSuffix: "Comparativas y Rivales",
      allAlternativesLabel: "Todas las alternativas",
      readerFeedback: "Opinión de Lectores",
      rateLabelPrefix: "Valorar",
      ratePrompt: "¿Has probado esta herramienta? Envía tu puntuación del 1 al 10.",
      savedRatingPrefix: "Tu nota guardada:",
      editorialLabel: "Editorial",
      clearLabel: "Borrar",
      clickToSave: "Haz clic en una puntuación para guardarla.",
      popularComparisonsEyebrow: "Duelos Directos",
      popularComparisonsHeading: "Comparativas Populares",
      browseByToolEyebrow: "Explorar Directorio",
      browseByToolHeading: "Explorar por Herramienta",
      browseAllToolsCta: "Las 100 Herramientas Analizadas",
      exploreCategoryRankings: "Rankings Completos 2026",
    },
    compare: {
      hubEyebrow: "Motor de Comparación",
      hubTitle: "Compara Herramientas de IA y SaaS Cara a Cara",
      hubSubtitle:
        "Selecciona dos plataformas para analizar planes de precios, puntuaciones editoriales, funciones clave y ventajas lado a lado.",
      selectToolA: "Elegir Herramienta A",
      selectToolB: "Elegir Herramienta B",
      compareNow: "Comparar Ahora",
      sameToolError: "Elige dos herramientas diferentes para generar la comparativa.",
      matchupsSuffix: "Comparativas",
      crossCategoryMatchups: "Comparativas Entre Categorías",
      viewFullComparison: "Ver comparativa completa",
      headToHeadEyebrow: "Comparativa Directa",
      sideBySideSubtitle:
        "Análisis comparativo de precios, puntuación editorial, funciones principales, pros, contras y casos de uso recomendados.",
      editorialWinner: "Ganador Editorial",
      overallWinnerEyebrow: "Ganador Editorial General",
      tieBreakerEyebrow: "Empate Editorial · Criterio de Elección",
      readReviewPrefix: "Leer reseña",
      priceDeltaEyebrow: "Diferencia de Precio y Plan Gratis",
      priceDeltaHeading: "Comparativa de Coste Inicial y Acceso Gratuito",
      freeTierLabel: "Plan Gratuito Permanente ($0/mes)",
      paidOnlyLabel: "Solo Planes de Pago",
      freeTrialLabel: "Prueba Gratuita Disponible",
      featureDiffEyebrow: "Matriz de Diferencias",
      featureDiffHeading: "Diferencias de Funciones Cara a Cara",
      featureDiffSubtitle:
        "Desglose determinista que separa capacidades compartidas de funciones exclusivas de cada plataforma.",
      capabilityCol: "Capacidad / Área",
      sharedBadge: "Compartida",
      uniqueBadge: "Exclusiva",
      sharedLabel: "Áreas Compartidas",
      uniqueCountSuffix: "funciones exclusivas",
      notIncludedLabel: "No incluida como función principal",
      specMatrixEyebrow: "Tabla de Especificaciones",
      specMatrixHeading: "Comparativa de Funciones, Precios y Veredicto",
      criteriaCol: "Criterio",
      categoryRow: "Categoría",
      ratingRow: "Puntuación Editorial",
      pricingModelRow: "Modelo de Precio",
      startingPriceRow: "Precio Inicial",
      bestForRow: "Ideal Para",
      keyFeaturesRow: "Funciones Clave",
      prosRow: "Ventajas (Pros)",
      consRow: "Desventajas (Contras)",
      costBreakdownEyebrow: "Desglose de Costes",
      pricingShowdownPrefix: "Comparativa de Planes y Precios",
      plansSuffix: "Planes",
      nextStepsEyebrow: "Guía de Decisión",
      whichShouldYouPick: "¿Qué Plataforma Deberías Elegir?",
      chooseIfPrefix: "Elige",
      chooseIfSuffix: "si...",
      visitPrefix: "Visitar",
      fullReview: "Reseña Completa",
      faqEyebrow: "Preguntas Frecuentes",
      faqHeading: "Dudas Frecuentes de esta Comparativa",
      relatedComparisons: "Comparativas Relacionadas",
      allComparisons: "Todas las comparativas",
    },
    alternatives: {
      hubEyebrow: "Directorio de Competidores",
      hubTitle: "Alternativas a Herramientas de IA y SaaS",
      hubSubtitle:
        "¿Buscas planes más económicos, mayores límites de uso o funciones especializadas? Explora competidores gratuitos y de pago ordenados por categoría.",
      competitorsWord: "Competidores",
      alternativesToPrefix: "Alternativas a",
      topRivals: "Principales Rivales",
      viewAlternativesPrefix: "Ver alternativas",
      competitorGuideEyebrow: "Guía de Competidores",
      bestPrefix: "Mejores Alternativas a",
      alternativesInYearSuffix: "en 2026",
      baselineTool: "Herramienta Base",
      atAGlanceEyebrow: "Resumen Comparativo",
      competitorsSummaryPrefix: "Resumen de Competidores de",
      competitorsSummarySuffix: "",
      rankCol: "Puesto",
      alternativeCol: "Alternativa",
      ratingCol: "Puntuación",
      pricingCol: "Modelo",
      startingCol: "Desde",
      bestForCol: "Ideal Para",
      headToHeadCol: "Cara a Cara",
      detailedBreakdownEyebrow: "Análisis Detallado",
      rankedPrefix: "Mejores Alternativas a",
      rankedSuffix: "",
      topAlternativeBadge: "Mejor Alternativa",
      alternativeBadge: "Alternativa",
      bestForLabel: "Ideal Para",
      compareVsPrefix: "Comparar vs",
      readFullReview: "Leer Reseña Completa",
      visitWebsite: "Visitar Sitio Web",
      faqEyebrow: "Preguntas Frecuentes",
      commonQuestionsPrefix: "Dudas Frecuentes sobre Alternativas a",
      freeOrFreemiumQuestionSuffix: "¿Cuál es la mejor alternativa gratuita o freemium?",
      highestRatedQuestionSuffix: "¿Cuál es el competidor mejor valorado?",
    },
  },
  de: {
    localeCode: "de",
    languageName: "Deutsch",
    ogLocale: "de_DE",
    nav: {
      home: "Startseite",
      bestAiTools: "Beste KI-Tools",
      categories: "Kategorien",
      compare: "Vergleichen",
      alternatives: "Alternativen",
      edition: "Ausgabe",
    },
    footer: {
      mission:
        "Unabhängige Testberichte, Tarifanalysen und direkte Vergleiche von KI-Tools und SaaS-Plattformen für Teams in Deutschland, Österreich, der Schweiz und weltweit.",
      disclosure:
        "Lesergestützte Publikation. Wenn Sie Software über ausgewählte Partnerlinks testen, erhalten wir möglicherweise eine Provision ohne Mehrkosten.",
      bestAiHeading: "Beste KI-Tools",
      directoryHeading: "Verzeichnis & Transparenz",
      legalHeading: "Rechtliches",
      editionsHeading: "Sprachausgaben",
      aboutUs: "Über uns",
      contactUs: "Kontakt",
      editorialMethodology: "Testmethodik",
      affiliateDisclosure: "Affiliate-Hinweis",
      privacyPolicy: "Datenschutz",
      termsOfService: "Nutzungsbedingungen",
      rightsReserved: "Alle Rechte vorbehalten.",
      bestPrefix: "Beste KI-Tools:",
    },
    langBanner: {
      message: "Diese Seite ist auf Deutsch verfügbar",
      switchNow: "Jetzt wechseln",
      dismissLabel: "Sprachhinweis schließen",
    },
    best: {
      freeAiToolsLabel: "Kostenlose KI-Tools",
      eyebrow: "Redaktions-Ranking 2026",
      titlePrefix: "Beste",
      titleMiddle: "KI-Tools 2026",
      titleSuffix: "Vergleich & Testsieger",
      freeTitle: "Beste kostenlose KI-Tools 2026 — Vergleich & Testsieger",
      subtitlePrefix: "Unabhängig getestet und nach Redaktionswertung sortiert aus",
      subtitleSuffix:
        "geprüften Plattformen — mit Einstiegspreisen, Preismodellen, Stärken und Direktvergleichen.",
      quickTableEyebrow: "Kurzvergleich",
      quickTableHeading: "Schnellvergleich-Tabelle",
      leaderboardEyebrow: "Vollständiges Ranking",
      leaderboardHeading: "Top-Bestenliste",
      rankCol: "Rang",
      toolCol: "Plattform",
      ratingCol: "Wertung",
      pricingModelCol: "Preismodell",
      startingPriceCol: "Ab",
      bestForCol: "Ideal für",
      actionsCol: "Test & Vergleich",
      topPickBadge: "Testsieger #1",
      rankBadgePrefix: "Platz",
      readReview: "Test lesen",
      compareVsPrefix: "Vergleich vs",
      visitOfficial: "Website",
      faqEyebrow: "Kaufberatung",
      faqHeading: "Häufig gestellte Fragen",
      otherGuidesEyebrow: "Weitere Bestenlisten",
      otherGuidesHeading: "Weitere KI-Tool-Rankings 2026",
      toolsRankedWord: "Tools im Ranking",
    },
    embedBadge: {
      sectionTitle: "Für Tool-Gründer: Geprüftes Bewertungs-Badge einbinden",
      sectionSubtitle:
        "Zeigen Sie Ihre unabhängige Redaktionswertung 2026 auf Ihrer Startseite, Preisseite oder im Pressebereich.",
      previewLabel: "Live-Vorschau",
      verifiedOnLabel: "Verified on ProductReviews.review — 2026",
      copyButton: "Embed-Code kopieren",
      copiedButton: "Kopiert!",
      helperNote:
        "Fügen Sie dieses schlanke HTML-Snippet direkt auf Ihrer Website ein — ohne externe Skripte.",
    },
    categories: {
      "All Tools": "Alle Tools",
      "AI Writing": "KI-Texten",
      Video: "Video",
      Audio: "Audio",
      Design: "Design",
      Coding: "Programmierung",
      Productivity: "Produktivität",
      Marketing: "Marketing",
    },
    hero: {
      eyebrow: "Unabhängige Software-Benchmarks · Deutsche Ausgabe",
      headline: "Die besten KI- & SaaS-Tools finden, vergleichen & auswählen",
      subheadline:
        "Objektive Praxistests, transparente Tarifvergleiche und direkte Gegenüberstellungen für professionelle digitale Workflows.",
      searchPlaceholder:
        "Nach Tool, Kategorie oder Funktion suchen (z. B. Claude, Video, SEO)...",
      trendingLabel: "Beliebt:",
      toolMatchedSingular: "Tool gefunden",
      toolMatchedPlural: "Tools gefunden",
      noResultsPrefix: "Keine passenden Tools gefunden für",
      reviewsCountLabel: "Detaillierte Tests",
      categoriesCountLabel: "Software-Kategorien",
      comparisonsCountLabel: "Geprüfte Vergleiche",
    },
    directory: {
      eyebrow: "Software-Verzeichnis",
      heading: "Geprüfte KI- & SaaS-Plattformen",
      showingPrefix: "Angezeigt:",
      toolWordSingular: "Tool",
      toolWordPlural: "Tools",
      readReview: "Testbericht lesen",
      alternatives: "Alternativen",
    },
    home: {
      comparisonsEyebrow: "Direktvergleich",
      comparisonsHeading: "Beliebte Kopf-an-Kopf-Vergleiche",
      browseAllComparisonsPrefix: "Alle",
      comparisonsWord: "Vergleiche ansehen",
      comparePricingFeatures: "Preise & Funktionen vergleichen",
      alternativesEyebrow: "Wettbewerber-Verzeichnis",
      alternativesHeading: "Top Tool-Alternativen entdecken",
      allAlternativesGuides: "Alle Alternativen-Guides",
      alternativesSuffix: "Alternativen",
      curatedRivalsLabel: "geprüfte Alternativen",
      advertisement: "Anzeige · Reservierter Werbeplatz",
    },
    review: {
      reviewSuffix: "Testbericht",
      verifiedLabel: "Geprüft",
      editorialScore: "Redaktions-Wertung",
      verifiedBenchmarks: "geprüfte Kriterien",
      editorialVerdictBestFor: "Redaktions-Fazit · Ideal für",
      visitOfficialWebsite: "Offizielle Website besuchen",
      viewTopAlternativesPrefix: "Top Alternativen zu",
      inDepthEvaluation: "Ausführliche Bewertung",
      handsOnHeading: "Praxistest & Workflow-Analyse",
      prosAndCons: "Stärken & Schwächen",
      whatWeLike: "Vorteile (Pros)",
      tradeOffs: "Nachteile (Cons)",
      coreCapabilities: "Kernfunktionen",
      keyFeaturesPrefix: "Wichtigste Funktionen von",
      subscriptionTiers: "Tarifstufen",
      pricingPlansSuffix: "Preise & Tarife",
      modelLabel: "Modell",
      startsAtLabel: "Ab",
      buyerQuestions: "Häufige Fragen",
      faqHeadingSuffix: "Häufig gestellte Fragen",
      quickSpecs: "Kurzübersicht",
      atAGlanceSuffix: "im Überblick",
      categoryLabel: "Kategorie",
      pricingModelLabel: "Preismodell",
      startingPriceLabel: "Einstiegspreis",
      editorialRatingLabel: "Redaktionsnote",
      compareOptions: "Optionen vergleichen",
      comparisonsAndRivalsSuffix: "Vergleiche & Konkurrenten",
      allAlternativesLabel: "Alle Alternativen",
      readerFeedback: "Leser-Feedback",
      rateLabelPrefix: "Bewerten:",
      ratePrompt: "Nutzen Sie dieses Tool im Alltag? Vergeben Sie 1 bis 10 Punkte.",
      savedRatingPrefix: "Gespeicherte Bewertung:",
      editorialLabel: "Redaktion",
      clearLabel: "Zurücksetzen",
      clickToSave: "Zum lokalen Speichern Wertung anklicken.",
      popularComparisonsEyebrow: "Direktduelle",
      popularComparisonsHeading: "Beliebte Vergleiche",
      browseByToolEyebrow: "Verzeichnis-Cluster",
      browseByToolHeading: "Nach Tool entdecken",
      browseAllToolsCta: "Alle 100 geprüften Tools",
      exploreCategoryRankings: "Alle Rankings 2026",
    },
    compare: {
      hubEyebrow: "Direktvergleich-Engine",
      hubTitle: "KI- & SaaS-Tools direkt miteinander vergleichen",
      hubSubtitle:
        "Wählen Sie zwei Plattformen aus, um Tarife, Redaktionswertungen, Funktionen und Vor-/Nachteile direkt gegenüberzustellen.",
      selectToolA: "Tool A wählen",
      selectToolB: "Tool B wählen",
      compareNow: "Jetzt vergleichen",
      sameToolError: "Bitte wählen Sie zwei unterschiedliche Tools für den Vergleich.",
      matchupsSuffix: "Vergleiche",
      crossCategoryMatchups: "Beliebte Kategorie-übergreifende Vergleiche",
      viewFullComparison: "Vollständigen Vergleich öffnen",
      headToHeadEyebrow: "Kopf-an-Kopf-Vergleich",
      sideBySideSubtitle:
        "Direkter Vergleich von Preismodellen, Redaktionswertungen, Kernfunktionen, Stärken, Schwächen und Einsatzbereichen.",
      editorialWinner: "Testsieger",
      overallWinnerEyebrow: "Gesamtsieger der Redaktion",
      tieBreakerEyebrow: "Gleichstand · Entscheidungshilfe",
      readReviewPrefix: "Testbericht lesen",
      priceDeltaEyebrow: "Preis- & Free-Tarif-Differenz",
      priceDeltaHeading: "Einstiegspreis & Gratis-Tarif im Vergleich",
      freeTierLabel: "Dauerhafter Free-Tarif ($0/Monat)",
      paidOnlyLabel: "Nur kostenpflichtige Tarife",
      freeTrialLabel: "Kostenlose Testphase verfügbar",
      featureDiffEyebrow: "Funktions-Diff-Matrix",
      featureDiffHeading: "Funktionsvergleich im Detail",
      featureDiffSubtitle:
        "Datenbasierte Übersicht über gemeinsame Workflow-Bereiche sowie exklusive Funktionen jeder Plattform.",
      capabilityCol: "Funktion / Bereich",
      sharedBadge: "Gemeinsam",
      uniqueBadge: "Exklusiv",
      sharedLabel: "Gemeinsame Bereiche",
      uniqueCountSuffix: "exklusive Funktionen",
      notIncludedLabel: "Nicht als Kernfunktion gelistet",
      specMatrixEyebrow: "Vergleichsmatrix",
      specMatrixHeading: "Funktionen, Preise & Fazit im Direktvergleich",
      criteriaCol: "Kriterium",
      categoryRow: "Kategorie",
      ratingRow: "Redaktionswertung",
      pricingModelRow: "Preismodell",
      startingPriceRow: "Einstiegspreis",
      bestForRow: "Ideal für",
      keyFeaturesRow: "Kernfunktionen",
      prosRow: "Vorteile",
      consRow: "Nachteile",
      costBreakdownEyebrow: "Tarifvergleich",
      pricingShowdownPrefix: "Preise & Pläne im Vergleich",
      plansSuffix: "Tarife",
      nextStepsEyebrow: "Entscheidungshilfe",
      whichShouldYouPick: "Welche Plattform passt besser?",
      chooseIfPrefix: "Wählen Sie",
      chooseIfSuffix: ", wenn...",
      visitPrefix: "Zu",
      fullReview: "Kompletter Test",
      faqEyebrow: "Vergleichs-FAQ",
      faqHeading: "Häufige Fragen zu diesem Vergleich",
      relatedComparisons: "Ähnliche Direktvergleiche",
      allComparisons: "Alle Vergleiche",
    },
    alternatives: {
      hubEyebrow: "Wettbewerber-Verzeichnis",
      hubTitle: "Verzeichnis für KI- & SaaS-Alternativen",
      hubSubtitle:
        "Auf der Suche nach günstigeren Tarifen, höheren Nutzungslimits oder spezialisierten Workflows? Entdecken Sie geprüfte Alternativen je Kategorie.",
      competitorsWord: "Alternativen",
      alternativesToPrefix: "Alternativen zu",
      topRivals: "Top-Konkurrenten",
      viewAlternativesPrefix: "Alternativen ansehen",
      competitorGuideEyebrow: "Alternativen-Guide",
      bestPrefix: "Die besten",
      alternativesInYearSuffix: "Alternativen 2026",
      baselineTool: "Ausgangs-Tool",
      atAGlanceEyebrow: "Kurzvergleich",
      competitorsSummaryPrefix: "Top",
      competitorsSummarySuffix: "Konkurrenten im Überblick",
      rankCol: "Rang",
      alternativeCol: "Alternative",
      ratingCol: "Wertung",
      pricingCol: "Modell",
      startingCol: "Ab",
      bestForCol: "Ideal für",
      headToHeadCol: "Direktvergleich",
      detailedBreakdownEyebrow: "Detailanalyse",
      rankedPrefix: "Geprüfte",
      rankedSuffix: "Alternativen",
      topAlternativeBadge: "Top-Alternative",
      alternativeBadge: "Alternative",
      bestForLabel: "Ideal für",
      compareVsPrefix: "Vergleich mit",
      readFullReview: "Testbericht lesen",
      visitWebsite: "Website öffnen",
      faqEyebrow: "FAQ",
      commonQuestionsPrefix: "Häufige Fragen zu Alternativen für",
      freeOrFreemiumQuestionSuffix: "Beste kostenlose oder Freemium-Alternative?",
      highestRatedQuestionSuffix: "Bestbewerteter Konkurrent?",
    },
  },
  fr: {
    localeCode: "fr",
    languageName: "Français",
    ogLocale: "fr_FR",
    nav: {
      home: "Accueil",
      bestAiTools: "Meilleurs Outils IA",
      categories: "Catégories",
      compare: "Comparer",
      alternatives: "Alternatives",
      edition: "Édition",
    },
    footer: {
      mission:
        "Tests indépendants, analyses tarifaires et comparatifs directs d'outils IA et plateformes SaaS pour les équipes en France, Europe, Canada et à l'international.",
      disclosure:
        "Publication soutenue par ses lecteurs. Lorsque vous testez un logiciel via nos liens partenaires, nous pouvons percevoir une commission sans surcoût.",
      bestAiHeading: "Meilleurs Outils IA",
      directoryHeading: "Annuaire & Confiance",
      legalHeading: "Mentions Légales",
      editionsHeading: "Éditions Internationales",
      aboutUs: "À Propos",
      contactUs: "Contact",
      editorialMethodology: "Méthodologie Éditoriale",
      affiliateDisclosure: "Transparence Affiliation",
      privacyPolicy: "Confidentialité",
      termsOfService: "Conditions d'Utilisation",
      rightsReserved: "Tous droits réservés.",
      bestPrefix: "Meilleurs Outils",
    },
    langBanner: {
      message: "Cette page est disponible en Français",
      switchNow: "Changer maintenant",
      dismissLabel: "Fermer la suggestion de langue",
    },
    best: {
      freeAiToolsLabel: "Outils IA Gratuits",
      eyebrow: "Classements Éditoriaux 2026",
      titlePrefix: "Meilleurs Outils IA",
      titleMiddle: "en 2026",
      titleSuffix: "Classés & Comparés",
      freeTitle: "Meilleurs Outils IA Gratuits en 2026 — Classés & Comparés",
      subtitlePrefix: "Testés et classés par note éditoriale parmi",
      subtitleSuffix:
        "plateformes vérifiées : tarifs de départ, offres gratuites, avantages et comparatifs directs.",
      quickTableEyebrow: "Comparatif Rapide",
      quickTableHeading: "Tableau Comparatif Rapide",
      leaderboardEyebrow: "Classement Complet",
      leaderboardHeading: "Palmarès Éditorial",
      rankCol: "Rang",
      toolCol: "Plateforme",
      ratingCol: "Note",
      pricingModelCol: "Modèle",
      startingPriceCol: "À partir de",
      bestForCol: "Idéal Pour",
      actionsCol: "Test & Comparatif",
      topPickBadge: "Choix #1 Rédaction",
      rankBadgePrefix: "Rang",
      readReview: "Lire le Test",
      compareVsPrefix: "Comparer vs",
      visitOfficial: "Visiter",
      faqEyebrow: "Guide d'Achat",
      faqHeading: "Questions Fréquentes",
      otherGuidesEyebrow: "Autres Classements",
      otherGuidesHeading: "Autres Guides Meilleurs Outils IA 2026",
      toolsRankedWord: "outils classés",
    },
    embedBadge: {
      sectionTitle: "Pour les Fondateurs : Intégrer le Badge de Note Vérifiée",
      sectionSubtitle:
        "Affichez votre note éditoriale indépendante 2026 sur votre page d'accueil, page tarifs ou kit presse.",
      previewLabel: "Aperçu du Badge en Direct",
      verifiedOnLabel: "Verified on ProductReviews.review — 2026",
      copyButton: "Copier le Code HTML",
      copiedButton: "Copié !",
      helperNote:
        "Collez cet extrait HTML léger n'importe où sur votre site. Aucun script externe requis.",
    },
    categories: {
      "All Tools": "Tous les outils",
      "AI Writing": "Rédaction IA",
      Video: "Vidéo",
      Audio: "Audio",
      Design: "Design",
      Coding: "Développement",
      Productivity: "Productivité",
      Marketing: "Marketing",
    },
    hero: {
      eyebrow: "Benchmarks Logiciels Indépendants · Édition Française",
      headline: "Trouvez, Comparez et Choisissez les Meilleurs Outils IA & SaaS",
      subheadline:
        "Tests impartiaux, analyse transparente des tarifs et comparatifs détaillés pour les équipes évaluant les meilleurs logiciels numériques.",
      searchPlaceholder:
        "Rechercher par nom, catégorie ou fonction (ex. Claude, Vidéo, SEO)...",
      trendingLabel: "Tendances :",
      toolMatchedSingular: "outil trouvé",
      toolMatchedPlural: "outils trouvés",
      noResultsPrefix: "Aucun outil correspondant trouvé pour",
      reviewsCountLabel: "Tests Complets",
      categoriesCountLabel: "Catégories SaaS",
      comparisonsCountLabel: "Comparatifs Vérifiés",
    },
    directory: {
      eyebrow: "Annuaire Logiciel",
      heading: "Plateformes IA & SaaS Évaluées",
      showingPrefix: "Affichage de",
      toolWordSingular: "outil",
      toolWordPlural: "outils",
      readReview: "Lire le Test",
      alternatives: "Alternatives",
    },
    home: {
      comparisonsEyebrow: "Analyse Comparative",
      comparisonsHeading: "Comparatifs Populaires Face-à-Face",
      browseAllComparisonsPrefix: "Explorer les",
      comparisonsWord: "comparatifs",
      comparePricingFeatures: "Comparer tarifs & fonctionnalités",
      alternativesEyebrow: "Annuaire des Concurrents",
      alternativesHeading: "Meilleures Alternatives par Outil",
      allAlternativesGuides: "Tous les guides d'alternatives",
      alternativesSuffix: "Alternatives",
      curatedRivalsLabel: "concurrents sélectionnés",
      advertisement: "Publicité · Emplacement Réservé",
    },
    review: {
      reviewSuffix: "Avis & Test",
      verifiedLabel: "Vérifié",
      editorialScore: "Note Éditoriale",
      verifiedBenchmarks: "critères évalués",
      editorialVerdictBestFor: "Verdict Éditorial · Idéal Pour",
      visitOfficialWebsite: "Visiter le Site Officiel",
      viewTopAlternativesPrefix: "Voir les alternatives à",
      inDepthEvaluation: "Évaluation Approfondie",
      handsOnHeading: "Test Pratique & Analyse du Workflow",
      prosAndCons: "Points Forts & Limites",
      whatWeLike: "Avantages (Pour)",
      tradeOffs: "Inconvénients (Contre)",
      coreCapabilities: "Capacités Clés",
      keyFeaturesPrefix: "Fonctionnalités Clés de",
      subscriptionTiers: "Formules d'Abonnement",
      pricingPlansSuffix: "Tarifs et Formules",
      modelLabel: "Modèle",
      startsAtLabel: "À partir de",
      buyerQuestions: "Questions Fréquentes",
      faqHeadingSuffix: "Foire aux Questions",
      quickSpecs: "Fiche Rapide",
      atAGlanceSuffix: "en un Coup d'Œil",
      categoryLabel: "Catégorie",
      pricingModelLabel: "Modèle Tarifaire",
      startingPriceLabel: "Prix de Départ",
      editorialRatingLabel: "Note Éditoriale",
      compareOptions: "Comparer les Options",
      comparisonsAndRivalsSuffix: "Comparatifs & Concurrents",
      allAlternativesLabel: "Toutes les alternatives",
      readerFeedback: "Avis des Lecteurs",
      rateLabelPrefix: "Noter",
      ratePrompt: "Vous utilisez cet outil au quotidien ? Attribuez une note sur 10.",
      savedRatingPrefix: "Note enregistrée :",
      editorialLabel: "Éditorial",
      clearLabel: "Effacer",
      clickToSave: "Cliquez sur une note pour l'enregistrer localement.",
      popularComparisonsEyebrow: "Duels Populaires",
      popularComparisonsHeading: "Comparatifs Populaires",
      browseByToolEyebrow: "Maillage Annuaire",
      browseByToolHeading: "Explorer par Outil",
      browseAllToolsCta: "Les 100 Outils Évalués",
      exploreCategoryRankings: "Classements Complets 2026",
    },
    compare: {
      hubEyebrow: "Moteur de Comparaison",
      hubTitle: "Comparez les Outils IA & SaaS Côte à Côte",
      hubSubtitle:
        "Sélectionnez deux plateformes ci-dessous pour comparer tarifs, notes éditoriales, fonctionnalités clés et points forts.",
      selectToolA: "Choisir l'Outil A",
      selectToolB: "Choisir l'Outil B",
      compareNow: "Comparer Maintenant",
      sameToolError: "Veuillez sélectionner deux outils différents pour lancer le comparatif.",
      matchupsSuffix: "Comparatifs",
      crossCategoryMatchups: "Comparatifs Inter-Catégories Populaires",
      viewFullComparison: "Voir le comparatif complet",
      headToHeadEyebrow: "Comparatif Direct",
      sideBySideSubtitle:
        "Analyse côte à côte des formules tarifaires, notes éditoriales, fonctionnalités, avantages, limites et cas d'usage.",
      editorialWinner: "Gagnant Éditorial",
      overallWinnerEyebrow: "Meilleur Choix Éditorial",
      tieBreakerEyebrow: "Égalité Éditoriale · Critère de Choix",
      readReviewPrefix: "Lire le test",
      priceDeltaEyebrow: "Écart Tarifaire & Offre Gratuite",
      priceDeltaHeading: "Comparaison du Prix de Départ & Accès Gratuit",
      freeTierLabel: "Forfait Gratuit Permanent ($0/mois)",
      paidOnlyLabel: "Abonnement Payant Uniquement",
      freeTrialLabel: "Essai Gratuit Disponible",
      featureDiffEyebrow: "Matrice de Différences",
      featureDiffHeading: "Comparatif Fonctionnalité par Fonctionnalité",
      featureDiffSubtitle:
        "Analyse déterministe distinguant les capacités communes des fonctionnalités propres à chaque plateforme.",
      capabilityCol: "Capacité / Domaine",
      sharedBadge: "Commune",
      uniqueBadge: "Exclusif",
      sharedLabel: "Domaines Communs",
      uniqueCountSuffix: "atouts exclusifs",
      notIncludedLabel: "Non listé comme fonction principale",
      specMatrixEyebrow: "Matrice Comparative",
      specMatrixHeading: "Tableau Comparatif des Fonctionnalités et Tarifs",
      criteriaCol: "Critère",
      categoryRow: "Catégorie",
      ratingRow: "Note Éditoriale",
      pricingModelRow: "Modèle Tarifaire",
      startingPriceRow: "Prix de Départ",
      bestForRow: "Idéal Pour",
      keyFeaturesRow: "Fonctionnalités Clés",
      prosRow: "Avantages",
      consRow: "Inconvénients",
      costBreakdownEyebrow: "Analyse des Tarifs",
      pricingShowdownPrefix: "Duel des Formules Tarifaires",
      plansSuffix: "Formules",
      nextStepsEyebrow: "Guide de Décision",
      whichShouldYouPick: "Quelle Plateforme Choisir ?",
      chooseIfPrefix: "Choisissez",
      chooseIfSuffix: "si...",
      visitPrefix: "Visiter",
      fullReview: "Test Complet",
      faqEyebrow: "FAQ Comparatif",
      faqHeading: "Questions Fréquentes sur ce Duel",
      relatedComparisons: "Comparatifs Associés",
      allComparisons: "Tous les comparatifs",
    },
    alternatives: {
      hubEyebrow: "Annuaire des Concurrents",
      hubTitle: "Annuaire des Alternatives aux Outils IA & SaaS",
      hubSubtitle:
        "À la recherche de tarifs plus souples, de quotas étendus ou de fonctionnalités dédiées ? Parcourez les meilleurs concurrents gratuits et payants.",
      competitorsWord: "Concurrents",
      alternativesToPrefix: "Alternatives à",
      topRivals: "Principaux Concurrents",
      viewAlternativesPrefix: "Voir les alternatives",
      competitorGuideEyebrow: "Guide des Concurrents",
      bestPrefix: "Meilleures Alternatives à",
      alternativesInYearSuffix: "en 2026",
      baselineTool: "Outil de Référence",
      atAGlanceEyebrow: "Comparatif Rapide",
      competitorsSummaryPrefix: "Résumé des Concurrents de",
      competitorsSummarySuffix: "",
      rankCol: "Rang",
      alternativeCol: "Alternative",
      ratingCol: "Note",
      pricingCol: "Modèle",
      startingCol: "Départ",
      bestForCol: "Idéal Pour",
      headToHeadCol: "Duel Direct",
      detailedBreakdownEyebrow: "Analyse Détaillée",
      rankedPrefix: "Meilleures Alternatives à",
      rankedSuffix: "",
      topAlternativeBadge: "Meilleure Alternative",
      alternativeBadge: "Alternative",
      bestForLabel: "Idéal Pour",
      compareVsPrefix: "Comparer vs",
      readFullReview: "Lire le Test Complet",
      visitWebsite: "Visiter le Site",
      faqEyebrow: "FAQ",
      commonQuestionsPrefix: "Questions Fréquentes sur les Alternatives à",
      freeOrFreemiumQuestionSuffix: "Meilleure alternative gratuite ou freemium ?",
      highestRatedQuestionSuffix: "Concurrent le mieux noté ?",
    },
  },
};

export function getTranslations(locale: Locale): UITranslations {
  return DICTIONARY[locale] ?? DICTIONARY.en;
}

const INTL_LOCALE_TAG: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
  de: "de-DE",
  fr: "fr-FR",
};

/**
 * Format an ISO YYYY-MM-DD verification date into a localized "Month Year" label
 * (e.g. "December 2026", "Diciembre 2026", "Dezember 2026", "Décembre 2026").
 */
export function formatVerifiedMonthYear(
  isoDate: string | undefined,
  locale: Locale
): string {
  const safeDate =
    isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate.trim())
      ? isoDate.trim()
      : "2026-12-05";
  const [yearStr, monthStr, dayStr] = safeDate.split("-");
  const year = Number.parseInt(yearStr, 10);
  const month = Number.parseInt(monthStr, 10);
  const day = Number.parseInt(dayStr, 10);

  const utcDate = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(utcDate.getTime())) {
    return "December 2026";
  }

  const formatted = new Intl.DateTimeFormat(INTL_LOCALE_TAG[locale], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(utcDate);

  // Clean Spanish "diciembre de 2026" -> "Diciembre 2026" and capitalize month name
  const cleaned = locale === "es" ? formatted.replace(/\s+de\s+/i, " ") : formatted;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Check whether a locale-stripped base path has localized equivalents across /es, /de, /fr.
 */
export function isLocalizableBasePath(basePath: string): boolean {
  const normalized = basePath === "" ? "/" : basePath;
  return (
    normalized === "/" ||
    normalized === "/compare" ||
    normalized.startsWith("/compare/") ||
    normalized === "/alternatives" ||
    normalized.startsWith("/alternatives/") ||
    normalized === "/review" ||
    normalized.startsWith("/review/") ||
    normalized === "/best" ||
    normalized.startsWith("/best/")
  );
}

const SLUG_TO_CATEGORY: Record<Exclude<BestCategorySlug, "free-ai-tools">, ToolCategory> = {
  "ai-writing": "AI Writing",
  coding: "Coding",
  video: "Video",
  audio: "Audio",
  design: "Design",
  productivity: "Productivity",
  marketing: "Marketing",
};

/**
 * Return the localized display label for a `/best/[category]` slug.
 */
export function getBestCategoryLabel(slug: BestCategorySlug, locale: Locale): string {
  const t = getTranslations(locale);
  if (slug === "free-ai-tools") {
    return t.best.freeAiToolsLabel;
  }
  return t.categories[SLUG_TO_CATEGORY[slug]];
}

/**
 * Build the SEO-optimized page title for `/best/[category]`.
 */
export function getBestCategoryTitle(slug: BestCategorySlug, locale: Locale): string {
  const t = getTranslations(locale);
  if (slug === "free-ai-tools") {
    return t.best.freeTitle;
  }
  const label = getBestCategoryLabel(slug, locale);
  return `${t.best.titlePrefix} ${label} ${t.best.titleMiddle} — ${t.best.titleSuffix}`;
}
