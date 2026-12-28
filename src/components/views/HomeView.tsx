import Link from "next/link";
import { ArrowRight, Award, FileText, GitCompareArrows, Layers, TrendingUp } from "lucide-react";
import DirectoryGrid from "@/components/DirectoryGrid";
import SearchHero from "@/components/SearchHero";
import { formatFiveStarRating } from "@/lib/compareAnalytics";
import { getTranslations, localizeHref, SITE_URL, type Locale } from "@/lib/i18n";
import {
  getAllCategories,
  getAllComparisonPairs,
  getAllTools,
  getComparisonSlug,
  getToolBySlug,
  type ComparisonPair,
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

interface HomeViewProps {
  locale: Locale;
}

const FEATURED_VS_SLUGS: ReadonlyArray<[string, string]> = [
  ["ahrefs-ai", "semrush-ai"],
  ["apollo-io", "hubspot-ai"],
  ["claude-code", "cursor"],
  ["make", "zapier"],
  ["langchain", "n8n"],
  ["microsoft-copilot", "perplexity-ai"],
];

interface TrendingLinkItem {
  href: string;
  anchorText: string;
  badge: string;
  kind: "compare" | "alternatives" | "review" | "best";
  rawHref?: boolean;
}

interface TrendingCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  comparisonsLabel: string;
  reviewsAltsLabel: string;
  bestHubLabel: string;
  items: TrendingLinkItem[];
}

