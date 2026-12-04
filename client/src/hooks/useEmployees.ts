import { getEmployees } from '@/data'
import type { Employee, EmployeesListFilter } from '@/types'
import { useEffect, useState } from 'react'

export const useEmployees = () => {
	const [employees, setEmployees] = useState<Employee[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [filter, setFilter] = useState<EmployeesListFilter>('All')

	useEffect(() => {
		getEmployees()
			.then(setEmployees)
			.catch(() => setError('Failed to load employees'))
			.finally(() => setLoading(false))
	}, [])

	const filteredEmployees =
		filter === 'All'
			? employees
			: employees.filter((employee) => employee.role === filter)

	return { employees: filteredEmployees, loading, error, filter, setFilter }
}
