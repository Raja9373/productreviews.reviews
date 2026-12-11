import { getTranslations, type Locale } from "@/lib/i18n";
import type { PricingModel, Tool, ToolCategory } from "@/lib/tools";

export interface FreeTierProfile {
  hasFreePlan: boolean;
  hasFreeTrial: boolean;
  freePlanName: string | null;
}

export interface PriceDeltaAnalysis {
  price1Monthly: number;
  price2Monthly: number;
  monthlyDelta: number;
  annualDelta: number;
  percentSavings: number;
  cheaperTool: Tool | null;
  pricierTool: Tool | null;
  free1: FreeTierProfile;
  free2: FreeTierProfile;
  headline: string;
  savingsBadge: string;
  freeTierContrast: string;
  annualComparisonNote: string;
}

export interface FeatureDiffRow {
  id: string;
  kind: "shared" | "uniqueA" | "uniqueB";
  topic: string;
  toolAValue: string | null;
  toolBValue: string | null;
}

export interface FeatureDiffAnalysis {
  sharedCount: number;
  uniqueACount: number;
  uniqueBCount: number;
  uniqueAFeatures: string[];
  uniqueBFeatures: string[];
  rows: FeatureDiffRow[];
}

export interface ChooseBlock {
  tool: Tool;
  reasons: string[];
}

export interface ComparisonFaqItem {
  question: string;
  answer: string;
}

export interface ComparisonAnalysis {
  priceDelta: PriceDeltaAnalysis;
  featureDiff: FeatureDiffAnalysis;
  chooseTool1: ChooseBlock;
  chooseTool2: ChooseBlock;
  faqs: ComparisonFaqItem[];
  narrativeVerdictParagraphs: [string, string];
}

const FEATURE_STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "auto",
  "automated",
  "based",
  "built",
  "by",
  "for",
  "from",
  "full",
  "in",
  "integrated",
  "into",
  "live",
  "mode",
  "multi",
  "native",
  "of",
  "on",
  "or",
  "real",
  "smart",
  "the",
  "time",
  "to",
  "tool",
  "tools",
  "using",
  "via",
  "with",
  "your",
  "ai",
]);

const DOMAIN_TOPICS: ReadonlyArray<{ label: Record<Locale, string>; patterns: RegExp[] }> = [
  {
    label: {
      en: "Web Search & Citations",
      es: "Búsqueda web y citas",
      de: "Websuche & Quellenangaben",
      fr: "Recherche web et citations",
    },
    patterns: [/\bsearch\b/i, /\bcited\b/i, /\bcitation/i, /\bsource/i, /\bresearch\b/i],
  },
  {
    label: {
      en: "Code & Developer Workflow",
      es: "Código y flujo técnico",
      de: "Code & Entwickler-Workflow",
      fr: "Code et flux développeur",
    },
    patterns: [/\bcode\b/i, /\bcoding\b/i, /\bide\b/i, /\bcli\b/i, /\bterminal\b/i, /\bgit/i, /\brepo/i, /\brefactor/i],
  },
  {
    label: {
      en: "Team Collaboration",
      es: "Colaboración en equipo",
      de: "Team-Zusammenarbeit",
      fr: "Collaboration d'équipe",
    },
    patterns: [/\bteam/i, /\bcollaborat/i, /\bworkspace/i, /\bshare/i, /\bseat/i, /\bpermission/i],
  },
  {
    label: {
      en: "Voice, Audio & Speech",
      es: "Voz y audio",
      de: "Sprache & Audio",
      fr: "Voix et audio",
    },
    patterns: [/\bvoice/i, /\baudio\b/i, /\bspeech\b/i, /\bdubbing\b/i, /\bclone/i, /\bmusic\b/i],
  },
  {
    label: {
      en: "Video Generation & Editing",
      es: "Generación y edición de vídeo",
      de: "Videogenerierung & Schnitt",
      fr: "Génération et montage vidéo",
    },
    patterns: [/\bvideo\b/i, /\bavatar/i, /\bcamera\b/i, /\btimeline\b/i, /\bcaption/i, /\bclip/i],
  },
  {
    label: {
      en: "Visual Design & Canvas",
      es: "Diseño visual y lienzo",
      de: "Visuelles Design & Canvas",
      fr: "Design visuel et canevas",
    },
    patterns: [/\bimage/i, /\bcanvas\b/i, /\bdesign\b/i, /\bvector/i, /\bbrand\b/i, /\btemplate/i],
  },
  {
    label: {
      en: "Automation & Integrations",
      es: "Automatización e integraciones",
      de: "Automatisierung & Integrationen",
      fr: "Automatisation et intégrations",
    },
    patterns: [/\bworkflow/i, /\bintegrat/i, /\bapi\b/i, /\bwebhook/i, /\bcrm\b/i, /\bautomat/i, /\bagent/i],
  },
  {
    label: {
      en: "SEO & Content Analytics",
      es: "SEO y analítica de contenido",
      de: "SEO & Content-Analyse",
      fr: "SEO et analyse de contenu",
    },
    patterns: [/\bseo\b/i, /\bserp\b/i, /\bkeyword/i, /\baudit\b/i, /\bscore\b/i, /\banalytic/i],
  },
  {
    label: {
      en: "Document & File Analysis",
      es: "Análisis de documentos",
      de: "Dokumenten- & Dateianalyse",
      fr: "Analyse de documents",
    },
    patterns: [/\bpdf\b/i, /\bfile/i, /\bdocument/i, /\bspreadsheet/i, /\bupload/i, /\bcontext\b/i],
  },
];

