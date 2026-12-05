"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { getTranslations, localizeHref, type Locale } from "@/lib/i18n";
import type { Tool } from "@/lib/tools";

interface CompareSelectorProps {
  tools: Tool[];
  locale?: Locale;
}

export default function CompareSelector({
  tools,
  locale = "en",
}: CompareSelectorProps) {
  const t = getTranslations(locale);
  const router = useRouter();
  const [toolASlug, setToolASlug] = useState<string>(
    tools.find((item) => item.slug === "chatgpt")?.slug ?? tools[0]?.slug ?? ""
  );
  const [toolBSlug, setToolBSlug] = useState<string>(
    tools.find((item) => item.slug === "claude-ai")?.slug ?? tools[1]?.slug ?? ""
  );

  const isSameTool = toolASlug === toolBSlug;

  const handleSwap = () => {
    setToolASlug(toolBSlug);
    setToolBSlug(toolASlug);
  };

  const handleCompare = (event: React.FormEvent) => {
    event.preventDefault();
    if (!toolASlug || !toolBSlug || isSameTool) return;
    router.push(localizeHref(locale, `/compare/${toolASlug}-vs-${toolBSlug}`));
  };

  return (
    <form
      onSubmit={handleCompare}
      aria-label="Build a custom tool comparison"
      className="border border-zinc-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-11">
        {/* Tool A Dropdown */}
        <div className="md:col-span-4">
          <label
            htmlFor="compare-tool-a"
            className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
          >
            {t.compare.selectToolA}
          </label>
          <select
            id="compare-tool-a"
            value={toolASlug}
            onChange={(event) => setToolASlug(event.target.value)}
            className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-zinc-950 focus:border-blue-700 focus:bg-white focus:outline-none"
          >
            {tools.map((tool) => (
              <option key={tool.slug} value={tool.slug}>
                {tool.name} ({t.categories[tool.category]} · {tool.rating.toFixed(1)}/10)
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center md:col-span-1">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap Tool A and Tool B"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <ArrowLeftRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {/* Tool B Dropdown */}
        <div className="md:col-span-4">
          <label
            htmlFor="compare-tool-b"
            className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500"
          >
            {t.compare.selectToolB}
          </label>
          <select
            id="compare-tool-b"
            value={toolBSlug}
            onChange={(event) => setToolBSlug(event.target.value)}
            className="mt-2 w-full border border-zinc-300 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-zinc-950 focus:border-blue-700 focus:bg-white focus:outline-none"
          >
            {tools.map((tool) => (
              <option key={tool.slug} value={tool.slug}>
                {tool.name} ({t.categories[tool.category]} · {tool.rating.toFixed(1)}/10)
              </option>
            ))}
          </select>
        </div>

        {/* Compare CTA */}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isSameTool}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            {t.compare.compareNow}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isSameTool && (
        <p role="alert" className="mt-3 text-xs font-medium text-amber-800">
          {t.compare.sameToolError}
        </p>
      )}
    </form>
  );
}
