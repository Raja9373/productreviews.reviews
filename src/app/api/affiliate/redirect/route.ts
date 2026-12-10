import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/i18n";
import { getAllTools, getToolBySlug, type Tool } from "@/lib/tools";

export const dynamic = "force-dynamic";

function findToolFromQuery(request: NextRequest): Tool | undefined {
  const { searchParams } = request.nextUrl;
  const slugParam =
    searchParams.get("slug") ??
    searchParams.get("tool") ??
    searchParams.get("id") ??
    "";

  const normalized = slugParam.trim().toLowerCase();
  if (!normalized) return undefined;

  return (
    getToolBySlug(normalized) ??
    getAllTools().find(
      (item) =>
        item.id.toLowerCase() === normalized ||
        item.slug.replace(/[^a-z0-9]/g, "") ===
          normalized.replace(/[^a-z0-9]/g, "")
    )
  );
}

function handleAffiliateRedirect(request: NextRequest): NextResponse {
  const tool = findToolFromQuery(request);
  const headers = {
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "no-store, max-age=0",
  };

  if (tool && /^https?:\/\//i.test(tool.websiteUrl)) {
    return NextResponse.redirect(tool.websiteUrl, {
      status: 302,
      headers,
    });
  }

  if (tool) {
    return NextResponse.redirect(`${SITE_URL}/review/${tool.slug}`, {
      status: 301,
      headers,
    });
  }

  return NextResponse.redirect(`${SITE_URL}/`, {
    status: 301,
    headers,
  });
}

export function GET(request: NextRequest) {
  return handleAffiliateRedirect(request);
}

export function HEAD(request: NextRequest) {
  return handleAffiliateRedirect(request);
}
