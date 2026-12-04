import type { Employee } from '@/types'

interface EmployeeCardProps {
	employee: Employee
	onView: (employee: Employee) => void
}

export const EmployeeCard = ({ employee, onView }: EmployeeCardProps) => {
	return (
		<button
			type="button"
			onClick={() => onView(employee)}
			className="w-full cursor-pointer rounded border border-border bg-background text-foreground p-4 text-left"
		>
			<span className="block font-semibold">{employee.name}</span>
			<span className="text-sm text-gray-600">{employee.role}</span>
		</button>
	)
}
