export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-md bg-surface-muted ${className}`} />;
}

export function PageSkeleton() {
  return (
    <div role="status" aria-label="Carregando" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 border-b border-border pb-6">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-80" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-21" />
        ))}
      </div>
      <Skeleton className="h-64" />
    </div>
  );
}
