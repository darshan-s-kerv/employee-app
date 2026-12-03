import type { employeeRoles, employeesListFilters } from '@/constants'

export type Employee = {
	id: string
	name: string
	role: EmployeeRole
}

export type EmployeeRole = (typeof employeeRoles)[number]

export type EmployeesListFilter = (typeof employeesListFilters)[number]
