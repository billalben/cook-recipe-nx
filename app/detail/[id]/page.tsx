import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  EdamamError,
  fetchEdamamDetail,
  friendlyErrorMessage,
} from "@/lib/edamam";
import { isValidRecipeId } from "@/features/filters/filter-validation";
import { getBestImage } from "@/lib/utils";
import { ErrorState } from "@/components/ui/error-state";
import { DetailContent } from "./detail-content";
import type { Recipe } from "@/lib/types";

type Props = PageProps<"/detail/[id]">;

type RecipeResult =
  | { status: "ok"; recipe: Recipe }
  | { status: "notFound" }
  | { status: "error"; message: string };

/** Memoized per request so metadata and page share a single lookup. */
const fetchRecipe = cache(async (id: string): Promise<RecipeResult> => {
  if (!isValidRecipeId(id)) return { status: "notFound" };

  try {
    const recipe = await fetchEdamamDetail(id);
    if (!recipe) return { status: "notFound" };
    return { status: "ok", recipe };
  } catch (err) {
    if (err instanceof EdamamError && err.status === 404) {
      return { status: "notFound" };
    }

    return {
      status: "error",
      message:
        err instanceof EdamamError
          ? friendlyErrorMessage(err.message)
          : "Something went wrong while loading this recipe.",
    };
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const result = await fetchRecipe(id);

  if (result.status === "notFound") {
    return { title: "Recipe Not Found — Cook.io" };
  }
  if (result.status === "error") {
    return { title: "Recipe — Cook.io" };
  }

  const { recipe } = result;
  const description = `${recipe.label} by ${recipe.source}. ${recipe.ingredientLines?.length ?? 0} ingredients.`;
  const image = getBestImage(recipe.images).url || recipe.image;
  const images = image ? [image] : undefined;

  return {
    title: `${recipe.label} — Cook.io`,
    description,
    alternates: {
      canonical: `/detail/${id}`,
    },
    openGraph: {
      title: recipe.label,
      description: `Recipe by ${recipe.source}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: recipe.label,
      description: `Recipe by ${recipe.source}`,
      images,
    },
  };
}

export default async function DetailPage({ params }: Props) {
  const { id } = await params;
  const result = await fetchRecipe(id);

  if (result.status === "notFound") notFound();

  if (result.status === "error") {
    return (
      <div className="mx-auto max-w-2xl px-4">
        <ErrorState message={result.message} />
      </div>
    );
  }

  return <DetailContent recipe={result.recipe} recipeId={id} />;
}
