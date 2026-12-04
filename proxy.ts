import { next } from "@vercel/functions/middleware";

export default function proxy(request: Request): Response {
  const url = new URL(request.url);

  if (url.pathname === "/" && (url.searchParams.has("market") || url.searchParams.has("category"))) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: "https://productreviews.review/",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
        "X-Robots-Tag": "noindex, follow"
      }
    });
  }

  return next();
}
