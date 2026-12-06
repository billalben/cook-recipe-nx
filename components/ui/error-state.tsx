"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, UtensilsCrossed } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  compact?: boolean;
}

export function ErrorState({
  message,
  onRetry,
  compact = false,
}: ErrorStateProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
      return;
    }
    startTransition(() => router.refresh());
  };

  return (
    <div
      role="alert"
      className={`flex flex-col items-center text-center ${
        compact ? "gap-3 py-8" : "gap-4 py-16"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full bg-primary-container text-on-primary-container ${
          compact ? "h-11 w-11" : "h-14 w-14"
        }`}
      >
        <UtensilsCrossed className={compact ? "h-5 w-5" : "h-6 w-6"} />
      </div>

      <h3
        className={`font-display text-on-surface ${
          compact ? "text-base" : "text-lg"
        }`}
      >
        Recipes are taking a break
      </h3>

      <p className="max-w-sm text-sm text-on-surface-variant">{message}</p>

      <button
        type="button"
        onClick={handleRetry}
        disabled={isPending}
        aria-busy={isPending}
        className="mt-1 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <RefreshCw className={`h-4 w-4 ${isPending ? "animate-spin" : ""}`} />
        {isPending ? "Retrying…" : "Try again"}
      </button>
    </div>
  );
}
