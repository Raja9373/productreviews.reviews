"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, RotateCcw, Search, Trash2, TrendingDown } from "lucide-react";

export interface CalculatorTool {
  slug: string;
  name: string;
  category: string;
  pricingModel: string;
  startingPrice: string;
  monthlyPrice: number;
  rating: number;
  bestFor: string;
  hasFreePlan: boolean;
}

interface StackCostCalculatorProps {
  tools: CalculatorTool[];
}

const PRESET_STACKS = [
  {
    id: "solo-creator",
    label: "Solo Creator",
    slugs: ["chatgpt", "canva-magic-studio", "elevenlabs", "invideo-ai"],
  },
  {
    id: "indie-dev",
    label: "Indie Dev",
    slugs: ["cursor", "claude-code", "v0", "perplexity-ai"],
  },
  {
    id: "b2b-growth",
    label: "B2B Growth",
    slugs: ["apollo-io", "clay-ai", "instantly-ai", "semrush-ai"],
  },
  {
    id: "research-pack",
    label: "Research Pack",
    slugs: ["perplexity-ai", "notebooklm", "elicit-ai", "consensus-ai"],
  },
] as const;

const CATEGORIES = [
  "All",
  "Productivity",
  "Coding",
  "Marketing",
  "Video",
  "Design",
  "AI Writing",
  "Audio",
] as const;

