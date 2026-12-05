"use client";

import { useState } from "react";
import { Award, Check, ChevronDown, Copy, Star } from "lucide-react";
import { getTranslations, SITE_URL, type Locale } from "@/lib/i18n";

interface EmbedBadgeWidgetProps {
  toolSlug: string;
  toolName: string;
  rating: number;
  locale: Locale;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function EmbedBadgeWidget({
  toolSlug,
  toolName,
  rating,
  locale,
}: EmbedBadgeWidgetProps) {
  const t = getTranslations(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedRating = rating.toFixed(1);
  const reviewUrl = `${SITE_URL}/review/${toolSlug}`;
  const badgeLabel = `${formattedRating}/10 ${t.embedBadge.verifiedOnLabel}`;
  const safeTitle = escapeHtmlAttr(
    `${toolName} — ${formattedRating}/10 Verified Review on ProductReviews.review`
  );

  const embedSnippet = `<a href="${reviewUrl}" target="_blank" rel="noopener" title="${safeTitle}" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid #d4d4d8;border-radius:6px;background:#faf9f6;color:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:13px;font-weight:600;text-decoration:none;line-height:1.2;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#047857" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg><span>${badgeLabel}</span></a>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippet);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = embedSnippet;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      aria-labelledby="founder-badge-heading"
      className="border border-zinc-200 bg-white"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="founder-embed-badge-panel"
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#FAF9F6] sm:p-6"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-emerald-200 bg-emerald-50 text-emerald-700">
            <Award aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="founder-badge-heading"
              className="font-serif text-lg font-semibold text-zinc-950"
            >
              {t.embedBadge.sectionTitle}
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
              {t.embedBadge.sectionSubtitle}
            </p>
          </div>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          id="founder-embed-badge-panel"
          className="border-t border-zinc-200 bg-[#FAF9F6]/70 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                {t.embedBadge.previewLabel}
              </p>
              <div className="mt-2.5">
                <span className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-[#FAF9F6] px-3.5 py-2 text-[13px] font-semibold leading-none text-zinc-950 shadow-xs">
                  <Star
                    aria-hidden="true"
                    className="h-3.5 w-3.5 fill-emerald-700 text-emerald-700"
                  />
                  <span>{badgeLabel}</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold transition-colors ${
                copied
                  ? "bg-emerald-700 text-white"
                  : "bg-zinc-950 text-white hover:bg-blue-700"
              }`}
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  {t.embedBadge.copiedButton}
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {t.embedBadge.copyButton}
                </>
              )}
            </button>
          </div>

          <div className="mt-4">
            <pre className="overflow-x-auto border border-zinc-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-zinc-700">
              <code>{embedSnippet}</code>
            </pre>
            <p className="mt-2 text-xs text-zinc-500">
              {t.embedBadge.helperNote}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
