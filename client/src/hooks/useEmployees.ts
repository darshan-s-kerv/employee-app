import { getEmployees } from '@/data'
import type { Employee, EmployeesListFilter } from '@/types'
import { useEffect, useState } from 'react'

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

		return () => window.clearTimeout(timeoutId)
	}, [search])

	const filteredEmployees = employees.filter((employee) => {
		const matchesFilter = filter === 'All' || employee.role === filter
		const matchesSearch = employee.name
			.toLowerCase()
			.includes(debouncedSearch.trim().toLowerCase())

		return matchesFilter && matchesSearch
	})

	return {
		employees: filteredEmployees,
		loading,
		error,
		filter,
		setFilter,
		search,
		setSearch
	}
}
