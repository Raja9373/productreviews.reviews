import { getExactSeoOverride } from "@/data/seoOverrides";
import {
  analyzePriceDelta,
  formatFiveStarRating,
  formatLocalizedPrice,
  getLocalizedPricingModel,
} from "@/lib/compareAnalytics";
import {
  getBestCategoryLabel,
  getBestCategoryTitle,
  getTranslations,
  localizeHref,
  type Locale,
} from "@/lib/i18n";
import {
  getComparisonSlug,
  type BestCategorySlug,
  type Tool,
} from "@/lib/tools";

export interface PageSeoCopy {
  title: string;
  h1: string;
  description: string;
}

/**
 * Exact GSC high-CTR English title, H1, and meta description overrides
 * keyed by canonical sorted comparison slug (`toolA-vs-toolB`).
 */
const COMPARE_OVERRIDES: Partial<
  Record<Locale, Record<string, PageSeoCopy>>
> = {
  en: {
    "microsoft-copilot-vs-perplexity-ai": {
      title:
        "Perplexity AI vs Microsoft Copilot (2026): Pricing, Accuracy & Which Is Better?",
      h1: "Perplexity AI vs Microsoft Copilot (2026): Pricing, Accuracy & Which Is Better?",
      description:
        "Perplexity AI ($20/mo) vs Microsoft Copilot ($30/mo): compare live web citation accuracy, Microsoft 365 integration, free tiers, and our 2026 verdict.",
    },
    "hugging-face-vs-mistral-ai": {
      title:
        "Hugging Face vs Mistral AI (2026): Models, API Pricing & Developer Verdict",
      h1: "Hugging Face vs Mistral AI (2026): Models, API Pricing & Developer Verdict",
      description:
        "Compare Hugging Face Hub ($9/mo) vs Mistral AI ($14.99/mo) for open-weight models, inference API pricing, hosting Spaces, and developer workflows in 2026.",
    },
    "langchain-vs-n8n": {
      title:
        "LangChain vs n8n (2026): AI Agent & Workflow Automation Comparison",
      h1: "LangChain vs n8n (2026): AI Agent & Workflow Automation Comparison",
      description:
        "LangChain ($39/mo) vs n8n ($20/mo): compare code-first AI agent orchestration against visual self-hosted workflow automation, pricing, and 2026 verdict.",
    },
    "google-gemini-vs-notebooklm": {
      title:
        "Google Gemini vs NotebookLM (2026): Key Differences & Best Use Cases",
      h1: "Google Gemini vs NotebookLM (2026): Key Differences & Best Use Cases",
      description:
        "Google Gemini Advanced ($19.99/mo) vs free NotebookLM ($0/mo): compare grounded document research, Audio Overviews, general reasoning, and best use cases.",
    },
    "notebooklm-vs-notion-ai": {
      title:
        "Notion AI vs NotebookLM (2026): Research & Workspace Comparison",
      h1: "Notion AI vs NotebookLM (2026): Research & Workspace Comparison",
      description:
        "Notion AI ($10/member/mo) vs NotebookLM ($0/mo): compare source-grounded study notebooks against team wikis, databases, and workspace automation.",
    },
    "bolt-new-vs-claude-code": {
      title:
        "Bolt.new vs Claude Code (2026): AI Coding Speed, Pricing & Verdict",
      h1: "Bolt.new vs Claude Code (2026): AI Coding Speed, Pricing & Verdict",
      description:
        "Bolt.new ($20/mo) vs Claude Code ($20/mo): compare browser full-stack prototyping speed against terminal-native multi-file engineering and 2026 verdict.",
    },
    "chatgpt-vs-deepseek": {
      title:
        "Is DeepSeek Better Than ChatGPT? (2026 Comparison, Benchmarks & Pricing)",
      h1: "Is DeepSeek Better Than ChatGPT? (2026 Comparison, Benchmarks & Pricing)",
      description:
        "DeepSeek R1 & V3 ($0/mo) vs ChatGPT ($20/mo): honest 2026 comparison of coding benchmarks, reasoning accuracy, privacy, free limits, and overall winner.",
    },
    "claude-ai-vs-perplexity-ai": {
      title:
        "Claude vs Perplexity AI (2026): Writing, Research & Pricing Compared",
      h1: "Claude vs Perplexity AI (2026): Writing, Research & Pricing Compared",
      description:
        "Claude AI ($20/mo) vs Perplexity AI ($20/mo): compare long-form writing quality, real-time cited web research, free plans, and which to choose in 2026.",
    },
    "claude-ai-vs-mistral-ai": {
      title:
        "Mistral vs Claude (2026): Speed, Coding, Pricing & API Comparison",
      h1: "Mistral vs Claude (2026): Speed, Coding, Pricing & API Comparison",
      description:
        "Mistral AI ($14.99/mo) vs Claude AI ($20/mo): compare inference speed, coding benchmarks, European data hosting, API costs, and our 2026 developer verdict.",
    },
    "make-vs-zapier": {
      title:
        "Make.com vs Zapier (2026): Pricing, Automation Limits & Verdict",
      h1: "Make.com vs Zapier (2026): Pricing, Automation Limits & Verdict",
      description:
        "Make.com ($9/mo) vs Zapier ($19.99/mo): compare per-operation pricing, multi-branch visual scenarios, app integrations, free plans, and 2026 winner.",
    },
  },
  de: {
    "deepseek-vs-github-copilot": {
      title:
        "DeepSeek vs GitHub Copilot (2026): Coding-Qualität, Preise & Test-Fazit",
      h1: "DeepSeek vs GitHub Copilot (2026): Coding-Qualität, Preise & Test-Fazit",
      description:
        "DeepSeek ($0/Monat) vs GitHub Copilot ($10/Monat): Direkter Vergleich zu Code-Qualität, IDE-Integration, kostenlosem Tarif und unserem 2026-Testsieger.",
    },
    "make-vs-zapier": {
      title:
        "Make.com vs Zapier (2026): Preise, Automatisierung & Vergleich im Test",
      h1: "Make.com vs Zapier (2026): Preise, Automatisierung & Vergleich im Test",
      description:
        "Make.com (ab $9/Monat) vs Zapier (ab $19.99/Monat): Vergleichen Sie Operations-Limits, visuelle Workflows, Gratis-Tarife und unser 2026-Fazit.",
    },
    "langchain-vs-n8n": {
      title:
        "LangChain vs n8n (2026): KI-Agenten & Workflow-Automatisierung im Vergleich",
      h1: "LangChain vs n8n (2026): KI-Agenten & Workflow-Automatisierung im Vergleich",
      description:
        "LangChain ($39/Monat) vs n8n ($20/Monat): Code-basierte KI-Agenten gegen visuelles Self-Hosting — Preise, Stärken und Empfehlung 2026.",
    },
    "chatgpt-vs-deepseek": {
      title:
        "Ist DeepSeek besser als ChatGPT? (2026 Vergleich, Preise & Test-Fazit)",
      h1: "Ist DeepSeek besser als ChatGPT? (2026 Vergleich, Preise & Test-Fazit)",
      description:
        "DeepSeek R1 & V3 ($0/Monat) vs ChatGPT ($20/Monat): Ehrlicher Vergleich zu Reasoning, Coding, Datenschutz, Gratis-Tarifen und Testsieger 2026.",
    },
    "microsoft-copilot-vs-perplexity-ai": {
      title:
        "Perplexity AI vs Microsoft Copilot (2026): Preise, Genauigkeit & Fazit",
      h1: "Perplexity AI vs Microsoft Copilot (2026): Preise, Genauigkeit & Fazit",
      description:
        "Perplexity AI ($20/Monat) vs Microsoft Copilot ($30/Monat): Quellen-Genauigkeit, Microsoft-365-Integration und Preisvergleich im Test 2026.",
    },
  },
  es: {
    "langchain-vs-n8n": {
      title:
        "LangChain vs n8n (2026): Comparativa de Agentes IA y Automatización",
      h1: "LangChain vs n8n (2026): Comparativa de Agentes IA y Automatización",
      description:
        "LangChain ($39/mes) vs n8n ($20/mes): compara agentes IA con código frente a automatización visual autoalojada, precios, plan gratuito y veredicto 2026.",
    },
    "make-vs-zapier": {
      title:
        "Make.com vs Zapier (2026): Precios, Límites de Automatización y Veredicto",
      h1: "Make.com vs Zapier (2026): Precios, Límites de Automatización y Veredicto",
      description:
        "Make.com ($9/mes) vs Zapier ($19.99/mes): compara precios por operación, flujos visuales, integraciones, plan gratuito y cuál conviene elegir en 2026.",
    },
    "chatgpt-vs-deepseek": {
      title:
        "¿Es DeepSeek mejor que ChatGPT? (Comparativa 2026, Precios y Veredicto)",
      h1: "¿Es DeepSeek mejor que ChatGPT? (Comparativa 2026, Precios y Veredicto)",
      description:
        "DeepSeek R1 y V3 ($0/mes) vs ChatGPT ($20/mes): análisis de rendimiento en código, razonamiento, planes gratuitos y ganador editorial 2026.",
    },
    "microsoft-copilot-vs-perplexity-ai": {
      title:
        "Perplexity AI vs Microsoft Copilot (2026): Precios, Precisión y Veredicto",
      h1: "Perplexity AI vs Microsoft Copilot (2026): Precios, Precisión y Veredicto",
      description:
        "Perplexity AI ($20/mes) vs Microsoft Copilot ($30/mes): precisión con citas en vivo, integración con Office 365, planes gratis y ganador 2026.",
    },
    "google-gemini-vs-notebooklm": {
      title:
        "Google Gemini vs NotebookLM (2026): Diferencias Clave y Mejores Usos",
      h1: "Google Gemini vs NotebookLM (2026): Diferencias Clave y Mejores Usos",
      description:
        "Google Gemini ($19.99/mes) vs NotebookLM ($0/mes): diferencias en investigación con fuentes, resúmenes de audio, precios y cuándo usar cada uno.",
    },
  },
};

