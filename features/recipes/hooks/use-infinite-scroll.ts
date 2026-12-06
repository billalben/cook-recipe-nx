"use client";

import { useEffect, useEffectEvent, useState } from "react";

interface UseInfiniteScrollOptions {
  /** Called when the sentinel scrolls into view while `enabled` is true. */
  onLoadMore: () => void;
  /** Disable while loading, on error, or when there is nothing more to load. */
  enabled: boolean;
  rootMargin?: string;
}

/**
 * Returns a callback ref for a sentinel element. When the sentinel becomes
 * visible, `onLoadMore` fires. The observer is recreated whenever `enabled`
 * flips back on, so a sentinel that is still visible after a page loads
 * triggers the next page too.
 */
export function useInfiniteScroll({
  onLoadMore,
  enabled,
  rootMargin = "200px",
}: UseInfiniteScrollOptions) {
  const [sentinel, setSentinel] = useState<Element | null>(null);
  const handleIntersect = useEffectEvent(onLoadMore);

  useEffect(() => {
    if (!sentinel || !enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) handleIntersect();
      },
      { rootMargin },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinel, enabled, rootMargin]);

  return setSentinel;
}
