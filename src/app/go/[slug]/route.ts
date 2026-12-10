import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/i18n";
import { getAllTools, getToolBySlug, type Tool } from "@/lib/tools";

export const dynamic = "force-dynamic";

function resolveToolFromSlug(rawSlug: string): Tool | undefined {
  const normalized = decodeURIComponent(rawSlug)
    .trim()
    .toLowerCase()
    .replace(/\/+$/, "");

  if (!normalized) return undefined;

  const exact = getToolBySlug(normalized);
  if (exact) return exact;

  const stripped = normalized.replace(/[^a-z0-9]/g, "");
  return getAllTools().find(
    (tool) => tool.slug.replace(/[^a-z0-9]/g, "") === stripped
  );
}

function handleGoRedirect(rawSlug: string): NextResponse {
  const tool = resolveToolFromSlug(rawSlug);
  const baseHeaders = {
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "no-store, max-age=0",
  };

  if (tool && /^https?:\/\//i.test(tool.websiteUrl)) {
    return NextResponse.redirect(tool.websiteUrl, {
      status: 302,
      headers: baseHeaders,
    });
  }

  if (tool) {
    return NextResponse.redirect(`${SITE_URL}/review/${tool.slug}`, {
      status: 301,
      headers: baseHeaders,
    });
  }

  return NextResponse.redirect(`${SITE_URL}/`, {
    status: 301,
    headers: baseHeaders,
  });
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  return handleGoRedirect(slug);
}

export async function HEAD(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  return handleGoRedirect(slug);
}
