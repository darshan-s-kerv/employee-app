import { EMPLOYEES_LIST_FILTERS } from '../constants'
import type { EmployeesListFilter } from '../types'
import { Select } from '@/components/ui/select'

interface EmployeesFilterProps {
	filter: EmployeesListFilter
	onFilterChange: (filter: EmployeesListFilter) => void
}

export const EmployeesFilter = ({ filter, onFilterChange }: EmployeesFilterProps) => {
	return (
		<Select
			value={filter}
			id="employees-filter"
			onChange={(e) => onFilterChange(e.target.value as EmployeesListFilter)}
			label="Employees filter"
			className="[&_label]:sr-only"
		>
			{EMPLOYEES_LIST_FILTERS.map((filter) => (
				<option key={filter} value={filter}>
					{filter}
				</option>
			))}
		</Select>
	)
}
