import Link from "next/link";
import { Award, CheckCircle2, Star } from "lucide-react";
import {
  analyzeFreeTier,
  formatFiveStarRating,
  formatLocalizedPrice,
  getLocalizedPricingModel,
  getLocalizedStandoutFeature,
  getLocalizedUseCase,
} from "@/lib/compareAnalytics";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { Tool } from "@/lib/tools";

interface QuickVerdictSnapshotProps {
  locale: Locale;
  eyebrow?: string;
  verdictHeadline: string;
  verdictSummary: string;
  tools: Tool[];
  highlightSlug?: string;
}

interface SnapshotLabels {
  eyebrow: string;
  metricCol: string;
  startingPrice: string;
  freeTier: string;
  bestFor: string;
  standoutFeature: string;
  ratingOutOf5: string;
  yesFreePlan: string;
  freeTrial: string;
  paidOnly: string;
  topPick: string;
}

const LABELS: Record<Locale, SnapshotLabels> = {
  en: {
    eyebrow: "Quick Verdict & Pricing Snapshot (2026)",
    metricCol: "Comparison Metric",
    startingPrice: "Starting Price",
    freeTier: "Free Tier",
    bestFor: "Best For",
    standoutFeature: "Standout Feature",
    ratingOutOf5: "Rating (out of 5)",
    yesFreePlan: "Yes — Free Plan",
    freeTrial: "Free Trial Available",
    paidOnly: "Paid Plans Only",
    topPick: "Top Pick",
  },
  de: {
    eyebrow: "Kurzfazit & Preis-Überblick (2026)",
    metricCol: "Kriterium",
    startingPrice: "Einstiegspreis",
    freeTier: "Kostenloser Tarif",
    bestFor: "Ideal für",
    standoutFeature: "Top-Funktion",
    ratingOutOf5: "Bewertung (von 5)",
    yesFreePlan: "Ja — Dauerhaft kostenlos",
    freeTrial: "Kostenlose Testphase",
    paidOnly: "Nur Bezahltarif",
    topPick: "Testsieger",
  },
  es: {
    eyebrow: "Veredicto Rápido y Resumen de Precios (2026)",
    metricCol: "Criterio",
    startingPrice: "Precio Inicial",
    freeTier: "Plan Gratuito",
    bestFor: "Ideal Para",
    standoutFeature: "Función Destacada",
    ratingOutOf5: "Valoración (sobre 5)",
    yesFreePlan: "Sí — Plan Gratis",
    freeTrial: "Prueba Gratuita",
    paidOnly: "Solo de Pago",
    topPick: "Mejor Opción",
  },
  fr: {
    eyebrow: "Verdict Rapide et Aperçu des Prix (2026)",
    metricCol: "Critère",
    startingPrice: "Prix de Départ",
    freeTier: "Offre Gratuite",
    bestFor: "Idéal Pour",
    standoutFeature: "Atout Clé",
    ratingOutOf5: "Note (sur 5)",
    yesFreePlan: "Oui — Forfait Gratuit",
    freeTrial: "Essai Gratuit",
    paidOnly: "Payant Uniquement",
    topPick: "Meilleur Choix",
  },
};

