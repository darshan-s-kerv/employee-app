import { EmployeesList } from '@/components/employees-list'
import { Loading } from '@/components/loading'
import { employeesListFilters } from '@/constants'
import { getEmployees } from '@/data'
import type { Employee, EmployeesListFilter } from '@/types'
import { useEffect, useState } from 'react'

export const EmployeePage = () => {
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

	return (
		<div className="employees-page">
			<h1>Employees</h1>
			<div className="employees-filter">
				<select
					value={filter}
					onChange={(e) => setFilter(e.target.value as EmployeesListFilter)}
				>
					{employeesListFilters.map((filter) => (
						<option key={filter} value={filter}>
							{filter}
						</option>
					))}
				</select>
			</div>
			<div>
				{loading ? (
					<Loading />
				) : error ? (
					<div>{error}</div>
				) : filteredEmployees.length === 0 ? (
					<div>No employees</div>
				) : (
					<EmployeesList employees={filteredEmployees} />
				)}
			</div>
		</div>
	)
}
