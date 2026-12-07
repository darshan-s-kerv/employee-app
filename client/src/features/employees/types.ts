import type { EMPLOYEE_ROLES, EMPLOYEES_LIST_FILTERS } from './constants'

export type Theme = 'dark' | 'light' | 'system'

export type Employee = {
	id: string
	name: string
	role: EmployeeRole
}

export type EmployeeRole = (typeof EMPLOYEE_ROLES)[number]

export type EmployeesListFilter = (typeof EMPLOYEES_LIST_FILTERS)[number]
