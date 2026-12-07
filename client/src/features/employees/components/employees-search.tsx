import { Input } from '@/components/ui/input'

interface EmployeesSearchProps {
	search: string
	onSearchChange: (search: string) => void
}

export const EmployeesSearch = ({ search, onSearchChange }: EmployeesSearchProps) => {
	return (
		<Input
			type="search"
			placeholder="Search employees..."
			id="employee-search"
			value={search}
			onChange={(e) => onSearchChange(e.target.value)}
			className="flex-1 [&_label]:sr-only"
			label="Search"
		/>
	)
}
