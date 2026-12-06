import { NextResponse, type NextRequest } from "next/server";
import { jsonError, toErrorResponse } from "@/lib/api-response";
import { EDAMAM_CACHE_HEADERS, fetchEdamamDetail } from "@/lib/edamam";
import { isValidRecipeId } from "@/features/filters/filter-validation";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/api/recipes/[id]">,
) {
  const { id } = await params;

  if (!isValidRecipeId(id)) return jsonError("Recipe not found", 404);

  try {
    const recipe = await fetchEdamamDetail(id);
    if (!recipe) return jsonError("Recipe not found", 404);

    return NextResponse.json({ recipe }, { headers: EDAMAM_CACHE_HEADERS });
  } catch (err) {
    return toErrorResponse(err);
  }
}
