import React from "react";
import { ArrowLeft, ShieldCheck, Lock, FileText, ShoppingBag, Info, Mail, ExternalLink, Award, CheckCircle2 } from "lucide-react";
import { PolicyType } from "./PolicyModal";

interface PolicyPageProps {
  type: PolicyType;
  onBack: () => void;
  onSelectPolicy: (type: PolicyType) => void;
}

const POLICY_META: Record<
  PolicyType,
  {
    path: string;
    heading: string;
    subtitle: string;
    badge: string;
    lastVerified: string;
  }
> = {
  terms: {
    path: "/terms",
    heading: "Terms of Service",
    subtitle: "Legal terms governing access to independent hardware benchmarks, comparison tables, interactive calculators, and affiliate links on productreviews.review.",
    badge: "Legal Agreement",
    lastVerified: "March 1, 2025"
  },
  privacy: {
    path: "/privacy",
    heading: "Privacy Policy & Cookie Disclosure",
    subtitle: "How productreviews.review handles log data, Google AdSense advertising cookies, Amazon Associates referral tracking, and GDPR/CCPA user rights.",
    badge: "GDPR & AdSense Compliant",
    lastVerified: "March 1, 2025"
  },
  affiliate: {
    path: "/affiliate-disclosure",
    heading: "Amazon Affiliate & Commission Disclosure",
    subtitle: "Full FTC and Amazon Services LLC Associates Program transparency statement explaining how qualifying purchases fund our independent testing lab.",
    badge: "FTC Transparency",
    lastVerified: "March 1, 2025"
  },
  about: {
    path: "/about",
    heading: "About productreviews.review — Independent Hardware Testing Lab",
    subtitle: "Founded by technology researcher Alok Mohan Sharma (Delhi, India) with independent testing contributors across Bengaluru and San Francisco.",
    badge: "Independent Lab",
    lastVerified: "March 1, 2025"
  },
  contact: {
    path: "/contact",
    heading: "Contact Us & Editorial Support",
    subtitle: "Reach our publisher and hardware testing team directly for review corrections, regional Amazon price discrepancies, privacy requests, or DMCA notices.",
    badge: "Direct Publisher Desk",
    lastVerified: "March 1, 2025"
  },
  editorial: {
    path: "/editorial-policy",
    heading: "Editorial Policy, Testing Methodology & Fact-Checking",
    subtitle: "How we procure retail hardware, execute 200-nit battery loops and FLIR thermal tests, audit specs quarterly, and preserve 100% editorial independence.",
    badge: "E-E-A-T Standards",
    lastVerified: "March 1, 2025"
  }
};

