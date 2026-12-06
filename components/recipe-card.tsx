import Link from "next/link";
import { Clock } from "lucide-react";
import { SaveButton } from "@/components/save-button";
import { getTime, extractRecipeId } from "@/lib/utils";

interface RecipeCardProps {
  title: string;
  image: string;
  cookingTime: number;
  uri: string;
  index?: number;
}

export function RecipeCard({
  title,
  image,
  cookingTime,
  uri,
  index = 0,
}: RecipeCardProps) {
  const recipeId = extractRecipeId(uri);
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
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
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
          <SaveButton recipeId={recipeId} />
        </div>
      </div>
    </div>
  );
}
