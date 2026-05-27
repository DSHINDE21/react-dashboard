import { useCallback, useMemo } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type { ColDef, GridReadyEvent } from 'ag-grid-community'
import { getAgGridThemeClass, useTheme } from '../../context/ThemeProvider'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import type { SkillStat } from '../../types/employee'
import { SectionCard } from '../layout/SectionCard'

type SkillsGridProps = {
  skills: SkillStat[]
}

export const SkillsGrid = ({ skills }: SkillsGridProps) => {
  const { isDark } = useTheme()
  const isCompact = useMediaQuery('(max-width: 640px)')
  const prefersReducedMotion = usePrefersReducedMotion()
  const gridThemeClass = getAgGridThemeClass(isDark)

  const columnDefs = useMemo<ColDef<SkillStat>[]>(
    () => [
      {
        field: 'skill',
        headerName: 'Skill',
        filter: 'agTextColumnFilter',
        minWidth: 120,
      },
      {
        field: 'employeeCount',
        headerName: 'Employees',
        filter: 'agNumberColumnFilter',
        width: 120,
      },
      {
        field: 'departments',
        headerName: 'Departments',
        filter: 'agTextColumnFilter',
        minWidth: 180,
        flex: 1,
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
    (event: GridReadyEvent<SkillStat>) => {
      if (!isCompact) {
        event.api.sizeColumnsToFit()
      }
    },
    [isCompact],
  )

  return (
    <SectionCard
      headingId="skills-grid-heading"
      title="Skills Breakdown"
      description="Skill distribution and department coverage."
    >
      <div className="grid-scroll-shell p-3 sm:p-4">
        <div
          className={`${gridThemeClass} w-full`}
          style={isCompact ? { height: '320px' } : undefined}
        >
          <AgGridReact<SkillStat>
            key={gridThemeClass}
            rowData={skills}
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
