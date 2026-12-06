interface EmployeesSearchProps {
	search: string
	onSearchChange: (search: string) => void
}

export const EmployeesSearch = ({ search, onSearchChange }: EmployeesSearchProps) => {
	return (
		<label className="flex-1">
			<span className="sr-only">Search employees</span>
			<input
				type="search"
				className="w-full rounded border border-border bg-secondary px-3 text-foreground h-10 text-sm"
				placeholder="Search employees..."
				value={search}
				onChange={(event) => onSearchChange(event.target.value)}
			/>
		</label>
	)
}
