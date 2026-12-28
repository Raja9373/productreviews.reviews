import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import LanguageSuggestionBanner from "@/components/LanguageSuggestionBanner";
import Navbar from "@/components/Navbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_URL = "https://productreviews.review";
const SITE_NAME = "productreviews.review";
const DEFAULT_TITLE = "productreviews.review — AI Tools & SaaS Reviews, Comparisons & Alternatives";
const DEFAULT_DESCRIPTION =
  "Independent AI tools, SaaS, and digital product reviews, side-by-side comparisons, pricing breakdowns, and alternatives directory.";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  ...(GSC_VERIFICATION
    ? { verification: { google: GSC_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9048615701580913"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#FAF9F6] text-zinc-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)},{anonymize_ip:true});`}
            </Script>
          </>
        )}

        <LanguageSuggestionBanner />
        <Navbar />

        {/* Clean AdSense Container (zero dummy label text to maintain high UX compliance) */}
        <div className="border-b border-zinc-200/70 bg-white/70">
          <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
            <aside
              aria-label="Advertisement"
              data-ad-slot="header-leaderboard"
              className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
            >
              <ins
                className="adsbygoogle"
                style={{ display: "block" }}
                data-ad-client="ca-pub-9048615701580913"
                data-ad-slot="header-leaderboard"
                data-format="auto"
                data-full-width-responsive="true"
              />
            </aside>
          </div>
        </div>

        <main className="flex-1">{children}</main>

        {/* Clean Pre-Footer AdSense Container */}
        <div className="border-t border-zinc-200/70 bg-white/60">
          <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
            <aside
              aria-label="Advertisement"
              data-ad-slot="footer-leaderboard"
              className="flex min-h-[50px] w-full items-center justify-center bg-transparent px-4 text-center"
            >
              <ins
                className="adsbygoogle"
                style={{ display: "block" }}
                data-ad-client="ca-pub-9048615701580913"
                data-ad-slot="footer-leaderboard"
                data-format="auto"
                data-full-width-responsive="true"
              />
            </aside>
          </div>
        </div>

        <Footer />
      </body>
    </html>
  );
}