const ALTERNATIVES_OVERRIDES: Partial<
  Record<Locale, Record<string, PageSeoCopy>>
> = {
  en: {
    "apollo-io": {
      title:
        "7 Best Apollo.io Alternatives (2026): Free & Paid B2B Lead Tools",
      h1: "7 Best Apollo.io Alternatives (2026): Free & Paid B2B Lead Tools",
      description:
        "Compare the 7 best Apollo.io alternatives in 2026 for B2B contact databases, data enrichment, and outbound sequences. Free tiers, pricing, and ratings.",
    },
    "ahrefs-ai": {
      title:
        "7 Best Ahrefs Alternatives (2026): Free & Affordable SEO Tools",
      h1: "7 Best Ahrefs Alternatives (2026): Free & Affordable SEO Tools",
      description:
        "Looking for a more affordable SEO suite? Compare the 7 best Ahrefs alternatives in 2026 by keyword research, AI content tools, free plans, and pricing.",
    },
    "clay-ai": {
      title:
        "6 Best Clay.com Alternatives (2026) for Data Enrichment & Outbound",
      h1: "6 Best Clay.com Alternatives (2026) for Data Enrichment & Outbound",
      description:
        "Compare the 6 best Clay.com alternatives in 2026 for waterfall B2B enrichment, CRM automation, and outbound lead generation with lower entry pricing.",
    },
    "adobe-firefly": {
      title:
        "7 Best Adobe Firefly Alternatives (2026): Free & Pro AI Image Tools",
      h1: "7 Best Adobe Firefly Alternatives (2026): Free & Pro AI Image Tools",
      description:
        "Compare the 7 best Adobe Firefly alternatives in 2026 including Midjourney, Ideogram, and Leonardo AI. Free plans, image fidelity, and commercial licensing.",
    },
  },
  de: {
    "apollo-io": {
      title:
        "7 Beste Apollo.io Alternativen (2026): Kostenlose & Pro B2B-Lead-Tools",
      h1: "7 Beste Apollo.io Alternativen (2026): Die Top Apollo Alternative im Vergleich",
      description:
        "Auf der Suche nach einer Apollo Alternative? Vergleichen Sie die 7 besten Apollo.io Alternativen 2026 für B2B-Leads, Datenanreicherung, Preise & Gratis-Tarife.",
    },
    "ahrefs-ai": {
      title:
        "7 Beste Ahrefs Alternativen (2026): Günstige & Kostenlose SEO-Tools",
      h1: "7 Beste Ahrefs Alternativen (2026): Günstige & Kostenlose SEO-Tools",
      description:
        "Die 7 besten Ahrefs Alternativen 2026 im Vergleich: Keyword-Analyse, Content-Optimierung, kostenlose Einstiegstarife und ehrlicher Preisvergleich.",
    },
    "claude-ai": {
      title:
        "Beste Alternative zu Claude AI (2026): Top KI-Tools im Vergleich",
      h1: "Beste Alternative zu Claude AI (2026): Top KI-Tools & Schreib-Assistenten",
      description:
        "Entdecken Sie die stärkste Alternative zu Claude AI 2026: ChatGPT, Google Gemini, Mistral & Perplexity im Vergleich zu Preisen, Gratis-Tarifen und Qualität.",
    },
    "clay-ai": {
      title:
        "6 Beste Clay.com Alternativen (2026) für B2B-Datenanreicherung & Outbound",
      h1: "6 Beste Clay.com Alternativen (2026) für B2B-Datenanreicherung & Outbound",
      description:
        "Vergleichen Sie die 6 besten Clay.com Alternativen 2026 für B2B-Lead-Enrichment, Vertriebsautomatisierung, Preise und kostenlose Testphasen.",
    },
  },
  es: {
    "apollo-io": {
      title:
        "7 Mejores Alternativas a Apollo.io (2026): Herramientas B2B Gratis y de Pago",
      h1: "7 Mejores Alternativas a Apollo.io (2026): Herramientas B2B Gratis y de Pago",
      description:
        "Compara las 7 mejores alternativas a Apollo.io en 2026 para bases de datos B2B, prospección outbound, enriquecimiento, planes gratis y precios.",
    },
    "ahrefs-ai": {
      title:
        "7 Mejores Alternativas a Ahrefs (2026): Herramientas SEO Gratis y Económicas",
      h1: "7 Mejores Alternativas a Ahrefs (2026): Herramientas SEO Gratis y Económicas",
      description:
        "Descubre las 7 mejores alternativas a Ahrefs en 2026: análisis de palabras clave, SEO con IA, planes gratuitos y comparativa de tarifas.",
    },
    "claude-ai": {
      title:
        "Mejores Alternativas a Claude AI (2026): Modelos IA Gratis y de Pago",
      h1: "Mejores Alternativas a Claude AI (2026): Modelos IA Gratis y de Pago",
      description:
        "Compara las mejores alternativas a Claude AI en 2026 incluyendo ChatGPT, Gemini, Perplexity y Mistral con precios, planes gratuitos y valoraciones.",
    },
  },
};

