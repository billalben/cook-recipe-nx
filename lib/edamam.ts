import "server-only";
import { getServerEnv } from "@/lib/env";
import {
  EdamamResponseSchema,
  RecipeDetailSchema,
  type EdamamResponse,
  type Recipe,
} from "@/lib/schemas";

export const EDAMAM_REVALIDATE = 86400;
export const EDAMAM_STALE_WHILE_REVALIDATE = 604800;

export const EDAMAM_CACHE_HEADERS = {
  "Cache-Control": `public, s-maxage=${EDAMAM_REVALIDATE}, stale-while-revalidate=${EDAMAM_STALE_WHILE_REVALIDATE}`,
} as const;

const CREDENTIAL_PARAMS = ["app_id", "app_key"] as const;

export class EdamamError extends Error {
  readonly status: number;
  readonly rateLimited: boolean;

  constructor(message: string, status: number, rateLimited = false) {
    super(message);
    this.name = "EdamamError";
    this.status = status;
    this.rateLimited = rateLimited;
  }
}

interface EdamamErrorBody {
  message?: string;
  error?: string;
  errors?: { error?: string }[];
}

function isRateLimitMessage(message: string): boolean {
  return /limit/i.test(message);
}

function errorMessageFromBody(
  body: EdamamErrorBody | null,
  status: number,
): string {
  return (
    body?.message ||
    body?.errors?.[0]?.error ||
    body?.error ||
    `Request failed (${status})`
  );
}

export function friendlyErrorMessage(message: string): string {
  if (isRateLimitMessage(message)) {
    return "Recipes are taking a break for a bit. Please try again later.";
  }
  return message || "Something went wrong while loading recipes.";
}

/** Builds an Edamam URL with credentials attached. Server-only. */
function buildEdamamUrl(queries?: URLSearchParams, id?: string): string {
  const { EDAMAM_APP_ID, EDAMAM_APP_KEY, EDAMAM_BASE_URL } = getServerEnv();
  const params = new URLSearchParams({
    app_id: EDAMAM_APP_ID,
    app_key: EDAMAM_APP_KEY,
  });

  queries?.forEach((value, key) => {
    if ((CREDENTIAL_PARAMS as readonly string[]).includes(key)) return;
    params.append(key, value);
  });

  if (!params.has("type")) params.set("type", "public");

  const base = id ? `${EDAMAM_BASE_URL}/${id}` : EDAMAM_BASE_URL;
  return `${base}?${params.toString()}`;
}

async function fetchEdamamJson(
  queries?: URLSearchParams,
  id?: string,
): Promise<unknown> {
  const res = await fetch(buildEdamamUrl(queries, id), {
    next: { revalidate: EDAMAM_REVALIDATE, tags: ["edamam"] },
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as EdamamErrorBody | null;
    const message = errorMessageFromBody(body, res.status);
    const rateLimited = res.status === 429 || isRateLimitMessage(message);
    throw new EdamamError(message, res.status, rateLimited);
  }

  return res.json();
}

export async function fetchEdamamList(
  queries: URLSearchParams,
): Promise<EdamamResponse> {
  const raw = await fetchEdamamJson(queries);
  const parsed = EdamamResponseSchema.safeParse(raw);

  if (!parsed.success) {
    throw new EdamamError("Unexpected response from the recipe service", 502);
  }

  return parsed.data;
}

export async function fetchEdamamDetail(id: string): Promise<Recipe | null> {
  const raw = await fetchEdamamJson(undefined, id);
  const parsed = RecipeDetailSchema.safeParse(raw);

  if (!parsed.success) {
    console.error("Failed to parse recipe detail", parsed.error);
    return null;
  }
  return parsed.data.recipe ?? null;
}

/**
 * Rewrites Edamam's pagination link into an internal `/api/recipes` URL,
 * stripping credentials so they never reach the browser.
 */
export function rewriteNextLink(nextHref: string | undefined): string | null {
  if (!nextHref) return null;

  try {
    const url = new URL(nextHref);
    for (const param of CREDENTIAL_PARAMS) url.searchParams.delete(param);
    return `/api/recipes?${url.searchParams.toString()}`;
  } catch {
    return null;
  }
}
