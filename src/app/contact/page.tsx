import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const SITE_URL = "https://productreviews.review";

export const metadata: Metadata = {
  title: "Contact Us — Editorial Desk & Support",
  description:
    "Contact productreviews.review for software submissions, pricing corrections, advertising partnerships, or reader support. Replies within 24–48 business hours.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: "productreviews.review",
    title: "Contact Us | productreviews.review",
    description:
      "Reach our editorial desk at editorial@productreviews.review or send an inquiry via our contact form.",
  },
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-zinc-500">
          <li>
            <Link href="/" className="hover:text-zinc-950">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
          </li>
          <li aria-current="page" className="font-medium text-zinc-900">
            Contact Us
          </li>
        </ol>
      </nav>

      <header className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Editorial &amp; Support Desk · Last updated: December 2026
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
          Contact productreviews.review
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
          Have a SaaS pricing correction, software review submission,
          partnership question, or general reader inquiry? Reach our editorial
          team directly below.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Direct Contact Channels */}
        <aside className="space-y-4 md:col-span-5">
          <div className="border border-zinc-200 bg-white p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              <Mail aria-hidden="true" className="h-4 w-4 text-blue-700" />
              <span>Direct Editorial Email</span>
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              Send press releases, pricing updates, factual corrections, or
              privacy inquiries to:
            </p>
            <a
              href="mailto:editorial@productreviews.review"
              className="mt-2 inline-block font-mono text-sm font-semibold text-blue-700 hover:underline"
            >
              editorial@productreviews.review
            </a>
          </div>

          <div className="border border-zinc-200 bg-white p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500">
              <Clock aria-hidden="true" className="h-4 w-4 text-emerald-700" />
              <span>Response Timeframe</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Our editorial and support staff review incoming messages Monday
              through Friday and typically reply within{" "}
              <strong className="font-semibold text-zinc-950">
                24–48 business hours
              </strong>
              .
            </p>
          </div>

          <div className="border border-zinc-200 bg-[#FAF9F6] p-5 text-xs leading-relaxed text-zinc-600">
            Note: Submitting a product for coverage does not guarantee a review
            or influence editorial scoring. All listed software is evaluated
            against our published{" "}
            <Link
              href="/editorial-methodology"
              className="font-semibold text-blue-700 hover:underline"
            >
              Editorial Methodology
            </Link>
            .
          </div>
        </aside>

        {/* Interactive Contact Form */}
        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </article>
  );
}
