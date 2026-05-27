import type { ReactNode } from 'react'

type SectionCardProps = {
  id?: string
  headingId: string
  title: string
  description: string
  children: ReactNode
  toolbar?: ReactNode
}

export const sectionCardClassName =
  'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20'

export const sectionHeaderClassName =
  'border-b border-slate-100 px-4 py-4 sm:px-5 dark:border-slate-700'

export const sectionTitleClassName =
  'text-lg font-semibold text-slate-900 dark:text-slate-50'

export const sectionDescriptionClassName =
  'text-sm text-slate-600 dark:text-slate-300'

export const SectionCard = ({
  id,
  headingId,
  title,
  description,
  children,
  toolbar,
}: SectionCardProps) => {
  return (
    <section
      id={id}
      className={sectionCardClassName}
      aria-labelledby={headingId}
      aria-describedby={`${headingId}-description`}
    >
      <div
        className={`${sectionHeaderClassName} ${
          toolbar
            ? 'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'
            : ''
        }`}
      >
        <div>
          <h2 id={headingId} className={sectionTitleClassName}>
            {title}
          </h2>
          <p id={`${headingId}-description`} className={sectionDescriptionClassName}>
            {description}
          </p>
        </div>
        {toolbar}
      </div>
      {children}
    </section>
  )
}
