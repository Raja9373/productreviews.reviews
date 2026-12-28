import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // 1. Single-hop 301 canonical host redirect: www.productreviews.review -> productreviews.review
      // Handles /sitemap.xml, /sitemap.xml?v=2, and all routes in one hop without affecting apex requests.
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.productreviews.review",
          },
        ],
        destination: "https://productreviews.review/:path*",
        statusCode: 301,
      },
      // 2. Clean 301 redirect for legacy malformed crawler path /html/head/title
      {
        source: "/html/head/title",
        destination: "https://productreviews.review/",
        statusCode: 301,
      },
      {
        source: "/html/head/:path*",
        destination: "https://productreviews.review/",
        statusCode: 301,
      },
      // 3. Direct category routes to canonical /best/[category] ranking guides
      {
        source: "/categories/:slug",
        destination: "/best/:slug",
        statusCode: 301,
      },
      {
        source: "/categories",
        destination: "/",
        statusCode: 301,
      },
      // 4. Legacy sitemap paths to canonical sitemap-index.xml
      {
        source: "/sitemap-main.xml",
        destination: "https://productreviews.review/sitemap-index.xml",
        statusCode: 301,
      },
      {
        source: "/sitemap_index.xml",
        destination: "https://productreviews.review/sitemap-index.xml",
        statusCode: 301,
      },
      // 5. Legacy legal alias /privacy -> /privacy-policy
      {
        source: "/privacy",
        destination: "/privacy-policy",
        statusCode: 301,
      },
      // 6. Localized legal/editorial routes -> canonical root English pages (single-hop 301)
      {
        source: "/:lang(es|de|fr)/editorial-methodology",
        destination: "/editorial-methodology",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/about",
        destination: "/about",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/contact",
        destination: "/contact",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/privacy-policy",
        destination: "/privacy-policy",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/privacy",
        destination: "/privacy-policy",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/terms",
        destination: "/terms",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/affiliate-disclosure",
        destination: "/affiliate-disclosure",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/tools",
        destination: "/tools",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/calculator",
        destination: "/calculator",
        statusCode: 301,
      },
      {
        source: "/:lang(es|de|fr)/categories/:slug",
        destination: "/:lang/best/:slug",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:file([^/]+\\.xml)",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400",
          },
        ],
      },
      {
        source: "/faq-manifest.json",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/_next/static/immutable/media/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
      {
        source: "/go/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
