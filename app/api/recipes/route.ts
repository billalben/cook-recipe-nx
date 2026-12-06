import { NextResponse, type NextRequest } from "next/server";
import { toErrorResponse } from "@/lib/api-response";
import {
  EDAMAM_CACHE_HEADERS,
  fetchEdamamList,
  rewriteNextLink,
} from "@/lib/edamam";
import { sanitizeApiSearchParams } from "@/features/filters/filter-validation";

export async function GET(request: NextRequest) {
  const params = sanitizeApiSearchParams(request.nextUrl.searchParams);

  try {
    const data = await fetchEdamamList(params);

    if (data._links) {
      const nextHref = rewriteNextLink(data._links.next?.href);
      data._links.next = nextHref ? { href: nextHref } : undefined;
    }

    return NextResponse.json(data, { headers: EDAMAM_CACHE_HEADERS });
  } catch (err) {
    return toErrorResponse(err);
  }
}
