export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 animate-pulse">
      {/* Profile Card Skeleton */}
      <div className="md:col-span-5 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 h-[196px] flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="h-3 w-12 rounded bg-grid-800" />
            <div className="h-6 w-36 rounded bg-grid-800" />
          </div>
          <div className="h-6 w-24 rounded-md bg-grid-800" />
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-tron-cyan/15">
          <div className="space-y-2">
            <div className="h-3 w-20 rounded bg-grid-800/80" />
            <div className="h-7 w-16 rounded bg-grid-800" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-20 rounded bg-grid-800/80" />
            <div className="h-7 w-16 rounded bg-grid-800" />
          </div>
        </div>
      </div>

      {/* Quick Stats Skeleton */}
      <div className="md:col-span-7 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 h-[196px] flex flex-col justify-between">
        <div className="flex justify-between">
          <div className="h-3 w-32 rounded bg-grid-800" />
          <div className="h-3 w-16 rounded bg-grid-800/80" />
        </div>
        <div className="grid grid-cols-2 gap-4 flex-1 mt-4">
          <div className="rounded-lg bg-grid-950/80 border border-tron-cyan/15 p-4 flex flex-col justify-between">
            <div className="h-3 w-16 rounded bg-grid-800/80" />
            <div className="space-y-1.5">
              <div className="h-8 w-20 rounded bg-grid-800" />
              <div className="h-2.5 w-28 rounded bg-grid-800/60" />
            </div>
          </div>
          <div className="rounded-lg bg-grid-950/80 border border-tron-cyan/15 p-4 flex flex-col justify-between">
            <div className="h-3 w-20 rounded bg-grid-800/80" />
            <div className="space-y-1.5">
              <div className="h-8 w-16 rounded bg-grid-800" />
              <div className="h-2.5 w-24 rounded bg-grid-800/60" />
            </div>
          </div>
        </div>
      </div>

      {/* Rating History Chart Skeleton */}
      <div className="md:col-span-7 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 h-[330px] flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-3 w-32 rounded bg-grid-800" />
          <div className="h-3 w-20 rounded bg-grid-800/70" />
        </div>
        <div className="h-[230px] w-full rounded-lg bg-grid-850/70" />
      </div>

      {/* Difficulty Bar Chart Skeleton */}
      <div className="md:col-span-5 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 h-[330px] flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-3 w-36 rounded bg-grid-800" />
          <div className="h-3 w-44 rounded bg-grid-800/70" />
        </div>
        <div className="h-[230px] w-full rounded-lg bg-grid-850/70" />
      </div>

      {/* Tags Breakdown Skeleton */}
      <div className="md:col-span-12 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 space-y-4">
        <div className="space-y-2">
          <div className="h-3 w-32 rounded bg-grid-800" />
          <div className="h-3 w-52 rounded bg-grid-800/70" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between">
                <div className="h-3 w-24 rounded bg-grid-800/80" />
                <div className="h-3 w-6 rounded bg-grid-800/80" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-grid-950 border border-grid-800" />
            </div>
          ))}
        </div>
      </div>

      {/* Random Problem Card Skeleton */}
      <div className="md:col-span-12 rounded-xl bg-grid-900/80 border border-tron-cyan/20 p-5 h-[108px] flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded bg-grid-800" />
          <div className="h-3 w-64 rounded bg-grid-800/70" />
        </div>
        <div className="hidden sm:flex items-center gap-2.5">
          <div className="h-9 w-20 rounded-lg bg-grid-800/80" />
          <div className="h-9 w-20 rounded-lg bg-grid-800/80" />
          <div className="h-9 w-36 rounded-lg bg-grid-800/80" />
          <div className="h-9 w-32 rounded-lg bg-tron-cyan/25" />
        </div>
      </div>
    </div>
  );
}
