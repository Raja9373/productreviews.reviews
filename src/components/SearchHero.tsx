"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, Star, X } from "lucide-react";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import type { Tool } from "@/lib/tools";

interface SearchHeroProps {
  tools: Tool[];
  categoryCount: number;
  comparisonCount: number;
  locale?: Locale;
}

interface TrendingChip {
  label: string;
  query: string;
  directBasePath?: string;
  directLabel?: string;
}

const STOP_WORDS = new Set([
  "best",
  "top",
  "ai",
  "tools",
  "tool",
  "software",
  "vs",
  "versus",
  "alternatives",
  "alternative",
  "for",
]);

export default function SearchHero({
  tools,
  categoryCount,
  comparisonCount,
  locale = "en",
}: SearchHeroProps) {
  const t = getTranslations(locale);
  const trendingSearches: TrendingChip[] = [
    {
      label: "ChatGPT vs Claude",
      query: "ChatGPT Claude",
      directBasePath: "/compare/chatgpt-vs-claude-ai",
      directLabel: "ChatGPT vs Claude AI",
    },
    {
      label: `${t.alternatives.alternativesToPrefix} Midjourney`,
      query: "Midjourney Runway",
      directBasePath: "/alternatives/midjourney",
      directLabel: `${t.alternatives.alternativesToPrefix} Midjourney`,
    },
    {
      label: `${t.nav.bestAiTools}: ${t.categories.Coding}`,
      query: "Coding",
    },
    {
      label: "Perplexity AI",
      query: "Perplexity",
    },
    {
      label: t.categories.Video,
      query: "Video",
    },
  ];
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeTrending, setActiveTrending] = useState<TrendingChip | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const matchingTools = useMemo(() => {
    const raw = query.trim().toLowerCase();
    if (!raw) return [];

    const tokens = raw
      .split(/\s+/)
      .filter((token) => token.length > 0 && !STOP_WORDS.has(token));
    const effectiveTokens = tokens.length > 0 ? tokens : [raw];

    return tools.filter((tool) => {
      const searchableBlob = [
        tool.name,
        tool.tagline,
        tool.category,
        tool.bestFor,
        ...tool.keyFeatures,
      ]
        .join(" ")
        .toLowerCase();

      if (searchableBlob.includes(raw)) return true;
      return effectiveTokens.some((token) => searchableBlob.includes(token));
    });
  }, [query, tools]);

  const handleTrendingClick = (chip: TrendingChip) => {
    setQuery(chip.query);
    setActiveTrending(chip);
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setQuery("");
    setActiveTrending(null);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <section className="border-b border-zinc-200 bg-gradient-to-b from-[#FAF9F6] to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* Instant Live Search Bar */}
          <div ref={containerRef} className="relative mx-auto mt-8 max-w-2xl text-left">
            <div className="relative flex items-center border border-zinc-300 bg-white shadow-xs transition-colors focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-700/15">
              <Search
                aria-hidden="true"
                className="pointer-events-none ml-4 h-5 w-5 shrink-0 text-zinc-400"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onFocus={() => {
                  if (query.trim().length > 0) setIsOpen(true);
                }}
                onChange={(event) => {
                  const next = event.target.value;
                  setQuery(next);
                  setActiveTrending(null);
                  setIsOpen(next.trim().length > 0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setIsOpen(false);
                  }
                }}
                placeholder={t.hero.searchPlaceholder}
                aria-label={t.hero.searchPlaceholder}
                aria-expanded={isOpen && query.trim().length > 0}
                aria-controls="hero-search-results"
                className="w-full bg-transparent px-3.5 py-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none sm:text-base"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search query"
                  className="mr-3 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Instant Search Results Dropdown */}
            {isOpen && query.trim().length > 0 && (
              <div
                id="hero-search-results"
                role="listbox"
                aria-label="Matching tools"
                className="absolute left-0 right-0 top-full z-30 mt-2 max-h-96 overflow-y-auto border border-zinc-200 bg-white shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50 px-4 py-2 text-xs text-zinc-500">
                  <span>
                    <span className="font-mono font-semibold tabular-nums text-zinc-900">
                      {matchingTools.length}
                    </span>{" "}
                    {matchingTools.length === 1
                      ? t.hero.toolMatchedSingular
                      : t.hero.toolMatchedPlural}
                  </span>
                  {activeTrending?.directBasePath && activeTrending.directLabel && (
                    <Link
                      href={localizeHref(locale, activeTrending.directBasePath)}
                      className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline"
                    >
                      {activeTrending.directLabel}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>

                {matchingTools.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-zinc-600">
                    {t.hero.noResultsPrefix} &ldquo;{query}&rdquo;.
                  </div>
                ) : (
                  <ul className="divide-y divide-zinc-100">
                    {matchingTools.map((tool) => (
                      <li key={tool.id}>
                        <Link
                          href={localizeHref(locale, `/review/${tool.slug}`)}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#FAF9F6]"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-zinc-950">
                                {tool.name}
                              </span>
                              <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600">
                                {t.categories[tool.category]}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-zinc-600">
                              {tool.tagline}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-3">
                            <span className="hidden font-mono text-xs tabular-nums text-zinc-600 sm:inline">
                              {tool.startingPrice}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                              <Star
                                aria-hidden="true"
                                className="h-3 w-3 fill-emerald-700 text-emerald-700"
                              />
                              {tool.rating.toFixed(1)}
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Trending Search Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              {t.hero.trendingLabel}
            </span>
            {trendingSearches.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => handleTrendingClick(chip)}
                className="cursor-pointer rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-700 hover:text-blue-700"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Directory Snapshot Metrics */}
          <div className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-zinc-200/80 pt-7 text-sm text-zinc-600">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950">
                {tools.length}
              </span>
              <span>{t.hero.reviewsCountLabel}</span>
            </div>
            <div className="hidden h-4 w-px bg-zinc-200 sm:block" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950">
                {categoryCount}
              </span>
              <span>{t.hero.categoriesCountLabel}</span>
            </div>
            <div className="hidden h-4 w-px bg-zinc-200 sm:block" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950">
                {comparisonCount}
              </span>
              <span>{t.hero.comparisonsCountLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
