"use client";

import { useSavedRecipes } from "@/hooks/use-saved-recipes";
import { RecipeCard } from "@/components/recipe-card";
import { SkeletonCard } from "@/components/skeleton-card";

export default function SavedRecipesPage() {
  const { savedRecipes, loading } = useSavedRecipes();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-8 font-display text-2xl text-on-surface md:text-3xl">
        All Saved Recipes
      </h1>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : savedRecipes.length === 0 ? (
        <p className="py-16 text-center text-lg text-on-surface-variant">
          You haven&apos;t saved any recipes yet!
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {savedRecipes.map((recipe, i) => (
            <RecipeCard
              key={recipe.id}
              title={recipe.title}
              image={recipe.image}
              cookingTime={recipe.cookingTime}
              uri={`http://www.edamam.com/ontologies/edamam.owl#recipe_${recipe.id}`}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