const REVIEW_OVERRIDES: Partial<Record<Locale, Record<string, PageSeoCopy>>> = {
  en: {
    make: {
      title:
        "Make.com Review (2026): Honest Pricing, Pros, Cons & Automation Verdict",
      h1: "Make.com Review (2026): Honest Pricing, Pros, Cons & Automation Verdict",
      description:
        "Honest Make.com review for 2026 (4.7/5): visual workflow automation builder, $9/mo operation pricing, free plan limits, pros, cons, and Zapier verdict.",
    },
    "framer-ai": {
      title:
        "Framer AI Review (2026): Pricing, Website Builder Features & Verdict",
      h1: "Framer AI Review (2026): Pricing, Website Builder Features & Verdict",
      description:
        "In-depth Framer AI review for 2026 (4.6/5): AI website generation, responsive CMS design, $10/mo pricing plans, free tier limits, pros, and cons.",
    },
    "apollo-io": {
      title:
        "Apollo.io Review (2026): B2B Database Accuracy, Pricing & Pros/Cons",
      h1: "Apollo.io Review (2026): B2B Database Accuracy, Pricing & Pros/Cons",
      description:
        "Independent Apollo.io review for 2026 (4.6/5): B2B contact accuracy, AI outbound sequences, free plan credits, $49/mo paid tiers, pros, and cons.",
    },
  },
  de: {
    make: {
      title:
        "Make.com Test (2026): Preise, Vor- & Nachteile und Automatisierungs-Fazit",
      h1: "Make.com Test (2026): Preise, Vor- & Nachteile und Automatisierungs-Fazit",
      description:
        "Unabhängiger Make.com Test 2026 (4.7/5): Visuelle Workflow-Automatisierung ab $9/Monat, Gratis-Tarif, Stärken, Schwächen und Vergleich mit Zapier.",
    },
    "framer-ai": {
      title:
        "Framer AI Test (2026): Preise, Website-Builder-Funktionen & Fazit",
      h1: "Framer AI Test (2026): Preise, Website-Builder-Funktionen & Fazit",
      description:
        "Framer AI im Test 2026 (4.6/5): KI-Website-Builder, CMS, Tarife ab $10/Monat, kostenloser Einstieg sowie alle Vor- und Nachteile im Überblick.",
    },
    "apollo-io": {
      title:
        "Apollo.io Test (2026): B2B-Datenqualität, Preise & Vor-/Nachteile",
      h1: "Apollo.io Test (2026): B2B-Datenqualität, Preise & Vor-/Nachteile",
      description:
        "Apollo.io Test 2026 (4.6/5): B2B-Kontaktdatenbank, Outbound-Sequenzen, Gratis-Tarif, Bezahlpläne ab $49/Monat und redaktionelles Fazit.",
    },
  },
  es: {
    make: {
      title:
        "Reseña de Make.com (2026): Precios Reales, Ventajas, Contras y Veredicto",
      h1: "Reseña de Make.com (2026): Precios Reales, Ventajas, Contras y Veredicto",
      description:
        "Análisis completo de Make.com en 2026 (4.7/5): automatización visual desde $9/mes, plan gratuito, pros, contras y comparativa frente a Zapier.",
    },
    "framer-ai": {
      title:
        "Reseña de Framer AI (2026): Precios, Constructor Web y Veredicto",
      h1: "Reseña de Framer AI (2026): Precios, Constructor Web y Veredicto",
      description:
        "Análisis de Framer AI 2026 (4.6/5): creación web con IA, diseño responsive, planes desde $10/mes, versión gratuita, ventajas y limitaciones.",
    },
    "apollo-io": {
      title:
        "Reseña de Apollo.io (2026): Precisión de Datos B2B, Precios y Veredicto",
      h1: "Reseña de Apollo.io (2026): Precisión de Datos B2B, Precios y Veredicto",
      description:
        "Análisis honesto de Apollo.io en 2026 (4.6/5): base de datos B2B, secuencias outbound, plan gratuito, tarifas desde $49/mes, pros y contras.",
    },
  },
};

