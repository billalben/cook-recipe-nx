import Link from "next/link";
import { Clock } from "lucide-react";
import { SaveButton } from "@/features/saved/components/save-button";
import { getTime } from "@/lib/utils";
import type { CardRecipe } from "@/lib/types";

interface RecipeCardProps {
  recipe: CardRecipe;
  /** Position in the list; staggers the fade-in animation. */
  index?: number;
}

export function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  const { id: recipeId, title, image, cookingTime } = recipe;
  const { time, timeUnit } = getTime(cookingTime);

  return (
    <div
      className="card animate-fade-in flex h-full flex-col overflow-hidden rounded-xl border border-outline bg-surface transition-shadow hover:shadow-lg"
      style={{ animationDelay: `${100 * index}ms` }}
    >
      <Link
        href={`/detail/${recipeId}`}
        className="relative block aspect-square min-h-0 grow overflow-hidden"
      >
        {image ? (
          <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 bg-outline-variant" />
        )}
      </Link>

      <div className="flex shrink-0 flex-col p-3">
        <h3 className="mb-2 line-clamp-2 min-h-10 text-sm leading-snug font-medium">
          <Link
            href={`/detail/${recipeId}`}
            className="text-on-surface transition-colors hover:text-primary"
          >
            {title ?? "Untitled"}
          </Link>
        </h3>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {time || "<1"} {timeUnit}
            </span>
          </div>
          <SaveButton recipe={recipe} />
        </div>
      </div>
    </div>
  );
}
