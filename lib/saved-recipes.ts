import type { CardRecipe } from "@/lib/types";

/**
 * localStorage-backed store for saved recipes, shaped for
 * `useSyncExternalStore`. One entry per recipe under `cookio-recipe<id>`
 * (format kept for compatibility with existing users' data).
 */

const KEY_PREFIX = "cookio-recipe";
const CHANGE_EVENT = "cookio:saved-change";
const EMPTY: readonly CardRecipe[] = [];

const storageKey = (id: string) => `${KEY_PREFIX}${id}`;

function isCardRecipe(value: unknown): value is CardRecipe {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.title === "string" &&
    typeof v.image === "string" &&
    typeof v.cookingTime === "number"
  );
}

function parseEntry(raw: string | null): CardRecipe | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isCardRecipe(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

let snapshot: readonly CardRecipe[] | null = null;

function readAll(): readonly CardRecipe[] {
  const recipes: CardRecipe[] = [];
  for (const key of Object.keys(window.localStorage)) {
    if (!key.startsWith(KEY_PREFIX)) continue;
    const recipe = parseEntry(window.localStorage.getItem(key));
    if (recipe) recipes.push(recipe);
  }
  return recipes;
}

function notifyChange() {
  snapshot = null;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Cached list; the same array is returned until the store changes. */
export function getSavedRecipes(): readonly CardRecipe[] {
  snapshot ??= readAll();
  return snapshot;
}

export function getServerSavedRecipes(): readonly CardRecipe[] {
  return EMPTY;
}

export function isRecipeSaved(id: string): boolean {
  return window.localStorage.getItem(storageKey(id)) !== null;
}

export function saveRecipe(recipe: CardRecipe): void {
  window.localStorage.setItem(storageKey(recipe.id), JSON.stringify(recipe));
  notifyChange();
}

export function removeRecipe(id: string): void {
  window.localStorage.removeItem(storageKey(id));
  notifyChange();
}

/** Fires on changes from this tab and from other tabs (`storage` event). */
export function subscribeSavedRecipes(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== null && !event.key.startsWith(KEY_PREFIX)) return;
    snapshot = null;
    onChange();
  };

  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}
