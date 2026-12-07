"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  buildLocalizedPath,
  getBestCategoryLabel,
  getLocaleFromPath,
  getTranslations,
  localizeHref,
  stripLocaleFromPath,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n";
import { BEST_CATEGORY_SLUGS } from "@/lib/tools";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const activeLocale = getLocaleFromPath(pathname);
  const t = getTranslations(activeLocale);
  const basePath = stripLocaleFromPath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bestMenuOpen, setBestMenuOpen] = useState(false);
  const [mobileBestOpen, setMobileBestOpen] = useState(false);
  const bestDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setBestMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        bestDropdownRef.current &&
        !bestDropdownRef.current.contains(event.target as Node)
      ) {
        setBestMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBestMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinks = [
    { label: t.nav.home, href: localizeHref(activeLocale, "/"), matchBase: "/" },
    {
      label: t.nav.compare,
      href: localizeHref(activeLocale, "/compare"),
      matchBase: "/compare",
    },
    {
      label: t.nav.alternatives,
      href: localizeHref(activeLocale, "/alternatives"),
      matchBase: "/alternatives",
    },
  ] as const;

  const isLinkActive = (matchBase: string) => {
    if (matchBase === "/") return basePath === "/";
    return basePath === matchBase || basePath.startsWith(`${matchBase}/`);
  };

  const isBestActive = basePath.startsWith("/best/");

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href={localizeHref(activeLocale, "/")}
          className="shrink-0 whitespace-nowrap font-sans text-[17px] font-bold tracking-tight text-zinc-950 transition-colors hover:text-zinc-700"
        >
          productreviews<span className="text-blue-700">.</span>review
        </Link>

        {/* Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <Link
            href={navLinks[0].href}
            className={`whitespace-nowrap text-sm font-medium transition-colors ${
              isLinkActive("/")
                ? "text-zinc-950 underline decoration-blue-700 decoration-2 underline-offset-8"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            {navLinks[0].label}
          </Link>

          {/* Best AI Tools Dropdown */}
          <div ref={bestDropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={bestMenuOpen}
              aria-haspopup="menu"
              onClick={() => setBestMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                isBestActive || bestMenuOpen
                  ? "text-zinc-950 underline decoration-blue-700 decoration-2 underline-offset-8"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              <span>{t.nav.bestAiTools}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform ${
                  bestMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {bestMenuOpen && (
              <div
                role="menu"
                aria-label={t.nav.bestAiTools}
                className="absolute left-0 top-full z-50 mt-3 w-60 border border-zinc-200 bg-white p-1.5 shadow-lg"
              >
                {BEST_CATEGORY_SLUGS.map((slug) => {
                  const href = localizeHref(activeLocale, `/best/${slug}`);
                  const itemActive = basePath === `/best/${slug}`;
                  return (
                    <Link
                      key={slug}
                      role="menuitem"
                      href={href}
                      onClick={() => setBestMenuOpen(false)}
                      className={`block px-3 py-2 text-xs font-medium transition-colors ${
                        itemActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-zinc-700 hover:bg-[#FAF9F6] hover:text-zinc-950"
                      }`}
                    >
                      {getBestCategoryLabel(slug, activeLocale)}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {navLinks.slice(1).map((item) => {
            const active = isLinkActive(item.matchBase);
            return (
              <Link
                key={item.matchBase}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active
                    ? "text-zinc-950 underline decoration-blue-700 decoration-2 underline-offset-8"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Route-Aware Language Switcher & Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-4">
          <div
            role="navigation"
            aria-label="Language switcher"
            className="hidden items-center text-xs font-medium tracking-wide text-zinc-500 sm:flex"
          >
            {SUPPORTED_LOCALES.map((locale: Locale, index) => {
              const selected = activeLocale === locale;
              return (
                <span key={locale} className="inline-flex items-center">
                  {index > 0 && (
                    <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                      |
                    </span>
                  )}
                  <Link
                    href={buildLocalizedPath(locale, pathname)}
                    hrefLang={locale}
                    aria-current={selected ? "page" : undefined}
                    className={`whitespace-nowrap px-0.5 py-1 uppercase transition-colors ${
                      selected
                        ? "font-semibold text-zinc-950 underline decoration-blue-700 decoration-2 underline-offset-4"
                        : "text-zinc-500 hover:text-zinc-900"
                    }`}
                  >
                    {locale.toUpperCase()}
                  </Link>
                </span>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <Link
              href={navLinks[0].href}
              onClick={() => setMobileOpen(false)}
              className={`py-2.5 text-sm font-medium transition-colors ${
                isLinkActive("/") ? "text-blue-700" : "text-zinc-700 hover:text-zinc-950"
              }`}
            >
              {navLinks[0].label}
            </Link>

            {/* Mobile Expandable Best AI Tools List */}
            <div>
              <button
                type="button"
                aria-expanded={mobileBestOpen}
                onClick={() => setMobileBestOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                  isBestActive ? "text-blue-700" : "text-zinc-700 hover:text-zinc-950"
                }`}
              >
                <span>{t.nav.bestAiTools}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${
                    mobileBestOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileBestOpen && (
                <div className="mb-2 ml-3 flex flex-col space-y-1 border-l border-zinc-200 pl-3">
                  {BEST_CATEGORY_SLUGS.map((slug) => (
                    <Link
                      key={slug}
                      href={localizeHref(activeLocale, `/best/${slug}`)}
                      onClick={() => setMobileOpen(false)}
                      className={`py-1.5 text-xs font-medium transition-colors ${
                        basePath === `/best/${slug}`
                          ? "text-blue-700"
                          : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      {getBestCategoryLabel(slug, activeLocale)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((item) => {
              const active = isLinkActive(item.matchBase);
              return (
                <Link
                  key={item.matchBase}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-sm font-medium transition-colors ${
                    active ? "text-blue-700" : "text-zinc-700 hover:text-zinc-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              {t.nav.edition}
            </span>
            <div
              role="navigation"
              aria-label="Mobile language switcher"
              className="flex items-center text-xs"
            >
              {SUPPORTED_LOCALES.map((locale: Locale, index) => {
                const selected = activeLocale === locale;
                return (
                  <span key={locale} className="inline-flex items-center">
                    {index > 0 && (
                      <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                        |
                      </span>
                    )}
                    <Link
                      href={buildLocalizedPath(locale, pathname)}
                      hrefLang={locale}
                      onClick={() => setMobileOpen(false)}
                      className={`px-1 py-0.5 uppercase ${
                        selected
                          ? "font-semibold text-zinc-950 underline decoration-blue-700 underline-offset-4"
                          : "text-zinc-500"
                      }`}
                    >
                      {locale.toUpperCase()}
                    </Link>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