const BEST_CATEGORY_OVERRIDES: Partial<
  Record<Locale, Partial<Record<BestCategorySlug, PageSeoCopy>>>
> = {
  en: {
    productivity: {
      title:
        "10 Best AI Productivity Tools for Work (2026 Ranked & Compared)",
      h1: "10 Best AI Productivity Tools for Work (2026 Ranked & Compared)",
      description:
        "Compare the 10 best AI productivity tools for work in 2026 — ChatGPT, Perplexity, NotebookLM, n8n, Make, Zapier, and Notion AI ranked by price & score.",
    },
  },
  de: {
    productivity: {
      title:
        "10 Beste KI-Produktivitätstools für die Arbeit (2026 Ranking & Vergleich)",
      h1: "10 Beste KI-Produktivitätstools für die Arbeit (2026 Ranking & Vergleich)",
      description:
        "Die besten KI-Produktivitätstools 2026 im Vergleich: ChatGPT, Perplexity, NotebookLM, n8n, Make & Zapier nach Bewertung, Gratis-Tarif und Preis.",
    },
  },
  es: {
    productivity: {
      title:
        "10 Mejores Herramientas IA de Productividad para el Trabajo (2026)",
      h1: "10 Mejores Herramientas IA de Productividad para el Trabajo (2026)",
      description:
        "Compara las mejores herramientas IA de productividad en 2026 — ChatGPT, Perplexity, NotebookLM, n8n, Make y Zapier ordenadas por precio y valoración.",
    },
  },
  fr: {
    productivity: {
      title:
        "10 Meilleurs Outils IA de Productivité au Travail (Classement 2026)",
      h1: "10 Meilleurs Outils IA de Productivité au Travail (Classement 2026)",
      description:
        "Comparez les meilleurs outils IA de productivité en 2026 — ChatGPT, Perplexity, NotebookLM, n8n, Make et Zapier classés par note et tarif.",
    },
  },
};

