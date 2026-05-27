import { formatCurrency } from '../../lib/selectors'
import type { DashboardStats } from '../../types/employee'

type SummaryStatCardsProps = {
  stats: DashboardStats
}

const statItems = [
  {
    key: 'totalEmployees',
    label: 'Total Employees',
    description: 'Active headcount',
    accent:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200',
  },
  {
    key: 'totalDepartments',
    label: 'Departments',
    description: 'Unique teams',
    accent:
      'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200',
  },
  {
    key: 'avgSalary',
    label: 'Avg Salary',
    description: 'Company-wide average',
    accent:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
  },
  {
    key: 'uniqueSkills',
    label: 'Unique Skills',
    description: 'Across all roles',
    accent:
      'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
  },
] as const

const formatStatValue = (
  key: keyof DashboardStats,
  stats: DashboardStats,
): string => {
  if (key === 'avgSalary') {
    return formatCurrency(stats.avgSalary)
  }

  return stats[key].toLocaleString('en-IN')
}

export const SummaryStatCards = ({ stats }: SummaryStatCardsProps) => {
  return (
    <section aria-labelledby="summary-stats-heading">
      <h2 id="summary-stats-heading" className="sr-only">
        Summary statistics
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statItems.map((item) => (
          <article
            key={item.key}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md focus-within:shadow-md sm:p-5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20 dark:hover:shadow-black/40"
            aria-label={`${item.label}: ${formatStatValue(item.key, stats)}`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {item.label}
              </p>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.accent}`}
              >
                Live
              </span>
            </div>
            <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              {formatStatValue(item.key, stats)}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
