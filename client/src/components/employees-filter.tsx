import { employeesListFilters } from '@/constants'
import type { EmployeesListFilter } from '@/types'

interface EmployeesFilterProps {
	filter: EmployeesListFilter
	onFilterChange: (filter: EmployeesListFilter) => void
}

export const EmployeesFilter = ({
	filter,
	onFilterChange
}: EmployeesFilterProps) => {
	return (
		<div className="employees-filter">
			<select
				value={filter}
				onChange={(e) => onFilterChange(e.target.value as EmployeesListFilter)}
			>
				{employeesListFilters.map((filter) => (
					<option key={filter} value={filter}>
						{filter}
					</option>
				))}
			</select>
		</div>
	)
}
