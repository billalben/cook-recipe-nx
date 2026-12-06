import { CARD_FIELDS, type EdamamResponse, type Recipe } from "@/lib/types";

/**
 * Browser-side client for the internal `/api/recipes` routes.
 * All UI data fetching goes through here so error handling stays consistent.
 */

const RECIPES_ENDPOINT = "/api/recipes";

export class ApiError extends Error {
  readonly status: number;
  readonly rateLimited: boolean;

  constructor(message: string, status: number, rateLimited = false) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.rateLimited = rateLimited;
  }
}

interface ErrorBody {
  error?: string;
  message?: string;
  rateLimited?: boolean;
  errors?: { error?: string }[];
}

interface RequestOptions {
  signal?: AbortSignal;
}

export function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === "AbortError";
}

export function getErrorMessage(
  err: unknown,
  fallback = "Something went wrong",
): string {
  return err instanceof Error && err.message ? err.message : fallback;
}

async function toApiError(res: Response): Promise<ApiError> {
  const body = (await res.json().catch(() => null)) as ErrorBody | null;
  const message =
    body?.error ||
    body?.message ||
    body?.errors?.[0]?.error ||
    `Request failed (${res.status})`;
  return new ApiError(message, res.status, body?.rateLimited ?? false);
}

async function getJson<T>(url: string, { signal }: RequestOptions = {}) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw await toApiError(res);
  return (await res.json()) as T;
}

/** Adds the params every recipe-card listing needs (`type`, card `field`s). */
export function buildCardQuery(
  filters: URLSearchParams | Record<string, string>,
): URLSearchParams {
  const params = new URLSearchParams(filters);
  params.set("type", "public");
  params.delete("field");
  for (const field of CARD_FIELDS) params.append("field", field);
  return params;
}

/** Fetches a page of recipe cards for the given filters. */
export function fetchRecipeCards(
  filters: URLSearchParams | Record<string, string>,
  options?: RequestOptions,
): Promise<EdamamResponse> {
  const query = buildCardQuery(filters).toString();
  return getJson<EdamamResponse>(`${RECIPES_ENDPOINT}?${query}`, options);
}

/** Follows a pagination link previously returned by the API. */
export function fetchRecipePage(
  nextUrl: string,
  options?: RequestOptions,
): Promise<EdamamResponse> {
  return getJson<EdamamResponse>(nextUrl, options);
}

export async function fetchRecipeById(
  id: string,
  options?: RequestOptions,
): Promise<Recipe> {
  const data = await getJson<{ recipe?: Recipe }>(
    `${RECIPES_ENDPOINT}/${encodeURIComponent(id)}`,
    options,
  );
  if (!data.recipe) throw new ApiError("Recipe not found", 404);
  return data.recipe;
}
