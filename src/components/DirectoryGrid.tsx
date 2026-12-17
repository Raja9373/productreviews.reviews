"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Star } from "lucide-react";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import type { Tool, ToolCategory } from "@/lib/tools";

interface DirectoryGridProps {
  tools: Tool[];
  locale?: Locale;
}

const FILTER_TABS: ReadonlyArray<"All Tools" | ToolCategory> = [
  "All Tools",
  "AI Writing",
  "Video",
  "Audio",
  "Design",
  "Coding",
  "Productivity",
  "Marketing",
];

const INITIAL_LIMIT = 15;

export default function DirectoryGrid({ tools, locale = "en" }: DirectoryGridProps) {
  const t = getTranslations(locale);
  const [selectedCategory, setSelectedCategory] = useState<"All Tools" | ToolCategory>(
    "All Tools"
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set("All Tools", tools.length);
    for (const tool of tools) {
      counts.set(tool.category, (counts.get(tool.category) ?? 0) + 1);
    }
    return counts;
  }, [tools]);

  const filteredTools = useMemo(() => {
    const list =
      selectedCategory === "All Tools"
        ? tools
        : tools.filter((tool) => tool.category === selectedCategory);
    return list;
  }, [tools, selectedCategory]);

  const displayedTools = useMemo(() => {
    return filteredTools.slice(0, INITIAL_LIMIT);
  }, [filteredTools]);

  const hasMore = filteredTools.length > INITIAL_LIMIT;

  return (
    <section
      id="directory"
      aria-labelledby="directory-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {t.directory.eyebrow}
          </p>
          <h2
            id="directory-heading"
            className="mt-1 font-serif text-3xl font-semibold tracking-tight text-zinc-950"
          >
            {t.directory.heading}
          </h2>
        </div>
        <p className="text-sm text-zinc-600">
          {t.directory.showingPrefix}{" "}
          <span className="font-mono font-semibold tabular-nums text-zinc-950">
            {displayedTools.length}
          </span>{" "}
          of {filteredTools.length}{" "}
          {filteredTools.length === 1
            ? t.directory.toolWordSingular
            : t.directory.toolWordPlural}
          {selectedCategory !== "All Tools"
            ? ` · ${t.categories[selectedCategory]}`
            : ""}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter tools by software category"
        className="mt-6 flex flex-wrap items-center gap-2 border-b border-zinc-200 pb-4"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = selectedCategory === tab;
          const count = categoryCounts.get(tab) ?? 0;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(tab)}
              className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950"
              }`}
            >
              {t.categories[tab]}
              <span
                className={`ml-1.5 font-mono text-xs tabular-nums ${
                  isActive ? "text-zinc-300" : "text-zinc-400"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Tool Directory Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedTools.map((tool) => (
          <article
            key={tool.id}
            className="flex flex-col justify-between border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300"
          >
            <div>
              {/* Top Meta Row: Category Pill + Rating Badge */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-zinc-200 bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                  {t.categories[tool.category]}
                </span>

                <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                  <Star
                    aria-hidden="true"
                    className="h-3 w-3 fill-emerald-700 text-emerald-700"
                  />
                  {tool.rating.toFixed(1)} / 10
                </span>
              </div>

              {/* Tool Name & Pricing Badge */}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold tracking-tight text-zinc-950">
                  <Link
                    href={localizeHref(locale, `/review/${tool.slug}`)}
                    className="transition-colors hover:text-blue-700"
                  >
                    {tool.name}
                  </Link>
                </h3>
                <span className="inline-flex items-center rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-zinc-700">
                  {tool.pricingModel} · {tool.startingPrice}
                </span>
              </div>

              {/* Short Description */}
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                {tool.shortDescription}
              </p>

              {/* Top 3 Key Features */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tool.keyFeatures.slice(0, 3).map((feature) => (
                  <span
                    key={feature}
                    className="inline-block max-w-full truncate rounded border border-zinc-200/80 bg-[#FAF9F6] px-2 py-1 text-[11px] text-zinc-600"
                    title={feature}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Dual Action Footer */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-zinc-100 pt-4">
              <Link
                href={localizeHref(locale, `/review/${tool.slug}`)}
                className="inline-flex items-center justify-center gap-1.5 bg-zinc-950 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
              >
                {t.directory.readReview}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={localizeHref(locale, `/alternatives/${tool.slug}`)}
                className="inline-flex items-center justify-center gap-1.5 border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
              >
                <Layers className="h-3.5 w-3.5 text-zinc-500" />
                {t.directory.alternatives}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* View All 100 Tools Button */}
      {hasMore && (
        <div className="mt-12 text-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-blue-700 hover:bg-blue-700 hover:text-white"
          >
            <span>View All 100 Tools Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
