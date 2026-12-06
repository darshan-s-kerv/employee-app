import { EMPLOYEES_LIST_FILTERS } from '@/constants'
import type { EmployeesListFilter } from '@/types'

interface EmployeesFilterProps {
	filter: EmployeesListFilter
	onFilterChange: (filter: EmployeesListFilter) => void
}

export const EmployeesFilter = ({ filter, onFilterChange }: EmployeesFilterProps) => {
	return (
		<label>
			<select
				className="rounded border border-border bg-secondary px-3 h-10 text-sm"
				value={filter}
				onChange={(e) => onFilterChange(e.target.value as EmployeesListFilter)}
			>
				{EMPLOYEES_LIST_FILTERS.map((filter) => (
					<option key={filter} value={filter}>
						{filter}
					</option>
				))}
			</select>
		</label>
	)
}
