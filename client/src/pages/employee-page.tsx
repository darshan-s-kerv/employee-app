import { EmployeesFilter } from '@/components/employees-filter'
import { EmployeesList } from '@/components/employees-list'
import { Loading } from '@/components/loading'
import { useEmployees } from '@/hooks/useEmployees'

export const EmployeePage = () => {
	const { employees, loading, error, filter, setFilter } = useEmployees()

	return (
		<div className="employees-page">
			<h1>Employees</h1>
			<EmployeesFilter filter={filter} onFilterChange={setFilter} />
			<div>
				{loading ? (
					<Loading />
				) : error ? (
					<div className="error-message">{error}</div>
				) : employees.length === 0 ? (
					<div>No employees</div>
				) : (
					<EmployeesList employees={employees} />
				)}
			</div>
		</div>
	)
}