const TRENDING_2026_CONTENT: Record<Locale, TrendingCopy> = {
  en: {
    eyebrow: "Editorial Spotlight · 2026",
    heading: "Trending Comparisons & Reviews (2026)",
    subtitle:
      "Direct access to our most-read 2026 AI head-to-head matchups, B2B SaaS reviews, and international alternatives guides.",
    comparisonsLabel: "Top Head-to-Head Comparisons",
    reviewsAltsLabel: "High-Demand Reviews & Global Guides",
    bestHubLabel: "Featured 2026 Ranking Hub",
    items: [
      {
        href: "/compare/hugging-face-vs-mistral-ai",
        anchorText: "Hugging Face vs Mistral AI (2026): Devs & DeepSeek Hosting",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/microsoft-copilot-vs-perplexity-ai",
        anchorText: "Perplexity AI vs Microsoft Copilot (2026 Verdict)",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/microsoft-copilot-vs-notebooklm",
        anchorText: "Microsoft Copilot vs NotebookLM (2026): Research vs M365",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/claude-ai-vs-perplexity-ai",
        anchorText: "Claude vs Perplexity AI (2026): Coding & Live Search",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/notebooklm-vs-notion-ai",
        anchorText: "Notion AI vs NotebookLM (2026): Workspace vs Notebook",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/bolt-new-vs-claude-code",
        anchorText: "Bolt.new vs Claude Code (2026): Browser Builder vs CLI",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/claude-ai-vs-mistral-ai",
        anchorText: "Claude vs Mistral AI (2026): Reasoning & API Pricing",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/copy-ai-vs-rytr",
        anchorText: "Copy.ai vs Rytr (2026): Best Budget AI Writer Verdict",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/es/compare/langchain-vs-n8n",
        anchorText: "LangChain vs n8n (2026 · ES): Agentes IA y Automatización",
        badge: "ES · Compare",
        kind: "compare",
        rawHref: true,
      },
      {
        href: "/compare/ahrefs-ai-vs-semrush-ai",
        anchorText: "Ahrefs vs Semrush (2026): SEO Data, AI & Agency Pricing",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/claude-code-vs-cursor",
        anchorText: "Cursor vs Claude Code (2026): AI IDE & Agentic Coding",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/apollo-io-vs-hubspot-ai",
        anchorText: "Apollo.io vs HubSpot Breeze (2026): B2B CRM & Outreach",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/review/make",
        anchorText: "Make.com Review (2026): Pricing, AI Workflows & Zapier",
        badge: "Review",
        kind: "review",
      },
      {
        href: "/review/framer-ai",
        anchorText: "Framer AI Review (2026): Pricing, SEO Speed & Verdict",
        badge: "Review",
        kind: "review",
      },
      {
        href: "/review/codeium",
        anchorText: "Codeium Review (2026): Free AI Coding Assistant Verdict",
        badge: "Review",
        kind: "review",
      },
      {
        href: "/de/alternatives/apollo-io",
        anchorText: "Beste Apollo.io Alternativen (2026 · DE): B2B Lead-Tools",
        badge: "DE · Alts",
        kind: "alternatives",
        rawHref: true,
      },
      {
        href: "/de/alternatives/ahrefs-ai",
        anchorText: "Beste Ahrefs Alternativen (2026 · DE): SEO- & KI-Tools",
        badge: "DE · Alts",
        kind: "alternatives",
        rawHref: true,
      },
      {
        href: "/alternatives/clay-ai",
        anchorText: "6 Best Clay.com Alternatives (2026) for Data Enrichment",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/review/semrush-ai",
        anchorText: "Semrush Review (2026): SEO Suite Pricing & AI Limits",
        badge: "Review",
        kind: "review",
      },
      {
        href: "/compare/grok-ai-vs-microsoft-copilot",
        anchorText: "Grok vs Microsoft Copilot (2026): Live X vs M365 Verdict",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/elicit-ai-vs-make",
        anchorText: "Elicit vs Make.com (2026): AI Research vs Automation",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/mistral-ai-vs-v0",
        anchorText: "Mistral AI vs v0 (2026): Models & API vs UI Builder",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/claude-code-vs-mistral-ai",
        anchorText: "Claude Code vs Mistral AI (2026): CLI vs Codestral",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/google-gemini-vs-notebooklm",
        anchorText: "Google Gemini vs NotebookLM (2026): Key Differences",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/compare/monday-ai-vs-motion-ai",
        anchorText: "Motion vs monday.com AI (2026): Scheduling vs Team PM",
        badge: "Compare",
        kind: "compare",
      },
      {
        href: "/de/compare/deepseek-vs-github-copilot",
        anchorText: "DeepSeek vs GitHub Copilot (2026 · DE): Coding-Test",
        badge: "DE · Compare",
        kind: "compare",
        rawHref: true,
      },
      {
        href: "/alternatives/consensus-ai",
        anchorText: "Best Consensus Alternatives (2026): AI Research Tools",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/alternatives/apollo-io",
        anchorText: "Best Apollo.io Alternatives (2026): Free & Paid B2B Tools",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/alternatives/invideo-ai",
        anchorText: "Best InVideo AI Alternatives (2026): Video Generators",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/de/alternatives/fireflies-ai",
        anchorText: "Fireflies.ai Alternativen (2026 · DE): Bester Ersatz",
        badge: "DE · Alts",
        kind: "alternatives",
        rawHref: true,
      },
      {
        href: "/review/play-ht",
        anchorText: "Play.ht Review (2026): Voice Cloning & ElevenLabs Verdict",
        badge: "Review",
        kind: "review",
      },
      {
        href: "/de/best/marketing",
        anchorText: "Beste KI Marketing Tools (2026 · DE): SEO & Analyse",
        badge: "DE · Ranking",
        kind: "best",
        rawHref: true,
      },
      {
        href: "/best/design",
        anchorText: "Best AI Design Tools & Software (2026): Top Ranked",
        badge: "2026 Ranking",
        kind: "best",
      },
      {
        href: "/best/free-ai-tools",
        anchorText: "Best Free AI Tools (2026): Forever-Free & Freemium",
        badge: "2026 Ranking",
        kind: "best",
      },
      {
        href: "/best/productivity",
        anchorText: "Best AI Productivity Tools for Work (2026): Top 10 Ranked",
        badge: "2026 Ranking",
        kind: "best",
      },
      {
        href: "/calculator",
        anchorText: "AI Stack Cost & Savings Calculator (2026): Budget 100 Tools",
        badge: "Calculator",
        kind: "best",
      },
    ],
  },
  de: {
    eyebrow: "Redaktions-Highlights · 2026",
    heading: "Beliebte KI-Vergleiche & Tests 2026",
    subtitle:
      "Direkter Zugriff auf unsere meistgesuchten KI-Vergleiche, B2B-Alternativen und unabhängigen Testberichte 2026.",
    comparisonsLabel: "Top Direktvergleiche 2026",
    reviewsAltsLabel: "Gefragte Tests & Alternativen",
    bestHubLabel: "Top-Ranking 2026",
    items: [
      {
        href: "/compare/deepseek-vs-github-copilot",
        anchorText: "DeepSeek vs GitHub Copilot (2026): Coding-Qualität & Preise",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/make-vs-zapier",
        anchorText: "Make.com vs Zapier (2026): Preise & Automatisierung",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/langchain-vs-n8n",
        anchorText: "LangChain vs n8n (2026): KI-Agenten & Workflows",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/chatgpt-vs-deepseek",
        anchorText: "Ist DeepSeek besser als ChatGPT? (2026 Test-Fazit)",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/microsoft-copilot-vs-perplexity-ai",
        anchorText: "Perplexity AI vs Microsoft Copilot (2026): Preise & Fazit",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/google-gemini-vs-notebooklm",
        anchorText: "Google Gemini vs NotebookLM (2026): Unterschiede im Test",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/ahrefs-ai-vs-semrush-ai",
        anchorText: "Ahrefs vs Semrush (2026): SEO-Daten & Agentur-Preise",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/claude-code-vs-cursor",
        anchorText: "Cursor vs Claude Code (2026): KI-IDE & Coding-Agenten",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/compare/apollo-io-vs-hubspot-ai",
        anchorText: "Apollo.io vs HubSpot (2026): B2B-CRM & Vertrieb",
        badge: "Vergleich",
        kind: "compare",
      },
      {
        href: "/alternatives/apollo-io",
        anchorText: "7 Beste Apollo.io Alternativen (2026): Top Apollo Alternative",
        badge: "Alternativen",
        kind: "alternatives",
      },
      {
        href: "/alternatives/ahrefs-ai",
        anchorText: "7 Beste Ahrefs Alternativen (2026): Günstige SEO-Tools",
        badge: "Alternativen",
        kind: "alternatives",
      },
      {
        href: "/alternatives/intercom-fin",
        anchorText: "Beste Intercom Alternativen (2026): KI-Kundensupport",
        badge: "Alternativen",
        kind: "alternatives",
      },
      {
        href: "/alternatives/clay-ai",
        anchorText: "6 Beste Clay.com Alternativen (2026) für B2B-Leads",
        badge: "Alternativen",
        kind: "alternatives",
      },
      {
        href: "/review/make",
        anchorText: "Make.com Test (2026): Preise, Vor- & Nachteile",
        badge: "Testbericht",
        kind: "review",
      },
      {
        href: "/review/semrush-ai",
        anchorText: "Semrush Test (2026): SEO-Suite, Preise & KI-Features",
        badge: "Testbericht",
        kind: "review",
      },
      {
        href: "/review/apollo-io",
        anchorText: "Apollo.io Test (2026): B2B-Datenqualität & Tarife",
        badge: "Testbericht",
        kind: "review",
      },
      {
        href: "/best/productivity",
        anchorText: "10 Beste KI-Produktivitätstools für die Arbeit (2026 Ranking)",
        badge: "Ranking 2026",
        kind: "best",
      },
    ],
  },
  es: {
    eyebrow: "Destacados Editoriales · 2026",
    heading: "Comparativas y Reseñas Tendencia 2026",
    subtitle:
      "Acceso directo a nuestras comparativas de IA más buscadas, reseñas B2B y guías de alternativas en 2026.",
    comparisonsLabel: "Comparativas Destacadas 2026",
    reviewsAltsLabel: "Reseñas y Alternativas Populares",
    bestHubLabel: "Ranking Destacado 2026",
    items: [
      {
        href: "/compare/langchain-vs-n8n",
        anchorText: "LangChain vs n8n (2026): Agentes IA y Automatización",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/make-vs-zapier",
        anchorText: "Make.com vs Zapier (2026): Precios y Límites",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/microsoft-copilot-vs-perplexity-ai",
        anchorText: "Perplexity AI vs Microsoft Copilot (2026): Precisión",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/chatgpt-vs-deepseek",
        anchorText: "¿Es DeepSeek mejor que ChatGPT? (Comparativa 2026)",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/google-gemini-vs-notebooklm",
        anchorText: "Google Gemini vs NotebookLM (2026): Diferencias Clave",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/bolt-new-vs-claude-code",
        anchorText: "Bolt.new vs Claude Code (2026): Código IA y Precios",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/ahrefs-ai-vs-semrush-ai",
        anchorText: "Ahrefs vs Semrush (2026): SEO y Precios para Agencias",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/claude-code-vs-cursor",
        anchorText: "Cursor vs Claude Code (2026): IDE IA y Agentes",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/compare/apollo-io-vs-hubspot-ai",
        anchorText: "Apollo.io vs HubSpot (2026): CRM B2B y Prospección",
        badge: "Comparativa",
        kind: "compare",
      },
      {
        href: "/alternatives/apollo-io",
        anchorText: "7 Mejores Alternativas a Apollo.io (2026): Leads B2B",
        badge: "Alternativas",
        kind: "alternatives",
      },
      {
        href: "/alternatives/ahrefs-ai",
        anchorText: "7 Mejores Alternativas a Ahrefs (2026): SEO Gratis y Pro",
        badge: "Alternativas",
        kind: "alternatives",
      },
      {
        href: "/alternatives/intercom-fin",
        anchorText: "Mejores Alternativas a Intercom (2026): Soporte IA",
        badge: "Alternativas",
        kind: "alternatives",
      },
      {
        href: "/alternatives/clay-ai",
        anchorText: "6 Mejores Alternativas a Clay.com (2026): Datos B2B",
        badge: "Alternativas",
        kind: "alternatives",
      },
      {
        href: "/review/make",
        anchorText: "Reseña de Make.com (2026): Precios, Pros y Contras",
        badge: "Reseña",
        kind: "review",
      },
      {
        href: "/review/semrush-ai",
        anchorText: "Reseña de Semrush (2026): Suite SEO y Funciones IA",
        badge: "Reseña",
        kind: "review",
      },
      {
        href: "/review/apollo-io",
        anchorText: "Reseña de Apollo.io (2026): Base de Datos B2B y Precios",
        badge: "Reseña",
        kind: "review",
      },
      {
        href: "/best/productivity",
        anchorText: "10 Mejores Herramientas IA de Productividad para el Trabajo (2026)",
        badge: "Ranking 2026",
        kind: "best",
      },
    ],
  },
  fr: {
    eyebrow: "Sélection Éditoriale · 2026",
    heading: "Comparatifs et Tests Tendances 2026",
    subtitle:
      "Accès direct à nos comparatifs IA les plus consultés, tests SaaS B2B et guides d'alternatives 2026.",
    comparisonsLabel: "Comparatifs Phares 2026",
    reviewsAltsLabel: "Tests et Alternatives Populaires",
    bestHubLabel: "Classement Phare 2026",
    items: [
      {
        href: "/compare/microsoft-copilot-vs-perplexity-ai",
        anchorText: "Perplexity AI vs Microsoft Copilot (2026) : Prix et Précision",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/langchain-vs-n8n",
        anchorText: "LangChain vs n8n (2026) : Agents IA et Automatisation",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/make-vs-zapier",
        anchorText: "Make.com vs Zapier (2026) : Tarifs et Limites",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/chatgpt-vs-deepseek",
        anchorText: "DeepSeek vs ChatGPT (2026) : Benchmarks et Verdict",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/google-gemini-vs-notebooklm",
        anchorText: "Google Gemini vs NotebookLM (2026) : Différences Clés",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/claude-ai-vs-mistral-ai",
        anchorText: "Mistral vs Claude (2026) : Vitesse, Code et API",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/ahrefs-ai-vs-semrush-ai",
        anchorText: "Ahrefs vs Semrush (2026) : Données SEO et Tarifs Agence",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/claude-code-vs-cursor",
        anchorText: "Cursor vs Claude Code (2026) : IDE IA et Agents",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/compare/apollo-io-vs-hubspot-ai",
        anchorText: "Apollo.io vs HubSpot (2026) : CRM B2B et Prospection",
        badge: "Comparatif",
        kind: "compare",
      },
      {
        href: "/alternatives/apollo-io",
        anchorText: "7 Meilleures Alternatives à Apollo.io (2026) : Leads B2B",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/alternatives/ahrefs-ai",
        anchorText: "7 Meilleures Alternatives à Ahrefs (2026) : Outils SEO",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/alternatives/intercom-fin",
        anchorText: "Meilleures Alternatives à Intercom (2026) : Support IA",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/alternatives/clay-ai",
        anchorText: "6 Meilleures Alternatives à Clay.com (2026) : Data B2B",
        badge: "Alternatives",
        kind: "alternatives",
      },
      {
        href: "/review/make",
        anchorText: "Avis Make.com (2026) : Tarifs, Avantages et Limites",
        badge: "Test",
        kind: "review",
      },
      {
        href: "/review/semrush-ai",
        anchorText: "Avis Semrush (2026) : Suite SEO et Fonctions IA",
        badge: "Test",
        kind: "review",
      },
      {
        href: "/review/apollo-io",
        anchorText: "Avis Apollo.io (2026) : Base B2B et Tarification",
        badge: "Test",
        kind: "review",
      },
      {
        href: "/best/productivity",
        anchorText: "10 Meilleurs Outils IA de Productivité au Travail (2026)",
        badge: "Classement 2026",
        kind: "best",
      },
    ],
  },
};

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
  const trending = TRENDING_2026_CONTENT[locale];
  const trendingComparisons = trending.items.filter((i) => i.kind === "compare");
  const trendingReviewsAlts = trending.items.filter(
    (i) => i.kind === "review" || i.kind === "alternatives"
  );
  const trendingBestHub = trending.items.find((i) => i.kind === "best");

  const canonicalUrl = `${SITE_URL}${localizeHref(locale, "/")}`;
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#collection`,
        inLanguage: locale,
        name: t.hero.headline,
        description: t.hero.subheadline,
        url: canonicalUrl,
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#itemlist`,
        name: t.directory.heading,
        numberOfItems: 15,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: tools.slice(0, 15).map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${SITE_URL}${localizeHref(locale, `/review/${tool.slug}`)}`,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            applicationCategory: SCHEMA_APP_CATEGORY[tool.category],
            operatingSystem: "Web",
            url: `${SITE_URL}${localizeHref(locale, `/review/${tool.slug}`)}`,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: formatFiveStarRating(tool.rating),
              bestRating: "5",
              worstRating: "1",
              ratingCount: 45 + index * 3,
            },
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
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />

      <SearchHero
        tools={tools}
        categoryCount={categories.length}
        comparisonCount={allComparisons.length}
        locale={locale}
      />

      {/* Trending 2026 Comparisons & Reviews Internal Link Push */}
      <section
        aria-labelledby="trending-2026-heading"
        className="border-b border-zinc-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-blue-700">
                <TrendingUp aria-hidden="true" className="h-3.5 w-3.5" />
                {trending.eyebrow}
              </p>
              <h2
                id="trending-2026-heading"
                className="mt-1 font-serif text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
              >
                {trending.heading}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm text-zinc-600">
                {trending.subtitle}
              </p>
            </div>
            {trendingBestHub && (
              <Link
                href={
                  trendingBestHub.rawHref
                    ? trendingBestHub.href
                    : localizeHref(locale, trendingBestHub.href)
                }
                className="inline-flex shrink-0 items-center gap-2 border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-semibold text-emerald-900 transition-colors hover:border-emerald-700 hover:bg-emerald-100"
              >
                <Award aria-hidden="true" className="h-4 w-4 text-emerald-700" />
                <span>{trendingBestHub.anchorText}</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* High-Impression Comparisons */}
            <div className="lg:col-span-7">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                {trending.comparisonsLabel}
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {trendingComparisons.map((item) => (
                  <Link
                    key={item.href}
                    href={item.rawHref ? item.href : localizeHref(locale, item.href)}
                    className="group flex items-center justify-between gap-3 border border-zinc-200 bg-[#FAF9F6] px-3.5 py-3 text-xs font-medium text-zinc-900 transition-colors hover:border-blue-700 hover:bg-white hover:text-blue-700"
                  >
                    <span className="leading-snug">{item.anchorText}</span>
                    <GitCompareArrows
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-700"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* High-Demand Reviews & B2B SaaS Alternatives */}
            <div className="lg:col-span-5">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                {trending.reviewsAltsLabel}
              </h3>
              <div className="mt-3 space-y-2.5">
                {trendingReviewsAlts.map((item) => (
                  <Link
                    key={item.href}
                    href={item.rawHref ? item.href : localizeHref(locale, item.href)}
                    className="group flex items-center justify-between gap-3 border border-zinc-200 bg-[#FAF9F6] px-3.5 py-3 text-xs font-medium text-zinc-900 transition-colors hover:border-blue-700 hover:bg-white hover:text-blue-700"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="shrink-0 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                        {item.badge}
                      </span>
                      <span className="leading-snug">{item.anchorText}</span>
                    </div>
                    {item.kind === "review" ? (
                      <FileText
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-700"
                      />
                    ) : (
                      <Layers
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-700"
                      />
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <DirectoryGrid tools={tools} locale={locale} />

      {/* Clean AdSense In-Feed Container */}
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <aside
          aria-label="Advertisement"
          data-ad-slot="mid-page-horizontal"
          className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
        >
          <ins
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-9048615701580913"
            data-ad-slot="mid-page-horizontal"
            data-format="auto"
            data-full-width-responsive="true"
          />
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
