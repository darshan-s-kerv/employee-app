import { memo } from 'react'
import type { Employee } from '@/types'

interface EmployeeCardProps {
	employee: Employee
	onSelect: (employee: Employee) => void
}

export const EmployeeCard = memo(({ employee, onSelect }: EmployeeCardProps) => {
	return (
		<button
			type="button"
			onClick={() => onSelect(employee)}
			className="w-full cursor-pointer rounded-lg border bg-card text-card-foreground p-4 flex items-center justify-between"
		>
			<span className="font-semibold">{employee.name}</span>
			<span className="text-xs text-accent-foreground bg-accent p-1 px-2 rounded-lg">
				{employee.role}
			</span>
		</button>
	)
})
