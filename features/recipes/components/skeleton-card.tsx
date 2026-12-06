export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-outline bg-surface">
      <div className="skeleton skeleton-card-banner" />
      <div className="p-3">
        <div className="skeleton skeleton-card-title" />
        <div className="skeleton skeleton-card-text" />
      </div>
    </div>
  );
}
