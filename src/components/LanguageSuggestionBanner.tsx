"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, X } from "lucide-react";
import {
  buildLocalizedPath,
  getLocaleFromPath,
  getTranslations,
  isLocalizableBasePath,
  stripLocaleFromPath,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n";
import { usePathname } from "next/navigation";

const DISMISS_STORAGE_KEY = "pr_lang_banner_dismissed";

function detectBrowserLocale(): Locale | null {
  if (typeof navigator === "undefined") return null;

  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];

  for (const raw of candidates) {
    const primary = raw.trim().toLowerCase().split("-")[0];
    if ((SUPPORTED_LOCALES as readonly string[]).includes(primary)) {
      return primary as Locale;
    }
  }
  return null;
}

export default function LanguageSuggestionBanner() {
  const pathname = usePathname() || "/";
  const activeLocale = getLocaleFromPath(pathname);
  const basePath = stripLocaleFromPath(pathname);

  const [suggestedLocale, setSuggestedLocale] = useState<Locale | null>(null);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1") {
        setDismissed(true);
        return;
      }
    } catch {
      // Ignore storage errors in restricted browsers
    }

    const detected = detectBrowserLocale();
    if (
      detected &&
      detected !== activeLocale &&
      isLocalizableBasePath(basePath)
    ) {
      setSuggestedLocale(detected);
      setDismissed(false);
    } else {
      setSuggestedLocale(null);
      setDismissed(true);
    }
  }, [activeLocale, basePath]);

  if (dismissed || !suggestedLocale || suggestedLocale === activeLocale) {
    return null;
  }

  const targetHref = buildLocalizedPath(suggestedLocale, pathname);
  const targetTranslations = getTranslations(suggestedLocale);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
    } catch {
      // Non-fatal
    }
  };

  return (
    <div
      role="region"
      aria-label="Language suggestion"
      className="border-b border-blue-200/80 bg-blue-50/90 text-zinc-900"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <Globe
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-blue-700"
          />
          <span className="font-medium text-zinc-800">
            {targetTranslations.langBanner.message}
          </span>
          <span aria-hidden="true" className="hidden text-zinc-400 sm:inline">
            —
          </span>
          <Link
            href={targetHref}
            hrefLang={suggestedLocale}
            onClick={handleDismiss}
            className="font-semibold text-blue-700 underline decoration-blue-700/60 underline-offset-2 transition-colors hover:text-blue-900"
          >
            {targetTranslations.langBanner.switchNow}
          </Link>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={targetTranslations.langBanner.dismissLabel}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-zinc-500 transition-colors hover:bg-blue-100/80 hover:text-zinc-900"
        >
          <X aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
