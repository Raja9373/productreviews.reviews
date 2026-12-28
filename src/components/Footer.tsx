"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  buildLocalizedPath,
  getBestCategoryLabel,
  getLocaleFromPath,
  getTranslations,
  localizeHref,
  SUPPORTED_LOCALES,
} from "@/lib/i18n";
import { BEST_CATEGORY_SLUGS } from "@/lib/tools";

export default function Footer() {
  const pathname = usePathname() || "/";
  const activeLocale = getLocaleFromPath(pathname);
  const t = getTranslations(activeLocale);
  const currentYear = new Date().getFullYear();

  const directoryLinks = [
    { label: t.nav.home, href: localizeHref(activeLocale, "/") },
    { label: t.review.browseAllToolsCta, href: "/tools" },
    { label: "AI Cost Calculator", href: "/calculator" },
    { label: t.nav.compare, href: localizeHref(activeLocale, "/compare") },
    { label: t.nav.alternatives, href: localizeHref(activeLocale, "/alternatives") },
  ];

  const editorialLinks = [
    { label: t.footer.aboutUs, href: "/about" },
    { label: t.footer.contactUs, href: "/contact" },
    { label: t.footer.editorialMethodology, href: "/editorial-methodology" },
    { label: t.footer.affiliateDisclosure, href: "/affiliate-disclosure" },
  ];

  const legalLinks = [
    { label: t.footer.privacyPolicy, href: "/privacy-policy" },
    { label: t.footer.termsOfService, href: "/terms" },
  ];

  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Editorial Mission */}
          <div className="md:col-span-4">
            <Link
              href={localizeHref(activeLocale, "/")}
              className="inline-block whitespace-nowrap font-sans text-lg font-bold tracking-tight text-zinc-950"
            >
              productreviews<span className="text-blue-700">.</span>review
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              {t.footer.mission}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              {t.footer.disclosure}
            </p>

            {/* Direct Crawl Links Across Global Editions */}
            <div className="mt-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                {t.footer.editionsHeading}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {SUPPORTED_LOCALES.map((loc) => {
                  const locT = getTranslations(loc);
                  const active = loc === activeLocale;
                  return (
                    <Link
                      key={loc}
                      href={buildLocalizedPath(loc, pathname)}
                      hrefLang={loc}
                      className={`rounded border px-2 py-0.5 transition-colors ${
                        active
                          ? "border-blue-700 bg-blue-50 font-semibold text-blue-800"
                          : "border-zinc-200 bg-[#FAF9F6] text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                      }`}
                    >
                      {locT.languageName}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Best AI Tools Rankings */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900">
              {t.footer.bestAiHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {BEST_CATEGORY_SLUGS.map((slug) => {
                const label =
                  slug === "free-ai-tools"
                    ? getBestCategoryLabel(slug, activeLocale)
                    : `${t.footer.bestPrefix} ${getBestCategoryLabel(slug, activeLocale)}`;
                return (
                  <li key={slug}>
                    <Link
                      href={localizeHref(activeLocale, `/best/${slug}`)}
                      className="text-zinc-600 transition-colors hover:text-zinc-950"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Directory & Editorial */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900">
              {t.footer.directoryHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {directoryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {editorialLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900">
              {t.footer.legalHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} productreviews.review. {t.footer.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-zinc-900">
              {t.footer.privacyPolicy}
            </Link>
            <Link href="/terms" className="hover:text-zinc-900">
              {t.footer.termsOfService}
            </Link>
            <Link href="/affiliate-disclosure" className="hover:text-zinc-900">
              {t.footer.affiliateDisclosure}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
