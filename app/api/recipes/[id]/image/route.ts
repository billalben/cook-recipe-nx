import { NextResponse, type NextRequest } from "next/server";
import { jsonError, toErrorResponse } from "@/lib/api-response";
import {
  EDAMAM_REVALIDATE,
  EDAMAM_STALE_WHILE_REVALIDATE,
  fetchEdamamDetail,
} from "@/lib/edamam";
import { isValidRecipeId } from "@/features/filters/filter-validation";

/**
 * Redirects to a freshly signed image URL for a recipe. Used where an image
 * URL would otherwise be stored long-term (e.g. saved recipes in
 * localStorage), since Edamam's signed image URLs expire after one hour.
 */
export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/api/recipes/[id]/image">,
) {
  const { id } = await params;

  if (!isValidRecipeId(id)) return jsonError("Recipe not found", 404);

  try {
    const recipe = await fetchEdamamDetail(id);
    if (!recipe?.image) return jsonError("Image not found", 404);

    const response = NextResponse.redirect(recipe.image, 307);
    response.headers.set(
      "Cache-Control",
      `public, max-age=${EDAMAM_STALE_WHILE_REVALIDATE}, s-maxage=${EDAMAM_REVALIDATE}, stale-while-revalidate=${EDAMAM_STALE_WHILE_REVALIDATE}`,
    );
    return response;
  } catch (err) {
    return toErrorResponse(err);
  }
}