export function getCompareSeo(
  tool1: Tool,
  tool2: Tool,
  locale: Locale
): PageSeoCopy {
  const canonicalSlug = getComparisonSlug(tool1.slug, tool2.slug);
  const exactOverride = getExactSeoOverride(
    localizeHref(locale, `/compare/${canonicalSlug}`)
  );
  if (exactOverride) {
    return {
      title: exactOverride.title,
      h1: exactOverride.title,
      description: exactOverride.description,
    };
  }

  const override = COMPARE_OVERRIDES[locale]?.[canonicalSlug];
  if (override) return override;

  const priceDelta = analyzePriceDelta(tool1, tool2, locale);
  const r1 = formatFiveStarRating(tool1.rating);
  const r2 = formatFiveStarRating(tool2.rating);
  const p1 = formatLocalizedPrice(tool1.startingPrice, locale);
  const p2 = formatLocalizedPrice(tool2.startingPrice, locale);

  if (locale === "de") {
    return {
      title: `${tool1.name} vs ${tool2.name} (2026): Preise, Funktionen & Test-Fazit`,
      h1: `${tool1.name} vs ${tool2.name} (2026): Preise, Funktionen & Vergleich`,
      description: `${priceDelta.headline}. ${tool1.name} (${r1}/5, ab ${p1}) vs ${tool2.name} (${r2}/5, ab ${p2}): direkter Funktionsvergleich, Gratis-Tarife und 2026-Testsieger.`,
    };
  }

  if (locale === "es") {
    return {
      title: `${tool1.name} vs ${tool2.name} (2026): Precios, Funciones y Veredicto`,
      h1: `${tool1.name} vs ${tool2.name} (2026): Precios, Funciones y Comparativa`,
      description: `${priceDelta.headline}. ${tool1.name} (${r1}/5, ${p1}) vs ${tool2.name} (${r2}/5, ${p2}): diferencias clave, planes gratuitos y cuál elegir en 2026.`,
    };
  }

  if (locale === "fr") {
    return {
      title: `${tool1.name} vs ${tool2.name} (2026) : Prix, Fonctions et Verdict`,
      h1: `${tool1.name} vs ${tool2.name} (2026) : Prix, Fonctions et Comparatif`,
      description: `${priceDelta.headline}. ${tool1.name} (${r1}/5, dès ${p1}) vs ${tool2.name} (${r2}/5, dès ${p2}) : tableau comparatif, offres gratuites et gagnant 2026.`,
    };
  }

  return {
    title: `${tool1.name} vs ${tool2.name} (2026): Pricing, Features & Which Is Better?`,
    h1: `${tool1.name} vs ${tool2.name} (2026): Pricing, Features & Verdict`,
    description: `${priceDelta.headline}. ${tool1.name} (${r1}/5) vs ${tool2.name} (${r2}/5): side-by-side feature diff, free tiers, pricing plans, and 2026 winner.`,
  };
}

