"use client";

import { useState, useCallback, useEffect, useId } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RecipeCard } from "@/components/recipe-card";
import { SkeletonCard } from "@/components/skeleton-card";
import { ErrorState } from "@/components/error-state";
import {
  fetchRecipeCards,
  getErrorMessage,
  isAbortError,
} from "@/lib/api-client";
import type { Hit } from "@/lib/types";
import { normalizeMealType } from "@/lib/filter-validation";
import { MEAL_TYPES, type MealType } from "@/lib/filter-data";

const DEFAULT_MEAL_TYPE: MealType = "breakfast";
const MEAL_PARAM = "mealType";
const TAB_RECIPE_LIMIT = 12;

function omitKey<T>(record: Record<string, T>, key: string) {
  if (!(key in record)) return record;
  const next = { ...record };
  delete next[key];
  return next;
}

export function MealTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const param = normalizeMealType(searchParams.get(MEAL_PARAM));
  const activeTab = param ?? DEFAULT_MEAL_TYPE;

  const idPrefix = useId();
  const tabId = (type: string) => `${idPrefix}-tab-${type}`;
  const panelId = (type: string) => `${idPrefix}-panel-${type}`;

  const [tabData, setTabData] = useState<Record<string, Hit[]>>({});
  const [loadedTabs, setLoadedTabs] = useState<Set<string>>(() => new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const canonical = new URLSearchParams();
    canonical.set(MEAL_PARAM, activeTab);

    if (searchParams.toString() !== canonical.toString()) {
      router.replace(`${pathname}?${canonical.toString()}`, { scroll: false });
    }
  }, [activeTab, pathname, router, searchParams]);

  useEffect(() => {
    if (loadedTabs.has(activeTab)) return;
    const controller = new AbortController();

    fetchRecipeCards({ mealType: activeTab }, { signal: controller.signal })
      .then((data) => {
        setTabData((prev) => ({
          ...prev,
          [activeTab]: data.hits.slice(0, TAB_RECIPE_LIMIT),
        }));
        setErrors((prev) => omitKey(prev, activeTab));
        setLoadedTabs((prev) => new Set(prev).add(activeTab));
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setErrors((prev) => ({ ...prev, [activeTab]: getErrorMessage(err) }));
        setLoadedTabs((prev) => new Set(prev).add(activeTab));
      });

    return () => controller.abort();
  }, [activeTab, loadedTabs]);

  const handleTabClick = useCallback(
    (mealType: MealType) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(MEAL_PARAM, mealType);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const handleRetry = useCallback((mealType: MealType) => {
    setErrors((prev) => omitKey(prev, mealType));
    setLoadedTabs((prev) => {
      if (!prev.has(mealType)) return prev;
      const next = new Set(prev);
      next.delete(mealType);
      return next;
    });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    let targetIndex = currentIndex;
    if (e.key === "ArrowRight")
      targetIndex = (currentIndex + 1) % MEAL_TYPES.length;
    else if (e.key === "ArrowLeft")
      targetIndex = (currentIndex - 1 + MEAL_TYPES.length) % MEAL_TYPES.length;
    else return;
    e.preventDefault();
    handleTabClick(MEAL_TYPES[targetIndex].value);
  };

  const isTabLoading = (mealType: MealType) => !loadedTabs.has(mealType);

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div
          className="mb-6 flex gap-2 overflow-x-auto pb-3"
          role="tablist"
          aria-label="Meal types"
        >
          {MEAL_TYPES.map(({ value: type, label }, i) => (
            <button
              key={type}
              id={tabId(type)}
              role="tab"
              aria-selected={activeTab === type}
              aria-controls={panelId(type)}
              tabIndex={activeTab === type ? 0 : -1}
              onClick={() => handleTabClick(type)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === type
                  ? "bg-primary text-on-primary"
                  : "bg-outline-variant text-on-surface-variant hover:bg-outline"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {MEAL_TYPES.map(({ value: type }) => (
          <div
            key={type}
            id={panelId(type)}
            role="tabpanel"
            aria-labelledby={tabId(type)}
            tabIndex={0}
            hidden={activeTab !== type}
          >
            {isTabLoading(type) ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : errors[type] ? (
              <ErrorState
                message={errors[type]}
                onRetry={() => handleRetry(type)}
              />
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                  {(tabData[type] ?? []).map((hit, i) => (
                    <RecipeCard
                      key={hit.recipe.uri}
                      title={hit.recipe.label}
                      image={hit.recipe.image}
                      cookingTime={hit.recipe.totalTime}
                      uri={hit.recipe.uri}
                      index={i}
                    />
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Link
                    href={`/recipes?mealType=${type}`}
                    className="inline-flex items-center gap-2 rounded-full border border-outline px-6 py-2.5 text-sm font-medium text-on-surface transition-colors hover:bg-outline-variant"
                  >
                    Show more
                  </Link>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