function formatMoney(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export default function StackCostCalculator({ tools }: StackCostCalculatorProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "chatgpt",
    "cursor",
    "perplexity-ai",
    "notion-ai",
  ]);
  const [seats, setSeats] = useState<number>(1);
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const toolMap = useMemo(() => {
    const map = new Map<string, CalculatorTool>();
    for (const tool of tools) map.set(tool.slug, tool);
    return map;
  }, [tools]);

  const selectedTools = useMemo(
    () =>
      selectedSlugs
        .map((slug) => toolMap.get(slug))
        .filter((t): t is CalculatorTool => Boolean(t)),
    [selectedSlugs, toolMap]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (category !== "All" && tool.category !== category) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q)
      );
    });
  }, [tools, category, query]);

  const monthlyPerSeat = useMemo(
    () => selectedTools.reduce((sum, tool) => sum + tool.monthlyPrice, 0),
    [selectedTools]
  );
  const monthlyTotal = monthlyPerSeat * seats;
  const annualTotal = monthlyTotal * 12;
  const freeTierCount = useMemo(
    () => selectedTools.filter((tool) => tool.hasFreePlan).length,
    [selectedTools]
  );

  // Suggest genuinely cheaper or free alternatives from the same category
  const savingsOpportunities = useMemo(() => {
    const rows: Array<{
      current: CalculatorTool;
      alternative: CalculatorTool;
      monthlySavingsTotal: number;
      annualSavingsTotal: number;
    }> = [];

    for (const current of selectedTools) {
      if (current.monthlyPrice <= 0) continue;
      const candidate = tools
        .filter(
          (t) =>
            t.category === current.category &&
            t.slug !== current.slug &&
            !selectedSlugs.includes(t.slug) &&
            t.monthlyPrice < current.monthlyPrice &&
            t.rating >= current.rating - 0.5
        )
        .sort(
          (a, b) =>
            b.rating - a.rating || a.monthlyPrice - b.monthlyPrice
        )[0];

      if (candidate) {
        const monthlyDiff = (current.monthlyPrice - candidate.monthlyPrice) * seats;
        rows.push({
          current,
          alternative: candidate,
          monthlySavingsTotal: monthlyDiff,
          annualSavingsTotal: monthlyDiff * 12,
        });
      }
    }

    return rows.sort((a, b) => b.annualSavingsTotal - a.annualSavingsTotal);
  }, [selectedTools, selectedSlugs, tools, seats]);

  const potentialAnnualSavings = useMemo(
    () => savingsOpportunities.reduce((sum, item) => sum + item.annualSavingsTotal, 0),
    [savingsOpportunities]
  );

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const swapTool = (oldSlug: string, newSlug: string) => {
    setSelectedSlugs((prev) => [
      ...prev.filter((s) => s !== oldSlug && s !== newSlug),
      newSlug,
    ]);
  };

  return (
    <div className="space-y-8">
      {/* KPI Summary Bar */}
      <section
        aria-label="Calculated stack cost summary"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <div className="border border-zinc-200 bg-white p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            Monthly Total
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-zinc-950">
            {formatMoney(monthlyTotal)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {formatMoney(monthlyPerSeat)}/seat · {seats} {seats === 1 ? "seat" : "seats"}
          </p>
        </div>

        <div className="border border-zinc-200 bg-white p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            Annualized Run Rate
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-zinc-950">
            {formatMoney(annualTotal)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Based on published base monthly tiers
          </p>
        </div>

        <div className="border border-zinc-200 bg-white p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            Free-Tier Eligible
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-zinc-950">
            {freeTierCount}/{selectedTools.length}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Selected tools offering Free/Freemium
          </p>
        </div>

        <div className="border border-blue-200 bg-blue-50/60 p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-blue-800">
            Potential Annual Savings
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold tabular-nums text-blue-900">
            {formatMoney(potentialAnnualSavings)}
          </p>
          <p className="mt-1 text-xs text-blue-700">
            {savingsOpportunities.length} comparable switch{" "}
            {savingsOpportunities.length === 1 ? "option" : "options"} found
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="flex flex-col gap-4 border border-zinc-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Presets:
          </span>
          {PRESET_STACKS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                setSelectedSlugs(preset.slugs.filter((s) => toolMap.has(s)))
              }
              className="border border-zinc-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-blue-700 hover:text-blue-700"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedSlugs([])}
            className="inline-flex items-center gap-1 border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Clear
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="calc-seats"
            className="font-mono text-xs uppercase tracking-wider text-zinc-600"
          >
            Team Seats
          </label>
          <input
            id="calc-seats"
            type="range"
            min={1}
            max={50}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            className="w-28 accent-blue-700"
          />
          <input
            type="number"
            aria-label="Number of team seats"
            min={1}
            max={500}
            value={seats}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              setSeats(Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 500) : 1);
            }}
            className="w-16 border border-zinc-300 bg-[#FAF9F6] px-2 py-1 text-center font-mono text-sm tabular-nums text-zinc-950"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Selected Stack + Savings Swaps */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 px-5 py-4">
              <h2 className="font-serif text-xl font-semibold text-zinc-950">
                Your Selected Stack ({selectedTools.length})
              </h2>
            </div>

            {selectedTools.length === 0 ? (
              <p className="p-6 text-sm text-zinc-500">
                No tools selected yet. Pick a preset above or add tools from the catalog.
              </p>
            ) : (
              <ul className="divide-y divide-zinc-200">
                {selectedTools.map((tool) => (
                  <li
                    key={tool.slug}
                    className="flex items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/review/${tool.slug}`}
                        className="truncate font-medium text-zinc-950 hover:text-blue-700 hover:underline"
                      >
                        {tool.name}
                      </Link>
                      <p className="text-xs text-zinc-500">
                        {tool.category} · {tool.pricingModel} · {tool.startingPrice}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900">
                        {formatMoney(tool.monthlyPrice * seats)}/mo
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSlug(tool.slug)}
                        aria-label={`Remove ${tool.name}`}
                        className="p-1 text-zinc-400 transition-colors hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {savingsOpportunities.length > 0 && (
            <div className="border border-blue-200 bg-blue-50/40 p-5">
              <div className="flex items-center gap-2 text-blue-900">
                <TrendingDown className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-serif text-lg font-semibold">
                  Lower-Cost Same-Category Swaps
                </h2>
              </div>
              <p className="mt-1 text-xs text-zinc-600">
                Comparable tools rated within 0.5 points on our rubric at lower base entry prices.
              </p>

              <ul className="mt-4 space-y-3">
                {savingsOpportunities.map((item) => {
                  const pairSlug = [item.current.slug, item.alternative.slug]
                    .sort()
                    .join("-vs-");
                  return (
                    <li
                      key={`${item.current.slug}-${item.alternative.slug}`}
                      className="border border-blue-200/80 bg-white p-3.5 text-sm"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-zinc-950">
                          Swap {item.current.name} → {item.alternative.name}
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-emerald-700">
                          Save {formatMoney(item.annualSavingsTotal)}/yr
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {item.alternative.startingPrice} ({item.alternative.rating}/10) vs{" "}
                        {item.current.startingPrice} ({item.current.rating}/10)
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => swapTool(item.current.slug, item.alternative.slug)}
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          Apply Swap
                        </button>
                        <Link
                          href={`/compare/${pairSlug}`}
                          className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-950 hover:underline"
                        >
                          Compare Side-by-Side
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Filterable 100-Tool Picker */}
        <div className="border border-zinc-200 bg-white lg:col-span-7">
          <div className="space-y-3 border-b border-zinc-200 p-5">
            <h2 className="font-serif text-xl font-semibold text-zinc-950">
              Add Tools from Our 100-Tool Database
            </h2>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools, categories, or use cases..."
                className="w-full border border-zinc-300 bg-[#FAF9F6] py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-700 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                    category === cat
                      ? "border-blue-700 bg-blue-700 text-white"
                      : "border-zinc-200 bg-[#FAF9F6] text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[540px] divide-y divide-zinc-200 overflow-y-auto">
            {filteredTools.map((tool) => {
              const selected = selectedSlugs.includes(tool.slug);
              return (
                <div
                  key={tool.slug}
                  className={`flex items-center justify-between gap-3 px-5 py-3 text-sm transition-colors ${
                    selected ? "bg-blue-50/40" : "hover:bg-[#FAF9F6]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-zinc-950">{tool.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {tool.category}
                      </span>
                    </div>
                    <p className="truncate text-xs text-zinc-500">
                      {tool.startingPrice} · {tool.pricingModel} · Score {tool.rating}/10
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSlug(tool.slug)}
                    className={`inline-flex shrink-0 items-center gap-1 border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-zinc-300 bg-white text-zinc-800 hover:border-blue-700 hover:text-blue-700"
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
