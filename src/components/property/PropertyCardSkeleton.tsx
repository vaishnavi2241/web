export function PropertyCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] animate-pulse">
      <div className="aspect-[4/3] w-full bg-[var(--pv-border)]" />
      <div className="flex flex-1 flex-col p-4 space-y-2.5">
        <div className="h-5 w-28 rounded-[4px] bg-[var(--pv-border)]" />
        <div className="h-4 w-4/5 rounded-[4px] bg-[var(--pv-border)]" />
        <div className="h-3.5 w-2/3 rounded-[4px] bg-[var(--pv-border)]" />
        <div className="mt-auto pt-3 border-t border-[var(--pv-border)] flex items-center justify-between">
          <div className="h-3.5 w-24 rounded-[4px] bg-[var(--pv-border)]" />
          <div className="h-3.5 w-16 rounded-[4px] bg-[var(--pv-border)]" />
        </div>
      </div>
    </div>
  );
}

export function PageGridSkeleton() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <div className="h-7 w-56 rounded-[4px] bg-[var(--pv-border)] animate-pulse mb-6" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <PropertyCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
