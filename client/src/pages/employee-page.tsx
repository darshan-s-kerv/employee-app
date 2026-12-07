import { EmployeesFilter } from '@/components/employees-filter'
import { EmployeesList } from '@/components/employees-list'
import { EmployeesSearch } from '@/components/employees-search'
import { ModeToggle } from '@/components/theme-toggle'
import { useEmployees } from '@/hooks/useEmployees'

const Header = () => {
	return (
		<header className="h-12 flex items-center justify-between bg-background border-b border-border px-4">
			<div className="header-left">
				<a href="/">Team directory</a>
			</div>
			<div className="header-right">
				<ModeToggle />
			</div>
		</header>
	)
}

const Main = () => {
	const { employees, updateEmployee, loading, error, filter, setFilter, search, setSearch } =
		useEmployees()

	return (
		<main className="bg-background">
			<div className="mx-auto max-w-3xl py-4 flex flex-col gap-4">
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

export const EmployeePage = () => {
	return (
		<>
			<Header />
			<Main />
		</>
	)
}
