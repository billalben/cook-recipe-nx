"use client";

import { Bookmark } from "lucide-react";
import { useIsRecipeSaved } from "@/features/saved/hooks/use-saved-recipes";
import { showSnackbar } from "@/lib/notify";
import { removeRecipe, saveRecipe } from "@/features/saved/store";
import type { CardRecipe } from "@/lib/types";

interface SaveButtonProps {
  recipe: CardRecipe;
}

export function SaveButton({ recipe }: SaveButtonProps) {
  const isSaved = useIsRecipeSaved(recipe.id);

  const handleClick = () => {
    if (isSaved) {
      removeRecipe(recipe.id);
      showSnackbar("Removed from Recipe book");
    } else {
      saveRecipe(recipe);
      showSnackbar("Added to Recipe book");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
        isSaved
          ? "bg-primary-container text-primary"
          : "text-on-surface-variant hover:bg-outline-variant"
      }`}
      aria-pressed={isSaved}
      aria-label={
        isSaved ? "Remove from saved recipes" : "Add to saved recipes"
      }
    >
      <Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
    </button>
  );
}
