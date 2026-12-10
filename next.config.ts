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
      // 4. Legacy sitemap paths to canonical sitemap.xml
      {
        source: "/sitemap-main.xml",
        destination: "https://productreviews.review/sitemap.xml",
        statusCode: 301,
      },
      {
        source: "/sitemap_index.xml",
        destination: "https://productreviews.review/sitemap.xml",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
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
