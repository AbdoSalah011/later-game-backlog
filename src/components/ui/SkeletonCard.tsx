export function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      <div className="skeleton aspect-[3/4] w-full rounded-md" />
      <div className="skeleton h-5 w-3/4 rounded-sm" />
      <div className="skeleton h-4 w-1/3 rounded-sm" />
      <div className="skeleton h-10 w-full rounded-sm" />
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-busy="true"
      aria-label="Loading games"
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
