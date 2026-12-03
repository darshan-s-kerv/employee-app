import { EmployeesList } from '@/components/employees-list'
import { Loading } from '@/components/loading'
import { getEmployees } from '@/data'
import type { Employee } from '@/types'
import { useEffect, useState } from 'react'

export const EmployeePage = () => {
	const [employees, setEmployees] = useState<Employee[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		getEmployees()
			.then(setEmployees)
			.catch(() => setError('Failed to load employees'))
			.finally(() => setLoading(false))
	}, [])

	return (
		<div className="employees-page centered">
			<h1>Employees</h1>
			<div>
				{loading ? (
					<Loading />
				) : error ? (
					<div>{error}</div>
				) : employees.length === 0 ? (
					<div>No employees</div>
				) : (
					<EmployeesList employees={employees} />
				)}
			</div>
		</div>
	)
}
