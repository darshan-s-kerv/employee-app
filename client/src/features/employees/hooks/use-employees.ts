import { getEmployees } from '../data'
import type { Employee, EmployeesListFilter } from '../types'
import { useEffect, useMemo, useState } from 'react'

export const useEmployees = () => {
	const [employees, setEmployees] = useState<Employee[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [filter, setFilter] = useState<EmployeesListFilter>('All')
	const [search, setSearch] = useState('')
	const [debouncedSearch, setDebouncedSearch] = useState('')

	useEffect(() => {
		getEmployees()
			.then(setEmployees)
			.catch(() => setError('Failed to load employees'))
			.finally(() => setLoading(false))
	}, [])

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			setDebouncedSearch(search)
		}, 300)

		return () => clearTimeout(timeoutId)
	}, [search])

	const filteredEmployees = useMemo(() => {
		const normalizedSearch = debouncedSearch.trim().toLowerCase()

		return employees.filter((employee) => {
			const matchesFilter = filter === 'All' || employee.role === filter
			const matchesSearch = employee.name.toLowerCase().includes(normalizedSearch)

			return matchesFilter && matchesSearch
		})
	}, [employees, filter, debouncedSearch])

	function updateEmployee(updatedEmployee: Employee) {
		setEmployees((currentEmployees) =>
			currentEmployees.map((employee) =>
				employee.id === updatedEmployee.id ? updatedEmployee : employee
			)
		)
	}

	return {
		employees: filteredEmployees,
		updateEmployee,
		loading,
		error,
		filter,
		setFilter,
		search,
		setSearch
	}
}
