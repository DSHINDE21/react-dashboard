export type Employee = {
  id: number
  firstName: string
  lastName: string
  department: string
  position: string
  hireDate: string
  age: number
  location: string
  performanceRating: number
  projectsCompleted: number
  isActive: boolean
  salary: number
  manager: string
  skills: string[]
}

export type DepartmentStat = {
  department: string
  headcount: number
  avgSalary: number
  totalPayroll: number
}

export type SkillStat = {
  skill: string
  employeeCount: number
  departments: string
}

export type DashboardStats = {
  totalEmployees: number
  totalDepartments: number
  avgSalary: number
  uniqueSkills: number
}
