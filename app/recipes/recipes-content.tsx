"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RecipeCard } from "@/features/recipes/components/recipe-card";
import { toCardRecipe } from "@/lib/utils";
import { ErrorState } from "@/components/ui/error-state";
import { FilterBar } from "@/features/filters/components/filter-bar";
import { useInfiniteScroll } from "@/features/recipes/hooks/use-infinite-scroll";
import {
  fetchRecipeCards,
  fetchRecipePage,
  getErrorMessage,
  isAbortError,
} from "@/features/recipes/api-client";
import {
  defaultFilterParams,
  hasActiveFilter,
  sanitizeRecipeSearchParams,
} from "@/features/filters/filter-validation";
import type { Hit } from "@/lib/types";
import {
  RecipeGrid,
  SkeletonGrid,
} from "@/features/recipes/components/recipe-grid";

export function RecipesPageContent() {
  const searchParams = useSearchParams();

  const filtersKey = useMemo(() => {
    const { params } = sanitizeRecipeSearchParams(
      new URLSearchParams(searchParams.toString()),
    );
    return (
      hasActiveFilter(params) ? params : defaultFilterParams()
    ).toString();
  }, [searchParams]);

  return (
    <div className="flex min-h-[calc(100vh-var(--header-height))] flex-col md:flex-row">
      <FilterBar />
      <RecipesGrid key={filtersKey} filtersKey={filtersKey} />
    </div>
  );
}

interface GridState {
  recipes: Hit[];
  nextUrl: string | null;
  hasLoaded: boolean;
  loadingMore: boolean;
  error: string | null;
  loadMoreError: string | null;
}

const INITIAL_STATE: GridState = {
  recipes: [],
  nextUrl: null,
  hasLoaded: false,
  loadingMore: false,
  error: null,
  loadMoreError: null,
};

function mergeUniqueHits(current: Hit[], incoming: Hit[]): Hit[] {
  const seen = new Set(current.map((hit) => hit.recipe.uri));
  return [
    ...current,
    ...incoming.filter((hit) => {
      if (seen.has(hit.recipe.uri)) return false;
      seen.add(hit.recipe.uri);
      return true;
    }),
  ];
}

/** Keyed by `filtersKey`, so changing filters remounts with fresh state. */
function RecipesGrid({ filtersKey }: { filtersKey: string }) {
  const [state, setState] = useState<GridState>(INITIAL_STATE);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchRecipeCards(new URLSearchParams(filtersKey), {
      signal: controller.signal,
    })
      .then((data) => {
        setState({
          ...INITIAL_STATE,
          recipes: data.hits,
          nextUrl: data._links?.next?.href ?? null,
          hasLoaded: true,
        });
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setState({
          ...INITIAL_STATE,
          hasLoaded: true,
          error: getErrorMessage(err),
        });
      });

    return () => controller.abort();
  }, [filtersKey, reloadKey]);

  const handleRetry = useCallback(() => {
    setState(INITIAL_STATE);
    setReloadKey((key) => key + 1);
  }, []);

  const handleLoadMore = useCallback(async () => {
    const { nextUrl, loadingMore } = state;
    if (!nextUrl || loadingMore) return;

    setState((prev) => ({ ...prev, loadingMore: true, loadMoreError: null }));

    try {
      const data = await fetchRecipePage(nextUrl);
      setState((prev) => ({
        ...prev,
        recipes: mergeUniqueHits(prev.recipes, data.hits),
        nextUrl: data._links?.next?.href ?? null,
        loadingMore: false,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loadingMore: false,
        loadMoreError: getErrorMessage(err),
      }));
    }
  }, [state]);

  const sentinelRef = useInfiniteScroll({
    onLoadMore: handleLoadMore,
    enabled:
      state.hasLoaded &&
      !!state.nextUrl &&
      !state.loadingMore &&
      !state.loadMoreError,
  });

  return (
    <div className="flex-1 p-4 md:p-6">
      <h2 className="mb-6 font-display text-xl text-on-surface md:text-2xl">
        All Recipes
      </h2>

      {!state.hasLoaded ? (
        <SkeletonGrid count={12} />
      ) : state.error ? (
        <ErrorState message={state.error} onRetry={handleRetry} />
      ) : state.recipes.length === 0 ? (
        <p className="py-12 text-center text-on-surface-variant">
          No recipes found. Try different filters.
        </p>
      ) : (
        <>
          <RecipeGrid>
            {state.recipes.map((hit, i) => (
              <RecipeCard
                key={hit.recipe.uri}
                recipe={toCardRecipe(hit.recipe)}
                index={i}
              />
            ))}
          </RecipeGrid>

          {state.loadingMore && <SkeletonGrid count={6} className="mt-4" />}

          {state.loadMoreError ? (
            <ErrorState
              compact
              message={state.loadMoreError}
              onRetry={handleLoadMore}
            />
          ) : (
            <div ref={sentinelRef} className="h-10" />
          )}

          {!state.nextUrl && !state.loadMoreError && state.hasLoaded && (
            <p className="py-8 text-center text-sm text-on-surface-variant">
              No more recipes to load.
            </p>
          )}
        </>
      )}
    </div>
  );
}
