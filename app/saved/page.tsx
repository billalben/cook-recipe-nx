"use client";

import { useSavedRecipes } from "@/features/saved/hooks/use-saved-recipes";
import { RecipeCard } from "@/features/recipes/components/recipe-card";
import {
  RecipeGrid,
  SkeletonGrid,
} from "@/features/recipes/components/recipe-grid";

export default function SavedRecipesPage() {
  const { savedRecipes, loading } = useSavedRecipes();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 font-display text-2xl text-on-surface md:text-3xl">
        All Saved Recipes
      </h1>

      {loading ? (
        <SkeletonGrid count={6} variant="wide" />
      ) : savedRecipes.length === 0 ? (
        <p className="py-16 text-center text-lg text-on-surface-variant">
          You haven&apos;t saved any recipes yet!
        </p>
      ) : (
        <RecipeGrid variant="wide">
          {savedRecipes.map((recipe, i) => (
            <RecipeCard
              key={recipe.id}
              // The stored image URL is a signed link that expires an hour
              // after saving; resolve a fresh one through the API instead.
              recipe={{ ...recipe, image: `/api/recipes/${recipe.id}/image` }}
              index={i}
            />
          ))}
        </RecipeGrid>
      )}
    </div>
  );
}