export function getAlternativesSeo(
  tool: Tool,
  alternatives: Tool[],
  locale: Locale
): PageSeoCopy {
  const exactOverride = getExactSeoOverride(
    localizeHref(locale, `/alternatives/${tool.slug}`)
  );
  if (exactOverride) {
    return {
      title: exactOverride.title,
      h1: exactOverride.title,
      description: exactOverride.description,
    };
  }

  const override = ALTERNATIVES_OVERRIDES[locale]?.[tool.slug];
  if (override) return override;

  const t = getTranslations(locale);
  const count = Math.min(alternatives.length, 7);
  const topNames = alternatives
    .slice(0, 3)
    .map((alt) => alt.name)
    .join(", ");
  const catLabel = t.categories[tool.category];
  const price = formatLocalizedPrice(tool.startingPrice, locale);

  if (locale === "de") {
    return {
      title: `${count} Beste ${tool.name} Alternativen (2026): Kostenlose & Pro Tools`,
      h1: `${count} Beste ${tool.name} Alternativen (2026): Top ${catLabel}-Tools im Vergleich`,
      description: `Suchen Sie eine ${tool.name} Alternative? Vergleichen Sie die ${count} besten ${tool.name} Alternativen 2026 wie ${topNames} nach Preis, Gratis-Tarif & Testnote.`,
    };
  }

  if (locale === "es") {
    return {
      title: `${count} Mejores Alternativas a ${tool.name} (2026): Opciones Gratis y de Pago`,
      h1: `${count} Mejores Alternativas a ${tool.name} (2026): Comparativa y Precios`,
      description: `Compara las ${count} mejores alternativas a ${tool.name} (${price}) en 2026, incluyendo ${topNames}. Precios, planes gratuitos, valoraciones y veredicto.`,
    };
  }

  if (locale === "fr") {
    return {
      title: `${count} Meilleures Alternatives à ${tool.name} (2026) : Gratuites et Pro`,
      h1: `${count} Meilleures Alternatives à ${tool.name} (2026) : Comparatif et Prix`,
      description: `Comparez les ${count} meilleures alternatives à ${tool.name} (${price}) en 2026 dont ${topNames} : tarifs, offres gratuites, notes et points forts.`,
    };
  }

  return {
    title: `${count} Best ${tool.name} Alternatives (2026): Free & Paid ${catLabel} Tools`,
    h1: `${count} Best ${tool.name} Alternatives (2026): Free & Paid Competitors`,
    description: `Compare the ${count} best ${tool.name} alternatives in 2026 including ${topNames}. Side-by-side pricing, free tiers, ratings, and best-fit verdict.`,
  };
}