export const PolicyPage: React.FC<PolicyPageProps> = ({ type, onBack, onSelectPolicy }) => {
  const meta = POLICY_META[type];

  const otherPolicies: Array<{ key: PolicyType; label: string; href: string }> = [
    { key: "editorial", label: "Editorial & Testing Policy", href: "/editorial-policy" },
    { key: "about", label: "About Our Lab", href: "/about" },
    { key: "privacy", label: "Privacy Policy", href: "/privacy" },
    { key: "terms", label: "Terms of Service", href: "/terms" },
    { key: "affiliate", label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    { key: "contact", label: "Contact Us", href: "/contact" }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 pb-24">
      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="border-b border-zinc-800/80 bg-zinc-950/70 sticky top-14 z-30 backdrop-blur-md px-4 sm:px-8 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
              className="flex items-center gap-1.5 font-semibold text-zinc-400 hover:text-[#FFE600] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
            <span className="text-zinc-600">/</span>
            <span className="text-[#FFE600] font-semibold">{meta.heading}</span>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
            Verified: {meta.lastVerified}
          </span>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-8 pt-10">
        {/* Header */}
        <header className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-10 mb-8 shadow-2xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#FFE600]/10 border border-[#FFE600]/25 flex items-center justify-center text-[#FFE600]">
              {type === "privacy" && <Lock className="w-5 h-5" />}
              {type === "terms" && <FileText className="w-5 h-5" />}
              {type === "affiliate" && <ShoppingBag className="w-5 h-5" />}
              {type === "about" && <Info className="w-5 h-5" />}
              {type === "contact" && <Mail className="w-5 h-5" />}
              {type === "editorial" && <Award className="w-5 h-5" />}
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFE600] bg-[#FFE600]/10 border border-[#FFE600]/20 px-3 py-1 rounded-lg">
              {meta.badge}
            </span>
            <span className="text-xs font-mono text-zinc-500">
              Canonical URL: https://productreviews.review{meta.path}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-4">
            {meta.heading}
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {meta.subtitle}
          </p>
        </header>

        {/* Body Content */}
        <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-3xl p-6 sm:p-10 space-y-8 text-sm text-zinc-300 leading-relaxed shadow-xl">
          {type === "terms" && (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">1. Agreement & Acceptance of Terms</h2>
                <p>
                  By accessing, browsing, or utilizing any hardware review, side-by-side comparison table, interactive decision calculator, or outbound retailer link on <strong>productreviews.review</strong> (operated by Publisher Alok Mohan Sharma), you agree to be legally bound by these Terms of Service and our Privacy Policy. If you do not accept these terms, please discontinue use of this website immediately.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Editorial Benchmarks, Flash Scores & Informational Scope</h2>
                <p>
                  All hardware verdicts, Flash Scores, battery loop durations, FLIR thermal measurements, and specification summaries published on productreviews.review are produced for independent informational and consumer research purposes. While our testing lab evaluates retail-purchased hardware under standardized protocols, real-world device performance can vary depending on regional firmware builds, carrier bands, ambient temperatures, and batch hardware revisions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">3. Live Amazon Pricing, Availability & Third-Party Retailers</h2>
                <p>
                  Product prices, promotional coupons, lightning deals, and seller stock displayed on productreviews.review reflect verified snapshots at the time of editorial inspection. Prices and warranty terms on Amazon (US, India, UK, Germany, France, Spain, Italy, Canada, Japan, Australia, Brazil, Mexico, Netherlands, and Singapore) change continuously without notice. You are solely responsible for confirming final checkout pricing, seller authorization, and manufacturer warranty eligibility on the merchant website before purchasing.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">4. Interactive Calculators & Decision Tools</h2>
                <p>
                  Tools hosted on productreviews.review—including the Fake Discount & Seller Authenticity Auditor and the 3-Year Battery Degradation & Total Cost of Ownership (TCO) Simulator—provide mathematical estimates based on user-entered figures and typical lithium-ion wear curves. These outputs are advisory decision aids and do not constitute financial, warranty, or resale guarantees.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">5. Intellectual Property & Permitted Use</h2>
                <p>
                  All original review commentary, comparison matrices, benchmark summaries, custom scoring algorithms, and site design elements published on productreviews.review are protected under applicable copyright and intellectual property laws. You may link to or quote brief excerpts with clear attribution and a direct link back to the canonical source page. Automated scraping, bulk republishing, or commercial redistribution without written consent is strictly prohibited.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">6. Limitation of Liability & Disclaimer of Warranties</h2>
                <p>
                  productreviews.review is provided on an "as is" and "as available" basis without warranties of any kind, express or implied. Neither productreviews.review nor its publisher, editors, or contributors shall be liable for any direct, indirect, incidental, or consequential damages arising from hardware purchases made through external retailers, third-party seller disputes, or reliance on technical information contained on this site.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">7. Modifications, Governing Jurisdiction & Contact</h2>
                <p>
                  We reserve the right to revise these Terms of Service periodically to reflect regulatory updates or new platform capabilities. Continued use of productreviews.review following publication of updates constitutes acceptance of the revised terms. Questions regarding these Terms of Service or formal DMCA/legal notices may be submitted to{" "}
                  <a href="mailto:alokmohansharma.delhi@gmail.com" className="text-[#FFE600] underline font-semibold">
                    alokmohansharma.delhi@gmail.com
                  </a>.
                </p>
              </section>
            </>
          )}

          {type === "privacy" && (
            <>
              <section className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800 space-y-2">
                <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>1. Overview & Visitor Privacy Commitment</span>
                </h2>
                <p>
                  At <strong>productreviews.review</strong> (https://productreviews.review), visitor privacy is fundamental. This Privacy Policy documents what technical data is processed when you read hardware reviews or use our calculators, how advertising and affiliate cookies operate, and how you can exercise full control over your privacy preferences.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Google AdSense & Third-Party Advertising Cookies</h2>
                <p>
                  Google is a third-party advertising partner on productreviews.review (Publisher ID: <span className="font-mono text-[#FFE600]">ca-pub-9048615701580913</span>). Google uses advertising cookies (including the DoubleClick DART cookie) to serve relevant ads based on a visitor's browsing session on productreviews.review and other websites.
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
                  <li>Third-party vendors, including Google, use cookies to serve ads based on prior visits.</li>
                  <li>
                    You can opt out of personalized advertising at any time via{" "}
                    <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-[#FFE600] underline inline-flex items-center gap-1">
                      Google Ads Settings <ExternalLink className="w-3 h-3" />
                    </a>{" "}
                    or{" "}
                    <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#FFE600] underline inline-flex items-center gap-1">
                      aboutads.info <ExternalLink className="w-3 h-3" />
                    </a>.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">3. Server Log Files & Non-Personal Diagnostics</h2>
                <p>
                  Like standard web publishers, our hosting infrastructure records standard HTTP request logs (browser user-agent, referring page, country header for regional Amazon currency formatting, and timestamp). These diagnostic logs are used strictly to prevent abuse, deliver localized currency pricing, and maintain uptime—not to build personally identifiable profiles.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">4. Amazon Associates & Outbound Affiliate Cookies</h2>
                <p>
                  When you click an outbound button to inspect live pricing on Amazon (US, IN, UK, DE, FR, ES, IT, CA, JP, AU, BR, MX, NL, or SG), Amazon places a standard temporary referral cookie under Amazon's Operating Agreement. productreviews.review never receives your name, shipping address, or payment details from Amazon.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">5. GDPR, EEA Consent & CCPA Rights</h2>
                <p>
                  Under the European Union General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA), visitors may request access, correction, portability, or erasure of personal data, or withdraw cookie consent at any time. Direct all privacy requests to{" "}
                  <a href="mailto:alokmohansharma.delhi@gmail.com" className="text-[#FFE600] underline font-semibold">
                    alokmohansharma.delhi@gmail.com
                  </a>.
                </p>
              </section>
            </>
          )}

          {type === "affiliate" && (
            <>
              <div className="bg-[#FFE600]/10 border border-[#FFE600]/25 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFE600] block mb-1">
                  Amazon Associates Operating Agreement Statement
                </span>
                <p className="text-zinc-100 font-bold text-base">
                  "As an Amazon Associate, productreviews.review earns from qualifying purchases."
                </p>
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">1. Global Amazon Associates Participation</h2>
                <p>
                  productreviews.review participates in the Amazon Services LLC Associates Program and regional international associate programs covering Amazon.com, Amazon.in, Amazon.co.uk, Amazon.de, Amazon.ca, Amazon.fr, Amazon.es, Amazon.it, Amazon.co.jp, Amazon.com.au, Amazon.com.br, Amazon.com.mx, Amazon.nl, and Amazon.sg. When readers click our verified product links and complete a qualifying order, Amazon pays a small referral commission at zero additional cost to the buyer.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Strict Firewall Between Commissions & Editorial Scores</h2>
                <ul className="space-y-2 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>We never accept paid placements, brand sponsorships, or fee-for-score arrangements.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Hardware with poor thermals, inflated discounts, or weak battery longevity is penalized openly regardless of commission rate.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Affiliate revenue directly funds retail hardware purchases for independent lab testing.</span>
                  </li>
                </ul>
              </section>
            </>
          )}

          {type === "about" && (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">1. Our Mission: Verified Evidence Over Sponsored Hype</h2>
                <p>
                  Modern online shopping is flooded with paid influencer unboxings, fake five-star marketplace reviews, and artificial MRP price markups during flash sales. <strong>productreviews.review</strong> was created to give everyday shoppers transparent, lab-measured hardware evaluations, side-by-side specification comparisons, and honest 90-day Amazon price verification.
                </p>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
                  <h3 className="font-bold text-white mb-1.5">Standardized Lab Benchmarks</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Every smartphone, laptop, ANC headphone, wearable, and cordless appliance undergoes 200-nit continuous battery rundown testing, wall-wattage charging timers, FLIR surface thermal imaging, and acoustic isolation sweeps.
                  </p>
                </div>
                <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
                  <h3 className="font-bold text-white mb-1.5">14-Country Amazon ASIN Tracking</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    We match verified hardware ASINs across 14 global Amazon regions so shoppers see accurate local currency context and authentic retail listings rather than grey-market clones.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Publisher & Editorial Leadership</h2>
                <p>
                  productreviews.review is founded, edited, and published by technology researcher <strong>Alok Mohan Sharma</strong> (Delhi, India), collaborating with independent hardware testers and display/audio specialists across Bengaluru and San Francisco.
                </p>
              </section>
            </>
          )}

          {type === "contact" && (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">1. Reach Our Editorial & Publisher Desk</h2>
                <p>
                  Have a question about a specific hardware benchmark, want to flag an outdated Amazon listing or price discrepancy, or need to submit a privacy or legal request? Contact our editorial desk directly below.
                </p>
              </section>

              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFE600]/10 border border-[#FFE600]/25 flex items-center justify-center text-[#FFE600]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-400 block font-mono">Primary Editorial & Publisher Email</span>
                    <a href="mailto:alokmohansharma.delhi@gmail.com" className="text-base sm:text-lg font-extrabold text-white hover:text-[#FFE600] transition-colors">
                      alokmohansharma.delhi@gmail.com
                    </a>
                  </div>
                </div>
                <div className="border-t border-zinc-800 pt-3 text-xs text-zinc-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span>Publisher & Lead Editor: Alok Mohan Sharma (Delhi, India)</span>
                  <span className="font-mono">Timezone: UTC+05:30 (IST)</span>
                </div>
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Response Time Commitment</h2>
                <p>
                  All factual correction notices, hardware specification updates, GDPR/CCPA data requests, and DMCA inquiries are reviewed by a human editor within <strong>24 to 48 business hours</strong>.
                </p>
              </section>
            </>
          )}

          {type === "editorial" && (
            <>
              <div className="bg-emerald-950/40 border border-emerald-800/60 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                  100% Editorial Independence Guarantee
                </span>
                <p className="text-zinc-200 text-sm leading-relaxed">
                  Hardware manufacturers, PR agencies, and marketplace sellers never receive pre-publication previews, cannot pay to influence a Flash Score, and have zero input into our comparison shootout winners.
                </p>
              </div>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">1. Retail Unit Acquisition & Standardized Lab Protocols</h2>
                <p>
                  To ensure our test results mirror what everyday consumers unbox, evaluation hardware is sourced directly from standard retail channels (primarily Amazon US and Amazon India). Each category follows repeatable protocols:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
                  <li><strong>200-Nit Battery Loops:</strong> Displays calibrated with a lux meter to 200 nits running continuous Wi-Fi/5G web, video, and app workloads until 0% shutdown.</li>
                  <li><strong>Charging & FLIR Thermals:</strong> Inline USB-C wattage meters log 0–100% charge curves while FLIR thermal imaging captures peak chassis hotspots under 30-minute sustained stress.</li>
                  <li><strong>Acoustic & Display Calibration:</strong> Colorimeter delta-E checks for OLED/Mini-LED screens and multi-frequency pink-noise chamber testing for ANC headphones.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">2. Quarterly Fact-Checking & Corrections</h2>
                <p>
                  Software patches, OS update policy extensions, and price drops change a product's real-world value over time. Our editors audit published reviews quarterly and immediately correct verified specification errors reported to{" "}
                  <a href="mailto:alokmohansharma.delhi@gmail.com" className="text-[#FFE600] underline font-semibold">
                    alokmohansharma.delhi@gmail.com
                  </a>.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-lg font-extrabold text-white">3. Human Editorial Oversight</h2>
                <p>
                  While interactive calculators and search helpers assist readers in comparing specs quickly, all published product verdicts, pros/cons, and benchmark scores are reviewed and approved by human editors led by <strong>Alok Mohan Sharma</strong>.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Cross-Navigation to Other Official Governance Pages */}
        <section className="mt-10 bg-zinc-950 border border-zinc-800/80 rounded-3xl p-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-4">
            Official Governance & Compliance Directory
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {otherPolicies.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPolicy(item.key);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors text-center ${
                  item.key === type
                    ? "bg-[#FFE600] text-black border-[#FFE600]"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
