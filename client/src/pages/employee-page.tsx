import { EmployeesFilter } from '@/components/employees-filter'
import { EmployeesList } from '@/components/employees-list'
import { Loading } from '@/components/loading'
import { useEmployees } from '@/hooks/useEmployees'

export const EmployeePage = () => {
	const { employees, loading, error, filter, setFilter } = useEmployees()

	return (
		<main className="min-h-screen bg-gray-50 text-gray-900">
			<div className="mx-auto max-w-3xl space-y-4 p-6">
				<h1 className="text-2xl font-bold">Employees</h1>
				<EmployeesFilter filter={filter} onFilterChange={setFilter} />
				{loading ? (
					<Loading />
				) : error ? (
					<p role="alert" className="text-sm text-red-700">
						{error}
					</p>
				) : employees.length === 0 ? (
					<p className="text-sm text-gray-600">No employees</p>
				) : (
					<EmployeesList employees={employees} />
				)}
			</div>
		</main>
	)
}