export function getReviewSeo(tool: Tool, locale: Locale): PageSeoCopy {
  const exactOverride = getExactSeoOverride(
    localizeHref(locale, `/review/${tool.slug}`)
  );
  if (exactOverride) {
    return {
      title: exactOverride.title,
      h1: exactOverride.title,
      description: exactOverride.description,
    };
  }

  const override = REVIEW_OVERRIDES[locale]?.[tool.slug];
  if (override) return override;

  const t = getTranslations(locale);
  const score5 = formatFiveStarRating(tool.rating);
  const price = formatLocalizedPrice(tool.startingPrice, locale);
  const model = getLocalizedPricingModel(tool.pricingModel, locale);
  const catLabel = t.categories[tool.category];

  if (locale === "de") {
    return {
      title: `${tool.name} Test (2026): Preise, Vor- & Nachteile und Fazit`,
      h1: `${tool.name} Test (2026): Preise, Funktionen & Redaktions-Fazit`,
      description: `${tool.name} im Test 2026 (${score5}/5): ${catLabel}-Tool (${model}, ab ${price}). Alle Tarife, Gratis-Version, Vor- und Nachteile sowie beste Alternativen.`,
    };
  }

  if (locale === "es") {
    return {
      title: `Reseña de ${tool.name} (2026): Precios, Ventajas, Contras y Veredicto`,
      h1: `Reseña de ${tool.name} (2026): Precios, Funciones y Veredicto`,
      description: `Análisis de ${tool.name} en 2026 (${score5}/5): herramienta de ${catLabel} (${model}, desde ${price}). Planes, versión gratuita, pros, contras y rivales.`,
    };
  }

  if (locale === "fr") {
    return {
      title: `Avis ${tool.name} (2026) : Prix, Points Forts, Limites et Verdict`,
      h1: `Avis ${tool.name} (2026) : Tarifs, Fonctions et Verdict Complet`,
      description: `Test complet de ${tool.name} en 2026 (${score5}/5) : outil ${catLabel} (${model}, dès ${price}). Formules, offre gratuite, avantages, limites et alternatives.`,
    };
  }

  return {
    title: `${tool.name} Review (2026): Honest Pricing, Pros, Cons & Verdict`,
    h1: `${tool.name} Review (2026): Pricing, Pros, Cons & Verdict`,
    description: `${tool.name} review for 2026 (${score5}/5, starts at ${price}): ${tool.shortDescription}`,
  };
}

