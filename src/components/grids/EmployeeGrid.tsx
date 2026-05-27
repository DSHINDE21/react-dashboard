import { useCallback, useMemo, useRef, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type {
  ColDef,
  GridReadyEvent,
  ICellRendererParams,
} from 'ag-grid-community'
import { getAgGridThemeClass, useTheme } from '../../context/ThemeProvider'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { formatCurrency, formatHireDate, formatLocation } from '../../lib/selectors'
import type { Employee } from '../../types/employee'
import { SectionCard } from '../layout/SectionCard'

type EmployeeGridProps = {
  employees: Employee[]
}

const ActiveStatusCellRenderer = (
  params: ICellRendererParams<Employee, boolean>,
) => {
  const isActive = params.value ?? false

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
        isActive
          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
      }`}
    >
      {isActive ? 'Active' : 'Inactive'}
    </span>
  )
}

const SkillsCellRenderer = (params: ICellRendererParams<Employee, string[]>) => {
  const skills = params.value ?? []

  if (skills.length === 0) {
    return <span className="text-slate-500 dark:text-slate-400">No skills listed</span>
  }

  return (
    <div className="flex h-full flex-wrap items-center gap-1.5 py-1" role="list">
      {skills.map((skill) => (
        <span
          key={skill}
          role="listitem"
          className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200"
        >
          {skill}
        </span>
      ))}
    </div>
  )
}

export const EmployeeGrid = ({ employees }: EmployeeGridProps) => {
  const gridRef = useRef<AgGridReact<Employee>>(null)
  const [quickFilter, setQuickFilter] = useState('')
  const { isDark } = useTheme()
  const isCompact = useMediaQuery('(max-width: 640px)')
  const prefersReducedMotion = usePrefersReducedMotion()
  const gridThemeClass = getAgGridThemeClass(isDark)

  const columnDefs = useMemo<ColDef<Employee>[]>(
    () => [
      {
        field: 'id',
        headerName: 'ID',
        width: 80,
        filter: 'agNumberColumnFilter',
        sort: 'asc',
      },
      {
        field: 'firstName',
        headerName: 'First Name',
        filter: 'agTextColumnFilter',
        minWidth: 130,
      },
      {
        field: 'lastName',
        headerName: 'Last Name',
        filter: 'agTextColumnFilter',
        minWidth: 130,
      },
      {
        field: 'department',
        headerName: 'Department',
        filter: 'agTextColumnFilter',
        minWidth: 140,
      },
      {
        field: 'position',
        headerName: 'Position',
        filter: 'agTextColumnFilter',
        minWidth: 160,
        valueFormatter: (params) =>
          params.value
            ? params.value.charAt(0).toUpperCase() + params.value.slice(1)
            : '',
      },
      {
        field: 'hireDate',
        headerName: 'Hire Date',
        filter: 'agDateColumnFilter',
        minWidth: 130,
        valueFormatter: (params) =>
          params.value ? formatHireDate(params.value) : '',
      },
      {
        field: 'age',
        headerName: 'Age',
        filter: 'agNumberColumnFilter',
        width: 90,
      },
      {
        field: 'location',
        headerName: 'Location',
        filter: 'agTextColumnFilter',
        minWidth: 120,
        valueFormatter: (params) =>
          params.value ? formatLocation(params.value) : '',
      },
      {
        field: 'performanceRating',
        headerName: 'Rating',
        filter: 'agNumberColumnFilter',
        minWidth: 100,
        valueFormatter: (params) =>
          params.value != null ? params.value.toFixed(1) : '',
      },
      {
        field: 'projectsCompleted',
        headerName: 'Projects',
        filter: 'agNumberColumnFilter',
        minWidth: 110,
      },
      {
        field: 'isActive',
        headerName: 'Status',
        filter: 'agSetColumnFilter',
        minWidth: 110,
        cellRenderer: ActiveStatusCellRenderer,
        valueFormatter: (params) => (params.value ? 'Active' : 'Inactive'),
      },
      {
        field: 'salary',
        headerName: 'Salary',
        filter: 'agNumberColumnFilter',
        minWidth: 130,
        valueFormatter: (params) =>
          params.value != null ? formatCurrency(params.value) : '',
      },
      {
        field: 'manager',
        headerName: 'Manager',
        filter: 'agTextColumnFilter',
        minWidth: 160,
      },
      {
        field: 'skills',
        headerName: 'Skills',
        filter: 'agTextColumnFilter',
        minWidth: 220,
        flex: 1,
        cellRenderer: SkillsCellRenderer,
        autoHeight: true,
        valueFormatter: (params) => params.value?.join(', ') ?? '',
      },
    ],
    [],
  )

  const defaultColDef = useMemo<ColDef>(
    () => ({
      sortable: true,
      resizable: true,
      filter: true,
      floatingFilter: !isCompact,
    }),
    [isCompact],
  )

  const handleGridReady = useCallback(
    (event: GridReadyEvent<Employee>) => {
      if (!isCompact) {
        event.api.sizeColumnsToFit()
      }
    },
    [isCompact],
  )

  const handleQuickFilterChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value
      setQuickFilter(value)
      gridRef.current?.api.setGridOption('quickFilterText', value)
    },
    [],
  )

  const searchField = (
    <div className="w-full sm:max-w-sm">
      <label
        htmlFor="employee-quick-search"
        className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        Search employees
      </label>
      <input
        id="employee-quick-search"
        type="search"
        value={quickFilter}
        onChange={handleQuickFilterChange}
        placeholder="Name, department, position, location..."
        autoComplete="off"
        enterKeyHint="search"
        className="input-field"
      />
    </div>
  )

  return (
    <SectionCard
      headingId="employee-grid-heading"
      title="Employees"
      description="Sort, filter, and search across all employee records."
      toolbar={searchField}
    >
      <div className="grid-scroll-shell p-3 sm:p-4">
        <div
          className={`${gridThemeClass} w-full`}
          style={isCompact ? { height: '420px' } : undefined}
        >
          <AgGridReact<Employee>
            key={gridThemeClass}
            ref={gridRef}
            rowData={employees}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            pagination
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 20]}
            domLayout={isCompact ? 'normal' : 'autoHeight'}
            animateRows={!prefersReducedMotion}
            enableCellTextSelection
            ensureDomOrder
            onGridReady={handleGridReady}
          />
        </div>
        {isCompact && (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Swipe horizontally to view all columns.
          </p>
        )}
      </div>
    </SectionCard>
  )
}
