import { Suspense } from "react";
import { HeroSearch } from "@/features/home/components/hero-search";
import { MealTabs } from "@/features/home/components/meal-tabs";
import { CuisineSliders } from "@/features/home/components/cuisine-slider";
import { HealthTags } from "@/features/home/components/health-tags";
import { Footer } from "@/components/layout/footer";
import { SkeletonGrid } from "@/features/recipes/components/recipe-grid";

export default function HomePage() {
  return (
    <>
      <HeroSearch />
      <Suspense fallback={<MealTabsSkeleton />}>
        <MealTabs />
      </Suspense>
      <CuisineSliders />
      <HealthTags />
      <Footer />
    </>
  );
}

function MealTabsSkeleton() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-24 rounded-full bg-outline-variant"
            />
          ))}
        </div>
        <SkeletonGrid count={12} variant="wide" />
      </div>
    </section>
  );
}
