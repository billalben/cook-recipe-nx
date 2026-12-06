import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
        <UtensilsCrossed className="h-7 w-7" />
      </div>
      <h1 className="font-display text-2xl text-on-surface">Page not found</h1>
      <p className="max-w-sm text-sm text-on-surface-variant">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90"
      >
        Back to home
      </Link>
    </div>
  );
}
