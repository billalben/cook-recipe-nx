import type { ReactNode } from "react";
import { SkeletonCard } from "@/features/recipes/components/skeleton-card";

/**
 * `default`: results pages with a filter sidebar (max 4 columns).
 * `wide`: full-width sections such as home tabs and saved recipes.
 */
export type RecipeGridVariant = "default" | "wide";

const GRID_CLASSES: Record<RecipeGridVariant, string> = {
  default: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",
  wide: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
};

interface RecipeGridProps {
  children: ReactNode;
  variant?: RecipeGridVariant;
  className?: string;
}

export function RecipeGrid({
  children,
  variant = "default",
  className,
}: RecipeGridProps) {
  return (
    <div
      className={
        className
          ? `${GRID_CLASSES[variant]} ${className}`
          : GRID_CLASSES[variant]
      }
    >
      {children}
    </div>
  );
}

interface SkeletonGridProps {
  count: number;
  variant?: RecipeGridVariant;
  className?: string;
}

export function SkeletonGrid({ count, variant, className }: SkeletonGridProps) {
  return (
    <RecipeGrid variant={variant} className={className}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </RecipeGrid>
  );
}