export function parseMonthlyPrice(priceStr: string): number {
  const match = priceStr.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  if (!match) return 0;
  const parsed = Number.parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatUsd(amount: number): string {
  const rounded = Number(amount.toFixed(2));
  if (Number.isInteger(rounded)) {
    return `$${rounded}`;
  }
  return `$${rounded.toFixed(2)}`;
}

export function analyzeFreeTier(tool: Tool): FreeTierProfile {
  const freePlan = tool.pricingPlans.find(
    (plan) =>
      /^\$0(?:\/|\s|$)/i.test(plan.price.trim()) ||
      /\bfree\b/i.test(plan.planName)
  );
  const hasFreePlan =
    tool.pricingModel === "Free" ||
    tool.pricingModel === "Freemium" ||
    Boolean(freePlan);
  const hasFreeTrial =
    tool.pricingModel === "Free Trial" ||
    tool.pricingPlans.some((plan) => /\btrial\b/i.test(plan.planName));

  return {
    hasFreePlan,
    hasFreeTrial,
    freePlanName: freePlan ? freePlan.planName : null,
  };
}

function getFeatureTokens(feature: string): Set<string> {
  const words = feature
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !FEATURE_STOPWORDS.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
  return new Set(words);
}

function detectTopicLabel(feature: string, locale: Locale): string | null {
  for (const topic of DOMAIN_TOPICS) {
    if (topic.patterns.some((pattern) => pattern.test(feature))) {
      return topic.label[locale];
    }
  }
  return null;
}

function findBestFeatureMatch(
  featureA: string,
  candidatesB: string[],
  usedBIndices: Set<number>,
  locale: Locale
): { index: number; topic: string } | null {
  const tokensA = getFeatureTokens(featureA);
  const topicA = detectTopicLabel(featureA, locale);

  let bestIdx = -1;
  let bestScore = 0;

  for (let i = 0; i < candidatesB.length; i++) {
    if (usedBIndices.has(i)) continue;
    const featureB = candidatesB[i];
    const tokensB = getFeatureTokens(featureB);
    let overlap = 0;
    for (const token of tokensA) {
      if (tokensB.has(token)) overlap++;
    }
    const topicB = detectTopicLabel(featureB, locale);
    const topicMatch = topicA !== null && topicA === topicB;

    const score = overlap + (topicMatch ? 1.5 : 0);
    if ((overlap >= 2 || (topicMatch && overlap >= 1)) && score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  if (bestIdx === -1) return null;
  const fallbackTopic =
    topicA ??
    detectTopicLabel(candidatesB[bestIdx], locale) ??
    (locale === "es"
      ? "Capacidad compartida"
      : locale === "de"
        ? "Gemeinsame Funktion"
        : locale === "fr"
          ? "Capacité partagée"
          : "Shared Capability");

  return { index: bestIdx, topic: fallbackTopic };
}

export function analyzePriceDelta(
  tool1: Tool,
  tool2: Tool,
  locale: Locale
): PriceDeltaAnalysis {
  const price1Monthly = parseMonthlyPrice(tool1.startingPrice);
  const price2Monthly = parseMonthlyPrice(tool2.startingPrice);
  const monthlyDelta = Number(Math.abs(price1Monthly - price2Monthly).toFixed(2));
  const annualDelta = Number((monthlyDelta * 12).toFixed(2));

  const cheaperTool =
    price1Monthly < price2Monthly ? tool1 : price2Monthly < price1Monthly ? tool2 : null;
  const pricierTool =
    price1Monthly < price2Monthly ? tool2 : price2Monthly < price1Monthly ? tool1 : null;
  const maxPrice = Math.max(price1Monthly, price2Monthly);
  const percentSavings =
    cheaperTool && maxPrice > 0 ? Math.round((monthlyDelta / maxPrice) * 100) : 0;

  const free1 = analyzeFreeTier(tool1);
  const free2 = analyzeFreeTier(tool2);

  const deltaStr = formatUsd(monthlyDelta);
  const annualStr = formatUsd(annualDelta);

  let headline = "";
  let savingsBadge = "";
  let annualComparisonNote = "";

  if (cheaperTool && pricierTool) {
    if (locale === "es") {
      headline = `${tool1.startingPrice} vs ${tool2.startingPrice} — ${cheaperTool.name} ahorra ${annualStr}/año`;
      savingsBadge = `${cheaperTool.name} ahorra ${deltaStr}/mes (${percentSavings}% menos)`;
      annualComparisonNote = `${cheaperTool.name} cuesta ${formatUsd(Math.min(price1Monthly, price2Monthly) * 12)}/año en su plan inicial frente a ${formatUsd(Math.max(price1Monthly, price2Monthly) * 12)}/año en ${pricierTool.name}.`;
    } else if (locale === "de") {
      headline = `${tool1.startingPrice} vs ${tool2.startingPrice} — ${cheaperTool.name} spart ${annualStr}/Jahr`;
      savingsBadge = `${cheaperTool.name} spart ${deltaStr}/Monat (${percentSavings}% günstiger)`;
      annualComparisonNote = `${cheaperTool.name} kostet im Einstiegstarif ${formatUsd(Math.min(price1Monthly, price2Monthly) * 12)}/Jahr im Vergleich zu ${formatUsd(Math.max(price1Monthly, price2Monthly) * 12)}/Jahr bei ${pricierTool.name}.`;
    } else if (locale === "fr") {
      headline = `${tool1.startingPrice} vs ${tool2.startingPrice} — ${cheaperTool.name} économise ${annualStr}/an`;
      savingsBadge = `${cheaperTool.name} économise ${deltaStr}/mois (-${percentSavings}%)`;
      annualComparisonNote = `${cheaperTool.name} coûte ${formatUsd(Math.min(price1Monthly, price2Monthly) * 12)}/an au tarif de départ contre ${formatUsd(Math.max(price1Monthly, price2Monthly) * 12)}/an pour ${pricierTool.name}.`;
    } else {
      headline = `${tool1.startingPrice} vs ${tool2.startingPrice} — ${cheaperTool.name} saves ${annualStr}/year`;
      savingsBadge = `${cheaperTool.name} saves ${deltaStr}/mo (${percentSavings}% less)`;
      annualComparisonNote = `${cheaperTool.name} totals ${formatUsd(Math.min(price1Monthly, price2Monthly) * 12)}/year on its entry tier versus ${formatUsd(Math.max(price1Monthly, price2Monthly) * 12)}/year for ${pricierTool.name}.`;
    }
  } else {
    const annualSame = formatUsd(price1Monthly * 12);
    if (locale === "es") {
      headline = `Mismo precio inicial: ${tool1.startingPrice} (${annualSame}/año) en ambas`;
      savingsBadge = `Paridad de precio inicial (${tool1.startingPrice})`;
      annualComparisonNote = `Ambas plataformas parten de ${annualSame}/año; la diferencia real depende de sus ${tool1.pricingPlans.length} vs ${tool2.pricingPlans.length} planes y límites de uso.`;
    } else if (locale === "de") {
      headline = `Identischer Einstiegspreis: ${tool1.startingPrice} (${annualSame}/Jahr)`;
      savingsBadge = `Preisparität beim Einstieg (${tool1.startingPrice})`;
      annualComparisonNote = `Beide Plattformen starten bei ${annualSame}/Jahr; der Wertunterschied liegt in den ${tool1.pricingPlans.length} vs ${tool2.pricingPlans.length} Tarifstufen.`;
    } else if (locale === "fr") {
      headline = `Prix d'entrée identique : ${tool1.startingPrice} (${annualSame}/an)`;
      savingsBadge = `Parité tarifaire au départ (${tool1.startingPrice})`;
      annualComparisonNote = `Les deux plateformes démarrent à ${annualSame}/an ; l'écart dépend des ${tool1.pricingPlans.length} vs ${tool2.pricingPlans.length} formules proposées.`;
    } else {
      headline = `Identical starting price: ${tool1.startingPrice} (${annualSame}/year) for both`;
      savingsBadge = `Entry Price Parity (${tool1.startingPrice})`;
      annualComparisonNote = `Both platforms start at ${annualSame}/year; total cost differences come down to their ${tool1.pricingPlans.length} vs ${tool2.pricingPlans.length} tier caps and team seats.`;
    }
  }

  let freeTierContrast = "";
  if (free1.hasFreePlan && free2.hasFreePlan) {
    if (locale === "es") {
      freeTierContrast = `Ambas incluyen acceso gratuito permanente (${tool1.name}: ${tool1.pricingModel}; ${tool2.name}: ${tool2.pricingModel}) antes de pasar a planes de pago.`;
    } else if (locale === "de") {
      freeTierContrast = `Beide bieten einen dauerhaft kostenlosen Einstieg (${tool1.name}: ${tool1.pricingModel}; ${tool2.name}: ${tool2.pricingModel}) vor dem Upgrade auf Bezahltarife.`;
    } else if (locale === "fr") {
      freeTierContrast = `Les deux proposent un accès gratuit permanent (${tool1.name} : ${tool1.pricingModel} ; ${tool2.name} : ${tool2.pricingModel}) avant de passer au forfait payant.`;
    } else {
      freeTierContrast = `Both offer a permanent free entry option (${tool1.name}: ${tool1.pricingModel}; ${tool2.name}: ${tool2.pricingModel}) before upgrading to paid plans.`;
    }
  } else if (free1.hasFreePlan !== free2.hasFreePlan) {
    const freeTool = free1.hasFreePlan ? tool1 : tool2;
    const paidTool = free1.hasFreePlan ? tool2 : tool1;
    const paidFreeProfile = free1.hasFreePlan ? free2 : free1;
    if (locale === "es") {
      freeTierContrast = `${freeTool.name} ofrece plan gratuito permanente ($0/mo), mientras que ${paidTool.name} requiere suscripción desde ${paidTool.startingPrice}${paidFreeProfile.hasFreeTrial ? " (con prueba gratuita)" : ""}.`;
    } else if (locale === "de") {
      freeTierContrast = `${freeTool.name} bietet einen dauerhaft kostenlosen Tarif ($0/mo), während ${paidTool.name} ab ${paidTool.startingPrice} startet${paidFreeProfile.hasFreeTrial ? " (mit Testphase)" : ""}.`;
    } else if (locale === "fr") {
      freeTierContrast = `${freeTool.name} propose une offre gratuite permanente ($0/mo), alors que ${paidTool.name} démarre sur abonnement à ${paidTool.startingPrice}${paidFreeProfile.hasFreeTrial ? " (essai gratuit inclus)" : ""}.`;
    } else {
      freeTierContrast = `${freeTool.name} includes a permanent free tier ($0/mo), whereas ${paidTool.name} requires a paid plan starting at ${paidTool.startingPrice}${paidFreeProfile.hasFreeTrial ? " (free trial available)" : ""}.`;
    }
  } else {
    if (locale === "es") {
      freeTierContrast = `Ninguna ofrece plan gratuito permanente: ${tool1.name} inicia en ${tool1.startingPrice} (${tool1.pricingModel}) y ${tool2.name} en ${tool2.startingPrice} (${tool2.pricingModel}).`;
    } else if (locale === "de") {
      freeTierContrast = `Keine der beiden Plattformen bietet einen dauerhaften Free-Tarif: ${tool1.name} startet bei ${tool1.startingPrice} (${tool1.pricingModel}) und ${tool2.name} bei ${tool2.startingPrice} (${tool2.pricingModel}).`;
    } else if (locale === "fr") {
      freeTierContrast = `Aucune ne propose de forfait gratuit permanent : ${tool1.name} démarre à ${tool1.startingPrice} (${tool1.pricingModel}) et ${tool2.name} à ${tool2.startingPrice} (${tool2.pricingModel}).`;
    } else {
      freeTierContrast = `Neither offers a permanent free plan: ${tool1.name} starts at ${tool1.startingPrice} (${tool1.pricingModel}) and ${tool2.name} starts at ${tool2.startingPrice} (${tool2.pricingModel}).`;
    }
  }

  return {
    price1Monthly,
    price2Monthly,
    monthlyDelta,
    annualDelta,
    percentSavings,
    cheaperTool,
    pricierTool,
    free1,
    free2,
    headline,
    savingsBadge,
    freeTierContrast,
    annualComparisonNote,
  };
}

export function buildFeatureDiff(
  tool1: Tool,
  tool2: Tool,
  locale: Locale
): FeatureDiffAnalysis {
  const usedB = new Set<number>();
  const sharedRows: FeatureDiffRow[] = [];
  const uniqueAFeatures: string[] = [];

  tool1.keyFeatures.forEach((featA, idxA) => {
    const match = findBestFeatureMatch(featA, tool2.keyFeatures, usedB, locale);
    if (match) {
      usedB.add(match.index);
      sharedRows.push({
        id: `shared-${idxA}-${match.index}`,
        kind: "shared",
        topic: match.topic,
        toolAValue: featA,
        toolBValue: tool2.keyFeatures[match.index],
      });
    } else {
      uniqueAFeatures.push(featA);
    }
  });

  const uniqueBFeatures: string[] = [];
  tool2.keyFeatures.forEach((featB, idxB) => {
    if (!usedB.has(idxB)) {
      uniqueBFeatures.push(featB);
    }
  });

  const uniqueLabelA =
    locale === "es"
      ? `Exclusivo de ${tool1.name}`
      : locale === "de"
        ? `Exklusiv bei ${tool1.name}`
        : locale === "fr"
          ? `Exclusif à ${tool1.name}`
          : `Unique to ${tool1.name}`;

  const uniqueLabelB =
    locale === "es"
      ? `Exclusivo de ${tool2.name}`
      : locale === "de"
        ? `Exklusiv bei ${tool2.name}`
        : locale === "fr"
          ? `Exclusif à ${tool2.name}`
          : `Unique to ${tool2.name}`;

  const uniqueARows: FeatureDiffRow[] = uniqueAFeatures.map((feat, idx) => ({
    id: `unique-a-${idx}`,
    kind: "uniqueA",
    topic: detectTopicLabel(feat, locale) ?? uniqueLabelA,
    toolAValue: feat,
    toolBValue: null,
  }));

  const uniqueBRows: FeatureDiffRow[] = uniqueBFeatures.map((feat, idx) => ({
    id: `unique-b-${idx}`,
    kind: "uniqueB",
    topic: detectTopicLabel(feat, locale) ?? uniqueLabelB,
    toolAValue: null,
    toolBValue: feat,
  }));

  return {
    sharedCount: sharedRows.length,
    uniqueACount: uniqueAFeatures.length,
    uniqueBCount: uniqueBFeatures.length,
    uniqueAFeatures,
    uniqueBFeatures,
    rows: [...sharedRows, ...uniqueARows, ...uniqueBRows],
  };
}

function buildChooseReasons(
  tool: Tool,
  other: Tool,
  priceDelta: PriceDeltaAnalysis,
  freeSelf: FreeTierProfile,
  freeOther: FreeTierProfile,
  uniqueFeatures: string[],
  locale: Locale
): string[] {
  const reasons: string[] = [];
  const planNames = tool.pricingPlans.map((p) => p.planName).join(", ");
  const isCheaper = priceDelta.cheaperTool?.slug === tool.slug;
  const ratingDiff = Number((tool.rating - other.rating).toFixed(1));
  const standoutFeature = uniqueFeatures[0] ?? tool.keyFeatures[0];
  const secondaryFeature = uniqueFeatures[1] ?? tool.keyFeatures[1];

  // 1. Target audience & use-case fit
  reasons.push(tool.bestFor);

  // 2. Pricing, annual savings, or free-tier advantage
  if (isCheaper) {
    if (locale === "es") {
      reasons.push(
        `Buscas menor coste de entrada: parte en ${tool.startingPrice} frente a ${other.startingPrice}, ahorrando ${formatUsd(priceDelta.monthlyDelta)}/mes (${formatUsd(priceDelta.annualDelta)}/año).`
      );
    } else if (locale === "de") {
      reasons.push(
        `Du suchst den günstigeren Einstieg: ${tool.startingPrice} statt ${other.startingPrice} spart ${formatUsd(priceDelta.monthlyDelta)}/Monat (${formatUsd(priceDelta.annualDelta)}/Jahr).`
      );
    } else if (locale === "fr") {
      reasons.push(
        `Vous visez un coût d'entrée réduit : ${tool.startingPrice} contre ${other.startingPrice} permet d'économiser ${formatUsd(priceDelta.monthlyDelta)}/mois (${formatUsd(priceDelta.annualDelta)}/an).`
      );
    } else {
      reasons.push(
        `You want lower entry pricing — starts at ${tool.startingPrice} vs ${other.startingPrice}, saving ${formatUsd(priceDelta.monthlyDelta)}/mo (${formatUsd(priceDelta.annualDelta)}/year).`
      );
    }
  } else if (freeSelf.hasFreePlan && !freeOther.hasFreePlan) {
    if (locale === "es") {
      reasons.push(
        `Necesitas un plan gratuito permanente ($0/mes) para probar flujos reales antes de pagar ${other.startingPrice} en ${other.name}.`
      );
    } else if (locale === "de") {
      reasons.push(
        `Du brauchst einen dauerhaft kostenlosen Tarif ($0/Monat), bevor du dich auf ${other.startingPrice} bei ${other.name} festlegst.`
      );
    } else if (locale === "fr") {
      reasons.push(
        `Vous voulez un forfait gratuit permanent ($0/mois) pour valider vos cas d'usage avant de payer ${other.startingPrice} chez ${other.name}.`
      );
    } else {
      reasons.push(
        `You need a permanent $0/mo free tier (${freeSelf.freePlanName ?? tool.pricingModel}) to test workflows before paying ${other.startingPrice} on ${other.name}.`
      );
    }
  } else if (ratingDiff > 0) {
    if (locale === "es") {
      reasons.push(
        `Priorizas la máxima puntuación editorial (${tool.rating.toFixed(1)}/10, +${ratingDiff.toFixed(1)} sobre ${other.name}) con ${tool.pricingPlans.length} planes (${planNames}).`
      );
    } else if (locale === "de") {
      reasons.push(
        `Du legst Wert auf die höhere Testwertung (${tool.rating.toFixed(1)}/10, +${ratingDiff.toFixed(1)} vor ${other.name}) über ${tool.pricingPlans.length} Tarife (${planNames}).`
      );
    } else if (locale === "fr") {
      reasons.push(
        `Vous privilégiez la meilleure note éditoriale (${tool.rating.toFixed(1)}/10, +${ratingDiff.toFixed(1)} face à ${other.name}) sur ${tool.pricingPlans.length} formules (${planNames}).`
      );
    } else {
      reasons.push(
        `You prioritize top editorial quality (${tool.rating.toFixed(1)}/10, +${ratingDiff.toFixed(1)} ahead of ${other.name}) with ${tool.pricingPlans.length} plans (${planNames}).`
      );
    }
  } else {
    if (locale === "es") {
      reasons.push(
        `Prefieres su estructura ${tool.pricingModel} desde ${tool.startingPrice} con ${tool.pricingPlans.length} niveles (${planNames}).`
      );
    } else if (locale === "de") {
      reasons.push(
        `Du bevorzugst das ${tool.pricingModel}-Modell ab ${tool.startingPrice} mit ${tool.pricingPlans.length} Stufen (${planNames}).`
      );
    } else if (locale === "fr") {
      reasons.push(
        `Vous préférez son modèle ${tool.pricingModel} dès ${tool.startingPrice} réparti en ${tool.pricingPlans.length} formules (${planNames}).`
      );
    } else {
      reasons.push(
        `You prefer its ${tool.pricingModel} pricing structure starting at ${tool.startingPrice} across ${tool.pricingPlans.length} plans (${planNames}).`
      );
    }
  }

  // 3. Unique standout capability
  if (standoutFeature) {
    if (locale === "es") {
      reasons.push(
        `Necesitas capacidades diferenciadoras de ${tool.name}: ${standoutFeature}${secondaryFeature ? ` y ${secondaryFeature}` : ""}.`
      );
    } else if (locale === "de") {
      reasons.push(
        `Du benötigst spezifische ${tool.name}-Funktionen wie: ${standoutFeature}${secondaryFeature ? ` sowie ${secondaryFeature}` : ""}.`
      );
    } else if (locale === "fr") {
      reasons.push(
        `Vous avez besoin des atouts propres à ${tool.name} : ${standoutFeature}${secondaryFeature ? ` et ${secondaryFeature}` : ""}.`
      );
    } else {
      reasons.push(
        `You specifically need ${tool.name}'s distinct capability: ${standoutFeature}${secondaryFeature ? ` plus ${secondaryFeature}` : ""}.`
      );
    }
  }

  // 4. Verified top pro
  if (tool.pros[0]) {
    reasons.push(tool.pros[0]);
  }

  return reasons;
}

export const LOCALIZED_PRICING_MODEL: Record<Locale, Record<PricingModel, string>> = {
  en: {
    Freemium: "Freemium",
    Paid: "Paid",
    "Free Trial": "Free Trial",
    Free: "Free",
  },
  es: {
    Freemium: "Freemium",
    Paid: "De pago",
    "Free Trial": "Prueba gratuita",
    Free: "Gratis",
  },
  de: {
    Freemium: "Freemium",
    Paid: "Kostenpflichtig",
    "Free Trial": "Kostenlose Testphase",
    Free: "Kostenlos",
  },
  fr: {
    Freemium: "Freemium",
    Paid: "Payant",
    "Free Trial": "Essai gratuit",
    Free: "Gratuit",
  },
};

export const CATEGORY_WORKFLOW_USECASE: Record<Locale, Record<ToolCategory, string>> = {
  en: {
    "AI Writing": "long-form content drafting, tone consistency, and SEO copy workflows",
    Video: "AI video generation, presenter avatars, and automated editing pipelines",
    Audio: "neural voice synthesis, multilingual dubbing, and studio audio production",
    Design: "visual asset generation, brand systems, and rapid interface prototyping",
    Coding: "AI code generation, multi-file refactoring, and developer velocity",
    Productivity: "knowledge organization, workflow automation, and team execution",
    Marketing: "campaign execution, conversion analytics, and scalable growth operations",
  },
  es: {
    "AI Writing": "redacción de contenido extenso, control de tono editorial y flujos SEO",
    Video: "generación de vídeo con IA, avatares y edición automatizada",
    Audio: "síntesis de voz neuronal, doblaje multilingüe y producción de audio profesional",
    Design: "creación visual, sistemas de marca y prototipado rápido",
    Coding: "generación de código asistida por IA, refactorización multiarchivo y flujo técnico",
    Productivity: "organización del conocimiento, automatización de tareas y agilidad operativa",
    Marketing: "optimización de campañas, analítica de conversión y flujos de crecimiento",
  },
  de: {
    "AI Writing": "Langtext-Erstellung, redaktionelle Tonsteuerung und SEO-Workflows",
    Video: "KI-Videogenerierung, Avatar-Produktion und automatisierte Schnittprozesse",
    Audio: "neuronale Sprachsynthese, mehrsprachiges Dubbing und Studio-Audioproduktion",
    Design: "visuelle Asset-Erstellung, Marken-Layouts und schnelles Prototyping",
    Coding: "KI-Code-Generierung, Multi-File-Refactoring und Entwickler-Produktivität",
    Productivity: "Wissensorganisation, Aufgabenautomatisierung und Team-Effizienz",
    Marketing: "Kampagnensteuerung, Conversion-Analyse und skalierbare Wachstumsprozesse",
  },
  fr: {
    "AI Writing": "rédaction de contenus longs, maîtrise du ton éditorial et flux SEO",
    Video: "génération vidéo par IA, avatars présentateurs et montage automatisé",
    Audio: "synthèse vocale neuronale, doublage multilingue et production audio studio",
    Design: "création visuelle, systèmes de marque et prototypage rapide",
    Coding: "génération de code par IA, refactorisation multi-fichiers et productivité technique",
    Productivity: "organisation des connaissances, automatisation des tâches et coordination d'équipe",
    Marketing: "optimisation de campagnes, analyse de conversion et opérations de croissance",
  },
};

export function formatLocalizedPrice(priceStr: string, locale: Locale): string {
  if (locale === "es") {
    return priceStr
      .replace(/\/member\/mo\b/gi, "/miembro/mes")
      .replace(/\/user\/mo\b/gi, "/usuario/mes")
      .replace(/\/mo\b/gi, "/mes")
      .replace(/\/yr\b/gi, "/año")
      .replace(/\/user\b/gi, "/usuario")
      .replace(/\bCustom\b/gi, "A medida")
      .replace(/\bFree\b/gi, "Gratis");
  }
  if (locale === "de") {
    return priceStr
      .replace(/\/member\/mo\b/gi, "/Mitglied/Monat")
      .replace(/\/user\/mo\b/gi, "/Nutzer/Monat")
      .replace(/\/mo\b/gi, "/Monat")
      .replace(/\/yr\b/gi, "/Jahr")
      .replace(/\/user\b/gi, "/Nutzer")
      .replace(/\bCustom\b/gi, "Individuell")
      .replace(/\bFree\b/gi, "Kostenlos");
  }
  if (locale === "fr") {
    return priceStr
      .replace(/\/member\/mo\b/gi, "/membre/mois")
      .replace(/\/user\/mo\b/gi, "/utilisateur/mois")
      .replace(/\/mo\b/gi, "/mois")
      .replace(/\/yr\b/gi, "/an")
      .replace(/\/user\b/gi, "/utilisateur")
      .replace(/\bCustom\b/gi, "Sur devis")
      .replace(/\bFree\b/gi, "Gratuit");
  }
  return priceStr;
}

export function formatFiveStarRating(ratingOutOf10: number): string {
  return (ratingOutOf10 / 2).toFixed(1);
}

export function getLocalizedPricingModel(model: PricingModel, locale: Locale): string {
  return LOCALIZED_PRICING_MODEL[locale][model];
}

export function detectToolWorkflowTopics(tool: Tool, locale: Locale): string[] {
  const found: string[] = [];
  const corpus = [...tool.keyFeatures, ...tool.pros];
  for (const topic of DOMAIN_TOPICS) {
    if (corpus.some((line) => topic.patterns.some((pat) => pat.test(line)))) {
      const label = topic.label[locale];
      if (!found.includes(label)) {
        found.push(label);
      }
      if (found.length >= 2) break;
    }
  }
  return found;
}

export function getLocalizedUseCase(tool: Tool, locale: Locale): string {
  if (locale === "en") return tool.bestFor;
  const topics = detectToolWorkflowTopics(tool, locale);
  const categoryFlow = CATEGORY_WORKFLOW_USECASE[locale][tool.category];
  if (topics.length > 0) {
    return `${joinTopics(topics, locale, categoryFlow)} (${categoryFlow})`;
  }
  return categoryFlow.charAt(0).toUpperCase() + categoryFlow.slice(1);
}

export function getLocalizedStandoutFeature(tool: Tool, locale: Locale): string {
  if (locale === "en") return tool.keyFeatures[0] ?? tool.tagline;
  const topics = detectToolWorkflowTopics(tool, locale);
  if (topics.length > 0) {
    return joinTopics(topics, locale, CATEGORY_WORKFLOW_USECASE[locale][tool.category]);
  }
  const catFlow = CATEGORY_WORKFLOW_USECASE[locale][tool.category];
  return catFlow.charAt(0).toUpperCase() + catFlow.slice(1);
}

function joinTopics(topics: string[], locale: Locale, fallback: string): string {
  if (topics.length === 0) return fallback;
  if (topics.length === 1) return topics[0];
  const conj =
    locale === "es" ? "y" : locale === "de" ? "und" : locale === "fr" ? "et" : "and";
  return `${topics[0]} ${conj} ${topics[1]}`;
}

function buildComparisonFaqs(
  tool1: Tool,
  tool2: Tool,
  priceDelta: PriceDeltaAnalysis,
  featureDiff: FeatureDiffAnalysis,
  locale: Locale
): ComparisonFaqItem[] {
  const ratingDiff = Number(Math.abs(tool1.rating - tool2.rating).toFixed(1));
  const higherTool =
    tool1.rating > tool2.rating ? tool1 : tool2.rating > tool1.rating ? tool2 : null;
  const lowerTool =
    tool1.rating > tool2.rating ? tool2 : tool2.rating > tool1.rating ? tool1 : null;

  const topUniqueA = featureDiff.uniqueAFeatures.slice(0, 2).join("; ");
  const topUniqueB = featureDiff.uniqueBFeatures.slice(0, 2).join("; ");

  const topics1 = joinTopics(
    detectToolWorkflowTopics(tool1, locale),
    locale,
    CATEGORY_WORKFLOW_USECASE[locale][tool1.category]
  );
  const topics2 = joinTopics(
    detectToolWorkflowTopics(tool2, locale),
    locale,
    CATEGORY_WORKFLOW_USECASE[locale][tool2.category]
  );
  const useCase1 = CATEGORY_WORKFLOW_USECASE[locale][tool1.category];
  const useCase2 = CATEGORY_WORKFLOW_USECASE[locale][tool2.category];
  const price1 = formatLocalizedPrice(tool1.startingPrice, locale);
  const price2 = formatLocalizedPrice(tool2.startingPrice, locale);

  if (locale === "es") {
    return [
      {
        question: `¿Cuánto cuesta ${tool1.name} frente a ${tool2.name} en 2026 y cuál tiene plan gratuito?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} ofrece ${tool1.pricingPlans.length} planes desde ${price1} y ${tool2.name} ofrece ${tool2.pricingPlans.length} planes desde ${price2}.`,
      },
      {
        question: `¿Cuál es mejor en 2026: ${tool1.name} o ${tool2.name}?`,
        answer:
          higherTool && lowerTool
            ? `${higherTool.name} obtiene una valoración superior de ${formatFiveStarRating(higherTool.rating)}/5 (${higherTool.rating.toFixed(1)}/10) frente a ${formatFiveStarRating(lowerTool.rating)}/5 (${lowerTool.rating.toFixed(1)}/10) de ${lowerTool.name}, una ventaja de +${ratingDiff.toFixed(1)} puntos en nuestras pruebas.`
            : `Ambas empatan con ${formatFiveStarRating(tool1.rating)}/5 (${tool1.rating.toFixed(1)}/10); ${tool1.name} sobresale en ${topics1} mientras que ${tool2.name} destaca en ${topics2}.`,
      },
      {
        question: `¿Qué funciones diferencian a ${tool1.name} de ${tool2.name}?`,
        answer: `${tool1.name} aporta ${featureDiff.uniqueACount} capacidades exclusivas centradas en ${topics1}, mientras que ${tool2.name} incluye ${featureDiff.uniqueBCount} funciones propias orientadas a ${topics2}, con ${featureDiff.sharedCount} áreas compartidas.`,
      },
      {
        question: `¿Debo elegir ${tool1.name} o ${tool2.name} para mi flujo de trabajo?`,
        answer: `Elige ${tool1.name} (${price1}) si priorizas ${useCase1} y ${topics1}. Elige ${tool2.name} (${price2}) si tu equipo se enfoca en ${useCase2} y ${topics2}.`,
      },
    ];
  }

  if (locale === "de") {
    return [
      {
        question: `Wie hoch ist der Preisunterschied zwischen ${tool1.name} und ${tool2.name} 2026 und gibt es einen kostenlosen Tarif?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} umfasst ${tool1.pricingPlans.length} Tarife ab ${price1}, während ${tool2.name} ${tool2.pricingPlans.length} Tarife ab ${price2} bietet.`,
      },
      {
        question: `Was ist 2026 besser im Test: ${tool1.name} oder ${tool2.name}?`,
        answer:
          higherTool && lowerTool
            ? `${higherTool.name} liegt im Redaktionstest mit ${formatFiveStarRating(higherTool.rating)}/5 (${higherTool.rating.toFixed(1)}/10) vor ${lowerTool.name} mit ${formatFiveStarRating(lowerTool.rating)}/5 (${lowerTool.rating.toFixed(1)}/10) — ein Vorsprung von +${ratingDiff.toFixed(1)} Punkten.`
            : `Beide Tools erreichen starke ${formatFiveStarRating(tool1.rating)}/5 (${tool1.rating.toFixed(1)}/10); ${tool1.name} glänzt bei ${topics1}, während ${tool2.name} bei ${topics2} punktet.`,
      },
      {
        question: `Welche Funktionen unterscheiden ${tool1.name} von ${tool2.name}?`,
        answer: `${tool1.name} bietet ${featureDiff.uniqueACount} eigenständige Stärken rund um ${topics1}, während ${tool2.name} ${featureDiff.uniqueBCount} exklusive Fähigkeiten im Bereich ${topics2} liefert (${featureDiff.sharedCount} gemeinsame Kernbereiche).`,
      },
      {
        question: `Sollte ich 2026 ${tool1.name} oder ${tool2.name} für mein Team wählen?`,
        answer: `Wählen Sie ${tool1.name} (ab ${price1}), wenn ${useCase1} und ${topics1} im Vordergrund stehen. Entscheiden Sie sich für ${tool2.name} (ab ${price2}), wenn Ihr Fokus auf ${useCase2} und ${topics2} liegt.`,
      },
    ];
  }

  if (locale === "fr") {
    return [
      {
        question: `Quel est l'écart de prix entre ${tool1.name} et ${tool2.name} en 2026, et existe-t-il une offre gratuite ?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} propose ${tool1.pricingPlans.length} formules dès ${price1} contre ${tool2.pricingPlans.length} formules dès ${price2} pour ${tool2.name}.`,
      },
      {
        question: `Quel outil est meilleur en 2026 : ${tool1.name} ou ${tool2.name} ?`,
        answer:
          higherTool && lowerTool
            ? `${higherTool.name} obtient la meilleure note avec ${formatFiveStarRating(higherTool.rating)}/5 (${higherTool.rating.toFixed(1)}/10) face à ${formatFiveStarRating(lowerTool.rating)}/5 (${lowerTool.rating.toFixed(1)}/10) pour ${lowerTool.name} (+${ratingDiff.toFixed(1)} pt).`
            : `Égalité à ${formatFiveStarRating(tool1.rating)}/5 (${tool1.rating.toFixed(1)}/10) ; ${tool1.name} se démarque sur ${topics1} tandis que ${tool2.name} excelle sur ${topics2}.`,
      },
      {
        question: `Quelles fonctionnalités différencient ${tool1.name} de ${tool2.name} ?`,
        answer: `${tool1.name} intègre ${featureDiff.uniqueACount} capacités propres autour de ${topics1}, alors que ${tool2.name} apporte ${featureDiff.uniqueBCount} atouts exclusifs sur ${topics2}, pour ${featureDiff.sharedCount} domaines partagés.`,
      },
      {
        question: `Faut-il choisir ${tool1.name} ou ${tool2.name} pour votre équipe en 2026 ?`,
        answer: `Optez pour ${tool1.name} (dès ${price1}) si votre priorité porte sur ${useCase1} et ${topics1}. Choisissez ${tool2.name} (dès ${price2}) pour privilégier ${useCase2} et ${topics2}.`,
      },
    ];
  }

  return [
    {
      question: `How much does ${tool1.name} cost compared to ${tool2.name} in 2026, and which has a free tier?`,
      answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} offers ${tool1.pricingPlans.length} plans while ${tool2.name} offers ${tool2.pricingPlans.length} plans.`,
    },
    {
      question: `Which is better in 2026: ${tool1.name} or ${tool2.name}?`,
      answer:
        higherTool && lowerTool
          ? `${higherTool.name} leads with ${formatFiveStarRating(higherTool.rating)}/5 (${higherTool.rating.toFixed(1)}/10) compared to ${formatFiveStarRating(lowerTool.rating)}/5 (${lowerTool.rating.toFixed(1)}/10) for ${lowerTool.name} (+${ratingDiff.toFixed(1)} point advantage). ${higherTool.name}'s top verified strength is: ${higherTool.pros[0]}.`
          : `Both platforms tie at ${formatFiveStarRating(tool1.rating)}/5 (${tool1.rating.toFixed(1)}/10) overall. ${tool1.name} stands out for "${tool1.pros[0]}", while ${tool2.name} excels at "${tool2.pros[0]}".`,
    },
    {
      question: `What key features differentiate ${tool1.name} from ${tool2.name}?`,
      answer: `${tool1.name} brings ${featureDiff.uniqueACount} distinct capabilities (${topUniqueA || tool1.keyFeatures[0]}), whereas ${tool2.name} includes ${featureDiff.uniqueBCount} unique capabilities (${topUniqueB || tool2.keyFeatures[0]}), with ${featureDiff.sharedCount} overlapping workflow areas.`,
    },
    {
      question: `Should I choose ${tool1.name} or ${tool2.name} for my workflow in 2026?`,
      answer: `Choose ${tool1.name} if your priority is: ${tool1.bestFor} (main trade-off: ${tool1.cons[0]}). Choose ${tool2.name} if your workflow aligns with: ${tool2.bestFor} (main trade-off: ${tool2.cons[0]}).`,
    },
  ];
}

function buildNarrativeVerdictParagraphs(
  tool1: Tool,
  tool2: Tool,
  priceDelta: PriceDeltaAnalysis,
  featureDiff: FeatureDiffAnalysis,
  locale: Locale
): [string, string] {
  const t = getTranslations(locale);
  const cat1 = t.categories[tool1.category];
  const cat2 = t.categories[tool2.category];
  const model1 = LOCALIZED_PRICING_MODEL[locale][tool1.pricingModel];
  const model2 = LOCALIZED_PRICING_MODEL[locale][tool2.pricingModel];
  const price1 = formatLocalizedPrice(tool1.startingPrice, locale);
  const price2 = formatLocalizedPrice(tool2.startingPrice, locale);

  const ratingDiff = Number(Math.abs(tool1.rating - tool2.rating).toFixed(1));
  const leader =
    tool1.rating > tool2.rating ? tool1 : tool2.rating > tool1.rating ? tool2 : null;
  const follower =
    tool1.rating > tool2.rating ? tool2 : tool2.rating > tool1.rating ? tool1 : null;

  const annualSavings = formatUsd(priceDelta.annualDelta);
  const monthlySavings = formatUsd(priceDelta.monthlyDelta);

  const topics1 = joinTopics(
    detectToolWorkflowTopics(tool1, locale),
    locale,
    CATEGORY_WORKFLOW_USECASE[locale][tool1.category]
  );
  const topics2 = joinTopics(
    detectToolWorkflowTopics(tool2, locale),
    locale,
    CATEGORY_WORKFLOW_USECASE[locale][tool2.category]
  );

  const useCase1 = CATEGORY_WORKFLOW_USECASE[locale][tool1.category];
  const useCase2 = CATEGORY_WORKFLOW_USECASE[locale][tool2.category];

  if (locale === "es") {
    const scoreSentence =
      leader && follower
        ? `En nuestra evaluación comparativa de ${cat1}${tool1.category !== tool2.category ? ` y ${cat2}` : ""}, ${leader.name} lidera con ${leader.rating.toFixed(1)}/10 frente a ${follower.rating.toFixed(1)}/10 de ${follower.name} (una ventaja editorial de +${ratingDiff.toFixed(1)} puntos).`
        : `En nuestra evaluación comparativa de ${cat1}${tool1.category !== tool2.category ? ` y ${cat2}` : ""}, ${tool1.name} y ${tool2.name} empatan con ${tool1.rating.toFixed(1)}/10 en calidad global.`;

    const pricingSentence =
      priceDelta.cheaperTool && priceDelta.pricierTool
        ? `En el apartado económico, ${tool1.name} parte desde ${price1} (${model1}, ${tool1.pricingPlans.length} planes) y ${tool2.name} desde ${price2} (${model2}, ${tool2.pricingPlans.length} planes), por lo que ${priceDelta.cheaperTool.name} reduce el gasto de entrada en ${monthlySavings}/mes (${annualSavings}/año, un ${priceDelta.percentSavings}% menos).`
        : `Ambas plataformas comparten un precio inicial de ${price1} (${tool1.name} con modelo ${model1} en ${tool1.pricingPlans.length} planes y ${tool2.name} con modelo ${model2} en ${tool2.pricingPlans.length} planes), por lo que la rentabilidad depende de las cuotas por equipo.`;

    const freeSentence =
      priceDelta.free1.hasFreePlan && priceDelta.free2.hasFreePlan
        ? `Además, las dos ofrecen acceso gratuito permanente para validar flujos reales antes de contratar.`
        : priceDelta.free1.hasFreePlan !== priceDelta.free2.hasFreePlan
          ? `Por acceso inicial, ${(priceDelta.free1.hasFreePlan ? tool1 : tool2).name} permite empezar sin coste fijo ($0/mes), mientras que ${(priceDelta.free1.hasFreePlan ? tool2 : tool1).name} exige plan de pago desde el arranque.`
          : `Ninguna incluye plan gratuito permanente, por lo que conviene comparar límites mensuales antes de desplegar licencias.`;

    const workflowParagraph = `En flujo de trabajo diario y caso de uso objetivo, ${tool1.name} destaca en ${topics1}, ofreciendo ${featureDiff.uniqueACount} capacidades diferenciadas pensadas para ${useCase1}. Por su parte, ${tool2.name} aporta ${featureDiff.uniqueBCount} funciones exclusivas centradas en ${topics2} y orientadas a ${useCase2}, con ${featureDiff.sharedCount} áreas funcionales en común. ${
      leader && priceDelta.cheaperTool && leader.slug === priceDelta.cheaperTool.slug
        ? `Con mejor puntuación y menor tarifa inicial, ${leader.name} resulta la opción más equilibrada para la mayoría de equipos.`
        : leader && priceDelta.cheaperTool
          ? `Elige ${leader.name} si priorizas mayor capacidad técnica y precisión, o decántate por ${priceDelta.cheaperTool.name} si buscas optimizar el presupuesto anual.`
          : `La decisión óptima pasa por priorizar las integraciones exclusivas de ${tool1.name} frente al enfoque especializado de ${tool2.name}.`
    }`;

    return [`${scoreSentence} ${pricingSentence} ${freeSentence}`, workflowParagraph];
  }

  if (locale === "de") {
    const scoreSentence =
      leader && follower
        ? `In unserem Redaktionsvergleich für ${cat1}${tool1.category !== tool2.category ? ` und ${cat2}` : ""} liegt ${leader.name} mit ${leader.rating.toFixed(1)}/10 Punkten vor ${follower.name} (${follower.rating.toFixed(1)}/10, Vorsprung von +${ratingDiff.toFixed(1)} Punkten).`
        : `In unserem Redaktionsvergleich für ${cat1}${tool1.category !== tool2.category ? ` und ${cat2}` : ""} erreichen ${tool1.name} und ${tool2.name} jeweils ${tool1.rating.toFixed(1)}/10 Punkte.`;

    const pricingSentence =
      priceDelta.cheaperTool && priceDelta.pricierTool
        ? `Bei den Kosten startet ${tool1.name} ab ${price1} (${model1}, ${tool1.pricingPlans.length} Tarife) gegenüber ${price2} bei ${tool2.name} (${model2}, ${tool2.pricingPlans.length} Tarife), sodass ${priceDelta.cheaperTool.name} beim Einstieg ${monthlySavings}/Monat bzw. ${annualSavings}/Jahr (${priceDelta.percentSavings}% günstiger) spart.`
        : `Beide Anbieter starten identisch bei ${price1} (${tool1.name}: ${model1} über ${tool1.pricingPlans.length} Tarife; ${tool2.name}: ${model2} über ${tool2.pricingPlans.length} Tarife), wodurch vor allem Nutzungskontingente über den Preis-Leistungs-Sieger entscheiden.`;

    const freeSentence =
      priceDelta.free1.hasFreePlan && priceDelta.free2.hasFreePlan
        ? `Beide Plattformen stellen zudem einen dauerhaft kostenlosen Tarif bereit, um Arbeitsabläufe risikofrei zu testen.`
        : priceDelta.free1.hasFreePlan !== priceDelta.free2.hasFreePlan
          ? `Beim Einstieg punktet ${(priceDelta.free1.hasFreePlan ? tool1 : tool2).name} mit einem dauerhaft kostenlosen Free-Tarif ($0/Monat), während ${(priceDelta.free1.hasFreePlan ? tool2 : tool1).name} direkt ein Bezahlmodell voraussetzt.`
          : `Da keine Plattform einen dauerhaften Free-Tarif anbietet, lohnt sich vorab ein Blick auf Team-Lizenzen und Monatslimits.`;

    const workflowParagraph = `Im täglichen Einsatz und Ziel-Workflow überzeugt ${tool1.name} besonders bei ${topics1} und liefert ${featureDiff.uniqueACount} eigenständige Funktionen für ${useCase1}. ${tool2.name} setzt dem ${featureDiff.uniqueBCount} exklusive Stärken rund um ${topics2} für ${useCase2} entgegen, bei ${featureDiff.sharedCount} gemeinsamen Kernbereichen. ${
      leader && priceDelta.cheaperTool && leader.slug === priceDelta.cheaperTool.slug
        ? `Durch den Kombinationserfolg aus höherer Testnote und niedrigerem Einstiegspreis empfiehlt sich ${leader.name} für die meisten Teams.`
        : leader && priceDelta.cheaperTool
          ? `Greifen Sie zu ${leader.name} für maximale Qualitätsreserven, oder wählen Sie ${priceDelta.cheaperTool.name} für die wirtschaftlichere Jahresplanung.`
          : `Entscheidend ist, ob Ihr Team eher die Spezialfunktionen von ${tool1.name} oder die Workflow-Architektur von ${tool2.name} benötigt.`
    }`;

    return [`${scoreSentence} ${pricingSentence} ${freeSentence}`, workflowParagraph];
  }

  if (locale === "fr") {
    const scoreSentence =
      leader && follower
        ? `Dans notre comparatif éditorial dédié à ${cat1}${tool1.category !== tool2.category ? ` et ${cat2}` : ""}, ${leader.name} prend l'avantage avec ${leader.rating.toFixed(1)}/10 contre ${follower.rating.toFixed(1)}/10 pour ${follower.name} (+${ratingDiff.toFixed(1)} point d'écart).`
        : `Dans notre comparatif éditorial dédié à ${cat1}${tool1.category !== tool2.category ? ` et ${cat2}` : ""}, ${tool1.name} et ${tool2.name} font jeu égal à ${tool1.rating.toFixed(1)}/10.`;

    const pricingSentence =
      priceDelta.cheaperTool && priceDelta.pricierTool
        ? `Côté budget, ${tool1.name} démarre à ${price1} (${model1}, ${tool1.pricingPlans.length} formules) face à ${price2} pour ${tool2.name} (${model2}, ${tool2.pricingPlans.length} formules), permettant à ${priceDelta.cheaperTool.name} d'économiser ${monthlySavings}/mois soit ${annualSavings}/an (-${priceDelta.percentSavings}%).`
        : `Les deux plateformes affichent un tarif d'entrée identique à ${price1} (${tool1.name} en modèle ${model1} sur ${tool1.pricingPlans.length} formules contre ${tool2.name} en ${model2} sur ${tool2.pricingPlans.length} formules), déplaçant la comparaison vers les quotas d'équipe.`;

    const freeSentence =
      priceDelta.free1.hasFreePlan && priceDelta.free2.hasFreePlan
        ? `Les deux solutions proposent également un accès gratuit permanent pour valider vos usages avant de souscrire.`
        : priceDelta.free1.hasFreePlan !== priceDelta.free2.hasFreePlan
          ? `Pour démarrer sans risque, ${(priceDelta.free1.hasFreePlan ? tool1 : tool2).name} inclut une formule gratuite permanente ($0/mois), alors que ${(priceDelta.free1.hasFreePlan ? tool2 : tool1).name} demande un abonnement dès le départ.`
          : `Aucune des deux offres ne propose de forfait gratuit permanent, ce qui rend le calcul du coût par siège essentiel avant déploiement.`;

    const workflowParagraph = `Sur le plan opérationnel et des cas d'usage cibles, ${tool1.name} excelle notamment sur ${topics1}, apportant ${featureDiff.uniqueACount} fonctionnalités distinctives adaptées à ${useCase1}. En face, ${tool2.name} réunit ${featureDiff.uniqueBCount} atouts exclusifs axés sur ${topics2} pour ${useCase2}, tout en partageant ${featureDiff.sharedCount} domaines fonctionnels clés. ${
      leader && priceDelta.cheaperTool && leader.slug === priceDelta.cheaperTool.slug
        ? `En cumulant la meilleure note globale et le coût d'entrée le plus bas, ${leader.name} s'impose comme le choix le plus rationnel.`
        : leader && priceDelta.cheaperTool
          ? `Privilégiez ${leader.name} pour le niveau de performance global, ou optez pour ${priceDelta.cheaperTool.name} si la maîtrise du budget annuel prime.`
          : `Le choix final dépendra des intégrations spécifiques de ${tool1.name} face à l'approche métier de ${tool2.name}.`
    }`;

    return [`${scoreSentence} ${pricingSentence} ${freeSentence}`, workflowParagraph];
  }

  // English ("en")
  const scoreSentence =
    leader && follower
      ? `In our head-to-head ${cat1}${tool1.category !== tool2.category ? ` and ${cat2}` : ""} benchmark, ${leader.name} takes the overall lead at ${leader.rating.toFixed(1)}/10 compared to ${follower.rating.toFixed(1)}/10 for ${follower.name} (+${ratingDiff.toFixed(1)} point margin).`
      : `In our head-to-head ${cat1}${tool1.category !== tool2.category ? ` and ${cat2}` : ""} benchmark, ${tool1.name} and ${tool2.name} tie on overall quality at ${tool1.rating.toFixed(1)}/10.`;

  const pricingSentence =
    priceDelta.cheaperTool && priceDelta.pricierTool
      ? `On cost, ${tool1.name} enters at ${price1} (${model1} across ${tool1.pricingPlans.length} tiers) versus ${price2} for ${tool2.name} (${model2} across ${tool2.pricingPlans.length} tiers), giving ${priceDelta.cheaperTool.name} a ${monthlySavings}/mo (${annualSavings}/year, ${priceDelta.percentSavings}% lower) entry advantage.`
      : `Both tools enter at the exact same ${price1} starting price (${tool1.name} with ${tool1.pricingPlans.length} ${model1} tiers vs ${tool2.name} with ${tool2.pricingPlans.length} ${model2} tiers), putting the value spotlight on usage quotas.`;

  const freeSentence =
    priceDelta.free1.hasFreePlan && priceDelta.free2.hasFreePlan
      ? `Both also provide a permanent free tier so teams can test output quality before committing budget.`
      : priceDelta.free1.hasFreePlan !== priceDelta.free2.hasFreePlan
        ? `${(priceDelta.free1.hasFreePlan ? tool1 : tool2).name} lowers onboarding friction with a permanent $0/mo tier, whereas ${(priceDelta.free1.hasFreePlan ? tool2 : tool1).name} requires a paid subscription upfront.`
        : `Neither provides a permanent free tier, making seat-count forecasting essential prior to rollout.`;

  const workflowParagraph = `For target use-cases and day-to-day execution, ${tool1.name} shines in ${topics1} and brings ${featureDiff.uniqueACount} unique capabilities tailored to ${useCase1}. Meanwhile, ${tool2.name} delivers ${featureDiff.uniqueBCount} distinct strengths around ${topics2} built for ${useCase2}, alongside ${featureDiff.sharedCount} overlapping workflow areas. ${
    leader && priceDelta.cheaperTool && leader.slug === priceDelta.cheaperTool.slug
      ? `Combining both the higher benchmark rating and lower entry cost makes ${leader.name} the strongest overall recommendation for most buyers.`
      : leader && priceDelta.cheaperTool
        ? `Pick ${leader.name} when top editorial performance matters most, or choose ${priceDelta.cheaperTool.name} when annual budget efficiency is the deciding factor.`
        : `Your final decision comes down to whether ${tool1.name}'s specialized feature set or ${tool2.name}'s workflow strengths map closer to your team.`
  }`;

  return [`${scoreSentence} ${pricingSentence} ${freeSentence}`, workflowParagraph];
}

export function buildComparisonAnalysis(
  tool1: Tool,
  tool2: Tool,
  locale: Locale
): ComparisonAnalysis {
  const priceDelta = analyzePriceDelta(tool1, tool2, locale);
  const featureDiff = buildFeatureDiff(tool1, tool2, locale);

  const chooseTool1: ChooseBlock = {
    tool: tool1,
    reasons: buildChooseReasons(
      tool1,
      tool2,
      priceDelta,
      priceDelta.free1,
      priceDelta.free2,
      featureDiff.uniqueAFeatures,
      locale
    ),
  };

  const chooseTool2: ChooseBlock = {
    tool: tool2,
    reasons: buildChooseReasons(
      tool2,
      tool1,
      priceDelta,
      priceDelta.free2,
      priceDelta.free1,
      featureDiff.uniqueBFeatures,
      locale
    ),
  };

  const faqs = buildComparisonFaqs(tool1, tool2, priceDelta, featureDiff, locale);
  const narrativeVerdictParagraphs = buildNarrativeVerdictParagraphs(
    tool1,
    tool2,
    priceDelta,
    featureDiff,
    locale
  );

  return {
    priceDelta,
    featureDiff,
    chooseTool1,
    chooseTool2,
    faqs,
    narrativeVerdictParagraphs,
  };
}
