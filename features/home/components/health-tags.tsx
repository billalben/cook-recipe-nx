import Link from "next/link";
import {
  PREFERENCE_TAGS,
  getFilterLabel,
} from "@/features/filters/filter-data";

export function HealthTags() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-6 font-display text-xl text-on-surface md:text-2xl">
          Browse by Health Preference
        </h2>
        <div className="flex flex-wrap gap-2">
          {PREFERENCE_TAGS.map((tag) => (
            <Link
              key={`${tag.key}:${tag.value}`}
              href={`/recipes?${tag.key}=${encodeURIComponent(tag.value)}`}
              className="rounded-full border border-outline px-3.5 py-1.5 text-xs font-medium text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
            >
              {getFilterLabel(tag.key, tag.value)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
