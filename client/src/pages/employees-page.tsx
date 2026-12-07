import { EmployeesFilter } from '@/features/employees/components/employees-filter'
import { EmployeesList } from '@/features/employees/components/employees-list'
import { EmployeesSearch } from '@/features/employees/components/employees-search'
import { useEmployees } from '@/features/employees/hooks/use-employees'

export const EmployeesPage = () => {
	const { employees, updateEmployee, loading, error, filter, setFilter, search, setSearch } =
		useEmployees()

	return (
		<main className="bg-background">
			<div className="mx-auto max-w-3xl py-4 flex flex-col gap-4">
				<h1 className="text-center font-bold">Employees</h1>
				<div className="flex items-center gap-2">
					<EmployeesSearch search={search} onSearchChange={setSearch} />
					<EmployeesFilter filter={filter} onFilterChange={setFilter} />
				</div>
				<EmployeesList
					employees={employees}
					onEmployeeUpdate={updateEmployee}
					loading={loading}
					error={error}
				/>
			</div>
		</main>
	)
}
