import Link from "next/link";
import {
  ArrowRight,
  GitCompareArrows,
  Home,
  Layers,
  Star,
} from "lucide-react";
import { getAllTools } from "@/lib/tools";

export default function NotFoundPage() {
  const topTools = getAllTools().slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="border border-zinc-200 bg-white p-8 text-center sm:p-12">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
          Error 404 · Page Not Found
        </p>

        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          We couldn&apos;t locate that page.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
          The review, comparison, or guide you requested may have moved or the
          URL may contain a typo. Jump straight back into our software directory
          below.
        </p>

        {/* Quick Navigation Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/compare"
            className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
          >
            <GitCompareArrows aria-hidden="true" className="h-4 w-4 text-zinc-500" />
            Compare Tools
          </Link>

          <Link
            href="/alternatives"
            className="inline-flex items-center gap-2 border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:text-zinc-950"
          >
            <Layers aria-hidden="true" className="h-4 w-4 text-zinc-500" />
            Browse Alternatives
          </Link>
        </div>
      </section>

      {/* Top 4 Highest-Rated Tools */}
      <section aria-labelledby="not-found-top-tools" className="mt-12">
        <div className="flex items-baseline justify-between border-b border-zinc-200 pb-3">
          <h2
            id="not-found-top-tools"
            className="font-serif text-2xl font-semibold tracking-tight text-zinc-950"
          >
            Top-Rated AI &amp; SaaS Reviews
          </h2>
          <Link
            href="/"
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Full directory
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {topTools.map((tool) => (
            <article
              key={tool.id}
              className="flex flex-col justify-between border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {tool.category} · {tool.startingPrice}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-emerald-800">
                    <Star
                      aria-hidden="true"
                      className="h-3 w-3 fill-emerald-700 text-emerald-700"
                    />
                    {tool.rating.toFixed(1)} / 10
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-semibold text-zinc-950">
                  <Link
                    href={`/review/${tool.slug}`}
                    className="transition-colors hover:text-blue-700"
                  >
                    {tool.name}
                  </Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                  {tool.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs">
                <Link
                  href={`/review/${tool.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  Read review
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/alternatives/${tool.slug}`}
                  className="text-zinc-500 hover:text-zinc-900"
                >
                  Alternatives
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