export function getBestCategorySeo(
  slug: BestCategorySlug,
  tools: Tool[],
  locale: Locale
): PageSeoCopy {
  const exactOverride = getExactSeoOverride(
    localizeHref(locale, `/best/${slug}`)
  );
  if (exactOverride) {
    return {
      title: exactOverride.title,
      h1: exactOverride.title,
      description: exactOverride.description,
    };
  }

  const override = BEST_CATEGORY_OVERRIDES[locale]?.[slug];
  if (override) return override;

  const label = getBestCategoryLabel(slug, locale);
  const defaultTitle = getBestCategoryTitle(slug, locale);
  const topThree = tools
    .slice(0, 3)
    .map((tool) => tool.name)
    .join(", ");

  if (locale === "de") {
    return {
      title: defaultTitle,
      h1: defaultTitle,
      description: `Vergleichen Sie die ${tools.length} besten ${label} KI-Tools 2026 inkl. ${topThree}: Bewertungen, Preise, Gratis-Tarife und Testsieger.`,
    };
  }

  if (locale === "es") {
    return {
      title: defaultTitle,
      h1: defaultTitle,
      description: `Compara las ${tools.length} mejores herramientas IA de ${label} en 2026 incluyendo ${topThree}: valoraciones, precios, planes gratis y veredicto.`,
    };
  }

  if (locale === "fr") {
    return {
      title: defaultTitle,
      h1: defaultTitle,
      description: `Comparez les ${tools.length} meilleurs outils IA de ${label} en 2026 dont ${topThree} : notes éditoriales, tarifs, versions gratuites et verdict.`,
    };
  }

  return {
    title: defaultTitle,
    h1: defaultTitle,
    description: `Compare the ${tools.length} best ${label} AI tools in 2026 including ${topThree}. Ranked by independent score, pricing tiers, free plans, and best use cases.`,
  };
}
