import Link from "next/link";

const DIRECTORY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Compare Tools", href: "/compare" },
  { label: "Alternatives", href: "/alternatives" },
] as const;

const BEST_AI_LINKS = [
  { label: "Best AI Writing Tools", href: "/best/ai-writing" },
  { label: "Best AI Coding Tools", href: "/best/coding" },
  { label: "Best AI Video Tools", href: "/best/video" },
  { label: "Best AI Audio Tools", href: "/best/audio" },
  { label: "Best AI Design Tools", href: "/best/design" },
  { label: "Best Productivity AI", href: "/best/productivity" },
  { label: "Best Marketing AI", href: "/best/marketing" },
  { label: "Best Free AI Tools", href: "/best/free-ai-tools" },
] as const;

const EDITORIAL_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Editorial Methodology", href: "/editorial-methodology" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Editorial Mission */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-block whitespace-nowrap font-sans text-lg font-bold tracking-tight text-zinc-950"
            >
              productreviews<span className="text-blue-700">.</span>review
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              Independent reviews, pricing breakdowns, and side-by-side comparisons
              of AI tools, SaaS platforms, and digital products for teams across
              the US, UK, Canada, Europe, and Australia.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Reader-supported publication. When you evaluate software through select
              partner links, we may earn a commission at no extra cost to you.
            </p>
          </div>

          {/* Best AI Tools Rankings */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900">
              Best AI Tools
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {BEST_AI_LINKS.map((link) => (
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

          {/* Directory & Editorial */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-900">
              Directory &amp; Trust
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {DIRECTORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {EDITORIAL_LINKS.map((link) => (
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
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEGAL_LINKS.map((link) => (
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
          <p>&copy; {currentYear} productreviews.review. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-zinc-900">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-zinc-900">
              Terms of Service
            </Link>
            <Link href="/affiliate-disclosure" className="hover:text-zinc-900">
              Affiliate Disclosure
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
