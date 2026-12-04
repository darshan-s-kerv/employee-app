import { EMPLOYEES_LIST_FILTERS } from '@/constants'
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
		<label className="flex items-center gap-2 text-sm">
			<select
				className="rounded border border-gray-400 bg-white px-3 py-2"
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
