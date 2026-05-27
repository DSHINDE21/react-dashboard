import type {
  DashboardStats,
  DepartmentStat,
  Employee,
  SkillStat,
} from '../types/employee'

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

export { formatCurrency }

export const getActiveEmployees = (employees: Employee[]): Employee[] =>
  employees.filter((employee) => employee.isActive)

export const formatHireDate = (value: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value))

export const formatLocation = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

export const getDepartmentStats = (employees: Employee[]): DepartmentStat[] => {
  const departmentMap = new Map<string, { totalSalary: number; count: number }>()

  getActiveEmployees(employees).forEach((employee) => {
    const existing = departmentMap.get(employee.department) ?? {
      totalSalary: 0,
      count: 0,
    }

    departmentMap.set(employee.department, {
      totalSalary: existing.totalSalary + employee.salary,
      count: existing.count + 1,
    })
  })

  return Array.from(departmentMap.entries())
    .map(([department, { totalSalary, count }]) => ({
      department,
      headcount: count,
      avgSalary: Math.round(totalSalary / count),
      totalPayroll: totalSalary,
    }))
    .sort((a, b) => a.department.localeCompare(b.department))
}

export const getSkillStats = (employees: Employee[]): SkillStat[] => {
  const skillMap = new Map<string, { count: number; departments: Set<string> }>()

  getActiveEmployees(employees).forEach((employee) => {
    employee.skills.forEach((skill) => {
      const existing = skillMap.get(skill) ?? {
        count: 0,
        departments: new Set<string>(),
      }

      existing.count += 1
      existing.departments.add(employee.department)
      skillMap.set(skill, existing)
    })
  })

  return Array.from(skillMap.entries())
    .map(([skill, { count, departments }]) => ({
      skill,
      employeeCount: count,
      departments: Array.from(departments).sort().join(', '),
    }))
    .sort((a, b) => b.employeeCount - a.employeeCount)
}

export const getDashboardStats = (employees: Employee[]): DashboardStats => {
  const activeEmployees = getActiveEmployees(employees)
  const departments = new Set(activeEmployees.map((e) => e.department))
  const skills = new Set(activeEmployees.flatMap((e) => e.skills))
  const totalSalary = activeEmployees.reduce((sum, e) => sum + e.salary, 0)

  return {
    totalEmployees: activeEmployees.length,
    totalDepartments: departments.size,
    avgSalary: Math.round(totalSalary / activeEmployees.length),
    uniqueSkills: skills.size,
  }
}
