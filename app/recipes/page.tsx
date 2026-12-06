import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  defaultFilterParams,
  hasActiveFilter,
  sanitizeRecipeSearchParams,
} from "@/features/filters/filter-validation";
import { RecipesPageContent } from "./recipes-content";
import { SkeletonGrid } from "@/features/recipes/components/recipe-grid";

export const metadata: Metadata = {
  title: "Recipes — Cook.io",
  description:
    "Search and filter thousands of recipes by cooking time, ingredients, calories, diet, health, and cuisine.",
  alternates: {
    canonical: "/recipes",
  },
};

interface RecipesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const raw = await searchParams;

  const input = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) input.append(key, item);
    } else {
      input.append(key, value);
    }
  }

  const { params: sanitized, changed } = sanitizeRecipeSearchParams(input);

  if (!hasActiveFilter(sanitized)) {
    redirect(`/recipes?${defaultFilterParams().toString()}`);
  }
  if (changed) redirect(`/recipes?${sanitized.toString()}`);

  return (
    <Suspense fallback={<RecipesSkeleton />}>
      <RecipesPageContent />
    </Suspense>
  );
}

function RecipesSkeleton() {
  return (
    <div className="flex flex-col md:flex-row">
      <div className="w-full shrink-0 md:min-h-[calc(100vh-var(--header-height))] md:w-[300px] md:border-r md:border-outline lg:w-[340px]" />
      <div className="flex-1 p-4">
        <h2 className="mb-6 font-display text-xl text-on-surface md:text-2xl">
          All Recipes
        </h2>
        <SkeletonGrid count={12} />
      </div>
    </div>
  );
}
