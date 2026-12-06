import "server-only";
import { NextResponse } from "next/server";
import { EdamamError, friendlyErrorMessage } from "@/lib/edamam";

/** Shape of every error body returned by the internal `/api` routes. */
export interface ApiErrorBody {
  error: string;
  rateLimited: boolean;
}

export function jsonError(
  error: string,
  status: number,
  rateLimited = false,
): NextResponse<ApiErrorBody> {
  return NextResponse.json({ error, rateLimited }, { status });
}

/** Maps any thrown value to a safe JSON error response. */
export function toErrorResponse(err: unknown): NextResponse<ApiErrorBody> {
  if (err instanceof EdamamError) {
    return jsonError(
      friendlyErrorMessage(err.message),
      err.status,
      err.rateLimited,
    );
  }

  console.error("Unhandled API error", err);
  return jsonError("Internal server error", 500);
}
