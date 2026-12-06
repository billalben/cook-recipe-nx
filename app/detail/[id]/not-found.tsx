import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
        <UtensilsCrossed className="h-7 w-7" />
      </div>
      <h1 className="font-display text-2xl text-on-surface">
        This recipe doesn&apos;t exist
      </h1>
      <p className="max-w-sm text-sm text-on-surface-variant">
        We couldn&apos;t find the recipe you were looking for. It may have been
        removed or the link could be incorrect.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90"
        >
          Browse recipes
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-outline px-5 py-2.5 text-sm font-medium text-on-surface transition-colors hover:bg-outline-variant"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
