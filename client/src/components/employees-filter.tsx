import { employeesListFilters } from '@/constants'
import type { EmployeesListFilter } from '@/types'

export const EmployeesFilter = ({
	filter,
	onFilterChange
}: {
	filter: EmployeesListFilter
	onFilterChange: (filter: EmployeesListFilter) => void
}) => {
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
