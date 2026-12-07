import type { Locale } from "@/lib/i18n";
import type { Tool } from "@/lib/tools";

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

  if (locale === "es") {
    return [
      {
        question: `¿Cuánto cuesta ${tool1.name} frente a ${tool2.name} y cuál tiene plan gratuito?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} ofrece ${tool1.pricingPlans.length} planes y ${tool2.name} ofrece ${tool2.pricingPlans.length} planes.`,
      },
      {
        question: `¿Qué herramienta obtiene mejor puntuación: ${tool1.name} o ${tool2.name}?`,
        answer: higherTool && lowerTool
          ? `${higherTool.name} lidera con ${higherTool.rating.toFixed(1)}/10 frente a ${lowerTool.rating.toFixed(1)}/10 de ${lowerTool.name} (+${ratingDiff.toFixed(1)} puntos). ${higherTool.name} destaca por: ${higherTool.pros[0]}.`
          : `Empate técnico con ${tool1.rating.toFixed(1)}/10 cada una. ${tool1.name} destaca por "${tool1.pros[0]}" y ${tool2.name} por "${tool2.pros[0]}".`,
      },
      {
        question: `¿Qué funciones diferencian a ${tool1.name} de ${tool2.name}?`,
        answer: `${tool1.name} aporta ${featureDiff.uniqueACount} capacidades diferenciadas (${topUniqueA || tool1.keyFeatures[0]}), mientras que ${tool2.name} ofrece ${featureDiff.uniqueBCount} funciones únicas (${topUniqueB || tool2.keyFeatures[0]}).`,
      },
      {
        question: `¿Debo elegir ${tool1.name} o ${tool2.name} para mi equipo en 2026?`,
        answer: `Elige ${tool1.name} si tu prioridad es: ${tool1.bestFor} (limitación principal: ${tool1.cons[0]}). Elige ${tool2.name} si encaja mejor con: ${tool2.bestFor} (limitación principal: ${tool2.cons[0]}).`,
      },
    ];
  }

  if (locale === "de") {
    return [
      {
        question: `Wie hoch ist der Preisunterschied zwischen ${tool1.name} und ${tool2.name} und gibt es einen Free-Tarif?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} bietet ${tool1.pricingPlans.length} Tarifstufen, ${tool2.name} ${tool2.pricingPlans.length}.`,
      },
      {
        question: `Welches Tool schneidet im Test besser ab: ${tool1.name} oder ${tool2.name}?`,
        answer: higherTool && lowerTool
          ? `${higherTool.name} liegt mit ${higherTool.rating.toFixed(1)}/10 vor ${lowerTool.name} (${lowerTool.rating.toFixed(1)}/10, +${ratingDiff.toFixed(1)} Punkte). Hauptstärke: ${higherTool.pros[0]}.`
          : `Gleichstand bei ${tool1.rating.toFixed(1)}/10 Punkten. ${tool1.name} punktet mit "${tool1.pros[0]}", während ${tool2.name} mit "${tool2.pros[0]}" überzeugt.`,
      },
      {
        question: `Welche Funktionen unterscheiden ${tool1.name} von ${tool2.name}?`,
        answer: `${tool1.name} bringt ${featureDiff.uniqueACount} eigenständige Funktionen mit (${topUniqueA || tool1.keyFeatures[0]}), während ${tool2.name} ${featureDiff.uniqueBCount} exklusive Merkmale bietet (${topUniqueB || tool2.keyFeatures[0]}).`,
      },
      {
        question: `Sollte ich 2026 ${tool1.name} oder ${tool2.name} wählen?`,
        answer: `Wählen Sie ${tool1.name} für: ${tool1.bestFor} (Nachteil: ${tool1.cons[0]}). Wählen Sie ${tool2.name} für: ${tool2.bestFor} (Nachteil: ${tool2.cons[0]}).`,
      },
    ];
  }

  if (locale === "fr") {
    return [
      {
        question: `Quel est l'écart de prix entre ${tool1.name} et ${tool2.name}, et existe-t-il une offre gratuite ?`,
        answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} propose ${tool1.pricingPlans.length} formules contre ${tool2.pricingPlans.length} pour ${tool2.name}.`,
      },
      {
        question: `Quel outil obtient la meilleure note : ${tool1.name} ou ${tool2.name} ?`,
        answer: higherTool && lowerTool
          ? `${higherTool.name} l'emporte avec ${higherTool.rating.toFixed(1)}/10 contre ${lowerTool.rating.toFixed(1)}/10 pour ${lowerTool.name} (+${ratingDiff.toFixed(1)} pt). Atout majeur : ${higherTool.pros[0]}.`
          : `Égalité parfaite à ${tool1.rating.toFixed(1)}/10. ${tool1.name} brille sur "${tool1.pros[0]}", tandis que ${tool2.name} se distingue par "${tool2.pros[0]}".`,
      },
      {
        question: `Quelles fonctionnalités différencient ${tool1.name} de ${tool2.name} ?`,
        answer: `${tool1.name} inclut ${featureDiff.uniqueACount} capacités distinctes (${topUniqueA || tool1.keyFeatures[0]}), alors que ${tool2.name} apporte ${featureDiff.uniqueBCount} fonctionnalités propres (${topUniqueB || tool2.keyFeatures[0]}).`,
      },
      {
        question: `Faut-il choisir ${tool1.name} ou ${tool2.name} en 2026 ?`,
        answer: `Choisissez ${tool1.name} si vous visez : ${tool1.bestFor} (limite clé : ${tool1.cons[0]}). Choisissez ${tool2.name} pour : ${tool2.bestFor} (limite clé : ${tool2.cons[0]}).`,
      },
    ];
  }

  return [
    {
      question: `How much does ${tool1.name} cost compared to ${tool2.name}, and which has a free tier?`,
      answer: `${priceDelta.headline}. ${priceDelta.freeTierContrast} ${tool1.name} offers ${tool1.pricingPlans.length} plans while ${tool2.name} offers ${tool2.pricingPlans.length} plans.`,
    },
    {
      question: `Which scores higher in independent testing: ${tool1.name} or ${tool2.name}?`,
      answer: higherTool && lowerTool
        ? `${higherTool.name} leads with ${higherTool.rating.toFixed(1)}/10 compared to ${lowerTool.rating.toFixed(1)}/10 for ${lowerTool.name} (+${ratingDiff.toFixed(1)} point advantage). ${higherTool.name}'s top verified strength is: ${higherTool.pros[0]}.`
        : `Both platforms tie at ${tool1.rating.toFixed(1)}/10 overall. ${tool1.name} stands out for "${tool1.pros[0]}", while ${tool2.name} excels at "${tool2.pros[0]}".`,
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

  return {
    priceDelta,
    featureDiff,
    chooseTool1,
    chooseTool2,
    faqs,
  };
}