export default function QuickVerdictSnapshot({
  locale,
  eyebrow,
  verdictHeadline,
  verdictSummary,
  tools,
  highlightSlug,
}: QuickVerdictSnapshotProps) {
  const l = LABELS[locale];
  const displayTools = tools.slice(0, 3);

  return (
    <section
      aria-label={eyebrow ?? l.eyebrow}
      className="mt-5 border border-blue-200/80 bg-[#FAF9F6]"
    >
      {/* Quick Verdict Header */}
      <div className="border-b border-zinc-200 bg-blue-50/50 px-5 py-4">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-800">
          <Award aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>{eyebrow ?? l.eyebrow}</span>
        </div>
        <p className="mt-1.5 font-serif text-lg font-semibold text-zinc-950 sm:text-xl">
          {verdictHeadline}
        </p>
        <p className="mt-1 max-w-4xl text-sm leading-relaxed text-zinc-700">
          {verdictSummary}
        </p>
      </div>

      {/* Side-by-Side Pricing & Verdict Table */}
      <div className="overflow-x-auto bg-white">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-[#FAF9F6]">
              <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                {l.metricCol}
              </th>
              {displayTools.map((item) => {
                const isHighlighted = highlightSlug === item.slug;
                return (
                  <th
                    key={item.slug}
                    className={`border-l border-zinc-200 px-4 py-3 font-serif text-sm font-semibold sm:text-base ${
                      isHighlighted
                        ? "bg-emerald-50/50 text-zinc-950"
                        : "text-zinc-950"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={localizeHref(locale, `/review/${item.slug}`)}
                        className="hover:text-blue-700 hover:underline"
                      >
                        {item.name}
                      </Link>
                      {isHighlighted && (
                        <span className="inline-flex items-center rounded border border-emerald-200 bg-emerald-100/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-900">
                          {l.topPick}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            <tr>
              <th className="bg-[#FAF9F6]/70 px-4 py-3 font-medium text-zinc-700">
                {l.startingPrice}
              </th>
              {displayTools.map((item) => (
                <td
                  key={item.slug}
                  className="border-l border-zinc-200 px-4 py-3 font-mono font-semibold tabular-nums text-zinc-950"
                >
                  {formatLocalizedPrice(item.startingPrice, locale)}{" "}
                  <span className="font-sans text-xs font-normal text-zinc-500">
                    ({getLocalizedPricingModel(item.pricingModel, locale)})
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <th className="bg-[#FAF9F6]/70 px-4 py-3 font-medium text-zinc-700">
                {l.freeTier}
              </th>
              {displayTools.map((item) => {
                const free = analyzeFreeTier(item);
                return (
                  <td
                    key={item.slug}
                    className="border-l border-zinc-200 px-4 py-3 text-zinc-800"
                  >
                    {free.hasFreePlan ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                        />
                        {l.yesFreePlan}
                      </span>
                    ) : free.hasFreeTrial ? (
                      <span className="font-medium text-blue-800">
                        {l.freeTrial}
                      </span>
                    ) : (
                      <span className="text-zinc-600">{l.paidOnly}</span>
                    )}
                  </td>
                );
              })}
            </tr>

            <tr>
              <th className="bg-[#FAF9F6]/70 px-4 py-3 align-top font-medium text-zinc-700">
                {l.bestFor}
              </th>
              {displayTools.map((item) => (
                <td
                  key={item.slug}
                  className="border-l border-zinc-200 px-4 py-3 align-top leading-relaxed text-zinc-700"
                >
                  {getLocalizedUseCase(item, locale)}
                </td>
              ))}
            </tr>

            <tr>
              <th className="bg-[#FAF9F6]/70 px-4 py-3 align-top font-medium text-zinc-700">
                {l.standoutFeature}
              </th>
              {displayTools.map((item) => (
                <td
                  key={item.slug}
                  className="border-l border-zinc-200 px-4 py-3 align-top leading-relaxed text-zinc-800"
                >
                  {getLocalizedStandoutFeature(item, locale)}
                </td>
              ))}
            </tr>

            <tr>
              <th className="bg-[#FAF9F6]/70 px-4 py-3 font-medium text-zinc-700">
                {l.ratingOutOf5}
              </th>
              {displayTools.map((item) => (
                <td
                  key={item.slug}
                  className="border-l border-zinc-200 px-4 py-3"
                >
                  <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-900">
                    <Star
                      aria-hidden="true"
                      className="h-3.5 w-3.5 fill-emerald-700 text-emerald-700"
                    />
                    {formatFiveStarRating(item.rating)} / 5
                  </span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
