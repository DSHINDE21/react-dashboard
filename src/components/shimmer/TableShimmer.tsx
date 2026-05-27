import { sectionCardClassName } from '../layout/SectionCard'

type TableShimmerProps = {
  rows?: number
  columns?: number
  title?: string
}

export const TableShimmer = ({
  rows = 8,
  columns = 6,
  title,
}: TableShimmerProps) => {
  return (
    <div
      className={sectionCardClassName}
      aria-busy="true"
      aria-live="polite"
      aria-label={title ? `${title} loading` : 'Table loading'}
    >
      {title && (
        <div className="border-b border-slate-100 px-4 py-4 sm:px-5 dark:border-slate-700">
          <div className="h-5 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-700 motion-reduce:animate-none" />
        </div>
      )}

      <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3 sm:px-5 dark:border-slate-700 dark:bg-slate-800/60">
        <div className="flex gap-3 overflow-hidden sm:gap-4">
          {Array.from({ length: columns }).map((_, columnIndex) => (
            <div
              key={`header-${columnIndex}`}
              className="h-3 flex-1 animate-pulse rounded bg-slate-200 dark:bg-slate-700 motion-reduce:animate-none"
              style={{ maxWidth: columnIndex === 0 ? '48px' : undefined }}
            />
          ))}
        </div>
      </div>

      <div className="divide-y divide-slate-100 px-4 sm:px-5 dark:divide-slate-800">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={`row-${rowIndex}`}
            className="flex items-center gap-3 py-3.5 sm:gap-4"
          >
            {Array.from({ length: columns }).map((_, columnIndex) => (
              <div
                key={`cell-${rowIndex}-${columnIndex}`}
                className="h-4 animate-pulse rounded bg-slate-200 dark:bg-slate-700 motion-reduce:animate-none"
                style={{
                  width: `${columnIndex === 0 ? 32 : 55 + ((rowIndex + columnIndex) % 3) * 12}%`,
                  flex: columnIndex === 0 ? '0 0 auto' : '1 1 0%',
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
