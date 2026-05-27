import { useCallback, useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type { ColDef, GridReadyEvent } from 'ag-grid-community'
import { getAgGridThemeClass, useTheme } from '../../context/ThemeProvider'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { formatCurrency } from '../../lib/selectors'
import type { DepartmentStat } from '../../types/employee'
import { SectionCard } from '../layout/SectionCard'

type DepartmentGridProps = {
  departments: DepartmentStat[]
}

export const DepartmentGrid = ({ departments }: DepartmentGridProps) => {
  const { isDark } = useTheme()
  const isCompact = useMediaQuery('(max-width: 640px)')
  const prefersReducedMotion = usePrefersReducedMotion()
  const gridThemeClass = getAgGridThemeClass(isDark)

  const columnDefs = useMemo<ColDef<DepartmentStat>[]>(
    () => [
      {
        field: 'department',
        headerName: 'Department',
        filter: 'agTextColumnFilter',
        minWidth: 140,
        flex: 1,
      },
      {
        field: 'headcount',
        headerName: 'Headcount',
        filter: 'agNumberColumnFilter',
        width: 120,
      },
      {
        field: 'avgSalary',
        headerName: 'Avg Salary',
        filter: 'agNumberColumnFilter',
        minWidth: 140,
        valueFormatter: (params) =>
          params.value != null ? formatCurrency(params.value) : '',
      },
      {
        field: 'totalPayroll',
        headerName: 'Total Payroll',
        filter: 'agNumberColumnFilter',
        minWidth: 150,
        valueFormatter: (params) =>
          params.value != null ? formatCurrency(params.value) : '',
      },
    ],
    [],
  )

  const defaultColDef = useMemo<ColDef>(
    () => ({
      sortable: true,
      resizable: true,
      filter: true,
    }),
    [],
  )

  const handleGridReady = useCallback(
    (event: GridReadyEvent<DepartmentStat>) => {
      if (!isCompact) {
        event.api.sizeColumnsToFit()
      }
    },
    [isCompact],
  )

  return (
    <SectionCard
      headingId="department-grid-heading"
      title="Departments"
      description="Aggregated headcount and payroll by team."
    >
      <div className="grid-scroll-shell p-3 sm:p-4">
        <div
          className={`${gridThemeClass} w-full`}
          style={isCompact ? { height: '320px' } : undefined}
        >
          <AgGridReact<DepartmentStat>
            key={gridThemeClass}
            rowData={departments}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            domLayout={isCompact ? 'normal' : 'autoHeight'}
            animateRows={!prefersReducedMotion}
            enableCellTextSelection
            ensureDomOrder
            onGridReady={handleGridReady}
          />
        </div>
      </div>
    </SectionCard>
  )
}
