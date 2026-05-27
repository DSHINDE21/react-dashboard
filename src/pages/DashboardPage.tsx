import { useEffect, useMemo, useState } from 'react'
import employeeData from '../data/employees.json'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { DepartmentGrid } from '../components/grids/DepartmentGrid'
import { EmployeeGrid } from '../components/grids/EmployeeGrid'
import { SkillsGrid } from '../components/grids/SkillsGrid'
import { StatCardShimmer } from '../components/shimmer/StatCardShimmer'
import { TableShimmer } from '../components/shimmer/TableShimmer'
import { SummaryStatCards } from '../components/stats/SummaryStatCards'
import {
  getDashboardStats,
  getDepartmentStats,
  getSkillStats,
} from '../lib/selectors'
import type { Employee } from '../types/employee'

const LOAD_DELAY_MS = 600

export const DashboardPage = () => {
  const [isLoading, setIsLoading] = useState(true)

  const employees = employeeData.employees as Employee[]

  const dashboardStats = useMemo(
    () => getDashboardStats(employees),
    [employees],
  )
  const departmentStats = useMemo(
    () => getDepartmentStats(employees),
    [employees],
  )
  const skillStats = useMemo(() => getSkillStats(employees), [employees])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, LOAD_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <DashboardLayout>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {isLoading ? 'Loading dashboard data' : 'Dashboard data loaded'}
      </div>

      {isLoading ? (
        <>
          <StatCardShimmer />
          <TableShimmer title="Employees" rows={8} columns={14} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <TableShimmer title="Departments" rows={6} columns={4} />
            <TableShimmer title="Skills Breakdown" rows={6} columns={3} />
          </div>
        </>
      ) : (
        <>
          <SummaryStatCards stats={dashboardStats} />
          <EmployeeGrid employees={employees} />
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <DepartmentGrid departments={departmentStats} />
            <SkillsGrid skills={skillStats} />
          </div>
        </>
      )}
    </DashboardLayout>
  )
}
