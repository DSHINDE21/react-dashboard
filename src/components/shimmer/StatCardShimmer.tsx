type StatCardShimmerProps = {
  count?: number
}

export const StatCardShimmer = ({ count = 4 }: StatCardShimmerProps) => {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-busy="true"
      aria-live="polite"
      aria-label="Summary stats loading"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={`stat-shimmer-${index}`}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="mb-3 h-3 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-700 motion-reduce:animate-none" />
          <div
            className="mb-2 h-8 animate-pulse rounded bg-slate-200 dark:bg-slate-700 motion-reduce:animate-none"
            style={{ width: `${45 + (index % 3) * 10}%` }}
          />
          <div className="h-3 w-32 animate-pulse rounded bg-slate-100 dark:bg-slate-800 motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  )
}
