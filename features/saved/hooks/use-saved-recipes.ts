"use client";

import { useSyncExternalStore } from "react";
import {
  getSavedRecipes,
  getServerSavedRecipes,
  isRecipeSaved,
  subscribeSavedRecipes,
} from "@/features/saved/store";

const subscribeNoop = () => () => {};

/** All saved recipes; `loading` is true during SSR and hydration. */
export function useSavedRecipes() {
  const savedRecipes = useSyncExternalStore(
    subscribeSavedRecipes,
    getSavedRecipes,
    getServerSavedRecipes,
  );
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  return { savedRecipes, loading: !isClient };
}

export function useIsRecipeSaved(id: string): boolean {
  return useSyncExternalStore(
    subscribeSavedRecipes,
    () => isRecipeSaved(id),
    () => false,
  );
}
