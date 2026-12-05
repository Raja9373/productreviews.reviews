"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, Star } from "lucide-react";
import { getTranslations, type Locale } from "@/lib/i18n";

interface UserRatingWidgetProps {
  toolSlug: string;
  toolName: string;
  editorialRating: number;
  locale?: Locale;
}

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export default function UserRatingWidget({
  toolSlug,
  toolName,
  editorialRating,
  locale = "en",
}: UserRatingWidgetProps) {
  const t = getTranslations(locale);
  const storageKey = `pr_user_rating_${toolSlug}`;
  const [hoveredScore, setHoveredScore] = useState<number | null>(null);
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = Number.parseInt(saved, 10);
        if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 10) {
          setSelectedScore(parsed);
          setSubmittedScore(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, [storageKey]);

  const activePreview = hoveredScore ?? selectedScore ?? 0;

  const handleSelectAndSave = (score: number) => {
    setSelectedScore(score);
    setSubmittedScore(score);
    try {
      window.localStorage.setItem(storageKey, String(score));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleReset = () => {
    setSelectedScore(null);
    setSubmittedScore(null);
    setHoveredScore(null);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <section
      aria-labelledby="user-rating-heading"
      className="border border-zinc-200 bg-white p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            {t.review.readerFeedback}
          </p>
          <h3
            id="user-rating-heading"
            className="mt-1 font-serif text-lg font-semibold text-zinc-950"
          >
            {t.review.rateLabelPrefix} {toolName}
          </h3>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-zinc-700">
          {activePreview > 0 ? `${activePreview} / 10` : `— / 10`}
        </span>
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
        {t.review.ratePrompt}
      </p>

      {/* Interactive 1-10 Star Rating Strip */}
      <div
        role="radiogroup"
        aria-label={`${t.review.rateLabelPrefix} ${toolName}`}
        onMouseLeave={() => setHoveredScore(null)}
        className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10 lg:grid-cols-5"
      >
        {SCORES.map((score) => {
          const isFilled = score <= activePreview;
          const isChosen = submittedScore === score;
          return (
            <button
              key={score}
              type="button"
              role="radio"
              aria-checked={isChosen}
              aria-label={`${score} / 10`}
              onMouseEnter={() => setHoveredScore(score)}
              onFocus={() => setHoveredScore(score)}
              onBlur={() => setHoveredScore(null)}
              onClick={() => handleSelectAndSave(score)}
              className={`flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded border py-1.5 font-mono text-[11px] font-medium tabular-nums transition-colors ${
                isChosen
                  ? "border-blue-700 bg-blue-700 text-white"
                  : isFilled
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : "border-zinc-200 bg-[#FAF9F6] text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"
              }`}
            >
              <Star
                aria-hidden="true"
                className={`h-3 w-3 ${
                  isChosen
                    ? "fill-white text-white"
                    : isFilled
                      ? "fill-amber-500 text-amber-500"
                      : "text-zinc-400"
                }`}
              />
              <span>{score}</span>
            </button>
          );
        })}
      </div>

      {/* Confirmation State */}
      {submittedScore !== null ? (
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
            <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-emerald-700" />
            {t.review.savedRatingPrefix} {submittedScore}/10 ({t.review.editorialLabel}: {editorialRating.toFixed(1)}/10)
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 text-zinc-500 hover:text-zinc-900"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            {t.review.clearLabel}
          </button>
        </div>
      ) : (
        <p className="mt-3 text-[11px] text-zinc-500">
          {t.review.editorialLabel}:{" "}
          <span className="font-mono font-medium tabular-nums">
            {editorialRating.toFixed(1)}/10
          </span>{" "}
          · {t.review.clickToSave}
        </p>
      )}
    </section>
  );
}
