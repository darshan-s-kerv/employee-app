import { EmployeesFilter } from '@/components/employees-filter'
import { EmployeesList } from '@/components/employees-list'
import { EmployeesSearch } from '@/components/employees-search'
import { Loading } from '@/components/loading'
import { ModeToggle } from '@/components/theme-toggle'
import { useEmployees } from '@/hooks/useEmployees'

const Header = () => {
	return (
		<header className="h-12 flex items-center justify-between bg-background border-b border-border px-4">
			<div className="header-left">Team directory</div>
			<div className="header-right">
				<ModeToggle />
			</div>
		</header>
	)
}

export const EmployeePage = () => {
	const { employees, loading, error, filter, setFilter, search, setSearch } =
		useEmployees()

	return (
		<>
			<Header />
			<main className="bg-background">
				<div className="mx-auto max-w-3xl py-4 flex flex-col gap-4">
					<div className="flex gap-3">
						<EmployeesSearch search={search} onSearchChange={setSearch} />
						<EmployeesFilter filter={filter} onFilterChange={setFilter} />
					</div>
					<div>
						{loading ? (
							<Loading />
						) : error ? (
							<p role="alert" className="text-sm text-destructive">
								{error}
							</p>
						) : employees.length === 0 ? (
							<p className="text-sm text-foreground text-center">
								No employees!
							</p>
						) : (
							<EmployeesList employees={employees} />
						)}
					</div>
				</div>
			</main>
		</>
	)
}
