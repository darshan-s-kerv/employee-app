import { memo } from 'react'
import type { Employee } from '../types'
import { Link } from 'react-router'
import { ExternalLink } from 'lucide-react'

interface EmployeeCardProps {
	employee: Employee
	onSelect: (employee: Employee) => void
}

export const EmployeeCard = memo(({ employee, onSelect }: EmployeeCardProps) => {
	return (
		<div
			onClick={() => onSelect(employee)}
			className="w-full cursor-pointer rounded-lg border bg-card text-card-foreground p-4 flex items-center justify-between"
		>
			<span className="font-semibold">{employee.name}</span>
			<div className="flex items-center gap-2">
				<span className="text-xs text-accent-foreground bg-accent p-1 px-2 rounded-lg">
					{employee.role}
				</span>
				<Link to={employee.id} title="See employee details" onClick={(e) => e.stopPropagation()}>
					<button className="bg-accent p-2 rounded-full">
						<ExternalLink className="size-3" />
					</button>
				</Link>
			</div>
		</div>
	)
})
