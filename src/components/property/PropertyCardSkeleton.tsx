export function PropertyCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#142B35]/10 bg-white shadow-sm animate-pulse">
      <div className="h-56 w-full bg-[#142B35]/10" />
      <div className="flex flex-1 flex-col p-4 sm:p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-20 rounded bg-[#142B35]/10" />
          <div className="h-3 w-24 rounded bg-[#142B35]/10" />
        </div>
        <div className="h-5 w-4/5 rounded bg-[#142B35]/12" />
        <div className="h-3 w-2/3 rounded bg-[#142B35]/10" />
        <div className="mt-auto pt-4 border-t border-[#142B35]/8 flex items-center justify-between">
          <div className="h-3 w-16 rounded bg-[#142B35]/10" />
          <div className="h-7 w-24 rounded-xl bg-[#142B35]/10" />
        </div>
      </div>
    </div>
  );
}

export function PageGridSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-8 w-64 rounded-xl bg-[#142B35]/10 animate-pulse mb-6" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <PropertyCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}
